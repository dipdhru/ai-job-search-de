import {
  BASE,
  htmlToText,
  jsonFetch,
  parseDetailRef,
  resolveTerms,
  stripInvisible,
  toCard,
  writeError,
  type JobDetail,
  type WpPost,
} from "../helpers.js"

export interface DetailOpts {
  id: string
  format: "json" | "plain"
}

const FIELDS = "id,date,link,title,content,categories,tags,job_company,job_location"

export async function runDetail(opts: DetailOpts): Promise<number> {
  const ref = parseDetailRef(opts.id)
  if (!ref) {
    writeError(`expected a numeric post id or a berlinstartupjobs.com URL, got "${opts.id}"`, "BAD_ID")
    return 1
  }
  try {
    let post: WpPost | null = null
    if ("id" in ref) {
      post = (await jsonFetch<WpPost>(`${BASE}/posts/${ref.id}?_fields=${FIELDS}`))?.data ?? null
    } else {
      const list = (await jsonFetch<WpPost[]>(`${BASE}/posts?slug=${encodeURIComponent(ref.slug)}&_fields=${FIELDS}`))?.data
      post = list?.[0] ?? null
    }
    if (!post || !post.id) {
      writeError(`no posting found for "${opts.id}" (removed or expired)`, "NOT_FOUND")
      return 1
    }
    const [company, location, category, tag] = await Promise.all([
      resolveTerms("job_company", post.job_company ?? []),
      resolveTerms("job_location", post.job_location ?? []),
      resolveTerms("categories", post.categories ?? []),
      resolveTerms("tags", post.tags ?? []),
    ])
    const card = toCard(post, { company, location, category })
    const detail: JobDetail = stripInvisible({
      ...card,
      tags: (post.tags ?? []).map((t) => tag.get(t)).filter((n): n is string => !!n),
      description: htmlToText(post.content?.rendered ?? ""),
    })

    if (opts.format === "plain") {
      process.stdout.write(
        [
          detail.title,
          `${detail.company || "—"} · ${detail.location || "—"} · ${detail.category || "—"} · ${detail.date || "—"}`,
          detail.tags.length ? `Tags: ${detail.tags.join(", ")}` : null,
          detail.url,
          "",
          detail.description || "(no description)",
        ]
          .filter((l) => l !== null)
          .join("\n") + "\n",
      )
    } else {
      process.stdout.write(JSON.stringify(detail, null, 2) + "\n")
    }
    return 0
  } catch (e) {
    writeError(e instanceof Error ? e.message : String(e), "DETAIL_FAILED")
    return 1
  }
}
