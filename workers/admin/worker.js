// Cloudflare Worker "hamachshir-admin": everything under hamachshir.net/admin opens only for the shop owner.
// The owner signs in once with GitHub; the Worker asks GitHub who it is and then keeps a session cookie.
// It also keeps the shop's own costs in a private database (D1 binding: DB). No cost, code or key may be written in this file.
// If the owner is ever locked out: remove this Worker's route in Cloudflare and /admin works as before.
const OWNER_ID = 352660742;                    // GitHub user id of the owner (public information)
const APP = "hamachshir-admin-login";          // the shop's own GitHub sign-in app (public information)
const AUTH = "https://hamachshir-cms-auth.hamachshir-api.workers.dev";
const COOKIE = "hm_admin", DAYS = 30;
// Same browser protections as the hamachshir-gate Worker, which does not run on /admin once this one does.
const HEADERS = {
  "X-Frame-Options": "SAMEORIGIN",
  "Content-Security-Policy": "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "microphone=(self), camera=(), geolocation=(), payment=(), usb=()",
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const sha = async s => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra } });

async function sessionId(request, env) {
  const m = new RegExp(`(?:^|;\\s*)${COOKIE}=([0-9a-f]{64})(?:;|$)`).exec(request.headers.get("Cookie") || "");
  if (!m) return null;
  const id = await sha(m[1]);
  const row = await env.DB.prepare("SELECT id FROM sessions WHERE id = ? AND expires > ?").bind(id, Date.now()).first();
  return row ? id : null;
}
// The token must belong to the owner AND come from the shop's own sign-in app, not from some other site the owner uses.
async function isOwner(token) {
  if (typeof token !== "string" || !/^[\w.-]{20,1024}$/.test(token)) return false;
  const ask = async path => {
    const r = await fetch("https://api.github.com" + path, { headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "User-Agent": "hamachshir-admin" } });
    return r.ok ? r.json() : null;
  };
  const user = await ask("/user");
  if (!user || user.id !== OWNER_ID) return false;
  const apps = await ask("/user/installations?per_page=100");
  return !!apps && Array.isArray(apps.installations) && apps.installations.some(i => i.app_slug === APP);
}
async function login(request, env) {
  const body = await request.json().catch(() => ({}));
  if (!(await isOwner(body && body.token))) return json({ error: "not_allowed" }, 403);
  const secret = hex(crypto.getRandomValues(new Uint8Array(32))), now = Date.now();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sessions WHERE expires < ?").bind(now),
    env.DB.prepare("INSERT INTO sessions (id, expires) VALUES (?, ?)").bind(await sha(secret), now + DAYS * 864e5),
  ]);
  return json({ ok: true }, 200, { "Set-Cookie": `${COOKIE}=${secret}; Path=/admin; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax` });
}
async function allCosts(env) {
  const { results } = await env.DB.prepare("SELECT name, cost, supplier, date, note FROM costs").all();
  return json({ items: results });
}
async function saveCosts(request, env) {
  const body = await request.json().catch(() => null), list = body && body.changes;
  const ok = Array.isArray(list) && list.length > 0 && list.length <= 1000 && list.every(c => c && typeof c.name === "string" && c.name && c.name.length <= 300 &&
    (c.cost === null || (typeof c.cost === "number" && c.cost > 0 && c.cost < 1e6)));
  if (!ok) return json({ error: "invalid" }, 400);
  const today = new Date().toISOString().slice(0, 10);
  await env.DB.batch(list.map(c => c.cost === null
    ? env.DB.prepare("DELETE FROM costs WHERE name = ?").bind(c.name)
    : env.DB.prepare("INSERT INTO costs (name, cost, supplier, date, note) VALUES (?1, ?2, '', ?3, 'הוזן ידנית') ON CONFLICT(name) DO UPDATE SET cost = ?2, supplier = '', date = ?3, note = 'הוזן ידנית'").bind(c.name, c.cost, today)));
  return allCosts(env);
}

function loginPage() {
  return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>כניסה לניהול · המכשיר</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#faf8f4;color:#16181d;font:17px/1.5 Assistant,Arial,sans-serif;padding:20px;box-sizing:border-box}main{max-width:360px}h1{font-size:26px;margin:0 0 6px}p{margin:0 0 18px}button{width:100%;min-height:52px;border:0;border-radius:8px;background:#1257b8;color:#fff;font:700 17px Assistant,Arial,sans-serif;cursor:pointer}button:disabled{opacity:.55}:focus-visible{outline:3px solid #16181d;outline-offset:2px}#msg{color:#b3261e;margin-top:14px;min-height:26px}</style></head>
<body><main><h1>ניהול האתר</h1><p>הדף פתוח רק לבעל החנות. נכנסים עם חשבון ה-GitHub של החנות.</p><button id="go" type="button">כניסה עם GitHub</button><p id="msg" role="alert"></p></main>
<script>
(function () {
  var AUTH = ${JSON.stringify(AUTH)}, KEY = 'hm-prices-auth', go = document.getElementById('go'), msg = document.getElementById('msg');
  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function keep(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  async function enter(token) {
    var r = await fetch('/admin/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: token }) });
    if (r.ok) { location.reload(); return true; }
    return false;
  }
  async function refresh(a) {
    var r = await fetch(AUTH + '/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: a.refresh }) });
    var d = await r.json().catch(function () { return {}; });
    if (!d.access_token) return null;
    keep({ token: d.access_token, refresh: d.refresh_token || a.refresh });
    return d.access_token;
  }
  /* מי שכבר נכנס למסך המחירים בדפדפן הזה לא צריך להיכנס שוב */
  async function known() {
    var a = read(); if (!a || !a.token) return;
    go.disabled = true; msg.textContent = '';
    try { if (await enter(a.token)) return; var t = a.refresh && await refresh(a); if (t && await enter(t)) return; } catch (e) {}
    go.disabled = false;
  }
  go.onclick = function () {
    msg.textContent = '';
    var pop = window.open(AUTH + '/auth?provider=github&site_id=' + encodeURIComponent(location.hostname), 'hm-auth', 'width=600,height=700');
    if (!pop) { msg.textContent = 'הדפדפן חסם את חלון הכניסה. צריך לאשר חלונות קופצים ולנסות שוב.'; return; }
    window.addEventListener('message', async function on(e) {
      if (e.origin !== AUTH || typeof e.data !== 'string') return;
      if (e.data === 'authorizing:github') { e.source.postMessage(e.data, AUTH); return; }
      var m = /^authorization:github:(success|error):(.*)$/.exec(e.data); if (!m) return;
      window.removeEventListener('message', on); pop.close();
      var d = JSON.parse(m[2]);
      if (m[1] === 'error' || !d.token) { msg.textContent = 'הכניסה לא הצליחה. נסו שוב.'; return; }
      go.disabled = true;
      try { if (await enter(d.token)) { keep({ token: d.token, refresh: d.refreshToken || '' }); return; } msg.textContent = 'לחשבון הזה אין גישה לניהול.'; } catch (x) { msg.textContent = 'הכניסה לא הצליחה. נסו שוב.'; }
      go.disabled = false;
    });
  };
  known();
})();
</script></body></html>`;
}

async function handle(request, env) {
  const url = new URL(request.url), api = url.pathname.startsWith("/admin/api/") ? url.pathname.slice(11) : "";
  // Changes are accepted only from the site itself, so another site can't use the owner's cookie
  if (request.method !== "GET" && request.method !== "HEAD" && request.headers.get("Origin") !== url.origin) return json({ error: "origin" }, 403);
  if (api === "login" && request.method === "POST") return login(request, env);
  const id = await sessionId(request, env);
  if (!id) {
    if (api || request.method !== "GET" || !(request.headers.get("Accept") || "").includes("text/html")) return json({ error: "login" }, 401);
    return new Response(loginPage(), { status: 401, headers: { "Content-Type": "text/html; charset=utf-8", ...HEADERS } });
  }
  if (api === "logout" && request.method === "POST") {
    await env.DB.prepare("DELETE FROM sessions WHERE id = ?").bind(id).run();
    return json({ ok: true }, 200, { "Set-Cookie": `${COOKIE}=; Path=/admin; Max-Age=0; HttpOnly; Secure; SameSite=Lax` });
  }
  if (api === "costs" && request.method === "GET") return allCosts(env);
  if (api === "costs" && request.method === "PUT") return saveCosts(request, env);
  if (api) return json({ error: "not_found" }, 404);
  const r = await fetch(request), out = new Response(r.body, r);
  const html = (r.headers.get("Content-Type") || "").includes("text/html");
  for (const [k, v] of Object.entries(HEADERS)) if (html || k === "Cache-Control") out.headers.set(k, v);
  return out;
}
export default {
  async fetch(request, env) {
    // Any fault keeps the door closed
    try { return await handle(request, env); } catch (e) { console.error(e); return json({ error: "server" }, 500); }
  },
};
