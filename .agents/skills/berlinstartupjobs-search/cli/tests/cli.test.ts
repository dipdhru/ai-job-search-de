import { describe, expect, test } from "bun:test";
import { parseJSON, runCLI } from "./helpers";

interface SearchOut {
  meta: { count: number; page: number };
  results: { id: string; title: string; company: string | null; location: string | null; date: string | null; url: string }[];
}

describe("errors (offline)", () => {
  test("unknown flag exits 1 with JSON on stderr", async () => {
    const r = await runCLI(["search", "--bogus", "x"]);
    expect(r.exitCode).toBe(1);
    expect(JSON.parse(r.stderr).code).toBe("UNKNOWN_FLAG");
    expect(r.stdout).toBe("");
  });
  test("detail without an id exits 1", async () => {
    const r = await runCLI(["detail"]);
    expect(r.exitCode).toBe(1);
    expect(JSON.parse(r.stderr).code).toBe("NO_ID");
  });
  test("bad --jobage exits 1", async () => {
    const r = await runCLI(["search", "--jobage", "0.5"]);
    expect(r.exitCode).toBe(1);
    expect(JSON.parse(r.stderr).code).toBe("BAD_ARG");
  });
});

describe("live smoke test", () => {
  test("search returns real postings with id, title and url", async () => {
    const out = parseJSON<SearchOut>(await runCLI(["search", "-q", "data", "--limit", "3"]));
    expect(out.results.length).toBeGreaterThan(0);
    for (const r of out.results) {
      expect(r.id).toMatch(/^\d+$/);
      expect(r.title.length).toBeGreaterThan(0);
      expect(r.url).toStartWith("https://berlinstartupjobs.com/");
      expect("company" in r && "location" in r && "date" in r).toBe(true);
    }
  });
  test("detail returns a readable description", async () => {
    const out = parseJSON<SearchOut>(await runCLI(["search", "-q", "data", "--limit", "1"]));
    const d = parseJSON<{ description: string | null }>(await runCLI(["detail", out.results[0].id]));
    expect(d.description).toBeTruthy();
    expect(d.description).not.toMatch(/<[a-z]+[\s>]/i);
  });
});
