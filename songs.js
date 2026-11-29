(function () {
  var SONGS = [
    { title: 'لاعبت الكبار', id: 'm8gCxtJejC0', artist: 'حمو المرشدي' },
    { title: 'طب دا كلام ياطيري', id: 'kzvbWpO55q0', artist: 'حمو المرشدي' },
    { title: 'من تانى خدت الساحه', id: 'h-n52_clpNk', artist: 'حمو المرشدي' },
    { title: 'هيفرد جناحه هقصقصه', id: '3AslHJy7TqE', artist: 'حمو المرشدي' },
    { title: 'عجوز بس رياضى', id: 'R2teGXF5eVM', artist: 'حمو المرشدي' },
    { title: 'وصل الغول', id: 'v-N7KVViS_s', artist: 'حمو المرشدي' },
    { title: 'حبيبى امستمع', id: '1pyyxtvaAj8', artist: 'حمو المرشدي' },
    { title: 'ميدلي حفلة جدة 2023', id: 'aksziBG2rio', artist: 'رامي صبري' },
    { title: 'ميدلي موسم الرياض 2023', id: '7dQLemPpU8E', artist: 'رامي صبري' },
    { title: 'ميدلي فلامنكو جدة 2024', id: 'HyMxt7oIfIs', artist: 'رامي صبري' },
    { title: 'ميدلي القاهرة أرينا 2025', id: 'yYkOX5z_duI', artist: 'رامي صبري' },
    { title: 'ميدلي حفل الكويت 2026', id: 'lcMlwA8za3o', artist: 'رامي صبري' }
  ];
  
  var ARTISTS = ['حمو المرشدي', 'رامي صبري'];
  var current = -1, tab = 0;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function thumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
  function build() {
    var sec = el('section', 'zn-section ms');
    sec.id = 'ali-songs';
    var cv = el('div', 'ms-cover-hero');
    var ci = el('img', 'ms-cover-img'); ci.src = './ali-cover.jpg'; ci.alt = 'علوه'; ci.width = 1200; ci.height = 900;
    var h2 = el('h2', 'ms-title');
    h2.append(el('span', 'ms-t1', 'أغاني'), el('span', 'ms-t2', 'علوه'), el('span', 'ms-t3', 'المفضلة'));
    var ov = el('div', 'ms-ov'); ov.append(h2, el('div', 'zn-bar ms-bar'));
    cv.append(ci, ov);
    sec.append(cv,
      el('p', 'ms-sub', 'اختياراتي من أحلى ما سمعت. اضغط على أي أغنية وهتشتغل هنا.'));

    var player = el('div', 'ms-player');
    var stage = el('div', 'ms-stage');
    var cover = el('button', 'ms-cover'); cover.type = 'button'; cover.setAttribute('aria-label', 'شغّل');
    var img = el('img'); img.alt = ''; img.loading = 'lazy';
    var big = el('span', 'ms-big', '▶');
    cover.append(img, big); stage.appendChild(cover);
    var meta = el('div', 'ms-meta');
    var np = el('span', 'ms-np', 'الأغنية الحالية');
    var nt = el('div', 'ms-nt'); var na = el('div', 'ms-na');
    var ctr = el('div', 'ms-ctr');
    var prev = el('button', 'ms-btn', '›'); var next = el('button', 'ms-btn', '‹');
    prev.type = next.type = 'button'; prev.setAttribute('aria-label', 'السابقة'); next.setAttribute('aria-label', 'التالية');
    ctr.append(prev, next);
    meta.append(np, nt, na, ctr);
    player.append(stage, meta);

    var tabs = el('div', 'ms-tabs');
    var list = el('ol', 'ms-list');
    var rows = [];
    function indexIn(a) { return SONGS.map(function (x, i) { return i; }).filter(function (i) { return SONGS[i].artist === ARTISTS[a]; }); }

    function show(i, play) {
      current = i; var s = SONGS[i];
      nt.textContent = s.title; na.textContent = s.artist;
      if (play) {
        document.dispatchEvent(new CustomEvent('zn-play', { detail: sec.id }));
        var f = el('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + s.id + '?autoplay=1&rel=0&playsinline=1';
        f.title = s.title; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
        stage.replaceChildren(f);
      } else {
        img.src = thumb(s.id); stage.replaceChildren(cover);
      }
      rows.forEach(function (r, k) { r.classList.toggle('on', k === i); });
      var a = ARTISTS.indexOf(s.artist); if (a !== tab) setTab(a);
    }
    function go(d) {
      var idx = indexIn(SONGS[current].artist === ARTISTS[0] ? 0 : 1);
      var p = idx.indexOf(current), n = idx[(p + d + idx.length) % idx.length];
      show(n, true);
    }
    prev.onclick = function () { go(-1); }; next.onclick = function () { go(1); };
    cover.onclick = function () { show(current, true); };

    SONGS.forEach(function (s, i) {
      var li = el('li', 'ms-row'); li.dataset.a = ARTISTS.indexOf(s.artist);
      var b = el('button', 'ms-rowbtn'); b.type = 'button';
      var n = el('span', 'ms-n', String(indexIn(ARTISTS.indexOf(s.artist)).indexOf(i) + 1));
      var t = el('img', 'ms-t'); t.src = thumb(s.id); t.alt = ''; t.loading = 'lazy';
      var tx = el('span', 'ms-tx'); tx.append(el('span', 'ms-rt', s.title), el('span', 'ms-ra', s.artist));
      var pl = el('span', 'ms-pl', '▶');
      b.append(n, t, tx, pl); li.appendChild(b); list.appendChild(li); rows.push(li);
      b.onclick = function () { show(i, true); player.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    });
    var tabBtns = ARTISTS.map(function (a, k) {
      var b = el('button', 'ms-tab', a); b.type = 'button';
      b.onclick = function () { setTab(k); };
      tabs.appendChild(b); return b;
    });
    function setTab(k) {
      tab = k;
      tabBtns.forEach(function (b, j) { b.classList.toggle('on', j === k); });
      rows.forEach(function (r) { r.hidden = Number(r.dataset.a) !== k; });
    }
    document.addEventListener('zn-play', function (e) { if (e.detail !== sec.id && stage.querySelector('iframe')) show(current, false); });
    setTab(0); show(0, false);
    sec.append(player, tabs, list);
    return sec;
  }
  function place() {
    if (document.getElementById('ali-songs')) return;
    var f = document.getElementById('ali-friends');
    if (!f) return;
    f.insertAdjacentElement('afterend', build());
  }
  place();
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
})();
