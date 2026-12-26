/* מסך המחירים (hamachshir.net/admin/prices/).
   הרשימה נבנית על ידי site.js עצמו, כך שהיא תמיד זהה למה שהלקוח רואה.
   שמירה: קוראים את הקבצים העדכניים מ-GitHub, משנים רק את השדות שנערכו, ומעלים commit אחד. */
(function () {
  'use strict';
  var REPO = 'https://api.github.com/repos/Hamachsir/hamachsir-site';
  /* העלויות של החנות נמצאות במסד נתונים פרטי, מאחורי הכניסה של workers/admin. אסור להעתיק עלות לשום קובץ באתר */
  var PUBLIC = ['price', 'old_price', 'out_of_stock', 'hidden'];   // רק השדות האלה נכתבים לקבצים של האתר
  var VAT = 1.18;
  var AUTH = 'https://hamachshir-cms-auth.hamachshir-api.workers.dev';
  var FILES = ['prices.json', 'products.json'];
  var K_AUTH = 'hm-prices-auth', K_DRAFT = 'hm-prices-draft', K_VOICE = 'hm-prices-voice', K_COSTS = 'hm-prices-hide-costs';
  var MARK = '@@key:';

  var items = [];        // כל המוצרים שהאתר מכיר, גם המוסתרים
  var byKey = {};
  var cats = [];
  var changes = read(K_DRAFT) || {};   // { key: { price, old_price, out_of_stock, hidden, removed, cost } }
  var bad = {};          // שדות עם ערך לא תקין
  var view = { tab: 'shown', cat: '', q: '', noPrice: false, noCost: false, changed: false };
  var costs = null;      // { שם מוצר: { cost, supplier, date, note } }, או null כשאין גישה
  var showCosts = !read(K_COSTS);
  var saving = false;

  function $(id) { return document.getElementById(id); }
  function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function write(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* בלי זיכרון מקומי */ } }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function show(id) { ['login', 'app', 'voice', 'status'].forEach(function (x) { $(x).hidden = x !== id; }); $('logout').hidden = !read(K_AUTH); }

  /* ---------- כניסה ---------- */
  function LoginError() { this.login = true; }
  function signIn() {
    var pop = window.open(AUTH + '/auth?provider=github&site_id=' + encodeURIComponent(location.hostname), 'hm-auth', 'width=600,height=700');
    $('loginMsg').textContent = pop ? '' : 'הדפדפן חסם את חלון הכניסה. צריך לאשר חלונות קופצים ולנסות שוב.';
    function onMsg(e) {
      if (e.origin !== AUTH || typeof e.data !== 'string') return;
      if (e.data === 'authorizing:github') { e.source.postMessage(e.data, AUTH); return; }
      var m = /^authorization:github:(success|error):(.*)$/.exec(e.data);
      if (!m) return;
      window.removeEventListener('message', onMsg);
      if (pop) pop.close();
      var d = JSON.parse(m[2]);
      if (m[1] === 'error' || !d.token) { $('loginMsg').textContent = 'הכניסה לא הצליחה. נסו שוב.'; return; }
      write(K_AUTH, { token: d.token, refresh: d.refreshToken || '' });
      load();
    }
    window.addEventListener('message', onMsg);
  }
  async function refresh() {
    var a = read(K_AUTH);
    if (!a || !a.refresh) return false;
    var r = await fetch(AUTH + '/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: a.refresh }) });
    var d = await r.json().catch(function () { return {}; });
    if (!d.access_token) return false;
    write(K_AUTH, { token: d.access_token, refresh: d.refresh_token || a.refresh });
    return true;
  }
  async function api(path, opt, retried) {
    opt = opt || {};
    var a = read(K_AUTH);
    if (!a) throw new LoginError();
    var r = await fetch(REPO + path, {
      method: opt.method || 'GET', cache: 'no-store',
      headers: { Authorization: 'Bearer ' + a.token, Accept: opt.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json' },
      body: opt.body ? JSON.stringify(opt.body) : undefined
    });
    if (r.status === 401) {
      if (!retried && await refresh()) return api(path, opt, true);
      write(K_AUTH, null);
      throw new LoginError();
    }
    if (!r.ok) { var e = new Error('GitHub ' + r.status); e.status = r.status; throw e; }
    return opt.raw ? r.text() : r.json();
  }

  /* ---------- קריאת המוצרים ---------- */
  async function fetchFiles() {
    var ref = await api('/git/ref/heads/main');
    var sha = ref.object.sha;
    var texts = await Promise.all(FILES.map(function (f) { return api('/contents/' + f + '?ref=' + sha, { raw: true }); }));
    return { sha: sha, data: { 'prices.json': JSON.parse(texts[0]), 'products.json': JSON.parse(texts[1]) } };
  }
  /* עלויות: אם אין גישה אליהן, שאר המסך עובד כרגיל */
  async function costsApi(opt) {
    var r = await fetch('/admin/api/costs', Object.assign({ cache: 'no-store' }, opt));
    if (r.status === 401) { location.reload(); await new Promise(function () {}); }   // הכניסה פגה: עוברים לדף הכניסה, והטיוטה נשמרת
    if (!r.ok) throw new Error('costs ' + r.status);
    var out = Object.create(null);
    (await r.json()).items.forEach(function (c) { out[c.name] = c; });
    return out;
  }
  async function saveCosts(list) {
    costs = await costsApi({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ changes: list }) });
  }
  /* עובר על כל המוצרים בשני הקבצים עם מפתח קבוע לכל אחד */
  function eachItem(data, fn) {
    var seen = {};
    function go(list, prefix) {
      (Array.isArray(list) ? list : []).forEach(function (it) {
        if (!it || !it.name) return;
        var k = prefix + '|' + it.name;
        seen[k] = (seen[k] || 0) + 1;
        fn(seen[k] > 1 ? k + '|' + seen[k] : k, it);
      });
    }
    Object.keys(data['prices.json']).forEach(function (c) { go(data['prices.json'][c], c); });
    go(data['products.json'].products, '+');
  }
  /* מריץ את site.js במסגרת נסתרת עם הקבצים העדכניים. כל מוצר מסומן במפתח שלו דרך רשימת הגרסאות,
     שהאתר מעביר כמו שהיא, וכך יודעים איזה מוצר באתר שייך לאיזו שורה בקובץ. */
  function runSite(data) {
    var copy = JSON.parse(JSON.stringify(data));
    eachItem(copy, function (key, it) { it.hidden = false; it.versions = [{ name: MARK + key }]; });
    return new Promise(function (ok, fail) {
      var f = document.createElement('iframe');
      f.hidden = true;
      window.hmSiteData = function (url) { return JSON.stringify(copy[String(url).split('?')[0].replace(/^.*\//, '')] || null); };
      f.srcdoc = '<!DOCTYPE html><base href="/"><body><script>window.XMLHttpRequest=function(){var u;this.open=function(m,x){u=x;};this.send=function(){this.status=200;this.responseText=parent.hmSiteData(u);};};<\/script><script src="/site.js?t=' + Date.now() + '"><\/script></body>';
      f.onload = function () {
        try {
          var HM = f.contentWindow.HM, out = [];
          HM.PRODUCTS.forEach(function (x) {
            var mark = x.vers && x.vers[0] && x.vers[0].n;
            if (!mark || mark.indexOf(MARK) !== 0) return;
            var ph = x.d && x.d.photos, src = ph ? [].concat(ph[Object.keys(ph)[0]])[0] : x.d && x.d.gallery && x.d.gallery[0];
            out.push({ key: mark.slice(MARK.length), id: x.id, name: x.n, cat: x.c, sub: x.s, brand: x.b, from: x.from && x.st.length > 1,
              img: src ? '<img loading="lazy" alt="" src="/' + esc(HM.thumb(src).replace(/^\//, '')) + '" data-full="/' + esc(src.replace(/^\//, '')) + '">' : HM.ph(x.t, x.n) });
          });
          ok({ items: out, cats: HM.CAT_ORDER.map(function (c) { return { id: c, name: HM.CATS[c].name, subs: Array.from(HM.CATS[c].subs) }; }) });
        } catch (e) { fail(e); }
        f.remove();
      };
      document.body.appendChild(f);
    });
  }
  function num(v) { return Number(v) > 0 ? Number(v) : null; }
  function costOf(x) { return costs && costs[x.name] || {}; }
  function setBase(data) {
    var raw = {};
    eachItem(data, function (k, it) { raw[k] = it; });
    /* מוצר שהוסר מהקובץ יורד גם מהמסך */
    items = items.filter(function (x) { return raw[x.key]; });
    cats.forEach(function (c) { c.items = c.items.filter(function (x) { return raw[x.key]; }); });
    byKey = {};
    items.forEach(function (x) {
      byKey[x.key] = x;
      var it = raw[x.key];
      x.base = { price: num(it.price), old_price: num(it.old_price), out_of_stock: !!it.out_of_stock, hidden: !!it.hidden, removed: false, cost: num(costOf(x).cost) };
    });
    /* טיוטה: משאירים רק שינויים אמיתיים של מוצרים שעדיין קיימים */
    Object.keys(changes).forEach(function (k) {
      if (!byKey[k]) { delete changes[k]; return; }
      Object.keys(changes[k]).forEach(function (f) { set(k, f, changes[k][f]); });
    });
  }
  async function load() {
    $('status').textContent = 'טוען את המוצרים...';
    if (!read(K_AUTH)) { show('login'); return; }
    show('status');
    try {
      var got = await fetchFiles();
      costs = await costsApi().catch(function () { return null; });
      var site = await runSite(got.data);
      items = site.items; cats = site.cats; byKey = {};
      items.forEach(function (x) { byKey[x.key] = x; });
      cats.forEach(function (c) {
        c.items = items.filter(function (x) { return x.cat === c.id; })
          .map(function (x, i) { var s = c.subs.indexOf(x.sub); return [s < 0 ? 99 : s, i, x]; })
          .sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (a) { return a[2]; });
      });
      bad = {};
      setBase(got.data);
      write(K_DRAFT, Object.keys(changes).length ? changes : null);
      show('app'); render();
    } catch (e) {
      if (e.login) { show('login'); return; }
      console.error(e);
      show('status');
      $('status').innerHTML = 'לא הצלחנו לטעון את המוצרים. <button type="button" class="link" id="again">לנסות שוב</button>';
      $('again').onclick = load;
    }
  }

  /* ---------- שינויים ---------- */
  function val(x, f) { var c = changes[x.key]; return c && f in c ? c[f] : x.base[f]; }
  function set(key, f, v) {
    var c = changes[key] || (changes[key] = {});
    if (v === byKey[key].base[f]) delete c[f]; else c[f] = v;
    if (!Object.keys(c).length) delete changes[key];
  }
  function commitChange(key, f, v) { set(key, f, v); write(K_DRAFT, Object.keys(changes).length ? changes : null); }

  /* ---------- תצוגה ---------- */
  function inTab(x) { if (view.changed) return !!changes[x.key]; return !val(x, 'removed') && val(x, 'hidden') === (view.tab === 'hidden'); }
  function counts() {
    var here = items.filter(function (x) { return !val(x, 'removed'); });
    var on = here.filter(function (x) { return !val(x, 'hidden'); });
    $('nShown').textContent = on.length;
    $('nHidden').textContent = here.length - on.length;
    $('noCostBox').hidden = !costs || !showCosts;
    $('costToggle').hidden = !costs;
    $('nNoCost').textContent = items.filter(function (x) { return inTab(x) && !val(x, 'removed') && !val(x, 'cost'); }).length;
    $('nNoPrice').textContent = items.filter(function (x) { return inTab(x) && !val(x, 'removed') && !val(x, 'price'); }).length;
    var n = Object.keys(changes).length, b = Object.keys(bad).length;
    $('savebar').hidden = (!n && !b) || $('app').hidden;
    $('saveMsg').textContent = b ? 'יש מספר לא תקין' : n === 1 ? 'מוצר אחד השתנה' : n + ' מוצרים השתנו';
    $('save').disabled = !!b || !n || saving;
  }
  function note(x) {
    var p = val(x, 'price'), o = val(x, 'old_price'), out = [];
    if (bad[x.key + '#price'] || bad[x.key + '#old_price']) return '<span class="note err">רק מספר שלם, בלי אגורות</span>';
    if (o && p && o <= p) out.push('לא יוצג כמבצע: המחיר הקודם צריך להיות גבוה יותר');
    else if (o && !p) out.push('המבצע יוצג רק כשיהיה מחיר');
    if (p !== x.base.price) out.push(x.base.price ? 'היה ₪' + x.base.price.toLocaleString('en-US') : 'היה בלי מחיר');
    return out.length ? '<span class="note">' + out.join(' · ') + '</span>' : '';
  }
  function shekel(n) { return '₪' + (Math.round(n * 10) / 10).toLocaleString('en-US'); }
  /* רווח: ההפרש בין המחיר לעלות, ואחרי הורדת המע"מ שבתוכו. שני הסכומים כוללים מע"מ */
  function profit(x) {
    if (!costs || !showCosts) return '';
    if ((x.key + '#cost') in bad) return '<span class="note err">עלות: מספר, אפשר עם אגורות</span>';
    var c = val(x, 'cost'), p = val(x, 'price'), src = costOf(x), out;
    if (!c) return '<span class="note">אין עלות ידועה</span>';
    if (!p) out = '<b>אין עדיין מחיר</b>';
    else if (p < c) out = '<b class="loss">הפסד של ' + shekel(c - p) + '</b>';
    else out = '<b>רווח ' + shekel((p - c) / VAT) + '</b> אחרי מע"מ (הפרש ' + shekel(p - c) + ')';
    var from = c === x.base.cost ? [src.supplier, src.date ? src.date.split('-').reverse().join('.') : '', src.note].filter(Boolean).join(' · ') : 'עלות חדשה, עוד לא נשמרה';
    return out + (from ? '<span class="meta">' + esc(from) + '</span>' : '');
  }
  function money(x, f, label, ph) {
    var k = x.key + '#' + f, v = k in bad ? bad[k] : val(x, f);
    return '<label>' + label + '<span class="money' + (k in bad ? ' bad' : '') + '">₪<input type="text" inputmode="' + (f === 'cost' ? 'decimal' : 'numeric') + '" autocomplete="off" data-f="' + f + '" value="' + (v == null ? '' : esc(v)) + '" placeholder="' + ph + '" aria-label="' + esc(label + ', ' + x.name) + '"></span></label>';
  }
  function row(x) {
    if (val(x, 'removed') || x.asking) return '<div class="row changed" data-key="' + esc(x.key) + '"><div class="pic">' + x.img + '</div><div class="name">' + esc(x.name) + '<span class="meta">' + (x.asking ? 'להסיר לגמרי, מהאתר ומהרשימה?' : 'יוסר לגמרי אחרי השמירה') + '</span></div><div class="acts">' +
      (x.asking ? '<button type="button" class="danger" data-act="remove">כן, להסיר</button><button type="button" data-act="keep">לא, להשאיר</button>' : '<button type="button" data-act="restore">ביטול ההסרה</button>') + '</div></div>';
    var hid = val(x, 'hidden'), out = val(x, 'out_of_stock'), sale = x.sale || val(x, 'old_price') || (x.key + '#old_price') in bad;
    var name = hid || x.base.hidden ? esc(x.name) : '<a href="/product.html?id=' + x.id + '" target="_blank" rel="noopener">' + esc(x.name) + '</a>';
    return '<div class="row' + (changes[x.key] ? ' changed' : '') + '" data-key="' + esc(x.key) + '"><div class="pic">' + x.img + '</div>' +
      '<div class="name">' + name + '<span class="meta">' + esc(x.sub || x.brand) + (x.from ? ' · המחיר הוא לגרסה הבסיסית' : '') + '</span></div>' +
      '<div class="prices">' + (sale ? money(x, 'old_price', 'לפני מבצע', '') : '') + (costs && showCosts ? money(x, 'cost', 'עלות לנו', 'לא ידוע') : '') + money(x, 'price', 'מחיר', 'לבירור') + '</div>' +
      '<div class="profit">' + profit(x) + '</div>' +
      '<div class="acts">' + (hid ? '<button type="button" data-act="unhide">החזרה לאתר</button>' :
        '<button type="button" data-act="hide">הסתרה</button><button type="button" data-act="out" aria-pressed="' + out + '">אזל מהמלאי</button>' + (sale ? '' : '<button type="button" data-act="sale">מבצע</button>')) +
      '<button type="button" class="rm" data-act="ask">הסרה לגמרי</button>' +
      '<span class="n">' + note(x) + '</span></div></div>';
  }
  function render() {
    if (!Object.keys(changes).length) view.changed = false;
    $('review').hidden = !view.changed;
    counts();
    var words = view.q.toLowerCase().split(/\s+/).filter(Boolean), html = '', chips = [];
    cats.forEach(function (c) {
      var inCat = c.items.filter(inTab);
      if (inCat.length) chips.push(c);
      if (view.cat && view.cat !== c.id) return;
      var list = inCat.filter(function (x) {
        if (view.noPrice && val(x, 'price')) return false;
        if (view.noCost && costs && showCosts && val(x, 'cost')) return false;
        var t = (x.name + ' ' + x.brand + ' ' + x.sub).toLowerCase();
        return words.every(function (w) { return t.indexOf(w) >= 0; });
      });
      if (list.length) html += '<section><h2>' + esc(c.name) + ' <small>' + list.length + '</small></h2><div>' + list.map(row).join('') + '</div></section>';
    });
    $('list').innerHTML = html || '<p class="empty">' + (view.tab === 'hidden' ? 'אין כאן מוצרים מוסתרים.' : view.noPrice ? 'לכל המוצרים כאן יש מחיר.' : 'לא נמצאו מוצרים.') + '</p>';
    $('chips').innerHTML = '<button type="button" data-cat="" aria-pressed="' + !view.cat + '">הכול</button>' + chips.map(function (c) { return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (view.cat === c.id) + '">' + esc(c.name) + '</button>'; }).join('');
    document.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(!view.changed && b.dataset.tab === view.tab)); });
  }
  var toastT;
  function toast(text, undo) {
    var t = $('toast');
    t.innerHTML = '<span>' + esc(text) + '</span>' + (undo ? '<button type="button" class="link">ביטול</button>' : '');
    if (undo) t.querySelector('button').onclick = function () { t.classList.remove('on'); undo(); };
    t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 6000);
  }

  /* ---------- אירועים ---------- */
  $('list').addEventListener('input', function (e) {
    var inp = e.target, f = inp.dataset.f; if (!f) return;
    var r = inp.closest('.row'), x = byKey[r.dataset.key], k = x.key + '#' + f;
    var t = inp.value.replace(/[\s₪]/g, '').replace(/,(?=\d{3}(\D|$))/g, '');
    if ((f === 'cost' ? /^(\d{1,6}(\.\d{1,2})?)?$/ : /^\d{0,6}$/).test(t)) { delete bad[k]; commitChange(x.key, f, num(t)); } else bad[k] = inp.value;
    inp.parentNode.classList.toggle('bad', k in bad);
    r.classList.toggle('changed', !!changes[x.key]);
    r.querySelector('.n').innerHTML = note(x);
    r.querySelector('.profit').innerHTML = profit(x);
    counts();
  });
  $('list').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || !e.target.dataset.f) return;
    var all = [].slice.call(document.querySelectorAll('input[data-f="price"]'));
    var next = all[all.indexOf(e.target.closest('.row').querySelector('[data-f="price"]')) + 1];
    if (next) { next.focus(); next.select(); } else e.target.blur();
  });
  $('list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var r = b.closest('.row'), x = byKey[r.dataset.key], act = b.dataset.act;
    if (act === 'hide' || act === 'unhide') {
      commitChange(x.key, 'hidden', act === 'hide');
      render();
      toast(act === 'hide' ? 'המוצר יוסתר אחרי השמירה' : 'המוצר יחזור לאתר אחרי השמירה', function () { commitChange(x.key, 'hidden', act !== 'hide'); render(); });
      return;
    }
    if (act === 'remove' || act === 'restore') {
      x.asking = false;
      delete bad[x.key + '#price']; delete bad[x.key + '#old_price']; delete bad[x.key + '#cost'];
      commitChange(x.key, 'removed', act === 'remove');
      render();
      if (act === 'remove') toast('המוצר יוסר אחרי השמירה', function () { if (byKey[x.key]) { commitChange(x.key, 'removed', false); render(); } });
      return;
    }
    if (act === 'ask' || act === 'keep') {
      x.asking = act === 'ask';
      r.outerHTML = row(x);
      document.querySelector('.row[data-key="' + CSS.escape(x.key) + '"] [data-act="' + (x.asking ? 'keep' : 'ask') + '"]').focus();
      return;
    }
    if (act === 'out') commitChange(x.key, 'out_of_stock', !val(x, 'out_of_stock'));
    if (act === 'sale') x.sale = true;
    r.outerHTML = row(x);
    counts();
    var nr = document.querySelector('.row[data-key="' + CSS.escape(x.key) + '"]');
    nr.querySelector(act === 'sale' ? '[data-f="old_price"]' : '[data-act="out"]').focus();
  });
  /* תמונה מוקטנת שלא קיימת: עוברים לתמונה המקורית */
  $('list').addEventListener('error', function (e) { var i = e.target; if (i.dataset && i.dataset.full) { var s = i.dataset.full; delete i.dataset.full; i.src = s; } }, true);
  $('chips').addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (b) { view.cat = b.dataset.cat; render(); } });
  document.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { view.tab = b.dataset.tab; view.cat = ''; view.changed = false; render(); }; });
  $('q').addEventListener('input', function () { view.q = this.value; render(); });
  $('noPrice').addEventListener('change', function () { view.noPrice = this.checked; render(); });
  $('noCost').addEventListener('change', function () { view.noCost = this.checked; render(); });
  $('showCosts').checked = showCosts;
  $('showCosts').addEventListener('change', function () { showCosts = this.checked; write(K_COSTS, showCosts ? null : 1); render(); });
  $('signin').onclick = signIn;
  $('logout').onclick = async function () { write(K_AUTH, null); await fetch('/admin/api/logout', { method: 'POST' }).catch(function () {}); location.reload(); };
  $('discard').onclick = function () {
    var was = changes, wasBad = bad;
    changes = {}; bad = {}; write(K_DRAFT, null); render();
    toast('השינויים בוטלו', function () { changes = was; bad = wasBad; write(K_DRAFT, changes); render(); });
  };

  /* ---------- מחירים בקול ---------- */
  /* זוכרים אילו מוצרים כבר נשאלו, כדי שאפשר יהיה לעצור ולהמשיך אחר כך */
  function voiceLists() {
    var all = [];
    cats.forEach(function (c) { all = all.concat(c.items.filter(function (x) { return !val(x, 'hidden') && !val(x, 'removed'); })); });
    var done = (read(K_VOICE) || {}).done || [];
    return { all: all, noPrice: all.filter(function (x) { return !val(x, 'price'); }), done: done };
  }
  function openVoice() {
    show('voice'); $('savebar').hidden = true;
    $('voiceStart').hidden = false; $('voiceBox').hidden = true;
    if (!HMVoice.supported) { $('voiceOpts').innerHTML = '<p class="err">הדפדפן הזה לא יודע לזהות דיבור. במחשב כדאי לפתוח את הדף ב-Edge, ובאייפון ב-Safari.</p>'; return; }
    var L = voiceLists(), last = read(K_VOICE), left = last ? L[last.mode].filter(function (x) { return L.done.indexOf(x.key) < 0; }) : [];
    var opts = [];
    if (last && L.done.length && left.length) opts.push(['להמשיך מאיפה שעצרת (עוד ' + left.length + ')', last.mode, left, true]);
    if (L.noPrice.length) opts.push(['רק מוצרים בלי מחיר (' + L.noPrice.length + ')', 'noPrice', L.noPrice]);
    opts.push(['כל המוצרים באתר (' + L.all.length + ')', 'all', L.all]);
    $('voiceOpts').innerHTML = opts.map(function (o, i) { return '<button type="button" class="' + (i ? 'second' : 'primary') + '" data-i="' + i + '">' + o[0] + '</button>'; }).join('');
    $('voiceOpts').onclick = function (e) {
      var b = e.target.closest('[data-i]'); if (!b) return;
      var o = opts[b.dataset.i], done = o[3] ? L.done.slice() : [];
      write(K_VOICE, { mode: o[1], done: done });
      $('voiceStart').hidden = true; $('voiceBox').hidden = false;
      HMVoice.start({
        box: $('voiceBox'), items: o[2],
        get: function (x) { return val(x, 'price'); }, old: function (x) { return val(x, 'old_price'); },
        setPrice: function (x, v) { delete bad[x.key + '#price']; commitChange(x.key, 'price', v); },
        setHidden: function (x, v) { commitChange(x.key, 'hidden', v); },
        done: function (k) { if (done.indexOf(k) < 0) done.push(k); write(K_VOICE, { mode: o[1], done: done }); },
        finish: function () { view.cat = ''; view.q = $('q').value = ''; view.noPrice = $('noPrice').checked = view.noCost = $('noCost').checked = false; view.changed = true; show('app'); render(); window.scrollTo(0, 0); }
      });
    };
  }
  $('voiceOpen').onclick = openVoice;
  $('voiceClose').onclick = function () { show('app'); render(); };
  $('saveMsg').onclick = function () { if (Object.keys(changes).length) { view.changed = true; view.cat = ''; view.q = $('q').value = ''; view.noPrice = $('noPrice').checked = view.noCost = $('noCost').checked = false; render(); window.scrollTo(0, 0); } };
  $('reviewOff').onclick = function () { view.changed = false; render(); };

  /* ---------- שמירה ---------- */
  function applyTo(data) {
    var left = {};
    Object.keys(changes).forEach(function (k) {
      var c = {};
      PUBLIC.concat('removed').forEach(function (f) { if (f in changes[k]) c[f] = changes[k][f]; });
      if (Object.keys(c).length) left[k] = c;
    });
    var touched = {}, gone = [];
    ['prices.json', 'products.json'].forEach(function (f) {
      var one = { 'prices.json': {}, 'products.json': { products: [] } };
      one[f] = data[f];
      eachItem(one, function (k, it) {
        if (!left[k]) return;
        if (left[k].removed) gone.push(it);
        else PUBLIC.filter(function (p) { return p in left[k]; }).forEach(function (p) { it[p] = left[k][p]; });
        delete left[k]; touched[f] = true;
      });
    });
    /* הסרה: מוחקים את הרשומה עצמה. הרשימה נשארת גם כשהיא ריקה, כי כך site.js יודע לא להציג מוצר שמופיע רק בקוד */
    [data['prices.json'], data['products.json']].forEach(function (d) {
      Object.keys(d).forEach(function (c) { if (Array.isArray(d[c])) d[c] = d[c].filter(function (it) { return gone.indexOf(it) < 0; }); });
    });
    return { files: Object.keys(touched), missing: Object.keys(left).filter(function (k) { return !left[k].removed; }) };
  }
  async function save() {
    if (saving) return;
    saving = true; $('app').inert = true; $('discard').hidden = true; $('save').disabled = true; $('saveMsg').textContent = 'שומר...';
    var n = Object.keys(changes).length, failed = '';
    var newCosts = Object.keys(changes).filter(function (k) { return 'cost' in changes[k]; }).map(function (k) { return { name: byKey[k].name, cost: changes[k].cost }; });
    try {
      if (newCosts.length) await saveCosts(newCosts);
      for (var i = 0; ; i++) {
        var got = await fetchFiles(), res = applyTo(got.data);
        if (!res.files.length) break;
        try {
          var parent = await api('/git/commits/' + got.sha);
          var tree = await api('/git/trees', { method: 'POST', body: { base_tree: parent.tree.sha, tree: res.files.map(function (f) { return { path: f, mode: '100644', type: 'blob', content: JSON.stringify(got.data[f], null, 2) + '\n' }; }) } });
          var c = await api('/git/commits', { method: 'POST', body: { message: 'Update ' + n + ' product(s) from the price screen', tree: tree.sha, parents: [got.sha] } });
          await api('/git/refs/heads/main', { method: 'PATCH', body: { sha: c.sha, force: false } });
          break;
        } catch (e) {
          /* מישהו שמר בינתיים: קוראים שוב את הקבצים ומנסים מחדש */
          if (i < 3 && (e.status === 422 || e.status === 409)) continue;
          throw e;
        }
      }
      changes = {}; write(K_DRAFT, null);
      items.forEach(function (x) { delete x.sale; });
      setBase(got.data);
      toast(res.missing.length ? 'נשמר, אבל ' + res.missing.length + ' מוצרים כבר לא קיימים ולא עודכנו' : 'נשמר. השינוי יופיע באתר תוך דקה או שתיים');
    } catch (e) {
      console.error(e);
      if (e.login) { show('login'); $('loginMsg').textContent = 'צריך להיכנס שוב. השינויים שלך שמורים כאן.'; }
      else failed = e.status === 403 || e.status === 404 ? 'לחשבון הזה אין הרשאה לשמור' : 'השמירה לא הצליחה. השינויים עדיין כאן';
    }
    saving = false; $('app').inert = false; $('discard').hidden = false;
    if ($('app').hidden) { $('savebar').hidden = true; return; }
    render();
    if (failed) $('saveMsg').textContent = failed;
  }
  $('save').onclick = save;

  load();
})();
