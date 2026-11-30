// Data source: berlinstartupjobs.com's public WordPress REST API (wp-json/wp/v2).
// Each job is a WordPress post; company and location are custom taxonomies
// (job_company, job_location) and the job area is a post category. No
// authentication. robots.txt (checked 2026-11-30) disallows only /wp-admin/.

export const BASE = "https://berlinstartupjobs.com/wp-json/wp/v2"

export function writeError(error: string, code: string): void {
  process.stderr.write(JSON.stringify({ error, code }) + "\n")
}

const UA = "Mozilla/5.0 (compatible; berlinstartupjobs-cli/1.0)"

export interface JsonResponse<T> {
  data: T
  total: number | null
}

/**
 * Fetch JSON with exponential backoff and jitter on 429/5xx. Returns null on a
 * 404, and on WordPress's 400 "rest_post_invalid_page_number" (a page past the
 * end), which callers treat as an empty result rather than a failure.
 */
export async function jsonFetch<T>(url: string): Promise<JsonResponse<T> | null> {
  const maxRetries = 6
  let delay = 500
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "application/json" },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    })
    if (response.status === 429 || response.status >= 500) {
      if (attempt === maxRetries) {
        throw new Error(`Request failed: ${response.status} ${response.statusText}`)
      }
      const jitter = Math.floor(Math.random() * 500)
      await new Promise((r) => setTimeout(r, delay + jitter))
      delay = Math.min(delay * 2, 8000)
      continue
    }
    if (response.status === 404) return null
    if (response.status === 400) {
      const body = await response.text()
      if (body.includes("rest_post_invalid_page_number")) return null
      throw new Error(`Request failed: 400 ${body.slice(0, 200)}`)
    }
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`)
    }
    const totalHeader = response.headers.get("x-wp-total")
    return {
      data: (await response.json()) as T,
      total: totalHeader !== null ? parseInt(totalHeader, 10) : null,
    }
  }
  throw new Error("Request failed after max retries")
}

export interface JobCard {
  id: string
  title: string
  company: string | null
  location: string | null
  category: string | null
  date: string | null
  url: string
}

export interface JobDetail extends JobCard {
  tags: string[]
  description: string | null
}

// ---------------------------------------------------------------------------
// Text hygiene (copied from linkedin-search/cli/src/helpers.ts)
// ---------------------------------------------------------------------------

function numericEntity(cp: number): string {
  return cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : ""
}

export function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => numericEntity(parseInt(dec, 10)))
    .replace(/&#[xX]([0-9a-fA-F]+);/g, (_, hex) => numericEntity(parseInt(hex, 16)))
    .replace(/&nbsp;/g, " ")
}

/**
 * Characters a reader of the posting never sees but a model reading this
 * output does: controls, soft hyphen, bidi marks, zero-width characters, the
 * BOM, variation selectors and Unicode tag characters.
 */
const INVISIBLE_CHARS =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F­؜᠎​-‏‪-‮⁠-⁯︀-️﻿\u{E0000}-\u{E007F}\u{E0100}-\u{E01EF}]/gu

/** Strip INVISIBLE_CHARS from every string in a result, recursively: the CLI's output boundary. */
export function stripInvisible<T>(value: T): T {
  if (typeof value === "string") return value.replace(INVISIBLE_CHARS, "") as T
  if (Array.isArray(value)) return value.map(stripInvisible) as T
  if (value !== null && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, stripInvisible(v)])) as T
  }
  return value
}

const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"])

function isHiddenTag(attrs: string): boolean {
  for (const m of attrs.matchAll(/([^\s"'=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    const name = m[1].toLowerCase()
    const value = m[2] ?? m[3] ?? m[4] ?? ""
    if (name === "hidden") return true
    if (name === "style" && /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden|mso-hide\s*:\s*all)\b/i.test(value)) {
      return true
    }
  }
  return false
}

/**
 * Drop markup a browser never renders - comments, <script>/<style>/<template>
 * blocks, and elements marked hidden - before tags are stripped.
 */
export function visibleHtml(html: string): string {
  const src = html
    .replace(/<!--[\s\S]*?(?:-->|$)/g, "")
    .replace(/<(script|style|template)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi, "")
  const open = /<([a-zA-Z][a-zA-Z0-9-]*)(\s[^>]*)?>/g
  const kept: string[] = []
  let from = 0
  let m: RegExpExecArray | null
  while ((m = open.exec(src)) !== null) {
    if (!m[2] || !isHiddenTag(m[2])) continue
    const tag = m[1].toLowerCase()
    let end = open.lastIndex
    if (!VOID_TAGS.has(tag) && !m[0].endsWith("/>")) {
      const same = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi")
      same.lastIndex = end
      end = src.length
      let depth = 1
      let s: RegExpExecArray | null
      while ((s = same.exec(src)) !== null) {
        if (s[1]) depth--
        else if (!s[0].endsWith("/>")) depth++
        if (depth === 0) {
          end = same.lastIndex
          break
        }
      }
    }
    kept.push(src.slice(from, m.index))
    from = end
    open.lastIndex = end
  }
  kept.push(src.slice(from))
  return kept.join("")
}

export function clean(html: string): string {
  return decodeHtmlEntities(visibleHtml(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
}

/** Render a post body as readable text, keeping paragraph and list breaks. */
export function htmlToText(html: string): string | null {
  const withBreaks = visibleHtml(html)
    .replace(/\s+/g, " ")
    .replace(/<\s*br\s*\/?>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "\n• ")
    .replace(/<\/(p|li|ul|ol|div|h\d)>/gi, "\n")
  const text = withBreaks.split("\n").map(clean).join("\n").replace(/\n{3,}/g, "\n\n").trim()
  return text || null
}

// ---------------------------------------------------------------------------
// Post parsing
// ---------------------------------------------------------------------------

export interface WpPost {
  id: number
  date?: string
  link?: string
  slug?: string
  title?: { rendered?: string }
  content?: { rendered?: string }
  categories?: number[]
  tags?: number[]
  job_company?: number[]
  job_location?: number[]
}

/**
 * Titles follow "<Role> // <Company>". Split on the last " // " so the role
 * keeps any slashes of its own; with no separator the whole string is the role.
 */
export function splitTitle(raw: string): { title: string; company: string | null } {
  const t = clean(raw)
  const i = t.lastIndexOf(" // ")
  if (i === -1) return { title: t, company: null }
  return { title: t.slice(0, i).trim(), company: t.slice(i + 4).trim() || null }
}

export type TermMap = Map<number, string>

/** Resolve taxonomy term ids to names in one request per taxonomy. */
export async function resolveTerms(taxonomy: string, ids: number[]): Promise<TermMap> {
  const map: TermMap = new Map()
  const unique = [...new Set(ids)].filter((n) => Number.isInteger(n))
  if (unique.length === 0) return map
  for (let i = 0; i < unique.length; i += 100) {
    const batch = unique.slice(i, i + 100)
    const res = await jsonFetch<{ id: number; name: string }[]>(
      `${BASE}/${taxonomy}?include=${batch.join(",")}&per_page=100&_fields=id,name`,
    )
    for (const t of res?.data ?? []) map.set(t.id, clean(t.name))
  }
  return map
}

function names(ids: number[] | undefined, map: TermMap): string | null {
  const out = (ids ?? []).map((id) => map.get(id)).filter((n): n is string => !!n)
  return out.length ? out.join(", ") : null
}

export interface Terms {
  company: TermMap
  location: TermMap
  category: TermMap
  tag?: TermMap
}

export function toCard(p: WpPost, terms: Terms): JobCard {
  const split = splitTitle(p.title?.rendered ?? "")
  return {
    id: String(p.id),
    title: split.title || "(untitled)",
    company: names(p.job_company, terms.company) ?? split.company,
    location: names(p.job_location, terms.location),
    category: names(p.categories, terms.category),
    date: p.date ? p.date.slice(0, 10) : null,
    url: p.link ?? `https://berlinstartupjobs.com/?p=${p.id}`,
  }
}

/** ISO timestamp N days ago, for the REST API's `after` parameter. */
export function afterFromJobage(days: number, now: Date = new Date()): string | null {
  if (!days || days <= 0 || days >= 9999) return null
  return new Date(now.getTime() - days * 86400000).toISOString().slice(0, 19)
}

/** Accept a numeric post id or a berlinstartupjobs.com posting URL. */
export function parseDetailRef(ref: string): { id: string } | { slug: string } | null {
  const s = ref.trim()
  if (/^\d+$/.test(s)) return { id: s }
  let u: URL
  try {
    u = new URL(s)
  } catch {
    return null
  }
  if (!/(^|\.)berlinstartupjobs\.com$/i.test(u.hostname)) return null
  const p = u.searchParams.get("p")
  if (p && /^\d+$/.test(p)) return { id: p }
  const seg = u.pathname.split("/").filter(Boolean).pop()
  return seg && /^[a-z0-9-]+$/i.test(seg) ? { slug: seg } : null
}
