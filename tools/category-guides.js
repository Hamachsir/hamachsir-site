/* The text under the products of the kosher departments: what people ask before they buy, with links to the models.
   Models and prices come from the catalogue, so a model that is sold out or removed drops out by itself.
   Same rules as guides.js. Returns { department: { title, desc, html, faq } }; departments that are not here keep the general text. */
'use strict';
module.exports = function (t) {
  const { all, price, link } = t;
  const inStock = c => all.filter(x => x.c === c && !x.out);
  const kosher = inStock('kosher'), supported = inStock('supported');
  const nums = list => list.filter(x => x.priced && x.p > 0).map(x => x.p);
  const range = list => { const p = nums(list); return p.length ? 'מ־₪' + Math.min(...p) + ' עד ₪' + Math.max(...p) : ''; };
  const cheap = list => list.filter(x => x.priced && x.p > 0).sort((a, b) => a.p - b.p)[0];
  /* [need, [exact names], why]: only models that are for sale now are shown */
  const needs = (list, rows) => {
    const r = rows.map(([need, names, why]) => [need, names.map(n => list.find(x => x.n === n)).filter(Boolean), why]).filter(q => q[1].length);
    return '<div class="t-wrap" tabindex="0" role="region" aria-label="איזה מכשיר מתאים למי"><table><thead><tr><th scope="col">מה מחפשים</th><th scope="col">דגמים מתאימים</th><th scope="col">למה</th></tr></thead><tbody>' +
      r.map(q => '<tr><th scope="row">' + q[0] + '</th><td>' + q[1].map(x => link(x) + ' (' + price(x) + ')').join('<br>') + '</td><td>' + q[2] + '</td></tr>').join('') + '</tbody></table></div>';
  };
  const out = {};
  if (kosher.length) out.kosher = {
    title: 'מכשירים כשרים: טלפון כשר' + (cheap(kosher) ? ' החל מ־₪' + cheap(kosher).p : '') + ' | המכשיר אשקלון',
    desc: 'מכשירים כשרים באישור ועדת הרבנים, דור 4' + (range(kosher) ? ', ' + range(kosher) : '') + '. קונים בחנות המכשיר, הרצל 36 אשקלון, או מזמינים עם משלוח לכל הארץ. דגמים, מחירים ואיזה טלפון כשר מתאים לכם.',
    html: '<h2>איזה טלפון כשר מתאים לכם?</h2>\n' + needs(kosher, [
      ['מכשיר פשוט במחיר נמוך', ['ZTE F100 כשר', 'Cyclone X30 כשר'], 'מכשירי דור 4 בסיסיים וקטנים, עם פנס ולוח שנה עברי'],
      ['מכשיר למבוגרים', ['QLYX Q3', 'ZTE F100 כשר'], 'מקשים גדולים ורמקול חזק'],
      ['קליטה ושמע חזקים', ['QLYX Q8', 'Escolls 4X4'], 'סינון רעשים בשיחות'],
      ['הקלטת שיחות', ['Escolls 5X5'], 'הקלטה אוטומטית, עם גיבוי לכרטיס זיכרון'],
      ['עבודה בשטח', ['TerraX F35 כשר', 'Hemilton Atlas T9 כשר'], 'גוף מחוזק ועמידות למים ולאבק'],
      ['נגן מוזיקה', ['First Phone PRO-30 כשר'], 'נגן עם חיפוש קבצים'] ]) +
      '\n<p>השוואה מלאה: <a href="guide-kosher-best.html">איזה מכשיר כשר לקנות</a>.</p>' +
      '\n<h2>מה זה מכשיר כשר?</h2>\n<p>מכשיר כשר, או טלפון כשר, הוא טלפון שמיועד לשיחות, בלי גלישה באינטרנט ובלי רשתות חברתיות. המכשירים בעמוד הזה הם באישור ועדת הרבנים. לחלק מהדגמים יש גם נגן, לוח שנה עברי, משיבון קולי או הקלטת שיחות, וזה כתוב בדף של כל דגם.</p>' +
      '\n<p>צריכים גם סים רגיל, או וייז ומייל? ראו <a href="cat-supported.html">מכשירים תומכי כשר</a>, או קראו <a href="guide-kosher-or-supported.html">מה ההבדל בין כשר לתומך כשר</a>. צריכים גם קו? יש לנו <a href="plans.html">קו כשר חדש ומעבר עם אותו מספר</a>.</p>',
    faq: [cheap(kosher) && ['כמה עולה טלפון כשר?', 'אצלנו מכשירים כשרים עולים ' + range(kosher) + '. הזול ביותר כרגע הוא ' + link(cheap(kosher)) + '.'],
      ['אפשר לקנות מכשיר כשר גם בלי להגיע לאשקלון?', 'כן. מזמינים באתר או ב־WhatsApp, ואפשר לקבל משלוח לכל הארץ, במחיר בתיאום עם החנות. איסוף עצמי מהחנות בהרצל 36 הוא חינם.'],
      ['איזה סים מתאים למכשיר כשר?', 'סים כשר. יש דגמים שעובדים עם סים כשר בלבד, וזה כתוב בדף של הדגם. אם אתם צריכים גם סים רגיל, שאלו אותנו לפני הקנייה או בחרו מכשיר תומך כשר.'],
      ['יש אחריות?', 'כן, 12 חודש על מכשירים כשרים, אלא אם כתוב אחרת בדף המוצר.']].filter(Boolean)
  };
  if (supported.length) out.supported = {
    title: 'מכשירים תומכי כשר: נוקיה ו־Qin לסים כשר | המכשיר אשקלון',
    desc: 'מכשירים תומכי כשר' + (range(supported) ? ' ' + range(supported) : '') + ': נוקיה, שיאומי Qin וקובוט, שעובדים עם סים כשר וגם עם סים רגיל. בחנות המכשיר, הרצל 36 אשקלון, או במשלוח לכל הארץ.',
    html: '<h2>מה זה מכשיר תומך כשר?</h2>\n<p>מכשיר תומך כשר עובד עם סים כשר וגם עם סים רגיל. הוא לא נמכר אצלנו כמכשיר באישור ועדת הרבנים. אם המקום שלכם דורש מכשיר מאושר, בחרו מתוך <a href="cat-kosher.html">המכשירים הכשרים</a>.</p>' +
      '\n<h2>נוקיה או Qin?</h2>\n<ul><li><b>נוקיה:</b> טלפון מקשים פשוט, בלי דפדפן. <a href="guide-nokia.html">השוואת דגמי נוקיה</a>.</li><li><b>שיאומי Qin (חצי טאץ׳ או מסך מגע):</b> בוחרים בהזמנה מה יהיה פתוח במכשיר, למשל וייז ומייל בלבד. <a href="guide-qin.html">השוואת דגמי Qin</a>.</li></ul>',
    faq: [cheap(supported) && ['כמה עולה מכשיר תומך כשר?', 'אצלנו ' + range(supported) + '. הזול ביותר כרגע הוא ' + link(cheap(supported)) + '.'],
      ['אפשר להזמין עם משלוח?', 'כן, לכל הארץ, במחיר בתיאום עם החנות. איסוף עצמי מהחנות בהרצל 36, אשקלון, הוא חינם.']].filter(Boolean)
  };
  return out;
};
