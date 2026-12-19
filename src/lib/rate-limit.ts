/**
 * In-memory sliding-window rate limiter for API routes (e.g. /api/assistant).
 */
export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

const buckets = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests = Number(process.env.ASSISTANT_RATE_LIMIT_MAX ?? 20),
  windowMs = Number(process.env.ASSISTANT_RATE_LIMIT_WINDOW_MS ?? 60_000)
): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;
  const existing = (buckets.get(key) ?? []).filter((ts) => ts > cutoff);

  if (existing.length >= maxRequests) {
    buckets.set(key, existing);
    return {
      allowed: false,
      remaining: 0,
      resetAt: existing[0] + windowMs,
    };
  }

  existing.push(now);
  buckets.set(key, existing);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.length),
    resetAt: now + windowMs,
  };
}

export function resetRateLimitBuckets(): void {
  buckets.clear();
}
