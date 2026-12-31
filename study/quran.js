/* ذاكرلي — قسم القرآن الكريم: آية آية بتلاوة قارئ، تفسير ميسّر، واختبار تسميع ومعاني
   البيانات في data/quran.js (window.QURAN) والنص القرآني متطابق حرفيًا مع المصدر. */
(function () {
  'use strict';

  var CSS = [
    '@font-face{font-family:"QuranText";font-style:normal;font-weight:400;font-display:swap;src:url(assets/fonts/scheherazade-new-arabic.woff2) format("woff2")}',
    '.qz-page{padding-bottom:40px}',
    '.qz-hero{background:var(--paper);border:var(--bw) solid var(--ink);border-radius:var(--r-hero);box-shadow:var(--sh);padding:20px 18px;margin:14px 0 6px}',
    '.qz-hero h1{font-family:var(--disp);font-size:30px;margin:6px 0 4px;color:var(--ink)}',
    '.qz-hero p{margin:0;color:var(--muted);font-size:15px;line-height:1.9}',
    '.qz-src{font-size:12.5px;color:var(--muted);line-height:1.9;margin:10px 2px 0}',
    '.qz-src b{color:var(--ink)}',
    '.qz-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:14px 0 4px}',
    '.qz-chip{border:2px solid var(--ink);background:var(--paper);border-radius:999px;padding:7px 14px;font-family:var(--font);font-size:14px;color:var(--ink);cursor:pointer}',
    '.qz-chip.on{background:var(--cobalt);color:#fff}',
    '.qz-btn{border:2px solid var(--ink);background:var(--lime);border-radius:14px;padding:10px 16px;font-family:var(--font);font-weight:700;font-size:15px;color:var(--ink);cursor:pointer;box-shadow:var(--sh-sm)}',
    '.qz-btn.ghost{background:var(--paper)}',
    '.qz-btn:disabled{opacity:.55;cursor:default;box-shadow:none}',
    '.qz-lab{font-size:13px;color:var(--muted);margin-inline-end:4px}',
    '.qz-note{background:var(--butter);border:2px solid var(--ink);border-radius:14px;padding:10px 12px;margin-top:12px;font-size:13.5px;line-height:1.9;color:var(--ink)}',
    '.qz-brief{background:var(--cream);border-top:1.5px dashed var(--dot);margin-top:12px;padding-top:10px;font-size:14.5px;line-height:2.05;color:var(--ink)}',
    '.qz-brief b{display:block;font-family:var(--disp);font-size:15px;margin-bottom:6px;color:var(--cobalt-d)}',
    '.qz-bsm{text-align:center;font-family:"QuranText","Aref Ruqaa",serif;font-size:26px;line-height:2;color:var(--ink);margin:16px 0 6px}',
    '.qz-ayah{background:var(--paper);border:2px solid var(--ink);border-radius:20px;padding:16px 16px 12px;margin:12px 0;box-shadow:var(--sh-sm)}',
    '.qz-ayah.playing{border-color:var(--cobalt);box-shadow:0 0 0 3px var(--cobalt-soft),var(--sh-sm)}',
    '.qz-ayah .top{display:flex;align-items:center;gap:10px;margin-bottom:10px}',
    '.qz-num{width:32px;height:32px;flex:0 0 32px;border-radius:50%;background:var(--cobalt-soft);color:var(--cobalt-d);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px}',
    '.qz-txt{font-family:"QuranText","Aref Ruqaa",serif;font-size:27px;line-height:2.05;color:var(--ink);text-align:right;transition:filter .18s}',
    '.qz-hide .qz-txt{filter:blur(7px);cursor:pointer}',
    '.qz-hide .qz-ayah.revealed .qz-txt{filter:none}',
    '.qz-play{margin-inline-start:auto;border:2px solid var(--ink);background:var(--paper);border-radius:12px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--ink);padding:0}',
    '.qz-play.on{background:var(--cobalt);color:#fff;border-color:var(--cobalt-d)}',
    '.qz-play svg{width:18px;height:18px}',
    '.qz-taf{display:none;border-top:1.5px dashed var(--dot);margin-top:10px;padding-top:10px;font-size:15px;line-height:2;color:var(--ink)}',
    '.qz-ayah.open .qz-taf{display:block}',
    '.qz-taf b{display:block;font-size:12.5px;color:var(--muted);margin-bottom:4px;font-weight:400}',
    '.qz-tog{border:none;background:none;color:var(--cobalt-d);font-family:var(--font);font-size:13.5px;cursor:pointer;padding:6px 0 0;text-decoration:underline}',
    '.qz-q{background:var(--paper);border:2px solid var(--ink);border-radius:20px;padding:14px 16px;margin:12px 0}',
    '.qz-q .qh{font-size:13px;color:var(--muted);margin-bottom:8px}',
    '.qz-q .qp{font-size:17px;line-height:1.95;margin-bottom:10px;color:var(--ink)}',
    '.qz-opt{display:block;width:100%;text-align:right;border:2px solid var(--dot);background:var(--cream);border-radius:14px;padding:11px 13px;margin:7px 0;font-family:var(--font);font-size:18px;color:var(--ink);cursor:pointer;line-height:1.85}',
    '.qz-opt.sel{border-color:var(--cobalt);background:var(--cobalt-soft)}',
    '.qz-opt.ok{border-color:#0a7d4b;background:#e6f7ee}',
    '.qz-opt.bad{border-color:var(--verm);background:#ffe9e4}',
    '.qz-why{display:none;margin-top:8px;font-size:14px;line-height:1.95;color:var(--muted);border-top:1.5px dashed var(--dot);padding-top:8px}',
    '.qz-q.done .qz-why{display:block}',
    '.qz-score{background:var(--ink);color:#fff;border-radius:20px;padding:16px;margin:14px 0;text-align:center;font-family:var(--disp);font-size:22px}',
    '.qz-score small{display:block;font-family:var(--font);font-size:14px;opacity:.85;margin-top:6px}',
    '.qz-entry{display:flex;gap:12px;align-items:center;background:var(--paper);border:var(--bw) solid var(--ink);border-radius:var(--r-card);box-shadow:var(--sh-sm);padding:14px 16px;margin:0 0 12px;text-decoration:none;color:var(--ink)}',
    '.qz-entry .ic{width:42px;height:42px;flex:0 0 42px;border-radius:12px;background:var(--lime);display:flex;align-items:center;justify-content:center;font-family:var(--disp);font-size:20px}',
    '.qz-entry b{display:block;font-family:var(--disp);font-size:18px}',
    '.qz-entry span{display:block;font-size:13px;color:var(--muted);margin-top:2px}'
  ].join('');

  function inject() {
    if (document.getElementById('qzcss')) return;
    var s = document.createElement('style');
    s.id = 'qzcss';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function ar(v) { return String(v == null ? '' : v).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var D = { reciters: [], lessons: [] };
  var CUR = { base: '#/quran', title: 'القرآن الكريم', kicker: 'مسار الأزهر', intro: '', sources: '', disclaimer: '', footer: '' };
  function pick(seg) {
    var t = !!(seg && seg[0] === 'tafseer');
    D = (t ? window.TAFSEER : window.QURAN) || { reciters: [], lessons: [] };
    CUR = {
      base: t ? '#/tafseer' : '#/quran',
      title: D.title || (t ? 'التفسير' : 'القرآن الكريم'),
      kicker: D.kicker || (t ? 'شرح مبسط' : 'مسار الأزهر'),
      intro: D.intro || 'كل درس: الآيات آية آية بتلاوة قارئ، وشرح مبسط للآية تحت كل آية، واختبار تسميع ومعاني في آخر الدرس.',
      sources: D.sources || '',
      disclaimer: D.disclaimer || '',
      footer: D.footer || ''
    };
  }
  function recs() { return D.reciters || []; }
  var rec = ls('qz-rec', 'alafasy');
  var hide = ls('qz-hide', '0') === '1';
  var audio = null, playing = -1, queue = [], lessonNow = null, fbTimer = null;

  var PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  var PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';

  /* أطوال السور — لتحويل رقم الآية العام لسورة وآية (للمصدر الاحتياطي) */
  var SURAH_LEN = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  function loc(g) {
    var s = 0, i;
    for (i = 0; i < SURAH_LEN.length; i++) {
      if (g <= s + SURAH_LEN[i]) return [i + 1, g - s];
      s += SURAH_LEN[i];
    }
    return [1, g];
  }
  var FB = { alafasy: 'Alafasy_128kbps', husary: 'Husary_128kbps', minshawi: 'Minshawy_Murattal_128kbps' };
  var FBWAIT = 5000;
  function audioURL(a) {
    return 'https://cdn.islamic.network/quran/audio/128/ar.' + rec + '/' + a.g + '.mp3';
  }
  function audioFB(a) {
    var p = loc(a.g);
    var s3 = ('00' + p[0]).slice(-3), a3 = ('00' + p[1]).slice(-3);
    return 'https://everyayah.com/data/' + (FB[rec] || FB.alafasy) + '/' + s3 + a3 + '.mp3';
  }

  function stop() {
    if (fbTimer) { clearTimeout(fbTimer); fbTimer = null; }
    if (audio) { try { audio.pause(); } catch (e) {} }
    playing = -1;
    queue = [];
    var on = document.querySelectorAll('.qz-play.on');
    for (var i = 0; i < on.length; i++) { on[i].className = 'qz-play'; on[i].innerHTML = PLAY; }
    var p = document.querySelectorAll('.qz-ayah.playing');
    for (var j = 0; j < p.length; j++) p[j].className = p[j].className.replace(' playing', '');
  }

  function playAyah(idx, chain) {
    var L = lessonNow;
    if (!L) return;
    if (audio && playing === idx && audio.paused === false) { stop(); return; }
    stop();
    var a = L.ayahs[idx];
    if (!a) return;
    audio = audio || new Audio();
    var started = false, fell = false;
    var clearFb = function () { if (fbTimer) { clearTimeout(fbTimer); fbTimer = null; } };
    var onStart = function () { started = true; clearFb(); };
    var tryFB = function () {
      if (fell || started) return;
      fell = true; clearFb();
      audio.src = audioFB(a);
      var p2 = audio.play();
      if (p2 && p2.catch) p2.catch(function () { stop(); });
    };
    audio.onplaying = onStart;
    audio.oncanplay = onStart;
    audio.onerror = tryFB;
    clearFb();
    fbTimer = setTimeout(function () { if (!started) tryFB(); }, FBWAIT);
    audio.src = audioURL(a);
    playing = idx;
    if (chain) queue = chain;
    var card = document.getElementById('qza' + a.n);
    if (card) {
      card.className += ' playing';
      var btn = card.querySelector('.qz-play');
      if (btn) { btn.className = 'qz-play on'; btn.innerHTML = PAUSE; }
    }
    audio.onended = function () {
      if (queue.length) {
        var nx = queue.shift();
        playAyah(nx, queue);
      } else { stop(); }
    };
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () { stop(); });
  }

  function appbar(title, back) {
    return '<header class="appbar">' +
      '<a class="ic" href="' + back + '" aria-label="رجوع">' + BACK + '</a>' +
      '<span class="appbar-title">' + esc(title) + '</span>' +
      '<a class="mk mkp" href="#/home" aria-label="ذاكرلي"></a>' +
      '</header>';
  }

  function index() {
    stop();
    var app = document.getElementById('app');
    var h = '<div class="app qz-page">' + appbar(CUR.title, '#/') +
      '<div class="qz-hero">' +
        '<span class="kicker cobalt">' + esc(CUR.kicker) + '</span>' +
        '<h1>' + esc(CUR.title) + '</h1>' +
        '<p>' + esc(CUR.intro) + '</p>' +
        (CUR.sources ? '<div class="qz-src">' + CUR.sources + '</div>' : '') +
        (CUR.disclaimer ? '<div class="qz-note">' + esc(CUR.disclaimer) + '</div>' : '') +
      '</div>' +
      '';
    function entry(L, n) {
      var best = ls('qz-best-' + L.id, '');
      return '<a class="qz-entry" href="' + CUR.base + '/' + L.id + '">' +
        '<span class="ic">' + ar(n) + '</span>' +
        '<span><b>' + esc(L.name) + '</b><span>' + esc(L.sub) + ' · ' + ar(L.ayahs.length) + ' آية' + ((L.quiz || []).length ? ' · ' + (L.quizTitle || 'اختبار') + ' ' + ar((L.quiz || []).length) + ' سؤال' : '') +
        (best ? ' · أحسن نتيجة ' + esc(best) : '') + '</span></span></a>';
    }
    var mainL = (D.lessons || []).filter(function (L) { return (L.section || 'main') !== 'basics'; });
    var baseL = (D.lessons || []).filter(function (L) { return (L.section || 'main') === 'basics'; });
    h += '<h2 class="sec-t">الدروس</h2>';
    mainL.forEach(function (L, i) { h += entry(L, i + 1); });
    if (baseL.length) {
      h += '<h2 class="sec-t">أساسيات ومراجعة</h2>';
      baseL.forEach(function (L, i) { h += entry(L, i + 1); });
    }
    h += '<div class="qz-src">' + (CUR.footer ? esc(CUR.footer) : 'الترتيب على مقرر الحفظ في خطة الأزهر. باقي الدروس بتنزل ورا بعض بالترتيب.') + '</div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  function lesson(L) {
    stop();
    lessonNow = L;
    var app = document.getElementById('app');
    var h = '<div class="app qz-page">' + appbar(L.name, CUR.base) +
      '<div class="qz-hero">' +
        '<span class="kicker cobalt">' + esc(L.kicker || 'درس') + '</span>' +
        '<h1>' + esc(L.name) + '</h1>' +
        '<p>' + esc(L.sub) + '</p>' +
        (L.brief ? '<div class="qz-brief"><b>شرح مبسط للدرس</b>' + esc(L.brief) + '</div>' : '') +
        (CUR.disclaimer ? '<div class="qz-note">' + esc(CUR.disclaimer) + '</div>' : '') +
      '</div>' +
      '<div class="qz-bar">' +
        '<span class="qz-lab">القارئ:</span>' +
        recs().map(function (r) {
          return '<button type="button" class="qz-chip' + (r.id === rec ? ' on' : '') + '" data-rec="' + r.id + '">' + esc(r.name) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="qz-bar">' +
        '<button type="button" class="qz-btn" id="qzall">شغّل الدرس كله</button>' +
        '<button type="button" class="qz-btn ghost" id="qzmem">' + (hide ? 'اقفل وضع التسميع' : 'وضع التسميع (نص مخفي)') + '</button>' +
      '</div>' +
      '<div id="qzlist"' + (hide ? ' class="qz-hide"' : '') + '>';

    var bsm = '';
    var firstA = L.ayahs[0];
    if (firstA) {
      var ft = firstA.t.split(' ');
      var w0 = (ft[0] || '').replace(/[\u064B-\u065F\u0670]/g, '');
      if (w0 === 'بسم' && ft.length > 4) {
        bsm = ft.slice(0, 4).join(' ');
      }
    }
    if (bsm) {
      h += '<div class="qz-bsm">' + esc(bsm) + '</div>';
    }
    L.ayahs.forEach(function (a, i) {
      h += '<div class="qz-ayah" id="qza' + a.n + '">' +
        '<div class="top"><span class="qz-num">' + ar(a.n) + '</span>' +
        '<button type="button" class="qz-play" data-i="' + i + '" aria-label="تشغيل">' + PLAY + '</button></div>' +
        '<div class="qz-txt" data-n="' + a.n + '">' + esc(bsm && i === 0 ? a.t.split(' ').slice(4).join(' ') : a.t) + '</div>' +
        '<button type="button" class="qz-tog" data-taf="' + a.n + '">التفسير</button>' +
        '<div class="qz-taf"><b>شرح مبسط للآية</b>' + (a.fx ? 'الشرح مذكور مع الآية اللي قبلها.' : esc(a.f)) + '</div>' +
        '</div>';
    });
    h += '</div>';

    if ((L.quiz || []).length) {
      h += '<h2 class="sec-t">' + esc(L.quizTitle || 'اختبار الدرس') + ' (' + ar(L.quiz.length) + ' سؤال)</h2>' +
        '<div class="srcnote">' + esc(L.quizNote || 'تسميع ومعاني. اختار إجابة، وفي الآخر اضغط «صحّح» تشوف درجتك وليه كل إجابة صح أو غلط.') + '</div>' +
        '<div id="qzq">';
      L.quiz.forEach(function (q, qi) {
        h += '<div class="qz-q" id="qzq' + qi + '">' +
          '<div class="qh">سؤال ' + ar(qi + 1) + ' — ' + (q.t === 'blank' ? 'تسميع: كمّل الآية' : 'معنى') + '</div>' +
          '<div class="qp">' + esc(q.q) + '</div>' +
          q.opts.map(function (o, oi) {
            return '<button type="button" class="qz-opt" data-q="' + qi + '" data-o="' + oi + '">' + esc(o) + '</button>';
          }).join('') +
          '<div class="qz-why">' + esc(q.why) + '</div>' +
          '</div>';
      });
      h += '</div><div class="qz-bar"><button type="button" class="qz-btn" id="qzsub">صحّح الاختبار</button>' +
        '<button type="button" class="qz-btn ghost" id="qzretry">امتحن تاني</button></div><div id="qzres"></div>';
    }

    h += '<div class="qz-src">النص القرآني برسم المصحف: مشروع تنزيل (tanzil.net) عبر alquran.cloud، ومقابَل على نسخة Quran.com. التفسير: «الميسّر» — مجمع الملك فهد. التلاوة: ' +
      recs().map(function (r) { return esc(r.name); }).join(' / ') + ' (تسجيلات آية بآية).</div></div>';

    app.innerHTML = h;
    window.scrollTo(0, 0);
    wire(L);
  }

  function wire(L) {
    var app = document.getElementById('app');

    Array.prototype.forEach.call(app.querySelectorAll('.qz-chip'), function (b) {
      b.addEventListener('click', function () {
        rec = b.getAttribute('data-rec');
        ss('qz-rec', rec);
        Array.prototype.forEach.call(app.querySelectorAll('.qz-chip'), function (x) {
          x.className = 'qz-chip' + (x.getAttribute('data-rec') === rec ? ' on' : '');
        });
        if (playing >= 0) { var was = playing; stop(); playAyah(was); }
      });
    });

    app.onclick = function (e) {
      var t = e.target;
      var pb = t.closest ? t.closest('.qz-play') : null;
      if (pb) { playAyah(parseInt(pb.getAttribute('data-i'), 10)); return; }
      var tg = t.closest ? t.closest('.qz-tog') : null;
      if (tg) {
        var card = tg.parentNode;
        card.className = card.className.indexOf('open') >= 0 ? card.className.replace(' open', '') : card.className + ' open';
        return;
      }
      var ob = t.closest ? t.closest('.qz-opt') : null;
      if (ob) {
        var qi = ob.getAttribute('data-q');
        var box = document.getElementById('qzq' + qi);
        if (box.className.indexOf('done') >= 0) return;
        Array.prototype.forEach.call(box.querySelectorAll('.qz-opt'), function (x) { x.className = 'qz-opt'; });
        ob.className = 'qz-opt sel';
        return;
      }
      var txt = t.closest ? t.closest('.qz-txt') : null;
      if (txt && hide) {
        var c2 = txt.parentNode;
        c2.className += ' revealed';
      }
    };

    var all = document.getElementById('qzall');
    if (all) all.addEventListener('click', function () {
      var chain = L.ayahs.map(function (a, i) { return i; }).slice(1);
      playAyah(0, chain);
    });

    var mem = document.getElementById('qzmem');
    if (mem) mem.addEventListener('click', function () {
      hide = !hide;
      ss('qz-hide', hide ? '1' : '0');
      var list = document.getElementById('qzlist');
      list.className = hide ? 'qz-hide' : '';
      Array.prototype.forEach.call(list.querySelectorAll('.qz-ayah'), function (c) { c.className = c.className.replace(' revealed', ''); });
      mem.textContent = hide ? 'اقفل وضع التسميع' : 'وضع التسميع (نص مخفي)';
    });

    var sub = document.getElementById('qzsub');
    if (sub) sub.addEventListener('click', function () {
      var got = 0, total = L.quiz.length;
      L.quiz.forEach(function (q, qi) {
        var box = document.getElementById('qzq' + qi);
        var sel = box.querySelector('.qz-opt.sel');
        var right = box.querySelectorAll('.qz-opt')[q.k];
        if (sel) {
          var oi = parseInt(sel.getAttribute('data-o'), 10);
          if (oi === q.k) { got++; sel.className = 'qz-opt ok'; }
          else { sel.className = 'qz-opt bad'; right.className = 'qz-opt ok'; }
        } else {
          right.className = 'qz-opt ok';
        }
        box.className = 'qz-q done';
      });
      var res = document.getElementById('qzres');
      var pct = Math.round(got / total * 100);
      var msg = pct >= 90 ? 'ممتاز، حفظك ثابت' : pct >= 70 ? 'كويس، راجع اللي غلطت فيه' : pct >= 50 ? 'نص الطريق — راجع الدرس تاني' : 'ارجع اسمع الآيات تاني قبل ما تعيد';
      res.innerHTML = '<div class="qz-score">درجتك ' + ar(got) + ' من ' + ar(total) + ' (' + ar(pct) + '٪)<small>' + msg + '</small></div>';
      var key = 'qz-best-' + L.id;
      var old = ls(key, '');
      var oldN = old ? parseInt(old.split('/')[0], 10) : -1;
      if (got > oldN) ss(key, got + '/' + total);
      res.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    var retry = document.getElementById('qzretry');
    if (retry) retry.addEventListener('click', function () {
      Array.prototype.forEach.call(document.querySelectorAll('.qz-q'), function (box) {
        box.className = 'qz-q';
        Array.prototype.forEach.call(box.querySelectorAll('.qz-opt'), function (x) { x.className = 'qz-opt'; });
      });
      document.getElementById('qzres').innerHTML = '';
      window.scrollTo(0, 0);
    });
  }

  /* لو الطالب خرج من القسم والقارئ شغّال: اقفله */
  window.addEventListener('hashchange', function () {
    if ((location.hash || '').indexOf('#/quran') !== 0) stop();
  });

  window.Quran = {
    render: function (seg) {
      inject();
      pick(seg);
      document.body.className = 'theme-light';
      document.documentElement.setAttribute('data-theme', 'theme-light');
      var id = seg && seg[1];
      if (!id) { lessonNow = null; return index(); }
      var L = null;
      (D.lessons || []).forEach(function (x) { if (String(x.id) === String(id)) L = x; });
      if (!L) { lessonNow = null; return index(); }
      return lesson(L);
    }
  };
})();
