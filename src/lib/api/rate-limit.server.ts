/**
 * Fixed-window limiter kept in memory. It protects one server instance only:
 * a shared limit still belongs to the edge (CDN or gateway).
 */
export function createRateLimiter(limit: number, windowMs: number, maxKeys = 1_000) {
  const windows = new Map<string, { resetAt: number; count: number }>();

  return function tryAcquire(key: string, now = Date.now()): boolean {
    const current = windows.get(key);
    if (current && current.resetAt > now) {
      if (current.count >= limit) return false;
      current.count += 1;
      return true;
    }
    windows.delete(key);
    if (windows.size >= maxKeys) {
      const oldestKey = windows.keys().next().value;
      if (oldestKey !== undefined) windows.delete(oldestKey);
    }
    windows.set(key, { resetAt: now + windowMs, count: 1 });
    return true;
  };
}
