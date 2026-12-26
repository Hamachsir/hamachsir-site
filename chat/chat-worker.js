// Cloudflare Worker "hamachshir-chat": retired. The chat window answers by itself in the browser (site.js), at no cost.
// This stays only for visitors whose browser still has the older site.js. It never calls an AI model, so it can't be billed for one.
const ORIGINS = ["https://hamachshir.net", "https://www.hamachshir.net"];
const REPLY = "הצ'אט עודכן. רעננו את הדף כדי להמשיך, או כתבו לנו בוואטסאפ 050-777-9355.";
export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Vary": "Origin",
      "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0], "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" };
    if (request.method === "OPTIONS") return new Response(null, { headers });
    return new Response(JSON.stringify({ reply: REPLY }), { headers });
  },
};
