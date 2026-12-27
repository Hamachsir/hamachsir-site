/* טופס בקשת הצעה לחיבור קו (plans.html). הפנייה נפתחת בוואטסאפ, ושום דבר לא נשמר באתר או בשרת. */
(function () {
  'use strict';
  var f = document.getElementById('planForm'); if (!f) return;
  var sentAt = 0, err = document.getElementById('pNeedErr');
  function picked(name) { var i = f.querySelector('input[name="' + name + '"]:checked'); return i ? i.value : ''; }
  function val(id) { return document.getElementById(id).value.trim().replace(/\s+/g, ' '); }
  f.addEventListener('change', function (e) { if (e.target.name === 'need') err.hidden = true; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var need = picked('need');
    err.hidden = !!need;
    if (!need) { f.querySelector('input[name="need"]').focus(); return; }
    if (Date.now() - sentAt < 3000) return;   /* לחיצה כפולה שולחת פעם אחת */
    sentAt = Date.now();
    var lines = ['שלום, אשמח להצעה לחיבור לחברת תקשורת:', 'מה צריך: ' + need];
    [['איזה קו', picked('kind')], ['כמה קווים', picked('count')], ['למי', picked('who')], ['חברה נוכחית', val('pNow')], ['מה חשוב לי', val('pMore')], ['שם', val('pName')]]
      .forEach(function (x) { if (x[1]) lines.push(x[0] + ': ' + x[1]); });
    HM.wa(lines.join('\n'));
  });
})();
