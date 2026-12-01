import "server-only";

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

declare global {
  var webzaRateLimitStore: Map<string, RateLimitBucket> | undefined;
}

const maxStoreEntries = 10_000;

function getRateLimitStore(): Map<string, RateLimitBucket> {
  if (!globalThis.webzaRateLimitStore) {
    globalThis.webzaRateLimitStore = new Map<string, RateLimitBucket>();
  }

  return globalThis.webzaRateLimitStore;
}

function pruneExpiredBuckets(store: Map<string, RateLimitBucket>, now: number) {
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }

  while (store.size > maxStoreEntries) {
    const oldestKey = store.keys().next().value;
    if (!oldestKey) break;
    store.delete(oldestKey);
  }
}

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  return "unknown";
}

export function enforceAdminRateLimit(
  request: Request,
  scope: string,
  options: { windowMs?: number; max?: number; actorId?: string } = {}
): Response | null {
  const windowMs = options.windowMs ?? 60_000;
  const max = options.max ?? 40;
  const now = Date.now();
  const store = getRateLimitStore();

  if (store.size > maxStoreEntries / 2) {
    pruneExpiredBuckets(store, now);
  }

  const identity = options.actorId || getClientIp(request);
  const key = `${scope}:${identity}`;
  const current = store.get(key);

  if (!current || current.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (current.count >= max) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((current.resetAt - now) / 1000)
    );
    return Response.json(
      {
        error: "Too many requests. Please wait a moment before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSeconds) },
      }
    );
  }

  current.count += 1;
  return null;
}
