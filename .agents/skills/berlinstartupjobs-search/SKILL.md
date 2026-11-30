---
name: berlinstartupjobs-search
version: 1.0.0
description: >
  Use this skill whenever the user wants Berlin start-up jobs or a posting on
  berlinstartupjobs.com: roles at Berlin start-ups and scale-ups, Founder's Associate
  and Chief of Staff roles, start-up internships, and English-language tech, data,
  operations, product and sales jobs in Berlin. Searches the board's public WordPress
  API, so no login or key is needed. Trigger phrases: Berlin startup jobs, startup jobs
  in Berlin, berlinstartupjobs, founders associate Berlin, startup internship Berlin,
  English jobs Berlin startup, Startup-Jobs Berlin, Jobs bei Berliner Startups,
  Praktikum Startup Berlin.
context: fork
enabled: true  # set to false to keep this portal installed but have /scrape skip it
allowed-tools: Bash(bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts *)
---

# Berlin Startup Jobs Search Skill

Searches [Berlin Startup Jobs](https://berlinstartupjobs.com), a job board for Berlin
start-ups. Postings are mostly in English, with some German ones. The site is WordPress,
and the CLI reads its public REST API (`/wp-json/wp/v2/posts`). No key or login is needed,
and `robots.txt` (checked 2026-11-30) disallows only `/wp-admin/`. The board is small,
about 15-30 new postings a month, so keep requests low: one search per query is plenty.

## Commands

### Search

```bash
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts search [flags]
```

- `--query`/`-q <text>`: WordPress full-text search over the title and body. Every word must
  appear, so prefer one or two words (`data`, `founder`, `analyst`) over long titles.
- `--category`/`-c <name>`: job area. Categories: `Internships`, `Operations & Support`,
  `IT / Software Development`, `Product Management`, `Marketing & Communications`, `Sales`,
  `Finance`, `HR / Recruiting`, `Design / UX`, `Freelance`, `Seeking Co-Founders`, `Other`.
- `--location`/`-l <text>`: client-side filter on the job's location (`Berlin`, `Remote`).
  The API has no location parameter, so this narrows the page already fetched.
- `--jobage <days>`: posted within N days (1-365), sent as the API's `after` date.
- `--page <n>` (20 results per page), `--limit`/`-n <n>` (client-side cap),
  `--format json|table|plain` (default `json`).

### Detail

```bash
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts detail <id|url> [--format json|plain]
```

Takes the numeric post id from `search` or a full berlinstartupjobs.com posting URL. Returns
the result fields plus `tags` and the full `description` as plain text. A removed posting
exits 1 with code `NOT_FOUND`.

## Examples

```bash
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts search -q "data" --jobage 14 --format table
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts search -q "founder" --jobage 30 --format table
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts search -c "Internships" --format table
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts search -c "Operations & Support" --jobage 14 --format table
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts search -q "analyst" -l Remote --format table
bun run .agents/skills/berlinstartupjobs-search/cli/src/cli.ts detail 453586 --format plain
```

## Output

| Format | Use |
|---|---|
| `json` (default) | `{ "meta": { "count", "page", "total" }, "results": [ { "id", "title", "company", "location", "category", "date", "url" } ] }` - missing values are `null` |
| `table` | Quick scanning |
| `plain` | Reading one or a few postings |

Errors go to stderr as `{ "error": "...", "code": "..." }` with exit code 1.

## Notes

- **Titles** on the board read `"<Role> // <Company>"`. The CLI splits off the company and
  prefers the `job_company` taxonomy name when it exists.
- **German-language postings** usually say so in their first line ("This role requires fluent
  German"). The description keeps that line, so a language check can read it.
- **Search is literal.** `analyst` matches only postings containing that word; Founder's
  Associate roles are easier to find with `-q founder` or `-c "Operations & Support"`.
- **Internships** also appear in other categories (a Founder's Associate internship may be
  under Operations), so search by keyword as well as by `-c Internships`.
- Endpoint details and parsing anchors: `url-reference.md`.
