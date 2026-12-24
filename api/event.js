// POST /api/event {e} — anonymous daily totals of which features get used. Nothing but the event name is
// received or stored: no id, no text, no IP. Read them in the Upstash console: hash gp:ev:YYYY-MM-DD.
import { redis } from '../lib/redis.js';
import { SECURITY_HEADERS, clientIp, rateLimit, sameOrigin } from '../lib/guard.js';

export const config = { maxDuration: 10 };
export const EVENTS = new Set(['ask', 'share', 'story', 'path_start', 'path_day', 'step_done', 'step_later', 'learn', 'reminder', 'install', 'return_week']);

const reply = (status) => new Response(null, { status, headers: SECURITY_HEADERS });

export async function POST(req) {
  if (!sameOrigin(req)) return reply(403);
  if (+(req.headers.get('content-length') || 0) > 100) return reply(413);
  let e;
  try { ({ e } = await req.json()); } catch { return reply(400); }
  if (!EVENTS.has(e)) return reply(400);
  if (!redis) return reply(204);
  if (await rateLimit(clientIp(req), 'vis')) return reply(429);
  try {
    const key = 'gp:ev:' + new Date().toISOString().slice(0, 10);
    const p = redis.pipeline();
    p.hincrby(key, e, 1);
    p.expire(key, 400 * 86400);
    await p.exec();
  } catch (err) { console.error('event_error', err.name); }
  return reply(204);
}

export const GET = () => reply(405);
