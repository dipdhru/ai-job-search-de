# Search Queries for Job Scraper

<!-- SETUP: Customize these queries based on your skills, target roles, and location -->

## Installed portal CLIs (primary for `/scrape`)

`/scrape` discovers every portal skill under `.agents/skills/*/SKILL.md` and runs its CLI first. Shipped country-agnostic CLIs include `linkedin-search` and `freehire-search`; Danish demos and any skill you add with `/add-portal` are included the same way. You do **not** need a matching `site:` line below for those CLIs to run.

The `site:` query templates in this file are the **WebSearch fallback** — for portals without a CLI, company career pages, or when a CLI fails.

**Language scope:** write every query category in every language listed in your CLAUDE.md Languages table (typically 1-2, sometimes more). A posting requiring a language you have *not* declared, as a job condition, is excluded before scoring; a posting requiring a *higher level* than you declared in a language you *do* work in is flagged for your own judgment, not excluded — see `04-job-evaluation.md`'s Language Gate, the single source of truth for this rule. Translate each category's keywords rather than machine-translating word-for-word (e.g. "Frontend Developer" -> "Desarrollador Frontend", not a literal word-for-word translation) if you work in more than one language.

## Search Sites

Primary (your market's job boards - scaffold one with `/add-portal`):
- **[YOUR_JOB_BOARD]** - your market's largest general job board
- **linkedin.com/jobs** - LinkedIn job listings (filter: [YOUR_COUNTRY] / [YOUR_CITY]); also covered by `linkedin-search` CLI
- **[YOUR_INDUSTRY_JOB_BOARD]** - a niche/industry board for your field (optional)
- **[YOUR_ADDITIONAL_JOB_BOARD]** - another major board for your market (optional)

German market (this fork): `arbeitsagentur-search` and `arbeitnow-search` run as CLIs. The large commercial boards below have no CLI, because they block automated fetching or forbid it in their terms, so reach them only through these WebSearch `site:` queries:
- **stepstone.de** - largest commercial board: `site:stepstone.de/stellenangebote "[YOUR_PRIMARY_JOB_TITLE_1]" [YOUR_CITY]`
- **de.indeed.com** - `site:de.indeed.com "[YOUR_PRIMARY_JOB_TITLE_1]" [YOUR_CITY]`
- **xing.com/jobs** - DACH professional network: `site:xing.com/jobs "[YOUR_PRIMARY_JOB_TITLE_1]" [YOUR_CITY]`
- **berlinstartupjobs.com** - Berlin start-ups; has a CLI since 2026-11-30 (`berlinstartupjobs-search`). Search it with short keywords (`-q data`, `-q founder`, `-q analyst`) and `-c Internships`, plus `--jobage 14`. Use `site:berlinstartupjobs.com` WebSearch only if the CLI fails
- **get-in-it.de** - IT graduates (optional)
- **service.bund.de** / **interamt.de** - public-sector roles (optional)

Search German titles as well as English ones (e.g. "Softwareentwickler" alongside "Software Engineer", "Datenanalyst" alongside "Data Analyst").

Secondary (company career pages via Google):
- Direct Google searches with `site:` filters for known target companies

## Query Categories

Queries are grouped by priority. Write **each category in every language from your Languages table** (see Language scope above). Combine each query with your location terms (e.g. your city, region, or metro area) where the site supports it.

**Organize by function, not job title.** The same underlying work carries different titles across companies and markets (a "Data Scientist" role at one employer may be posted as "Insights Analyst" or "Data Consultant" at another). Name each priority category after the function it covers, and list several plausible job titles as query variants within that category rather than betting an entire priority tier on one exact title string.

### Priority 1: [YOUR_PRIMARY_ROLE_TYPE]

These match your strongest and most desired career direction.

```
site:[YOUR_JOB_BOARD] "[YOUR_PRIMARY_JOB_TITLE_1]" [YOUR_CITY]
site:[YOUR_JOB_BOARD] "[YOUR_PRIMARY_JOB_TITLE_2]" [YOUR_CITY]
site:[YOUR_JOB_BOARD] "[YOUR_KEY_SKILL]" [YOUR_CITY]
site:linkedin.com/jobs "[YOUR_PRIMARY_JOB_TITLE_1]" [YOUR_COUNTRY]
```

### Priority 2: [YOUR_DOMAIN_EXPERTISE]

These match your domain expertise.

```
site:[YOUR_JOB_BOARD] [YOUR_DOMAIN_KEYWORD_1] [YOUR_CITY] OR [YOUR_REGION]
site:[YOUR_JOB_BOARD] [YOUR_DOMAIN_KEYWORD_2] [YOUR_COUNTRY]
site:linkedin.com/jobs [YOUR_DOMAIN_KEYWORD_1] [YOUR_CITY] [YOUR_COUNTRY]
```

### Priority 3: [YOUR_ADJACENT_ROLE_TYPE]

Adjacent roles you could pivot into.

```
site:[YOUR_JOB_BOARD] "[YOUR_ADJACENT_TITLE_1]" [YOUR_KEY_SKILL] [YOUR_CITY]
site:[YOUR_JOB_BOARD] "[YOUR_ADJACENT_TITLE_2]" [YOUR_KEY_SKILL] [YOUR_CITY]
```

### Priority 4: Broader Technical / Consulting

Wider net for general technical roles.

```
site:[YOUR_JOB_BOARD] [YOUR_KEY_SKILL] developer [YOUR_CITY]
site:linkedin.com/jobs "[YOUR_KEY_SKILL] developer" [YOUR_CITY]
site:[YOUR_JOB_BOARD] "technical consultant" [YOUR_DOMAIN] [YOUR_CITY]
```

### This candidate: Founder's Associate / start-up generalist (added 2026-11-30)

Start-up roles that sit next to the founders and lean heavily on analytics. These are titled differently from company to company, so search all the variants. They are mostly posted by Berlin start-ups and scale-ups, and mostly in English.

Title variants for portal CLIs (`--query` / `--key` per each portal's SKILL.md):
- Founder's Associate, Founders Associate, Founder Associate
- Associate to the Founders, Associate to the CEO
- Chief of Staff (junior or associate level only), Strategy & Operations Associate, BizOps Associate, Business Operations Associate
- Venture Builder / Venture Development Associate

```
site:berlinstartupjobs.com "founder's associate" OR "founders associate"
site:linkedin.com/jobs "founder's associate" Berlin
site:stepstone.de/stellenangebote "founders associate"
site:xing.com/jobs "founder's associate" OR "associate to the founders"
```

### This candidate: Internships, graduate-level only (added 2026-11-30)

The candidate will consider internships for the right role (see `04-job-evaluation.md`, Internships). Search data, analytics, AI and founder's-office internships:
- Data Analyst Intern, Data Science Intern, AI / ML Intern, Business Intelligence Intern, Analytics Intern
- Founder's Associate Intern, Strategy / BizOps Intern
- German titles: Praktikum Data Analytics, Praktikant Data Science, Praktikum Business Intelligence

```
site:linkedin.com/jobs "data analyst intern" OR "data science intern" Germany
site:berlinstartupjobs.com intern data OR analytics
site:stepstone.de/stellenangebote "Praktikum" "Data Analytics" OR "Data Science"
```

**Skip at scrape time** (store as `skipped`, fit `low`): postings that require current university enrolment. That means **Werkstudent / working student** roles and **Pflichtpraktikum** (mandatory internships), or ads saying "eingeschriebene/r Student/in", "enrolled student" or "Immatrikulationsbescheinigung". The candidate graduated in Nov 2025 and is not enrolled, so these are ineligible. Keep voluntary internships, "graduate internships" and any internship whose ad says nothing about enrolment.

## Location Filter

The candidate is based in Berlin and open to **any location in Germany**, including relocation within Germany (confirmed 2026-11-17). Acceptable areas:
- Berlin (preferred when two roles are otherwise equal)
- Any other city in Germany
- Remote roles with a German employer or a Germany-wide remote setup
- Outside Germany: not stated; keep but flag for the user

Search Germany-wide: use `--country DE` / no city filter where a portal supports it, alongside the Berlin queries.

## Language Filter

Your working languages and levels are in CLAUDE.md's Languages table. When filtering scraped results, apply `04-job-evaluation.md`'s Language Gate: a posting requiring a language you haven't declared at all is excluded; a posting requiring a higher level than you declared in a language you do work in is not excluded, flag it clearly instead (see `job-scraper/SKILL.md`'s Step 3 "Quick Fit Assessment" for how the flag surfaces in `/scrape` output). Postings simply *written* in a language you don't work in, that don't require it on the job, are fine.

**This candidate (set 2026-11-17):** match German as **A2** (see `04-job-evaluation.md`, Candidate-specific German rule). Prefer English-language postings: run English job titles first (Data Analyst, Product Analyst, BI Analyst, Business Analyst, plus the Founder's Associate and graduate-internship titles listed above) and treat German-only ads, or ads asking for German above A2, as low priority. In the `/scrape` table, mark them ⚠ German above A2.

## Date Filter

Only include jobs posted within the last 14 days, or with an application deadline that has not yet passed. If a posting date cannot be determined, include it but flag as "date unknown".

## Adapting Queries

If the user specifies a focus area, select queries from the matching category and also generate 2-3 custom queries for that focus. For example:
- "/scrape [focus_area]" -> relevant category queries + custom focus-specific queries
