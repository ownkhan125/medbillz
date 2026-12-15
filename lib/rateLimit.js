/*
  Counts requests per key (for example a visitor's IP) in a time window and
  says when a key has made too many. Kept in the server's memory: each server
  instance counts on its own and starts again after a restart, so also turn on
  the host's rate limiting / firewall for full protection.

  Usage:
    const limited = isRateLimited(`form:${ip}`, { limit: 5, windowMs: 600_000 });
*/
const MAX_KEYS = 10_000;
const hits = new Map();

export function isRateLimited(key, { limit, windowMs }) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) forgetOldKeys(now, windowMs);
  return false;
}

// Drops keys without recent requests so memory stays small during an attack
// from many addresses; if that is not enough, the oldest keys go.
function forgetOldKeys(now, windowMs) {
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] >= windowMs) hits.delete(key);
  }
  for (const key of hits.keys()) {
    if (hits.size <= MAX_KEYS) break;
    hits.delete(key);
  }
}
