(function () {
  var SONGS = [
    { title: 'لاعبت الكبار', id: 'm8gCxtJejC0' },
    { title: 'طب دا كلام ياطيري', id: 'kzvbWpO55q0' },
    { title: 'من تانى خدت الساحه', id: 'h-n52_clpNk' },
    { title: 'هيفرد جناحه هقصقصه', id: '3AslHJy7TqE' },
    { title: 'عجوز بس رياضى', id: 'R2teGXF5eVM' },
    { title: 'وصل الغول', id: 'v-N7KVViS_s' },
    { title: 'حبيبى امستمع', id: '1pyyxtvaAj8' }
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
      var a = document.createElement('p'); a.className = 'zn-card-body'; a.textContent = 'حمو المرشدي';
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
