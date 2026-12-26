/* טופס הפנייה לתיקון (repair*.html). הפנייה נפתחת בוואטסאפ, ושום דבר לא נשמר באתר או בשרת. */
(function () {
  'use strict';
  var f = document.getElementById('repairForm'); if (!f) return;
  var sentAt = 0;
  function picked(name) { return [].map.call(f.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; }); }
  function val(id) { return document.getElementById(id).value.trim().replace(/\s+/g, ' '); }
  function error(id, on) { document.getElementById(id).hidden = !on; }
  f.addEventListener('change', function (e) { if (e.target.name === 'device') error('rDevErr', false); if (e.target.name === 'issue') error('rIssErr', false); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var device = picked('device')[0], issues = picked('issue');
    error('rDevErr', !device); error('rIssErr', !issues.length);
    if (!device || !issues.length) { f.querySelector('input[name="' + (device ? 'issue' : 'device') + '"]').focus(); return; }
    if (Date.now() - sentAt < 3000) return;   /* לחיצה כפולה שולחת פעם אחת */
    sentAt = Date.now();
    var lines = ['שלום, אשמח להצעת מחיר לתיקון:', 'מכשיר: ' + device + (val('rModel') ? ' – ' + val('rModel') : ''), 'תקלה: ' + issues.join(', ')];
    if (val('rMore')) lines.push('פרטים: ' + val('rMore'));
    if (val('rName')) lines.push('שם: ' + val('rName'));
    HM.wa(lines.join('\n'));
  });
})();
