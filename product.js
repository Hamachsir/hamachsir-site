/* דף המוצר: product.html, phone-*.html ו-item-*.html */
(function () {
  var H = HM, CATS = H.CATS;
  /* בדפים הקבועים (phone-*.html, item-*.html) המוצר נקבע לפי השם. אם הוא הוסתר בינתיים, עוברים למחלקה שלו */
  var PG = window.HM_PAGE, named = PG && H.PRODUCTS.filter(function (x) { return x.n === PG.name; })[0];
  if (PG && !named) { location.replace(H.catUrl(PG.c)); return; }
  var p = named || H.byId(H.qs('id'));
  /* קישור ישן למוצר שהוסר או הוסתר: אומרים את זה, ולא מציגים מוצר אחר במקומו */
  if (!p) {
    H.mount({});
    document.title = 'המוצר לא נמצא – המכשיר';
    document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex">');
    document.getElementById('main').innerHTML = '<div class="wrap"><section class="gone"><h1>המוצר הזה כבר לא באתר</h1><p>יכול להיות שהוא הוחלף או הוסר. אפשר לחפש מוצר אחר, או לשאול אותנו.</p><div class="acts"><a class="btn" href="category.html">לכל המוצרים</a><button class="btn wa" type="button" data-wa="general">לשאול בוואטסאפ</button></div></section></div>';
    document.getElementById('stickyBuy').remove(); document.getElementById('added').remove();
    document.getElementById('main').classList.remove('js-fill');
    return;
  }
  H.mount({ active: p.c });
  /* מוצר עם מחיר אמיתי (למשל כבלים): מציגים את המחיר גם כשבשאר האתר המחירים עוד לא עודכנו */
  if (p.priced) { var realNis = H.nis; H = Object.assign({}, H, { PRICE_TBD: false, nis: function (n) { return realNis(n, true); } }); }
  if (p.stLabel) { var stH = document.querySelector('#optStorage h2'); if (stH) stH.textContent = p.stLabel; document.getElementById('sizes').setAttribute('aria-label', 'בחירת ' + p.stLabel); }
  if (!PG) document.title = p.n + ' – המכשיר';
  H.canonical(H.pageOf(p));

  /* ---------- פרטי מוצר (מפרטים מאתר היצרן HMD) ---------- */
  var HMD = 'המפרט לפי אתר היצרן HMD. ייתכנו הבדלים קטנים בין גרסאות. מומלץ לוודא מול החנות.';
  var KOSHER_COLORS = [['שחור', '#1b1f27'], ['כחול', '#1f3b73']];
  var D = {
    'Nokia 110 4G': { pitch: ['מקשים נוחים ומסך 1.8 אינץ׳', 'סוללה נשלפת 1450mAh', 'רדיו FM ובלוטות׳'], colors: KOSHER_COLORS,
      spec: [['מסך', '1.8 אינץ׳'], ['רשת', '4G'], ['סוללה', '1450mAh, נשלפת'], ['מצלמה', 'מצלמה אחורית בסיסית (QVGA)'], ['זיכרון', 'הרחבה בכרטיס זיכרון עד 32GB'], ['חיבורים', 'בלוטות׳, שקע אוזניות 3.5 מ״מ'], ['עוד', 'רדיו FM אלחוטי']], src: HMD,
      desc: 'מכשיר מקשים קטן ופשוט לשיחות והודעות. סוללה שמחזיקה זמן רב, מקשים גדולים ונוחים ורדיו FM. מתאים מאוד כמכשיר ראשון, כמכשיר למבוגרים או כמכשיר שני.' },
    'Nokia 105 4G': { pitch: ['סוללה לעד 12 ימים בהמתנה', 'מסך 1.8 אינץ׳', 'רדיו FM'], colors: KOSHER_COLORS,
      spec: [['מסך', '1.8 אינץ׳'], ['רשת', '4G'], ['סוללה', '1450mAh'], ['זמן המתנה', 'עד 12 ימים'], ['זמן שיחה', 'עד 8 שעות'], ['מצלמה', 'ללא מצלמה'], ['עוד', 'רדיו FM']], src: HMD,
      desc: 'המכשיר הכי פשוט ומשתלם. בלי מצלמה ובלי הסחות דעת: שיחות, הודעות וסוללה שמחזיקה ימים ארוכים.' },
    'Nokia 225 4G': { pitch: ['מסך גדול 2.4 אינץ׳', 'סוללה נשלפת 1450mAh', 'טעינה בחיבור USB-C'], colors: KOSHER_COLORS,
      spec: [['מסך', '2.4 אינץ׳, 240x320'], ['רשת', '4G'], ['סוללה', '1450mAh, נשלפת'], ['מצלמה', '0.3MP עם פלאש'], ['זיכרון', 'הרחבה בכרטיס זיכרון עד 32GB'], ['חיבורים', 'USB-C, בלוטות׳ 5.0']], src: HMD + ' (דגם 2024)',
      desc: 'מכשיר מקשים עם מסך גדול וברור, מתאים במיוחד למי שרוצה לראות טוב את הספרות ואת ההודעות. טעינה בכבל USB-C המודרני.' },
    'Nokia 2660 Flip': { pitch: ['מכשיר מתקפל עם מסך כפול', 'מסך פנימי 2.8 אינץ׳', 'מקשים גדולים ונוחים'], colors: [['שחור', '#1b1f27'], ['כחול', '#1f3b73'], ['אדום', '#8c1d2a']],
      spec: [['מסך פנימי', '2.8 אינץ׳, 240x320'], ['מסך חיצוני', '1.77 אינץ׳'], ['רשת', '4G'], ['סוללה', '1450mAh, נשלפת'], ['מצלמה', '0.3MP עם פלאש'], ['זיכרון', 'הרחבה בכרטיס זיכרון עד 32GB'], ['עוד', 'רדיו FM, שקע אוזניות 3.5 מ״מ']], src: HMD,
      desc: 'מכשיר מתקפל קלאסי. סוגרים אותו ומסיימים שיחה, והמסך מוגן בכיס. המסך הפנימי הגדול והמקשים הרחבים נוחים מאוד לקריאה ולחיוג.' },
    'Nokia 8000 4G': { pitch: ['מסך 2.8 אינץ׳', 'מצלמה 2MP עם פלאש', 'זיכרון 4GB'], colors: [['שחור', '#1b1f27'], ['לבן', '#e9ecf1'], ['כחול', '#1f3b73']],
      spec: [['מסך', '2.8 אינץ׳, 240x320'], ['רשת', '4G'], ['סוללה', '1500mAh, נשלפת'], ['מצלמה', '2MP עם פלאש'], ['זיכרון', '4GB, הרחבה עד 32GB'], ['מעבד', 'Snapdragon 210']], src: HMD,
      desc: 'מכשיר מקשים מעוצב עם גימור מבריק, מסך גדול ומצלמה טובה יחסית. לפרטים על הגרסה המתאימה לקו כשר – פנו אלינו.' }
  };
  D['Xiaomi Qin F21 Pro'] = { pitch: ['חצי טאץ׳: מסך מגע ומקשים', 'מסך 2.8 אינץ׳', 'סוללה 2120mAh'], colors: [['שחור', '#1b1f27'], ['לבן', '#e9ecf1']],
    spec: [['מסך', '2.8 אינץ׳, מסך מגע'], ['מקלדת', 'מקשים פיזיים'], ['סוללה', '2120mAh'], ['זיכרון', '32GB או 64GB'], ['זיכרון RAM', '3GB או 4GB'], ['מערכת', 'אנדרואיד 11']], src: 'המפרט לפי מקורות ברשת (היצרן Duoqin, מהמערכת של שיאומי). יש הבדלים בין גרסאות. חובה לוודא מול החנות.',
    desc: 'מכשיר חצי טאץ׳: מסך מגע קטן יחד עם מקשים פיזיים. נוח למי שרוצה מקלדת מקשים ועדיין מסך נוח לקריאה. לפרטים על התאמה לקו כשר ולסינון – פנו אלינו.' };
  D['Xiaomi Qin F22 Pro'] = { pitch: ['חצי טאץ׳ עם מסך גדול 3.54 אינץ׳', 'סוללה 2150mAh', 'זיכרון 64GB'], colors: [['שחור', '#1b1f27']],
    spec: [['מסך', '3.54 אינץ׳, מסך מגע'], ['מקלדת', 'מקשים פיזיים'], ['סוללה', '2150mAh'], ['זיכרון', '64GB'], ['זיכרון RAM', '4GB']], src: 'המפרט לפי מקורות ברשת. יש הבדלים בין גרסאות. חובה לוודא מול החנות.',
    desc: 'מכשיר חצי טאץ׳ עם מסך גדול יותר. מקשים פיזיים לחיוג והודעות, ומסך מגע נוח. לפרטים על התאמה לקו כשר ולסינון – פנו אלינו.' };
  var d = p.d || D[p.n] || {};
  var isKosher = p.t === 'kosher' || p.t === 'halftouch';
  var isPhone = (p.t === 'phone') && p.c !== 'sim';
  var colors = d.features ? d.colors : d.colors || (isKosher ? KOSHER_COLORS : isPhone ? [['שחור', '#1b1f27'], ['כחול', '#24467f'], ['לבן', '#e9ecf1']] : p.c === 'watches' ? [['שחור', '#1b1f27'], ['כסוף', '#c7cdd6']] : null);

  /* ---------- תוספות לפי סוג המוצר ---------- */
  var ADDONS = isKosher ? [
      ['sim', 'כרטיס סים ריק, מחובר למכשיר', 'בלי חבילה. את החבילה בוחרים בנפרד', 20],
      ['case', 'כיסוי למכשיר', 'שומר על המכשיר מנפילות ושריטות', 30],
      ['cable', 'כבל טעינה נוסף', '', 30],
      ['charger', 'ראש טעינה', 'לבית או לעבודה', 40]]
    : isPhone ? [
      ['glass', 'מגן זכוכית', '', 30],
      ['case', 'כיסוי רגיל', '', 30],
      ['silicone', 'כיסוי סיליקון', '', 80],
      ['cable', 'כבל טעינה נוסף', '', 30],
      ['charger', 'ראש טעינה פשוט', '', 40],
      ['fast', 'ראש טעינה מהיר', 'טעינה מהירה ובטוחה', 80]]
    : p.c === 'computers' && p.t === 'laptop' ? [
      ['bag', 'תיק ללפטופ', 'מרופד ועמיד', 79], ['mouse', 'עכבר אלחוטי', '', 49], ['setup', 'התקנה והגדרה ראשונית', 'בחנות', 0]]
    : [];
  var FILTERS = isPhone && p.c !== 'refurbished' || p.c === 'refurbished' ? [
      ['none', 'בלי סינון', '', 0, ''],
      ['kp', 'כשר פליי בסיסי', 'וואטסאפ ווייז בלבד. חינם בקניית המכשיר', 0, 'free'],
      ['kpfull', 'כשר פליי, חנות מלאה', 'חנות מלאה של אפליקציות כשרות', -1, '150 ₪ לשנה'],
      ['own', 'בפיקוח המכשיר', 'הסינון שלנו, גם לאייפון. התקנה בחנות 80 ₪', -1, '35 ₪ לחודש'],
      ['hadran', 'הדרן', 'משווק מורשה. צריבה 200 ₪. המחיר ההתחלתי: וויז בלבד, ל־18 חודשים', -1, 'מ־15.90 ₪ לחודש']] : null;
  /* באייפון: רק סינון שקיים לאייפון */
  if (FILTERS && p.c === 'iphone') FILTERS = FILTERS.filter(function (f) { return f[0] !== 'kp' && f[0] !== 'kpfull' && f[0] !== 'hadran'; });
  if (p.c === 'supported' || p.c === 'hadran') FILTERS = null;   /* מכשיר שכבר מגיע מסונן */

  /* הגיעו ממחלקת "מכשירי הדרן": הסינון כבר מסומן, ואפשר לשנות */
  var WANT = FILTERS && FILTERS.some(function (f) { return f[0] === H.qs('filter'); }) ? H.qs('filter') : 'none';

  /* ---------- מצב ---------- */
  /* גרסאות / תצורות של המכשיר (מגיעות מדף הניהול) */
  var VERS = p.vers && p.vers.length ? p.vers : null;
  /* דגמים מתאימים (כיסויים, מגנים): חייבים לבחור לפני הוספה לסל */
  var MODELS = p.models && p.models.length ? p.models : null;
  var VERS_COLOR = !!VERS && VERS.every(function (v) { return /^(לבן|שחור|כחול|אדום|ורוד|ירוק|סגול|אפור|זהב|כסוף)$/.test(v.n); });
  function verPrice(v) { return v.p == null ? 'לבירור מחיר' : v.p === 0 ? 'ללא תוספת' : '+₪' + v.p.toLocaleString('en-US'); }
  var S = { ver: VERS && VERS[+H.qs('ver')] ? +H.qs('ver') : 0, model: MODELS && MODELS.length === 1 ? 0 : -1, color: 0, st: 0, filter: WANT, addons: {}, qty: 1, img: 0 };
  function stDelta(i) { return p.stD ? (p.stD[i] || 0) : [0, 400, 900, 1600][i] || 0; }
  function colDelta(i) { return colors && p.colD ? (p.colD[i] || 0) : 0; }
  function unitPrice() {
    var u = p.p + (p.st.length > 1 ? stDelta(S.st) : 0) + colDelta(S.color);
    if (VERS && VERS[S.ver].p > 0) u += VERS[S.ver].p;
    ADDONS.forEach(function (a) { if (S.addons[a[0]]) u += a[3]; });
    return u;
  }
  function optsText() {
    var o = [];
    if (MODELS && S.model > -1) o.push('דגם: ' + MODELS[S.model]);
    if (VERS) o.push('גרסה: ' + VERS[S.ver].n);
    if (colors) o.push('צבע: ' + colors[S.color][0]);
    if (p.st.length) o.push('זיכרון: ' + p.st[S.st]);
    if (FILTERS && S.filter !== 'none') o.push('סינון: ' + FILTERS.filter(function (f) { return f[0] === S.filter; })[0][1]);
    ADDONS.forEach(function (a) { if (S.addons[a[0]]) o.push(a[1]); });
    return o;
  }

  /* ---------- מילוי הדף ---------- */
  var cat = CATS[p.c];
  document.getElementById('crumbs').innerHTML = '<li><a href="index.html">דף הבית</a></li><li><a href="' + H.catUrl(p.c) + '">' + cat.name + '</a></li>' + (p.s ? '<li><a href="' + H.catUrl(p.c, p.s) + '">' + H.esc(p.s) + '</a></li>' : '') + '<li aria-current="page">' + H.esc(p.n) + '</li>';
  document.getElementById('pBrand').textContent = p.b;
  document.getElementById('pName').textContent = p.n;
  document.getElementById('pAlt').textContent = H.heName(p); document.getElementById('pAlt').hidden = !H.heName(p);
  var tags = '';
  if (p.o) tags += '<span class="badge sale">מבצע!</span>';
  if (p.tag) tags += '<span class="badge ' + p.tag[0] + '">' + p.tag[1] + '</span>';
  document.getElementById('pTags').innerHTML = tags;
  var pitch = d.pitch || (p.stLabel ? [p.stLabel + ': ' + p.st.map(function (s, i) { return s + ' ב־₪' + (p.p + stDelta(i)); }).join(' או '), 'טעינה מהירה ויציבה', 'מתאים לרוב המטענים'] : p.st.length ? ['נפח זיכרון לבחירה: ' + p.st.join(' / '), 'אחריות לפי המוצר', 'אפשר להוסיף סינון כבר בהזמנה'] : ['ייעוץ אישי מהחנות', 'אחריות לפי המוצר', 'איסוף עצמי מהחנות']);
  document.getElementById('pPitch').innerHTML = pitch.map(function (t) { return '<li>' + H.esc(t) + '</li>'; }).join('');

  var warranty = d.warranty || (p.c === 'refurbished' ? 'אחריות החנות למכשיר מחודש' : 'אחריות לפי המוצר, נפרט לפני התשלום');
  document.getElementById('warrantyTxt').textContent = d.warranty || (p.c === 'refurbished' ? 'אחריות החנות' : 'לפי המוצר');
  if (d.gift) { var gEl = document.getElementById('pGift'); gEl.hidden = false; gEl.innerHTML = '🎁 <b>מתנה עם המכשיר:</b> ' + H.esc(d.gift); }
  document.getElementById('warrantyLong').textContent = p.c === 'iphone' ? warranty + '.' : warranty + '. בכל תקלה אפשר לפנות לחנות, ואנחנו נדאג לטפל או להעביר למעבדה המתאימה.';
  document.getElementById('pDesc').innerHTML = '<p>' + H.esc(d.desc || ('מוצר איכותי מבית ' + p.b + '. נשמח לייעץ ולעזור בבחירה.')) + '</p>';
  if (isKosher) document.getElementById('kosherBox').hidden = false;

  /* מפרט */
  var spec = d.spec || [['מותג', p.b], ['קטגוריה', cat.name]].concat(p.st.length ? [['נפחי זיכרון', p.st.join(' / ')]] : []);
  if (d.features) {
    var extra = [];
    if (d.colors) extra.push('צבעים: ' + d.colors.map(function (c) { return c[0]; }).join(', '));
    if (d.warranty) extra.push(d.warranty);
    if (d.gift) extra.push('מתנה: ' + d.gift);
    document.getElementById('specTable').outerHTML = '<ul class="feat">' + d.features.concat(extra).map(function (f) { return '<li>' + H.esc(f) + '</li>'; }).join('') + '</ul>';
  } else document.getElementById('specTable').innerHTML = '<tbody>' + spec.map(function (r) { return '<tr><th scope="row">' + H.esc(r[0]) + '</th><td>' + H.esc(r[1]) + '</td></tr>'; }).join('') + '</tbody>';
  document.getElementById('specSrc').textContent = d.src || 'המפרט יושלם מאתר היצרן.';

  /* גלריה */
  var views = p.t === 'halftouch' ? [['halftouch', 'מבט מלפנים'], ['kosher-back', 'מבט מאחור'], ['kosher-side', 'מבט מהצד']] : isKosher ? [['kosher', 'מבט מלפנים'], ['kosher-back', 'מבט מאחור'], ['kosher-side', 'מבט מהצד']] : [[p.t, 'תמונה ראשית']];
  function col() { return colors ? colors[S.color][1] : null; }
  function drawGallery() {
    var badges = (p.o ? '<span class="badge sale">מבצע!</span>' : '') + (p.out ? '<span class="badge out">המלאי אזל</span>' : '');
    /* תמונות אמיתיות לפי צבע: העיגולים הקטנים מתחת לתמונה מחליפים צבע */
    if (d.photos && colors) {
      var cName = colors[S.color][0];
      var own = d.photos[cName] || d.photos[Object.keys(d.photos)[0]];
      var list = [].concat(own).concat(d.extra || []);           /* תמונות הצבע שנבחר + תמונות נוספות */
      var mi = Math.min(S.img, list.length - 1);
      document.getElementById('gMain').innerHTML = '<span class="badges">' + badges + '</span><img class="real" src="' + list[mi] + '" alt="' + H.esc(p.n + ' בצבע ' + cName) + '">' + (H.isIllus(list[mi]) ? H.ILLUS : '');
      document.getElementById('gThumbs').innerHTML = list.length > 1 ? list.map(function (src, i) { return '<button type="button" aria-label="תמונה ' + (i + 1) + '" aria-pressed="' + (i === mi) + '" data-img="' + i + '"><img class="real" src="' + src + '" alt=""></button>'; }).join('') : '';
      return;
    }
    /* כמה תמונות אמיתיות של אותו מכשיר (זוויות שונות) */
    if (d.gallery) {
      var gi = Math.min(S.img, d.gallery.length - 1);
      document.getElementById('gMain').innerHTML = '<span class="badges">' + badges + '</span><img class="real" src="' + d.gallery[gi] + '" alt="' + H.esc(p.n) + ' – תמונה ' + (gi + 1) + '">' + (H.isIllus(d.gallery[gi]) ? H.ILLUS : '');
      document.getElementById('gThumbs').innerHTML = d.gallery.length > 1 ? d.gallery.map(function (src, i) { return '<button type="button" aria-label="תמונה ' + (i + 1) + '" aria-pressed="' + (i === gi) + '" data-img="' + i + '"><img class="real" src="' + src + '" alt=""></button>'; }).join('') : '';
      return;
    }
    document.getElementById('gMain').innerHTML = '<span class="badges">' + badges + '</span>' + H.ph(views[S.img][0], p.n + ' – ' + views[S.img][1], col()) + '<span class="illus">איור להמחשה</span>';
    document.getElementById('gThumbs').innerHTML = views.length > 1 ? views.map(function (v, i) { return '<button type="button" aria-label="' + v[1] + '" aria-pressed="' + (i === S.img) + '" data-img="' + i + '">' + H.ph(v[0], v[1], col()) + '</button>'; }).join('') : '';
  }

  /* צבעים */
  if (colors) {
    document.getElementById('optColor').hidden = false;
    document.getElementById('swatches').innerHTML = colors.map(function (c, i) { return '<button type="button" aria-label="' + H.esc(c[0]) + (colDelta(i) ? ', תוספת ₪' + colDelta(i) : '') + '" title="' + H.esc(c[0]) + '" aria-pressed="' + (i === 0) + '" data-color="' + i + '"><span style="background:' + c[1] + '"></span></button>'; }).join('');
  }
  /* נפחים */
  if (p.st.length > 1) {
    document.getElementById('optStorage').hidden = false;
    document.getElementById('sizes').innerHTML = p.st.map(function (s, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-st="' + i + '">' + s + '<small>' + (H.PRICE_TBD ? 'לבירור מחיר' : p.stD && !p.stLabel ? H.nis(p.p + stDelta(i)) : i ? '+' + H.nis(stDelta(i)) : 'המחיר הבסיסי') + '</small></button>'; }).join('');
  }
  /* דגמים */
  if (MODELS) {
    document.getElementById('optModel').hidden = false;
    var wantM = MODELS.indexOf(H.qs('model')); if (wantM > -1) S.model = wantM;
    document.getElementById('model').innerHTML = (MODELS.length > 1 ? '<option value="-1">בחרו דגם</option>' : '') + MODELS.map(function (m, i) { return '<option value="' + i + '"' + (i === S.model ? ' selected' : '') + '>' + H.esc(m) + '</option>'; }).join('');
  }
  /* גרסאות */
  if (VERS) {
    document.getElementById('optVersion').hidden = false;
    document.getElementById('versions').innerHTML = VERS.map(function (v, i) {
      return '<label><input type="radio" name="ver" value="' + i + '"' + (i === S.ver ? ' checked' : '') + '><span class="t"><b>' + H.esc(v.n) + '</b>' + (v.d ? '<small>' + H.esc(v.d) + '</small>' : '') + '</span><span class="p' + (v.p === 0 ? ' free' : v.p == null ? ' tbd' : '') + '">' + verPrice(v) + '</span></label>';
    }).join('');
    var vn = document.getElementById('verNote');
    var isDev = /^(kosher|supported|hadran|phones|iphone|samsung|refurbished)$/.test(p.c);
    var isColor = VERS_COLOR;
    var isLen = VERS.every(function (v) { return /מטר|ס״מ|ס"מ/.test(v.n); });
    if (!isDev) {
      var h2 = document.querySelector('#optVersion h2'), isVol = VERS.every(function (v) { return /^\d+\s?[GT]B$/.test(v.n); }), lbl = isColor ? 'צבע' : isLen ? 'אורך' : isVol ? 'נפח' : 'אפשרות';
      h2.textContent = 'בחירת ' + lbl; document.getElementById('versions').setAttribute('aria-label', 'בחירת ' + lbl);
      vn.hidden = true;
    } else {
    vn.hidden = false;
    vn.textContent = (p.c === 'supported' ? 'כל הגרסאות עובדות עם סים כשר וגם עם סים רגיל. ' : '') + 'לא בטוחים איזו גרסה מתאימה לכם? נשמח לייעץ בוואטסאפ או בחנות.';
    }
  }
  /* סינון */
  if (FILTERS) {
    document.getElementById('optFilter').hidden = false;
    var LOGO = { kp: 'logo-kosherplay.svg', kpfull: 'logo-kosherplay.svg', own: 'filter-seal-s.webp', hadran: 'logo-hadran-s.webp' };
    document.getElementById('filters').innerHTML = FILTERS.map(function (f, i) {
      var price = f[3] === -1 ? '<span class="p">' + (f[4] || 'לבירור מחיר') + '</span>' : f[4] === 'free' ? '<span class="p free">חינם</span>' : '<span class="p"></span>';
      return '<label><input type="radio" name="filter" value="' + f[0] + '"' + (f[0] === S.filter ? ' checked' : '') + '>' + (LOGO[f[0]] ? '<img class="f-logo" src="img/' + LOGO[f[0]] + '" alt="" width="44" height="44">' : '') + '<span class="t"><b>' + f[1] + '</b>' + (f[2] ? '<small>' + f[2] + '</small>' : '') + '</span>' + price + '</label>';
    }).join('');
  }
  /* תוספות */
  if (ADDONS.length) {
    document.getElementById('optAddons').hidden = false;
    if (isKosher) document.getElementById('addonsTitle').textContent = 'תוספות ושירותים';
    document.getElementById('addons').innerHTML = ADDONS.map(function (a) {
      return '<label><input type="checkbox" value="' + a[0] + '"><span class="t"><b>' + a[1] + '</b>' + (a[2] ? '<small>' + a[2] + '</small>' : '') + '</span><span class="p' + (a[3] ? '' : ' free') + '">' + (a[3] ? '+' + H.nis(a[3], true) : 'חינם') + '</span></label>';
    }).join('');
  }

  /* הצעה לחבילת סים (במקום העברת אנשי קשר וניוד) */
  if (isKosher) {
    document.getElementById('simOffer').hidden = false;
    document.getElementById('simWa').addEventListener('click', function () {
      H.wa('שלום, אני מתעניין/ת במכשיר ' + p.n + ' ואשמח לקבל הצעה לחבילת סים מתאימה.');
    });
  }

  /* מלאי */
  var stockEl = document.getElementById('pStock');
  if (p.out) {
    stockEl.classList.add('out'); document.getElementById('pStockTxt').textContent = 'המלאי אזל כרגע. אפשר לשאול אותנו מתי יגיע.';
    ['addBtn', 'sAdd'].forEach(function (id) { var b = document.getElementById(id); b.disabled = true; b.textContent = 'אזל מהמלאי'; });
  } else document.getElementById('pStockTxt').textContent = MODELS ? 'הזמינות משתנה לפי הדגם. נאשר לכם לפני התשלום.' : 'אפשר להזמין. את הזמינות במלאי נאשר לכם לפני התשלום.';

  /* ---------- עדכון מחיר ---------- */
  function update() {
    var u = unitPrice(), tot = u * S.qty;
    document.getElementById('pNow').innerHTML = (p.from && !p.stD && !H.PRICE_TBD && S.st === 0 && !Object.keys(S.addons).length ? '<small style="font-size:16px;color:var(--muted)">החל מ־</small>' : '') + H.nis(tot);
    var old = document.getElementById('pOld'), save = document.getElementById('pSave');
    if (p.o && !H.PRICE_TBD) { var oldTot = (p.o + (unitPrice() - p.p)) * S.qty; old.hidden = save.hidden = false; old.innerHTML = H.nis(oldTot); save.innerHTML = 'חוסכים ' + H.nis(oldTot - tot); }
    var notes = [];
    if (S.qty > 1) notes.push(S.qty + ' יחידות × ' + H.nis(u));
    if (H.optsPay(optsText())) notes.push(H.optsPay(optsText()));
    if (H.PRICE_TBD) notes.push('את המחיר הסופי נאשר איתכם לפני התשלום');
    else if (tot >= H.INST_MIN) notes.push('אפשר לשלם בתשלומים');
    document.getElementById('pNote').innerHTML = notes.join(' · ');
    document.getElementById('pNote').hidden = !notes.length;
    document.getElementById('sPrice').innerHTML = H.nis(tot) + '<small>' + H.esc(optsText().slice(0, 2).join(' · ') || p.n) + '</small>';
    document.getElementById('colorName').textContent = colors ? colors[S.color][0] + (colDelta(S.color) ? ' (תוספת ₪' + colDelta(S.color) + ')' : '') : '';
    document.getElementById('qVal').textContent = S.qty;
    drawGallery();
  }

  /* ---------- אירועים ---------- */
  document.getElementById('swatches').addEventListener('click', function (e) { var b = e.target.closest('[data-color]'); if (!b) return; S.color = +b.dataset.color; S.img = 0; [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b); }); update(); });
  document.getElementById('sizes').addEventListener('click', function (e) { var b = e.target.closest('[data-st]'); if (!b) return; S.st = +b.dataset.st; [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b); }); update(); });
  document.getElementById('model').addEventListener('change', function () { S.model = +this.value; this.classList.remove('need'); this.removeAttribute('aria-invalid'); update(); });
  document.getElementById('versions').addEventListener('change', function (e) {
    S.ver = +e.target.value;
    /* גרסאות שהן צבעים: התמונה הראשונה היא של הצבע הראשון, השנייה של השני וכן הלאה */
    if (VERS_COLOR && d.gallery && d.gallery.length >= VERS.length) { S.img = S.ver; drawGallery(); }
    update();
  });
  document.getElementById('filters').addEventListener('change', function (e) { S.filter = e.target.value; update(); });
  document.getElementById('addons').addEventListener('change', function (e) { if (e.target.checked) S.addons[e.target.value] = 1; else delete S.addons[e.target.value]; update(); });
  document.getElementById('gThumbs').addEventListener('click', function (e) {
    var t = e.target.closest('[data-color-thumb]');
    if (t) { S.color = +t.dataset.colorThumb; [].forEach.call(document.getElementById('swatches').children, function (x, i) { x.setAttribute('aria-pressed', i === S.color); }); update(); return; }
    var b = e.target.closest('[data-img]'); if (!b) return; S.img = +b.dataset.img; update();
  });
  document.getElementById('qPlus').addEventListener('click', function () { if (S.qty < 10) S.qty++; update(); });
  document.getElementById('qMinus').addEventListener('click', function () { if (S.qty > 1) S.qty--; update(); });

  var added = document.getElementById('added');
  function closeAdded() { H.closeDlg(added); }
  function needModel() {
    if (!MODELS || S.model >= 0) return false;
    var ms = document.getElementById('model');
    ms.classList.add('need'); ms.setAttribute('aria-invalid', 'true');
    ms.scrollIntoView({ block: 'center' }); ms.focus({ preventScroll: true }); H.toast('בחרו קודם לאיזה דגם');
    return true;
  }
  function add() {
    if (p.out || needModel()) return;
    var item = { id: p.id, n: p.n, p: unitPrice(), base: p.p, qty: S.qty, opts: optsText(), t: p.t, col: col() };
    H.addToCart(item);
    /* תמונה אמיתית של המוצר בצבע שנבחר, אם יש */
    var mi = document.querySelector('#gMain img.real, .g-main img.real');
    document.getElementById('aTh').innerHTML = mi ? '<img src="' + mi.getAttribute('src') + '" alt="" style="width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply">' : H.ph(p.t, p.n, col());
    document.getElementById('aName').textContent = p.n + (S.qty > 1 ? ' × ' + S.qty : '');
    document.getElementById('aOpts').textContent = item.opts.join(' · ');
    var fs = document.getElementById('freeShip');
    fs.textContent = 'איסוף עצמי מהחנות תמיד חינם.';
    H.openDlg(added, document.getElementById('toCart'));
  }
  document.getElementById('addBtn').addEventListener('click', add);
  document.getElementById('sAdd').addEventListener('click', add);
  added.querySelectorAll('[data-close-added]').forEach(function (b) { b.addEventListener('click', closeAdded); });
  document.getElementById('toCart').addEventListener('click', function () { closeAdded(); H.openCart(); });
  document.getElementById('quickBtn').hidden = p.out;
  document.getElementById('quickBtn').addEventListener('click', function () {
    if (needModel()) return;
    H.openQuick({ id: p.id, opts: optsText(), qty: S.qty, price: unitPrice() * S.qty, page: 1 });
  });
  document.getElementById('waBtn').addEventListener('click', function () {
    H.wa('שלום, אשמח לשמוע על ' + p.n + (optsText().length ? ' (' + optsText().join(', ') + ')' : ''));
  });

  /* פס קנייה צמוד בטלפון – מופיע כשכפתור הקנייה הראשי יוצא מהמסך */
  var sb = document.getElementById('stickyBuy');
  var buyRow = document.getElementById('buyRow'), sbOn = null, ticking = false;
  function checkSticky() {
    ticking = false;
    var show = buyRow.getBoundingClientRect().bottom < 0;
    if (show === sbOn) return;
    sbOn = show; sb.classList.toggle('show', show); sb.setAttribute('aria-hidden', String(!show)); sb.inert = !show; document.body.classList.toggle('has-sticky', show);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(checkSticky); } }, { passive: true });
  window.addEventListener('resize', checkSticky);

  /* מוצרים קשורים */
  var rel = H.PRODUCTS.filter(function (x) { return x.c === p.c && x.id !== p.id; }).sort(function (a, b) { return (a.out - b.out) || ((b.s === p.s) - (a.s === p.s)) || (H.hasPhoto(b) - H.hasPhoto(a)) || (a.rank - b.rank); }).slice(0, 4);
  document.getElementById('related').innerHTML = rel.map(H.card).join('');
  /* רק אביזרים שמתאימים לדגם הזה (הכללים ב-site.js) */
  var acc = H.isDevice(p) ? H.fits(p) : [];
  if (acc.length) document.getElementById('accGrid').innerHTML = acc.map(function (a) { return H.card(a.x, a); }).join(''); else document.getElementById('accSec').hidden = true;
  var fitBox = document.getElementById('aFit');
  if (acc.length) {
    document.getElementById('aFitList').innerHTML = acc.slice(0, 2).map(function (a) {
      return '<li><a href="' + H.prodUrl(a.x, a.model ? 'model=' + encodeURIComponent(a.model) : '') + '"><span class="th">' + H.pic1(a.x) + '</span><span><b>' + H.esc(a.x.n) + '</b><small>' + (a.model ? 'מתאים ל־' + H.esc(a.model) + ' · ' : '') + H.nis(a.x.p, a.x.priced) + '</small></span></a></li>';
    }).join('');
    fitBox.hidden = false;
  }

  update();
  document.getElementById('main').classList.remove('js-fill');
})();
