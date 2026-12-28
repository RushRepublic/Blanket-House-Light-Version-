// A small in-memory limiter for the public endpoints (tracking and enquiries), so one visitor or bot
// cannot flood the dashboard with fake numbers. Counts reset when the app restarts, which is fine here.

const g = globalThis as unknown as { __blanketHits?: Map<string, number[]> };

/** Returns true if this key may go ahead, false if it has used up its `max` hits in the last `windowMs`. */
export function allow(key: string, max: number, windowMs: number): boolean {
  const hits: Map<string, number[]> = (g.__blanketHits ??= new Map());
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t: number) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t: number) => now - t < windowMs)) hits.delete(k);
  return true;
}
