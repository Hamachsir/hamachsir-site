/* מסך קוד כניסה לגרסת התצוגה. זו לא אבטחה אמיתית, רק כדי שאנשים מבחוץ לא ייכנסו בטעות. */
(function () {
  var KEY = 'hm-ok', HASH = '3cb25825a619415e255ae83eb0cd9c26684de310fb3c377ac289362e043affe7';
  var ok = false; try { ok = localStorage.getItem(KEY) === HASH; } catch (e) {}
  if (ok || window.__hmOk) return;
  var st = document.createElement('style');
  st.textContent = 'body>*:not(#hm-gate){display:none!important}#hm-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#070b15;font-family:Heebo,Arial,sans-serif;direction:rtl;padding:16px}#hm-gate form{background:#0d1322;border:1px solid rgba(31,139,255,.35);border-radius:18px;padding:28px 24px;width:100%;max-width:340px;text-align:center;color:#f2f5fb;box-shadow:0 0 40px rgba(31,139,255,.2)}#hm-gate img{height:54px;margin-bottom:10px}#hm-gate h1{font-size:20px;margin:0 0 6px}#hm-gate p{color:#9ba7bf;font-size:14px;margin:0 0 16px}#hm-gate input{width:100%;box-sizing:border-box;height:48px;border-radius:12px;border:1px solid rgba(31,139,255,.35);background:#050a18;color:#fff;font-size:20px;text-align:center;letter-spacing:4px}#hm-gate button{margin-top:12px;width:100%;height:48px;border:0;border-radius:12px;background:#1570e0;color:#fff;font-size:16px;font-weight:800;cursor:pointer}#hm-gate .err{color:#ff6b6b;font-size:14px;min-height:20px;margin-top:8px}';
  document.head.appendChild(st);
  function sha(s) { var b = new TextEncoder().encode(s); return crypto.subtle.digest('SHA-256', b).then(function (h) { return Array.prototype.map.call(new Uint8Array(h), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
  function show() {
    var g = document.createElement('div'); g.id = 'hm-gate';
    g.innerHTML = '<form><img src="img/logo.png" alt="המכשיר"><h1>האתר בבנייה</h1><p>זו גרסת תצוגה. הקלידו את קוד הכניסה שקיבלתם.</p><input type="password" inputmode="numeric" autocomplete="off" aria-label="קוד כניסה" required><button type="submit">כניסה</button><div class="err" role="alert"></div></form>';
    document.body.appendChild(g);
    var f = g.querySelector('form'), i = g.querySelector('input'); i.focus();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      sha(i.value.trim()).then(function (h) {
        if (h === HASH) { try { localStorage.setItem(KEY, h); } catch (e) {} window.__hmOk = 1; st.remove(); g.remove(); }
        else { g.querySelector('.err').textContent = 'הקוד לא נכון, נסו שוב'; i.select(); }
      });
    });
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
