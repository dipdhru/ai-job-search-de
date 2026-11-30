import { describe, expect, test } from "bun:test";
import { afterFromJobage, htmlToText, parseDetailRef, splitTitle, stripInvisible, toCard } from "../src/helpers";

describe("splitTitle", () => {
  test("splits role and company on the last ' // '", () => {
    expect(splitTitle("Data &amp; AI Analyst // DataSmart Point GmbH")).toEqual({ title: "Data & AI Analyst", company: "DataSmart Point GmbH" });
    expect(splitTitle("CI/CD Engineer // A // B")).toEqual({ title: "CI/CD Engineer // A", company: "B" });
  });
  test("no separator keeps the whole title", () => {
    expect(splitTitle("Founders Associate")).toEqual({ title: "Founders Associate", company: null });
  });
});

describe("toCard", () => {
  test("prefers taxonomy names and fills nulls, never omits keys", () => {
    const card = toCard(
      { id: 7, title: { rendered: "Analyst // Fallback Co" }, job_company: [1], job_location: [], categories: [] },
      { company: new Map([[1, "Real Co"]]), location: new Map(), category: new Map() },
    );
    expect(card).toEqual({ id: "7", title: "Analyst", company: "Real Co", location: null, category: null, date: null, url: "https://berlinstartupjobs.com/?p=7" });
  });
});

describe("parseDetailRef", () => {
  test("accepts ids, slugs and ?p= links on the portal only", () => {
    expect(parseDetailRef("451312")).toEqual({ id: "451312" });
    expect(parseDetailRef("https://berlinstartupjobs.com/engineering/some-job-co/")).toEqual({ slug: "some-job-co" });
    expect(parseDetailRef("https://berlinstartupjobs.com/?p=42")).toEqual({ id: "42" });
    expect(parseDetailRef("https://evil.example/engineering/x/")).toBeNull();
    expect(parseDetailRef("not a url")).toBeNull();
  });
});

describe("afterFromJobage", () => {
  test("maps days to an ISO timestamp, and 'all' to null", () => {
    expect(afterFromJobage(1, new Date("2026-11-30T12:00:00Z"))).toBe("2026-11-29T12:00:00");
    expect(afterFromJobage(9999)).toBeNull();
  });
});

describe("output hygiene", () => {
  test("hidden markup and invisible characters never reach the output", () => {
    const text = htmlToText('<p>Visible</p><!-- secret --><div style="display:none">hidden</div><ul><li>one</li></ul>');
    expect(text).toBe("Visible\n\n• one");
    expect(stripInvisible({ t: "a​b\u{E0041}c" })).toEqual({ t: "abc" });
  });
});
