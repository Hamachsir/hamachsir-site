/* The chat and gate Workers, run in Node with a pretend network. */
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const load = async f => (await import('data:text/javascript;base64,' + fs.readFileSync(path.join(__dirname, '..', f)).toString('base64') + '#' + Math.random())).default;
const file = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const ORIGIN = 'https://hamachshir.net';

test('the retired chat worker never calls an AI model', async () => {
  let calls = 0; const w = await load('chat/chat-worker.js');
  const r = await w.fetch(new Request('https://chat.test/', { method: 'POST', body: '{"messages":[]}', headers: { Origin: ORIGIN } }), { AI: { run: async () => { calls++; } } });
  assert.equal(calls, 0); assert.match((await r.json()).reply, /רעננו/); assert.equal(r.headers.get('Access-Control-Allow-Origin'), ORIGIN);
  assert.doesNotMatch(file('workers/chat/wrangler.toml'), /\[ai\]/);
});
test('gate adds browser protections to pages and leaves other files as they are', async () => {
  const old = globalThis.fetch;
  globalThis.fetch = async r => new Response('x', { headers: { 'Content-Type': r.url.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8' } });
  try {
    const w = await load('workers/gate/worker.js');
    const h = (await w.fetch(new Request(ORIGIN + '/'), {})).headers;
    assert.equal(h.get('X-Frame-Options'), 'SAMEORIGIN'); assert.match(h.get('Content-Security-Policy'), /frame-ancestors 'self'/);
    assert.match(h.get('Permissions-Policy'), /microphone=\(self\)/); assert.ok(h.get('Referrer-Policy'));
    assert.equal((await w.fetch(new Request(ORIGIN + '/site.js'), {})).headers.get('X-Frame-Options'), null);
    assert.equal((await w.fetch(new Request(ORIGIN + '/'), { SITE_CODE: 'test' })).status, 401, 'the code still closes the site');
  } finally { globalThis.fetch = old; }
});
