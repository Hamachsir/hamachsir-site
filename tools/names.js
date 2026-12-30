/* Other names people really use for a product, for one short visible sentence on its page.
   At most three, and only names a customer would say. Long lists of spellings count as spam at Google and hurt the ranking.
   Typing mistakes belong in the site's own search (SPELL in site.js), not here: Google corrects them by itself. */
'use strict';
const LETTERS = { A: 'איי', F: 'אף', J: "ג'יי", K: 'קיי', Q: 'קיו', S: 'אס', X: 'אקס' };
const spoken = s => s.replace(/\b([AFJKQSX])(?=\d)/g, (m, l) => LETTERS[l] + ' ').replace(/\bZ(?= )/g, 'זד');
/* first word of a product name -> how else it is called */
const ITEMS = [
  [/^סוללה ניידת/, ['פאוור בנק', 'מטען נייד']], [/^דיסק און קי/, ['זיכרון נייד', 'דיסק און קי USB']], [/^כרטיס זיכרון/, ['כרטיס מיקרו SD']],
  [/^אוזניות (אלחוטיות|בלוטוס)/, ['אוזניות בלוטוס', 'אוזניות אלחוטיות']], [/^רמקול בלוטוס/, ['רמקול נייד', 'רמקול אלחוטי']], [/^בידורית/, ['רמקול קריוקי']],
  [/^מגן זכוכית(?!.*עדש)/, ['מגן מסך', 'זכוכית מחוסמת']], [/^כיסוי/, ['קייס']], [/^(ראש מטען|מטען קיר)/, ['ראש טעינה', 'מטען לטלפון']],
  [/^מטען אלחוטי/, ['משטח טעינה']], [/^כבל USB-C/, ['כבל טייפ סי']], [/^מצלמת רשת/, ['מצלמה למחשב']], [/^נגן מוזיקה/, ['נגן MP3']]
];
const BRANDS = { JBL: "ג'יי בי אל", Anker: 'אנקר', SanDisk: 'סנדיסק', Samsung: 'סמסונג', Xiaomi: 'שיאומי', Sony: 'סוני' };
module.exports = (x, he) => {
  const out = [];
  if (he) {
    const bare = he.replace(/ כשר$/, '').replace(/ \d+GB$/, '').replace(/ מהדורה שנייה/, '').replace(/ \(\d{4}\)$/, '').replace(/ דור 4$/, '');
    const model = bare.replace(/^(שיאומי קין|סמסונג גלקסי|סמסונג|שיאומי) /, '');
    if (spoken(model) !== model) out.push(spoken(model));                       /* אף 22 פרו */
    if (/^שיאומי קין /.test(bare)) out.push('שיאומי ' + model, 'קין ' + model);      /* שיאומי F22 פרו */
    else if (/^סמסונג גלקסי /.test(bare)) out.push('גלקסי ' + model);               /* גלקסי A57 */
    else if (bare !== he) out.push(bare);                                      /* נוקיה 235 */
  } else {
    const hit = ITEMS.find(i => i[0].test(x.n));
    if (hit) out.push(...hit[1]);
    if (BRANDS[x.b] && x.n.includes(x.b)) out.push(x.n.replace(x.b, BRANDS[x.b]).replace('Galaxy Buds', 'גלקסי באדס ').replace(/ +/g, ' '));
  }
  return [...new Set(out)].filter(n => n !== he && !x.n.includes(n)).slice(0, 3);
};
