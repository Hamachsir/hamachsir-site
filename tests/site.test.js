/* Customer flows in a real browser (phone size). Run: cd tests && npm ci && npm test
   CHROME = path of a Chrome or Chromium program. Requests to other sites are blocked, and WhatsApp is never opened. */
'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright-core');
const serve = require('./server');

let srv, browser;
before(async () => { srv = await serve(); browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, channel: process.env.CHROME ? undefined : 'chrome', args: ['--no-sandbox'] }); });
after(async () => { await browser.close(); srv.close(); });

async function open(url, cart, width, motion) {
  const ctx = await browser.newContext({ viewport: { width: width || 390, height: 844 }, reducedMotion: motion ? 'no-preference' : 'reduce' });
  await ctx.route(u => !u.href.startsWith(srv.url), r => r.abort());
  await ctx.addInitScript(c => {
    localStorage.setItem('hm-intro', String(Date.now()));
    if (c != null && !sessionStorage.seeded) { sessionStorage.seeded = 1; localStorage.setItem('hm-cart-items', c); }
    window.sent = []; window.open = u => { window.sent.push(decodeURIComponent(u)); return {}; };
  }, cart == null ? null : typeof cart === 'string' ? cart : JSON.stringify(cart));
  const page = await ctx.newPage(); page.errors = [];
  page.on('pageerror', e => page.errors.push(e.message));
  await page.goto(srv.url + url);
  return page;
}
const cartOf = p => p.evaluate(() => HM.cartItems());
const openCart = async p => { await p.click('[data-cart]'); await p.waitForSelector('#cartBox.open'); };
/* a priced product that can be added straight from its card */
const simple = p => p.evaluate(() => HM.PRODUCTS.filter(x => x.priced && x.p > 0 && !x.out && !x.from && !(x.models && x.models.length) && !(x.vers && x.vers.length) && !(x.d && x.d.colors && x.d.colors.length > 1)).map(x => ({ id: x.id, n: x.n, p: x.p })).slice(0, 2));

test('every page opens without script errors and has one h1', async () => {
  const files = ['index.html', 'category.html?c=kosher', 'cat-accessories.html', 'phone-qlyx-q8.html', 'phone-xiaomi-qin-f22-pro.html', 'store.html', 'filter.html', 'plans.html', 'find.html', 'hadran.html', 'kosherplay.html', 'privacy.html', 'terms.html', 'cancel.html', 'accessibility.html', 'guides.html', 'repair.html', 'repair-screen.html', 'repair-computer.html', '404.html'];
  for (const f of files) {
    const p = await open(f);
    assert.deepEqual(p.errors, [], f);
    assert.equal(await p.locator('h1').count(), 1, f);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), f + ' is wider than the phone');
    await p.context().close();
  }
});

test('internal links lead to files that exist', () => {
  const root = path.join(__dirname, '..');
  for (const f of fs.readdirSync(root).filter(x => x.endsWith('.html')))
    for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/href="([\w-]+\.html)/g)) assert.ok(fs.existsSync(path.join(root, m[1])), f + ' -> ' + m[1]);
});

test('menu opens, keeps the keyboard inside and gives the focus back', async () => {
  for (const f of ['index.html', 'filter.html']) {
    const p = await open(f);
    await p.focus('[data-open-menu]'); await p.keyboard.press('Enter');
    for (let i = 0; i < 25; i++) { await p.keyboard.press('Tab'); assert.ok(await p.evaluate(() => !!document.activeElement.closest('#drawer')), f); }
    await p.keyboard.press('Escape');
    assert.ok(await p.evaluate(() => document.activeElement.hasAttribute('data-open-menu')), f);
    await p.context().close();
  }
});

test('search finds products, words from descriptions, and services', async () => {
  const p = await open('index.html');
  await p.fill('#q', 'נוקיה'); assert.ok(await p.locator('#suggest a[href^="phone-nokia"]').count() > 0);
  await p.fill('#q', 'תיקון מסך'); assert.equal(await p.locator('#suggest a[href="repair.html"]').count(), 1);
  await p.fill('#q', 'סינון'); assert.equal(await p.locator('#suggest a[href="filter.html"]').count(), 1);
  assert.ok(await p.evaluate(() => HM.search('מטען מהיר').length > 0));
  await p.fill('#q', 'זזזזז'); await p.click('#suggest a'); assert.equal((await p.evaluate(() => window.sent)).length, 1);
  await p.fill('#q', 'סינון'); await p.press('#q', 'Enter'); await p.waitForURL(/category\.html\?q=/);
  assert.ok(await p.locator('.svc-hits a').count() > 0);
  await p.goto(srv.url + 'category.html?q=' + encodeURIComponent('<img src=x onerror=alert(1)>'));
  assert.equal(await p.locator('main img[src="x"]').count(), 0);
  await p.context().close();
});

test('search understands the ways people write', async () => {
  const p = await open('index.html');
  const r = await p.evaluate(qs => Object.fromEntries(qs.map(q => [q, HM.search(q).map(x => x.n)])), ['בלוטות', 'בלוטוס', "רמקול בלוטות'", 'אייפון18', 'כיסוי לאייפון 16 פרו', 'type c', 'usb-c', 'טייפ סי', 'פלאפון כשר', 'פאוור בנק', 'כרטיס זכרון', 'דיסקונקי', "ג'יי בי אל", 'אירפודס', 'אזניות', 'גלקסי s26', 'a57', 'מטען לסמסונג', 'גלקסי באדס', 'סמסונג', 'פולד 8', 'סים', 'תומך כשר']);
  for (const q in r) assert.ok(r[q].length, q);
  assert.deepEqual(r['בלוטות'], r['בלוטוס']); assert.deepEqual(r['type c'], r['usb-c']);
  assert.match(r['גלקסי s26'][0], /^Samsung Galaxy S26/); assert.match(r['a57'][0], /Galaxy A57/); assert.match(r['סמסונג'][0], /^Samsung Galaxy/); assert.match(r['פולד 8'][0], /Fold8/);
  assert.ok(r['אייפון18'].slice(0, 2).every(n => /iPhone 18/.test(n))); assert.match(r['כיסוי לאייפון 16 פרו'][0], /כיסוי/);
  assert.ok(r['תומך כשר'].length > 10); assert.ok(r['סים'].every(n => !/כרטיסים/.test(n)));
  assert.equal(await p.evaluate(() => HM.search('פלאפון כשר')[0].c), 'kosher');
  await p.context().close();
  const bad = await open('category.html?q=50%'); assert.deepEqual(bad.errors, []); await bad.context().close();
});

test('a filter that is paid separately is said on the page, in the cart and in the order', async () => {
  const p = await open('product.html?id=568025'), pay = 'הסינון בתשלום נפרד: 150 ₪ לשנה';
  await p.check('#filters input[value="kpfull"]'); assert.ok((await p.textContent('#pNote')).includes(pay));
  await p.click('#addBtn'); await p.click('#toCart');
  assert.ok((await p.textContent('.cart-list')).includes(pay)); assert.match(await p.textContent('#cartTotal'), /לא כולל את התשלום הנפרד על הסינון/);
  await p.click('[data-send-order]'); const [m] = await p.evaluate(() => window.sent);
  assert.ok(m.includes(pay)); assert.match(m, /סה״כ לפי האתר: ₪\d+ \(לא כולל תשלום על הסינון\)/);
  await p.context().close();
});

test('category: sort by price, and an unknown one says so', async () => {
  let p = await open('category.html?c=accessories');
  await p.selectOption('#mSort', 'low');
  const prices = await p.evaluate(() => [...document.querySelectorAll('#grid .card:not(.is-out)')].map(c => HM.byId(c.querySelector('a[data-product]').dataset.product).p));
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  await p.context().close();
  p = await open('category.html?c=nothing-here');
  assert.match(await p.textContent('#catTitle'), /לא באתר/); assert.ok(await p.locator('#grid .card').count() > 0);
  await p.context().close();
});

test('departments: each product is in one, old links lead to the new ones', async () => {
  let p = await open('index.html');
  const r = await p.evaluate(() => ({
    lost: HM.PRODUCTS.filter(x => !HM.CAT_ORDER.includes(x.c) || (HM.CATS[x.c].subs.length && !HM.CATS[x.c].subs.includes(x.s))).map(x => x.n + ' | ' + x.c + ' | ' + x.s),
    menu: HM.CAT_ORDER.filter(c => !document.querySelector('#drawerList a[href="cat-' + c + '.html"]') || !document.querySelector('#departments a[href="cat-' + c + '.html"]'))
  }));
  const root = path.join(__dirname, '..');
  for (const i of await p.evaluate(() => HM.CAT_ORDER.map(c => HM.CATS[c].img))) assert.ok(fs.existsSync(path.join(root, i)), i);
  assert.deepEqual(r.lost, []); assert.deepEqual(r.menu, []);
  await p.context().close();
  for (const [sub, c] of [['רמקולים', 'speakers'], ['כבלים', 'cables'], ['נגנים, מצלמות ומשחקים', 'players']])
    for (const f of ['category.html?c=accessories&sub=', 'cat-accessories.html?sub=']) {
      p = await open(f + encodeURIComponent(sub)); await p.waitForURL(u => u.pathname === '/cat-' + c + '.html');
      assert.ok(await p.locator('#grid .card').count() > 0); await p.context().close();
    }
  p = await open('category.html?c=accessories');
  assert.ok(await p.locator('#subchips a').count() >= 9); assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('a product that was removed is not replaced by another one', async () => {
  for (const q of ['?id=999999', '?id=abc', '']) {
    const p = await open('product.html' + q);
    assert.match(await p.textContent('h1'), /כבר לא באתר/); assert.deepEqual(p.errors, []);
    await p.context().close();
  }
});

test('cart: one line per product, quantity, removal, stays between pages', async () => {
  const p = await open('category.html?c=accessories'); const [a] = await simple(p);
  await p.goto(srv.url + 'product.html?id=' + a.id);
  await p.dblclick('#addBtn', { force: true }).catch(() => {});
  assert.deepEqual((await cartOf(p)).map(x => x.qty), [1], 'a double click adds once');
  await p.waitForTimeout(700); await p.evaluate(id => HM.addToCart({ id, n: 'x', p: HM.byId(id).p, base: HM.byId(id).p, qty: 1, opts: HM.cartItems()[0].opts }), a.id);
  assert.deepEqual((await cartOf(p)).map(x => x.qty), [2], 'the same product joins its line');
  await p.goto(srv.url + 'index.html'); assert.equal(await p.textContent('#cartCount'), '2');
  await openCart(p);
  await p.click('[data-step="1"]'); assert.equal((await cartOf(p))[0].qty, 3);
  assert.match(await p.textContent('#cartTotal'), new RegExp((a.p * 3).toLocaleString('en-US')));
  await p.click('[data-rm]'); assert.equal((await cartOf(p)).length, 0);
  assert.equal(await p.textContent('#cartCount'), '0');
  await p.context().close();
});

test('cart: damaged or changed saved data', async () => {
  for (const bad of ['{"a":1}', 'null', 'oops', '[null,5,{"id":1}]']) {
    const p = await open('index.html', bad); await openCart(p);
    assert.deepEqual(p.errors, [], bad); await p.context().close();
  }
  let p = await open('index.html'); const [a] = await simple(p); await p.context().close();
  p = await open('index.html', [{ id: a.id, n: 'שם אחר', p: 1, base: a.p, qty: -4, opts: [] }, { id: 999999, n: 'מוצר שהוסר', p: 10, base: 10, qty: 1, opts: [] }]);
  await openCart(p);
  const c = await cartOf(p);
  assert.equal(c[0].p, a.p, 'the price comes from the catalogue'); assert.equal(c[0].n, a.n); assert.equal(c[0].qty, 1);
  assert.match(await p.textContent('.cart-gone'), /לא זמין/);
  await p.click('[data-send-order]');
  const text = (await p.evaluate(() => window.sent))[0];
  assert.doesNotMatch(text, /מוצר שהוסר/); assert.match(text, new RegExp('סה״כ לפי האתר: ₪' + a.p));
  await p.context().close();
});

test('order: address needed for delivery, exact message, sent once', async () => {
  let p = await open('index.html'); const [a, b] = await simple(p); await p.context().close();
  p = await open('index.html', [{ id: a.id, n: a.n, p: a.p, base: a.p, qty: 2, opts: [] }, { id: b.id, n: b.n, p: b.p, base: b.p, qty: 1, opts: [] }]);
  await openCart(p);
  await p.fill('#cartName', 'בדיקה'); await p.check('input[data-ship]'); await p.click('[data-send-order]');
  assert.equal((await p.evaluate(() => window.sent)).length, 0); assert.ok(await p.isVisible('#cartAddrErr'));
  await p.fill('#cartAddr', 'רחוב הבדיקה 1, אשקלון');
  await p.click('[data-step="1"][data-i="1"]');
  assert.equal(await p.inputValue('#cartAddr'), 'רחוב הבדיקה 1, אשקלון', 'what was typed stays after a quantity change');
  await p.dblclick('[data-send-order]');
  const sent = await p.evaluate(() => window.sent);
  assert.equal(sent.length, 1); assert.match(sent[0], /^https:\/\/wa\.me\/972507779355\?text=/);
  for (const s of [`${a.n} × 2 – ₪${a.p * 2}`, `${b.n} × 2 – ₪${b.p * 2}`, 'כתובת: רחוב הבדיקה 1, אשקלון', 'שם: בדיקה', `₪${a.p * 2 + b.p * 2} (לא כולל משלוח)`, 'מחיר המשלוח לפני']) assert.ok(sent[0].includes(s), s);
  assert.ok(p.url().startsWith(srv.url), 'the shop page stays open');
  await p.context().close();
});

test('repair form: device and fault are needed, exact message, sent once', async () => {
  let p = await open('repair.html');
  await p.click('#repairForm [type=submit]');
  assert.ok(await p.isVisible('#rDevErr')); assert.ok(await p.isVisible('#rIssErr')); assert.equal((await p.evaluate(() => window.sent)).length, 0);
  await p.check('input[value="אייפון"]'); await p.check('input[value="נרטב"]'); await p.check('input[value="לא נדלק"]');
  assert.ok(!(await p.isVisible('#rDevErr')));
  await p.fill('#rModel', '13 & Pro'); await p.fill('#rMore', 'נפל\nלמים'); await p.dblclick('#repairForm [type=submit]');
  const sent = await p.evaluate(() => window.sent);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].split('?text=')[1], 'שלום, אשמח להצעת מחיר לתיקון:\nמכשיר: אייפון – 13 & Pro\nתקלה: לא נדלק, נרטב\nפרטים: נפל למים');
  assert.ok(!JSON.stringify(await p.evaluate(() => ({ ...localStorage, ...sessionStorage }))).includes('נפל'), 'nothing is saved');
  await p.context().close();
  p = await open('repair-computer.html'); assert.ok(await p.isChecked('input[value="מחשב או לפטופ"]')); await p.context().close();
  p = await open('repair-battery.html'); assert.ok(await p.isChecked('input[value="סוללה נגמרת מהר"]')); await p.context().close();
});

test('filter form: device is needed, exact message, sent once', async () => {
  const p = await open('filter.html');
  await p.click('#filterForm [type=submit]'); assert.ok(await p.isVisible('#fOsErr')); assert.equal((await p.evaluate(() => window.sent)).length, 0);
  await p.check('input[value="אייפון"]'); await p.check('input[value="לילד או לילדה"]'); await p.check('input[value="מרחוק"]'); await p.fill('#fModel', '13'); await p.dblclick('#filterForm [type=submit]');
  const sent = await p.evaluate(() => window.sent);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].split('?text=')[1], 'שלום, אשמח להתקין את הסינון "בפיקוח המכשיר":\nמכשיר: אייפון – 13\nלמי המכשיר: לילד או לילדה\nהתקנה: מרחוק');
  assert.deepEqual(p.errors, []); assert.doesNotMatch(await p.textContent('main'), /vpn/i);
  await p.context().close();
});

test('plan form: need is required, exact message, sent once, asks for no ID or card', async () => {
  const p = await open('plans.html');
  await p.click('#planForm [type=submit]'); assert.ok(await p.isVisible('#pNeedErr')); assert.equal((await p.evaluate(() => window.sent)).length, 0);
  await p.check('input[value="מעבר עם המספר הקיים"]'); await p.check('input[value="קו כשר"]'); await p.check('input[value="2–3 קווים"]'); await p.fill('#pName', 'דנה'); await p.dblclick('#planForm [type=submit]');
  const sent = await p.evaluate(() => window.sent);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].split('?text=')[1], 'שלום, אשמח להצעה לחיבור לחברת תקשורת:\nמה צריך: מעבר עם המספר הקיים\nאיזה קו: קו כשר\nכמה קווים: 2–3 קווים\nשם: דנה');
  assert.deepEqual(p.errors, []); assert.doesNotMatch(await p.textContent('main'), /₪|הכי זול/);
  await p.fill('#q', 'ניוד'); assert.equal(await p.locator('#suggest a[href="plans.html"]').count(), 1);
  await p.context().close();
});

test('SIM pages in other languages: linked both ways, in the sitemap, message also in Hebrew, no prices', async () => {
  const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), map = read('sitemap.xml'), he = read('plans.html');
  const langs = require('../tools/langs').map(l => l.code), alts = h => h.match(/<link rel="alternate" hreflang[^>]*>/g).join();
  assert.equal(he.match(/"@type": "FAQPage"/g).length, 1);
  for (const l of langs) {
    const f = 'sim-' + l + '.html', p = await open(f);
    assert.deepEqual(p.errors, [], f); assert.equal(await p.locator('h1').count(), 1, f);
    assert.equal(await p.getAttribute('html', 'lang'), l);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), f + ' is wider than the phone');
    assert.ok(map.includes('/' + f + '<')); assert.equal(alts(read(f)), alts(he), f);
    const wa = await p.locator('.lp-wa a').evaluateAll(a => a.map(x => decodeURIComponent(x.href)));
    assert.equal(wa.length, 4); assert.match(wa[2], /^https:\/\/wa\.me\/972507779355\?text=.+\nשלום, אני צריך\/ה סים בתשלום מראש \(טוקמן\)$/);
    assert.doesNotMatch(await p.textContent('main'), /₪|\bILS\b|vpn/i);
    await p.context().close();
  }
  const p = await open('index.html');
  for (const [q, f] of [['сим карта', 'sim-ru'], ['ซิมการ์ด', 'sim-th'], ['شريحة', 'sim-ar'], ['carte sim', 'sim-fr'], ['prepaid sim', 'sim-en'], ['סימים', 'plans'], ['טוקמנים', 'plans']]) {
    await p.fill('#q', q); assert.equal(await p.locator('#suggest a[href="' + f + '.html"]').count(), 1, q);
  }
  await p.context().close();
});

test('quick order: from a card, from a product page and for a product that is not on the site', async () => {
  let p = await open('category.html?c=phones');
  const x = await p.evaluate(() => { const b = document.querySelector('[data-quick]:not([data-quick=""])'); const y = HM.byId(b.dataset.quick); return { id: y.id, n: y.n, p: y.p }; });
  await p.click(`[data-quick="${x.id}"]`); await p.click('#quickForm [type=submit]');
  assert.ok(await p.isVisible('#qNameErr')); assert.equal((await p.evaluate(() => window.sent)).length, 0);
  await p.fill('#qName', 'בדיקה'); await p.fill('#qTel', '12'); await p.click('#quickForm [type=submit]'); assert.ok(await p.isVisible('#qTelErr'));
  await p.fill('#qTel', '050-1234567'); await p.selectOption('#qFilt', 'הדרן'); await p.fill('#qMore', 'כחול'); await p.dblclick('#quickForm [type=submit]');
  let sent = await p.evaluate(() => window.sent); assert.equal(sent.length, 1);
  assert.equal(sent[0].split('?text=')[1], `שלום, אשמח להזמין מהאתר:\nמוצר: ${x.n}\nמחיר לפי האתר: ₪${x.p.toLocaleString('en-US')}\nסינון: הדרן\nהסינון בתשלום נפרד: צריבה חד־פעמית 200 ₪, ותשלום חודשי לפי המסלול\nשם: בדיקה\nטלפון: 050-1234567\nהערות: כחול\nhttps://hamachshir.net/product.html?id=${x.id}`);
  await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => document.activeElement.dataset.quick), String(x.id), 'the focus goes back');
  await p.click('[data-quick=""]'); await p.click('#quickForm [type=submit]'); assert.ok(await p.isVisible('#qProdErr')); assert.deepEqual(p.errors, []);
  await p.context().close();
  p = await open('product.html?id=70');
  await p.click('#qPlus'); await p.click('#quickBtn'); await p.fill('#qName', 'בדיקה'); await p.press('#qName', 'Enter');
  sent = await p.evaluate(() => window.sent); assert.match(sent[0], /QLYX Q8 × 2\nבחירה: צבע: [^\n]+\nמחיר לפי האתר: ₪/); assert.equal(await p.locator('#qFilt').count(), 0);
  await p.context().close();
});

test('filter panel on a phone keeps the keyboard inside and gives the focus back', async () => {
  const p = await open('category.html?c=accessories');
  await p.click('[data-open-filters]');
  for (let i = 0; i < 30; i++) { await p.keyboard.press('Tab'); assert.ok(await p.evaluate(() => !!document.activeElement.closest('#filters'))); }
  await p.keyboard.press('Escape'); assert.ok(await p.evaluate(() => document.activeElement.hasAttribute('data-open-filters')));
  assert.equal(await p.locator('#fSale').isVisible(), false); assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('repair pages show no prices', () => {
  const root = path.join(__dirname, '..');
  for (const f of fs.readdirSync(root).filter(x => /^repair.*\.html$/.test(x))) assert.doesNotMatch(fs.readFileSync(path.join(root, f), 'utf8').match(/<main[\s\S]*<\/main>/)[0], /₪|ש"ח/, f);
});

test('chat answers in the browser and sends nothing out', async () => {
  const p = await open('index.html'); const out = [];
  p.on('request', r => { if (!r.url().startsWith(srv.url)) out.push(r.url()); });
  await p.click('.chat-btn');
  const [a] = await simple(p);
  const ask = async q => { const n = await p.locator('.chat-msg.bot').count(); await p.fill('#hmChat textarea', q); await p.press('#hmChat textarea', 'Enter');
    await p.waitForFunction(k => document.querySelectorAll('.chat-msg.bot:not(.typing)').length > k, n); return p.locator('.chat-msg.bot').last(); };
  for (const [q, has] of [['מה שעות הפתיחה?', /10:30/], ['אפשר משלוח?', /לכל הארץ/], ['יש סים?', /ניוד/], ['אפשר להתקין סינון מרחוק?', /כל הסינונים.*מרחוק.*תוספת תשלום.*050-777-9355/], ['כמה עולה הסינון?', /35 ₪.*80 ₪/s], ['איך מבטלים הזמנה', /ביטול/], ['כמה עולה כשר פליי?', /וואטסאפ ווייז בלבד, חינם למי שקונה.*150 ₪ לשנה/], ['קשקוש מוחלט', /נציג בוואטסאפ/], ['מכשיר למבוגרים', /לעזרה בבחירת מכשיר/], ['הדרן לאייפון', /לא מציעים לאייפון/], ['כרטיס זיכרון', /^[^–]*:כרטיס זיכרון microSD/]])
    assert.match(await (await ask(q)).textContent(), has, q);
  assert.ok((await (await ask('כמה עולה ' + a.n)).textContent()).includes('₪' + a.p.toLocaleString('en-US')));
  assert.equal(await (await ask('המסך נשבר')).locator('a[href$="repair.html"]').count(), 1);
  await ask('<img src=x onerror=alert(1)>'); assert.equal(await p.locator('#hmChat img[src="x"]').count(), 0);
  assert.deepEqual(out, []); assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('cart keeps the keyboard inside and gives the focus back', async () => {
  let p = await open('index.html'); const [a] = await simple(p); await p.context().close();
  p = await open('index.html', [{ id: a.id, n: a.n, p: a.p, base: a.p, qty: 2, opts: [] }]);
  await p.focus('[data-cart]'); await p.keyboard.press('Enter'); await p.waitForSelector('#cartBox.open');
  for (const key of ['Tab', 'Shift+Tab']) for (let i = 0; i < 14; i++) { await p.keyboard.press(key); assert.ok(await p.evaluate(() => !!document.activeElement.closest('#cartBox'))); }
  await p.keyboard.press('Escape');
  assert.ok(await p.evaluate(() => document.activeElement.hasAttribute('data-cart')));
  assert.equal(await p.locator('#cartBox.open').count(), 0);
  await p.context().close();
});

test('the page keeps room for its header while loading', async () => {
  for (const width of [390, 1280]) for (const f of ['filter.html', 'index.html']) {
    const p = await open(f, null, width, true);
    const [live, kept] = await p.evaluate(home => {
      const min = e => parseFloat(getComputedStyle(e).minHeight);
      if (home) { const r = document.getElementById('roundCats'); return [r.getBoundingClientRect().height, min(r)]; }
      const empty = document.createElement('div'); empty.id = 'site-header'; document.body.append(empty);
      return [document.querySelector('main').getBoundingClientRect().top + scrollY, min(empty)];
    }, f === 'index.html');
    assert.ok(Math.abs(live - kept) <= 3, `${f} at ${width}: the header takes ${live}, the page keeps ${kept}`);
    await p.context().close();
  }
});

test('admin page loads only a fixed, signed version of its software', () => {
  const html = fs.readFileSync(path.join(__dirname, '../admin/index.html'), 'utf8');
  for (const [tag] of html.matchAll(/<script[^>]+src="https?:[^>]+>/g)) { assert.match(tag, /@\d+\.\d+\.\d+\//); assert.match(tag, /integrity="sha384-/); assert.match(tag, /crossorigin="anonymous"/); }
});

test('Hadran devices: every Samsung phone, same product and price, Hadran already chosen', async () => {
  const p = await open('category.html?c=hadran');
  const n = await p.evaluate(() => HM.PRODUCTS.filter((x) => x.c === 'phones' && x.b === 'Samsung').length);
  assert.ok(n > 5); assert.match(await p.textContent('#catCount'), new RegExp('^' + n + ' '));
  assert.match(await p.textContent('#catDesc'), /15\.90\s₪ לחודש.*200\s₪/);
  await p.locator('[data-quick]:not([data-quick=""])').first().click(); assert.equal(await p.inputValue('#qFilt'), 'הדרן'); await p.keyboard.press('Escape');
  const href = await p.locator('#grid .card h3 a').first().getAttribute('href'); assert.match(href, /^phone-samsung.*\?filter=hadran$/);
  await p.goto(srv.url + href); await p.waitForSelector('#filters input');
  assert.equal(await p.locator('#filters input:checked').inputValue(), 'hadran');
  await p.click('#addBtn'); assert.ok(await p.evaluate(() => HM.cartItems()[0].opts.includes('סינון: הדרן') && HM.cartItems()[0].p === HM.byId(HM.cartItems()[0].id).p));
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('a filter name the shop removed does not come back in any page or file', () => {
  const fs = require('node:fs'), path = require('node:path'), root = path.join(__dirname, '..');
  const name = new RegExp('נט[ -]?' + 'ספא?רק|net' + ' ?spark', 'i');
  const bad = fs.readdirSync(root).filter((f) => /\.(html|js|json|txt|xml|css|md)$/.test(f) && name.test(fs.readFileSync(path.join(root, f), 'utf8')));
  assert.deepEqual(bad, []);
});

test('accessories offered with a device really fit it, and the model is already chosen', async () => {
  const p = await open('index.html');
  const bad = await p.evaluate(() => HM.PRODUCTS.filter(HM.isDevice).flatMap(d => HM.fits(d).filter(a =>
    (a.x.models && a.x.models.length && (a.model !== HM.modelName(d) || !a.x.models.includes(a.model))) || (d.b !== 'Apple' && /אייפון|Apple/.test(a.x.n) && !a.model)).map(a => d.n + ' / ' + a.x.n)));
  assert.deepEqual(bad, []);
  const id = await p.evaluate(() => HM.PRODUCTS.find(x => /Galaxy A57/.test(x.n)).id);
  await p.goto(srv.url + 'product.html?id=' + id);
  const links = await p.locator('#accGrid h3 a').evaluateAll(a => a.map(x => x.getAttribute('href')));
  const own = links.find(h => /model=/.test(h)); assert.ok(own);
  await p.click('#addBtn'); assert.ok(await p.isVisible('#aFit'));
  await p.goto(srv.url + own);
  assert.equal(await p.locator('#model option:checked').textContent(), 'Galaxy A57');
  assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('phone finder: answers lead to the right devices and version', async () => {
  const p = await open('find.html');
  const names = () => p.locator('#outGrid h3').allTextContents();
  assert.ok(!(await p.isVisible('#findOut')));
  await p.locator('input[name=ok][value=yes]').check({ force: true });
  const kosher = await p.evaluate(() => HM.PRODUCTS.filter(x => x.c === 'kosher' && !x.out).length);
  assert.match(await p.textContent('#outH'), new RegExp('^' + kosher + ' '));
  await p.locator('input[name=ok][value=no]').check({ force: true }); assert.ok(!(await p.isVisible('#findOut')));
  await p.locator('input[name=need][value=sms]').check({ force: true });
  await p.locator('input[name=keys][value=halftouch]').check({ force: true });
  assert.ok((await names()).length && (await names()).every(n => /Qin/.test(n)));
  await p.locator('input[name=need][value=calls]').check({ force: true });
  await p.locator('input[name=keys][value=phone]').check({ force: true });
  assert.ok((await names()).every(n => !/Galaxy|iPhone/.test(n)), 'an ordinary smartphone is not calls only');
  await p.locator('input[name=need][value=sms]').check({ force: true });
  await p.locator('input[name=keys][value=halftouch]').check({ force: true });
  await p.click('#outWa');
  assert.match((await p.evaluate(() => window.sent))[0], /שיחות והודעות\nהקלדה: מקשים ומסך מגע/);
  await p.locator('#outGrid h3 a').first().click(); await p.waitForSelector('#versions input:checked');
  assert.match(await p.locator('#versions label:has(input:checked) b').textContent(), /הודעות/);
  await p.goto(srv.url + 'find.html'); await p.selectOption('#myModel', 'Galaxy A17');
  assert.ok((await p.locator('#caseGrid .st').allTextContents()).every(t => t === 'מתאים ל־Galaxy A17'));
  assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('every product has its own page for Google, linked from its department, and in the sitemap', async () => {
  const root = path.join(__dirname, '..'), map = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  const p = await open('index.html');
  const list = await p.evaluate(() => HM.PRODUCTS.map(x => ({ n: HM.esc(x.n), f: HM.pageOf(x), c: HM.catPage(x.c), he: HM.heName(x) })));
  await p.context().close();
  assert.equal(new Set(list.map(x => x.f)).size, list.length);
  for (const x of list) {
    const html = fs.readFileSync(path.join(root, x.f), 'utf8');
    assert.ok(html.includes('<link rel="canonical" href="https://hamachshir.net/' + x.f + '">'), x.f);
    assert.ok(html.match(/<title>([^<]*)/)[1].includes(x.n) && /<title>[^<]*אשקלון/.test(html), x.f);
    assert.ok(html.includes('<h1 id="pName">' + x.n + '</h1>'), x.f); assert.ok(html.includes(x.he), x.f);
    assert.ok(fs.readFileSync(path.join(root, x.c), 'utf8').includes('href="' + x.f + '"'), x.f + ' is not linked from ' + x.c);
    assert.ok(map.includes('/' + x.f + '<'), x.f);
  }
  assert.equal(list.find(x => x.f === 'phone-xiaomi-qin-f22-pro.html').he, 'שיאומי קין F22 פרו');
});

test('home page: product pictures are in the file itself, the same ones the browser shows', async () => {
  const root = path.join(__dirname, '..'), html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const p = await open('index.html'), ids = ['hotGrid', 'pcar', 'featGrid'];
  for (const id of ids) {
    const part = html.match(new RegExp('<!--home:' + id + '-->([\\s\\S]*?)<!--/home:' + id + '-->'))[1];
    const pics = [...part.matchAll(/<img class="real" src="([^"]+)"/g)].map(m => m[1]);
    assert.ok(pics.length >= 4, id);
    for (const f of pics) assert.ok(fs.existsSync(path.join(root, f)), f);
    assert.deepEqual(await p.locator('#' + id + ' img.real').evaluateAll(a => a.map(i => i.getAttribute('src'))), pics, id);
  }
  await p.context().close();
});

test('an accessory page works like the general one, and a product whose page is not built yet still opens', async () => {
  let p = await open('index.html');
  const x = await p.evaluate(() => { const y = HM.PRODUCTS.find(y => !HM.isDevice(y) && y.models && y.models.length > 2 && y.priced && !y.out); return { id: y.id, n: y.n, f: HM.pageOf(y), m: y.models[1] }; });
  await p.context().close();
  p = await open(x.f + '?model=' + encodeURIComponent(x.m));
  assert.equal(await p.textContent('h1'), x.n); assert.equal(await p.inputValue('#model'), '1');
  await p.click('#addBtn'); assert.deepEqual((await cartOf(p)).map(i => i.id), [x.id]); assert.deepEqual(p.errors, []);
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  /* the hosting shows 404.html at the missing address */
  const nf = fs.readFileSync(path.join(__dirname, '../404.html'), 'utf8');
  await p.route('**/' + x.f + '*', r => r.fulfill({ status: 404, contentType: 'text/html; charset=utf-8', body: nf }));
  await p.goto(srv.url + x.f + '?model=' + encodeURIComponent(x.m)); await p.waitForURL(/product\.html\?id=\d+&model=/);
  assert.equal(await p.textContent('h1'), x.n);
  await p.context().close();
});

test('search finds a model the way people say or misspell it', async () => {
  const p = await open('index.html');
  const want = { 'אף 22 פרו': 'Xiaomi Qin F22 Pro', 'אף22 פרו': 'Xiaomi Qin F22 Pro', 'f 22 pro': 'Xiaomi Qin F22 Pro', 'F-22': 'Xiaomi Qin F22 Pro', 'שיומי אף 21': 'Xiaomi Qin F21 Pro', "צ'ין F25": 'Xiaomi Qin F25 Pro', "ג'יי 36": 'Xiaomi Qin J36', 'קיי 25': 'Xiaomi Qin K25',
    'איי 57': 'Samsung Galaxy A57', 'אס 26 אולטרה': 'Samsung Galaxy S26 Ultra', 'גלאקסי זד פליפ 8': 'Samsung Galaxy Z Flip8', 'אייפון 18 פרו מקס': 'iPhone 18 Pro Max', 'קיו 8': 'QLYX Q8', 'נוקיא 3210': 'Nokia 3210 4G (2024)', 'קובוט קינג קונג': 'Cubot KingKong Mini 4', 'סייקלון אקס 40': 'Cyclone X40 כשר', 'פירסט פון': 'First Phone PRO-30 כשר' };
  const got = await p.evaluate(qs => qs.map(q => (HM.search(q)[0] || {}).n), Object.keys(want));
  assert.deepEqual(got, Object.values(want)); await p.context().close();
});

test('a product page gives at most three other names', () => {
  const root = path.join(__dirname, '..');
  let n = 0;
  for (const f of fs.readdirSync(root).filter(x => /^(phone|item)-/.test(x))) {
    const m = fs.readFileSync(path.join(root, f), 'utf8').match(/<p>(?:הדגם נקרא גם|מוכר גם בשם) ([^<]*)<\/p>/);
    if (m) { n++; assert.ok(m[1].split(/, | או /).length <= 3, f); }
  }
  assert.ok(n > 30); assert.match(fs.readFileSync(path.join(root, 'phone-xiaomi-qin-f22-pro.html'), 'utf8'), /אף 22 פרו/);
});
