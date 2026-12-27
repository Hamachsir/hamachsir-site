/* עזרה בבחירת מכשיר (find.html). הכול מחושב בדפדפן מתוך הקטלוג, ושום תשובה לא נשמרת ולא נשלחת. */
(function () {
  'use strict';
  var H = window.HM, form = document.getElementById('findForm'); if (!form) return;
  function $(id) { return document.getElementById(id); }
  function val(n) { var i = form.querySelector('input[name="' + n + '"]:checked'); return i ? i.value : ''; }
  function label(n) { var i = form.querySelector('input[name="' + n + '"]:checked'); return i ? i.parentNode.textContent.trim() : ''; }
  var STEP = 8, shown = STEP, list = [];

  /* איזו גרסה של המכשיר עונה על הצורך: מספר הגרסה, או 1- אם אין */
  var NEED = {
    calls: function (v) { return /בלי הודעות/.test(v.d); },
    sms: function (v) { return /והודעות/.test(v.n); },
    apps: function (v) { return /וייז/.test(v.n + ' ' + v.d) && !/פתוחה/.test(v.n); }
  };
  function versionFor(x, need) {
    for (var i = 0; i < x.vers.length; i++) if (NEED[need](x.vers[i])) return i;
    return -1;
  }
  function matches(ok, need, keys) {
    var out = [];
    H.PRODUCTS.forEach(function (x) {
      if (x.out || !H.isDevice(x)) return;
      if (ok === 'yes') { if (x.c === 'kosher') out.push({ x: x, ver: 0, p: x.p }); return; }
      if (keys !== 'any' && x.t !== keys) return;
      var ver = 0;
      if (x.c === 'kosher') { if (need !== 'calls') return; }
      else if (x.vers && x.vers.length) { ver = versionFor(x, need); if (ver < 0) return; }
      else if (x.t === 'kosher') { if (need !== 'sms') return; }     /* נוקיה: שיחות והודעות, בלי אינטרנט */
      else if (need !== 'apps') return;                              /* סמארטפון רגיל */
      out.push({ x: x, ver: ver, p: x.p + (x.vers && x.vers[ver] && x.vers[ver].p || 0) });
    });
    return out.sort(function (a, b) { return a.p - b.p; });
  }
  function draw() {
    $('outGrid').innerHTML = list.slice(0, shown).map(function (m) { return H.card(m.x, { ver: m.ver }); }).join('');
    $('outMore').hidden = list.length <= shown;
  }
  function update() {
    var ok = val('ok'), need = val('need'), keys = val('keys');
    $('qNeed').hidden = ok !== 'no'; $('qKeys').hidden = ok !== 'no' || !need;
    var ready = ok === 'yes' || (ok === 'no' && need && keys);
    $('findOut').hidden = !ready; if (!ready) return;
    list = matches(ok, need, keys); shown = STEP;
    $('outH').textContent = list.length > 1 ? list.length + ' מכשירים מתאימים, מהזול ליקר' : list.length ? 'מכשיר אחד מתאים' : 'לא מצאנו מכשיר כזה באתר';
    $('outNote').textContent = !list.length ? 'אפשר לשנות תשובה, או לשאול אותנו. יש בחנות גם מכשירים שעוד לא באתר.'
      : ok === 'yes' ? 'כולם באישור ועדת הרבנים.'
      : need === 'sms' ? 'בסים כשר ייתכן שהודעות לא יעבדו. נבדוק את זה איתכם לפני ההזמנה.'
      : need === 'apps' ? 'בסמארטפון רגיל בוחרים סינון בדף המוצר. במכשירים תומכי כשר בוחרים את הגרסה.'
      : 'במכשירים עם כמה גרסאות סימנו לכם את הגרסה בלי הודעות.';
    draw();
  }
  form.addEventListener('change', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  $('outMore').addEventListener('click', function () { shown = list.length; draw(); });
  $('outWa').addEventListener('click', function () {
    var l = ['שלום, אשמח לעזרה בבחירת מכשיר:', 'אישור ועדת הרבנים: ' + label('ok')];
    if (val('ok') === 'no') l.push('מה צריך במכשיר: ' + label('need'), 'הקלדה: ' + label('keys'));
    H.wa(l.join('\n'));
  });

  /* כיסוי ומגן לפי דגם */
  var models = [];
  H.PRODUCTS.forEach(function (x) { if (!x.out) (x.models || []).forEach(function (m) { if (models.indexOf(m) < 0) models.push(m); }); });
  models.sort(function (a, b) { return a.localeCompare(b, 'en', { numeric: true }); });
  var sel = $('myModel');
  [['iPhone', /^iPhone/], ['Samsung Galaxy', /^Galaxy (?!Tab)/], ['טאבלטים', /^(iPad|Galaxy Tab|טאבלט)/], ['עוד', null]].forEach(function (g, i, all) {
    var ms = models.filter(function (m) { return g[1] ? g[1].test(m) : !all.some(function (o) { return o[1] && o[1].test(m); }); });
    if (ms.length) sel.insertAdjacentHTML('beforeend', '<optgroup label="' + g[0] + '">' + ms.map(function (m) { return '<option>' + H.esc(m) + '</option>'; }).join('') + '</optgroup>');
  });
  function cases() { $('caseGrid').innerHTML = sel.value ? H.forModel(sel.value).map(function (x) { return H.card(x, { model: sel.value }); }).join('') : ''; }
  sel.addEventListener('change', cases);
  if (models.indexOf(H.qs('model')) > -1) { sel.value = H.qs('model'); cases(); }
  $('caseWa').addEventListener('click', function () { H.wa('שלום, אני מחפש/ת כיסוי או מגן לטלפון שלי. הדגם: ' + (sel.value || '')); });
  update();
})();
