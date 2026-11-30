# berlinstartupjobs.com - endpoint reference

Recorded 2026-11-30. If the CLI starts returning empty or garbled fields, re-check these.

## Access

- `robots.txt`: `User-agent: *` disallows only `/wp-admin/` (and allows `admin-ajax.php`).
  The REST API and posting pages are allowed. No login.
- The site's own search box is Algolia, run in the browser with a key embedded in the page.
  **Not used:** the CLI sticks to the WordPress REST API, which needs no key.
- User-Agent: `Mozilla/5.0 (compatible; berlinstartupjobs-cli/1.0)`. Accepted as of 2026-11-30.

## Search: `GET https://berlinstartupjobs.com/wp-json/wp/v2/posts`

| Parameter | CLI flag | Notes |
|---|---|---|
| `search` | `--query` | WordPress full-text search; all words must match |
| `after` | `--jobage` | ISO timestamp, e.g. `2026-11-16T12:00:00` |
| `categories` | `--category` | Category id, resolved by name via `/wp/v2/categories?search=` |
| `page`, `per_page` | `--page` | `per_page` fixed at 20 (API max 100). A page past the end returns **400 `rest_post_invalid_page_number`**, which the CLI treats as empty |
| `orderby=date&order=desc` | - | Newest first |
| `_fields` | - | `id,date,link,title,categories,job_company,job_location` |

Response headers: `X-WP-Total`, `X-WP-TotalPages`.

Per post:

| Field | Path | Notes |
|---|---|---|
| id | `id` | numeric |
| title | `title.rendered` | HTML entities; format `"<Role> // <Company>"` |
| company | `job_company[]` | taxonomy ids → `/wp/v2/job_company?include=<ids>&_fields=id,name` |
| location | `job_location[]` | taxonomy ids → `/wp/v2/job_location?include=...` (e.g. 28075 = "Berlin, Germany", 28077 = "Remote") |
| category | `categories[]` | ids → `/wp/v2/categories?include=...` (e.g. 11 = Internships, 1798 = Operations & Support) |
| date | `date` | local time, `YYYY-MM-DDTHH:MM:SS`; CLI keeps the date part |
| url | `link` | posting page, e.g. `/operations/<slug>/` |

## Detail: `GET /wp-json/wp/v2/posts/<id>` or `/wp-json/wp/v2/posts?slug=<slug>`

`content.rendered` holds the full description as HTML. `tags[]` resolves via `/wp/v2/tags`.
No structured deadline, salary or employment-type fields; those live in the description text
when the employer states them.
