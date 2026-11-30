#!/usr/bin/env python3
"""Count every job application sent: documents/applications_log.csv (built from Gmail
confirmation emails) merged with submitted rows of job_search_tracker.csv, deduplicated.

Usage: python3 tools/application_count.py [--add-tracker] [--json]
  --add-tracker  append tracker rows missing from the log, so the log stays the full list
"""
import csv, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOG = ROOT / "documents" / "applications_log.csv"
TRACKER = ROOT / "job_search_tracker.csv"
STOP = {"the", "gmbh", "se", "ag", "group", "inc", "ltd", "com", "europe", "software", "via", "employer"}

def words(s):
    return {w for w in re.findall(r"[a-z0-9]+", s.lower()) if w not in STOP and len(w) > 1}

def first(s):
    w = [w for w in re.findall(r"[a-z0-9]+", s.lower()) if w not in STOP]
    return w[0] if w else ""

def same(a, b):
    """Same application: same company (first meaningful word) and roles overlap or one is blank."""
    if not first(a["company"]) or first(a["company"]) != first(b["company"]):
        return False
    ra, rb = words(a["role"]), words(b["role"])
    return not ra or not rb or bool(ra & rb)

def main():
    log = list(csv.DictReader(LOG.open())) if LOG.exists() else []
    tracker = [r for r in csv.DictReader(TRACKER.open()) if r.get("status", "").strip() not in ("", "drafted")]
    missing = [t for t in tracker if not any(same(t, l) for l in log)]
    if "--add-tracker" in sys.argv and missing:
        new = not LOG.exists()
        with LOG.open("a", newline="") as f:
            w = csv.writer(f)
            if new:
                w.writerow(["date", "company", "role"])
            for t in missing:
                w.writerow([t["date"], t["company"], t["role"]])
        log += [{"date": t["date"], "company": t["company"], "role": t["role"]} for t in missing]
        missing = []
    total = len(log) + len(missing)
    first_date = min((r["date"] for r in log + missing), default=None)
    out = {"total": total, "since": first_date, "from_log": len(log), "tracker_only": len(missing)}
    print(json.dumps(out) if "--json" in sys.argv else f"{total} applications since {first_date}")

if __name__ == "__main__":
    main()
