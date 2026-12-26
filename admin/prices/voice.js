/* מצב קולי למסך המחירים: מקריא שם מוצר, מקשיב למחיר, חוזר עליו ועובר למוצר הבא.
   משתמש רק בדיבור ובזיהוי הדיבור של הדפדפן. המחירים נשמרים כטיוטה, ועולים לאתר רק בלחיצה על "שמירה לאתר". */
(function () {
  'use strict';

  /* ---------- מספרים בעברית ---------- */
  var UNITS = { 'אחד': 1, 'אחת': 1, 'שתיים': 2, 'שניים': 2, 'שתים': 2, 'שנים': 2, 'שתי': 2, 'שני': 2, 'שלוש': 3, 'שלושה': 3, 'שלושת': 3, 'ארבע': 4, 'ארבעה': 4, 'ארבעת': 4, 'חמש': 5, 'חמישה': 5, 'חמשת': 5, 'חמשה': 5, 'שש': 6, 'שישה': 6, 'ששת': 6, 'ששה': 6, 'שבע': 7, 'שבעה': 7, 'שבעת': 7, 'שמונה': 8, 'שמונת': 8, 'תשע': 9, 'תשעה': 9, 'תשעת': 9 };
  var TENS = { 'עשר': 10, 'עשרה': 10, 'עשרת': 10, 'עשרים': 20, 'שלושים': 30, 'ארבעים': 40, 'חמישים': 50, 'חמשים': 50, 'שישים': 60, 'ששים': 60, 'שבעים': 70, 'שמונים': 80, 'תשעים': 90, 'מאה': 100, 'מאתיים': 200, 'מאתים': 200, 'אלפיים': 2000 };
  var FILLER = { 'שקל': 1, 'שקלים': 1, 'שח': 1, 'מחיר': 1, 'המחיר': 1, 'זה': 1, 'יהיה': 1, 'עולה': 1 };
  var COMMANDS = {
    skip: ['דלג', 'דלגי', 'לדלג', 'תדלג', 'הבא', 'הלאה', 'בלי מחיר', 'לבירור', 'לבירור מחיר'],
    back: ['חזור', 'תחזור', 'אחורה', 'חזור אחורה', 'טעות', 'לא נכון', 'תיקון', 'הקודם'],
    hide: ['הסתר', 'תסתיר', 'להסתיר', 'הסתרה', 'הסתר מוצר'],
    again: ['שוב', 'עוד פעם', 'מה', 'תגיד שוב', 'חזור שוב'],
    stop: ['עצור', 'תעצור', 'לעצור', 'סיום', 'סיימתי', 'די', 'סטופ', 'מספיק']
  };
  /* סכום תקין רק כשכל חלק קטן מהחלק שלפניו ("אלף מאתיים תשעים"). "99 90" לא מתקבל, כדי לא לנחש מחיר */
  function add(parts) {
    for (var i = 1; i < parts.length; i++) {
      var place = 1; while (parts[i - 1] % (place * 10) === 0) place *= 10;
      if (parts[i] >= place) return null;
    }
    return parts.length ? parts.reduce(function (a, b) { return a + b; }, 0) : null;
  }
  function parsePrice(text) {
    var t = String(text).replace(/[\u0591-\u05C7\u200e\u200f]/g, '').replace(/[₪"״'׳?!]/g, '').replace(/(\d),(?=\d{3}(\D|$))/g, '$1').replace(/[.,](?=\s|$)/g, ' ').replace(/[-־]/g, ' ');
    var parts = [], thousands = false, words = t.split(/\s+/).filter(Boolean);
    for (var i = 0; i < words.length; i++) {
      var raw = words[i], w = raw, last = parts[parts.length - 1];
      if (FILLER[w]) continue;
      if (/^ו?\d+$/.test(w)) { parts.push(Number(w.replace('ו', ''))); continue; }
      if (w.length > 2 && w[0] === 'ו') w = w.slice(1);
      if (w === 'מאות') { if (!(last >= 3 && last <= 9)) return null; parts[parts.length - 1] = last * 100; continue; }
      if (w === 'אלף' || w === 'אלפים') {
        if (thousands) return null;
        var n = parts.length ? add(parts) : 1;
        if (!n || n >= 1000 || (w === 'אלפים' && !parts.length)) return null;
        parts = [n * 1000]; thousands = true; continue;
      }
      if ((w === 'עשר' || w === 'עשרה') && raw === w && last >= 1 && last <= 9) { parts[parts.length - 1] = last + 10; continue; }
      var v = UNITS[w] || TENS[w];
      if (!v) return null;
      parts.push(v);
    }
    var sum = add(parts);
    return sum >= 1 && sum <= 20000 ? sum : null;
  }
  function parseCommand(text) {
    var t = String(text).replace(/[.,?!]/g, '').replace(/\s+/g, ' ').trim();
    for (var c in COMMANDS) if (COMMANDS[c].indexOf(t) >= 0) return c;
    return null;
  }
  /* הדפדפן מחזיר כמה אפשרויות. לוקחים את הראשונה שיש לה משמעות */
  function understand(texts) {
    for (var i = 0; i < texts.length; i++) {
      var c = parseCommand(texts[i]); if (c) return { cmd: c };
      var p = parsePrice(texts[i]); if (p) return { price: p };
    }
    return null;
  }

  /* ---------- דיבור והקשבה ---------- */
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis, voice = null, audio = null;
  function findVoice() {
    var all = synth ? synth.getVoices().filter(function (v) { return /^(he|iw)\b/i.test(v.lang.replace('_', '-')); }) : [];
    voice = all.filter(function (v) { return /natural|online/i.test(v.name); })[0] || all[0] || null;
    return voice;
  }
  function waitVoice() {
    return new Promise(function (ok) {
      var n = 0;
      (function look() { if (findVoice() || ++n > 10 || !synth) ok(voice); else setTimeout(look, 150); })();
    });
  }
  function beep() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      var o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 740; g.gain.value = 0.08; o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + 0.12);
    } catch (e) { /* בלי צליל */ }
  }
  function say(text) {
    return new Promise(function (ok) {
      if (!voice) { beep(); setTimeout(ok, 250); return; }
      var u = new SpeechSynthesisUtterance(text), done = false;
      function end() { if (!done) { done = true; clearTimeout(t); say.last = null; ok(); } }
      u.voice = voice; u.lang = voice.lang; u.rate = 1.1;
      u.onend = u.onerror = end;
      /* יש דפדפנים שלא מודיעים שהדיבור נגמר */
      var t = setTimeout(end, 3000 + text.length * 130);
      say.last = u;
      synth.cancel(); synth.speak(u);
    });
  }

  var ERR = {
    'not-allowed': 'אין אישור למיקרופון. צריך לאשר מיקרופון לאתר הזה בהגדרות הדפדפן, ובאייפון גם להפעיל את Siri.',
    'service-not-allowed': 'זיהוי הדיבור כבוי במכשיר. באייפון צריך להפעיל את Siri והכתבה בהגדרות.',
    'audio-capture': 'לא נמצא מיקרופון.',
    'language-not-supported': 'הדפדפן הזה לא מזהה עברית. כדאי לנסות Chrome.',
    'network': 'שירות זיהוי הדיבור של הדפדפן לא זמין. בדקו את החיבור או נסו Chrome.'
  };

  /* ---------- מהלך השאלות ----------
     api: { box, items: [], label(x), get(x), old(x), setPrice(x,v), setHidden(x,v), done(key), finish() } */
  function start(api) {
    var i = 0, turn = 0, rec = null, quiet = 0, misses = 0, closed = false, lock = null, trail = [], first = true;
    var box = api.box;
    function el(s) { return box.querySelector(s); }
    function status(t, cls) { el('.v-status').textContent = t; el('.v-status').className = 'v-status ' + (cls || ''); }
    function money(n) { return n ? '₪' + n.toLocaleString('en-US') : 'בלי מחיר'; }

    box.innerHTML = '<div class="v-top"><span class="v-count"></span><button type="button" class="link" data-v="stop">סיום ובדיקה</button></div>' +
      '<div class="v-prev" aria-live="polite"></div><div class="v-pic"></div><h2 class="v-name"></h2><p class="v-now"></p>' +
      '<p class="v-status" role="status"></p><button type="button" class="primary" data-v="listen" hidden>להמשיך להקשיב</button>' +
      '<form class="v-type"><label>או להקליד <span class="money">₪<input type="text" inputmode="numeric" autocomplete="off"></span></label><button type="submit" class="link">אישור</button></form>' +
      '<div class="v-acts"><button type="button" data-v="back">חזור</button><button type="button" data-v="skip">דלג</button><button type="button" data-v="hide">הסתר</button><button type="button" data-v="again">שוב</button></div>' +
      '<p class="v-help">אפשר גם להגיד: "דלג", "חזור", "הסתר", "שוב", "עצור".</p><p class="v-novoice" hidden>בדפדפן הזה אין קול בעברית, אז השמות רק מוצגים על המסך. ב-Edge במחשב הם גם מוקראים.</p>';

    function halt() {
      turn++;
      if (rec) { var r = rec; rec = null; try { r.abort(); } catch (e) { /* כבר נעצר */ } }
      if (synth) synth.cancel();
      el('[data-v=listen]').hidden = true;
    }
    function pause(text, cls) { halt(); status(text, cls); el('[data-v=listen]').hidden = false; }
    function draw() {
      var x = api.items[i];
      el('.v-count').textContent = 'מוצר ' + (i + 1) + ' מתוך ' + api.items.length;
      el('.v-pic').innerHTML = x.img;
      el('.v-name').textContent = x.name;
      var old = api.old(x);
      el('.v-now').textContent = 'עכשיו: ' + money(api.get(x)) + (old ? ' · לפני מבצע: ' + money(old) : '');
      el('.v-type input').value = '';
    }
    async function ask(before) {
      halt();
      var me = turn;
      draw(); quiet = 0; misses = 0;
      status('מקריא...');
      await say((before ? before + '. ' : '') + api.items[i].name + (first ? '. מה המחיר?' : ''));
      first = false;
      if (me === turn && !closed) listen();
    }
    function listen() {
      var me = turn, texts = [], error = '';
      var r = rec = new Rec();
      r.lang = 'he-IL'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
      r.onstart = function () { if (me === turn) status('מקשיב, אפשר להגיד מחיר', 'on'); };
      r.onresult = function (e) {
        if (me !== turn) return;
        var res = e.results[e.results.length - 1];
        texts = [].map.call(res, function (a) { return a.transcript; });
        /* תוצאה שנחתכה לכמה קטעים: מחברים אותם */
        if (e.results.length > 1) texts.unshift([].map.call(e.results, function (s) { return s[0].transcript; }).join(' '));
        status('שמעתי: ' + texts[0], 'on');
      };
      r.onerror = function (e) { error = e.error; };
      r.onend = function () {
        if (me !== turn) return;
        rec = null;
        if (texts.length) { heard(texts); return; }
        if (ERR[error]) { pause(ERR[error], 'err'); return; }
        if (++quiet >= 4) { pause('לא שמעתי כלום. לחצו כשתרצו להמשיך.'); return; }
        setTimeout(function () { if (me === turn) listen(); }, 200);
      };
      try { r.start(); } catch (e) { pause('לחצו כדי להמשיך להקשיב.'); }
    }
    async function heard(texts) {
      var got = understand(texts), me = turn;
      if (got) { act(got.cmd || 'price', got.price); return; }
      if (++misses >= 3) { pause('לא הצלחתי להבין "' + texts[0] + '". אפשר להקליד את המחיר או לנסות שוב.', 'err'); return; }
      status('לא הבנתי "' + texts[0] + '". נסו שוב', 'err');
      await say('לא הבנתי, שוב');
      if (me === turn) listen();
    }
    function next(spoken, shown) {
      el('.v-prev').textContent = shown;
      trail.push(i);
      api.done(api.items[i].key);
      if (++i >= api.items.length) { finish(spoken); return; }
      ask(spoken);
    }
    function act(cmd, price) {
      var x = api.items[i];
      if (cmd === 'price') { api.setPrice(x, price); next(price + ' שקל', x.name + ': ' + money(price)); }
      else if (cmd === 'skip') next('', x.name + ': דילגת');
      else if (cmd === 'hide') { api.setHidden(x, true); next('הוסתר', x.name + ': יוסתר'); }
      else if (cmd === 'again') ask();
      else if (cmd === 'stop') finish('');
      else if (cmd === 'back') {
        if (trail.length) { i = trail.pop(); api.setHidden(api.items[i], false); }
        el('.v-prev').textContent = '';
        ask('חזרנו');
      }
    }
    async function finish(spoken) {
      if (closed) return;
      closed = true; halt();
      if (lock) lock.release().catch(function () {});
      document.removeEventListener('visibilitychange', onHide);
      box.onclick = box.onsubmit = null;
      api.finish();
      await say((spoken ? spoken + '. ' : '') + 'סיימנו. עכשיו בודקים ושומרים');
    }
    function onHide() { if (document.hidden && !closed) pause('הקולי נעצר כי עברת למסך אחר.'); }

    box.onclick = function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return;
      if (b.dataset.v === 'listen') { halt(); quiet = 0; misses = 0; listen(); } else act(b.dataset.v);
    };
    el('.v-type input').onfocus = function () { pause('אפשר להקליד את המחיר.'); };
    box.onsubmit = function (e) {
      e.preventDefault();
      var p = parsePrice(el('.v-type input').value);
      if (p) act('price', p); else status('רק מספר שלם, בלי אגורות', 'err');
    };
    document.addEventListener('visibilitychange', onHide);
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { lock = l; if (closed) l.release(); }).catch(function () {});
    draw(); status('מתחילים...');
    /* אייפון: הדיבור נפתח רק מתוך לחיצה, לכן משמיעים משהו מיד */
    if (synth) synth.speak(new SpeechSynthesisUtterance(' '));
    waitVoice().then(function (v) { if (closed) return; el('.v-novoice').hidden = !!v; ask(); });
  }

  window.HMVoice = { supported: !!Rec, start: start, parsePrice: parsePrice, understand: understand };
})();
