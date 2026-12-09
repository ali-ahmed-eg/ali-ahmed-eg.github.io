#!/usr/bin/env python3
"""ملزمة الفصل — build3: نفس شكل build2 لكن بقياس ارتفاع كل كتلة في المتصفح
قبل التقسيم على الصفحات، فمفيش كارت بيتقطع عند حد الصفحة."""
import json, pathlib, subprocess, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build2 as B

INK, PURPLE, AMBER, AMBER_D = B.INK, B.PURPLE, B.AMBER, B.AMBER_D
PAGE_TOP = 20.0          # تحت شريط الهيدر
PAGE_LIMIT = 278.0       # آخر نقطة مسموح يوصلها المحتوى قبل الفوتر
BUDGET = PAGE_LIMIT - PAGE_TOP - 3.0   # هامش أمان


# ---------- رسومات الباب الثالث ----------
def fig_rate():
    pts = []
    for k in range(0, 21):
        t = k / 20.0
        c = 1 - 0.86 * (1 - (1 - t) ** 2)
        x = 30 + t * 230
        y = 20 + (1 - c) * 90
        pts.append('%.1f,%.1f' % (x, y))
    return ('<svg viewBox="0 0 300 130" width="100%%" height="130">'
            '<line x1="30" y1="112" x2="272" y2="112" stroke="#d9d2ea"/>'
            '<line x1="30" y1="112" x2="30" y2="14" stroke="#d9d2ea"/>'
            '<text x="150" y="126" text-anchor="middle" font-size="7" fill="%s">الزمن</text>'
            '<text x="16" y="60" font-size="7" fill="%s">التركيز</text>'
            '<polyline points="%s" fill="none" stroke="%s" stroke-width="2"/>'
            '<text x="236" y="46" font-size="6.5" fill="%s">المتفاعلات بتقل</text>'
            '<text x="150" y="12" font-size="6.5" fill="#6b6280">أول التفاعل: المعدل أكبر، وبعدين بيقل</text>'
            '</svg>' % (INK, INK, ' '.join(pts), PURPLE, INK))


def fig_shift():
    items = [('زيادة تركيز متفاعل', 'الاتزان يتحرك ناحية النواتج'),
             ('زيادة تركيز ناتج', 'الاتزان يتحرك ناحية المتفاعلات'),
             ('سحب ناتج', 'الاتزان يتحرك ناحية النواتج'),
             ('في الحالات كلها', 'Kc بيفضل زي ما هو')]
    out = []
    for k, (a, b) in enumerate(items):
        y = 8 + k * 26
        out.append('<rect x="6" y="%d" width="128" height="21" rx="5" fill="#fffdf6" stroke="%s"/>' % (y, AMBER))
        out.append('<text x="70" y="%d" text-anchor="middle" font-size="7" fill="%s">%s</text>' % (y + 14, INK, a))
        out.append('<path d="M140 %d h14" stroke="%s" stroke-width="1.4" marker-end="url(#ar3)"/>' % (y + 10, PURPLE))
        out.append('<rect x="158" y="%d" width="136" height="21" rx="5" fill="#faf8ff" stroke="%s"/>' % (y, PURPLE))
        out.append('<text x="226" y="%d" text-anchor="middle" font-size="7" fill="%s">%s</text>' % (y + 14, INK, b))
    out.append('<defs><marker id="ar3" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto">'
               '<path d="M0 0 L4 2 L0 4 z" fill="%s"/></marker></defs>' % PURPLE)
    return '<svg viewBox="0 0 300 114" width="100%%" height="114">%s</svg>' % ''.join(out)


FIGS3 = {'rate': fig_rate, 'shift': fig_shift}
CAPS3 = {'rate': 'التركيز بيقل مع الوقت فالمعدل بيقل، كما يشرحه الفيلم',
         'shift': 'أثر التركيز على موضع الاتزان مع ثبات Kc، كما يشرحه الفيلم'}


# ---------- القياس ----------
def measure(snippets):
    """يرجّع ارتفاع كل قطعة HTML بالمليمتر كما هتطلع في PDF فعلاً."""
    if not snippets:
        return []
    font = B.base64.b64encode(B.CAIRO.read_bytes()).decode()
    body = ''.join('<div class="mb">%s</div>' % s for s in snippets)
    html = ('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>'
            + B.CSS.replace('__FONT__', font)
            + '.page{height:auto;overflow:visible;page-break-after:auto}'
            + '.mb{display:flow-root}'
            + '</style></head><body><div class="page"><div class="wrap">' + body + '</div></div>'
            + '<pre id="out">[]</pre>'
            + '<script>function go(){var o=[];document.querySelectorAll(".mb").forEach(function(e){'
            + 'o.push(+(e.getBoundingClientRect().height*25.4/96).toFixed(1));});'
            + 'document.getElementById("out").textContent=JSON.stringify(o);}'
            + 'window.addEventListener("load",function(){if(document.fonts&&document.fonts.ready){'
            + 'document.fonts.ready.then(go);}else{go();}});</script></body></html>')
    tmp = pathlib.Path('/tmp/booklet/measure.html')
    tmp.parent.mkdir(exist_ok=True)
    tmp.write_text(html, encoding='utf-8')
    r = subprocess.run(['google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
                        '--virtual-time-budget=8000', '--dump-dom', 'file://%s' % tmp],
                       capture_output=True, text=True)
    dom = r.stdout
    marker = '<pre id="out">'
    i = dom.find(marker)
    if i < 0:
        raise SystemExit('measure failed: no output\n' + (r.stderr or '')[-800:])
    j = dom.find('</pre>', i)
    data = json.loads(dom[i + len(marker):j])
    if len(data) != len(snippets):
        raise SystemExit('measure mismatch %d vs %d' % (len(data), len(snippets)))
    return data


# ---------- كتل الدرس ----------
def lesson_blocks(i, l, figset):
    blocks = []   # (html, kind)
    if l.get('summary'):
        # نقسم الملخص لكروت صغيرة (كل واحدة <= 105 مم) عشان مفيش كارت أطول من صفحة
        paras = ['<p>%s</p>' % B.esc(t) for t in l['summary']]
        whole = '<div class="sum">%s</div>' % ''.join(paras)
        if measure([whole])[0] <= 175:
            blocks.append((whole, 'body'))
        else:
            ph = measure(['<div class="sum">%s</div>' % x for x in paras])
            group, gh = [], 0.0
            for para, h in zip(paras, ph):
                if group and gh + h > 105:
                    blocks.append(('<div class="sum">%s</div>' % ''.join(group), 'body'))
                    group, gh = [], 0.0
                group.append(para)
                gh += h
            if group:
                blocks.append(('<div class="sum">%s</div>' % ''.join(group), 'body'))
    fkey = l.get('fig')
    if fkey and fkey in FIGS3:
        blocks.append(('<div class="fig">%s<div class="cap">%s</div></div>' % (FIGS3[fkey](), CAPS3[fkey]), 'body'))
    elif fkey and fkey in B.FIGS2:
        blocks.append(('<div class="fig">%s<div class="cap">%s</div></div>' % (B.FIGS2[fkey](), B.CAPS2[fkey]), 'body'))
    elif figset == 'ch1' and i in B.FIGS:
        blocks.append(('<div class="fig">%s<div class="cap">%s</div></div>' % (B.FIGS[i](), B.CAPS[i]), 'body'))
    if l.get('terms'):
        rows = ''.join('<tr><td class="t">%s</td><td>%s</td></tr>' % (B.esc(a), B.esc(b)) for a, b in l['terms'])
        blocks.append(('<div class="sec"><div class="sec-h">مصطلحات الدرس</div><table>%s</table></div>' % rows, 'body'))
    if l.get('rules'):
        blocks.append(('<div class="sec-h solo">قواعد وصيغ</div>', 'head'))
        for r in l['rules']:
            blocks.append(('<div class="card rule"><span class="chip">قاعدة</span><div>%s</div></div>' % B.esc(r), 'body'))
    if l.get('examples'):
        blocks.append(('<div class="sec-h solo">أمثلة محلولة</div>', 'head'))
        for e in l['examples']:
            steps = ''.join('<li>%s</li>' % B.esc(x) for x in e.get('steps', []))
            blocks.append(('<div class="card ex"><span class="chip amber">مثال محلول</span><div class="q">%s</div>%s%s</div>'
                           % (B.esc(e['q']), ('<ol>%s</ol>' % steps) if steps else '',
                              ('<div class="ans">الإجابة: %s</div>' % B.esc(e['a'])) if e.get('a') else ''), 'body'))
    return blocks


def lhead(i, l, first):
    if first:
        return ('<div class="lh"><div class="ln">الدرس %s</div><h2>%s</h2><div class="ldur">%s</div></div>'
                % (l.get('num', i + 1), B.esc(l['title']), B.esc(l.get('dur', ''))))
    return ('<div class="lh cont"><div class="ln">تكملة الدرس %s</div><h2>%s</h2></div>'
            % (l.get('num', i + 1), B.esc(l['title'])))


def paginate(items, heads):
    """items: [(html, h, kind)] — heads: ارتفاع هيدر أول صفحة وهيدر التكملة."""
    pages, cur, used, first = [], [], 0.0, True
    budget = BUDGET - heads[0]
    for html, h, kind in items:
        if h > BUDGET - heads[1]:
            print('WARN: block taller than page: %.1fmm' % h)
        if cur and used + h > budget:
            carry = []
            if kind == 'head' and cur[-1][2] == 'head':
                pass
            if cur[-1][2] == 'head':          # عنوان قسم ميسبش آخر الصفحة لوحده
                carry = [cur.pop()]
            pages.append(cur)
            first = False
            budget = BUDGET - heads[1]
            used = sum(c[1] for c in carry)
            cur = carry
        cur.append((html, h, kind))
        used += h
    if cur:
        pages.append(cur)
    return pages


def build(src, out):
    d = json.loads(pathlib.Path(src).read_text(encoding='utf-8'))
    figset = d.get('figset')
    pages_html = [B.cover(d)]
    n = 1

    # ---- الدروس ----
    for i, l in enumerate(d['lessons']):
        raw = lesson_blocks(i, l, figset)
        hs = measure([h for h, _ in raw])
        items = [(h, hh, k) for (h, k), hh in zip(raw, hs)]
        h_first = measure([lhead(i, l, True)])[0]
        h_cont = measure([lhead(i, l, False)])[0]
        chunks = paginate(items, (h_first, h_cont))
        for k, chunk in enumerate(chunks):
            n += 1
            head = lhead(i, l, k == 0)
            pages_html.append('<div class="page"><div class="wrap">%s%s%s</div>%s</div>'
                              % (B.header(d['chapter']), head, ''.join(c[0] for c in chunk), B.foot(n, d['chapter'])))

    # ---- صفحة الامتحان ----
    if d.get('quiz'):
        qblocks = []
        for q in d['quiz']:
            opts = ''.join('<li>\u2066%s\u2069</li>' % B.esc(o) for o in q['o'])
            qblocks.append('<div class="quiz"><div class="qq">%s</div><ol>%s</ol></div>' % (B.esc(q['q']), opts))
        # ترقيم الأسئلة بيتحسب بعد التقسيم
        qh = measure(qblocks)
        ans_html = ('<div class="answers"><b>الإجابات</b>%s</div>'
                    % ''.join('<div>%d: \u2066%s\u2069</div>' % (i + 1, B.esc(q['o'][q['c']])) for i, q in enumerate(d['quiz'])))
        ans_h = measure([ans_html])[0]
        hq_first = measure([('<div class="lh"><div class="ln">في آخر الباب</div><h2>امتحن نفسك</h2>'
                             '<div class="ldur">%d أسئلة اختيار من متعدد</div></div>' % len(d['quiz']))])[0]
        hq_cont = measure([('<div class="lh cont"><div class="ln">امتحن نفسك</div><h2>تكملة الأسئلة</h2></div>')])[0]
        # تجميع
        qpages, cur, used = [], [], 0.0
        budget = BUDGET - hq_first
        for html, h in zip(qblocks, qh):
            if cur and (used + h > budget or len(cur) >= 4):
                qpages.append(cur)
                cur, used = [], 0.0
                budget = BUDGET - hq_cont
            cur.append((html, h))
            used += h
        if ans_h <= budget - used or not cur:
            cur.append((ans_html, ans_h))
        else:
            qpages.append(cur)
            cur = [(ans_html, ans_h)]
        qpages.append(cur)
        total = len(qpages)
        idx = 0
        for k, chunk in enumerate(qpages):
            n += 1
            body = ''
            for html, _h in chunk:
                if 'class="quiz"' in html:
                    idx += 1
                    html = html.replace('<div class="qq">', '<div class="qq">%d. ' % idx, 1)
                body += html
            if k == 0:
                head = ('<div class="lh"><div class="ln">في آخر الباب</div><h2>امتحن نفسك</h2>'
                        '<div class="ldur">%d أسئلة اختيار من متعدد</div></div>' % len(d['quiz']))
            else:
                head = '<div class="lh cont"><div class="ln">امتحن نفسك</div><h2>تكملة الأسئلة</h2></div>'
            pages_html.append('<div class="page"><div class="wrap">%s%s<div class="qgrid">%s</div></div>%s</div>'
                              % (B.header(d['chapter']), head, body, B.foot(n, d['chapter'])))

    font = B.base64.b64encode(B.CAIRO.read_bytes()).decode()
    extra = '.quiz ol li{unicode-bidi:plaintext}.answers div{unicode-bidi:plaintext}'
    html = ('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>'
            + B.CSS.replace('__FONT__', font) + extra + '</style></head><body>' + ''.join(pages_html) + '</body></html>')
    tmp = pathlib.Path('/tmp/booklet/page.html')
    tmp.parent.mkdir(exist_ok=True)
    tmp.write_text(html, encoding='utf-8')
    subprocess.run(['google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
                    '--print-to-pdf=%s' % out, '--no-pdf-header-footer', '--virtual-time-budget=6000',
                    'file://%s' % tmp], check=True, capture_output=True)
    print(out, 'pages', n)


if __name__ == '__main__':
    build(sys.argv[1], sys.argv[2])
