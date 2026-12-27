/* טופס ההרשמה לסינון (filter.html). הפנייה נפתחת בוואטסאפ, ושום דבר לא נשמר באתר או בשרת. */
(function () {
  'use strict';
  var f = document.getElementById('filterForm'); if (!f) return;
  var sentAt = 0, err = document.getElementById('fOsErr');
  function picked(name) { var i = f.querySelector('input[name="' + name + '"]:checked'); return i ? i.value : ''; }
  function val(id) { return document.getElementById(id).value.trim().replace(/\s+/g, ' '); }
  f.addEventListener('change', function (e) { if (e.target.name === 'os') err.hidden = true; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var os = picked('os');
    err.hidden = !!os;
    if (!os) { f.querySelector('input[name="os"]').focus(); return; }
    if (Date.now() - sentAt < 3000) return;   /* לחיצה כפולה שולחת פעם אחת */
    sentAt = Date.now();
    var lines = ['שלום, אשמח להתקין את הסינון "בפיקוח המכשיר":', 'מכשיר: ' + os + (val('fModel') ? ' – ' + val('fModel') : '')];
    if (picked('who')) lines.push('למי המכשיר: ' + picked('who'));
    if (picked('where')) lines.push('התקנה: ' + picked('where'));
    if (val('fMore')) lines.push('מה חשוב לי: ' + val('fMore'));
    if (val('fName')) lines.push('שם: ' + val('fName'));
    HM.wa(lines.join('\n'));
  });
})();
