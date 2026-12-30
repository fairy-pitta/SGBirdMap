import { afterEach, describe, expect, it, vi } from "vitest"
import { formatDate } from "../utils"

describe("formatDate", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("test_format_date_keeps_local_midnight_in_singapore", () => {
    vi.stubEnv("TZ", "Asia/Singapore")
    expect(formatDate(new Date(2025, 0, 1))).toBe("2025-01-01")
    expect(formatDate(new Date(2025, 11, 31))).toBe("2025-12-31")
  })

  it("test_format_date_keeps_local_evening_west_of_utc", () => {
    vi.stubEnv("TZ", "America/Los_Angeles")
    expect(formatDate(new Date(2024, 1, 29, 23, 30))).toBe("2024-02-29")
  })
})
