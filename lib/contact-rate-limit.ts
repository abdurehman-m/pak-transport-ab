const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

type Bucket = { count: number; windowStart: number };

const buckets = new Map<string, Bucket>();

function prune(now: number) {
  if (buckets.size < 2000) return;
  for (const [ip, b] of buckets) {
    if (now - b.windowStart > WINDOW_MS) buckets.delete(ip);
  }
}

/** Returns `true` if the IP should be blocked (too many requests). */
export function isContactRateLimited(ip: string): boolean {
  const now = Date.now();
  prune(now);

  let b = buckets.get(ip);
  if (!b || now - b.windowStart > WINDOW_MS) {
    b = { count: 0, windowStart: now };
    buckets.set(ip, b);
  }

  if (b.count >= MAX_REQUESTS) return true;
  b.count += 1;
  return false;
}
