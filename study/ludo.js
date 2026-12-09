/* منصة على احمد صلاح — استراحة · لودو (انت والكمبيوتر)
   محرك اللعبة كله هنا: لوحة ١٥×١٥، مسار ٥٢ خانة، ممرات البيت، قواعد كاملة، وكمبيوتر بيلعب معقول.
   من غير أي مكتبة خارجية. */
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
    ctx: null, size: 0, die: 1, root: null, msg: '', saved: null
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
        var playable = p === 0 && !G.busy && G.moves.some(function (m) { return m.token === i; });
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

  function mount(root) {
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

  window.Ludo = {
    mount: mount,
    newGame: newGame,
    legalMoves: legalMoves,
    applyMove: applyMove,
    aiPick: aiPick,
    easyPick: easyPick,
    homeCount: homeCount,
    _state: function () { return G.st; }
  };
})();
