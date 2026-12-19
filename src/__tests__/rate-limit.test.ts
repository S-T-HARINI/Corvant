import { describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimitBuckets } from "@/lib/rate-limit";

describe("rate-limit sliding window", () => {
  it("permits requests up to cap and blocks excess", () => {
    resetRateLimitBuckets();
    const r1 = checkRateLimit("k1", 2, 10_000);
    const r2 = checkRateLimit("k1", 2, 10_000);
    const r3 = checkRateLimit("k1", 2, 10_000);
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(false);
    expect(r3.remaining).toBe(0);
  });
});
