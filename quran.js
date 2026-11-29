(function () {
  var SONGS = [
    { title: '\u0633\u0648\u0631\u0629 \u0647\u0648\u062f', id: 'asEoWZLeDms', artist: '\u0639\u0628\u062f \u0627\u0644\u0631\u062d\u0645\u0646 \u0645\u0633\u0639\u062f' },
    { title: '\u0633\u0648\u0631\u0629 \u0622\u0644 \u0639\u0645\u0631\u0627\u0646 (\u0622\u064a\u0627\u062a 129-145)', id: 'fwnlUx97o7g', artist: '\u0639\u0628\u062f \u0627\u0644\u0631\u062d\u0645\u0646 \u0645\u0633\u0639\u062f' },
    { title: '\u0633\u0648\u0631\u0629 \u0627\u0644\u0643\u0647\u0641 (\u0645\u0631\u062a\u0644)', id: 'AQ9SksFEf4k', artist: '\u0645\u062d\u0645\u062f \u0635\u062f\u064a\u0642 \u0627\u0644\u0645\u0646\u0634\u0627\u0648\u064a' },
    { title: '\u0633\u0648\u0631\u0629 \u0627\u0644\u0643\u0647\u0641 (\u0645\u062c\u0648\u0651\u062f)', id: 'SnDbEv9rsPg', artist: '\u0645\u062d\u0645\u062f \u0635\u062f\u064a\u0642 \u0627\u0644\u0645\u0646\u0634\u0627\u0648\u064a' },
    { title: '\u0633\u0648\u0631\u0629 \u0622\u0644 \u0639\u0645\u0631\u0627\u0646 (\u0645\u0631\u062a\u0644)', id: 'PfOUOeKfrM0', artist: '\u0645\u062d\u0645\u062f \u0635\u062f\u064a\u0642 \u0627\u0644\u0645\u0646\u0634\u0627\u0648\u064a' }
  ];
  
  var ARTISTS = ['\u0639\u0628\u062f \u0627\u0644\u0631\u062d\u0645\u0646 \u0645\u0633\u0639\u062f', '\u0645\u062d\u0645\u062f \u0635\u062f\u064a\u0642 \u0627\u0644\u0645\u0646\u0634\u0627\u0648\u064a'];
  var current = -1, tab = 0;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function thumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
  function build() {
    var sec = el('section', 'zn-section ms mq');
    sec.id = 'ali-quran';
    var h2 = el('h2', 'ms-qtitle', '\u0642\u0631\u0622\u0646');
    sec.append(h2, el('div', 'zn-bar'),
      el('p', 'ms-sub', '\u062a\u0644\u0627\u0648\u0627\u062a \u0645\u0646 \u0627\u0644\u0642\u0646\u0648\u0627\u062a \u0627\u0644\u0631\u0633\u0645\u064a\u0629 \u0644\u0644\u0642\u0631\u0651\u0627\u0621 \u0639\u0644\u0649 \u064a\u0648\u062a\u064a\u0648\u0628. \u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0623\u064a \u0633\u0648\u0631\u0629 \u0648\u0647\u062a\u0634\u062a\u063a\u0644 \u0647\u0646\u0627.'));

    var player = el('div', 'ms-player');
    var stage = el('div', 'ms-stage');
    var cover = el('button', 'ms-cover'); cover.type = 'button'; cover.setAttribute('aria-label', 'شغّل');
    var img = el('img'); img.alt = ''; img.loading = 'lazy';
    var big = el('span', 'ms-big', '▶');
    cover.append(img, big); stage.appendChild(cover);
    var meta = el('div', 'ms-meta');
    var np = el('span', 'ms-np', '\u0627\u0644\u062a\u0644\u0627\u0648\u0629 \u0627\u0644\u062d\u0627\u0644\u064a\u0629');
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
    if (document.getElementById('ali-quran')) return;
    var f = document.getElementById('ali-friends');
    if (!f) return;
    f.insertAdjacentElement('afterend', build());
  }
  place();
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
})();
