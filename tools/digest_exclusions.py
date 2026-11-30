#!/usr/bin/env python3
"""List ranked jobs in job_scraper/seen_jobs.json that match a row in job_search_tracker.csv.

Used by the daily job digest so it never emails a job the candidate already applied to
(or drafted). The /rank tracker exclusion matches company+role exactly; job boards add
gender tags, contract lengths and legal suffixes ("Data Analyst (d/f/m) - Customer Service
(18 months)" vs "Data Analyst - Customer Service"), so exact matching lets applied jobs
through. This matches on:
  1. the same posting URL (query string ignored), or
  2. the same normalized company AND similar title (token overlap >= 0.6).

Output: JSON {"exclude": [{"key", "company", "title", "tracker_company", "tracker_role",
"tracker_status", "reason"}], "count": N}. Reads only; never writes state.
"""
import csv
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SEEN = ROOT / "job_scraper" / "seen_jobs.json"
TRACKER = ROOT / "job_search_tracker.csv"

LEGAL = r"\b(gmbh|se|ag|ug|kg|co|group|inc|ltd|holding|deutschland|germany|jobs|careers)\b"
STOP = {"m", "f", "d", "w", "x", "all", "genders", "the", "and", "of", "for", "in",
        "months", "month", "befristet", "fixed", "term", "remote", "berlin", "hybrid"}


def norm_company(s: str) -> str:
    s = re.sub(LEGAL, " ", (s or "").lower())
    return re.sub(r"[^a-z0-9]", "", s)


def title_tokens(s: str) -> set:
    s = re.sub(r"\([^)]*\)", " ", (s or "").lower())  # drop (m/f/d), (18 months), (Associate)
    toks = set(re.findall(r"[a-z0-9]+", s))
    return {t for t in toks if t not in STOP and not t.isdigit()}


def norm_url(u: str) -> str:
    return (u or "").split("?")[0].split("#")[0].rstrip("/").lower()


def companies_match(a: str, b: str) -> bool:
    a, b = norm_company(a), norm_company(b)
    return bool(a) and bool(b) and (a in b or b in a)


def titles_match(a: str, b: str) -> bool:
    ta, tb = title_tokens(a), title_tokens(b)
    if not ta or not tb:
        return False
    return len(ta & tb) / min(len(ta), len(tb)) >= 0.6


def main() -> int:
    if not SEEN.exists() or not TRACKER.exists():
        print(json.dumps({"error": "seen_jobs.json or job_search_tracker.csv not found"}))
        return 1
    seen = json.loads(SEEN.read_text(encoding="utf-8")).get("seen", {})
    rows = list(csv.DictReader(TRACKER.open(encoding="utf-8")))
    out = []
    for key, e in seen.items():
        for r in rows:
            reason = None
            if norm_url(r.get("source")) and norm_url(r.get("source")) == norm_url(e.get("url")):
                reason = "same posting URL"
            elif companies_match(r.get("company"), e.get("company")) and titles_match(r.get("role"), e.get("title")):
                reason = "same company and similar title"
            if reason:
                out.append({"key": key, "company": e.get("company"), "title": e.get("title"),
                            "tracker_company": r.get("company"), "tracker_role": r.get("role"),
                            "tracker_status": r.get("status"), "reason": reason})
                break
    print(json.dumps({"exclude": out, "count": len(out)}, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
