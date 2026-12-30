/* =========================================================
   המכשיר – קוד משותף לכל העמודים
   כותרת, תפריט, תחתית, סל, חיפוש, קטלוג המוצרים
   ========================================================= */
(function (W) {
  'use strict';

  /* ---------- קטגוריות ---------- */
  var CATS = {
    iphone:      { name: 'אייפון', icon: 'i-phone', img: 'img/cat-iphone18.webp', desc: 'iPhone 18 Pro ו־18 Pro Max, בבחירת נפח וצבע, עם אפשרות להוסיף סינון כבר בהזמנה.', subs: ['אייפון 18', 'אייפון 17', 'אייפון 16', 'אייפון 15 ומטה'] },
    samsung:     { name: 'סמסונג', icon: 'i-phone', desc: 'סמארטפונים של סמסונג לכל תקציב: סדרת S, סדרת A והמתקפלים.', subs: ['Galaxy S', 'Galaxy A', 'Galaxy Z מתקפלים'] },
    kosher:      { name: 'מכשירים כשרים', icon: 'i-kosher', img: 'img/cat-kosher.webp', desc: 'מכשירים כשרים של ועדת הרבנים, דור 4: QLYX, Escolls, ZTE, First Phone, Cyclone, TerraX ו-Hemilton. אחריות 12 חודש.', subs: ['QLYX', 'Escolls', 'ZTE', 'First Phone', 'Cyclone', 'TerraX', 'Hemilton'] },
    supported:   { name: 'מכשירים תומכי כשר', short: 'תומכי כשר', icon: 'i-shield', img: 'img/cat-supported.webp', desc: 'מכשירים שעובדים עם סים כשר וגם עם סים רגיל: נוקיה, שיאומי קין וקובוט.', subs: ['נוקיה', 'שיאומי', 'קובוט'] },
    hadran:      { name: 'מכשירי הדרן', icon: 'i-shield', img: 'img/cat-hadran.webp', desc: 'סמסונג, אפשר עם סינון הדרן מותקן. המחיר הוא של המכשיר. הדרן בתוספת: מ־15.90 ₪ לחודש (וויז בלבד, בחבילה ל־18 חודשים), וצריבה 200 ₪.', subs: [] },
    headphones:  { name: 'אוזניות', icon: 'i-head', img: 'img/cat-headphones.webp', desc: 'אוזניות אלחוטיות, חוטיות ואוזניות קשת לכל מכשיר.', subs: ['אלחוטיות', 'חוטיות', 'אוזניות קשת'] },
    computers:   { name: 'מחשבים וטאבלטים', icon: 'i-laptop', desc: 'לפטופים, טאבלטים וציוד היקפי לעבודה, ללימודים ולבית.', subs: ['לפטופים', 'טאבלטים', 'ציוד היקפי'] },
    phones:      { name: 'סמארטפונים ומכשירים', short: 'סמארטפונים', icon: 'i-phone', img: 'img/cat-samsung.webp', desc: 'סמארטפונים של סמסונג, עם אפשרות להוסיף סינון.', subs: ['סמארטפונים', 'מכשירים למבוגרים'] },
    watches:     { name: 'שעונים חכמים', icon: 'i-watch', img: 'img/cat-watches.webp', desc: 'שעונים חכמים וצמידי כושר שמתחברים לטלפון.', subs: ['שעונים חכמים', 'צמידי כושר'] },
    speakers:    { name: 'רמקולים', icon: 'i-speaker', img: 'img/cat-speakers.webp', desc: 'רמקולי בלוטוס של JBL, Edifier ועוד, בידוריות קריוקי ורמקולים למחשב.', subs: ['רמקולי בלוטוס', 'בידוריות וקריוקי', 'רמקולים למחשב'] },
    players:     { name: 'נגנים, רדיו ומשחקים', short: 'נגנים ומשחקים', icon: 'i-music', img: 'img/cat-players.webp', desc: 'נגני מוזיקה, כולל נגנים כשרים, רדיו טרנזיסטור ומשחקי כיס.', subs: ['נגני מוזיקה', 'רדיו', 'משחקי כיס'] },
    cameras:     { name: 'מצלמות', icon: 'i-camera', img: 'img/cat-cameras.webp', desc: 'מצלמות דיגיטליות, מצלמות לילדים, מצלמות אבטחה ומצלמת רשת.', subs: ['מצלמות דיגיטליות', 'מצלמות לילדים', 'מצלמות אבטחה', 'מצלמות רשת'] },
    chargers:    { name: 'מטענים וסוללות ניידות', short: 'מטענים', icon: 'i-plug', img: 'img/cat-chargers.webp', desc: 'מטעני קיר מקוריים ומהירים, סוללות ניידות וטעינה אלחוטית.', subs: ['מטעני קיר', 'סוללות ניידות', 'טעינה אלחוטית ולשעונים'] },
    cables:      { name: 'כבלים ומתאמים', short: 'כבלים', icon: 'i-cable', img: 'img/cat-cables.webp', desc: 'כבלי טעינה לכל מכשיר, כבלים למסך, לרשת ולחשמל, ומתאמים.', subs: ['USB-C', 'לאייפון ו־3 ב־1', 'מיקרו ומיני USB', 'כבלי מסך ורשת', 'כבלי חשמל', 'כבלי AUX ושמע', 'מתאמים'] },
    protection:  { name: 'כיסויים ומגני מסך', short: 'כיסויים ומגנים', icon: 'i-case', img: 'img/cat-protection.webp', desc: 'כיסויים, מגני זכוכית ונרתיקים, עם התאמה מדויקת לדגם שלכם.', subs: ['כיסויים', 'מגני זכוכית', 'נרתיקים', 'לטאבלט'] },
    car:         { name: 'אביזרים לרכב', short: 'לרכב', icon: 'i-car', img: 'img/cat-car.webp', desc: 'מעמדים לטלפון, מטענים לרכב וציוד לדרך.', subs: ['מעמדים לרכב', 'מטענים לרכב', 'שמע ובלוטוס לרכב', 'ציוד לרכב'] },
    holders:     { name: 'מעמדים ומחזיקים', short: 'מעמדים', icon: 'i-stand', img: 'img/cat-holders.webp', desc: 'מעמדים שולחניים, טבעות ומחזיקים לטלפון, חצובות ומקלות סלפי.', subs: ['מעמדים ומחזיקים', 'חצובות וסלפי'] },
    pcgear:      { name: 'ציוד למחשב ולרשת', short: 'מחשב ורשת', icon: 'i-mouse', img: 'img/cat-pcgear.webp', desc: 'עכברים, מקלדות, מפצלים, ראוטרים וציוד למחשב הנייד.', subs: ['עכברים ומקלדות', 'מפצלים ומתאמים', 'אינטרנט וראוטרים', 'למחשב הנייד'] },
    home:        { name: 'חשמל וגאדג׳טים לבית', short: 'חשמל ובית', icon: 'i-home', img: 'img/cat-home.webp', desc: 'סוללות, מפצלים, שלטים וגאדג׳טים שימושיים לבית.', subs: ['סוללות', 'חשמל לבית', 'גאדג׳טים'] },
    accessories: { name: 'כל האביזרים', icon: 'i-plug', img: 'img/cat-accessories.webp', desc: 'כל האביזרים במקום אחד. בוחרים מחלקה, או מחפשים בכולן יחד.', subs: [] },
    storage:     { name: 'אחסון נתונים', icon: 'i-usb', img: 'img/cat-storage.webp', desc: 'כרטיסי זיכרון, דיסק און קי, קוראי כרטיסים ומתאמים לכל מכשיר.', subs: ['כרטיסי זיכרון', 'דיסק און קי', 'קוראי כרטיסים ומתאמים'] },
    refurbished: { name: 'משומשים ומחודשים', icon: 'i-recycle', desc: 'מכשירים שנבדקו בחנות, עם אחריות. איכות במחיר נמוך יותר.', subs: ['אייפון מחודש', 'סמסונג מחודש'] },
    sim:         { name: 'סים וקווים', icon: 'i-sim', desc: 'כרטיסי סים לכל המכשירים, וניוד קווים בקלות ובלי כאב ראש.', subs: ['כרטיסי סים', 'ניוד קווים'] },
    deals:       { name: 'מבצעים', icon: 'i-bolt', img: 'img/cat-deals.webp', desc: 'כל המוצרים במחיר מבצע, לזמן מוגבל.', subs: [] }
  };
  /* הקבוצות של התפריט ושל דף הבית. הסדר כאן הוא הסדר בכל האתר */
  var GROUPS = [
    ['טלפונים ושעונים', ['kosher', 'supported', 'hadran', 'iphone', 'phones', 'watches']],
    ['שמע, נגנים ומצלמות', ['headphones', 'speakers', 'players', 'cameras']],
    ['אביזרים לטלפון ולרכב', ['chargers', 'cables', 'protection', 'holders', 'car', 'storage']],
    ['מחשב ובית', ['pcgear', 'home']]
  ];
  var CAT_ORDER = [].concat.apply([], GROUPS.map(function (g) { return g[1]; }));
  /* עד דצמבר 2026 כל אלה היו תת-קטגוריות של "אביזרים". קישור ישן, או מוצר שנשמר עם הקטגוריה הישנה, עוברים למחלקה החדשה */
  var OLD_SUBS = { 'רמקולים': 'speakers', 'נגנים, מצלמות ומשחקים': 'players', 'טעינה': 'chargers', 'כבלים': 'cables', 'הגנה': 'protection', 'לרכב': 'car', 'מעמדים וצילום': 'holders', 'מחשב ורשת': 'pcgear', 'בית, חשמל ופנאי': 'home' };
  /* המחלקות שדף "כל האביזרים" מרכז */
  var ACC = { cameras: 1 };
  for (var ok in OLD_SUBS) ACC[OLD_SUBS[ok]] = 1;
  /* קטגוריות שהוסתרו בינתיים (אפשר להחזיר אחר כך): מחשבים וטאבלטים, משומשים ומחודשים, סים וקווים */
  var HIDDEN = { computers: 1, refurbished: 1, sim: 1, samsung: 1 };

  /* ---------- קטלוג המוצרים ----------
     P(קטגוריה, תת-קטגוריה, מותג, שם, סוג תמונה, מחיר, אפשרויות)
     אפשרויות: o=מחיר לפני מבצע, from=יש כמה גרסאות, st=נפחים, out=אזל, tag=תווית, filt=סוג סינון */
  var PRODUCTS = [];
  function P(c, s, b, n, t, p, x) { x = x || {}; PRODUCTS.push({ id: PRODUCTS.length + 1, c: c, s: s, b: b, n: n, t: t, p: p, o: x.o || 0, from: !!x.from, st: x.st || [], out: !!x.out, tag: x.tag || null, filt: x.filt || null, rank: x.rank || 50, models: x.models || null, d: x.d || null, priced: !!x.priced, stD: x.stD || null, stLabel: x.stLabel || null }); }

  P('iphone', 'אייפון 17', 'Apple', 'iPhone 17 Pro Max', 'phone', 5490, { from: 1, st: ['256GB', '512GB', '1TB'], rank: 10 });
  P('iphone', 'אייפון 17', 'Apple', 'iPhone 17 Pro', 'phone', 4690, { from: 1, st: ['256GB', '512GB', '1TB'], rank: 5 });
  P('iphone', 'אייפון 17', 'Apple', 'iPhone 17', 'phone', 3690, { from: 1, st: ['256GB', '512GB'], rank: 8 });
  P('iphone', 'אייפון 17', 'Apple', 'iPhone Air', 'phone', 4290, { from: 1, st: ['256GB', '512GB'], rank: 30 });
  P('iphone', 'אייפון 16', 'Apple', 'iPhone 16 Pro', 'phone', 3990, { o: 4490, from: 1, st: ['128GB', '256GB', '512GB'], rank: 12 });
  P('iphone', 'אייפון 16', 'Apple', 'iPhone 16', 'phone', 2990, { from: 1, st: ['128GB', '256GB', '512GB'], rank: 9 });
  P('iphone', 'אייפון 16', 'Apple', 'iPhone 16 Plus', 'phone', 3290, { from: 1, st: ['128GB', '256GB'], rank: 40 });
  P('iphone', 'אייפון 16', 'Apple', 'iPhone 16e', 'phone', 2490, { from: 1, st: ['128GB', '256GB'], rank: 20 });
  P('iphone', 'אייפון 15 ומטה', 'Apple', 'iPhone 15', 'phone', 2590, { from: 1, st: ['128GB', '256GB'], rank: 25 });
  P('iphone', 'אייפון 15 ומטה', 'Apple', 'iPhone 14', 'phone', 2190, { out: 1, st: ['128GB'], rank: 60 });

  P('samsung', 'Galaxy S', 'Samsung', 'Galaxy S25 Ultra', 'phone', 4290, { from: 1, st: ['256GB', '512GB', '1TB'], rank: 6 });
  P('samsung', 'Galaxy S', 'Samsung', 'Galaxy S25', 'phone', 2990, { o: 3390, from: 1, st: ['128GB', '256GB'], rank: 11 });
  P('samsung', 'Galaxy S', 'Samsung', 'Galaxy S25 FE', 'phone', 2190, { from: 1, st: ['128GB', '256GB'], rank: 30 });
  P('samsung', 'Galaxy A', 'Samsung', 'Galaxy A56', 'phone', 1390, { from: 1, st: ['128GB', '256GB'], rank: 7 });
  P('samsung', 'Galaxy A', 'Samsung', 'Galaxy A36', 'phone', 1090, { st: ['128GB'], rank: 15 });
  P('samsung', 'Galaxy A', 'Samsung', 'Galaxy A26', 'phone', 899, { st: ['128GB'], rank: 18 });
  P('samsung', 'Galaxy A', 'Samsung', 'Galaxy A16', 'phone', 699, { o: 849, st: ['128GB'], rank: 14 });
  P('samsung', 'Galaxy Z מתקפלים', 'Samsung', 'Galaxy Z Flip 7', 'phone', 3990, { from: 1, st: ['256GB', '512GB'], rank: 35 });
  P('samsung', 'Galaxy Z מתקפלים', 'Samsung', 'Galaxy Z Fold 7', 'phone', 6990, { out: 1, st: ['256GB', '512GB'], rank: 50 });


  P('hadran', 'סמסונג', 'Samsung', 'Galaxy A36 עם הדרן', 'phone', 1190, { tag: ['filtered', 'מסונן'], filt: 'הדרן', rank: 12 });

  P('computers', 'לפטופים', 'Lenovo', 'Lenovo IdeaPad Slim 3', 'laptop', 2490, { rank: 10 });
  P('computers', 'לפטופים', 'HP', 'לפטופ HP 15', 'laptop', 2190, { o: 2490, rank: 12 });
  P('computers', 'לפטופים', 'Apple', 'MacBook Air 13', 'laptop', 4290, { from: 1, st: ['256GB', '512GB'], rank: 8 });
  P('computers', 'לפטופים', 'ASUS', 'ASUS Vivobook 15', 'laptop', 2290, { rank: 20 });
  P('computers', 'טאבלטים', 'Samsung', 'Galaxy Tab A9 Plus', 'tablet', 899, { from: 1, st: ['64GB', '128GB'], rank: 9 });
  P('computers', 'טאבלטים', 'Apple', 'iPad 11', 'tablet', 1690, { from: 1, st: ['128GB', '256GB'], rank: 7 });
  P('computers', 'טאבלטים', 'Lenovo', 'Lenovo Tab M11', 'tablet', 799, { rank: 25 });
  P('computers', 'ציוד היקפי', 'Logitech', 'עכבר אלחוטי', 'mouse', 79, { rank: 30 });
  P('computers', 'ציוד היקפי', 'Logitech', 'מקלדת אלחוטית בעברית', 'keyboard', 99, { rank: 35 });

  P('watches', 'שעונים חכמים', 'Samsung', 'Galaxy Watch 8', 'watch', 1190, { rank: 8 });
  P('watches', 'שעונים חכמים', 'Samsung', 'Galaxy Watch 7', 'watch', 899, { out: 1, rank: 20 });
  P('watches', 'שעונים חכמים', 'Apple', 'Apple Watch SE', 'watch', 1090, { from: 1, rank: 10 });
  P('watches', 'צמידי כושר', 'Xiaomi', 'Xiaomi Smart Band 9', 'watch', 179, { o: 229, rank: 12 });

  P('chargers', 'מטעני קיר', 'Anker', 'מטען קיר מהיר 25W', 'acc', 59, { o: 89, rank: 5 });
  P('chargers', 'מטעני קיר', 'Anker', 'ראש מטען 20W', 'acc', 49, { rank: 10 });
  P('cables', 'USB-C', 'Anker', 'כבל USB-C ל-USB-C', 'cable', 30, { from: 1, st: ['1 מטר', '2 מטר'], stD: [0, 10], stLabel: 'אורך הכבל', priced: 1, rank: 2 });
  P('cables', 'לאייפון ו־3 ב־1', 'Anker', 'כבל USB-C לאייפון (לייטנינג)', 'cable', 30, { from: 1, st: ['1 מטר', '2 מטר'], stD: [0, 10], stLabel: 'אורך הכבל', priced: 1, rank: 3 });
  P('chargers', 'סוללות ניידות', 'Anker', 'סוללה ניידת 10,000mAh', 'power', 99, { rank: 9 });
  P('chargers', 'סוללות ניידות', 'Anker', 'סוללה ניידת 20,000mAh', 'power', 149, { rank: 20 });
  P('protection', 'מגני זכוכית', 'כללי', 'מגן זכוכית מלא לאייפון', 'glass', 29, { o: 49, rank: 4 });
  P('protection', 'מגני זכוכית', 'כללי', 'מגן זכוכית לסמסונג', 'glass', 39, { rank: 11 });
  P('protection', 'כיסויים', 'כללי', 'כיסוי סיליקון לאייפון', 'case', 39, { rank: 7, models: ['11', '11 Pro', '11 Pro Max', '12 mini', '12', '12 Pro', '12 Pro Max', '13 mini', '13', '13 Pro', '13 Pro Max', '14', '14 Plus', '14 Pro', '14 Pro Max', '15', '15 Plus', '15 Pro', '15 Pro Max', '16e', '16', '16 Plus', '16 Pro', '16 Pro Max', '17', 'Air', '17 Pro', '17 Pro Max', '18 Pro', '18 Pro Max'].map(function (m) { return 'iPhone ' + m; }) });
  P('protection', 'כיסויים', 'כללי', 'כיסוי שקוף מחוזק', 'case', 49, { rank: 15 });
  P('speakers', 'רמקולי בלוטוס', 'JBL', 'רמקול בלוטות׳ נייד', 'speaker', 159, { rank: 13 });
  P('storage', 'כרטיסי זיכרון', 'SanDisk', 'כרטיס זיכרון 128GB', 'card', 59, { rank: 10 });
  P('storage', 'כרטיסי זיכרון', 'SanDisk', 'כרטיס זיכרון 64GB', 'card', 39, { rank: 18 });
  P('storage', 'דיסק און קי', 'SanDisk', 'דיסק און קי 64GB', 'usb', 35, { rank: 16 });
  P('car', 'מעמדים לרכב', 'כללי', 'מעמד מגנטי לרכב', 'car', 59, { rank: 14 });
  P('car', 'מטענים לרכב', 'Anker', 'מטען לרכב כפול', 'acc', 49, { rank: 22 });

  P('refurbished', 'אייפון מחודש', 'Apple', 'iPhone 15 מחודש', 'phone', 2190, { from: 1, st: ['128GB', '256GB'], tag: ['refurb', 'מחודש'], rank: 5 });
  P('refurbished', 'אייפון מחודש', 'Apple', 'iPhone 14 מחודש', 'phone', 1790, { out: 1, tag: ['refurb', 'מחודש'], rank: 10 });
  P('refurbished', 'אייפון מחודש', 'Apple', 'iPhone 13 מחודש', 'phone', 1490, { tag: ['refurb', 'מחודש'], rank: 8 });
  P('refurbished', 'סמסונג מחודש', 'Samsung', 'Galaxy S23 מחודש', 'phone', 1590, { tag: ['refurb', 'מחודש'], rank: 9 });

  P('sim', 'כרטיסי סים', 'סים', 'כרטיס סים לסמארטפון', 'sim', 25, { rank: 5 });
  P('sim', 'כרטיסי סים', 'סים', 'כרטיס סים כשר', 'sim', 25, { tag: ['kosher', 'כשר'], rank: 6 });
  P('sim', 'ניוד קווים', 'שירות', 'ניוד קו – ייעוץ והעברה בחנות', 'sim', 0, { rank: 4 });

  /* מוצרים שנוספו (בסוף הרשימה כדי לא לשנות מספרי מוצרים קיימים) */
  P('hadran', 'סמסונג', 'Samsung', 'Galaxy A16 עם הדרן', 'phone', 799, { tag: ['filtered', 'הדרן'], filt: 'הדרן', rank: 4 });
  P('hadran', 'סמסונג', 'Samsung', 'Galaxy A26 עם הדרן', 'phone', 999, { tag: ['filtered', 'הדרן'], filt: 'הדרן', rank: 6 });
  P('hadran', 'שיאומי', 'Xiaomi', 'Redmi Note 14 עם הדרן', 'phone', 899, { tag: ['filtered', 'הדרן'], filt: 'הדרן', rank: 9 });

  /* אחסון נתונים */
  P('storage', 'כרטיסי זיכרון', 'SanDisk', 'כרטיס זיכרון 256GB', 'card', 99, { rank: 6 });
  P('storage', 'כרטיסי זיכרון', 'SanDisk', 'כרטיס זיכרון 32GB', 'card', 29, { rank: 20 });
  P('storage', 'דיסק און קי', 'SanDisk', 'דיסק און קי 128GB', 'usb', 59, { rank: 8 });
  P('storage', 'דיסק און קי', 'SanDisk', 'דיסק און קי 32GB', 'usb', 25, { rank: 22 });
  P('storage', 'קוראי כרטיסים ומתאמים', 'כללי', 'קורא כרטיסים USB-C ו-USB', 'usb', 49, { rank: 10 });
  P('pcgear', 'מפצלים ומתאמים', 'כללי', 'מתאם USB-C ל-HDMI ו-USB', 'cable', 89, { rank: 12 });

  /* כבלי טעינה – מחיר אמיתי: מטר 30 ₪, 2 מטר 40 ₪ */
  P('cables', 'USB-C', 'כללי', 'כבל USB רגיל ל-USB-C', 'cable', 30, { from: 1, st: ['1 מטר', '2 מטר'], stD: [0, 10], stLabel: 'אורך הכבל', priced: 1, rank: 4 });
  P('cables', 'לאייפון ו־3 ב־1', 'כללי', 'כבל USB רגיל לאייפון (לייטנינג)', 'cable', 30, { from: 1, st: ['1 מטר', '2 מטר'], stD: [0, 10], stLabel: 'אורך הכבל', priced: 1, rank: 5 });
  P('cables', 'מיקרו ומיני USB', 'כללי', 'כבל USB רגיל למיקרו USB', 'cable', 30, { from: 1, st: ['1 מטר', '2 מטר'], stD: [0, 10], stLabel: 'אורך הכבל', priced: 1, rank: 6 });
  P('cables', 'לאייפון ו־3 ב־1', 'כללי', 'כבל 3 ב-1 (USB-C, לייטנינג ומיקרו)', 'cable', 30, { from: 1, st: ['1 מטר', '2 מטר'], stD: [0, 10], stLabel: 'אורך הכבל', priced: 1, rank: 7 });

  /* ---------- מכשירים כשרים – ועדת הרבנים, דור 4 ----------
     K(תת-קטגוריה, מותג, שם, מחיר, צבעים, תכונות, מתנה, אחריות, אפשרויות) */
  var COL = { 'שחור': '#1b1f27', 'לבן': '#e9ecf1', 'אפור': '#8a919c', 'אפור כהה': '#4a4f58', 'אפרסק': '#f4b38f', 'ירוק בהיר': '#a8d8a0', 'לבנדר': '#b9a7e0', 'ורוד': '#f2a7c3', 'טורקיז': '#3cc8c8', 'סגול': '#7b4fbf', 'לבן פנינה': '#f3efe6', 'שמפניה': '#d9c49a' };
  function K(s, b, n, p, colors, feats, gift, warranty, x) {
    x = x || {};
    x.tag = ['kosher', 'כשר'];
    x.d = { features: feats, pitch: feats.slice(0, 3), colors: colors.length ? colors.map(function (c) { return [c, COL[c] || '#1b1f27']; }) : null, gift: '', warranty: warranty, src: 'המפרט לפי מידע שפורסם על הדגם. מומלץ לוודא מול החנות.', photos: x.photos || null, extra: x.extra || null };
    P('kosher', s, b, n, 'kosher', p, x);
  }
  var W12 = 'אחריות 12 חודש';
  K('QLYX', 'QLYX', 'QLYX Q8', 399, ['אפרסק', 'ירוק בהיר', 'לבנדר', 'אפור'], ['מסך 2.4 אינץ׳', 'עמיד במים ואבק IP54, זכוכית מחוסמת', '3000 אנשי קשר, חיפוש חכם', 'סינון רעשים אקטיבי, סינון שיחות מתקדם', 'לוח שנה עברי-לועזי, תזכורות זמני הלכה', 'טעינה Type-C, גרסה V4.5 כולל חיפוש בנגן', 'הכי הרבה תדרים בדור 4'], 'מגן מסך + סיליקון', W12, { rank: 2, photos: { 'אפור': ['img/devices/qlyx-q8-gray.webp', 'img/devices/qlyx-q8-gray-2.webp'], 'אפרסק': ['img/devices/qlyx-q8-peach.webp'], 'ירוק בהיר': ['img/devices/qlyx-q8-green.webp', 'img/devices/qlyx-q8-green-2.webp'], 'לבנדר': ['img/devices/qlyx-q8-lavender.webp'] } });
  K('QLYX', 'QLYX', 'QLYX Q3', 299, ['שחור', 'לבן'], ['קליטה ושמיעה חזקות במיוחד', 'משיבון קולי מובנה, רמקול משודרג', 'מקשים פנורמיים, מקש כיבוי מובלט', 'טעינה Type-C'], '', W12, { rank: 10, photos: { 'שחור': ['img/devices/qlyx-q3-black.webp'], 'לבן': ['img/devices/qlyx-q3-white.webp'] } });
  K('Escolls', 'Escolls', 'Escolls 5X5', 369, ['שחור', 'ורוד'], ['מכשיר הדגל של אסקולס', 'מסך 2.4 אינץ׳, עמיד במים IP54', '3000 אנשי קשר, הקלטת שיחות + גיבוי', 'דיבורית, סינון שיחות, בייביסיטר חכם', 'טעינה Type-C, גרסה V4.2 כולל חיפוש בנגן'], 'ערכת מגנים', W12, { rank: 1, photos: { 'שחור': ['img/devices/escolls-5x5-black.webp'], 'ורוד': ['img/devices/escolls-5x5-pink.webp'] } });
  K('Escolls', 'Escolls', 'Escolls 4X4', 319, ['לבן', 'שחור', 'טורקיז', 'סגול'], ['קליטה ושמע חזקים במיוחד', 'משיבון קולי מובנה, בלוטות׳', 'גרסה V14.5 כולל חיפוש בנגן'], 'ערכת מגנים', '', { rank: 8, photos: { 'לבן': ['img/devices/escolls-4x4-white.webp'], 'שחור': ['img/devices/escolls-4x4-black.webp'], 'טורקיז': ['img/devices/escolls-4x4-turquoise.webp'], 'סגול': ['img/devices/escolls-4x4-purple.webp'] }, extra: ['img/devices/escolls-4x4-extra-1.webp'] });

  /* ---------- מכשירים תומכי כשר – עובדים עם סים כשר וגם עם סים רגיל ----------
     T(תת-קטגוריה, מותג, שם, סוג תמונה, מחיר, צבעים, תכונות, אפשרויות) */
  var COL2 = { 'כחול טורקיז': '#2bb3c0', 'כחול': '#2f5fb8', 'כסוף': '#c7cdd6', 'צהוב': '#f3d34a', 'זהב': '#d4af37', 'כחול כהה': '#1f3b73', 'כתום': '#f08a24', 'תכלת': '#8fd3f4' };
  for (var ck in COL2) COL[ck] = COL2[ck];
  var NOTE = {
    'נוקיה': 'בלי דפדפן ובלי אינטרנט, דור 4',
    'שיאומי': 'דור 4',
    'פיג': 'בקו כשר – שיחות בלבד. בקו רגיל – גם SMS ו-Waze. בלי אינטרנט ובלי התקנת אפליקציות.',
    'יוניהרץ': '2 סימים'
  };
  function T(s, b, n, t, p, colors, feats, x) {
    x = x || {};
    x.tag = ['supported', 'תומך כשר'];
    var all = feats.concat([NOTE[s]]);
    x.d = { features: all, pitch: feats.slice(0, 3), colors: colors.length ? colors.map(function (c) { return [c, COL[c] || '#1b1f27']; }) : null, gift: x.gift || '', warranty: 'אחריות 12 חודש', src: 'המפרט לפי מידע שפורסם על הדגם. מומלץ לוודא מול החנות.', photos: x.photos || null, gallery: x.gallery || null, extra: x.extra || null };
    P('supported', s, b, n, t, p, x);
  }
  /* נוקיה */
  T('נוקיה', 'Nokia', 'Nokia 235 4G 2nd Edition (2026)', 'kosher', 349, ['כחול טורקיז', 'שחור'], ['מסך 2.8" IPS', 'מצלמה אחורית 2MP עם פלאש + מצלמת סלפי', 'סוללה 1450mAh נשלפת, טעינה Type-C', 'בלוטות׳ 5.0, נגן MP3, פנס, שקע אוזניות'], { rank: 3 });
  T('נוקיה', 'Nokia', 'Nokia 215 4G 2nd Edition (2026)', 'kosher', 319, [], ['מסך 2.8" IPS, מצלמת סלפי', 'סוללה 1450mAh נשלפת, טעינה Type-C', 'בלוטות׳ 5.0, נגן MP3, פנס, שקע אוזניות'], { rank: 6 });
  T('נוקיה', 'Nokia', 'Nokia 210 4G (2026)', 'kosher', 329, ['כחול', 'כסוף'], ['מסך 2.4" IPS', 'מצלמה אחורית 2MP עם פלאש + מצלמת סלפי', 'סוללה 1450mAh נשלפת, טעינה Type-C', 'בלוטות׳ 5.0, נגן MP3, פנס'], { rank: 7 });
  T('נוקיה', 'Nokia', 'Nokia 200 4G (2026)', 'kosher', 299, ['כחול', 'צהוב', 'שחור'], ['מסך 2.4", מצלמת סלפי', 'סוללה 1450mAh נשלפת, טעינה Type-C', 'בלוטות׳ 5.0, נגן MP3, פנס'], { rank: 8 });
  T('נוקיה', 'Nokia', 'Nokia 3210 4G (2024)', 'kosher', 319, ['זהב', 'כחול', 'שחור'], ['מסך 2.4", מצלמה 2MP', 'סוללה 1450mAh'], { rank: 4 });
  T('נוקיה', 'Nokia', 'Nokia 225 4G (2024)', 'kosher', 309, ['כחול כהה', 'ורוד'], ['מסך 2.4", מצלמה 0.3MP עם פלאש', 'סוללה 1450mAh נשלפת, טעינה Type-C', 'בלוטות׳, רדיו FM, נגן MP3'], { rank: 9 });
  T('נוקיה', 'Nokia', 'Nokia 235 4G (2024)', 'kosher', 289, ['שחור', 'סגול'], ['מסך 2.8", מצלמה 2MP', 'סוללה 1450mAh, בלוטות׳ 5.0, טעינה Type-C'], { rank: 10 });
  T('נוקיה', 'Nokia', 'Nokia 215 4G (2024)', 'kosher', 269, ['כתום', 'שחור'], ['מסך 2.8", גב דמוי קרבון', 'סוללה 1450mAh, בלוטות׳ 5.0, טעינה Type-C'], { rank: 11 });
  T('נוקיה', 'Nokia', 'Nokia 108 4G', 'kosher', 249, [], ['מסך 2.0"', 'סוללה 1450mAh, בלוטות׳ 5.0, טעינה Type-C'], { rank: 12 });
  T('נוקיה', 'Nokia', 'Nokia 110 4G', 'kosher', 229, [], ['מסך 1.8"', 'סוללה 1450mAh, בלוטות׳ 5.0, טעינה Type-C', 'כרטיס זיכרון עד 32GB'], { rank: 5 });
  T('נוקיה', 'Nokia', 'Nokia 105 4G', 'kosher', 199, [], ['מסך 1.8", בלי מצלמה', 'סוללה 1450mAh, בלוטות׳ 5.0, טעינה Type-C', 'כרטיס זיכרון עד 32GB'], { rank: 1 });
  T('נוקיה', 'Nokia', 'Nokia 225 4G (2020)', 'kosher', 349, [], ['מסך 2.4"', 'סוללה 1150mAh, מצלמה VGA', 'כרטיס זיכרון עד 32GB'], { rank: 20 });
  /* שיאומי קין */
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin 3 Ultra', 'phone', 649, ['לבן', 'שחור', 'ורוד'], ['מסך מגע 5", אנדרואיד 12', '128GB אחסון, 6GB RAM', 'מצלמה 8MP + קדמית 5MP, סוללה 2500mAh', 'לוח שנה עברי, זמני היום, סידור ותפילון'], { rank: 4 });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin F25 Pro', 'halftouch', 689, [], ['חצי טאץ׳, מסך 3.5", אנדרואיד 14', 'מעבד 8 ליבות Helio G85', '128GB אחסון, 6GB RAM', 'מצלמה 8MP + קדמית 2MP, סוללה 2700mAh', '2 סימים במקביל, הקלטת שיחות אוטומטית', 'לוח שנה עברי, זמני היום, סידור ותפילון'], { rank: 2, gallery: ['img/qin-f25-pro-1.webp', 'img/qin-f25-pro-2.webp'] });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin F22 Pro', 'halftouch', 579, ['לבן', 'שחור'], ['חצי טאץ׳, מסך 3.5", אנדרואיד 12', '64GB אחסון, 4GB RAM', 'מצלמה 8MP + קדמית 2MP, סוללה 2150mAh', 'לוח שנה עברי, זמני היום, תפילון'], { rank: 1 });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin K25', 'phone', 549, ['שחור', 'תכלת'], ['מסך 3.5", אנדרואיד 14', 'מעבד 8 ליבות Helio G85', '128GB אחסון, 4GB RAM', 'מצלמה 8MP + קדמית 2MP, סוללה 2150mAh'], { rank: 6 });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin J36', 'halftouch', 499, [], ['חצי טאץ׳, מסך 2.8", אנדרואיד 13', '32GB אחסון, 3GB RAM', 'מצלמה 13MP + קדמית 2MP, סוללה 2600mAh', '2 סימים במקביל, הקלטת שיחות אוטומטית', 'לוח שנה עברי, זמני היום, סידור ותפילון'], { rank: 5 });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin S1+', 'kosher', 479, ['שחור'], ['מקשים, אנדרואיד', '8GB אחסון + כרטיס זיכרון, סוללה 1480mAh', '2 סימים, בלוטות׳ 5.0', 'בלי הגבלת אנשי קשר', 'לוח שנה עברי, זמני היום, תפילון'], { rank: 7 });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin F21 Pro', 'halftouch', 449, ['שחור', 'לבן'], ['חצי טאץ׳, מסך 2.8", אנדרואיד 11', '32GB אחסון, 3GB RAM', 'מצלמה 5MP + קדמית 2MP, סוללה 2120mAh', 'לוח שנה עברי, זמני היום, תפילון'], { rank: 3, photos: { 'שחור': 'img/qin-f21-pro-black.webp', 'לבן': 'img/qin-f21-pro-white.webp' } });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin F22 Mini', 'halftouch', 419, [], ['חצי טאץ׳, מסך 2.8", אנדרואיד 11', '32GB אחסון, 3GB RAM', 'סוללה 1700mAh, בלי מצלמה', 'לוח שנה עברי'], { rank: 8 });
  T('שיאומי', 'Xiaomi', 'Xiaomi Qin QF9', 'kosher', 349, [], ['מקשים, מסך 2.4"', 'סוללה 1820mAh, 2 סימים', 'הקלטת שיחות, פנס, כרטיס זיכרון'], { out: 1, rank: 9 });

  /* ---------- תמונות אמיתיות – מכשירים תומכי כשר (מהתיקייה 'תמונות למכשירי תומכי כשר') ----------
     photos = תמונה לכל צבע (מחליפים בעיגולי הצבע), extra = תמונות נוספות */
  var SUPPORTED_PHOTOS = {
    'Nokia 105 4G': { photos: {}, extra: ['img/supported/nokia-105-4g-extra-1.webp', 'img/supported/nokia-105-4g-extra-2.webp', 'img/supported/nokia-105-4g-extra-3.webp', 'img/supported/nokia-105-4g-extra-4.webp'] },
    'Nokia 108 4G': { photos: {}, extra: ['img/supported/nokia-108-4g-extra-1.webp', 'img/supported/nokia-108-4g-extra-2.webp', 'img/supported/nokia-108-4g-extra-3.webp'] },
    'Nokia 110 4G': { photos: {}, extra: ['img/supported/nokia-110-4g-extra-1.webp', 'img/supported/nokia-110-4g-extra-2.webp', 'img/supported/nokia-110-4g-extra-3.webp', 'img/supported/nokia-110-4g-extra-4.webp'] },
    'Nokia 200 4G (2026)': { photos: {'כחול': ['img/supported/nokia-200-4g-2026-blue.webp'], 'צהוב': ['img/supported/nokia-200-4g-2026-yellow.webp'], 'שחור': ['img/supported/nokia-200-4g-2026-black.webp']}, extra: [] },
    'Nokia 210 4G (2026)': { photos: {'כחול': ['img/supported/nokia-210-4g-2026-blue.webp'], 'כסוף': ['img/supported/nokia-210-4g-2026-silver.webp']}, extra: [] },
    'Nokia 215 4G (2024)': { photos: {'כתום': ['img/supported/nokia-215-4g-2024-orange.webp'], 'שחור': ['img/supported/nokia-215-4g-2024-black.webp']}, extra: ['img/supported/nokia-215-4g-2024-extra-1.webp'] },
    'Nokia 215 4G 2nd Edition (2026)': { photos: {}, extra: ['img/supported/nokia-215-4g-2nd-edition-2026-extra-1.webp', 'img/supported/nokia-215-4g-2nd-edition-2026-extra-2.webp', 'img/supported/nokia-215-4g-2nd-edition-2026-extra-3.webp'] },
    'Nokia 225 4G (2020)': { photos: {}, extra: ['img/supported/nokia-225-4g-2020-extra-1.webp', 'img/supported/nokia-225-4g-2020-extra-2.webp', 'img/supported/nokia-225-4g-2020-extra-3.webp', 'img/supported/nokia-225-4g-2020-extra-4.webp'] },
    'Nokia 225 4G (2024)': { photos: {'ורוד': ['img/supported/nokia-225-4g-2024-pink.webp'], 'כחול כהה': ['img/supported/nokia-225-4g-2024-navy.webp']}, extra: [] },
    'Nokia 235 4G (2024)': { photos: {'סגול': ['img/supported/nokia-235-4g-2024-purple.webp'], 'שחור': ['img/supported/nokia-235-4g-2024-black.webp']}, extra: [] },
    'Nokia 235 4G 2nd Edition (2026)': { photos: {'כחול טורקיז': ['img/supported/nokia-235-4g-2nd-edition-2026-turquoise.webp'], 'שחור': ['img/imports/f-nokia235-black.webp']}, extra: [] },
    'Nokia 2660 Flip 4G (הדגם הישן)': { photos: {}, extra: ['img/supported/nokia-2660-flip-4g-old-extra-1.webp', 'img/supported/nokia-2660-flip-4g-old-extra-2.webp', 'img/supported/nokia-2660-flip-4g-old-extra-3.webp'] },
    'Nokia 2660 Flip 4G (2025)': { photos: {'ורוד': ['img/supported/nokia-2660-flip-4g-2025-pink.webp'], 'סגול': ['img/supported/nokia-2660-flip-4g-2025-purple.webp'], 'שחור': ['img/supported/nokia-2660-flip-4g-2025-black.webp']}, extra: [] },
    'Nokia 3210 4G (2024)': { photos: {'זהב': ['img/supported/nokia-3210-4g-2024-gold.webp'], 'כחול': ['img/supported/nokia-3210-4g-2024-blue.webp'], 'שחור': ['img/supported/nokia-3210-4g-2024-black.webp']}, extra: ['img/supported/nokia-3210-4g-2024-extra-1.webp', 'img/supported/nokia-3210-4g-2024-extra-2.webp', 'img/supported/nokia-3210-4g-2024-extra-3.webp', 'img/supported/nokia-3210-4g-2024-extra-4.webp'] },
    'Xiaomi Qin F21 Pro': { photos: {'לבן': ['img/supported/xiaomi-qin-f21-pro-white.webp'], 'שחור': ['img/supported/xiaomi-qin-f21-pro-black.webp']}, extra: [] },
    'Xiaomi Qin F22 Mini': { photos: {}, extra: ['img/supported/xiaomi-qin-f22-mini-extra-1.webp', 'img/supported/xiaomi-qin-f22-mini-extra-2.webp', 'img/supported/xiaomi-qin-f22-mini-extra-3.webp'] },
    'Xiaomi Qin F22 Pro': { photos: {'לבן': ['img/supported/xiaomi-qin-f22-pro-white.webp'], 'שחור': ['img/supported/xiaomi-qin-f22-pro-black.webp']}, extra: [] },
    'Xiaomi Qin F25 Pro': { photos: {}, extra: ['img/supported/xiaomi-qin-f25-pro-extra-1.webp', 'img/supported/xiaomi-qin-f25-pro-extra-2.webp', 'img/supported/xiaomi-qin-f25-pro-extra-3.webp'] },
    'Xiaomi Qin J36': { photos: {}, extra: ['img/supported/xiaomi-qin-j36-extra-1.webp', 'img/supported/xiaomi-qin-j36-extra-2.webp'] },
    'Xiaomi Qin K25': { photos: {'שחור': ['img/supported/xiaomi-qin-k25-front2.webp'], 'תכלת': ['img/supported/xiaomi-qin-k25-lightblue.webp']}, extra: ['img/supported/xiaomi-qin-k25-extra-1.webp', 'img/supported/xiaomi-qin-k25-extra-2.webp'] },
    'Xiaomi Qin QF9': { photos: {}, extra: ['img/supported/xiaomi-qin-qf9-extra-1.webp'] },
    'Xiaomi Qin S1+': { photos: {}, extra: ['img/supported/xiaomi-qin-s1-extra-1.webp', 'img/supported/xiaomi-qin-s1-extra-2.webp', 'img/supported/xiaomi-qin-s1-extra-3.webp'] },
    'Xiaomi Qin 3 Ultra': { photos: {'ורוד': ['img/supported/xiaomi-qin-3-ultra-pink.webp'], 'לבן': ['img/supported/xiaomi-qin-3-ultra-white.webp'], 'שחור': ['img/supported/xiaomi-qin-3-ultra-black.webp']}, extra: ['img/supported/xiaomi-qin-3-ultra-extra-1.webp'] },
  };
  PRODUCTS.forEach(function (x) {
    var ph = SUPPORTED_PHOTOS[x.n]; if (!ph || !x.d) return;
    var hasColors = Object.keys(ph.photos).length > 0;
    x.d.photos = hasColors ? ph.photos : null;
    x.d.extra = hasColors ? ph.extra : null;
    x.d.gallery = hasColors ? null : ph.extra;
  });

  /* מוצרים של קטגוריות מוסתרות לא מופיעים באתר */
  PRODUCTS = PRODUCTS.filter(function (x) { return !HIDDEN[x.c]; });

  /* ---------- מחירים ומוצרים מדף הניהול (hamachshir.net/admin) ----------
     prices.json: מחיר, מחיר לפני מבצע, אזל מהמלאי והסתרה של המוצרים שבקוד.
     products.json: מוצרים שנוספו מדף הניהול. מוצר בלי מחיר מוצג "לבירור מחיר". אם קובץ לא נטען, נשארים הנתונים שבקוד. */
  function loadJSON(url) {
    try {
      var r = new XMLHttpRequest();
      r.open('GET', url + '?t=' + Math.floor(Date.now() / 60000), false);
      r.send();
      if (r.status === 200) return JSON.parse(r.responseText);
    } catch (e) { /* נשארים עם מה שבקוד */ }
    return null;
  }
  function applyAdmin(x, it) {
    var price = Number(it.price) || 0, old = Number(it.old_price) || 0;
    x.priced = price > 0;
    if (x.priced) x.p = price;
    x.o = x.priced && old > price ? old : 0;
    x.out = !!it.out_of_stock;
    /* תיאור ותכונות מדף הניהול (גם למוצרים שבקוד): תיאור מחליף את התיאור הכללי, ורשימת תכונות מחליפה את התכונות שבקוד */
    /* תמונות מדף הניהול: למוצר שבקוד שאין לו תמונה אמיתית (למוצר חדש הן נקבעות כשהוא נבנה) */
    var aImgs = (Array.isArray(it.images) ? it.images : []).map(function (v) { return typeof v === 'string' ? v : v && v.image; }).filter(Boolean);
    if (aImgs.length && !(x.d && (x.d.photos || x.d.gallery))) { x.d = x.d || { colors: null }; x.d.gallery = aImgs; x.d.photos = null; }
    var desc = String(it.desc || '').trim();
    var feats = (Array.isArray(it.features) ? it.features : []).map(function (v) { return String(typeof v === 'string' ? v : v && v.feature || '').trim(); }).filter(Boolean);
    if (desc || feats.length) {
      x.d = x.d || { colors: null };
      if (!x.d.src) x.d.src = 'המפרט לפי נתוני היצרן. ייתכנו הבדלים קטנים בין גרסאות, ונשמח לוודא בחנות.';
      if (desc) x.d.desc = desc;
      if (feats.length) { x.d.features = feats; x.d.pitch = feats.slice(0, 3); }
    }
    /* גרסאות / תצורות למכשיר (נערכות בדף הניהול): שם, הסבר קצר ותוספת מחיר */
    x.vers = (Array.isArray(it.versions) ? it.versions : []).filter(function (v) { return v && String(v.name || '').trim(); }).map(function (v) {
      var pr = v.price === '' || v.price == null ? null : Number(v.price);
      return { n: String(v.name).trim(), d: String(v.desc || '').trim(), p: isNaN(pr) ? null : pr };
    });
    /* נפחים וצבעים לבחירה (נערכים בדף הניהול). לכל נפח ולכל צבע יכולה להיות תוספת מחיר, ולכל צבע תמונות משלו */
    var extraPrice = function (v) { return Math.max(0, Number(v.price) || 0); };
    var named = function (v) { return v && String(v.name || '').trim(); };
    var sizes = (Array.isArray(it.storage) ? it.storage : []).filter(named);
    if (sizes.length) {
      x.st = sizes.map(function (v) { return String(v.name).trim(); });
      x.stD = sizes.map(extraPrice);
    }
    var cols = (Array.isArray(it.colors) ? it.colors : []).filter(named);
    if (cols.length) {
      x.d = x.d || {};
      x.d.colors = cols.map(function (v) { return [String(v.name).trim(), /^#[0-9a-f]{3,8}$/i.test(v.hex || '') ? v.hex : '#c7cdd6']; });
      x.colD = cols.map(extraPrice);
      var byColor = {};
      cols.forEach(function (v) {
        var list = (Array.isArray(v.images) ? v.images : []).map(function (s) { return typeof s === 'string' ? s : s && s.image; }).filter(Boolean);
        if (list.length) byColor[String(v.name).trim()] = list;
      });
      x.d.photos = Object.keys(byColor).length ? byColor : null;
    }
    if (x.priced && (x.stD || []).concat(x.colD || []).some(function (n) { return n > 0; })) x.from = true;
    /* כשיש גרסאות עם תוספת מחיר: המחיר המלא של כל גרסה, לצ'אט ולדפים הקריאים */
    x.verPrices = x.priced && x.vers.some(function (v) { return v.p > 0; })
      ? x.vers.map(function (v) { return v.n + (v.p == null ? ' לבירור מחיר' : ' ₪' + (x.p + v.p).toLocaleString('en-US')); }).join(', ') : '';
    if (sizes.length && x.priced) {
      x.verPrices = x.st.map(function (s, i) { return s + ' ₪' + (x.p + x.stD[i]).toLocaleString('en-US'); }).join(', ') +
        (x.colD || []).map(function (n, i) { return n ? ', צבע ' + x.d.colors[i][0] + ' בתוספת ₪' + n : ''; }).join('');
    }
    /* דגמים מתאימים לכיסוי / מגן (נערכים בדף הניהול): הלקוח בוחר דגם בדף המוצר */
    x.models = (Array.isArray(it.models) ? it.models : x.models || []).map(function (v) { return String(typeof v === 'string' ? v : v && v.model || '').trim(); }).filter(Boolean);
  }
  (function () {
    var data = loadJSON('prices.json');
    var fromPrices = [];
    if (data) {
      var byName = {}, inCode = {};
      PRODUCTS.forEach(function (x) { inCode[x.n] = 1; });
      Object.keys(data).forEach(function (k) {
        if (!Array.isArray(data[k])) return;
        data[k].forEach(function (it) {
          if (!it || !it.name) return;
          byName[it.name] = it;
          /* מוצר שנוסף ברשימה בדף הניהול (לא קיים בקוד) נבנה כמו מוצר חדש בקטגוריה של הרשימה */
          if (!inCode[it.name]) { var c = {}; for (var f in it) c[f] = it[f]; c.category = k; fromPrices.push(c); }
        });
      });
      PRODUCTS.forEach(function (x) {
        var it = byName[x.n];
        if (it) { applyAdmin(x, it); if (it.hidden) x.hide = true; }
        /* מוצר שנמחק מהרשימה שלו בדף הניהול לא מופיע באתר */
        else if (Array.isArray(data[ACC[x.c] ? 'accessories' : x.c])) x.hide = true;   /* ב-prices.json כל האביזרים ברשימה אחת */
      });
    }
    var extra = loadJSON('products.json');
    var list = fromPrices.concat(extra && Array.isArray(extra.products) ? extra.products : []);
    var TYPE = { phones: 'phone', kosher: 'kosher', supported: 'kosher', hadran: 'phone', iphone: 'phone', samsung: 'phone', headphones: 'buds', watches: 'watch', speakers: 'speaker', players: 'player', cameras: 'camera', chargers: 'charger', cables: 'cable', protection: 'case', holders: 'holder', car: 'car', pcgear: 'mouse', home: 'acc', storage: 'card', computers: 'laptop', refurbished: 'phone', sim: 'sim' };
    var TAG = { kosher: ['kosher', 'כשר'], supported: ['supported', 'תומך כשר'] };
    list.forEach(function (it) {
      if (it && it.category === 'accessories') { var moved = {}; for (var mk in it) moved[mk] = it[mk]; moved.category = OLD_SUBS[it.sub] || 'home'; if (OLD_SUBS[it.sub]) moved.sub = ''; it = moved; }
      if (!it || !it.name || !it.category || !CATS[it.category] || HIDDEN[it.category] || it.hidden) return;
      var str = function (v) { return v == null ? '' : String(v).trim(); };
      var imgs = (it.images || []).map(function (v) { return typeof v === 'string' ? v : v && v.image; }).filter(Boolean);
      var feats = (it.features || []).map(function (v) { return typeof v === 'string' ? v : v && v.feature; }).filter(Boolean);
      P(it.category, str(it.sub) || CATS[it.category].subs[0] || '', str(it.brand) || 'המכשיר', str(it.name), str(it.type) || TYPE[it.category] || 'acc', 99999 /* בלי מחיר: מוצג 'לבירור מחיר' ונמיין אחרון */, {
        tag: TAG[it.category] || null, rank: 20,
        d: { features: feats, pitch: feats.slice(0, 3), colors: null, desc: str(it.desc) || null, gallery: imgs.length ? imgs : null, gift: str(it.gift), warranty: str(it.warranty) || null }
      });
      var x = PRODUCTS[PRODUCTS.length - 1];
      /* מספר קבוע לפי שם המוצר, כדי שקישורים לא ישתנו כשמוסיפים או מוחקים מוצרים אחרים */
      x.id = nameNo(x.n);
      applyAdmin(x, it);
    });
    PRODUCTS = PRODUCTS.filter(function (x) { return !x.hide; });
    /* קטגוריה שכל המוצרים שלה הוסתרו יורדת מהתפריטים (חוזרת לבד כשמחזירים מוצר) */
    var has = {};
    PRODUCTS.forEach(function (x) { has[x.c] = 1; has[x.c + '/' + x.s] = 1; if (inCat(x, 'hadran')) has.hadran = 1; });
    /* גם תת־קטגוריה ריקה יורדת מהרשימה */
    Object.keys(CATS).forEach(function (c) { if (has[c]) CATS[c].subs = CATS[c].subs.filter(function (s) { return has[c + '/' + s]; }); });
    for (var ci = CAT_ORDER.length - 1; ci >= 0; ci--) if (!has[CAT_ORDER[ci]]) CAT_ORDER.splice(ci, 1);
  })();

  /* "מבצעים" מופיע בתפריטים רק כשיש מוצר עם מחיר לפני מבצע */
  function hasDeals() { return PRODUCTS.some(function (x) { return x.o; }); }

  /* קישורים קבועים בדפים לקטגוריה או למותג שאין בהם מוצרים מוסתרים */
  document.addEventListener('DOMContentLoaded', function () {
    var brands = {};
    PRODUCTS.forEach(function (x) { brands[String(x.b).toLowerCase()] = 1; });
    [].forEach.call(document.querySelectorAll('a[href*="category.html?"], a[href^="cat-"]'), function (a) {
      var h = a.getAttribute('href'), c = /[?&]c=([^&#]*)/.exec(h) || /^cat-(\w+)\.html/.exec(h), b = /[?&]brand=([^&#]*)/.exec(h);
      var empty = (c && (c[1] === 'deals' ? !hasDeals() : !isCat(c[1]))) || (b && !brands[decodeURIComponent(b[1]).toLowerCase()]);
      if (!empty) return;
      var box = a.closest('li, .tile, .slide') || a;
      if (box.classList.contains('slide')) { a.style.display = 'none'; return; }
      box.style.display = 'none';
    });
  });

  /* ---------- עזרים ---------- */
  /* מספר קבוע לפי שם המוצר */
  function nameNo(n) { var h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 900000; return 100000 + h; }
  /* מוצר בלי מחיר אמיתי מציג "לבירור מחיר" (לא מספר, כדי שלא ייחשב מחיר מחייב) */
  var PRICE_TBD = true;
  function nis(n, force) { return n === 0 ? 'חינם' : PRICE_TBD && !force ? '<span class="nis tbd">לבירור מחיר</span>' : '<span class="nis">₪' + n.toLocaleString('en-US') + '</span>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function qs(name) { var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search), v = m ? m[1].replace(/\+/g, ' ') : ''; try { return decodeURIComponent(v); } catch (e) { return v; } }
  /* מחלקה שקיימת: הדף הקבוע שלה, כדי שגוגל יגיע אליו דרך הקישורים. אחרת (מבצעים, מחלקה שהתרוקנה): הדף הכללי */
  function catUrl(c, sub) { var s = sub ? 'sub=' + encodeURIComponent(sub) : ''; return isCat(c) ? catPage(c) + (s && '?' + s) : 'category.html?c=' + c + (s && '&' + s); }

  /* ---------- דפים קבועים לגוגל ולמנועי AI ----------
     tools/build-pages.js בונה דף לכל מכשיר (phone-*.html), לכל מוצר אחר (item-*.html) ולכל מחלקה (cat-*.html). כאן נקבעים השמות שלהם.
     מוצר חדש מקבל דף אחרי כמה דקות. עד אז 404.html מעביר לדף הכללי של המוצר. */
  var DEVICE_CATS = { kosher: 1, supported: 1, hadran: 1, iphone: 1, phones: 1 };
  function isDevice(x) { return !!DEVICE_CATS[x.c]; }
  /* "מכשירי הדרן" מציג גם את כל הסמארטפונים של סמסונג. אלה אותם מוצרים, ולכן המחיר והצבעים נשמרים במקום אחד */
  function inCat(x, c) { return x.c === c || (c === 'hadran' && x.c === 'phones' && /^samsung$/i.test(x.b)) || (c === 'accessories' && !!ACC[x.c]); }
  function isCat(c) { return CAT_ORDER.indexOf(c) > -1 || c === 'accessories'; }
  /* קישור ישן כמו c=accessories&sub=כבלים: הכתובת של המחלקה החדשה, או '' */
  function movedUrl(c, sub) { return c === 'accessories' && OLD_SUBS[sub] ? catUrl(OLD_SUBS[sub]) : ''; }
  function catPage(c) { return 'cat-' + c + '.html'; }
  function slug(n) { return n.replace(/הדרן/g, ' hadran ').replace(/\+/g, ' plus ').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function phonePage(x) { return 'phone-' + slug(x.n) + '.html'; }
  /* שם של אביזר הוא בעיקר בעברית, ולכן המספר הקבוע לפי השם מבדיל בין מוצרים דומים */
  function pageOf(x) { return isDevice(x) ? phonePage(x) : 'item-' + (slug(x.n).slice(0, 50).replace(/-+$/, '') + '-').replace(/^-/, '') + nameNo(x.n) + '.html'; }
  function prodUrl(x, more) { return pageOf(x) + (more ? '?' + more.replace(/^&/, '') : ''); }
  /* שם הדגם כמו שכותבים אותו בעברית ("שיאומי קין F22 פרו"). '' אם אין מה לתרגם */
  var HE_WORDS = [[/\b2nd Edition\b/g, 'מהדורה שנייה'], [/\bFirst Phone\b/g, 'פירסט פון'], [/\bPRO-(?=\d)/g, 'פרו '], [/\b4G\b/g, 'דור 4'], [/\bXiaomi\b/g, 'שיאומי'], [/\bQin\b/g, 'קין'], [/\bNokia\b/g, 'נוקיה'],
    [/\bSamsung\b/g, 'סמסונג'], [/\bGalaxy\b/g, 'גלקסי'], [/\bFold ?(?=\d)/g, 'פולד '], [/\bFlip ?(?=\d)/g, 'פליפ '], [/\biPhone\b/g, 'אייפון'], [/\bPro\b/g, 'פרו'], [/\bMax\b/g, 'מקס'], [/\bUltra\b/g, 'אולטרה'], [/\bMini\b/g, 'מיני'],
    [/\bPlus\b|\+/g, ' פלוס'], [/\bCubot\b/g, 'קובוט'], [/\bKingKong\b/g, 'קינג קונג'], [/\bCyclone\b/g, 'ציקלון'], [/\bEscolls\b/g, 'אסקולס'], [/\bQLYX\b/g, 'קליקס'], [/\bHemilton\b/g, 'המילטון'], [/\bAtlas\b/g, 'אטלס'], [/\bRedmi\b/g, 'רדמי'], [/\bNote\b/g, 'נוט']];
  function heName(x) {
    if (!isDevice(x)) return '';
    var n = HE_WORDS.reduce(function (s, w) { return s.replace(w[0], w[1]); }, x.n).replace(/\s+/g, ' ').trim();
    return n === x.n ? '' : n;
  }
  /* הכתובת הראשית של הדף, כדי שמנועי חיפוש לא יראו אותו פעמיים */
  function canonical(file) {
    if (document.querySelector('link[rel="canonical"]')) return;
    var l = document.createElement('link'); l.rel = 'canonical'; l.href = 'https://hamachshir.net/' + file; document.head.appendChild(l);
  }

  /* ---------- איור למוצר שעוד אין לו תמונה ---------- */
  var uid = 0;
  function ph(type, label, col) {
    var u = ++uid, g = 'url(#sc' + u + ')';
    var s = '<svg viewBox="0 0 300 300" role="img" aria-label="' + esc(label) + '"><defs>' +
      '<linearGradient id="sc' + u + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f8bff"/><stop offset=".55" stop-color="#0b2e6b"/><stop offset="1" stop-color="#050a18"/></linearGradient>' +
      '<radialGradient id="gl' + u + '" cx=".5" cy=".85" r=".5"><stop offset="0" stop-color="#1f8bff" stop-opacity=".55"/><stop offset="1" stop-color="#1f8bff" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="150" cy="262" rx="110" ry="20" fill="url(#gl' + u + ')"/>';
    var B = col || '#0d1322', L = '#3a4a6b';
    switch (type) {
      case 'phone': s += '<rect x="98" y="34" width="104" height="212" rx="20" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="105" y="41" width="90" height="198" rx="14" fill="' + g + '"/><rect x="133" y="48" width="34" height="9" rx="4.5" fill="#05070d"/><path d="M105 170 Q150 120 195 150 L195 225 Q195 239 181 239 L119 239 Q105 239 105 225Z" fill="#fff" opacity=".07"/>'; break;
      case 'kosher-back': s += '<rect x="108" y="40" width="84" height="206" rx="16" fill="' + (col || '#111827') + '" stroke="' + L + '" stroke-width="3"/><circle cx="150" cy="78" r="13" fill="#05070d" stroke="#1f8bff" stroke-width="2"/><circle cx="150" cy="104" r="4" fill="#fff" opacity=".7"/><rect x="128" y="196" width="44" height="6" rx="3" fill="#fff" opacity=".15"/>'; break;
      case 'kosher-side': s += '<rect x="138" y="40" width="24" height="206" rx="10" fill="' + (col || '#111827') + '" stroke="' + L + '" stroke-width="3"/><rect x="134" y="90" width="4" height="30" rx="2" fill="' + L + '"/><rect x="144" y="236" width="12" height="5" rx="2" fill="#05070d"/>'; break;
      case 'kosher': s += '<rect x="108" y="40" width="84" height="206" rx="16" fill="' + (col || '#111827') + '" stroke="' + L + '" stroke-width="3"/><rect x="120" y="54" width="60" height="58" rx="6" fill="' + g + '"/><path d="M150 66l14 5v11c0 9-6 15-14 18-8-3-14-9-14-18V71z" fill="none" stroke="#fff" stroke-width="2.5"/>'; for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) s += '<rect x="' + (122 + c * 20) + '" y="' + (132 + r * 24) + '" width="16" height="14" rx="4" fill="#253049"/>'; break;
      case 'laptop': s += '<rect x="62" y="70" width="176" height="118" rx="8" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="70" y="78" width="160" height="102" rx="4" fill="' + g + '"/><path d="M40 196h220l-14 20H54z" fill="#2a3550"/>'; break;
      case 'tablet': s += '<rect x="70" y="44" width="160" height="210" rx="14" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="78" y="52" width="144" height="194" rx="8" fill="' + g + '"/>'; break;
      case 'watch': s += '<rect x="126" y="40" width="48" height="60" rx="8" fill="#253049"/><rect x="126" y="200" width="48" height="60" rx="8" fill="#253049"/><rect x="104" y="92" width="92" height="116" rx="26" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="112" y="100" width="76" height="100" rx="20" fill="' + g + '"/>'; break;
      case 'acc': s += '<rect x="112" y="92" width="76" height="92" rx="14" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><path d="M134 92V66M166 92V66" stroke="#9aa6bd" stroke-width="7" stroke-linecap="round"/><path d="M156 112l-16 22h14l-6 20 18-26h-14z" fill="#1f8bff"/>'; break;
      case 'cable': s += '<path d="M80 80q0 80 70 80t70 80" fill="none" stroke="' + L + '" stroke-width="9" stroke-linecap="round"/><rect x="68" y="50" width="24" height="40" rx="5" fill="' + B + '" stroke="#1f8bff" stroke-width="3"/><rect x="208" y="230" width="24" height="40" rx="5" fill="' + B + '" stroke="#1f8bff" stroke-width="3"/>'; break;
      case 'power': s += '<rect x="100" y="56" width="100" height="186" rx="18" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="118" y="80" width="64" height="10" rx="5" fill="#1f8bff"/><rect x="118" y="98" width="44" height="10" rx="5" fill="#1f8bff" opacity=".5"/><path d="M156 140l-18 26h14l-6 22 20-30h-14z" fill="#1f8bff"/>'; break;
      case 'glass': s += '<rect x="102" y="40" width="96" height="214" rx="18" fill="#1f8bff" fill-opacity=".12" stroke="#7fbfff" stroke-width="3"/><path d="M118 70l40-20M118 110l66-34" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>'; break;
      case 'case': s += '<rect x="98" y="38" width="104" height="214" rx="24" fill="#111827" stroke="' + L + '" stroke-width="5"/><rect x="112" y="54" width="44" height="52" rx="12" fill="#1b2438"/><circle cx="126" cy="70" r="7" fill="#05070d" stroke="#1f8bff"/><circle cx="142" cy="90" r="7" fill="#05070d" stroke="#1f8bff"/><circle cx="150" cy="170" r="28" fill="none" stroke="#1f8bff" stroke-opacity=".5" stroke-width="3"/>'; break;
      case 'halftouch': s += '<rect x="100" y="30" width="100" height="232" rx="18" fill="' + (col || '#111827') + '" stroke="' + L + '" stroke-width="3"/><rect x="110" y="42" width="80" height="104" rx="8" fill="' + g + '"/><path d="M128 70h44M128 86h30M128 102h38" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><rect x="134" y="156" width="32" height="18" rx="9" fill="#253049"/>'; for (var hr = 0; hr < 4; hr++) for (var hc = 0; hc < 3; hc++) s += '<rect x="' + (116 + hc * 24) + '" y="' + (184 + hr * 18) + '" width="20" height="12" rx="4" fill="#253049"/>'; break;
      case 'head': s += '<path d="M86 170v-30a64 64 0 0 1 128 0v30" fill="none" stroke="' + L + '" stroke-width="10" stroke-linecap="round"/><rect x="70" y="160" width="38" height="70" rx="16" fill="' + B + '" stroke="#1f8bff" stroke-width="3"/><rect x="192" y="160" width="38" height="70" rx="16" fill="' + B + '" stroke="#1f8bff" stroke-width="3"/>'; break;
      case 'buds': s += '<rect x="92" y="120" width="116" height="90" rx="40" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><path d="M96 150h108" stroke="' + L + '" stroke-width="3"/><circle cx="150" cy="186" r="4" fill="#1f8bff"/>'; break;
      case 'speaker': s += '<rect x="80" y="110" width="140" height="110" rx="40" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><circle cx="150" cy="165" r="34" fill="none" stroke="#1f8bff" stroke-width="4"/><circle cx="150" cy="165" r="12" fill="#1f8bff" opacity=".6"/>'; break;
      case 'card': s += '<path d="M112 70h56l22 22v138H112z" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="128" y="160" width="46" height="52" rx="6" fill="' + g + '"/><text x="150" y="128" text-anchor="middle" font-family="Heebo" font-weight="900" font-size="24" fill="#fff">' + (label.match(/\d+GB/) || ['SD'])[0] + '</text>'; break;
      case 'usb': s += '<rect x="120" y="60" width="60" height="140" rx="12" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="132" y="200" width="36" height="40" rx="3" fill="#9aa6bd"/><rect x="130" y="90" width="40" height="8" rx="4" fill="#1f8bff"/>'; break;
      case 'mouse': s += '<rect x="112" y="70" width="76" height="140" rx="38" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><path d="M150 70v44M112 114h76" stroke="' + L + '" stroke-width="3"/><rect x="146" y="86" width="8" height="18" rx="4" fill="#1f8bff"/>'; break;
      case 'keyboard': s += '<rect x="50" y="110" width="200" height="90" rx="10" fill="' + B + '" stroke="' + L + '" stroke-width="3"/>'; for (var kr = 0; kr < 3; kr++) for (var kc = 0; kc < 9; kc++) s += '<rect x="' + (62 + kc * 20) + '" y="' + (122 + kr * 22) + '" width="16" height="16" rx="3" fill="#253049"/>'; break;
      case 'car': s += '<circle cx="150" cy="130" r="46" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><circle cx="150" cy="130" r="18" fill="#1f8bff" opacity=".7"/><path d="M150 176v60M120 236h60" stroke="' + L + '" stroke-width="8" stroke-linecap="round"/>'; break;
      case 'camera': s += '<rect x="118" y="82" width="58" height="26" rx="8" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="58" y="100" width="184" height="126" rx="20" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><path d="M60 136h180" stroke="' + L + '" stroke-width="2" opacity=".6"/><circle cx="150" cy="166" r="46" fill="#05070d" stroke="#9aa6bd" stroke-width="5"/><circle cx="150" cy="166" r="30" fill="' + g + '"/><circle cx="139" cy="155" r="7" fill="#fff" opacity=".6"/><rect x="204" y="112" width="24" height="14" rx="4" fill="#dfe8f7"/><circle cx="80" cy="118" r="6" fill="#1f8bff"/>'; break;
      case 'kidcam': s += '<path d="M92 104q-34 18-22 66M208 104q34 18 22 66" fill="none" stroke="#9aa6bd" stroke-width="6" stroke-linecap="round"/><rect x="78" y="92" width="144" height="130" rx="36" fill="#1f8bff" stroke="#0b2e6b" stroke-width="3"/><circle cx="150" cy="162" r="42" fill="#fff"/><circle cx="150" cy="162" r="31" fill="#05070d"/><circle cx="150" cy="162" r="20" fill="' + g + '"/><circle cx="142" cy="154" r="6" fill="#fff" opacity=".7"/><rect x="98" y="106" width="22" height="13" rx="6" fill="#fff"/><circle cx="198" cy="113" r="7" fill="#ffd23f"/><rect x="134" y="80" width="32" height="14" rx="6" fill="#ffd23f"/>'; break;
      case 'clip': s += '<path d="M150 128c0-26 30-16 30-34s-34-12-34-30 26-20 44-16" fill="none" stroke="#9aa6bd" stroke-width="5" stroke-linecap="round"/><path d="M190 36c16-6 32 6 30 22s-18 20-28 12l-10 12c-6 5-13-2-9-8l9-14c-3-10 0-20 8-24z" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="104" y="126" width="92" height="116" rx="24" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><circle cx="150" cy="174" r="24" fill="none" stroke="#1f8bff" stroke-width="4"/><path d="M143 164v20l16-10z" fill="#1f8bff"/><path d="M134 218h32" stroke="#9aa6bd" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="142" r="3.5" fill="#1f8bff"/>'; break;
      case 'charger': s += '<path d="M132 92V58M168 92V58" stroke="#9aa6bd" stroke-width="8" stroke-linecap="round"/><rect x="98" y="90" width="104" height="116" rx="20" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><path d="M156 112l-18 26h14l-6 22 20-30h-14z" fill="#1f8bff"/><rect x="132" y="180" width="36" height="11" rx="5.5" fill="#05070d" stroke="#9aa6bd" stroke-width="2"/>'; break;
      case 'router': s += '<path d="M92 164V72M208 164V72" stroke="' + L + '" stroke-width="9" stroke-linecap="round"/><rect x="66" y="162" width="168" height="54" rx="16" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><circle cx="92" cy="189" r="5" fill="#1f8bff"/><circle cx="112" cy="189" r="5" fill="#1f8bff" opacity=".6"/><path d="M122 122q28-26 56 0M134 138q16-14 32 0" fill="none" stroke="#1f8bff" stroke-width="6" stroke-linecap="round"/>'; break;
      case 'player': s += '<rect x="98" y="48" width="104" height="204" rx="18" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="110" y="62" width="80" height="74" rx="8" fill="' + g + '"/><circle cx="150" cy="194" r="36" fill="none" stroke="' + L + '" stroke-width="4"/><path d="M143 180v28l22-14z" fill="#1f8bff"/>'; break;
      case 'radio': s += '<path d="M196 104L236 48" stroke="#9aa6bd" stroke-width="5" stroke-linecap="round"/><rect x="58" y="102" width="184" height="118" rx="16" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><circle cx="108" cy="162" r="34" fill="none" stroke="#1f8bff" stroke-width="4"/><circle cx="108" cy="162" r="14" fill="#1f8bff" opacity=".6"/><rect x="156" y="122" width="70" height="26" rx="5" fill="' + g + '"/><circle cx="174" cy="184" r="13" fill="#253049"/><circle cx="210" cy="184" r="13" fill="#253049"/>'; break;
      case 'battery': s += '<rect x="96" y="82" width="44" height="150" rx="8" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="108" y="70" width="20" height="14" rx="3" fill="#9aa6bd"/><rect x="160" y="82" width="44" height="150" rx="8" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="172" y="70" width="20" height="14" rx="3" fill="#9aa6bd"/><path d="M96 124h44M160 124h44" stroke="#1f8bff" stroke-width="7"/><path d="M118 146v20M108 156h20M182 146v20M172 156h20" stroke="#9aa6bd" stroke-width="5" stroke-linecap="round"/>'; break;
      case 'tripod': s += '<rect x="124" y="42" width="52" height="86" rx="9" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="131" y="50" width="38" height="68" rx="4" fill="' + g + '"/><path d="M150 128v66M150 180l-46 66M150 180l46 66M150 184v62" stroke="' + L + '" stroke-width="7" stroke-linecap="round"/>'; break;
      case 'holder': s += '<rect x="84" y="50" width="132" height="200" rx="28" fill="none" stroke="#1f8bff" stroke-width="5"/><rect x="104" y="70" width="92" height="160" rx="14" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="112" y="80" width="76" height="140" rx="7" fill="' + g + '"/>'; break;
      case 'strap': s += '<path d="M126 134C70 40 230 40 174 134" fill="none" stroke="#1f8bff" stroke-width="7" stroke-linecap="round"/><rect x="112" y="128" width="76" height="126" rx="13" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="120" y="138" width="60" height="106" rx="6" fill="' + g + '"/>'; break;
      case 'tag': s += '<rect x="60" y="98" width="180" height="112" rx="14" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><path d="M150 124a22 22 0 0 1 22 22c0 16-22 38-22 38s-22-22-22-38a22 22 0 0 1 22-22z" fill="#1f8bff"/><circle cx="150" cy="146" r="8" fill="#fff"/>'; break;
      case 'ball': s += '<circle cx="150" cy="152" r="76" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><ellipse cx="150" cy="152" rx="76" ry="24" fill="none" stroke="#1f8bff" stroke-width="5"/><circle cx="150" cy="152" r="26" fill="' + g + '"/>'; break;
      case 'sim': s += '<path d="M104 60h70l24 24v150H104z" fill="' + B + '" stroke="' + L + '" stroke-width="3"/><rect x="122" y="140" width="56" height="64" rx="8" fill="' + g + '"/><path d="M150 140v64M122 172h56" stroke="#05070d" stroke-width="3"/><text x="150" y="116" text-anchor="middle" font-family="Heebo" font-weight="900" font-size="24" fill="#fff">SIM</text>'; break;
    }
    return s + '</svg>';
  }

  /* ---------- פרטים עיקריים בכרטיס (תגיות קטנות מתחת לשם) ----------
     נשלפים אוטומטית מהמפרט: אחסון, זיכרון RAM, 2 סימים, גודל מסך, חצי טאץ׳ */
  function keySpecs(x) {
    var f = (x.d && x.d.features) ? x.d.features.join(' · ') : '', out = [];
    var st = f.match(/(\d+\s?(?:GB|TB))\s*אחסון/) || f.match(/(\d+\s?(?:GB|TB))\s*(?:,|\s)\s*\d+\s?GB\s*RAM/);
    var ram = f.match(/(\d+\s?GB)\s*RAM/);
    var scr = f.match(/מסך(?: מגע)?\s*(\d+(?:\.\d+)?)\s*(?:"|אינץ׳|אינץ')/);
    if (st) out.push(['i-sd', st[1].replace(/\s/g, '')]);
    else if (x.st && x.st.length) out.push(['i-sd', x.st[0]]);
    if (ram) out.push(['i-ram', ram[1].replace(/\s/g, '') + ' RAM']);
    if (/2 סימים|שני סימים/.test(f)) out.push(['i-sim2', '2 סימים']);
    if (scr) out.push(['i-scr', 'מסך ' + scr[1] + '″']);
    if (/חצי טאץ/.test(f)) out.push(['i-touch', 'חצי טאץ׳']);
    else if (/(^|[^\d.])4G(?![A-Za-z])|דור 4/.test(f + ' ' + x.n) && out.length < 3) out.push(['i-4g', '4G']);
    return out.length ? '<ul class="kspecs">' + out.slice(0, 4).map(function (s) { return /[֐-׿]/.test(s[1]) ? '<li>' + esc(s[1]) + '</li>' : '<li><span class="ltr">' + esc(s[1]) + '</span></li>'; }).join('') + '</ul>' : '';
  }

  /* ---------- תמונה מוקטנת לכרטיסים ----------
     לכל תמונת מוצר ב־img/devices, img/supported, img/imports יש עותק קטן (480px) ב־img/t/ – פי 2–3 פחות משקל.
     אם אין עותק קטן (למשל תמונה חדשה), הדפדפן עובר אוטומטית לתמונה המקורית. */
  function thumb(src) { return /^img\/(devices|supported|imports)\/[^?]+\.webp$/.test(src) ? 'img/t/' + src.slice(4) : src; }
  function thumbImg(src) { var t = thumb(src); return '<img class="real" src="' + t + '"' + (t !== src ? ' onerror="this.onerror=null;this.src=\'' + src + '\'"' : ''); }

  /* תמונה קטנה אחת למוצר (הצעות החיפוש): תמונה אמיתית אם יש, אחרת איור */
  function pic1(x) {
    var d = x.d || {}, k = d.photos && Object.keys(d.photos)[0], v = k ? d.photos[k] : d.gallery, src = Array.isArray(v) ? v[0] : v;
    return src ? thumbImg(src).replace('class="real" ', '') + ' alt="" style="width:100%;height:100%;object-fit:contain">' : ph(x.t, x.n);
  }

  /* איורים שהכנו (img/illus/): מוצגים עם התווית "איור להמחשה" ולא נחשבים תמונה אמיתית */
  function isIllus(src) { return /^img\/illus\//.test(src || ''); }
  var ILLUS = '<span class="illus">איור להמחשה</span>';
  /* התמונה הראשית מתוך כמה: עדיף תמונה אמיתית לפני איור */
  function mainPic(list) { return list.filter(function (s) { return !isIllus(s); })[0] || list[0]; }

  /* ---------- כרטיס מוצר ---------- */
  var INST_MIN = 200;   /* "אפשר בתשלומים" מופיע רק ממחיר כזה ומעלה */
  /* ---------- אביזרים שמתאימים למכשיר ----------
     כיסוי ומגן: רק אם הדגם עצמו מופיע ברשימת הדגמים של האביזר. מטען וכבל: רק לפי סוג השקע */
  function modelName(p) {
    var n = p.n.replace(/^Samsung\s+/i, '').replace(/\s+\d+\s?[GT]B\b.*$/i, '').trim();
    return /^(Galaxy|iPhone) /.test(n) ? n : '';
  }
  function forModel(m) {
    return PRODUCTS.filter(function (x) { return !x.out && x.models && x.models.indexOf(m) > -1; })
      .sort(function (a, b) { return (hasPhoto(b) - hasPhoto(a)) || (a.p - b.p); });
  }
  function hasUsbC(p) {
    return p.t === 'phone' || p.t === 'halftouch' || /(type|usb)-?c/i.test(((p.d && p.d.features) || []).join(' '));
  }
  function fits(p) {
    var m = modelName(p), out = [], own = m ? forModel(m) : [], keys = p.t === 'kosher';
    function add(rx, list, model) {
      var x = (list || PRODUCTS).filter(function (x) { return !x.out && x.p > 0 && hasPhoto(x) && rx.test(x.n) && !out.some(function (o) { return o.x === x; }); })[0];
      if (x) out.push({ x: x, model: model || '' });
      return !!x;
    }
    if (m) { add(/^כיסוי/, own, m); add(/^מגן זכוכית(?! לעדשות)/, own, m); }
    if (hasUsbC(p)) {
      if (p.b !== 'Samsung' || !add(/^מטען סמסונג מקורי 25W עם כבל/)) add(/^מטען קיר .*כבל USB-C/);
      if (out.length < 3) add(/^כבל USB-C ל-USB-C/);
    }
    if (!keys) add(/^אוזניות (בלוטוס|אלחוטיות)/);
    if (out.length < 4) add(/^סוללה ניידת 10,000/);
    return out.slice(0, 4);
  }
  function card(x, o) {
    var badges = '', filt = o && o.filter && x.c !== o.filter ? '&filter=' + o.filter : '',
      withF = filt + (o && o.model ? '&model=' + encodeURIComponent(o.model) : '') + (o && o.ver ? '&ver=' + o.ver : '');
    if (filt) badges += '<span class="badge filtered">אפשר עם הדרן</span>';
    if (x.o) badges += '<span class="badge sale">מבצע!</span>';
    if (x.out) badges += '<span class="badge out">המלאי אזל</span>';
    if (x.tag) badges += '<span class="badge ' + x.tag[0] + '">' + x.tag[1] + '</span>';
    var from = x.from || x.verPrices;
    var price = from && (x.priced || !PRICE_TBD) ? '<span class="now"><small>החל מ־</small>' + nis(x.p, x.priced) + '</span>' : '<span class="now">' + nis(x.p, x.priced) + '</span>';
    if (x.o && (x.priced || !PRICE_TBD)) price += '<del>' + nis(x.o, x.priced) + '</del><span class="save">חוסכים ' + nis(x.o - x.p, x.priced) + '</span>';
    var btn = x.out ? '<button class="btn" type="button" disabled>אזל מהמלאי</button>'
      : x.from ? '<a class="btn ghost" href="' + prodUrl(x, withF) + '" data-product="' + x.id + '">לבחירת גרסה</a>'
      : x.models && x.models.length ? '<a class="btn ghost" href="' + prodUrl(x, withF) + '" data-product="' + x.id + '">' + (o && o.model ? 'לפרטים והזמנה' : 'לבחירת דגם') + '</a>'
      : x.vers && x.vers.length ? '<a class="btn ghost" href="' + prodUrl(x, withF) + '" data-product="' + x.id + '">' + (x.vers.every(function (v) { return /^\d+\s?[GT]B$/.test(v.n); }) ? 'לבחירת נפח' : 'לבחירת גרסה') + '</a>'
      : x.d && x.d.colors && x.d.colors.length > 1 ? '<a class="btn ghost" href="' + prodUrl(x, withF) + '" data-product="' + x.id + '">לבחירת צבע</a>'
      : x.p === 0 ? '<button class="btn wa" type="button" data-wa="sim">לתיאום בוואטסאפ</button>'
      : '<button class="btn" type="button" data-add="' + x.id + '">הוספה לסל</button>';
    var st = x.st.length ? '<span class="st">' + x.st.join(' · ') + '</span>' : '';
    var photos = x.d && (x.d.photos || (x.d.gallery && x.d.gallery.length && { a: mainPic(x.d.gallery) })), cols = x.d && x.d.colors;
    function first(v) { return Array.isArray(v) ? v[0] : v; }
    var psrc = photos && first(photos[(cols && cols[0] && photos[cols[0][0]]) ? cols[0][0] : Object.keys(photos)[0]]);
    var pic = photos ? thumbImg(psrc) + ' alt="' + esc(x.n) + '" loading="lazy" decoding="async">' + (isIllus(psrc) ? ILLUS : '') : ph(x.t, x.n) + ILLUS;
    var dots = cols && cols.length > 1 ? '<span class="cdots" aria-label="' + cols.length + ' צבעים">' + cols.map(function (c) { return '<i style="background:' + c[1] + '" title="' + esc(c[0]) + '"></i>'; }).join('') + '</span>' : '';
    return '<article class="card' + (x.out ? ' is-out' : '') + '"><a class="pic" href="' + prodUrl(x, withF) + '" data-product="' + x.id + '" tabindex="-1" aria-hidden="true"><span class="badges">' + badges + '</span>' + pic + '</a>' +
      '<div class="body"><span class="brand">' + esc(x.b) + '</span><h3><a href="' + prodUrl(x, withF) + '" data-product="' + x.id + '">' + esc(x.n) + '</a></h3>' + (o && o.model ? '<span class="st" style="direction:rtl">מתאים ל־<bdi>' + esc(o.model) + '</bdi></span>' : x.models && x.models.length ? '<span class="st">' + (x.models.length > 1 ? x.models.length + ' דגמים לבחירה' : 'ל־' + esc(x.models[0])) + '</span>' : x.d && x.d.features ? keySpecs(x) : st) + dots +
      '<div class="price">' + price + '</div>' + (x.p >= INST_MIN && (x.priced || !PRICE_TBD) ? '<span class="inst">אפשר בתשלומים</span>' : '') + btn +
      (o && o.quick && !x.out && x.p > 0 ? '<button class="qo" type="button" data-quick="' + x.id + '"' + (filt ? ' data-filter="הדרן"' : '') + ' aria-label="הזמנה מהירה בוואטסאפ: ' + esc(x.n) + '">הזמנה מהירה בוואטסאפ</button>' : '') + '</div></article>';
  }

  /* ---------- כרטיסי המוצרים בדף הבית: לפי id של האזור. משמש גם את index.html וגם את tools/build-pages.js ---------- */
  function homeHtml() {
    var byName = function (n) { return PRODUCTS.filter(function (x) { return x.n === n; })[0]; };
    var firstPhoto = function (x) { var d = x.d || {}; if (d.photos) { var k = (d.colors && d.photos[d.colors[0][0]]) ? d.colors[0][0] : Object.keys(d.photos)[0]; return [].concat(d.photos[k])[0]; } return d.gallery ? d.gallery[0] : null; };
    var hotPick = [['QLYX Q8', 'מומלץ'], ['Xiaomi Qin F21 Pro', 'חצי טאץ׳'], ['Escolls 5X5', 'כשר'], ['Nokia 3210 4G (2024)', 'קלאסי'], ['Xiaomi Qin 3 Ultra', 'מסך גדול']];
    var featNames = ['Escolls 4X4', 'QLYX Q3', 'Xiaomi Qin F22 Pro', 'Nokia 200 4G (2026)', 'Xiaomi Qin K25', 'Nokia 235 4G 2nd Edition (2026)', 'Nokia 225 4G (2024)', 'Xiaomi Qin F25 Pro'];
    var hot = hotPick.map(function (h) {
      var x = byName(h[0]); if (!x) return '';
      var src = firstPhoto(x);
      return '<article class="hot-card"><span class="tag">' + h[1] + '</span><a class="pic" href="' + prodUrl(x) + '">' + (src ? thumbImg(src) + ' alt="' + esc(x.n) + '" loading="lazy" decoding="async">' : ph(x.t, x.n)) + '</a><h3>' + esc(x.n) + '</h3><div class="hot-specs">' + keySpecs(x) + '</div>' +
        '<div class="from">' + (x.from && x.priced ? 'החל מ־ ' : '') + '<b>' + nis(x.p, x.priced) + '</b></div><a class="btn sm" href="' + prodUrl(x) + '">להזמנה</a></article>';
    }).join('');
    var visible = PRODUCTS.filter(function (x) { return !x.out; }), deals = visible.filter(function (x) { return x.o; }).slice(0, 4);
    /* "חדש באתר": מוצרים עם תמונה, לסירוגין מכל מחלקה, בלי מה שכבר מופיע למעלה או למטה */
    var shown = {}, pools = {}, list = [], order = ['speakers', 'headphones', 'players', 'chargers', 'protection', 'phones', 'cameras', 'watches', 'kosher', 'supported'];
    hotPick.forEach(function (h) { shown[h[0]] = 1; }); featNames.forEach(function (n) { shown[n] = 1; }); deals.forEach(function (x) { shown[x.n] = 1; });
    visible.forEach(function (x) { if (shown[x.n] || !firstPhoto(x)) return; (pools[x.c] = pools[x.c] || []).push(x); });
    Object.keys(pools).forEach(function (c) { if (order.indexOf(c) < 0) order.push(c); });
    for (var r = 0; list.length < 16 && r < 40; r++) order.forEach(function (c) { var p = pools[c]; if (p && p[r] && list.length < 16) list.push(p[r]); });
    var cards = function (a) { return a.map(function (x) { return card(x); }).join(''); };
    return { hotGrid: hot, pcar: cards(list), dealsGrid: cards(deals), featGrid: cards(featNames.map(byName).filter(Boolean)) };
  }

  /* ---------- כותרת ותחתית ---------- */
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 5h3"/><path d="M11 19h2"/></symbol>' +
    '<symbol id="i-kosher" viewBox="0 0 24 24"><rect x="6.5" y="2" width="11" height="20" rx="2"/><rect x="8.5" y="4.5" width="7" height="5" rx="1"/><path d="M9 12.5h.01M12 12.5h.01M15 12.5h.01M9 15.5h.01M12 15.5h.01M15 15.5h.01M9 18.5h.01M12 18.5h.01M15 18.5h.01"/></symbol>' +
    '<symbol id="i-laptop" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20l-2-4H4z"/></symbol>' +
    '<symbol id="i-watch" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l.6-4h4.8l.6 4M9 18l.6 4h4.8l.6-4M12 10v2.5l1.5 1"/></symbol>' +
    '<symbol id="i-plug" viewBox="0 0 24 24"><path d="M9 2v5M15 2v5"/><rect x="6" y="7" width="12" height="7" rx="2"/><path d="M12 14v3a3 3 0 0 1-3 3H7"/></symbol>' +
    '<symbol id="i-recycle" viewBox="0 0 24 24"><path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L6 11.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2"/><path d="M14 16l-3 3 3 3"/><path d="M8.3 7.5l1.1-1.9a1.8 1.8 0 0 1 3.2 0l2.8 4.9"/><path d="M5 13l1-1.5L4.5 8"/><path d="M16 7l-.6 3.5 3.5.6"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></symbol>' +
    '<symbol id="i-tools" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0 5 5L22 13.6l-2.4 2.4-2.3-2.3a4 4 0 0 1-5-5"/><path d="M3 21l8.5-8.5"/><path d="M4 4l5 5M3 7l1-3 3-1"/></symbol>' +
    '<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 2h8l4 4v16H6z"/><rect x="9" y="11" width="6" height="7" rx="1"/><path d="M12 11v7M9 14.5h6"/></symbol>' +
    '<symbol id="i-head" viewBox="0 0 24 24"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/></symbol>' +
    '<symbol id="i-car" viewBox="0 0 24 24"><path d="M5 17h14M3 17v-4l2-5h14l2 5v4"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></symbol>' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></symbol>' +
    '<symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2.5l2.2 11h10.8L21 7H6.4"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></symbol>' +
    '<symbol id="i-call" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>' +
    '<symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 5h16M7 12h10M10 19h4"/></symbol>' +
    '<symbol id="i-sort" viewBox="0 0 24 24"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></symbol>' +
    '<symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></symbol>' +
    '<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>' +
    '<symbol id="i-usb" viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="7" rx="1"/><rect x="6" y="9" width="12" height="13" rx="2"/><path d="M10 5h.01M14 5h.01"/></symbol>' +
    '<symbol id="i-truck" viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol>' +
    '<symbol id="i-speaker" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2.5"/><circle cx="12" cy="14.5" r="3.5"/><circle cx="12" cy="6.5" r="1.3"/></symbol>' +
    '<symbol id="i-music" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2.5"/><rect x="8.5" y="4.5" width="7" height="6" rx="1"/><circle cx="12" cy="16" r="2.8"/></symbol>' +
    '<symbol id="i-camera" viewBox="0 0 24 24"><path d="M3 7h4l1.5-2.5h7L17 7h4v12H3z"/><circle cx="12" cy="13" r="3.8"/></symbol>' +
    '<symbol id="i-cable" viewBox="0 0 24 24"><rect x="4" y="2" width="5" height="7" rx="1"/><rect x="15" y="15" width="5" height="7" rx="1"/><path d="M6.5 9v6a4 4 0 0 0 5.5 3.7V7.5a2.8 2.8 0 0 1 5.5 0V15"/></symbol>' +
    '<symbol id="i-case" viewBox="0 0 24 24"><rect x="5.5" y="2" width="13" height="20" rx="3"/><rect x="8" y="4.5" width="5" height="5" rx="1.5"/></symbol>' +
    '<symbol id="i-stand" viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="13" rx="1.5"/><path d="M6 15h12M12 15v5M7 21h10"/></symbol>' +
    '<symbol id="i-mouse" viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v3"/></symbol>' +
    '<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5.5 9.5V21h13V9.5M10 21v-6h4v6"/></symbol>' +
    '<symbol id="i-store" viewBox="0 0 24 24"><path d="M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8M10 21v-5h4v5"/></symbol>' +
    '<symbol id="i-card" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></symbol>' +
    '</svg>';

  function navItems() {
    return CAT_ORDER.map(function (k) { return [k, CATS[k].short || CATS[k].name, CATS[k].icon, CATS[k].img]; });
  }

  /* עיגולי המחלקות: אותם עיגולים בדף הבית ובשאר הדפים */
  function roundHtml(active) {
    return [['', 'כל המחלקות', '', '']].concat(navItems(), hasDeals() ? [['deals', 'מבצעים', 'i-bolt', 'img/cat-deals.webp']] : []).map(function (n) {
      return '<li><a href="' + (n[0] ? catUrl(n[0]) : 'index.html#departments') + '"' + (n[0] && n[0] === active ? ' aria-current="page"' : '') + '>' +
        (n[3] ? '<span class="ic photo"><img src="' + n[3] + '" alt="" width="78" height="78" loading="lazy" decoding="async"></span>' : '<span class="ic"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg></span>') + n[1] + '</a></li>';
    }).join('');
  }
  /* המחלקות לפי קבוצות: [שם הקבוצה, מחלקות שיש בהן מוצרים] */
  function groups() {
    return GROUPS.map(function (g) { return [g[0], g[1].filter(function (c) { return CAT_ORDER.indexOf(c) > -1; })]; }).filter(function (g) { return g[1].length; });
  }
  function drawerHtml(active) {
    var svc = function (u, ic, t) { return '<a href="' + u + '"><svg class="i" style="color:var(--brand)"><use href="#' + ic + '"/></svg>' + t + '</a>'; };
    return groups().map(function (g) {
      return '<h2 class="dr-h">' + g[0] + '</h2><div class="dr-g">' + g[1].map(function (c) {
        return '<a href="' + catUrl(c) + '"' + (c === active ? ' aria-current="page"' : '') + '><img src="' + CATS[c].img + '" alt="" width="44" height="44" loading="lazy" decoding="async"><span>' + (CATS[c].short || CATS[c].name) + '</span></a>';
      }).join('') + '</div>';
    }).join('') + '<h2 class="dr-h">שירותים ומידע</h2>' +
      (hasDeals() ? svc(catUrl('deals'), 'i-bolt', 'מבצעים') : '') + svc('repair.html', 'i-tools', 'מעבדת תיקונים') + svc('hadran.html', 'i-shield', 'סינון הדרן ואפוד') + svc('filter.html', 'i-shield', 'בפיקוח המכשיר') +
      '<a href="index.html#faq">שאלות נפוצות</a><a href="index.html#contact">יצירת קשר</a>';
  }

  function header(active) {
    return SPRITE +
      '<a class="skip" href="#main">דלג לתוכן הראשי</a>' +
      '<header class="site"><div class="wrap head-row">' +
      '<button class="icon-btn burger" type="button" aria-label="פתיחת תפריט" data-open-menu><svg class="i"><use href="#i-menu"/></svg></button>' +
      '<a class="logo" href="index.html" aria-label="המכשיר – לעמוד הבית"><img src="img/logo-light.webp" alt="המכשיר – הבית לסלולר ומחשבים" width="360" height="175"></a>' +
      '<div class="search" role="search"><label class="sr" for="q">חיפוש מוצרים</label><input id="q" type="search" role="combobox" aria-autocomplete="list" placeholder="מה מחפשים? אייפון, מטען, נוקיה…" autocomplete="off" aria-controls="suggest" aria-expanded="false"><svg class="i"><use href="#i-search"/></svg><div class="suggest" id="suggest" role="listbox" aria-label="תוצאות חיפוש"></div></div>' +
      '<div class="head-actions"><a class="icon-btn" href="tel:0507779355" aria-label="התקשרו אלינו 050-777-9355"><svg class="i"><use href="#i-call"/></svg><span class="lbl ltr">050-777-9355</span></a>' +
      '<button class="icon-btn" type="button" data-cart><svg class="i"><use href="#i-cart"/></svg><span class="lbl">הסל</span><span class="cart-count" id="cartCount" aria-live="polite">0</span></button></div>' +
      '</div></header>' +
      '<nav class="cats-round" aria-label="קטגוריות"><div class="wrap"><ul>' + roundHtml(active) + '</ul></div></nav>' +
      '<div class="drawer" id="drawer" aria-hidden="true"><div class="shade" data-close-menu></div><div class="panel" role="dialog" aria-label="תפריט"><button class="close" type="button" aria-label="סגירת תפריט" data-close-menu>✕</button><div style="clear:both;height:8px"></div>' +
      drawerHtml(active) + '</div></div>';
  }

  function footer() {
    return '<footer><div class="wrap cols">' +
      '<div><a class="logo" href="index.html"><img src="img/logo-dark.webp" alt="המכשיר" width="360" height="175" loading="lazy"></a><p style="font-size:14px;margin:12px 0 0">הבית לסלולר ומחשבים באשקלון. מכירה, תיקון, אביזרים, ניוד קווים וסינון תוכן.</p><p style="font-size:13px;margin:10px 0 0">🕯️ האתר שומר שבת. בשבת ובחג לא מטפלים בהזמנות.</p><p style="font-size:13px;margin:10px 0 0">התמונות באתר להמחשה בלבד ואינן מחייבות. הדגם והמפרט שבדף המוצר הם הקובעים. הופעת מוצר באתר אינה התחייבות שהוא במלאי, וההזמנה סופית רק אחרי שנאשר אותה. <a class="ul" href="terms.html#order">פרטים בתקנון</a></p></div>' +
      '<div><h2 class="fh">מחלקות</h2><ul class="f-cats">' + navItems().map(function (n) { return '<li><a href="' + catUrl(n[0]) + '">' + n[1] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h2 class="fh">מידע</h2><ul><li><a href="terms.html">תקנון האתר</a></li><li><a href="terms.html#returns">החזרות ומדיניות ביטול</a></li><li><a href="terms.html#warranty">אחריות</a></li><li><a href="privacy.html">מדיניות פרטיות</a></li><li><a href="accessibility.html">הצהרת נגישות</a></li><li><a href="index.html#faq">שאלות נפוצות</a></li><li><a href="repair.html">מעבדת תיקונים</a></li><li><a href="plans.html">כרטיסי סים וחיבור לחברות התקשורת</a></li><li class="lang-row"><a href="sim-ru.html" lang="ru" hreflang="ru">Русский</a><a href="sim-th.html" lang="th" hreflang="th">ไทย</a><a href="sim-en.html" lang="en" hreflang="en">English</a><a href="sim-fr.html" lang="fr" hreflang="fr">Français</a><a href="sim-ar.html" lang="ar" hreflang="ar">العربية</a></li><li><a href="guides.html">מדריכי קנייה</a></li><li><a href="hadran.html">הדרן ואפוד (משווק מורשה של הדרן)</a></li><li><a href="kosherplay.html">סינון כשר פליי</a></li><li><a href="filter.html">בפיקוח המכשיר</a></li><li><a href="store.html">תצוגה מהחנות</a></li></ul></div>' +
      '<div><h2 class="fh" id="contact">יצירת קשר</h2><ul><li>📍 הרצל 36, אשקלון (ליד בניין גור) · <a class="ul" href="https://waze.com/ul/hsv8s5h2gv" target="_blank" rel="noopener">ניווט ב־Waze</a></li><li>📞 <a class="ltr" href="tel:0507779355">050-777-9355</a></li><li>✉️ <a class="ltr" href="mailto:hamachsir@gmail.com">hamachsir@gmail.com</a></li><li>🕘 שעות פתיחה: א׳–ה׳ 10:30–18:00 (ג׳ עד 15:00) · ו׳ 10:30–12:30 · שבת סגור</li></ul>' +
      '<div class="pay"><span>מזומן</span><span>אשראי</span><span>תשלומים</span></div></div>' +
      '</div><div class="bottom"><span>© המכשיר – הבית לסלולר ומחשבים · <a href="cancel.html"><b>ביטול עסקה</b></a> · <a href="accessibility.html">נגישות</a></span><span>הרצל 36, אשקלון · <a class="ltr" href="tel:0507779355">050-777-9355</a></span></div></footer>' +
      '<button class="wa-float" type="button" aria-label="שליחת הודעה בוואטסאפ" data-wa="general"><svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3z"/></svg></button>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
  }

  /* ---------- שורה שזזה לבד (העיגולים) ----------
     משכפלת את הפריטים כדי שהתנועה תהיה רציפה, ועוצרת כשהעכבר עליה, כשנוגעים בה או כשמנווטים במקלדת */
  function autoRow(ul) {
    if (ul.dataset.auto) return; ul.dataset.auto = '1';
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var items = [].slice.call(ul.children);
    items.forEach(function (li) { var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; a.removeAttribute('aria-current'); }); ul.appendChild(c); });
    ul.classList.add('moving');
    var paused = false, resumeT, pos = 0, last = 0, SPEED = 22; /* מהירות: פיקסלים לשנייה */
    var n = items.length;
    function half() { return Math.abs(ul.children[n].getBoundingClientRect().left - ul.children[0].getBoundingClientRect().left) || ul.scrollWidth / 2; }
    function step(t) {
      var dt = last ? Math.min(t - last, 50) : 16; last = t;
      if (!paused && !document.documentElement.classList.contains('a11y-still')) {
        pos += SPEED * dt / 1000;
        if (pos >= half()) pos -= half();
        ul.scrollLeft = getComputedStyle(ul).direction === 'rtl' ? -pos : pos;
      } else pos = Math.abs(ul.scrollLeft) % half();
      requestAnimationFrame(step);
    }
    function pause() { paused = true; clearTimeout(resumeT); }
    function resumeLater(ms) { clearTimeout(resumeT); resumeT = setTimeout(function () { paused = false; }, ms); }
    ul.addEventListener('mouseenter', pause);
    ul.addEventListener('mouseleave', function () { if (!ul.classList.contains('dragging')) resumeLater(1500); });
    ul.addEventListener('touchstart', pause, { passive: true });
    ul.addEventListener('touchend', function () { resumeLater(2500); }, { passive: true });
    ul.addEventListener('focusin', pause);
    ul.addEventListener('focusout', function () { resumeLater(1000); });

    /* ----- הזזה ידנית: גרירה בעכבר, גלגלת וחיצים ----- */
    var sgn = getComputedStyle(ul).direction === 'rtl' ? -1 : 1;
    function setPos(v) { var H = half(); pos = ((v % H) + H) % H; ul.scrollLeft = sgn * pos; }
    function getPos() { return Math.abs(ul.scrollLeft); }

    /* גרירה בעכבר */
    var drag = null, moved = false, vel = 0, lastX = 0, lastT = 0, glide = 0;
    ul.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      e.preventDefault();                       /* בלי סימון טקסט ובלי גרירת תמונה */
      cancelAnimationFrame(glide);
      pause(); drag = { x: e.clientX, p: getPos() }; moved = false; vel = 0; lastX = e.clientX; lastT = performance.now();
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 4) { moved = true; ul.classList.add('dragging'); }
      if (moved) {
        setPos(drag.p - sgn * dx);              /* התוכן זז יחד עם העכבר */
        var now = performance.now(), dt = Math.max(1, now - lastT);
        vel = 0.8 * ((e.clientX - lastX) / dt) + 0.2 * vel; lastX = e.clientX; lastT = now;
      }
    });
    window.addEventListener('pointerup', function () {
      if (!drag) return; drag = null; ul.classList.remove('dragging');
      /* המשך תנועה רך אחרי שעוזבים (כמו בטלפון) */
      var v = -sgn * vel * 16, prevT = 0;
      function coast(t) {
        if (prevT) { var f = Math.min(3, (t - prevT) / 16); setPos(getPos() + v * f); v *= Math.pow(0.93, f); }
        prevT = t;
        if (Math.abs(v) > 0.3) glide = requestAnimationFrame(coast);
      }
      if (moved && Math.abs(v) > 1) glide = requestAnimationFrame(coast);
      if (!ul.matches(':hover')) resumeLater(2500);
    });
    /* אחרי גרירה – לא לפתוח בטעות את הקטגוריה */
    ul.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    ul.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* גלגלת העכבר מזיזה את השורה לצדדים */
    ul.addEventListener('wheel', function (e) {
      var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      e.preventDefault(); pause(); setPos(getPos() + d);
      resumeLater(2500);
    }, { passive: false });

    /* חיצים בצדדים (במחשב) */
    var box = ul.parentNode;
    box.classList.add('row-box');
    function slide(dir) {
      pause();
      var from = getPos(), to = from + dir * 280, t0 = null;
      function an(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 350); k = 1 - Math.pow(1 - k, 3); setPos(from + (to - from) * k); if (k < 1) requestAnimationFrame(an); }
      requestAnimationFrame(an);
      resumeLater(3000);
    }
    var prev = document.createElement('button'), next = document.createElement('button');
    prev.type = next.type = 'button';
    prev.className = 'row-arrow prev'; next.className = 'row-arrow next';
    prev.setAttribute('aria-label', 'לקטגוריות הקודמות'); next.setAttribute('aria-label', 'לקטגוריות הבאות');
    prev.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
    next.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
    prev.addEventListener('click', function () { slide(-1); });
    next.addEventListener('click', function () { slide(1); });
    box.appendChild(prev); box.appendChild(next);

    requestAnimationFrame(step);
  }

  /* ---------- יישור תמונות מוצר ----------
     כל תמונה מגיעה עם כמות אחרת של רקע לבן מסביב, ולכן מכשירים נראו בגדלים שונים.
     כשתמונה נטענת, מוצאים איפה המכשיר עצמו נמצא בתוכה ומגדילים/ממרכזים אותו
     כך שכל המכשירים יתפסו בערך אותו חלק מהמסגרת. */
  var FIT = {}, FILL = 0.8;
  function bbox(img) {
    var N = 120, w = img.naturalWidth, h = img.naturalHeight, k = N / Math.max(w, h);
    var cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(h * k));
    var c = document.createElement('canvas'); c.width = cw; c.height = ch;
    var x = c.getContext('2d'); x.drawImage(img, 0, 0, cw, ch);
    var d; try { d = x.getImageData(0, 0, cw, ch).data; } catch (e) { return null; }
    var minX = cw, minY = ch, maxX = -1, maxY = -1;
    for (var y = 0; y < ch; y++) for (var i = 0; i < cw; i++) {
      var o = (y * cw + i) * 4, a = d[o + 3];
      if (a > 20 && !(d[o] > 232 && d[o + 1] > 232 && d[o + 2] > 232)) {
        if (i < minX) minX = i; if (i > maxX) maxX = i; if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
    if (maxX < 0) return null;
    return { x: minX / cw, y: minY / ch, w: (maxX - minX + 1) / cw, h: (maxY - minY + 1) / ch, iw: w, ih: h };
  }
  function fitImg(img) {
    if (!img.naturalWidth) return;
    var b = FIT[img.src] || (FIT[img.src] = bbox(img));
    if (!b) { img.classList.add('fitted'); return; }
    /* תמונה עם רקע עד הקצוות: מוצגת שלמה וממורכזת, עם פינות מעוגלות, באותו גודל כמו כל השאר */
    var edge = b.w > 0.94 && b.h > 0.94;
    var inCard = !!img.closest('.card, .hot-card');
    /* הגודל שבו המכשיר יוצג, ביחס למסגרת הריבועית */
    var bw = b.w * b.iw, bh = b.h * b.ih, s = FILL / Math.max(bw, bh);       /* s: כמה חלקים של המסגרת לכל פיקסל */
    var W = b.iw * s, H = b.ih * s;
    var L = 0.5 - s * (b.x + b.w / 2) * b.iw, T = 0.5 - s * (b.y + b.h / 2) * b.ih;
    if (inCard) T += 0.03;   /* קצת למטה, כדי לא להיתקע בתגיות שבפינה */
    img.style.cssText = 'position:absolute;object-fit:fill;max-width:none;width:' + (W * 100) + '%;height:' + (H * 100) + '%;left:' + (L * 100) + '%;top:' + (T * 100) + '%' + (edge ? ';border-radius:10px' : '');
    img.classList.add('fitted');
    if (edge) img.classList.add('edge');
  }
  document.addEventListener('load', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.classList.contains('real')) fitImg(t); }, true);
  function fitAll() { document.querySelectorAll('img.real').forEach(function (im) { if (im.complete) fitImg(im); }); }

  /* ---------- הודעה קופצת ---------- */
  var tt;
  function toast(m) { var t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('show'); }, 2600); }

  /* ---------- סל (נשמר בדפדפן; ההזמנה נשלחת לחנות בוואטסאפ) ---------- */
  var cart = 0;
  function cartCount() { return cartItems().reduce(function (s, x) { return s + (x.gone ? 0 : x.qty); }, 0); }
  function setCart(n) { cart = n; var el = document.getElementById('cartCount'); if (el) { el.textContent = n; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } try { localStorage.setItem('hm-cart', String(n)); } catch (e) {} }
  /* פריטי הסל: נשמרים בדפדפן כדי שדף הסל יוכל להציג אותם.
     מה שנשמר בדפדפן יכול להיות ישן או פגום, ולכן השם, הזמינות ומחיר הבסיס נלקחים תמיד מהקטלוג:
     base = מחיר המוצר כשנוסף לסל, p = base ועוד התוספות שנבחרו */
  var MAX_QTY = 10;
  function cartItems() {
    var raw; try { raw = JSON.parse(localStorage.getItem('hm-cart-items') || '[]'); } catch (e) { return []; }
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (x) { return x && typeof x === 'object' && x.id != null && x.n; }).map(function (x) {
      var p = byId(x.id), base = x.base != null ? +x.base : p ? p.p : 0, extra = Math.max(0, (+x.p || 0) - (base || 0));
      return {
        id: +x.id, n: p ? p.n : String(x.n), base: p ? p.p : base, p: (p ? p.p : base) + extra,
        qty: Math.min(MAX_QTY, Math.max(1, Math.round(+x.qty) || 1)),
        opts: Array.isArray(x.opts) ? x.opts.map(String) : [], t: x.t, col: x.col,
        gone: !p || !!p.out   /* הוסר מהאתר או אזל: לא נשלח בהזמנה */
      };
    });
  }
  /* אותו מוצר עם אותן בחירות = שורה אחת בסל. לחיצה כפולה מהירה נחשבת לחיצה אחת */
  function itemKey(x) { return x.id + '|' + (x.opts || []).join('|'); }
  var lastAdd = { key: '', at: 0 };
  function addToCart(item) {
    var key = itemKey(item), now = Date.now();
    if (lastAdd.key === key && now - lastAdd.at < 600) return;
    lastAdd = { key: key, at: now };
    var items = cartItems(), same = items.filter(function (x) { return itemKey(x) === key; })[0];
    if (same) { same.qty = Math.min(MAX_QTY, same.qty + (item.qty || 1)); same.p = item.p; same.base = item.base; }
    else items.push(item);
    saveItems(items);
  }

  /* ---------- חיפוש ----------
     כל מילה בחיפוש צריכה להופיע איפשהו (שם, מותג בעברית או באנגלית, קטגוריה, דגמים).
     אם אין אף תוצאה, מחפשים גם בתיאור ובמפרט */
  var HEB = { Nokia: 'נוקיה', Xiaomi: 'שיאומי שאומי קין', Apple: 'אפל אייפון', Samsung: 'סמסונג גלקסי', QLYX: 'קליקס', Escolls: 'אסקולס', SanDisk: 'סנדיסק', Anker: 'אנקר', JBL: 'גי בי אל' };
  /* כתיבים שונים של אותה מילה. פועל גם על החיפוש וגם על שם המוצר, כדי ששניהם ייפגשו */
  var SPELL = [
    [/["'׳״`’]/g, ''], [/־/g, ' '],
    [/([א-ת])(\d)/g, '$1 $2'],
    [/בלוטות|בלו טוס/g, 'בלוטוס'], [/זכרון/g, 'זיכרון'], [/אזני/g, 'אוזני'], [/תומכי(ם)?/g, 'תומך'],
    [/(type|טייפ)[ -]?(c|סי)(?![a-zא-ת])|usb c(?![a-z])/g, 'usb-c'],
    [/פאוור ?בנק|power ?bank/g, 'סוללה ניידת'], [/דיסק ?און ?קי|דיסקונקי|דיסק ?קי/g, 'דיסק און קי'],
    [/איירפודס|אירפודס|airpods/g, 'אוזניות אלחוטיות'], [/גי?י בי אל/g, 'jbl'], [/לפטופ/g, 'מחשב נייד'],
    [/פלאפון|סלולרי/g, 'טלפון'], [/אייפונים/g, 'אייפון'], [/אי?יפון/g, 'iphone '], [/סמסונג/g, 'samsung'], [/גלקסי/g, 'galaxy'],
    [/(^|\s)פרו(?![א-ת])/g, '$1pro'], [/(^|\s)מקס(?![א-ת])/g, '$1max'], [/(^|\s)אולטרה(?![א-ת])/g, '$1ultra'],
    [/(^|\s)פלוס(?![א-ת])/g, '$1plus'], [/(^|\s)פולד(?![א-ת])/g, '$1fold'], [/(^|\s)פליפ(?![א-ת])/g, '$1flip'], [/(^|\s)באדס(?![א-ת])/g, '$1buds'],
    [/(^|\s)[ולהב]+(?=(iphone|samsung|galaxy|usb-c|jbl)(?![a-z]))/g, '$1'],
    /* שמות של יצרנים ודגמים כמו שאומרים או טועים בהם */
    [/שיומי|שיאמי|שאומי|שיואמי|xiomi|xaomi/g, 'שיאומי'], [/(^|\s)(צין|קווין|דואוקין|duoqin)(?![א-תa-z])/g, '$1קין'], [/נוקיא(?![א-ת])|נוקייה|nokya/g, 'נוקיה'],
    [/סאמסונג|samsong/g, 'samsung'], [/גלאקסי|galxy/g, 'galaxy'], [/קיוליקס|קליקס|qlix/g, 'qlyx'], [/אסקול[סז]|escols/g, 'escolls'], [/סייקלון|ציקלון/g, 'cyclone'], [/המילטון|hamilton/g, 'hemilton'],
    [/פי?רסט ?פון/g, 'first phone'], [/ז[די] טי אי/g, 'zte'], [/(^|\s)זד(?=\s)/g, '$1z'],
    /* אות שאומרים בקול לפני מספר: "אף 22" הוא F22, "איי 57" הוא A57 */
    [/(^|\s)אף (?=\d)/g, '$1f'], [/(^|\s)איי? (?=\d)/g, '$1a'], [/(^|\s)אס (?=\d)/g, '$1s'], [/(^|\s)ג(יי?)? (?=\d)/g, '$1j'], [/(^|\s)קיי (?=\d)/g, '$1k'], [/(^|\s)קיו (?=\d)/g, '$1q'], [/(^|\s)א[יק]?קס (?=\d)/g, '$1x'],
    [/(^|\s)([a-z])[ -](?=\d)/g, '$1$2'],
    [/(fold|flip|buds) (?=\d)/g, '$1']
  ];
  function norm(s) { s = String(s).toLowerCase(); SPELL.forEach(function (r) { s = s.replace(r[0], r[1]); }); return s; }
  function words(q) { return norm(q).split(/\s+/).filter(Boolean); }
  function hay(x) {
    return x._h || (x._h = norm(x.n + ' ' + heName(x) + ' ' + x.b + ' ' + (HEB[x.b] || '') + ' ' + CATS[x.c].name + (ACC[x.c] ? ' אביזרים' : ' טלפון') + ' ' + (x.s || '') +
      (x.c === 'cables' && /אייפון/.test(x.n + x.s) ? ' לייטנינג' : '') + ' ' + (x.models || []).join(' ')));
  }
  /* מספר שלם ("16" הוא לא 160 ולא 16GB), ומילה עברית קצרה רק בתחילת מילה ("סים" הוא לא "כרטיסים") */
  function has(h, w) {
    if (/^\d{2,}$/.test(w)) return new RegExp('(^|\\D)' + w + '(?!\\d|\\s?[gt]b)').test(h);
    if (/^[א-ת]{2,3}$/.test(w)) return new RegExp('(^|[^א-ת])[ולהבמ]?' + w).test(h);
    return h.indexOf(w) > -1;
  }
  function match(x, q) { var h = hay(x); return words(q).every(function (w) { return has(h, w); }); }
  /* קודם מוצר שהמילים בשם שלו, ובשוויון קודם מכשיר ואחר כך אביזר. בחיפוש "כשר": קודם מכשיר עם אישור */
  function search(q) {
    var ws = words(q); if (!ws.length) return [];
    var res = PRODUCTS.filter(function (x) { return match(x, q); });
    if (!res.length) res = PRODUCTS.filter(function (x) {
      var d = x.d || {}, h = hay(x) + ' ' + norm((d.desc || '') + ' ' + (d.features || []).join(' '));
      return ws.every(function (w) { return has(h, w); });
    });
    var kosher = ws.indexOf('כשר') > -1 && !/תומ/.test(q);
    function score(x) {
      var n = norm(x.n + ' ' + x.b);
      return ws.filter(function (w) { return has(n, w); }).length * 4 + (isDevice(x) ? 2 : 0) + (kosher && x.c === 'kosher' ? 40 : 0) - (x.out ? 1 : 0);
    }
    return res.map(function (x, i) { return { x: x, i: i, s: score(x) }; }).sort(function (a, b) { return b.s - a.s || a.x.rank - b.x.rank || a.i - b.i; }).map(function (r) { return r.x; });
  }
  /* שירותים של החנות שמחפשים כמו מוצר */
  var SERVICES = [
    { rx: /איזה|מתאים|לבחור|עזרה/, n: 'איזה מכשיר מתאים לי?', u: 'find.html', ic: 'i-search' },
    { rx: /תיקו|לתקן|מעבדה|שבור|החלפת (מסך|סוללה)/, n: 'תיקונים במעבדה של החנות', u: 'repair.html', ic: 'i-tools' },
    /* מי שכותב בשפה אחרת מגיע לדף בשפה שלו (tools/langs.js) */
    { rx: /[\u0400-\u04FF]/, n: 'Сим-карты, телефоны, ремонт', u: 'sim-ru.html', ic: 'i-sim' },
    { rx: /[\u0E00-\u0E7F]/, n: 'ซิมการ์ด โทรศัพท์ ซ่อมมือถือ', u: 'sim-th.html', ic: 'i-sim' },
    { rx: /[\u0600-\u06FF]/, n: 'شرائح SIM، هواتف، تصليح', u: 'sim-ar.html', ic: 'i-sim' },
    { rx: /(^|\s)(carte sim|forfait|pr[ée]pay[ée]e?)(?!\S)/i, n: 'Cartes SIM et lignes mobiles', u: 'sim-fr.html', ic: 'i-sim' },
    { rx: /(^|\s)(sim|sims|sim cards?|prepaid|talkman|phone line)(?!\S)/i, n: 'SIM cards and phone lines', u: 'sim-en.html', ic: 'i-sim' },
    { rx: /ניוד|לנייד|חביל(ה|ת|ות)|תקשורת|טוקמ[ןנ]|תשלום מראש|(^|\s)(סים|סימים|קו|קווים)(?!\S)/, n: 'חיבור לחברות התקשורת וניוד קו', u: 'plans.html', ic: 'i-sim' },
    { rx: /סינו|לסנן|פיקוח/, n: 'הסינון של המכשיר, גם לאייפון', u: 'filter.html', ic: 'i-shield' },
    { rx: /פליי/, n: 'סינון כשר פליי', u: 'kosherplay.html', ic: 'i-shield' },
    { rx: /סינו|לסנן|הדרן|אפוד/, n: 'סינון הדרן ואפוד', u: 'hadran.html', ic: 'i-shield' }
  ];
  function services(q) { return SERVICES.filter(function (s) { return s.rx.test(q); }); }
  function suggestHtml(v) {
    var out = services(v).map(function (s) { return '<a href="' + s.u + '" role="option"><span class="th"><svg class="i" aria-hidden="true"><use href="#' + s.ic + '"/></svg></span><span><span class="nm">' + s.n + '</span><br><span class="pr">שירות של החנות</span></span></a>'; })
      .concat(search(v).map(function (x) { return '<a href="' + prodUrl(x) + '" data-product="' + x.id + '" role="option"><span class="th">' + pic1(x) + '</span><span><span class="nm">' + esc(x.n) + '</span><br><span class="pr">' + (x.from && x.priced ? 'החל מ־' : '') + nis(x.p, x.priced) + '</span></span></a>'; })).slice(0, 6);
    return out.join('') || '<a href="#" role="option" data-wa="general"><span>לא נמצאו מוצרים. אפשר לשאול אותנו בוואטסאפ</span></a>';
  }
  /* תיבת החיפוש: אותו קוד בדף הבית ובשאר הדפים */
  function initSearch() {
    var q = document.getElementById('q'), sg = document.getElementById('suggest');
    function close() { sg.classList.remove('open'); q.setAttribute('aria-expanded', 'false'); }
    q.addEventListener('input', function () {
      var v = q.value.trim(); if (!v) { close(); return; }
      sg.innerHTML = suggestHtml(v); sg.classList.add('open'); q.setAttribute('aria-expanded', 'true');
    });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Enter' && q.value.trim()) location.href = 'category.html?q=' + encodeURIComponent(q.value.trim());
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search')) close(); });
  }

  /* ---------- חלונות (סל, תפריט, "נוסף לסל") ----------
     בזמן שחלון פתוח מקש Tab נשאר בתוכו, ובסגירה המיקוד חוזר לכפתור שפתח אותו */
  var dlgs = [];
  function openDlg(el, focusEl) {
    if (!el.classList.contains('open')) dlgs.push({ el: el, back: document.activeElement });
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
    if (focusEl) focusEl.focus();
  }
  function closeDlg(el) {
    if (!el || !el.classList.contains('open')) return;
    el.classList.remove('open'); el.setAttribute('aria-hidden', 'true');
    var d = dlgs.filter(function (x) { return x.el === el; })[0];
    dlgs = dlgs.filter(function (x) { return x.el !== el; });
    if (d && d.back && document.contains(d.back)) d.back.focus();
  }
  document.addEventListener('keydown', function (e) {
    var d = dlgs[dlgs.length - 1]; if (!d) return;
    if (e.key === 'Escape') { closeDlg(d.el); return; }
    if (e.key !== 'Tab') return;
    var f = [].filter.call(d.el.querySelectorAll('a[href],button,input,select,textarea'), function (n) { return !n.disabled && n.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1], cur = document.activeElement, inside = d.el.contains(cur);
    if (e.shiftKey && (cur === first || !inside)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (cur === last || !inside)) { e.preventDefault(); first.focus(); }
  });
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === +id) return PRODUCTS[i]; return null; }


  /* ---------- וואטסאפ ---------- */
  var WA_NUM = '972507779355';
  var WA_TEXT = {
    general: 'שלום, הגעתי מהאתר ואשמח לעזרה',
    repair: 'שלום, אשמח לתאם תיקון למכשיר',
    sim: 'שלום, אשמח לתאם ניוד קו',
    prepaid: 'שלום, אשמח לשאול על סים בתשלום מראש (טוקמן)',
    filter: 'שלום, אשמח להתייעץ לגבי סינון למכשיר',
    'kp-basic': 'שלום, אשמח להזמין כשר פליי בסיסי (וואטסאפ ווייז בלבד)',
    'kp-android': 'שלום, אשמח להזמין כשר פליי – חנות מלאה לאנדרואיד',
    'kp-browser': 'שלום, אשמח להזמין כשר פליי – סינון לאנדרואיד עם דפדפן מסונן',
    'kp-apple': 'שלום, אשמח להזמין כשר פליי – סינון למכשיר אפל',
    'kp-pc': 'שלום, אשמח להזמין כשר פליי – סינון למחשב',
    'hadran-full': 'שלום, אשמח להזמין הדרן – מערכת הגנה מלאה',
    'hadran-wmx': 'שלום, אשמח להזמין הדרן – וויז מייל מורחב',
    'hadran-wm': 'שלום, אשמח להזמין הדרן – וויז מייל',
    'hadran-w': 'שלום, אשמח להזמין הדרן – וויז בלבד',
    'efod-basic': 'שלום, אשמח להזמין אפוד בסיסי',
    'efod-full': 'שלום, אשמח להזמין אפוד מלא',
    myfilter: 'שלום, אשמח להזמין את הסינון של המכשיר'
  };
  function wa(text) {
    var url = 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(text);
    /* עם 'noopener' הדפדפן תמיד מחזיר null, וגם הדף של האתר היה עובר לוואטסאפ */
    var w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
  }

  /* ---------- הזמנה מהירה ----------
     טופס קצר שפותח הודעת וואטסאפ מוכנה. שום דבר לא נשמר באתר או בשרת.
     o.id = מוצר מהקטלוג (בלי מוצר: הלקוח כותב מה הוא מחפש), o.opts = מה שנבחר בדף המוצר, o.qty, o.price */
  var QFILTERS = ['בלי סינון', 'כשר פליי בסיסי, וואטסאפ ווייז בלבד (חינם בקניית מכשיר)', 'כשר פליי, חנות מלאה (150 ₪ לשנה)', 'בפיקוח המכשיר', 'הדרן', 'אפוד', 'רוצים ייעוץ'];
  /* סינון שמשלמים עליו בנפרד: ההסבר מופיע בדף המוצר, בסל ובהודעת ההזמנה */
  var FILTER_PAY = [
    [/פליי, חנות מלאה/, '150 ₪ לשנה'],
    [/בפיקוח המכשיר/, '35 ₪ לחודש, והתקנה חד־פעמית בחנות 80 ₪'],
    [/הדרן/, 'צריבה חד־פעמית 200 ₪, ותשלום חודשי לפי המסלול'],
    [/אפוד/, 'תשלום לפי המסלול']
  ];
  function filterPay(t) { var r = FILTER_PAY.filter(function (f) { return f[0].test(t || ''); })[0]; return r ? 'הסינון בתשלום נפרד: ' + r[1] : ''; }
  function optsPay(opts) { return filterPay((opts || []).filter(function (t) { return /^סינון:/.test(t); })[0]); }
  var quick = null, quickSent = 0;
  function quickBox() {
    var el = document.getElementById('quickBox'); if (el) return el;
    el = document.createElement('div');
    el.id = 'quickBox'; el.className = 'added cart-box'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="shade" data-close-quick></div><div class="box" role="dialog" aria-modal="true" aria-labelledby="quickH"><button class="cart-x" type="button" aria-label="סגירה" data-close-quick>✕</button>' +
      '<h2 id="quickH">הזמנה מהירה בוואטסאפ</h2><form class="cart-form" id="quickForm" novalidate></form></div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) { if (e.target.closest('[data-close-quick]')) closeDlg(el); });
    el.addEventListener('submit', function (e) { e.preventDefault(); sendQuick(); });
    el.addEventListener('change', function (e) { if (e.target.id === 'qFilt') document.getElementById('qPay').textContent = filterPay(e.target.value); });
    el.addEventListener('input', function (e) { var m = document.getElementById(e.target.id + 'Err'); if (m) { m.hidden = true; e.target.removeAttribute('aria-invalid'); } });
    return el;
  }
  function openQuick(o) {
    var el = quickBox(), x = o.id ? byId(o.id) : null, opts = o.opts || [];
    quick = { x: x, opts: opts, qty: o.qty || 1, price: o.price || 0, needFilter: !!x && (x.c === 'phones' || x.c === 'iphone') && !opts.some(function (t) { return /^סינון:/.test(t); }) };
    function field(id, label, extra, err) { return '<label for="' + id + '">' + label + '</label><input id="' + id + '" type="text" ' + extra + (err ? ' aria-describedby="' + id + 'Err"><small class="cart-err" id="' + id + 'Err" role="alert" hidden>' + err + '</small>' : '>'); }
    document.getElementById('quickForm').innerHTML =
      (x ? '<p class="qp"><b>' + esc(x.n) + (quick.qty > 1 ? ' × ' + quick.qty : '') + '</b>' + (opts.length ? '<small>' + esc(opts.join(' · ')) + '</small>' : '') + (optsPay(opts) ? '<small>' + optsPay(opts) + '</small>' : '') + (quick.price ? nis(quick.price, true) : '') + '</p>' : field('qProd', 'מה אתם מחפשים?', 'maxlength="100"', 'כתבו שם של מוצר או מה אתם צריכים.')) +
      field('qName', 'שם', 'maxlength="60" autocomplete="name"', 'כתבו שם, כדי שנדע למי לחזור.') +
      field('qTel', 'טלפון <small>רק אם שונה מהוואטסאפ</small>', 'maxlength="20" inputmode="tel" autocomplete="tel"', 'מספר הטלפון לא נראה תקין.') +
      (quick.needFilter ? '<label for="qFilt">סינון למכשיר</label><select id="qFilt" class="model-sel">' + QFILTERS.filter(function (f) { return x.c !== 'iphone' || !/כו?שר פליי|הדרן|אפוד/.test(f); }).map(function (f) { return '<option' + (f === o.filter ? ' selected' : '') + '>' + f + '</option>'; }).join('') + '</select><small class="q-pay" id="qPay" aria-live="polite">' + filterPay(o.filter) + '</small>' : '') +
      '<label for="qMore">הערות <small>' + (x && !o.page ? 'דגם, צבע, גרסה או כמות' : 'לא חובה') + '</small></label><textarea id="qMore" rows="2" maxlength="300"></textarea>' +
      '<button class="btn wa" type="submit">פתיחת ההודעה בוואטסאפ</button><p class="cart-note">ההודעה מוכנה, ונשאר רק ללחוץ על שליחה בוואטסאפ. זו בקשה בלי חיוב, והיא לא נשמרת באתר.</p>';
    openDlg(el, el.querySelector(x ? '#qName' : '#qProd'));
  }
  function sendQuick() {
    function v(id) { var i = document.getElementById(id); return i ? i.value.trim().replace(/\s+/g, ' ') : ''; }
    var bad = [];
    function need(id, ok) { if (ok) return; var i = document.getElementById(id); i.setAttribute('aria-invalid', 'true'); document.getElementById(id + 'Err').hidden = false; bad.push(i); }
    if (!quick.x) need('qProd', v('qProd'));
    need('qName', v('qName'));
    need('qTel', !v('qTel') || /^\+?[\d\s-]{9,}$/.test(v('qTel')));
    if (bad.length) { bad[0].focus(); return; }
    if (Date.now() - quickSent < 3000) return;   /* לחיצה כפולה שולחת פעם אחת */
    quickSent = Date.now();
    var x = quick.x, lines = [x ? 'שלום, אשמח להזמין מהאתר:' : 'שלום, אני מחפש/ת מוצר:', 'מוצר: ' + (x ? x.n + (quick.qty > 1 ? ' × ' + quick.qty : '') : v('qProd'))];
    if (quick.opts.length) lines.push('בחירה: ' + quick.opts.join(', '));
    if (quick.price) lines.push('מחיר לפי האתר: ₪' + quick.price.toLocaleString('en-US'));
    if (quick.needFilter) lines.push('סינון: ' + v('qFilt'));
    var pay = quick.needFilter ? filterPay(v('qFilt')) : optsPay(quick.opts);
    if (pay) lines.push(pay);
    lines.push('שם: ' + v('qName'));
    if (v('qTel')) lines.push('טלפון: ' + v('qTel'));
    if (v('qMore')) lines.push('הערות: ' + v('qMore'));
    if (x) lines.push('https://hamachshir.net/product.html?id=' + x.id);
    wa(lines.join('\n'));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-quick]'); if (!b) return;
    var x = byId(b.dataset.quick), fixed = x && x.priced && !x.from && !(x.vers && x.vers.length);
    openQuick(x ? { id: x.id, price: fixed ? x.p : 0, filter: b.dataset.filter } : {});
  });

  /* ---------- חלון הסל ---------- */
  function saveItems(items) {
    items = items.map(function (x) { return { id: x.id, n: x.n, p: x.p, base: x.base, qty: x.qty || 1, opts: x.opts || [], t: x.t, col: x.col }; });
    try { localStorage.setItem('hm-cart-items', JSON.stringify(items)); } catch (e) {}
    setCart(cartCount());
  }
  /* מחיר המשלוח מתואם מול החנות, ולכן הוא לא נכנס לסכום */
  function wantsShip() { var r = document.querySelector('input[name="cartShip"]:checked'); return !!r && r.hasAttribute('data-ship'); }
  function itemPriced(x) { var p = byId(x.id); return !!(p && p.priced && x.p > 0); }
  var form = { name: '', addr: '', ship: '' };   /* מה שהוקלד בסל, כדי שלא יימחק כשהסל מתעדכן. לא נשמר בדפדפן */
  function showShip() { var w = document.getElementById('cartAddrWrap'); if (w) w.hidden = !wantsShip(); }
  function addrError(on) { var a = document.getElementById('cartAddr'), m = document.getElementById('cartAddrErr'); if (!a) return; a.setAttribute('aria-invalid', String(on)); m.hidden = !on; }
  function cartBox() {
    var el = document.getElementById('cartBox');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'cartBox'; el.className = 'added cart-box'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="shade" data-close-cart></div><div class="box" role="dialog" aria-modal="true" aria-labelledby="cartH">' +
      '<button class="cart-x" type="button" aria-label="סגירת הסל" data-close-cart>✕</button><h2 id="cartH">הסל שלי</h2><div id="cartBody"></div></div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-cart]')) { closeCart(); return; }
      var r = e.target.closest('[data-rm]');
      if (r) { var items = cartItems(); items.splice(+r.dataset.rm, 1); saveItems(items); renderCart(); el.querySelector('.cart-x').focus(); return; }
      var s = e.target.closest('[data-step]');
      if (s) {
        var list = cartItems(), i = +s.dataset.i, step = +s.dataset.step; if (!list[i]) return;
        list[i].qty = Math.min(MAX_QTY, Math.max(1, list[i].qty + step)); saveItems(list); renderCart();
        var again = el.querySelector('[data-step="' + step + '"][data-i="' + i + '"]');
        (again && !again.disabled ? again : el.querySelector('[data-step="' + (-step) + '"][data-i="' + i + '"]')).focus();
        return;
      }
      if (e.target.closest('[data-clear-cart]')) { saveItems([]); renderCart(); el.querySelector('.cart-x').focus(); return; }
      if (e.target.closest('[data-send-order]')) { sendOrder(); }
    });
    el.addEventListener('change', function (e) { if (e.target.name === 'cartShip') { form.ship = e.target.value; showShip(); showTotal(); } });
    el.addEventListener('input', function (e) {
      if (e.target.id === 'cartName') form.name = e.target.value;
      if (e.target.id === 'cartAddr') { form.addr = e.target.value; addrError(false); }
    });
    return el;
  }
  function cartTotal(items) { return items.every(itemPriced) ? items.reduce(function (s, x) { return s + x.p * (x.qty || 1); }, 0) : 0; }
  function showTotal() {
    var t = document.getElementById('cartTotal'); if (!t) return;
    var live = cartItems().filter(function (x) { return !x.gone; });
    t.innerHTML = 'סה״כ: <b>' + nis(cartTotal(live), true) + '</b>' + (live.some(function (x) { return optsPay(x.opts); }) ? ' <small>לא כולל את התשלום הנפרד על הסינון.</small>' : '') + (wantsShip() ? ' <small>לא כולל משלוח. את המחיר שלו נמסור לכם לפני שתאשרו את ההזמנה.</small>' : '');
  }
  function renderCart() {
    var items = cartItems(), body = document.getElementById('cartBody'), send = items.filter(function (x) { return !x.gone; });
    if (!items.length) { body.innerHTML = '<p class="cart-empty">הסל ריק כרגע.</p><div class="acts"><button class="btn" type="button" data-close-cart>להמשך קנייה</button></div>'; return; }
    var allPriced = send.length && send.every(itemPriced);
    body.innerHTML = '<ul class="cart-list">' + items.map(function (x, i) {
      return '<li><div><b>' + esc(x.n) + '</b>' + (x.opts.length ? '<small>' + esc(x.opts.join(' · ')) + '</small>' : '') + (!x.gone && optsPay(x.opts) ? '<small class="cart-pay">' + optsPay(x.opts) + '</small>' : '') +
        (x.gone ? '<small class="cart-gone">לא זמין כרגע, ולכן לא ייכלל בהזמנה</small>' : '<span class="cart-qty"><button type="button" data-step="-1" data-i="' + i + '" aria-label="הפחתת כמות: ' + esc(x.n) + '"' + (x.qty <= 1 ? ' disabled' : '') + '>−</button><span aria-label="כמות">' + x.qty + '</span><button type="button" data-step="1" data-i="' + i + '" aria-label="הוספת כמות: ' + esc(x.n) + '"' + (x.qty >= MAX_QTY ? ' disabled' : '') + '>+</button></span>') + '</div>' +
        '<span class="cp">' + (x.gone ? '' : itemPriced(x) ? nis(x.p * (x.qty || 1), true) : '<span class="nis tbd">לבירור מחיר</span>') + '</span>' +
        '<button class="cart-rm" type="button" data-rm="' + i + '" aria-label="הסרת ' + esc(x.n) + ' מהסל">✕</button></li>';
    }).join('') + '</ul>' +
      (!send.length ? '' : allPriced ? '<p class="cart-total" id="cartTotal" aria-live="polite"></p>' : '<p class="cart-note">את המחיר הסופי נאשר איתכם בוואטסאפ לפני התשלום.</p>') +
      (!send.length ? '<div class="acts"><button class="btn ghost" type="button" data-clear-cart>ריקון הסל</button><button class="btn" type="button" data-close-cart>להמשך קנייה</button></div>' :
      '<div class="cart-form"><label for="cartName">שם</label><input id="cartName" type="text" autocomplete="name">' +
      '<fieldset><legend>איך לקבל את ההזמנה?</legend><label><input type="radio" name="cartShip" value="איסוף עצמי מהחנות" checked> איסוף עצמי מהחנות (חינם)</label><label><input type="radio" name="cartShip" value="משלוח (מחיר בתיאום)" data-ship> משלוח לכל הארץ (מחיר בתיאום עם החנות)</label></fieldset>' +
      '<div id="cartAddrWrap" hidden><label for="cartAddr">כתובת למשלוח</label><input id="cartAddr" type="text" autocomplete="street-address" placeholder="רחוב, מספר, דירה ועיר" aria-describedby="cartAddrErr"><small class="cart-err" id="cartAddrErr" role="alert" hidden>כתבו כתובת למשלוח, או בחרו איסוף עצמי.</small></div></div>' +
      '<div class="acts"><button class="btn ghost" type="button" data-clear-cart>ריקון הסל</button><button class="btn wa" type="button" data-send-order>שליחת ההזמנה בוואטסאפ</button></div>' +
      '<p class="cart-note">שליחת ההזמנה היא בקשה, בלי חיוב. העסקה נסגרת רק אחרי שנאשר שהמוצר במלאי ונתאם תשלום. התמונות להמחשה בלבד. ההזמנה לפי <a class="ul" href="terms.html">תקנון האתר</a>.</p>');
    if (!send.length) return;
    document.getElementById('cartName').value = form.name; document.getElementById('cartAddr').value = form.addr;
    [].forEach.call(body.querySelectorAll('input[name="cartShip"]'), function (r) { if (r.value === form.ship) r.checked = true; });
    showShip(); showTotal();
  }
  function openCart() { var el = cartBox(); renderCart(); openDlg(el, el.querySelector('.cart-x')); }
  function closeCart() { closeDlg(document.getElementById('cartBox')); }
  var sentAt = 0;
  function sendOrder() {
    var items = cartItems().filter(function (x) { return !x.gone; }); if (!items.length || Date.now() - sentAt < 3000) return;   /* לחיצה כפולה שולחת פעם אחת */
    var addr = form.addr.trim();
    if (wantsShip() && !addr) { addrError(true); document.getElementById('cartAddr').focus(); return; }
    sentAt = Date.now();
    var name = (document.getElementById('cartName') || {}).value || '';
    var ship = (document.querySelector('input[name="cartShip"]:checked') || {}).value || '';
    var lines = ['שלום, אשמח להזמין מהאתר:'];
    items.forEach(function (x) { lines.push('• ' + x.n + (x.qty > 1 ? ' × ' + x.qty : '') + (x.opts && x.opts.length ? ' (' + x.opts.join(', ') + ')' : '') + (itemPriced(x) ? ' – ₪' + (x.p * (x.qty || 1)) : '')); if (optsPay(x.opts)) lines.push('  ' + optsPay(x.opts)); });
    if (ship) lines.push('קבלה: ' + ship);
    if (wantsShip()) lines.push('כתובת: ' + addr, 'אשמח לקבל את מחיר המשלוח לפני שאני מאשר/ת את ההזמנה.');
    var tot = cartTotal(items);
    var not = (wantsShip() ? ['משלוח'] : []).concat(items.some(function (x) { return optsPay(x.opts); }) ? ['תשלום על הסינון'] : []);
    if (tot) lines.push('סה״כ לפי האתר: ₪' + tot + (not.length ? ' (לא כולל ' + not.join(' ו') + ')' : ''));
    if (name.trim()) lines.push('שם: ' + name.trim());
    wa(lines.join('\n'));
  }

  /* ---------- הפעלה ---------- */
  function mount(opts) {
    opts = opts || {};
    document.documentElement.setAttribute('data-v', '2');
    var h = document.getElementById('site-header'), f = document.getElementById('site-footer');
    if (h) h.outerHTML = header(opts.active);
    if (f) f.outerHTML = footer();
    /* שורת העיגולים זזה לבד */
    var rowUl = document.querySelector('.cats-round ul');
    if (rowUl) autoRow(rowUl);
    setCart(cartCount());

    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-add]');
      if (a) { var p = byId(a.dataset.add); if (p) addToCart({ id: p.id, n: p.n, p: p.p, base: p.p, qty: 1, opts: [] }); toast('✓ ' + (p ? p.n : 'המוצר') + ' נוסף לסל'); return; }
      var w = e.target.closest('[data-wa]');
      if (w) { wa(WA_TEXT[w.dataset.wa] || WA_TEXT.general); return; }
      if (e.target.closest('[data-cart]')) { openCart(); return; }
      var l = e.target.closest('a[href="#"]');
      if (l) { e.preventDefault(); }
    });

    /* תפריט נייד */
    initSearch();
    var dr = document.getElementById('drawer');
    function closeMenu() { closeDlg(dr); }
    document.querySelector('[data-open-menu]').addEventListener('click', function () { openDlg(dr, dr.querySelector('.close')); });
    dr.querySelectorAll('[data-close-menu]').forEach(function (b) { b.addEventListener('click', closeMenu); });
  }

  function hasPhoto(x) { return !!(x && x.d && (x.d.photos || (x.d.gallery && x.d.gallery.length && !isIllus(mainPic(x.d.gallery))))); }
  W.HM = { homeHtml: homeHtml, fits: fits, forModel: forModel, modelName: modelName, inCat: inCat, isCat: isCat, movedUrl: movedUrl, groups: groups, roundHtml: roundHtml, drawerHtml: drawerHtml, ACC: ACC, isIllus: isIllus, ILLUS: ILLUS, mainPic: mainPic, isDevice: isDevice, catPage: catPage, phonePage: phonePage, pageOf: pageOf, prodUrl: prodUrl, heName: heName, canonical: canonical, hasPhoto: hasPhoto, hasDeals: hasDeals, pic1: pic1, thumb: thumb, thumbImg: thumbImg, CATS: CATS, CAT_ORDER: CAT_ORDER, PRODUCTS: PRODUCTS, ph: ph, card: card, nis: nis, esc: esc, qs: qs, catUrl: catUrl, toast: toast, mount: mount, byId: byId, PRICE_TBD: PRICE_TBD, autoRow: autoRow, keySpecs: keySpecs, addToCart: addToCart, cartCount: cartCount, cartItems: cartItems, match: match, search: search, services: services, initSearch: initSearch, openDlg: openDlg, closeDlg: closeDlg, wa: wa, openQuick: openQuick, optsPay: optsPay, INST_MIN: INST_MIN, WA_TEXT: WA_TEXT, openCart: openCart };
})(window);

/* ===== תפריט נגישות (מופיע בכל הדפים) =====
   הגדלת טקסט, ניגודיות גבוהה, הדגשת קישורים ועצירת תנועה. ההגדרות נשמרות בדפדפן של הגולש בלבד. */
(function () {
  var KEY = 'hm-a11y', root = document.documentElement;
  var st = { size: 0, contrast: false, links: false, still: false };
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) for (var k in st) if (k in s) st[k] = s[k]; } catch (e) {}
  function apply() {
    root.classList.toggle('a11y-contrast', !!st.contrast);
    root.classList.toggle('a11y-links', !!st.links);
    root.classList.toggle('a11y-still', !!st.still);
    root.setAttribute('data-a11y-size', String(st.size));
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    var p = document.getElementById('a11yPanel');
    if (p) p.querySelectorAll('[data-a11y]').forEach(function (b) { var t = b.getAttribute('data-a11y'); if (t in st && typeof st[t] === 'boolean') b.setAttribute('aria-pressed', String(st[t])); });
    var sz = document.getElementById('a11ySize'); if (sz) sz.textContent = st.size ? '+' + (st.size * 15) + '%' : 'רגיל';
  }
  apply();
  function build() {
    if (document.getElementById('a11yBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'a11yBtn'; btn.className = 'a11y-btn';
    btn.setAttribute('aria-label', 'תפריט נגישות'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11yPanel');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="4" r="2"/><path d="M4 7.5l8 1.5 8-1.5.5 2-6 1.5v3.5l2.5 7-2 .8-2.5-6.3-2.5 6.3-2-.8 2.5-7V11l-6-1.5z"/></svg>';
    var p = document.createElement('div');
    p.id = 'a11yPanel'; p.className = 'a11y-panel'; p.hidden = true;
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-labelledby', 'a11yTitle');
    p.innerHTML =
      '<div class="a11y-head"><h2 id="a11yTitle">התאמות נגישות</h2><button type="button" class="a11y-x" aria-label="סגירת תפריט הנגישות">✕</button></div>' +
      '<div class="a11y-row"><span>גודל טקסט: <b id="a11ySize">רגיל</b></span><span class="a11y-pair"><button type="button" data-a11y="minus" aria-label="הקטנת טקסט">A−</button><button type="button" data-a11y="plus" aria-label="הגדלת טקסט">A+</button></span></div>' +
      '<button type="button" class="a11y-opt" data-a11y="contrast" aria-pressed="false">ניגודיות גבוהה</button>' +
      '<button type="button" class="a11y-opt" data-a11y="links" aria-pressed="false">הדגשת קישורים</button>' +
      '<button type="button" class="a11y-opt" data-a11y="still" aria-pressed="false">עצירת אנימציות ותנועה</button>' +
      '<button type="button" class="a11y-reset" data-a11y="reset">איפוס הגדרות</button>' +
      '<a class="a11y-link" href="accessibility.html">הצהרת הנגישות של האתר</a>';
    document.body.appendChild(btn); document.body.appendChild(p);
    function open(v) { p.hidden = !v; btn.setAttribute('aria-expanded', String(v)); if (v) p.querySelector('.a11y-x').focus(); else btn.focus(); }
    btn.addEventListener('click', function () { open(p.hidden); });
    p.querySelector('.a11y-x').addEventListener('click', function () { open(false); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); open(false); } });
    p.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a11y]'); if (!b) return;
      var t = b.getAttribute('data-a11y');
      if (t === 'plus') st.size = Math.min(3, st.size + 1);
      else if (t === 'minus') st.size = Math.max(0, st.size - 1);
      else if (t === 'reset') st = { size: 0, contrast: false, links: false, still: false };
      else st[t] = !st[t];
      apply();
      document.dispatchEvent(new CustomEvent('hm-a11y', { detail: st }));
    });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* =========================================================
   צ'אט – "העוזר של המכשיר"
   עונה לבד בדפדפן מתשובות קבועות ומרשימת המוצרים. לא שולח כלום לשרת ולא עולה כסף
   ========================================================= */
(function () {
  'use strict';
  if (window.HM_NO_CHAT) return;
  var KEY = 'hm-chat-v1';
  var HELLO = 'שלום! 👋 אני העוזר האוטומטי של המכשיר. אפשר לכתוב שם של מוצר, או לשאול על סינון, תיקונים, משלוחים ושעות פתיחה.';
  var CHIPS = ['מה שעות הפתיחה?', 'איך מתקנים מסך?', 'כמה עולה הסינון?', 'מכשירים כשרים'];
  var msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) {}
  var busy = false;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(t) {
    return esc(String(t).replace(/<(https?:\/\/[^\s>]+)>/g, '$1'))
      .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
      .replace(/https:\/\/(?:www\.)?hamachshir\.net\/[\w.\/?=%-]*/g, function (u) {
        u = u.replace(/[.)]+$/, '');
        var label = /sim-ru/.test(u) ? 'Открыть' : /sim-th/.test(u) ? 'เปิดหน้า' : /sim-ar/.test(u) ? 'افتح الصفحة' : /product\.html/.test(u) ? 'לדף המוצר' : /kosherplay/.test(u) ? 'לדף כשר פליי' : /hadran/.test(u) ? 'לדף הדרן ואפוד' : /filter/.test(u) ? 'לדף הסינון שלנו' : /repair/.test(u) ? 'לפתיחת פנייה לתיקון' : /cancel/.test(u) ? 'לטופס ביטול עסקה' : /terms/.test(u) ? 'לתקנון' : /find\.html/.test(u) ? 'לעזרה בבחירת מכשיר' : /c=pcgear/.test(u) ? 'לציוד למחשב' : /c=kosher/.test(u) ? 'למכשירים כשרים' : /c=supported/.test(u) ? 'למכשירים תומכי כשר' : /[?]q=/.test(u) ? 'לכל התוצאות' : /category/.test(u) ? 'לקטגוריה באתר' : 'לדף באתר';
        return '<a href="' + u + '">' + label + ' ←</a>';
      })
      .replace(/\n/g, '<br>');
  }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-20))); } catch (e) {} }

  /* ---------- התשובות ----------
     הכול רץ בדפדפן, מתוך תשובות קבועות ורשימת המוצרים של האתר. אין שרת, אין בינה מלאכותית ואין עלות.
     לעריכת תשובה: משנים את הטקסט ברשימה. r = מילים שמפעילות את התשובה */
  var SITE = 'https://hamachshir.net/', WA_LINE = 'אפשר ללחוץ כאן למטה ולהמשיך עם נציג בוואטסאפ.';
  var ANSWERS = [
    { only: 1, r: /[\u0400-\u04FF]/, a: 'Здравствуйте! Страница на русском: сим-карты, адрес и часы работы.\n' + SITE + 'sim-ru.html' },
    { only: 1, r: /[\u0E00-\u0E7F]/, a: 'สวัสดี! หน้าภาษาไทย: ซิมการ์ด ที่อยู่ และเวลาเปิดร้าน\n' + SITE + 'sim-th.html' },
    { only: 1, r: /[\u0600-\u06FF]/, a: 'مرحبًا! صفحة بالعربية: شرائح SIM، العنوان وساعات العمل.\n' + SITE + 'sim-ar.html' },
    { r: /vpn|טכנולוג|איך זה (בנוי|עובד מבפנים)/i, a: 'את הפרטים הטכניים נשמח להסביר בחנות או בוואטסאפ.' },
    { r: /שעות|פתוח|סגור|מתי אתם|(ב|יום )(שישי|שבת)/, a: 'אנחנו פתוחים:\n- ראשון עד חמישי 10:30–18:00, ביום שלישי עד 15:00\n- שישי 10:30–12:30\n- שבת וחג סגור' },
    { r: /כתובת|איפה (אתם|החנות|נמצא)|להגיע|חניה|נגיש|רמפה/, a: 'החנות בהרצל 36, אשקלון, ליד בניין גור. אין מדרגה בכניסה, יש רמפה, ויש חניה בקרבת מקום.' },
    { r: /משלוח|שליח|איסוף/, a: 'איסוף עצמי מהחנות חינם. יש משלוחים לכל הארץ, והמחיר בתיאום עם החנות לפני שמאשרים את ההזמנה. באשקלון והסביבה המשלוח מגיע תוך עד 3 ימי עסקים. לשאר הארץ מתאמים איתכם את מועד ההגעה.' },
    { r: /תשלומים|לשלם|אשראי|(^|\s)ב?ביט(?!\S)|פייבוקס|מזומן/, a: 'אפשר לשלם במזומן או באשראי. אפשר גם בתשלומים, ואת התנאים מסכמים מול החנות.' },
    { r: /ביטול|לבטל|מבטל|החזר|להחזיר|זיכוי/, a: 'את תנאי הביטול וההחזרה אפשר לקרוא כאן:\n' + SITE + 'terms.html\nטופס ביטול עסקה:\n' + SITE + 'cancel.html' },
    { r: /תיקו|לתקן|מתקנים|מעבדה|שבור|נשבר|נרטב|לא נדלק|לא נטען|סוללה (נגמר|מתרוקנ|נפוח)|החלפת? |להחליף (מסך|סוללה)/, a: 'יש לנו מעבדה בחנות לטלפונים, טאבלטים, מחשבים ולפטופים. המחיר לפי הדגם והתקלה, ונותנים אותו לפני שמתחילים. ממלאים כאן פנייה קצרה ונחזור אליכם:\n' + SITE + 'repair.html' },
    { r: /אחריות/, a: 'האחריות תלויה במוצר ומופיעה בדף שלו. באחריות על תיקון תלוי סוג התיקון, ומקבלים אותה בכתב.' },
    { r: /ההבדל.*(כשר|תומכ)|תומכ[יי]? כשר/, a: 'מכשיר כשר מגיע באישור ועדת הרבנים. מכשיר תומך כשר הוא מכשיר רגיל שעובד גם עם סים כשר. אלה שתי מחלקות שונות:\n' + SITE + 'cat-kosher.html\n' + SITE + 'cat-supported.html' },
    { r: /מרחוק/, a: 'כן, את כל הסינונים אפשר להתקין גם מרחוק: בפיקוח המכשיר, הדרן, אפוד וכשר פליי. יש תוספת תשלום, והפרטים בטלפון 050-777-9355. אפשר גם לבוא לחנות.' },
    { r: /פליי/, a: 'כשר פליי בסיסי, עם וואטסאפ ווייז בלבד, חינם למי שקונה אצלנו מכשיר. הגרסה עם חנות מלאה של אפליקציות כשרות עולה 150 ₪ לשנה. כל המסלולים:\n' + SITE + 'kosherplay.html\nמתקינים בחנות, וגם מרחוק בתוספת תשלום. פרטים על התקנה מרחוק בטלפון 050-777-9355.' },
    { only: 1, r: /(הדרן|אפוד).*(אייפון|iphone|אפל)|(אייפון|iphone|אפל).*(הדרן|אפוד)/i, a: 'את הדרן ואת אפוד אנחנו לא מציעים לאייפון. לאייפון יש את הסינון של החנות, "בפיקוח המכשיר":\n' + SITE + 'filter.html' },
    { r: /הדרן|אפוד/, a: 'אנחנו משווק מורשה של הדרן באזור אשקלון. בדף הזה יש את כל המסלולים של הדרן ושל אפוד, עם המחירים וההבדלים:\n' + SITE + 'hadran.html\nלא בטוחים מה מתאים? נעזור לבחור בוואטסאפ.' },
    { r: /סינון|סינונ|לסנן|פיקוח/, a: 'הסינון של החנות, "בפיקוח המכשיר", קיים גם לאייפון וגם לאנדרואיד. הוא עולה 35 ₪ לחודש והתקנה חד־פעמית בחנות 80 ₪:\n' + SITE + 'filter.html\nיש גם את הדרן ואפוד:\n' + SITE + 'hadran.html\nמתקינים בחנות, וגם מרחוק בתוספת תשלום. פרטים על התקנה מרחוק בטלפון 050-777-9355.' },
    { r: /ניוד|(^|\s)(כרטיסי? )?[הבל]?(סים|סימים)(?!\S)|חביל(ה|ת|ות)|קו חדש|טוקמ[ןנ]|תשלום מראש|חבר(ה|ת|ות) ה?(תקשורת|סלולר)/, a: 'נשמח לעזור עם סים, חבילה וניוד קו. ממלאים כאן בקשה קצרה ונחזור אליכם עם הצעה:\n' + SITE + 'plans.html' },
    { r: /(טלפון|פלאפון|מכשיר).*(מבוגר|קשיש|סבא|סבתא|ילד|לבן שלי|לבת שלי|מתאים לי)|לבחור (טלפון|מכשיר|פלאפון)|^\s*ל?(מבוגרים|ילדים)\s*$/, a: 'עונים על כמה שאלות קצרות, ורואים אילו מכשירים מתאימים, עם מחיר:\n' + SITE + 'find.html\nאפשר גם להתייעץ איתנו בחנות או בוואטסאפ.' },
    { r: /(^|\s)ה?(מחשבים|מחשב נייד|לפטופ|לפטופים)(?!\S)/, a: 'מחשבים לא נמכרים כרגע באתר. אנחנו מתקנים מחשבים ולפטופים, ויש ציוד נלווה כמו עכברים, מקלדות ומטענים:\n' + SITE + 'cat-pcgear.html' },
    { r: /(קונים|לוקחים|מחליפים).*(ישן|ישנים|ישנה|משומש|משומשים|יד ?שני)|טרייד/, a: 'על מכשירים ישנים עונים לכם אישית. כתבו לנו את הדגם ואת המצב שלו. ' + WA_LINE },
    { r: /e-?sim|איסים|אי ?סים/i, a: 'זה תלוי בדגם. באייפון 18 יש eSIM בלבד, בלי כרטיס סים. בכל טלפון אחר כדאי לבדוק במפרט שבדף שלו, או לשאול אותנו לפני ההזמנה.' },
    { r: /איך (מזמינים|קונים|להזמין)|^\s*(הזמנה|להזמין)\s*$/, a: 'בוחרים מוצר, מוסיפים לסל ושולחים את ההזמנה בוואטסאפ. אפשר גם ללחוץ על "הזמנה מהירה" בדף המוצר. זו בקשה בלי חיוב, ואנחנו מאשרים מלאי ומחיר לפני התשלום.' },
    { r: /טלפון שלכם|נציג|בן אדם|להתקשר|וואטסאפ|ווטסאפ/, a: 'הטלפון והוואטסאפ שלנו: 050-777-9355. ' + WA_LINE },
    { r: /^(תודה|תודה רבה|מעולה|סבבה)[!. ]*$/, a: 'בשמחה 🙂' },
    { r: /^(היי|הי|שלום|בוקר טוב|ערב טוב)[!. ]*$/, a: 'שלום! במה אפשר לעזור? אפשר לכתוב שם של מוצר, או לשאול על תיקון, סינון, משלוח ושעות פתיחה.' }
  ];
  var STOP = /^(מה|כמה|עולה|עולים|מחיר|המחיר|של|יש|לכם|אתם|איזה|איזו|אני|רוצה|צריך|צריכה|מחפש|מחפשת|אפשר|מומלץ|מומלצים|על|את|עם|לי|זה|הכי|טוב|טובה|זול|בבקשה|האם|במלאי|לקנות|מוכרים|מכשיר|מכשירים|טלפון|לגבי|לילד|לילדה|או|גם|לא|כן|שלום|היי)$/;
  function clean(t) { return t.replace(/[?!.,:;"״]/g, ' ').split(/\s+/).filter(function (w) { return w && !STOP.test(w); }); }
  function products(t) {
    var HM = window.HM, w = clean(t); if (!HM || !w.length) return [];
    var list = HM.PRODUCTS.filter(function (x) { return HM.match(x, w.join(' ')); });
    if (!list.length) {
      /* אין מוצר עם כל המילים: לוקחים את אלה שמתאימים לרוב המילים */
      var scored = HM.PRODUCTS.map(function (x) { return { x: x, n: w.filter(function (y) { return y.length > 1 && HM.match(x, y); }).length }; });
      var best = Math.max.apply(null, scored.map(function (s) { return s.n; }));
      if (best * 2 > w.length) list = scored.filter(function (s) { return s.n === best; }).map(function (s) { return s.x; });
    }
    /* קודם מה שיש, ואז מוצר שהמילים בשם שלו ולא רק בתיאור */
    function inName(x) { return w.filter(function (y) { return x.n.toLowerCase().indexOf(y.toLowerCase()) > -1; }).length + (x.n.indexOf(w.join(' ')) === 0 ? 1 : 0); }
    return list.slice().sort(function (a, b) { return (a.out - b.out) || (inName(b) - inName(a)) || (HM.isDevice(b) - HM.isDevice(a)) || (a.rank - b.rank); });
  }
  function productLine(x) {
    var price = x.p === 0 ? 'חינם' : x.verPrices ? x.verPrices : x.priced ? (x.from ? 'החל מ־' : '') + '₪' + x.p.toLocaleString('en-US') : 'לבירור מחיר';
    return '**' + x.n + '** – ' + price + (x.out ? ' (אזל כרגע)' : '') + '\n' + SITE + 'product.html?id=' + x.id;
  }
  function answer(t) {
    var plain = t.replace(/[?!.,:;"״]/g, ' ').trim();
    var hits = ANSWERS.filter(function (o) { return o.r.test(plain); }).slice(0, 2), list = products(t);
    if (hits.some(function (o) { return o.only; })) hits = hits.filter(function (o) { return o.only; });
    if (hits.length) return hits.map(function (o) { return o.a; }).join('\n\n');
    if (list.length) return (list.length > 3 ? 'מצאתי ' + list.length + ' מוצרים מתאימים. הנה כמה מהם:' : 'הנה מה שמצאתי:') + '\n' + list.slice(0, 3).map(productLine).join('\n') +
      (list.length > 3 ? '\nלכל התוצאות:\n' + SITE + 'category.html?q=' + encodeURIComponent(clean(t).join(' ')) : '') + '\nאת הזמינות במלאי נאשר לפני התשלום.';
    return 'על זה אני לא יודע לענות. ' + WA_LINE + ' אפשר גם לכתוב לי שם של מוצר, או לשאול על תיקון, סינון, משלוח ושעות פתיחה.';
  }

  function build() {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chat-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'hmChat');
    btn.setAttribute('aria-label', 'שאלו אותנו – צ׳אט עם העוזר של המכשיר');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg><span>שאלו אותנו</span>';
    var p = document.createElement('section');
    p.id = 'hmChat'; p.className = 'chat-panel'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'צ׳אט עם העוזר של המכשיר');
    p.innerHTML =
      '<div class="chat-head"><img src="img/logo-light.webp" alt="" width="360" height="175"><div><b>העוזר של המכשיר</b><small>תשובות אוטומטיות · עונה מיד</small></div><button type="button" class="chat-x" aria-label="סגירת הצ׳אט">✕</button></div>' +
      '<div class="chat-log" aria-live="polite"></div>' +
      '<div class="chat-chips"></div>' +
      '<form class="chat-form"><label class="sr-only" for="hmChatIn">כתבו שאלה</label><textarea id="hmChatIn" rows="1" maxlength="600" placeholder="כתבו שאלה..." autocomplete="off"></textarea><button type="submit" aria-label="שליחה"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20.5 21 12 3 3.5l2.5 8.5L3 20.5zm2.5-8.5h8"/></svg></button></form>' +
      '<div class="chat-foot"><button type="button" class="chat-wa">💬 להמשיך עם נציג בוואטסאפ</button><small>העוזר יכול לטעות. מחיר סופי ומלאי מאשרים בחנות.</small></div>';
    document.body.appendChild(btn); document.body.appendChild(p);
    var log = p.querySelector('.chat-log'), chips = p.querySelector('.chat-chips'), form = p.querySelector('.chat-form'), input = p.querySelector('textarea');

    function bubble(role, text, cls) {
      var d = document.createElement('div'); d.className = 'chat-msg ' + (role === 'user' ? 'me' : 'bot') + (cls ? ' ' + cls : '');
      d.innerHTML = role === 'user' ? esc(text).replace(/\n/g, '<br>') : fmt(text);
      log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
    }
    function render() {
      log.innerHTML = ''; bubble('assistant', HELLO);
      msgs.forEach(function (m) { bubble(m.role, m.content); });
      chips.hidden = msgs.length > 0;
    }
    chips.innerHTML = CHIPS.map(function (c) { return '<button type="button">' + esc(c) + '</button>'; }).join('');
    chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) send(b.textContent); });

    function send(text) {
      text = (text || '').trim().slice(0, 600); if (!text || busy) return;
      busy = true; chips.hidden = true;
      msgs.push({ role: 'user', content: text }); save(); bubble('user', text);
      input.value = ''; input.style.height = '';
      var wait = bubble('assistant', '', 'typing'); wait.innerHTML = '<i></i><i></i><i></i><span class="sr-only">העוזר כותב...</span>';
      setTimeout(function () {
        var reply = answer(text);
        wait.remove(); busy = false;
        msgs.push({ role: 'assistant', content: reply }); save(); bubble('assistant', reply);
      }, 350);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input.value); } });
    input.addEventListener('input', function () { input.style.height = ''; input.style.height = Math.min(input.scrollHeight, 110) + 'px'; });

    function open(v) {
      p.hidden = !v; btn.setAttribute('aria-expanded', String(v)); document.body.classList.toggle('chat-open', v);
      if (v) { if (!log.children.length) render(); setTimeout(function () { input.focus(); }, 50); } else btn.focus();
    }
    btn.addEventListener('click', function () { open(p.hidden); });
    p.querySelector('.chat-x').addEventListener('click', function () { open(false); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); open(false); } });
    p.querySelector('.chat-wa').addEventListener('click', function () {
      var last = msgs.filter(function (m) { return m.role === 'user'; }).slice(-1)[0];
      var t = 'שלום, הגעתי מהצ׳אט באתר' + (last ? '. השאלה שלי: ' + last.content : ' ואשמח לעזרה');
      if (window.HM && HM.wa) HM.wa(t); else location.href = 'https://wa.me/972507779355?text=' + encodeURIComponent(t);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* ---------- כפתורים צפים במובייל: מתחבאים בזמן גלילה למטה וחוזרים כשעוצרים או גוללים למעלה ---------- */
(function () {
  if (!window.matchMedia || !window.addEventListener) return;
  var mq = matchMedia('(max-width:760px)'), last = window.pageYOffset || 0, idle, away = false;
  function set(v) { if (v !== away) { away = v; document.body.classList.toggle('fab-away', v); } }
  window.addEventListener('scroll', function () {
    if (!mq.matches || document.body.classList.contains('chat-open')) return set(false);
    var y = window.pageYOffset || 0, d = y - last;
    if (Math.abs(d) < 8) return;
    set(d > 0 && y > 320);
    last = y;
    clearTimeout(idle); idle = setTimeout(function () { set(false); }, 1100);
  }, { passive: true });
})();
