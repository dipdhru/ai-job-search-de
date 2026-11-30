import {
  BASE,
  afterFromJobage,
  jsonFetch,
  resolveTerms,
  stripInvisible,
  toCard,
  writeError,
  type JobCard,
  type WpPost,
} from "../helpers.js"

export interface SearchOpts {
  query?: string
  location?: string
  category?: string
  jobage: number
  page: number
  limit?: number
  format: "json" | "table" | "plain"
}

const FIELDS = "id,date,link,title,categories,job_company,job_location"
const PER_PAGE = 20

/** Resolve a category name (e.g. "Internships") to its id; null when none matches. */
async function categoryId(name: string): Promise<number | null> {
  const res = await jsonFetch<{ id: number; name: string; slug: string }[]>(
    `${BASE}/categories?search=${encodeURIComponent(name)}&per_page=20&_fields=id,name,slug`,
  )
  const list = res?.data ?? []
  const want = name.toLowerCase()
  const exact = list.find((c) => c.slug.toLowerCase() === want || c.name.toLowerCase().replace(/&amp;/g, "&") === want)
  return (exact ?? list[0])?.id ?? null
}

export function buildUrl(opts: SearchOpts, category: number | null): string {
  const params = new URLSearchParams()
  if (opts.query) params.set("search", opts.query)
  const after = afterFromJobage(opts.jobage)
  if (after) params.set("after", after)
  if (category !== null) params.set("categories", String(category))
  params.set("page", String(opts.page))
  params.set("per_page", String(PER_PAGE))
  params.set("orderby", "date")
  params.set("order", "desc")
  params.set("_fields", FIELDS)
  return `${BASE}/posts?${params.toString()}`
}

function renderTable(cards: JobCard[]): string {
  if (cards.length === 0) return "No results."
  const header = "ID".padEnd(7) + " " + "TITLE".padEnd(44) + " " + "COMPANY".padEnd(24) + " " + "LOCATION".padEnd(12) + " DATE"
  const rows = cards.map(
    (c) =>
      `${c.id.padEnd(7)} ${(c.title || "").slice(0, 44).padEnd(44)} ${(c.company || "—").slice(0, 24).padEnd(24)} ${(c.location || "—").slice(0, 12).padEnd(12)} ${c.date || "—"}`,
  )
  return [header, "-".repeat(header.length), ...rows].join("\n")
}

export async function runSearch(opts: SearchOpts): Promise<number> {
  try {
    let category: number | null = null
    if (opts.category) {
      category = await categoryId(opts.category)
      if (category === null) {
        writeError(`no category matches "${opts.category}"; see SKILL.md for the category list`, "BAD_ARG")
        return 1
      }
    }
    const res = await jsonFetch<WpPost[]>(buildUrl(opts, category))
    const posts = res?.data ?? []
    const [company, location, cat] = await Promise.all([
      resolveTerms("job_company", posts.flatMap((p) => p.job_company ?? [])),
      resolveTerms("job_location", posts.flatMap((p) => p.job_location ?? [])),
      resolveTerms("categories", posts.flatMap((p) => p.categories ?? [])),
    ])
    let cards = stripInvisible(posts.map((p) => toCard(p, { company, location, category: cat })))
    if (opts.location) {
      const want = opts.location.toLowerCase()
      cards = cards.filter((c) => (c.location ?? "").toLowerCase().includes(want))
    }
    if (opts.limit !== undefined && opts.limit >= 0) cards = cards.slice(0, opts.limit)

    if (opts.format === "table") {
      process.stdout.write(renderTable(cards) + "\n")
    } else if (opts.format === "plain") {
      process.stdout.write(
        cards
          .map((c) => `${c.title}\n  ${c.company || "—"} · ${c.location || "—"} · ${c.category || "—"} · ${c.date || "—"}\n  id: ${c.id}\n  ${c.url}`)
          .join("\n\n") + "\n",
      )
    } else {
      process.stdout.write(
        JSON.stringify({ meta: { count: cards.length, page: opts.page, total: res?.total ?? 0 }, results: cards }, null, 2) + "\n",
      )
    }
    return 0
  } catch (e) {
    writeError(e instanceof Error ? e.message : String(e), "SEARCH_FAILED")
    return 1
  }
}
