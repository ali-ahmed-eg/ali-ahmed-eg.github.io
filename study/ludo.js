/* منصة على احمد صلاح — استراحة · لودو
   محرك اللعبة كله هنا: لوحة ١٥×١٥، مسار ٥٢ خانة، ممرات البيت، قواعد كاملة، وكمبيوتر بيلعب معقول.
   وفيه وضع تاني: تلعب مع صاحبك على نفس اللوحة من موبايلين — غرفة بكود على قنوات Supabase Realtime
   (broadcast + presence) بالمفتاح العام، من غير أي جدول ولا فنكشن على السيرفر.
   من غير أي مكتبة خارجية غير supabase-js اللي الصفحة محمّلاها أصلاً. */
(function () {
  'use strict';

  var PATH = [
    [6,1],[6,2],[6,3],[6,4],[6,5],
    [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
    [0,7],
    [0,8],
    [1,8],[2,8],[3,8],[4,8],[5,8],
    [6,9],[6,10],[6,11],[6,12],[6,13],[6,14],
    [7,14],
    [8,14],[8,13],[8,12],[8,11],[8,10],[8,9],
    [9,8],[10,8],[11,8],[12,8],[13,8],[14,8],
    [14,7],
    [14,6],[13,6],[12,6],[11,6],[10,6],[9,6],
    [8,5],[8,4],[8,3],[8,2],[8,1],[8,0],
    [7,0],
    [6,0]
  ];
  var START = { 0: 51, 1: 12, 2: 25, 3: 38 };
  var HOME = {
    0: [[7,1],[7,2],[7,3],[7,4],[7,5]],
    1: [[1,7],[2,7],[3,7],[4,7],[5,7]],
    2: [[7,13],[7,12],[7,11],[7,10],[7,9]],
    3: [[13,7],[12,7],[11,7],[10,7],[9,7]]
  };
  var YARD = { 0: [0,0], 1: [0,9], 2: [9,9], 3: [9,0] };
  var SAFE = {};
  [51, 12, 25, 38].forEach(function (i) { SAFE[i] = 1; });
  [7, 20, 33, 46].forEach(function (i) { SAFE[i] = 1; });

  var FINISH = 56;
  var LAST_RING = 50;

  var HOUSE_COL = {
    0: { main: '#d95b7a', soft: '#fbe9ee', name: 'الوردي' },
    1: { main: '#6f3bd6', soft: '#efe9fd', name: 'البنفسجي' },
    2: { main: '#17a398', soft: '#e3f6f4', name: 'التركواز' },
    3: { main: '#e0a52a', soft: '#fdf3df', name: 'الذهبي' }
  };

  var YOU = 3, CPU = 1;

  function newGame() {
    return { turn: 0, dice: null, tokens: [[-1, -1, -1, -1], [-1, -1, -1, -1]], over: null };
  }
  function house(p) { return p === 0 ? YOU : CPU; }
  function ringIndex(p, s) { return (START[house(p)] + s) % 52; }

  function tokensOnCell(st, p, absIdx) {
    var out = [], a = st.tokens[p];
    for (var i = 0; i < 4; i++) if (a[i] >= 0 && a[i] <= LAST_RING && ringIndex(p, a[i]) === absIdx) out.push(i);
    return out;
  }

  function legalMoves(st, die, p) {
    var moves = [], a = st.tokens[p], yardDone = false;
    for (var i = 0; i < 4; i++) {
      var s = a[i];
      if (s === -1) {
        if (die !== 6) continue;
        if (yardDone) continue;
        var abs = ringIndex(p, 0);
        if (tokensOnCell(st, p, abs).length >= 4) continue;
        yardDone = true;
        moves.push({ token: i, from: -1, to: 0, die: die, kind: 'out' });
        continue;
      }
      if (s >= FINISH) continue;
      var to = s + die;
      if (to > FINISH) continue;
      moves.push({ token: i, from: s, to: to, die: die, kind: to === FINISH ? 'home' : (to > LAST_RING ? 'run' : 'ring') });
    }
    return moves;
  }

  function applyMove(st, mv, p) {
    var ev = { capture: [], home: false, out: mv.from === -1 };
    st.tokens[p][mv.token] = mv.to;
    if (mv.to <= LAST_RING) {
      var abs = ringIndex(p, mv.to);
      if (!SAFE[abs]) {
        var o = 1 - p;
        for (var i = 0; i < 4; i++) {
          var s = st.tokens[o][i];
          if (s >= 0 && s <= LAST_RING && ringIndex(o, s) === abs) {
            st.tokens[o][i] = -1;
            ev.capture.push(i);
          }
        }
      }
    }
    if (mv.to === FINISH) ev.home = true;
    if (st.tokens[p].every(function (s) { return s === FINISH; })) st.over = p;
    return ev;
  }

  function homeCount(st, p) {
    return st.tokens[p].filter(function (s) { return s === FINISH; }).length;
  }

  function scoreMove(st, mv, p) {
    var sc = 0, o = 1 - p;
    if (mv.from === -1) sc += 55;
    if (mv.to === FINISH) sc += 90;
    else if (mv.to > LAST_RING) sc += 34 + (mv.to - LAST_RING) * 3;
    var absTo = mv.to <= LAST_RING ? ringIndex(p, mv.to) : -1;
    if (absTo >= 0) {
      if (!SAFE[absTo]) {
        var kill = 0;
        for (var i = 0; i < 4; i++) {
          var s = st.tokens[o][i];
          if (s >= 0 && s <= LAST_RING && ringIndex(o, s) === absTo) kill++;
        }
        if (kill) sc += 100 + kill * 20;
      }
      var risk = 0;
      for (var j = 0; j < 4; j++) {
        var t = st.tokens[o][j];
        if (t < 0 || t > LAST_RING) continue;
        var d = (absTo - ringIndex(o, t) + 52) % 52;
        if (d >= 1 && d <= 6) risk = Math.max(risk, 7 - d);
      }
      if (risk && !SAFE[absTo]) sc -= 18 * risk;
      if (SAFE[absTo]) sc += 12;
    }
    sc += mv.to * 0.25;
    return sc;
  }

  function aiPick(st, die, p, rnd) {
    var mv = legalMoves(st, die, p);
    if (!mv.length) return null;
    var best = -1e9, pick = null;
    for (var i = 0; i < mv.length; i++) {
      var sc = scoreMove(st, mv[i], p) + (rnd ? rnd() * 6 : 0);
      if (sc > best) { best = sc; pick = mv[i]; }
    }
    return pick;
  }

  var AC = null;
  function beep(freq, dur, type, vol) {
    if (G.muted) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      AC = AC || new Ctx();
      if (AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.value = vol == null ? 0.05 : vol;
      o.connect(g); g.connect(AC.destination);
      var t = AC.currentTime;
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.02);
    } catch (e) {}
  }

  var G = {
    st: null, busy: false, muted: false, level: 'easy', moves: [], anim: [], canvas: null,
    ctx: null, size: 0, die: 1, root: null, msg: '', saved: null,
    me: 0, mode: 'cpu'
  };

  function loadMute() { try { return localStorage.getItem('alowa_ludo_mute') === '1'; } catch (e) { return false; } }
  function loadLevel() { try { return localStorage.getItem('alowa_ludo_level') === 'normal' ? 'normal' : 'easy'; } catch (e) { return 'easy'; } }
  function saveLevel(v) { try { localStorage.setItem('alowa_ludo_level', v); } catch (e) {} }

  /* الكمبيوتر في المستوى السهل بيلعب كويس بس بيغلط: ساعات بيسيب أحسن قطعة أو فرصة قتل */
  function easyPick(st, die) {
    var mv = legalMoves(st, die, 1);
    if (!mv.length) return null;
    if (Math.random() < 0.65) return mv[Math.floor(Math.random() * mv.length)];
    return aiPick(st, die, 1);
  }
  function saveMute(v) { try { localStorage.setItem('alowa_ludo_mute', v ? '1' : '0'); } catch (e) {} }

  function cell() { return G.size / 15; }

  function homeSlot(p, ti) {
    var slots = p === 0 ? [[0.35, 0.35], [0.35, 1.05], [1.05, 0.35], [1.05, 1.05]]
                        : [[1.05, 1.05], [1.05, 0.35], [0.35, 1.05], [0.35, 0.35]];
    return slots[ti] || [0.7, 0.7];
  }

  function tokenCell(p, s, ti) {
    var h = house(p);
    if (s < 0) {
      var y = YARD[h];
      var fx = [0.28, 0.28, 0.72, 0.72][ti], fy = [0.28, 0.72, 0.28, 0.72][ti];
      return [y[0] + 1 + fy * 4, y[1] + 1 + fx * 4];
    }
    if (s <= LAST_RING) return PATH[ringIndex(p, s)];
    if (s < FINISH) return HOME[h][s - LAST_RING - 1];
    var n = homeSlot(p, ti);
    return [6.6 + n[0], 6.6 + n[1]];
  }
  function px(rc) { var c = cell(); return [(rc[1] + 0.5) * c, (rc[0] + 0.5) * c]; }

  function colOf(h) {
    return (h === YOU || h === CPU) ? HOUSE_COL[h] : { main: '#d5d0e2', soft: '#f4f2f8' };
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function draw() {
    var ctx = G.ctx; if (!ctx || !G.st) return;
    var c = cell(), S = G.size;
    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = '#fbfaff'; ctx.fillRect(0, 0, S, S);

    [0, 1, 2, 3].forEach(function (h) {
      var y = YARD[h], col = colOf(h);
      var active = (h === YOU || h === CPU);
      ctx.globalAlpha = active ? 1 : 0.5;
      ctx.fillStyle = col.main;
      rr(ctx, y[1] * c + c * 0.12, y[0] * c + c * 0.12, c * 5.76, c * 5.76, c * 0.7);
      ctx.fill();
      ctx.fillStyle = '#fff';
      rr(ctx, y[1] * c + c * 1.05, y[0] * c + c * 1.05, c * 3.9, c * 3.9, c * 0.45);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    PATH.forEach(function (rc, i) {
      var startH = null;
      [0, 1, 2, 3].forEach(function (h) { if (START[h] === i) startH = h; });
      var x = rc[1] * c + 1, y = rc[0] * c + 1, w = c - 2;
      if (startH !== null) {
        ctx.fillStyle = colOf(startH).main;
        ctx.globalAlpha = (startH === YOU || startH === CPU) ? 1 : 0.55;
        rr(ctx, x, y, w, w, c * 0.16); ctx.fill(); ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#e9e6f5';
        ctx.lineWidth = 1;
        rr(ctx, x, y, w, w, c * 0.16); ctx.fill(); ctx.stroke();
        if (SAFE[i]) {
          ctx.fillStyle = '#c9c2e0';
          ctx.beginPath(); ctx.arc((rc[1] + 0.5) * c, (rc[0] + 0.5) * c, c * 0.13, 0, 6.284); ctx.fill();
        }
      }
    });

    [0, 1, 2, 3].forEach(function (h) {
      var col = colOf(h), active = (h === YOU || h === CPU);
      HOME[h].forEach(function (rc) {
        ctx.globalAlpha = active ? 1 : 0.55;
        ctx.fillStyle = col.soft;
        ctx.strokeStyle = col.main;
        ctx.lineWidth = 1;
        rr(ctx, rc[1] * c + 1, rc[0] * c + 1, c - 2, c - 2, c * 0.16);
        ctx.fill(); ctx.stroke();
        ctx.globalAlpha = 1;
      });
    });

    var cx = 7.5 * c, cy = 7.5 * c, half = 1.5 * c;
    /* أربع مثلثات: فوق (البنفسجي) يمين (التركواز) تحت (الذهبي) شمال (الوردي) */
    [[1, [cx - half, cy - half], [cx + half, cy - half]],
     [2, [cx + half, cy - half], [cx + half, cy + half]],
     [3, [cx + half, cy + half], [cx - half, cy + half]],
     [0, [cx - half, cy + half], [cx - half, cy - half]]].forEach(function (t) {
      var h = t[0], col = colOf(h), active = (h === YOU || h === CPU);
      ctx.globalAlpha = active ? 1 : 0.5;
      ctx.fillStyle = col.main;
      ctx.beginPath();
      ctx.moveTo(t[1][0], t[1][1]);
      ctx.lineTo(t[2][0], t[2][1]);
      ctx.lineTo(cx, cy);
      ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
    });
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(cx, cy, c * 0.3, 0, 6.284); ctx.fill();

    var pulse = (Math.sin(Date.now() / 320) + 1) / 2;
    for (var p = 0; p < 2; p++) {
      for (var i = 0; i < 4; i++) {
        var a = G.anim.filter(function (x) { return x.p === p && x.i === i; })[0];
        var rc = a ? [a.r, a.c] : tokenCell(p, G.st.tokens[p][i], i);
        var pt = px(rc);
        var playable = p === G.me && !G.busy && G.moves.some(function (m) { return m.token === i; });
        var R = c * 0.34;
        if (playable) {
          ctx.beginPath(); ctx.arc(pt[0], pt[1], R + c * (0.12 + pulse * 0.1), 0, 6.284);
          ctx.fillStyle = 'rgba(224,165,42,.3)'; ctx.fill();
        }
        ctx.beginPath(); ctx.arc(pt[0] + 0.8, pt[1] + 1.4, R, 0, 6.284);
        ctx.fillStyle = 'rgba(20,11,49,.14)'; ctx.fill();
        ctx.beginPath(); ctx.arc(pt[0], pt[1], R, 0, 6.284);
        ctx.fillStyle = HOUSE_COL[house(p)].main; ctx.fill();
        ctx.lineWidth = Math.max(1.6, c * 0.055); ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.beginPath(); ctx.arc(pt[0], pt[1], R * 0.34, 0, 6.284);
        ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
      }
    }
  }

  var raf = null;
  function loop() {
    draw();
    var live = G.anim.some(function (a) { return !a.done; }) || G.moves.length;
    if (live) raf = requestAnimationFrame(loop);
    else { raf = null; draw(); }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }

  function animateSteps(p, i, fromS, toS, cb) {
    var cells = [];
    for (var s = fromS + 1; s <= toS; s++) cells.push(tokenCell(p, s, i));
    var per = 105, k = 0;
    function next() {
      if (k >= cells.length) {
        G.anim = G.anim.filter(function (x) { return !(x.p === p && x.i === i); });
        draw(); cb && cb(); return;
      }
      var a = { p: p, i: i, r: cells[k][0], c: cells[k][1], done: false };
      G.anim = G.anim.filter(function (x) { return !(x.p === p && x.i === i); });
      G.anim.push(a);
      beep(660, 0.05, 'triangle', 0.03);
      kick();
      setTimeout(function () { a.done = true; k++; next(); }, per);
    }
    next();
  }

  function animateBack(p, i, cb) {
    var target = tokenCell(p, -1, i);
    var a = { p: p, i: i, r: target[0], c: target[1], done: false };
    G.anim = G.anim.filter(function (x) { return !(x.p === p && x.i === i); });
    G.anim.push(a); kick();
    setTimeout(function () {
      a.done = true;
      G.anim = G.anim.filter(function (x) { return x !== a; });
      draw(); cb && cb();
    }, 420);
  }

  function shell() {
    var back = (window.IC && window.IC.back) ? window.IC.back : '‹';
    return '' +
      '<div class="dash ludo-page">' +
        '<div class="strip">' +
          '<a class="ic" href="#/home" aria-label="رجوع">' + back + '</a>' +
          '<span class="strip-brand">استراحة · لودو</span>' +
          '<button class="ic" id="ludo-mute" aria-label="الصوت"></button>' +
        '</div>' +
        '<div class="ludo-top">' +
          '<span class="lp-pill" id="lp-you"><i class="dot gold"></i>أنت <b id="you-home">0</b>/4</span>' +
          '<span class="lp-pill" id="lp-cpu"><i class="dot violet"></i>الكمبيوتر <b id="cpu-home">0</b>/4</span>' +
        '</div>' +
        '<div class="ludo-levels">' +
          '<button class="lvl" data-lvl="easy" type="button">سهل</button>' +
          '<button class="lvl" data-lvl="normal" type="button">عادي</button>' +
          '<span class="lvl-hint">مستوى الكمبيوتر</span>' +
        '</div>' +
        '<div class="ludo-turn you" id="ludo-turn">دورك</div>' +
        '<div class="ludo-stage"><canvas id="ludo-canvas"></canvas>' +
          '<div class="ludo-over" id="ludo-over" hidden><div class="lo-card">' +
            '<div class="lo-t" id="lo-t">كسبت!</div>' +
            '<div class="lo-s" id="lo-s"></div>' +
            '<div class="lo-save" id="lo-save"></div>' +
            '<button class="btn-yellow" id="lo-again" type="button">العب تاني</button>' +
          '</div></div>' +
        '</div>' +
        '<div class="ludo-actions">' +
          '<button class="die" id="ludo-die" aria-label="النرد"><span id="die-face">·</span></button>' +
          '<button class="btn-yellow ludo-roll" id="ludo-roll" type="button">ارمي النرد</button>' +
        '</div>' +
        '<div class="ludo-msg" id="ludo-msg">ارمي النرد عشان تبدأ. الستة بتخرج القطعة من البيت.</div>' +
        '<div class="card ludo-board-card"><div class="lb-h">أحسن النهاردة</div><div class="lb-body" id="lb-body">…</div></div>' +
      '</div>';
  }

  function el(id) { return document.getElementById(id); }
  function setMsg(t) { G.msg = t; var e = el('ludo-msg'); if (e) e.textContent = t; }

  function refreshHud() {
    var st = G.st;
    if (el('you-home')) el('you-home').textContent = homeCount(st, 0);
    if (el('cpu-home')) el('cpu-home').textContent = homeCount(st, 1);
    var t = el('ludo-turn');
    if (t) {
      t.textContent = st.over != null ? (st.over === 0 ? 'كسبت الجولة' : 'الكمبيوتر كسب الجولة')
        : (st.turn === 0 ? 'دورك' : 'دور الكمبيوتر');
      t.className = 'ludo-turn ' + (st.over != null ? 'done' : (st.turn === 0 ? 'you' : 'cpu'));
    }
    var r = el('ludo-roll');
    if (r) {
      r.disabled = G.busy || st.over != null || st.turn !== 0 || G.moves.length > 0;
      r.textContent = st.turn === 0 ? (G.moves.length ? 'اختار قطعة' : 'ارمي النرد') : 'استنى الكمبيوتر';
    }
    if (el('die-face')) el('die-face').textContent = G.die || '·';
    Array.prototype.forEach.call(document.querySelectorAll('.lvl'), function (b) {
      b.className = 'lvl' + ((b.getAttribute('data-lvl') === G.level) ? ' on' : '');
    });
    var m = el('ludo-mute');
    if (m) { m.textContent = G.muted ? '🔇' : '🔊'; m.setAttribute('aria-pressed', G.muted ? 'true' : 'false'); }
  }

  function rollDie() {
    var d = el('ludo-die');
    if (d) d.classList.add('rolling');
    var iv = setInterval(function () {
      G.die = 1 + Math.floor(Math.random() * 6);
      if (el('die-face')) el('die-face').textContent = G.die;
      beep(520 + Math.random() * 160, 0.03, 'square', 0.02);
    }, 70);
    return new Promise(function (res) {
      setTimeout(function () {
        clearInterval(iv);
        if (d) d.classList.remove('rolling');
        var v = 1 + Math.floor(Math.random() * 6);
        G.die = v;
        if (el('die-face')) el('die-face').textContent = v;
        beep(760, 0.09, 'triangle', 0.05);
        res(v);
      }, 420);
    });
  }

  function playerRoll() {
    if (G.busy || G.st.over != null || G.st.turn !== 0) return;
    if (G.moves.length) return;   /* فيه قطعة مستنية تختار — مينفعش ترمي تاني */
    G.busy = true; G.moves = []; refreshHud();
    rollDie().then(function (v) {
      var mv = legalMoves(G.st, v, 0);
      if (!mv.length) {
        setMsg(v === 6 ? 'جبت ٦ بس مفيش قطعة تقدر تتحرك.' : 'مفيش حركة ممكنة بالرقم ده، الدور للكمبيوتر.');
        setTimeout(function () { G.busy = false; endTurn(); }, 900);
        return;
      }
      if (mv.length === 1) { setTimeout(function () { doMove(mv[0], 0); }, 260); return; }
      G.moves = mv; G.busy = false;
      setMsg('اختار القطعة اللي عايز تحركها.');
      refreshHud(); kick();
    });
  }

  function doMove(mv, p) {
    G.busy = true; G.moves = [];
    var st = G.st;
    var ev = applyMove(st, mv, p);
    refreshHud();
    var after = function () {
      G.busy = false; refreshHud(); draw();
      if (st.over != null) { setTimeout(gameOver, 500); return; }
      if (mv.die === 6) {
        setMsg(p === 0 ? 'جبت ٦ — دور تاني.' : 'الكمبيوتر جاب ٦ — بيلعب تاني.');
        setTimeout(function () { st.turn === 0 ? playerRoll() : cpuTurn(); }, 620);
      } else {
        endTurn();
      }
    };
    var finish = function () {
      if (ev.capture.length) {
        beep(300, 0.16, 'sawtooth', 0.06);
        setMsg(p === 0 ? 'قتلت قطعة الكمبيوتر ورجّعتها بيتها!' : 'الكمبيوتر قتل قطعتك ورجّعها البيت.');
        animateBack(1 - p, ev.capture[0], after);
      } else {
        if (ev.home) { beep(880, 0.12, 'sine', 0.06); setMsg(p === 0 ? 'قطعة وصلت المركز!' : 'الكمبيوتر وصل قطعة للمركز.'); }
        else if (mv.to > LAST_RING) setMsg(p === 0 ? 'قطعة دخلت ممر البيت.' : 'الكمبيوتر دخل ممر البيت.');
        else setMsg(p === 0 ? 'تحركت.' : 'الكمبيوتر حَرَّك.');
        after();
      }
    };
    animateSteps(p, mv.token, mv.from < 0 ? -1 : mv.from, mv.to, finish);
  }

  function endTurn() {
    G.st.turn = 1 - G.st.turn;
    G.st.dice = null;
    G.moves = [];
    refreshHud(); draw();
    if (G.st.turn === 1) setTimeout(cpuTurn, 620);
    else setMsg('دورك.');
  }

  function cpuTurn() {
    var st = G.st;
    if (st.over != null) return;
    G.busy = true; refreshHud();
    setTimeout(function () {
      rollDie().then(function (v) {
        var mv = G.level === 'easy' ? easyPick(st, v) : aiPick(st, v, 1);
        if (!mv) {
          setMsg('الكمبيوتر مالوش حركة.');
          setTimeout(function () { G.busy = false; endTurn(); }, 800);
          return;
        }
        doMove(mv, 1);
      });
    }, 380);
  }

  function gameOver() {
    var st = G.st, win = st.over === 0;
    beep(win ? 660 : 300, 0.14, 'sine', 0.06);
    setTimeout(function () { beep(win ? 880 : 220, 0.22, 'sine', 0.06); }, 150);
    var pts = homeCount(st, 0) * 10 + (win ? 30 : 0);
    el('lo-t').textContent = win ? 'كسبت الجولة!' : 'الكمبيوتر كسب';
    var why = homeCount(st, 0) + ' قطعة وصلت المركز × ١٠' + (win ? ' + ٣٠ لكسب الجولة' : '');
    el('lo-s').textContent = (win ? 'دخلت الأربع قطع المركز.' : 'الكمبيوتر دخل الأربع قطع قبلك.') + ' نقطتك في الجولة: ' + pts + ' (' + why + ')';
    el('lo-save').textContent = '…';
    el('ludo-over').hidden = false;
    saveScore(pts, win);
    refreshHud();
  }

  function saveScore(points, win) {
    var u = window.Store && Store.currentUser ? Store.currentUser() : null;
    if (!u) { el('lo-save').textContent = 'مش داخل بحساب — النتيجة مش هتتحفظ. سجّل دخولك عشان تنافس في اللوحة.'; return; }
    if (!Store.ludoSubmit) { el('lo-save').textContent = 'الحفظ مش متاح دلوقتي.'; return; }
    Store.ludoSubmit(points, win).then(function (row) {
      var w = row && row.wins != null ? row.wins : '';
      el('lo-save').textContent = 'النتيجة اتحفظت على حسابك · كسبت ' + w + ' جولة النهاردة ونقطك ' + (row ? row.points : points) + '.';
      loadBoard();
    }).catch(function (e) {
      el('lo-save').textContent = 'مش قادر أحفظ النتيجة دلوقتي: ' + String((e && e.message) || e);
    });
  }

  function loadBoard() {
    var box = el('lb-body');
    if (!box) return;
    var u = window.Store && Store.currentUser ? Store.currentUser() : null;
    if (!u) { box.innerHTML = '<div class="lb-empty">سجّل دخولك عشان نتيجتك تتحفظ وتنافس في لوحة النهاردة.</div>'; return; }
    if (!Store.ludoTop) { box.innerHTML = '<div class="lb-empty">اللوحة مش متاحة دلوقتي.</div>'; return; }
    Store.ludoTop().then(function (rows) {
      if (!rows || !rows.length) { box.innerHTML = '<div class="lb-empty">مفيش نتايج النهاردة لسه — كن أول واحد.</div>'; return; }
      box.innerHTML = rows.map(function (r) {
        return '<div class="lb-row' + (r.is_me ? ' me' : '') + '">' +
          '<span class="lb-r">' + r.rank + '</span>' +
          '<span class="lb-n">' + esc(r.name) + '</span>' +
          '<span class="lb-w">' + r.wins + ' فوز</span>' +
          '<span class="lb-p">' + r.points + '</span></div>';
      }).join('');
    }).catch(function () { box.innerHTML = '<div class="lb-empty">مش قادر أجيب اللوحة دلوقتي.</div>'; });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function resize() {
    var cv = el('ludo-canvas'); if (!cv) return;
    var w = Math.min(cv.parentNode.clientWidth || 360, 430);
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    G.size = w;
    cv.style.width = w + 'px'; cv.style.height = w + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr);
    G.ctx = cv.getContext('2d');
    G.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function bind() {
    el('ludo-roll').addEventListener('click', playerRoll);
    el('ludo-die').addEventListener('click', playerRoll);
    Array.prototype.forEach.call(document.querySelectorAll('.lvl'), function (b) {
      b.addEventListener('click', function () {
        G.level = b.getAttribute('data-lvl') === 'normal' ? 'normal' : 'easy';
        saveLevel(G.level); refreshHud();
        setMsg(G.level === 'easy' ? 'مستوى سهل — الكمبيوتر بيلعب كويس بس بيغلط.' : 'مستوى عادي — الكمبيوتر بيلعب بأقصى تركيزه.');
      });
    });
    el('ludo-mute').addEventListener('click', function () { G.muted = !G.muted; saveMute(G.muted); refreshHud(); });
    el('lo-again').addEventListener('click', function () { el('ludo-over').hidden = true; start(); });
    el('ludo-canvas').addEventListener('click', function (e) {
      if (G.busy || !G.moves.length) return;
      var r = e.currentTarget.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top, c = cell();
      var best = null, bd = 1e9;
      for (var i = 0; i < 4; i++) {
        var rc = tokenCell(0, G.st.tokens[0][i], i), pt = px(rc);
        var d = Math.sqrt(Math.pow(pt[0] - x, 2) + Math.pow(pt[1] - y, 2));
        if (d < bd) { bd = d; best = i; }
      }
      if (best == null || bd > c * 0.75) return;
      var mv = G.moves.filter(function (m) { return m.token === best; })[0];
      if (!mv) { setMsg('القطعة دي مش قادرة تتحرك بالرقم ده.'); return; }
      doMove(mv, 0);
    });
    window.addEventListener('resize', function () { resize(); });
  }

  function start() {
    G.st = newGame();
    G.busy = false; G.moves = []; G.anim = []; G.die = null; G.saved = null;
    setMsg('ارمي النرد عشان تبدأ. الستة بتخرج القطعة من البيت.');
    refreshHud(); draw();
  }

  function mountCpu(root) {
    netClose();
    G.mode = 'cpu'; G.me = 0;
    G.root = root;
    G.muted = loadMute();
    G.level = loadLevel();
    root.innerHTML = shell();
    bind();
    start();
    resize();
    loadBoard();
    setTimeout(resize, 60);
  }

  /* ================= أونلاين: غرفة بكود بين لاعبين =================
     مفيش جدول ومفيش فنكشن: قناة Realtime واحدة اسمها ludo-<الكود>.
     اللي بيعمل الغرفة = اللاعب 0 (الدهبي)، اللي داخل بالكود = اللاعب 1 (البنفسجي).
     كل تغيير في اللوحة بيتبعت كصورة كاملة للدولة، فلو رسالة ضاعت الصورة اللي بعدها بتصلّح كل حاجة. */
  var NET = {
    on: false, role: '', code: '', ch: null, sb: null, key: '', seq: 0,
    mySeat: 0, myName: '', oppName: '', started: false, oppHere: false, screen: '',
    waitIv: null, waitStart: 0, oppGoneAt: 0
  };

  function netClient() {
    if (!NET.sb) {
      NET.sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
    }
    return NET.sb;
  }
  function myName() {
    var u = window.Store && Store.currentUser ? Store.currentUser() : null;
    var n = (u && u.name) ? String(u.name).trim() : '';
    if (n) return n;
    return NET.myName || 'لاعب';
  }
  function newCode() {
    var d = '';
    for (var i = 0; i < 4; i++) d += String(Math.floor(Math.random() * 10));
    return d;
  }
  function roomLink(code) {
    return location.origin + location.pathname + '#/break/' + code;
  }
  function copyText(t, btn, okMsg) {
    function done() { if (btn) { var o = btn.textContent; btn.textContent = okMsg; setTimeout(function () { btn.textContent = o; }, 1500); } }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, fallback); return; }
    } catch (e) {}
    fallback();
  }
  function backIcon() { return (window.IC && window.IC.back) ? window.IC.back : '‹'; }

  function modeShell() {
    return '' +
      '<div class="dash ludo-page">' +
        '<div class="strip">' +
          '<a class="ic" href="#/home" aria-label="رجوع">' + backIcon() + '</a>' +
          '<span class="strip-brand">استراحة · لودو</span>' +
          '<button class="ic" id="ludo-mute" aria-label="الصوت"></button>' +
        '</div>' +
        '<div class="net-hero"><b>إزاي تحب تلعب؟</b><span>نفس اللوحة ونفس القواعد. لوحدك مع الكمبيوتر، أو مع صاحبك على نفس اللوحة.</span></div>' +
        '<button class="net-pick" id="pick-cpu" type="button">' +
          '<span class="np-i gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg></span>' +
          '<span class="np-t"><b>العب مع الكمبيوتر</b><span>لوحدك على طول، مستوى سهل أو عادي</span></span>' +
        '</button>' +
        '<button class="net-pick" id="pick-net" type="button">' +
          '<span class="np-i violet"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.3 2.5-5 5.5-5s5.5 1.7 5.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.4c2.6.2 4.5 1.7 4.5 4.6"/></svg></span>' +
          '<span class="np-t"><b>العب مع صاحبك</b><span>غرفة بكود، هو يلعب من موبايله</span></span>' +
        '</button>' +
        '<div class="card ludo-board-card"><div class="lb-h">أحسن النهاردة</div><div class="lb-body" id="lb-body">…</div></div>' +
      '</div>';
  }

  function mount(root, opts) {
    G.root = root;
    G.muted = loadMute();
    G.level = loadLevel();
    netClose();
    if (opts && opts.code) {
      var cd = String(opts.code).replace(/[^0-9]/g, '').slice(0, 4);
      var us = (window.Store && Store.currentUser) ? Store.currentUser() : null;
      if (!us && !NET.myName) return mountGuestName(root, cd);
      return mountWait(root, cd, 'guest');
    }
    root.innerHTML = modeShell();
    var m = el('ludo-mute');
    if (m) { m.textContent = G.muted ? '🔇' : '🔊'; m.addEventListener('click', function () { G.muted = !G.muted; saveMute(G.muted); m.textContent = G.muted ? '🔇' : '🔊'; }); }
    el('pick-cpu').addEventListener('click', function () { mountCpu(root); });
    el('pick-net').addEventListener('click', function () { mountLobby(root); });
    loadBoard();
  }

  function lobbyShell() {
    var u = window.Store && Store.currentUser ? Store.currentUser() : null;
    return '' +
      '<div class="dash ludo-page">' +
        '<div class="strip">' +
          '<button class="ic" id="net-back" aria-label="رجوع">' + backIcon() + '</button>' +
          '<span class="strip-brand">لودو · مع صاحبك</span>' +
          '<button class="ic" id="ludo-mute" aria-label="الصوت"></button>' +
        '</div>' +
        '<div class="net-card">' +
          '<b>غرفة بينك وبين صاحبك</b>' +
          '<span class="net-sub">اللي بيعمل الغرفة بيطلعله كود، يبعته لصاحبه، وصاحبه يدخل بيه من موبايله. اللوحة واحدة والاتنين بيلعبوا عليها.</span>' +
          (u ? '' : '<label class="net-lb" for="net-name">اسمك</label><input id="net-name" class="net-in" type="text" maxlength="18" placeholder="الاسم اللي هيظهر لصاحبك">') +
          '<button class="btn-yellow net-b" id="net-create" type="button">اعمل غرفة</button>' +
          '<div class="net-or"><span>أو</span></div>' +
          '<label class="net-lb" for="net-code">عندك كود؟</label>' +
          '<input id="net-code" class="net-in net-code-in" type="text" inputmode="numeric" maxlength="4" placeholder="٤ أرقام">' +
          '<button class="btn-outline net-b" id="net-join" type="button">ادخل بالكود</button>' +
          '<div class="net-err" id="net-err"></div>' +
        '</div>' +
      '</div>';
  }

  function mountLobby(root) {
    netClose();
    root.innerHTML = lobbyShell();
    var m = el('ludo-mute');
    if (m) { m.textContent = G.muted ? '🔇' : '🔊'; m.addEventListener('click', function () { G.muted = !G.muted; saveMute(G.muted); m.textContent = G.muted ? '🔇' : '🔊'; }); }
    el('net-back').addEventListener('click', function () { mount(root, null); });
    el('net-create').addEventListener('click', function () {
      var nm = el('net-name') ? String(el('net-name').value || '').trim() : '';
      if (nm) NET.myName = nm.slice(0, 18);
      mountWait(root, newCode(), 'host');
    });
    el('net-join').addEventListener('click', function () {
      var c = String(el('net-code').value || '').replace(/[^0-9]/g, '');
      if (c.length !== 4) { el('net-err').textContent = 'الكود ٤ أرقام.'; return; }
      var nm = el('net-name') ? String(el('net-name').value || '').trim() : '';
      if (nm) NET.myName = nm.slice(0, 18);
      mountWait(root, c, 'guest');
    });
    var ci = el('net-code');
    if (ci) ci.addEventListener('input', function () { ci.value = String(ci.value || '').replace(/[^0-9]/g, '').slice(0, 4); });
  }

  /* صاحبك اللي مش على المنصة: بيدخل باللينك ويكتب اسمه، وبعد كده على طول للعبة */
  function mountGuestName(root, code) {
    netClose();
    root.innerHTML = '' +
      '<div class="dash ludo-page">' +
        '<div class="strip">' +
          '<a class="ic" href="#/home" aria-label="رجوع">' + backIcon() + '</a>' +
          '<span class="strip-brand">لودو · مع صاحبك</span>' +
          '<button class="ic" id="ludo-mute" aria-label="الصوت"></button>' +
        '</div>' +
        '<div class="net-card">' +
          '<b>اتدعيت للعبة لودو</b>' +
          '<span class="net-sub">الكود ' + code + ' — اكتب اسمك بس وهتدخل على اللوحة على طول، مش محتاج حساب.</span>' +
          '<label class="net-lb" for="guest-name">اسمك</label>' +
          '<input id="guest-name" class="net-in" type="text" maxlength="18" placeholder="اسمك اللي هيظهر لصاحبك">' +
          '<button class="btn-yellow net-b" id="guest-go" type="button">ادخل الغرفة</button>' +
        '</div>' +
      '</div>';
    var m = el('ludo-mute');
    if (m) { m.textContent = G.muted ? '🔇' : '🔊'; m.addEventListener('click', function () { G.muted = !G.muted; saveMute(G.muted); m.textContent = G.muted ? '🔇' : '🔊'; }); }
    var inp = el('guest-name');
    if (inp) inp.focus();
    el('guest-go').addEventListener('click', function () {
      var nm = inp ? String(inp.value || '').trim() : '';
      NET.myName = nm ? nm.slice(0, 18) : 'لاعب';
      mountWait(root, code, 'guest');
    });
  }

  function waitShell(code, role) {
    return '' +
      '<div class="dash ludo-page">' +
        '<div class="strip">' +
          '<button class="ic" id="net-back" aria-label="رجوع">' + backIcon() + '</button>' +
          '<span class="strip-brand">لودو · مع صاحبك</span>' +
          '<button class="ic" id="ludo-mute" aria-label="الصوت"></button>' +
        '</div>' +
        (role === 'host' ?
          '<div class="net-card net-wait">' +
            '<b>الغرفة جاهزة</b>' +
            '<span class="net-sub">ابعت الكود ده لصاحبك، وهو يدخله في «العب مع صاحبك» ← «عندك كود؟»</span>' +
            '<div class="net-code-big" id="net-code-big">' + code + '</div>' +
            '<button class="btn-yellow net-b" id="net-copy-code" type="button">انسخ الكود</button>' +
            '<button class="btn-outline net-b" id="net-copy-link" type="button">انسخ اللينك</button>' +
            '<div class="net-hint" id="net-wait-hint">مستني صاحبك يدخل…</div>' +
            '<button class="net-plain" id="net-cancel" type="button">إلغاء الغرفة</button>' +
          '</div>' :
          '<div class="net-card net-wait">' +
            '<b>بتدخل غرفة ' + code + '</b>' +
            '<span class="net-sub">مستنيين نلاقي الغرفة، لحظة…</span>' +
            '<div class="net-hint" id="net-wait-hint">بدور على الغرفة…</div>' +
            '<button class="net-plain" id="net-cancel" type="button">رجوع</button>' +
          '</div>') +
      '</div>';
  }

  function mountWait(root, code, role) {
    netClose();
    if (!code || code.length !== 4) { mountLobby(root); return; }
    NET.on = true; NET.role = role; NET.code = code; NET.screen = 'wait';
    NET.mySeat = role === 'host' ? 0 : 1;
    NET.key = 'p' + Math.random().toString(36).slice(2, 10);
    G.mode = 'net'; G.me = NET.mySeat;
    root.innerHTML = waitShell(code, role);
    var m = el('ludo-mute');
    if (m) { m.textContent = G.muted ? '🔇' : '🔊'; m.addEventListener('click', function () { G.muted = !G.muted; saveMute(G.muted); m.textContent = G.muted ? '🔇' : '🔊'; }); }
    el('net-back').addEventListener('click', function () { netLeave(root); });
    el('net-cancel').addEventListener('click', function () { netLeave(root); });
    if (role === 'host') {
      el('net-copy-code').addEventListener('click', function () {
        copyText(code, el('net-copy-code'), 'اتنسخ ✓');
      });
      el('net-copy-link').addEventListener('click', function () {
        copyText('تعالى نلعب لودو على منصة علوه — الكود ' + code + '\n' + roomLink(code), el('net-copy-link'), 'اتنسخ ✓');
      });
    }
    netOpen();
    /* الغرفة ما تعلقش للأبد: ضيف مش داخل = ١٠ دقايق وبعدين الكود يقف، وضيف خرج بقاله ٣ دقايق = الغرفة تتقفل */
    NET.waitStart = Date.now();
    if (NET.waitIv) clearInterval(NET.waitIv);
    NET.waitIv = setInterval(function () {
      if (!NET.on) return;
      var now = Date.now();
      if (NET.screen === 'wait') {
        if (NET.role === 'guest' && !NET.oppHere && now - NET.waitStart > 6000) {
          var h = el('net-wait-hint');
          if (h) h.textContent = 'مفيش غرفة بالكود ده. اتأكد من الكود وجرب تاني.';
        }
        if (NET.role === 'host' && !NET.oppHere && now - NET.waitStart > 600000) {
          netClose();
          mountLobby(G.root);
          var e2 = el('net-err');
          if (e2) e2.textContent = 'الكود وقف لأن مفيش حد دخل. اعمل غرفة جديدة.';
        }
        return;
      }
      if (NET.screen === 'game' && !NET.oppHere && NET.oppGoneAt && now - NET.oppGoneAt > 180000) {
        netLeave(G.root);
      }
    }, 2000);
  }

  function netOpen() {
    var ch = netClient().channel('ludo-' + NET.code, {
      config: { broadcast: { self: false }, presence: { key: NET.key } }
    });
    NET.ch = ch;
    ch.on('broadcast', { event: 'msg' }, function (m) { netOnMsg(m && m.payload ? m.payload : {}); });
    ch.on('presence', { event: 'sync' }, function () { netPresence(); });
    ch.on('presence', { event: 'join' }, function () { netPresence(); });
    ch.on('presence', { event: 'leave' }, function () { netPresence(); });
    ch.subscribe(function (st) {
      if (st === 'SUBSCRIBED') {
        try { ch.track({ seat: NET.mySeat, name: myName() }); } catch (e) {}
      } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') {
        netBanner('النت فصل الغرفة. جرّب تدخل تاني.', 'رجوع', function () { netLeave(G.root); });
      }
    });
  }

  function netPresence() {
    if (!NET.on || !NET.ch) return;
    var state = {};
    try { state = NET.ch.presenceState() || {}; } catch (e) { state = {}; }
    var here = false, nm = '';
    Object.keys(state).forEach(function (k) {
      (state[k] || []).forEach(function (mt) {
        if (!mt || mt.seat === NET.mySeat) return;
        here = true;
        if (mt.name) nm = String(mt.name);
      });
    });
    var was = NET.oppHere;
    NET.oppHere = here;
    if (nm) NET.oppName = nm;
    if (here && !was) netOppJoined();
    if (!here && was) netOppLeft();
    if (NET.screen === 'game') netHud();
  }

  function netOppJoined() {
    if (NET.screen === 'wait') {
      if (NET.role === 'host') netEnterGame(true);
      else netSend({ t: 'ask' });
      return;
    }
    netBanner('', '', null);
    if (NET.role === 'host') netPushState(null); else netSend({ t: 'ask' });
    netHud();
  }

  function netOppLeft() {
    NET.oppGoneAt = Date.now();
    if (NET.screen === 'wait') {
      var hint = el('net-wait-hint');
      if (hint && NET.role === 'guest') hint.textContent = 'مفيش غرفة بالكود ده. اتأكد من الكود وجرب تاني.';
      return;
    }
    netBanner(NET.oppName + ' خرج من اللعبة. ممكن يستنى يرجع، أو تقفل الغرفة.', 'اقفل الغرفة', function () { netLeave(G.root); });
    netHud();
  }

  function netClose() {
    try { if (NET.ch) { try { NET.ch.untrack(); } catch (e) {} } } catch (e) {}
    try { if (NET.ch && NET.sb) NET.sb.removeChannel(NET.ch); } catch (e) {}
    NET.ch = null; NET.on = false; NET.started = false; NET.oppHere = false; NET.code = '';
    NET.screen = ''; NET.seq = 0; NET.oppName = '';
    G.mode = 'cpu'; G.me = 0; G.st = null; G.busy = false; G.moves = []; G.anim = []; G.die = null;
    if (NET.waitIv) { clearInterval(NET.waitIv); NET.waitIv = null; }
  }

  function netLeave(root) {
    try { if (NET.ch) netSend({ t: 'bye' }); } catch (e) {}
    netClose();
    mount(root || G.root, null);
  }

  function netBanner(t, btnLabel, fn) {
    var b = el('net-banner');
    if (!b) return;
    if (!t) { b.hidden = true; b.innerHTML = ''; return; }
    b.innerHTML = '<span>' + esc(t) + '</span>' + (btnLabel ? '<button class="net-banner-b" type="button">' + esc(btnLabel) + '</button>' : '');
    b.hidden = false;
    if (btnLabel && fn) b.querySelector('button').addEventListener('click', fn);
  }

  function netGameShell() {
    return '' +
      '<div class="dash ludo-page">' +
        '<div class="strip">' +
          '<button class="ic" id="net-out" aria-label="خروج">' + backIcon() + '</button>' +
          '<span class="strip-brand">لودو · مع ' + esc(NET.oppName || 'صاحبك') + '</span>' +
          '<button class="ic" id="ludo-mute" aria-label="الصوت"></button>' +
        '</div>' +
        '<div class="ludo-top">' +
          '<span class="lp-pill"><i class="dot gold"></i>أنت <b id="net-me-home">0</b>/4</span>' +
          '<span class="lp-pill"><i class="dot violet"></i><span id="net-opp-name">' + esc(NET.oppName || 'صاحبك') + '</span> <b id="net-opp-home">0</b>/4</span>' +
        '</div>' +
        '<div class="ludo-turn you" id="net-turn">…</div>' +
        '<div class="ludo-stage"><canvas id="ludo-canvas"></canvas>' +
          '<div class="ludo-over" id="net-over" hidden><div class="lo-card">' +
            '<div class="lo-t" id="net-over-t">…</div>' +
            '<div class="lo-s" id="net-over-s"></div>' +
            '<div class="lo-save" id="net-save"></div>' +
            '<button class="btn-yellow" id="net-again" type="button">العب تاني</button>' +
            '<button class="btn-outline" id="net-leave" type="button">اقفل الغرفة</button>' +
          '</div></div>' +
        '</div>' +
        '<div class="ludo-actions">' +
          '<button class="die" id="net-die" aria-label="النرد"><span id="die-face">·</span></button>' +
          '<button class="btn-yellow ludo-roll" id="net-roll" type="button">ارمي النرد</button>' +
        '</div>' +
        '<div class="ludo-msg" id="net-msg">…</div>' +
        '<div class="net-banner" id="net-banner" hidden></div>' +
      '</div>';
  }

  function netEnterGame(fresh) {
    NET.screen = 'game';
    G.root.innerHTML = netGameShell();
    var m = el('ludo-mute');
    if (m) { m.textContent = G.muted ? '🔇' : '🔊'; m.addEventListener('click', function () { G.muted = !G.muted; saveMute(G.muted); m.textContent = G.muted ? '🔇' : '🔊'; }); }
    el('net-out').addEventListener('click', function () { netLeave(G.root); });
    el('net-roll').addEventListener('click', netRoll);
    el('net-die').addEventListener('click', netRoll);
    el('net-leave').addEventListener('click', function () { netLeave(G.root); });
    el('net-again').addEventListener('click', function () { netReset(); });
    el('ludo-canvas').addEventListener('click', function (e) {
      if (G.busy || !G.moves.length || !netMyTurn()) return;
      var r = e.currentTarget.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top, c = cell();
      var best = null, bd = 1e9;
      for (var i = 0; i < 4; i++) {
        var pt = px(tokenCell(NET.mySeat, G.st.tokens[NET.mySeat][i], i));
        var d = Math.sqrt(Math.pow(pt[0] - x, 2) + Math.pow(pt[1] - y, 2));
        if (d < bd) { bd = d; best = i; }
      }
      if (best == null || bd > c * 0.75) return;
      var mv = G.moves.filter(function (m) { return m.token === best; })[0];
      if (!mv) { setNetMsg('القطعة دي مش قادرة تتحرك بالرقم ده.'); return; }
      netMove(mv);
    });
    if (!NET.resizeBound) { NET.resizeBound = true; window.addEventListener('resize', netResizeOnce); }
    if (fresh) netReset(); else { netHud(); }
    resize();
    setTimeout(resize, 60);
  }
  function netResizeOnce() { if (G.mode === 'net') resize(); }

  function netSend(o) {
    try { if (NET.ch) NET.ch.send({ type: 'broadcast', event: 'msg', payload: o }); } catch (e) {}
  }
  function netSnap() {
    var st = G.st || newGame();
    return { tokens: [st.tokens[0].slice(), st.tokens[1].slice()], turn: st.turn, over: st.over, die: G.die || null };
  }
  function netPushState(mv) {
    NET.seq++;
    netSend({ t: 'st', seq: NET.seq, st: netSnap(), mv: mv || null, from: NET.mySeat });
  }
  function setNetMsg(t) { var e = el('net-msg'); if (e) e.textContent = t; G.msg = t; }

  function netOnMsg(p) {
    if (!p || !p.t) return;
    if (p.t === 'ask') { if (G.st) netPushState(null); return; }
    if (p.t === 'bye') { netOppLeft(); return; }
    if (p.t === 'die') {
      if (p.seq <= NET.seq) return;
      NET.seq = p.seq;
      G.die = p.die;
      if (el('die-face')) el('die-face').textContent = p.die;
      setNetMsg((NET.oppName || 'صاحبك') + ' رمى ' + p.die + '.');
      netHud();
      return;
    }
    if (p.t === 'st') {
      if (p.seq <= NET.seq && G.st && NET.screen === 'game') return;
      if (p.seq > NET.seq) NET.seq = p.seq;
      if (NET.screen === 'wait') { netEnterGame(false); }
      netAdopt(p);
    }
  }

  function netAdopt(p) {
    var s = p.st || {};
    NET.started = true;
    if (!G.st) G.st = newGame();
    if (s.tokens) G.st.tokens = [s.tokens[0].slice(), s.tokens[1].slice()];
    G.st.turn = s.turn == null ? 0 : s.turn;
    G.st.over = s.over == null ? null : s.over;
    G.die = s.die || null;
    G.moves = []; G.busy = false;
    if (el('die-face')) el('die-face').textContent = G.die || '·';
    if (el('net-over') && G.st.over == null) el('net-over').hidden = true;
    var mv = p.mv;
    if (mv && mv.seat !== NET.mySeat) {
      setNetMsg((NET.oppName || 'صاحبك') + (mv.to === FINISH ? ' وصّل قطعة للمركز!' : (mv.capture && mv.capture.length ? ' قتل قطعتك!' : ' حَرّك.')));
      animateSteps(mv.seat, mv.token, mv.from < 0 ? -1 : mv.from, mv.to, function () {
        if (mv.capture && mv.capture.length) {
          beep(300, 0.16, 'sawtooth', 0.06);
          animateBack(NET.mySeat, mv.capture[0], function () { netHud(); });
        } else netHud();
      });
    } else {
      draw();
    }
    netHud();
    if (G.st.over != null) netOver();
  }

  function netHud() {
    if (G.mode !== 'net' || !G.st) return;
    var st = G.st, opp = 1 - NET.mySeat;
    if (el('net-me-home')) el('net-me-home').textContent = homeCount(st, NET.mySeat);
    if (el('net-opp-home')) el('net-opp-home').textContent = homeCount(st, opp);
    var t = el('net-turn');
    if (t) {
      t.textContent = st.over != null ? 'خلصت الجولة'
        : (!NET.oppHere ? 'مستني ' + (NET.oppName || 'صاحبك') + ' يرجع'
        : (st.turn === NET.mySeat ? 'دورك' : 'دور ' + (NET.oppName || 'صاحبك')));
      t.className = 'ludo-turn ' + (st.over != null ? 'done' : (st.turn === NET.mySeat ? 'you' : 'cpu'));
    }
    var r = el('net-roll');
    if (r) {
      var mine = netMyTurn() && NET.oppHere;
      r.disabled = !mine || G.busy || G.moves.length > 0;
      r.textContent = !NET.oppHere ? 'مستني صاحبك' : (mine ? (G.moves.length ? 'اختار قطعة' : 'ارمي النرد') : 'استنى دورك');
    }
    if (el('die-face')) el('die-face').textContent = G.die || '·';
  }

  function netMyTurn() {
    return NET.started && G.st && G.st.over == null && G.st.turn === NET.mySeat;
  }

  function netRoll() {
    if (!netMyTurn() || G.busy || G.moves.length) return;
    G.busy = true; netHud();
    rollDie().then(function (v) {
      G.die = v;
      NET.seq++;
      netSend({ t: 'die', seq: NET.seq, die: v, seat: NET.mySeat });
      var mv = legalMoves(G.st, v, NET.mySeat);
      if (!mv.length) {
        setNetMsg(v === 6 ? 'جبت ٦ بس مفيش قطعة تقدر تتحرك.' : 'مفيش حركة ممكنة بالرقم ده، الدور لصاحبك.');
        setTimeout(function () { G.busy = false; netPass(); }, 850);
        return;
      }
      if (mv.length === 1) { setTimeout(function () { netMove(mv[0]); }, 280); return; }
      G.moves = mv; G.busy = false;
      setNetMsg('اختار القطعة اللي عايز تحركها.');
      netHud(); kick();
    });
  }

  function netPass() {
    G.die = null;
    G.st.turn = 1 - NET.mySeat;
    G.moves = [];
    netPushState(null);
    netHud(); draw();
    setNetMsg(G.st.turn === NET.mySeat ? 'دورك.' : 'دور ' + (NET.oppName || 'صاحبك') + '.');
  }

  function netMove(mv) {
    if (!netMyTurn()) return;
    G.busy = true; G.moves = [];
    var ev = applyMove(G.st, mv, NET.mySeat);
    var me = NET.mySeat, opp = 1 - NET.mySeat;
    var after = function () {
      G.busy = false;
      G.die = null;
      if (G.st.over == null && mv.die !== 6) G.st.turn = opp;
      G.moves = [];
      netPushState({ seat: me, token: mv.token, from: mv.from, to: mv.to, capture: ev.capture });
      netHud(); draw();
      if (G.st.over != null) { netOver(); return; }
      setNetMsg(mv.die === 6 ? 'جبت ٦ — دور تاني.' : 'دور ' + (NET.oppName || 'صاحبك') + '.');
    };
    animateSteps(me, mv.token, mv.from < 0 ? -1 : mv.from, mv.to, function () {
      if (ev.capture.length) {
        beep(300, 0.16, 'sawtooth', 0.06);
        setNetMsg('قتلت قطعة ' + (NET.oppName || 'صاحبك') + ' ورجّعتها بيتها!');
        animateBack(opp, ev.capture[0], after);
      } else {
        if (ev.home) { beep(880, 0.12, 'sine', 0.06); setNetMsg('قطعة وصلت المركز!'); }
        else if (mv.to > LAST_RING) setNetMsg('قطعة دخلت ممر البيت.');
        else setNetMsg('تحركت.');
        after();
      }
    });
  }

  function netReset() {
    G.st = newGame(); G.die = null; G.busy = false; G.moves = []; G.anim = [];
    NET.started = true;
    if (el('net-over')) el('net-over').hidden = true;
    netPushState(null);
    netHud(); draw();
    setNetMsg(G.st.turn === NET.mySeat ? 'دورك — ارمي النرد.' : 'دور ' + (NET.oppName || 'صاحبك') + ' — ارمي النرد.');
  }

  function netOver() {
    var win = G.st.over === NET.mySeat;
    beep(win ? 660 : 300, 0.14, 'sine', 0.06);
    setTimeout(function () { beep(win ? 880 : 220, 0.22, 'sine', 0.06); }, 150);
    var pts = homeCount(G.st, NET.mySeat) * 10 + (win ? 30 : 0);
    if (el('net-over-t')) el('net-over-t').textContent = win ? 'كسبت الجولة!' : ((NET.oppName || 'صاحبك') + ' كسب الجولة');
    if (el('net-over-s')) el('net-over-s').textContent = win ? 'دخلت الأربع قطع المركز.' : 'صاحبك دخل الأربع قطع قبلك. الجولة الجاية ليك.';
    if (el('net-over')) el('net-over').hidden = false;
    var u = window.Store && Store.currentUser ? Store.currentUser() : null;
    if (el('net-save')) el('net-save').textContent = '…';
    if (u && Store.ludoSubmit) {
      Store.ludoSubmit(pts, win).then(function (row) {
        if (el('net-save')) el('net-save').textContent = 'النتيجة اتحفظت على حسابك · نقطك ' + (row ? row.points : pts) + '.';
      }).catch(function () {
        if (el('net-save')) el('net-save').textContent = 'مش قادر أحفظ النتيجة دلوقتي.';
      });
    } else if (el('net-save')) {
      el('net-save').textContent = 'مش داخل بحساب — النتيجة مش هتتحفظ.';
    }
    netHud();
  }

  window.Ludo = {
    mount: mount,
    newGame: newGame,
    legalMoves: legalMoves,
    applyMove: applyMove,
    aiPick: aiPick,
    easyPick: easyPick,
    homeCount: homeCount,
    _state: function () { return G.st; },
    _net: function () { return { G: G, NET: NET, tokenCell: tokenCell, cell: cell }; }
  };
})();
