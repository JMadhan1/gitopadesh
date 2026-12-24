import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { POST } from '../api/event.js';

const read = (p) => JSON.parse(readFileSync(new URL('../' + p, import.meta.url), 'utf8'));
const call = (e, origin = 'http://x.test') => POST(new Request('http://x.test/api/event', { method: 'POST',
  headers: { 'content-type': 'application/json', origin, host: 'x.test' }, body: JSON.stringify({ e }) }));

test('every path has seven days, real verses and all three languages', () => {
  const idx = read('lib/verse-index.json');
  for (const p of read('data/paths.json')) {
    assert.equal(p.days.length, 7, p.slug);
    for (const d of p.days) { assert.ok(idx[d.v], d.v); for (const l of ['en', 'hi', 'te']) assert.ok(d.a[l] && p.title[l] && p.intro[l]); }
  }
});

test('the counter accepts only known event names from our own pages', async () => {
  assert.equal((await call('share')).status, 204);
  assert.equal((await call('anything else')).status, 400);
  assert.equal((await call('share', 'http://evil.test')).status, 403);
});
