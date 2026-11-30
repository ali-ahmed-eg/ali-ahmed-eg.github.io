(function () {
  var SONGS = [
    { title: '\u0641\u0627\u0647\u0645 54 | \u0644\u0627\u0632\u0645 \u062a\u062a\u062d\u0631\u0631 (1) \u0627\u0644\u062a\u062d\u0631\u0631 \u0645\u0646 \u0627\u0644\u063a\u0641\u0644\u0629', id: 'agFMbV32JIc', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0641\u0627\u0647\u0645 55 | \u0644\u0627\u0632\u0645 \u062a\u062a\u062d\u0631\u0631 (2) \u0627\u0644\u062a\u062d\u0631\u0631 \u0645\u0646 \u0627\u0644\u062a\u0641\u0627\u0647\u0629', id: 'DdxrQV_bkkY', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0641\u0627\u0647\u0645 56 | \u0644\u0627\u0632\u0645 \u062a\u062a\u062d\u0631\u0631 (3) \u0627\u0644\u062a\u062d\u0631\u0631 \u0645\u0646 \u0633\u0644\u0648\u0643 \u0627\u0644\u0642\u0637\u064a\u0639', id: 'f8croUJLd3Y', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0641\u0627\u0647\u0645 57 | \u0644\u0627\u0632\u0645 \u062a\u062a\u062d\u0631\u0631 (4) \u0627\u0644\u062a\u062d\u0631\u0631 \u0645\u0646 \u0627\u0644\u0639\u0627\u062f\u0629', id: '-W6ijtUgXiU', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0641\u0627\u0647\u0645 70 | \u0644\u0627\u0632\u0645 \u062a\u062a\u062d\u0631\u0631 (5) \u0627\u0644\u062a\u062d\u0631\u0631 \u0645\u0646 \u0627\u0644\u062a\u0634\u062a\u062a', id: 'f0AHyAhNulc', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0641\u0627\u0647\u0645 73 | \u0644\u0627\u0632\u0645 \u062a\u062a\u062d\u0631\u0631 (6) \u0627\u0644\u062a\u062d\u0631\u0631 \u0645\u0646 \u0627\u0644\u062a\u062d\u064a\u0632\u0627\u062a \u0627\u0644\u0639\u0642\u0644\u064a\u0629', id: 'zRvZtwTSM6Q', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0644\u0627 \u062a\u064e\u0642\u0650\u0633\u0652 \u0628\u0645\u0639\u0627\u064a\u064a\u0631 \u0627\u0644\u062f\u0646\u064a\u0627', id: 'EqLvM-jvRM0', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0639\u0634 \u0639\u0632\u064a\u0632\u0627\u064b \u0648\u0644\u0627 \u062a\u0631\u0628\u0637 \u0642\u064a\u0645\u062a\u0643 \u0628\u0627\u0644\u0646\u062a\u0627\u0626\u062c', id: 'ZHTpt09r_0k', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0645\u062e\u0646\u0648\u0642\u061f \u062a\u0639\u0627\u0644 \u0646\u0633\u0645\u0639 \u0643\u0644\u0645\u062a\u064a\u0646 \u064a\u0631\u064a\u062d\u0648\u0627 \u0642\u0644\u0628\u0643', id: 'TVfqYPqD5Ys', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0641\u062a\u062d \u0627\u0644\u0645\u0646\u0627\u0646 \u0628\u0634\u0631\u062d \u062d\u062f\u064a\u062b \u0627\u0644\u0646\u0639\u0645\u0627\u0646', id: 'HYHdDsu-p8c', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0627\u0647\u062f\u0646\u0627: \u0627\u0644\u0635\u0644\u0627\u0629 (\u062a\u062f\u0628\u0631 \u0633\u0648\u0631\u0629 \u0627\u0644\u0641\u0627\u062a\u062d\u0629)', id: 'avh5JegXOKE', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0627\u0647\u062f\u0646\u0627: \u0627\u0644\u0634\u0627\u0641\u064a\u0629 (\u062a\u062f\u0628\u0631 \u0633\u0648\u0631\u0629 \u0627\u0644\u0641\u0627\u062a\u062d\u0629)', id: 'mKB1oGRH2HM', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0633\u0624\u0627\u0644 \u0627\u0644\u0645\u0639\u0646\u0649! \u062a\u062f\u0628\u0631 \u0635\u062f\u0631 \u0633\u0648\u0631\u0629 \u0627\u0644\u0625\u0646\u0633\u0627\u0646', id: 'dYZT9fWN3sI', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u062f\u0631\u0648\u0633 \u0645\u0646 \u0627\u0644\u062d\u062c', id: 'GV_j50V-bGQ', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0645\u0646\u0632\u0644\u0629 \u0627\u0644\u0645\u062d\u0627\u0633\u0628\u0629', id: 'tle7HHrKkPg', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0639\u0634\u0631 \u0630\u064a \u0627\u0644\u062d\u062c\u0629', id: '57p126d5w9k', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0628\u0646\u0627\u0621 \u0627\u0644\u0643\u0639\u0628\u0629', id: 'fzC6jVg9c0Q', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0642\u0644\u064a\u0644\u0647\u0627 \u064a\u0643\u0641\u064a: \u062f\u0631\u0648\u0633 \u0645\u0646 \u0627\u0644\u0627\u0639\u062a\u0643\u0627\u0641', id: 't24ln6PCovc', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u064a\u0648\u0645 \u0627\u0644\u0641\u0631\u0642\u0627\u0646: \u062a\u0623\u0645\u0644\u0627\u062a \u0641\u064a \u0633\u0648\u0631\u0629 \u0627\u0644\u0623\u0646\u0641\u0627\u0644', id: 'glvxcaVe1o8', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0631\u0645\u0636\u0627\u0646 \u0627\u0644\u062a\u0639\u0627\u0641\u064a', id: 'vBcvppXGz3Y', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0631\u0645\u0636\u0627\u0646 \u0627\u0644\u062c\u0648\u0639', id: '8vStDmF-mgM', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0634\u0639\u0628\u0627\u0646 \u0627\u0644\u064a\u0642\u0638\u0629', id: '4OQ8oOsUiTs', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0627\u0644\u062e\u0648\u0641', id: 'XvSLXF0qWOE', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0627\u0644\u0634\u0643\u0631', id: 'MX_GajAmDBk', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u064a\u0648\u0646\u0633 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645', id: 'FPEqf05jwiA', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0623\u0648\u064a\u0633 \u0627\u0644\u0642\u0631\u0646\u064a', id: 'CUIjs7uzOBs', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0648\u0627\u0644\u0639\u0635\u0631: \u062a\u0623\u0645\u0644\u0627\u062a \u0641\u064a \u0633\u0648\u0631\u0629 \u0627\u0644\u0639\u0635\u0631', id: '6a1m34yYit8', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0642\u0635\u0629 \u0646\u0645\u0644\u0629: \u062a\u0623\u0645\u0644\u0627\u062a \u0641\u064a \u0633\u0648\u0631\u0629 \u0627\u0644\u0646\u0645\u0644', id: 'PfaLkwlYJOg', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0645\u0627 \u0623\u062c\u0647\u0644\u0643! \u062a\u0623\u0645\u0644\u0627\u062a \u0641\u064a \u0633\u0648\u0631\u0629 \u0627\u0644\u0628\u0631\u0648\u062c', id: 'hIok9sT3Zck', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0643\u0644\u0643\u0645 \u0631\u0627\u0639', id: 'ewVH3QHPSCI', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0623\u064a\u0647\u0627 \u0627\u0644\u0645\u062f\u062b\u0631 \u0642\u0645', id: '0BF11vEUxdk', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0631\u0645\u0636\u0627\u0646 \u0628\u0644\u0627 \u0623\u0641\u064a\u0627\u0644', id: 'EPMoIeh1STM', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u062b\u0628\u0627\u062a \u0628\u0639\u062f \u0631\u0645\u0636\u0627\u0646', id: 'xe79cZBHW_M', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0623\u0635\u062d\u0627\u0628 \u0627\u0644\u0633\u0628\u062a', id: '9RaJ8Ln-IQQ', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0623\u0647\u0645\u064a\u0629 \u0627\u0644\u0642\u0644\u0628', id: 'ewxIMWfDqW8', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0644\u0643\u0644 \u0627\u0645\u0631\u0626 \u0645\u0627 \u0646\u0648\u0649', id: '1xfMFrzl4R8', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0625\u0646\u064a \u0639\u0628\u062f\u0643', id: 'H-Sqw_HV6eQ', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0639\u0631\u0641\u0629', id: 'SLDrTxFA_98', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0639\u0627\u0634\u0648\u0631\u0627\u0621: \u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u0645\u0641\u0627\u0647\u064a\u0645', id: 'mJIsBSiwl5w', artist: '\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631' },
    { title: '\u0637\u0631\u064a\u0642 \u0627\u0644\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 \u0627\u0644\u0644\u0647', id: 'tkEicAZQo0Q', artist: '\u0627\u0644\u0634\u064a\u062e \u0639\u062b\u0645\u0627\u0646 \u0627\u0644\u062e\u0645\u064a\u0633' },
    { title: '\u0622\u062f\u0627\u0628 \u0648\u0645\u0633\u0627\u0626\u0644 \u0627\u0644\u062f\u0639\u0627\u0621 (\u0631\u0641\u0648\u0641 67)', id: 'F9IiYZoWBr0', artist: '\u0628\u0648\u062f\u0643\u0627\u0633\u062a \u0631\u0641\u0648\u0641' },
    { title: '\u0627\u0644\u0637\u0631\u064a\u0642 \u0627\u0644\u0635\u062d\u064a\u062d \u0625\u0644\u0649 \u0627\u0644\u0646\u062c\u0627\u062d', id: 'Ainqw27tsTE', artist: '\u0627\u0644\u0634\u064a\u062e \u064a\u0627\u0633\u0631 \u0627\u0644\u062d\u0632\u064a\u0645\u064a' },
    { title: '\u0643\u064a\u0641 \u0646\u0628\u0639\u062f \u0639\u0646 \u0627\u0644\u0645\u0639\u0627\u0635\u064a (\u0645\u0642\u0637\u0639 \u0645\u0646 \u0628\u0648\u062f\u0643\u0627\u0633\u062a \u0643\u064a\u0641 \u062a\u062e\u0631\u062c \u0645\u0646 \u0628\u0626\u0631\u0643)', id: 'LsscJDRYxtg', artist: '\u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0645\u062d\u0645\u062f' }
  ];
  
  var ARTISTS = ['\u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631', '\u0627\u0644\u0634\u064a\u062e \u0639\u062b\u0645\u0627\u0646 \u0627\u0644\u062e\u0645\u064a\u0633', '\u0628\u0648\u062f\u0643\u0627\u0633\u062a \u0631\u0641\u0648\u0641', '\u0627\u0644\u0634\u064a\u062e \u064a\u0627\u0633\u0631 \u0627\u0644\u062d\u0632\u064a\u0645\u064a', '\u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0645\u062d\u0645\u062f'];
  var current = -1, tab = 0, expanded = false, LIM = 10;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function thumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
  function build() {
    var sec = el('section', 'zn-section ms mq');
    sec.id = 'ali-podcast';
    var h2 = el('h2', 'ms-qtitle', '\u0628\u0648\u062f\u0643\u0627\u0633\u062a');
    sec.append(h2, el('div', 'zn-bar'),
      el('p', 'ms-sub', '\u062d\u0644\u0642\u0627\u062a \u0648\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u0645\u0646 \u0628\u0648\u062f\u0643\u0627\u0633\u062a \u0641\u0627\u0647\u0645 \u0648\u0642\u0646\u0627\u0629 \u0627\u0644\u0634\u064a\u062e \u0623\u0645\u062c\u062f \u0633\u0645\u064a\u0631\u060c \u0648\u062d\u0644\u0642\u0627\u062a \u0645\u062e\u062a\u0627\u0631\u0629 \u0644\u0644\u0634\u064a\u062e \u0639\u062b\u0645\u0627\u0646 \u0627\u0644\u062e\u0645\u064a\u0633 \u0648\u0628\u0648\u062f\u0643\u0627\u0633\u062a \u0631\u0641\u0648\u0641 \u0648\u0627\u0644\u0634\u064a\u062e \u064a\u0627\u0633\u0631 \u0627\u0644\u062d\u0632\u064a\u0645\u064a \u0648\u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0645\u062d\u0645\u062f. \u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0623\u064a \u062d\u0644\u0642\u0629 \u0648\u0647\u062a\u0634\u062a\u063a\u0644 \u0647\u0646\u0627.'));

    var player = el('div', 'ms-player');
    var stage = el('div', 'ms-stage');
    var cover = el('button', 'ms-cover'); cover.type = 'button'; cover.setAttribute('aria-label', 'شغّل');
    var img = el('img'); img.alt = ''; img.loading = 'lazy';
    var big = el('span', 'ms-big', '▶');
    cover.append(img, big); stage.appendChild(cover);
    var meta = el('div', 'ms-meta');
    var np = el('span', 'ms-np', '\u0627\u0644\u062d\u0644\u0642\u0629 \u0627\u0644\u062d\u0627\u0644\u064a\u0629');
    var nt = el('div', 'ms-nt'); var na = el('div', 'ms-na');
    var ctr = el('div', 'ms-ctr');
    var prev = el('button', 'ms-btn', '›'); var next = el('button', 'ms-btn', '‹');
    prev.type = next.type = 'button'; prev.setAttribute('aria-label', 'السابقة'); next.setAttribute('aria-label', 'التالية');
    ctr.append(prev, next);
    meta.append(np, nt, na, ctr);
    player.append(stage, meta);

    var tabs = el('div', 'ms-tabs');
    var list = el('ol', 'ms-list'); var more = el('button', 'ms-more'); more.type = 'button'; more.onclick = function () { expanded = true; setTab(tab); };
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
      if (rows[i] && rows[i].hidden && Number(rows[i].dataset.a) === tab) { expanded = true; setTab(tab); }
      var a = ARTISTS.indexOf(s.artist); if (a !== tab) setTab(a);
    }
    function go(d) {
      var idx = indexIn(ARTISTS.indexOf(SONGS[current].artist));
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
      var c = 0; rows.forEach(function (r) { var inTab = Number(r.dataset.a) === k; r.hidden = !inTab || (!expanded && ++c > LIM); }); if (more) more.style.display = (expanded || c <= LIM) ? 'none' : ''; if (more) more.textContent = '\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064a\u062f (' + (c - LIM) + ')';
    }
    document.addEventListener('zn-play', function (e) { if (e.detail !== sec.id && stage.querySelector('iframe')) show(current, false); });
    setTab(0); show(0, false);
    sec.append(player, tabs, list, more);
    return sec;
  }
  function place() {
    if (document.getElementById('ali-podcast')) return;
    var f = document.getElementById('ali-quran');
    if (!f) return;
    f.insertAdjacentElement('afterend', build());
  }
  place();
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
})();
