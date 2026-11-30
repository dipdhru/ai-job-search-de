import { describe, expect, test } from "bun:test"
import { parseApplicants, parseJobDetail } from "../src/helpers"

describe("parseApplicants", () => {
  test("plain count", () => expect(parseApplicants("192 applicants")).toBe(192))
  test("over N reads as above N", () => expect(parseApplicants("Over 200 applicants")).toBe(201))
  test("among the first N reads as 0", () => expect(parseApplicants("Be among the first 25 applicants")).toBe(0))
  test("thousands separator", () => expect(parseApplicants("1,024 applicants")).toBe(1024))
  test("absent", () => expect(parseApplicants(null)).toBeNull())
})

describe("parseJobDetail applicants", () => {
  test("reads the top-card caption, not the description", () => {
    const html = `<h2 class="top-card-layout__title">Data Analyst</h2>
      <span class="num-applicants__caption topcard__flavor--metadata">
          73 applicants
      </span>
      <div class="show-more-less-html__markup">We consider all 500 applicants equally.</div>`
    const job = parseJobDetail(html, "123")
    expect(job.applicants).toBe(73)
    expect(job.applicantsText).toBe("73 applicants")
  })
  test("no caption gives null", () => {
    const job = parseJobDetail(`<div class="show-more-less-html__markup">x</div>`, "1")
    expect(job.applicants).toBeNull()
  })
})
