// Cloudflare Worker: code gate for hamachshir.net. The code is stored as a Secret named SITE_CODE.
// Copied from the deployed Worker "hamachshir-gate" on 2026-12-12, then extended here.
// To open the site to everyone: delete the SITE_CODE secret (the gate then passes every request through),
// or remove the Worker's route in Cloudflare.
const COOKIE = "hm_gate";
async function token(code) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("hamachshir-gate:" + code));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function page(err) {
  return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>המכשיר</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070b15;font-family:Heebo,Arial,sans-serif;color:#f2f5fb;padding:16px;box-sizing:border-box}form{background:#0d1322;border:1px solid rgba(31,139,255,.35);border-radius:18px;padding:28px 24px;width:100%;max-width:340px;text-align:center;box-shadow:0 0 40px rgba(31,139,255,.2)}img{height:54px;margin-bottom:10px}h1{font-size:20px;margin:0 0 6px}p{color:#9ba7bf;font-size:14px;margin:0 0 16px}input{width:100%;box-sizing:border-box;height:48px;border-radius:12px;border:1px solid rgba(31,139,255,.35);background:#050a18;color:#fff;font-size:20px;text-align:center;letter-spacing:4px}button{margin-top:12px;width:100%;height:48px;border:0;border-radius:12px;background:#1570e0;color:#fff;font-size:16px;font-weight:800;cursor:pointer}.err{color:#ff6b6b;font-size:14px;min-height:20px;margin-top:8px}</style></head><body><form method="post" action="/__gate"><img src="/img/logo.png" alt="המכשיר"><h1>האתר בבנייה</h1><p>הקלידו את קוד הכניסה שקיבלתם.</p><input name="code" type="password" inputmode="numeric" autocomplete="off" aria-label="קוד כניסה" autofocus required><button type="submit">כניסה</button><div class="err" role="alert">${err ? "הקוד לא נכון, נסו שוב" : ""}</div></form></body></html>`;
}
// Browser protections added to every page: no framing by other sites, no full address sent to other sites,
// and only this site may ask for the microphone (used by the voice mode of the price screen).
const HEADERS = {
  "X-Frame-Options": "SAMEORIGIN",
  "Content-Security-Policy": "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "microphone=(self), camera=(), geolocation=(), payment=(), usb=()",
};
// /admin is served only by the hamachshir-admin Worker, which asks for the owner's sign-in. An address that reaches
// this Worker but means /admin once decoded (such as /x/..%2fadmin/) is a way around that sign-in, so it is refused.
function hiddenAdmin(url) {
  let path = url.pathname;
  try { path = decodeURIComponent(path); } catch (e) { /* not decodable: checked as it is */ }
  return /^\/admin/i.test(new URL(url.origin + path.replace(/[\\/]+/g, "/")).pathname);
}
async function site(request) {
  const r = await fetch(request);
  if (!(r.headers.get("Content-Type") || "").includes("text/html")) return r;
  const out = new Response(r.body, r);
  for (const [k, v] of Object.entries(HEADERS)) out.headers.set(k, v);
  return out;
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (hiddenAdmin(url)) return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain", "Cache-Control": "no-store" } });
    const code = env.SITE_CODE;
    if (!code) return site(request);
    const good = await token(code);
    if (url.pathname === "/__gate" && request.method === "POST") {
      const form = await request.formData();
      if (String(form.get("code") || "").trim() === code) {
        return new Response(null, { status: 303, headers: { "Location": "/", "Set-Cookie": `${COOKIE}=${good}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax` } });
      }
      return new Response(page(true), { status: 401, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
    }
    const cookies = request.headers.get("Cookie") || "";
    if (cookies.split(/;\s*/).includes(`${COOKIE}=${good}`)) return site(request);
    if (url.pathname === "/img/logo.png") return fetch(request);
    return new Response(page(false), { status: 401, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
  },
};
