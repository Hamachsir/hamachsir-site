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
test('gate refuses encoded addresses that lead to /admin', async () => {
  const old = globalThis.fetch; globalThis.fetch = async () => new Response('x');
  try {
    const w = await load('workers/gate/worker.js'), status = async p => (await w.fetch(new Request(ORIGIN + p), {})).status;
    for (const p of ['/x/..%2fadmin/prices/', '/x%2f..%2fadmin/', '/%2fadmin/', '/..%5cadmin/', '/%61dmin/', '/x/%2e%2e%2fadmin/']) assert.equal(await status(p), 404, p);
    for (const p of ['/', '/product.html?p=admin', '/img/%D7%90%20b.webp', '/bad%zz', '/guides/admin/']) assert.equal(await status(p), 200, p);
  } finally { globalThis.fetch = old; }
});
test('the admin worker opens /admin and the costs only for the owner', async () => {
  const w = await load('workers/admin/worker.js'), old = globalThis.fetch, sessions = new Map();
  const DB = {
    prepare: sql => ({ bind: (...a) => ({
      first: async () => (sessions.get(a[0]) > a[1] ? { id: a[0] } : null),
      run: async () => { if (sql.startsWith('INSERT INTO sessions')) sessions.set(a[0], a[1]); if (sql.startsWith('DELETE FROM sessions WHERE id')) sessions.delete(a[0]); },
    }), all: async () => ({ results: [{ name: 'x', cost: 1 }] }) }),
    batch: async list => { for (const s of list) await s.run(); },
  };
  const tokens = { owner_token_0000000000: [352660742, 'hamachshir-admin-login'], stranger_token_00000000: [5, 'hamachshir-admin-login'], other_app_token_0000000: [352660742, 'other'] };
  globalThis.fetch = async (u, o) => {
    const url = new URL(u.url || u);
    if (url.hostname !== 'api.github.com') return new Response('the page', { headers: { 'Content-Type': 'text/html' } });
    const t = tokens[o.headers.Authorization.slice(7)];
    return !t ? new Response('{}', { status: 401 }) : Response.json(url.pathname === '/user' ? { id: t[0] } : { installations: [{ app_slug: t[1] }] });
  };
  const go = (p, o = {}) => w.fetch(new Request(ORIGIN + p, o), { DB });
  const login = (token, origin = ORIGIN) => go('/admin/api/login', { method: 'POST', body: JSON.stringify({ token }), headers: { Origin: origin } });
  try {
    for (const p of ['/admin', '/admin/', '/admin/config.yml', '/admin/prices/prices.js', '/admin/api/costs']) assert.equal((await go(p)).status, 401, p);
    assert.equal((await go('/admin/api/costs', { headers: { Cookie: 'hm_admin=' + '0'.repeat(64) } })).status, 401, 'made-up cookie');
    for (const t of ['stranger_token_00000000', 'other_app_token_0000000', 'made_up_token_000000000']) assert.equal((await login(t)).status, 403, t);
    assert.equal((await login('owner_token_0000000000', 'https://evil.test')).status, 403, 'another site');
    const set = (await login('owner_token_0000000000')).headers.get('Set-Cookie');
    assert.match(set, /HttpOnly; Secure; SameSite=Lax/);
    const Cookie = set.split(';')[0];
    assert.equal(await (await go('/admin/prices/', { headers: { Cookie } })).text(), 'the page');
    assert.equal((await (await go('/admin/api/costs', { headers: { Cookie } })).json()).items.length, 1);
    assert.equal((await go('/admin/api/costs', { method: 'PUT', body: '{}', headers: { Cookie, Origin: 'https://evil.test' } })).status, 403);
    await go('/admin/api/logout', { method: 'POST', headers: { Cookie, Origin: ORIGIN } });
    assert.equal((await go('/admin/', { headers: { Cookie } })).status, 401, 'signed out');
    assert.equal((await w.fetch(new Request(ORIGIN + '/admin/', { headers: { Cookie } }), {})).status, 500, 'a fault keeps it closed');
  } finally { globalThis.fetch = old; }
});
