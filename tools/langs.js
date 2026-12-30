/* SIM card, prepaid and phone line pages in other languages: sim-<code>.html. Hebrew version: plans.html.
   Same facts as plans.html and the footer. When a company, the address or the hours change there, change them here too.
   No prices here (they are given on WhatsApp), and no promise about which languages the shop speaks.
   wa: [button, message in the page's language, the same message in Hebrew, so the shop understands every request]. */
'use strict';
const HE = {
  line: 'שלום, אני צריך/ה קו חדש (כרטיס סים)',
  port: 'שלום, אני רוצה לעבור חברה ולהשאיר את המספר',
  prepaid: 'שלום, אני צריך/ה סים בתשלום מראש (טוקמן)',
  other: 'שלום, יש לי שאלה על טלפון, תיקון או אביזר'
};
module.exports = [
  {
    code: 'ru', name: 'Русский', he: 'רוסית', locale: 'ru_RU', shop: 'Hamachshir (המכשיר)',
    title: 'Сим-карта в Ашкелоне: предоплата (токмен) и новая линия | Hamachshir',
    desc: 'Сим-карты в Ашкелоне: предоплаченная симка (токмен), новая линия, переход к другому оператору со своим номером. Магазин Hamachshir, ул. Герцль 36. Цену узнайте в WhatsApp.',
    h1: 'Сим-карты и подключение линии в Ашкелоне',
    lead: 'Предоплаченная сим-карта (токмен), новая линия с месячным пакетом или переход к другому оператору с тем же номером. Напишите нам в WhatsApp, и мы подберём подходящий вариант и назовём цену.',
    wa: [['Новая линия', 'Здравствуйте, мне нужна новая линия (сим-карта)', HE.line], ['Сменить оператора, номер оставить', 'Здравствуйте, хочу сменить оператора и сохранить номер', HE.port], ['Предоплаченная симка (токмен)', 'Здравствуйте, мне нужна предоплаченная сим-карта (токмен)', HE.prepaid], ['Другой вопрос', 'Здравствуйте, у меня вопрос о телефоне, ремонте или аксессуаре', HE.other]],
    waNote: 'Сообщение откроется в WhatsApp на русском и на иврите, поэтому мы сразу поймём, что вам нужно. Не присылайте номер удостоверения личности и данные карты.',
    coH: 'С какими операторами мы работаем', monthly: 'Линия с месячным пакетом', prepaid: 'Предоплаченная сим-карта (токмен)',
    coM: ['Partner (Партнер)', 'Pelephone (Пелефон)', 'Cellcom (Селком)', 'HOT Mobile (Хот Мобайл)', 'Golan Telecom (Голан Телеком)', 'wecom'], coP: ['019', 'Rami Levy (Рами Леви)', 'Pelephone (Пелефон)', 'Cellcom (Селком)', 'Partner (Партнер)'],
    preNote: 'Покупаете симку и пополняете её, без ежемесячного счёта. Есть и кошерные сим-карты: напишите, и мы скажем, какая подойдёт.',
    faqH: 'Частые вопросы',
    faq: [
      ['Можно сменить оператора и сохранить номер?', 'Обычно да. Номер остаётся, меняются только оператор и пакет. Перед началом мы проверим это для вашей линии.'],
      ['Нужно ли сначала отключить старую линию?', 'Нет, не отключайте её сами. Старая линия закрывается у прежнего оператора, когда переход завершён.'],
      ['Что взять с собой?', 'Телефон, чтобы проверить, подходит ли он к сим-карте и сети, а при смене оператора ещё и последний счёт. Если нужны другие документы, мы скажем заранее, какие именно.'],
      ['Сколько это стоит?', 'Цена зависит от оператора, пакета и количества линий, и предложения меняются. Напишите нам, и вы узнаете цену до того, как примете решение.'],
      ['С кем заключается договор?', 'С оператором связи. Он предоставляет услугу и выставляет счёт на своих условиях. Мы помогаем выбрать и подключиться.']],
    alsoH: 'Что ещё есть в магазине', also: [['cat-supported.html', 'Телефоны'], ['cat-kosher.html', 'Кошерные телефоны'], ['repair.html', 'Ремонт телефонов, планшетов и компьютеров'], ['cat-chargers.html', 'Зарядные устройства'], ['cat-cables.html', 'Кабели'], ['cat-headphones.html', 'Наушники']], alsoNote: 'Эти страницы на иврите. Можно просто спросить нас в WhatsApp.',
    visitH: 'Адрес и часы работы', addr: 'ул. Герцль 36, Ашкелон (рядом со зданием «Гур»)', hours: ['Воскресенье, понедельник, среда, четверг: 10:30–18:00', 'Вторник: 10:30–15:00', 'Пятница: 10:30–12:30', 'Суббота: закрыто'], phone: 'Телефон и WhatsApp', nav: 'Маршрут в Waze', home: 'Весь сайт (на иврите)', a11y: 'Доступность', langs: 'Язык', skip: 'К содержанию'
  },
  {
    code: 'th', name: 'ไทย', he: 'תאילנדית', locale: 'th_TH', shop: 'Hamachshir (המכשיר)',
    title: 'ซิมการ์ดอิสราเอล ซิมเติมเงิน ที่อัชเคลอน (Ashkelon) | Hamachshir',
    desc: 'ซิมการ์ดในเมืองอัชเคลอน (Ashkelon) ประเทศอิสราเอล: ซิมเติมเงิน เปิดเบอร์ใหม่ ย้ายค่ายเบอร์เดิม ร้าน Hamachshir ถนน Herzl 36 สอบถามราคาทาง WhatsApp',
    h1: 'ซิมการ์ดและเบอร์มือถือในเมืองอัชเคลอน (Ashkelon)',
    lead: 'ซิมเติมเงิน (Talkman) เปิดเบอร์ใหม่แบบรายเดือน หรือย้ายค่ายโดยใช้เบอร์เดิม ส่งข้อความหาเราทาง WhatsApp เราจะช่วยหาแพ็กเกจที่เหมาะกับคุณและแจ้งราคาให้ทราบ',
    wa: [['เปิดเบอร์ใหม่', 'สวัสดี ฉันต้องการเปิดเบอร์ใหม่ (ซิมการ์ด)', HE.line], ['ย้ายค่าย ใช้เบอร์เดิม', 'สวัสดี ฉันต้องการย้ายค่ายและใช้เบอร์เดิม', HE.port], ['ซิมเติมเงิน', 'สวัสดี ฉันต้องการซิมเติมเงิน (Talkman)', HE.prepaid], ['คำถามอื่น', 'สวัสดี ฉันมีคำถามเกี่ยวกับโทรศัพท์ การซ่อม หรืออุปกรณ์เสริม', HE.other]],
    waNote: 'ข้อความจะเปิดใน WhatsApp เป็นภาษาไทยและภาษาฮิบรู เราจึงเข้าใจได้ทันทีว่าคุณต้องการอะไร กรุณาอย่าส่งเลขบัตรประจำตัว เลขหนังสือเดินทาง หรือข้อมูลบัตรเครดิต',
    coH: 'ค่ายมือถือที่เราให้บริการ', monthly: 'เบอร์แบบรายเดือน', prepaid: 'ซิมเติมเงิน (Talkman)',
    coM: ['Partner', 'Pelephone', 'Cellcom', 'HOT Mobile', 'Golan Telecom', 'wecom'], coP: ['019', 'Rami Levy', 'Pelephone', 'Cellcom', 'Partner'],
    preNote: 'ซื้อซิมแล้วเติมเงิน ไม่มีบิลรายเดือน',
    faqH: 'คำถามที่พบบ่อย',
    faq: [
      ['ย้ายค่ายแล้วใช้เบอร์เดิมได้ไหม', 'โดยทั่วไปได้ เบอร์ยังเป็นเบอร์เดิม เปลี่ยนแค่ค่ายและแพ็กเกจ เราจะตรวจสอบเบอร์ของคุณก่อนเริ่มดำเนินการ'],
      ['ต้องยกเลิกเบอร์เก่าก่อนไหม', 'ไม่ต้อง กรุณาอย่ายกเลิกเอง เบอร์กับค่ายเก่าจะถูกปิดเมื่อการย้ายค่ายเสร็จสิ้น'],
      ['ต้องนำอะไรมาบ้าง', 'นำโทรศัพท์มาด้วย เพื่อตรวจสอบว่าใช้กับซิมและเครือข่ายได้ ถ้าจะย้ายค่าย ให้นำบิลล่าสุดมาด้วย ถ้าต้องใช้เอกสารอื่น เราจะแจ้งให้ทราบล่วงหน้า'],
      ['ราคาเท่าไร', 'ราคาขึ้นอยู่กับค่าย แพ็กเกจ และจำนวนเบอร์ และโปรโมชั่นเปลี่ยนแปลงอยู่เสมอ ส่งข้อความหาเรา แล้วคุณจะทราบราคาก่อนตัดสินใจ'],
      ['ทำสัญญากับใคร', 'กับค่ายมือถือ ค่ายเป็นผู้ให้บริการและเรียกเก็บเงินตามเงื่อนไขของค่าย เราช่วยคุณเลือกและเปิดใช้งาน']],
    alsoH: 'สินค้าและบริการอื่นในร้าน', also: [['cat-supported.html', 'โทรศัพท์มือถือ'], ['repair.html', 'ซ่อมโทรศัพท์ แท็บเล็ต และคอมพิวเตอร์'], ['cat-chargers.html', 'ที่ชาร์จ'], ['cat-cables.html', 'สายชาร์จ'], ['cat-headphones.html', 'หูฟัง'], ['cat-speakers.html', 'ลำโพง']], alsoNote: 'หน้าเหล่านี้เป็นภาษาฮิบรู คุณสามารถถามเราทาง WhatsApp ได้เลย',
    visitH: 'ที่อยู่และเวลาเปิดร้าน', addr: 'ถนน Herzl 36 เมืองอัชเคลอน (Ashkelon) ใกล้อาคาร Gur', hours: ['วันอาทิตย์ จันทร์ พุธ พฤหัสบดี: 10:30–18:00', 'วันอังคาร: 10:30–15:00', 'วันศุกร์: 10:30–12:30', 'วันเสาร์: ปิด'], phone: 'โทรศัพท์และ WhatsApp', nav: 'นำทางด้วย Waze', home: 'เว็บไซต์ทั้งหมด (ภาษาฮิบรู)', a11y: 'การเข้าถึงเว็บไซต์', langs: 'ภาษา', skip: 'ไปที่เนื้อหา'
  },
  {
    code: 'en', name: 'English', he: 'אנגלית', locale: 'en_US', shop: 'Hamachshir (המכשיר)',
    title: 'SIM Cards in Ashkelon: Prepaid (Talkman) and New Lines | Hamachshir',
    desc: 'SIM cards in Ashkelon, Israel: prepaid SIM (Talkman), a new phone line, or switching carrier with the same number. Hamachshir shop, 36 Herzl St. Ask for prices on WhatsApp.',
    h1: 'SIM cards and phone lines in Ashkelon',
    lead: 'A prepaid SIM card (Talkman), a new line with a monthly plan, or a move to another carrier with the same number. Message us on WhatsApp, and we will find a plan that fits and tell you the price.',
    wa: [['New line', 'Hello, I need a new line (SIM card)', HE.line], ['Switch carrier, keep my number', 'Hello, I want to switch carrier and keep my number', HE.port], ['Prepaid SIM (Talkman)', 'Hello, I need a prepaid SIM card (Talkman)', HE.prepaid], ['Something else', 'Hello, I have a question about a phone, a repair or an accessory', HE.other]],
    waNote: 'The message opens in WhatsApp in English and Hebrew, so we understand right away what you need. Please do not send ID or passport numbers or card details.',
    coH: 'The carriers we connect you to', monthly: 'Line with a monthly plan', prepaid: 'Prepaid SIM card (Talkman)',
    coM: ['Partner', 'Pelephone', 'Cellcom', 'HOT Mobile', 'Golan Telecom', 'wecom'], coP: ['019', 'Rami Levy', 'Pelephone', 'Cellcom', 'Partner'],
    preNote: 'You buy the SIM and top it up, with no monthly bill. Need a kosher SIM? Message us and we will tell you what fits.',
    faqH: 'Common questions',
    faq: [
      ['Can I switch carrier and keep my number?', 'Usually yes. The number stays, and only the carrier and the plan change. We check your line before we start.'],
      ['Should I cancel my old line first?', 'No, do not cancel it yourself. The old line closes at the previous carrier when the move is complete.'],
      ['What should I bring?', 'Your phone, so we can check that it fits the SIM and the network, and your last bill if you are switching carrier. If other documents are needed, we will tell you exactly which ones in advance.'],
      ['How much does it cost?', 'It depends on the carrier, the plan and the number of lines, and offers change. Message us and you will get a price before you decide.'],
      ['Who is the contract with?', 'With the carrier. It provides the service and bills you under its own terms. We help you choose and connect.']],
    alsoH: 'Also in the shop', also: [['cat-supported.html', 'Phones'], ['cat-kosher.html', 'Kosher phones'], ['repair.html', 'Phone, tablet and computer repair'], ['cat-chargers.html', 'Chargers'], ['cat-cables.html', 'Cables'], ['cat-headphones.html', 'Headphones']], alsoNote: 'These pages are in Hebrew. You can also just ask us on WhatsApp.',
    visitH: 'Address and opening hours', addr: '36 Herzl St., Ashkelon (next to the Gur building)', hours: ['Sunday, Monday, Wednesday, Thursday: 10:30–18:00', 'Tuesday: 10:30–15:00', 'Friday: 10:30–12:30', 'Saturday: closed'], phone: 'Phone and WhatsApp', nav: 'Directions in Waze', home: 'Full site (Hebrew)', a11y: 'Accessibility', langs: 'Language', skip: 'Skip to content'
  },
  {
    code: 'fr', name: 'Français', he: 'צרפתית', locale: 'fr_FR', shop: 'Hamachshir (המכשיר)',
    title: 'Carte SIM à Ashkelon : prépayée (Talkman) et nouvelle ligne | Hamachshir',
    desc: 'Cartes SIM à Ashkelon, Israël : SIM prépayée (Talkman), nouvelle ligne ou changement d’opérateur avec le même numéro. Magasin Hamachshir, 36 rue Herzl. Prix sur WhatsApp.',
    h1: 'Cartes SIM et lignes mobiles à Ashkelon',
    lead: 'Une carte SIM prépayée (Talkman), une nouvelle ligne avec forfait mensuel, ou un changement d’opérateur en gardant votre numéro. Écrivez-nous sur WhatsApp : nous cherchons le forfait qui vous convient et vous donnons le prix.',
    wa: [['Nouvelle ligne', 'Bonjour, j’ai besoin d’une nouvelle ligne (carte SIM)', HE.line], ['Changer d’opérateur, garder mon numéro', 'Bonjour, je veux changer d’opérateur et garder mon numéro', HE.port], ['SIM prépayée (Talkman)', 'Bonjour, j’ai besoin d’une carte SIM prépayée (Talkman)', HE.prepaid], ['Autre question', 'Bonjour, j’ai une question sur un téléphone, une réparation ou un accessoire', HE.other]],
    waNote: 'Le message s’ouvre dans WhatsApp en français et en hébreu : nous comprenons tout de suite votre demande. N’envoyez pas de numéro de pièce d’identité ni de carte bancaire.',
    coH: 'Les opérateurs que nous proposons', monthly: 'Ligne avec forfait mensuel', prepaid: 'Carte SIM prépayée (Talkman)',
    coM: ['Partner', 'Pelephone', 'Cellcom', 'HOT Mobile', 'Golan Telecom', 'wecom'], coP: ['019', 'Rami Levy', 'Pelephone', 'Cellcom', 'Partner'],
    preNote: 'Vous achetez la carte SIM et vous la rechargez, sans facture mensuelle. Il vous faut une SIM casher ? Écrivez-nous, et nous vous dirons ce qui convient.',
    faqH: 'Questions fréquentes',
    faq: [
      ['Peut-on changer d’opérateur et garder son numéro ?', 'En général oui. Le numéro reste, seuls l’opérateur et le forfait changent. Nous vérifions votre ligne avant de commencer.'],
      ['Faut-il d’abord résilier l’ancienne ligne ?', 'Non, ne la résiliez pas vous-même. L’ancienne ligne est fermée chez l’opérateur précédent une fois le transfert terminé.'],
      ['Que faut-il apporter ?', 'Votre téléphone, pour vérifier qu’il est compatible avec la carte SIM et le réseau, et votre dernière facture si vous changez d’opérateur. Si d’autres documents sont nécessaires, nous vous dirons lesquels à l’avance.'],
      ['Combien ça coûte ?', 'Le prix dépend de l’opérateur, du forfait et du nombre de lignes, et les offres changent. Écrivez-nous et vous aurez un prix avant de décider.'],
      ['Avec qui est signé le contrat ?', 'Avec l’opérateur. Il fournit le service et vous facture selon ses conditions. Nous vous aidons à choisir et à vous connecter.']],
    alsoH: 'Aussi au magasin', also: [['cat-supported.html', 'Téléphones'], ['cat-kosher.html', 'Téléphones casher'], ['repair.html', 'Réparation de téléphones, tablettes et ordinateurs'], ['cat-chargers.html', 'Chargeurs'], ['cat-cables.html', 'Câbles'], ['cat-headphones.html', 'Écouteurs et casques']], alsoNote: 'Ces pages sont en hébreu. Vous pouvez aussi nous demander sur WhatsApp.',
    visitH: 'Adresse et horaires', addr: '36 rue Herzl, Ashkelon (près de l’immeuble Gur)', hours: ['Dimanche, lundi, mercredi, jeudi : 10h30–18h00', 'Mardi : 10h30–15h00', 'Vendredi : 10h30–12h30', 'Samedi : fermé'], phone: 'Téléphone et WhatsApp', nav: 'Itinéraire dans Waze', home: 'Tout le site (en hébreu)', a11y: 'Accessibilité', langs: 'Langue', skip: 'Aller au contenu'
  },
  {
    code: 'ar', name: 'العربية', he: 'ערבית', locale: 'ar_AR', dir: 'rtl', shop: 'Hamachshir (המכשיר)',
    title: 'شريحة SIM في عسقلان (أشكلون): دفع مسبق وخط جديد | Hamachshir',
    desc: 'شرائح SIM في عسقلان (أشكلون): شريحة مدفوعة مسبقًا (توكمان)، خط جديد، أو الانتقال إلى شركة أخرى مع الاحتفاظ برقمك. متجر Hamachshir، شارع هرتسل 36. الأسعار عبر واتساب.',
    h1: 'شرائح SIM وخطوط هاتف في عسقلان (أشكلون)',
    lead: 'شريحة مدفوعة مسبقًا (توكمان)، خط جديد بباقة شهرية، أو الانتقال إلى شركة أخرى مع الاحتفاظ برقمك. راسلنا على واتساب، وسنبحث عن باقة تناسبك ونخبرك بالسعر.',
    wa: [['خط جديد', 'مرحبًا، أحتاج إلى خط جديد (شريحة SIM)', HE.line], ['تغيير الشركة مع الاحتفاظ بالرقم', 'مرحبًا، أريد تغيير الشركة والاحتفاظ برقمي', HE.port], ['شريحة مدفوعة مسبقًا (توكمان)', 'مرحبًا، أحتاج إلى شريحة مدفوعة مسبقًا (توكمان)', HE.prepaid], ['سؤال آخر', 'مرحبًا، لدي سؤال عن هاتف أو تصليح أو إكسسوار', HE.other]],
    waNote: 'تُفتح الرسالة في واتساب بالعربية والعبرية، فنفهم فورًا ما تحتاج إليه. لا ترسل رقم الهوية أو بيانات بطاقة الائتمان.',
    coH: 'الشركات التي نوصلك بها', monthly: 'خط بباقة شهرية', prepaid: 'شريحة مدفوعة مسبقًا (توكمان)',
    coM: ['بارتنر (Partner)', 'بيليفون (Pelephone)', 'سيلكوم (Cellcom)', 'هوت موبايل (HOT Mobile)', 'جولان تيليكوم (Golan Telecom)', 'wecom'], coP: ['019', 'رامي ليفي (Rami Levy)', 'بيليفون (Pelephone)', 'سيلكوم (Cellcom)', 'بارتنر (Partner)'],
    preNote: 'تشتري الشريحة وتشحنها، من دون فاتورة شهرية.',
    faqH: 'أسئلة شائعة',
    faq: [
      ['هل يمكنني تغيير الشركة والاحتفاظ برقمي؟', 'عادةً نعم. يبقى الرقم كما هو، وتتغير الشركة والباقة فقط. نفحص ذلك لخطك قبل أن نبدأ.'],
      ['هل يجب إلغاء الخط القديم أولًا؟', 'لا، لا تلغِه بنفسك. يُغلق الخط القديم لدى الشركة السابقة عند اكتمال الانتقال.'],
      ['ماذا أحضر معي؟', 'هاتفك، لنتأكد من أنه يناسب الشريحة والشبكة، وآخر فاتورة إذا كنت تغيّر الشركة. إذا لزمت مستندات أخرى فسنخبرك بها مسبقًا.'],
      ['كم السعر؟', 'يعتمد السعر على الشركة والباقة وعدد الخطوط، والعروض تتغير. راسلنا وستعرف السعر قبل أن تقرر.'],
      ['مع من يكون العقد؟', 'مع شركة الاتصالات. هي التي تقدم الخدمة وتصدر الفاتورة وفق شروطها. نحن نساعدك في الاختيار والاشتراك.']],
    alsoH: 'أيضًا في المتجر', also: [['cat-supported.html', 'هواتف'], ['repair.html', 'تصليح هواتف وأجهزة لوحية وحواسيب'], ['cat-chargers.html', 'شواحن'], ['cat-cables.html', 'كوابل'], ['cat-headphones.html', 'سماعات'], ['cat-speakers.html', 'مكبرات صوت']], alsoNote: 'هذه الصفحات بالعبرية. يمكنك أيضًا أن تسألنا على واتساب.',
    visitH: 'العنوان وساعات العمل', addr: 'شارع هرتسل 36، عسقلان (أشكلون)، بجانب مبنى غور', hours: ['الأحد، الاثنين، الأربعاء، الخميس: 10:30–18:00', 'الثلاثاء: 10:30–15:00', 'الجمعة: 10:30–12:30', 'السبت: مغلق'], phone: 'الهاتف وواتساب', nav: 'الاتجاهات في Waze', home: 'الموقع الكامل (بالعبرية)', a11y: 'إمكانية الوصول', langs: 'اللغة', skip: 'انتقل إلى المحتوى'
  }
];
