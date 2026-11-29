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
  function build() {
    var sec = document.createElement('section');
    sec.id = 'ali-songs';
    sec.className = 'zn-section';
    var h = document.createElement('h2'); h.className = 'zn-heading'; h.textContent = 'أغانيّ المفضلة';
    var bar = document.createElement('div'); bar.className = 'zn-bar';
    var grid = document.createElement('div'); grid.className = 'zn-grid';
    SONGS.forEach(function (s, i) {
      var c = document.createElement('article'); c.className = 'zn-card';
      var tag = document.createElement('span'); tag.className = 'zn-tag'; tag.textContent = String(i + 1);
      var t = document.createElement('h3'); t.className = 'zn-card-title'; t.textContent = s.title;
      var a = document.createElement('p'); a.className = 'zn-card-body'; a.textContent = s.artist;
      var box = document.createElement('div'); box.className = 'ali-song-box';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'zn-cta zn-cta-dark ali-song-play';
      b.textContent = '▶ شغّل';
      b.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + s.id + '?autoplay=1&rel=0&playsinline=1';
        f.title = s.title;
        f.allow = 'autoplay; encrypted-media; picture-in-picture';
        f.allowFullscreen = true;
        f.loading = 'lazy';
        box.replaceChildren(f);
      });
      box.appendChild(b);
      c.append(tag, t, a, box);
      grid.appendChild(c);
    });
    sec.append(h, bar, grid);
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
