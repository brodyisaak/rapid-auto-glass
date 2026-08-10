import { describe, expect, it } from "vitest";
import { checkRateLimit, privacySafeRateKey } from "@/lib/security/rate-limit";

describe("appointment rate limiting", () => {
  it("hashes the network identifier before using it as a key", () => {
    const key = privacySafeRateKey("203.0.113.42");
    expect(key).not.toContain("203.0.113.42");
    expect(key).toMatch(/^[a-f0-9]{24}$/);
  });

  it("allows six attempts and rejects the seventh in the window", () => {
    const key = privacySafeRateKey(`test-${crypto.randomUUID()}`);
    for (let count = 0; count < 6; count += 1) expect(checkRateLimit(key).allowed).toBe(true);
    expect(checkRateLimit(key).allowed).toBe(false);
  });
});
