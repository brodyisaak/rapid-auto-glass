import { createHmac } from "node:crypto";

interface Entry { count: number; resetAt: number }
const entries = new Map<string, Entry>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 6;

export function privacySafeRateKey(ip: string | null) {
  const secret = process.env.RATE_LIMIT_SECRET ?? "local-preview-rate-limit-secret";
  return createHmac("sha256", secret).update(ip || "unknown").digest("hex").slice(0, 24);
}

export function checkRateLimit(key: string, now = Date.now()) {
  const current = entries.get(key);
  if (!current || current.resetAt <= now) {
    entries.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (current.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000) };
  }
  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimitsForTests() {
  entries.clear();
}
