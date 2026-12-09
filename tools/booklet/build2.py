#!/usr/bin/env python3
"""ملزمة الفصل — النسخة المطوّرة (خط كوفي، لوحة عنبري/أبيض، كروت، رسومات SVG)."""
import base64, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
CAIRO = ROOT / 'study/assets/fonts/cairo-arabic.woff2'
INK, PURPLE, AMBER, AMBER_D = '#1b1230', '#2b1450', '#f3c969', '#c99a2e'
BRAND = 'منصة على احمد صلاح'

def esc(t):
    return (str(t).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))

# ---------- رسومات ----------
def fig_block():
    cells = []
    for r in range(4):
        for c in range(18):
            d = (r >= 1 and 3 <= c <= 12)
            cells.append('<rect x="%d" y="%d" width="13" height="13" rx="2" fill="%s"/>'
                         % (c * 15, r * 15, AMBER if d else '#efeaf7'))
    return ('<svg viewBox="0 0 275 75" width="100%%" height="86">%s'
            '<text x="137" y="72" text-anchor="middle" font-size="7" fill="%s">البلوك d — العناصر الانتقالية</text></svg>'
            % (''.join(cells), INK))

def fig_orbital():
    out = []
    # 4s
    out.append('<rect x="10" y="18" width="34" height="20" rx="4" fill="none" stroke="%s" stroke-width="1.6"/>' % PURPLE)
    out.append('<text x="27" y="12" text-anchor="middle" font-size="8" fill="%s">4s</text>' % INK)
    out.append('<path d="M18 33 V23 M18 23 l-2.5 3 M18 23 l2.5 3" stroke="%s" stroke-width="1.4" fill="none"/>' % PURPLE)
    out.append('<path d="M36 23 V33 M36 33 l-2.5 -3 M36 33 l2.5 -3" stroke="%s" stroke-width="1.4" fill="none"/>' % PURPLE)
    for i in range(5):
        x = 60 + i * 44
        out.append('<rect x="%d" y="18" width="38" height="20" rx="4" fill="none" stroke="%s" stroke-width="1.6"/>' % (x, PURPLE))
        out.append('<path d="M%d 33 V23 M%d 23 l-2.5 3 M%d 23 l2.5 3" stroke="%s" stroke-width="1.4" fill="none"/>' % (x + 9, x + 9, x + 9, PURPLE))
        if i < 4:
            out.append('<path d="M%d 23 V33 M%d 33 l-2.5 -3 M%d 33 l2.5 -3" stroke="%s" stroke-width="1.4" fill="none"/>' % (x + 29, x + 29, x + 29, PURPLE))
    out.append('<text x="160" y="12" text-anchor="middle" font-size="8" fill="%s">3d</text>' % INK)
    out.append('<text x="160" y="56" text-anchor="middle" font-size="7" fill="%s">التوزيع: 4s قبل 3d — والقاعدة تشذ في الكروم والنحاس</text>' % '#6b6280')
    return '<svg viewBox="0 0 290 62" width="100%%" height="70">%s</svg>' % ''.join(out)

def fig_trend():
    bars = [('#Sc', 18), ('Ti', 30), ('V', 38), ('Cr', 36), ('Mn', 30), ('Fe', 34), ('Co', 33), ('Ni', 30), ('Cu', 26), ('Zn', 12)]
    out = ['<line x1="14" y1="58" x2="286" y2="58" stroke="#d9d2ea"/>']
    for i, (sym, h) in enumerate(bars):
        x = 20 + i * 27
        out.append('<rect x="%d" y="%d" width="16" height="%d" rx="3" fill="%s"/>' % (x, 58 - h, h, AMBER))
        out.append('<text x="%d" y="68" text-anchor="middle" font-size="6.5" fill="%s">%s</text>' % (x + 8, INK, sym))
    out.append('<text x="150" y="10" text-anchor="middle" font-size="7" fill="%s">درجة الانصهار ترتفع في وسط السلسلة وتنخفض عند الطرفين</text>' % '#6b6280')
    return '<svg viewBox="0 0 300 74" width="100%%" height="84">%s</svg>' % ''.join(out)

def fig_furnace():
    return ('<svg viewBox="0 0 240 150" width="100%%" height="150">'
            '<rect x="85" y="10" width="70" height="120" rx="8" fill="#faf6ee" stroke="%s" stroke-width="2"/>'
            '<rect x="85" y="10" width="70" height="30" fill="#efe6d4"/>'
            '<text x="120" y="30" text-anchor="middle" font-size="7" fill="%s">خام + فحم + حجر جيري</text>'
            '<path d="M95 70 h50" stroke="%s" stroke-width="1" stroke-dasharray="3 3"/>'
            '<text x="120" y="66" text-anchor="middle" font-size="7" fill="%s">منطقة الاختزال</text>'
            '<text x="120" y="92" text-anchor="middle" font-size="7" fill="%s">حرارة عالية</text>'
            '<text x="120" y="120" text-anchor="middle" font-size="7" fill="%s">حديد منصهر + خبث</text>'
            '<path d="M120 130 v10" stroke="%s" stroke-width="3"/>'
            '<text x="150" y="145" font-size="7" fill="%s">الفرن العالي</text>'
            '</svg>' % (PURPLE, INK, '#b9b0cc', INK, INK, INK, AMBER_D, '#6b6280'))

def fig_alloy():
    def grid(ox, fill2=None):
        o = []
        for r in range(4):
            for c in range(4):
                x, y = ox + c * 22, 16 + r * 22
                big = fill2 and (r, c) in fill2
                o.append('<circle cx="%d" cy="%d" r="%d" fill="%s" stroke="%s" stroke-width="1"/>'
                         % (x, y, 9 if big else 7, AMBER if big else '#efeaf7', PURPLE))
        return ''.join(o)
    return ('<svg viewBox="0 0 260 110" width="100%%" height="110">%s%s'
            '<text x="48" y="108" text-anchor="middle" font-size="7" fill="%s">معدن نقي</text>'
            '<text x="196" y="108" text-anchor="middle" font-size="7" fill="%s">سبيكة: ذرة أكبر حجمًا بين الذرات</text>'
            '</svg>' % (grid(16), grid(164, {(1, 1), (2, 2), (0, 3)}), INK, INK))

def fig_oxides():
    items = [('FeO', 'أكسيد حديد II', '#8f8f8f'), ('Fe₂O₃', 'أكسيد حديد III', '#a8412c'), ('Fe₃O₄', 'أكسيد مخلوط', '#2f2a33')]
    out = ['<line x1="150" y1="26" x2="150" y2="92" stroke="%s" stroke-width="2"/>' % PURPLE]
    out.append('<text x="150" y="16" text-anchor="middle" font-size="7.5" fill="%s">Fe + O₂</text>' % INK)
    for i, (f, name, col) in enumerate(items):
        y = 26 + i * 26
        out.append('<path d="M150 %d h-40" stroke="%s" stroke-width="1.2"/>' % (y, PURPLE))
        out.append('<rect x="40" y="%d" width="68" height="20" rx="5" fill="%s"/>' % (y - 10, col))
        out.append('<text x="74" y="%d" text-anchor="middle" font-size="9" fill="#fff">%s</text>' % (y + 3, f))
        out.append('<text x="16" y="%d" font-size="7" fill="%s">%s</text>' % (y + 3, INK, name))
    return '<svg viewBox="0 0 260 110" width="100%%" height="104">%s</svg>' % ''.join(out)

def fig_map():
    hub = ('<circle cx="150" cy="62" r="42" fill="%s"/>'
           '<text x="150" y="65" text-anchor="middle" font-size="6" fill="#fff">العناصر الانتقالية</text>' % PURPLE)
    nodes = [('التوزيع والتأكسد', 20, 14), ('الخواص والمغناطيسية', 210, 14), ('الحديد والسبائك', 20, 96), ('الأكاسيد والتفاعلات', 210, 96)]
    out = []
    for t, x, y in nodes:
        out.append('<path d="M150 62 L%d %d" stroke="%s" stroke-width="1" stroke-dasharray="3 3"/>' % (x + 30, y + 10, '#b9b0cc'))
        out.append('<rect x="%d" y="%d" width="96" height="22" rx="6" fill="#faf6ee" stroke="%s"/>' % (x, y, AMBER))
        out.append('<text x="%d" y="%d" text-anchor="middle" font-size="7" fill="%s">%s</text>' % (x + 48, y + 15, INK, t))
    return '<svg viewBox="0 0 320 130" width="100%%" height="130">%s%s</svg>' % (hub, ''.join(out))

FIGS = {0: fig_block, 1: fig_orbital, 2: fig_trend, 3: fig_furnace, 4: fig_alloy, 5: fig_oxides, 6: fig_map}
CAPS = {0: 'موضع العناصر الانتقالية في الجدول الدوري، كما يرسمه الفيلم',
        1: 'ترتيب امتلاء 4s ثم 3d، كما يرسمه الفيلم',
        2: 'اتجاه درجة الانصهار عبر السلسلة الأولى، كما يرسمه الفيلم',
        3: 'الفرن العالي وطبقاته، كما يرسمه الفيلم',
        4: 'الفرق بين المعدن النقي والسبيكة، كما يرسمه الفيلم',
        5: 'أكاسيد الحديد التلاتة من تفاعل الحديد مع الأكسجين، كما يرسمه الفيلم',
        6: 'خريطة الباب الأول، كما يجمعها فيلم الأسئلة'}



# ---------- رسومات الفصل الثاني ----------
def _chips(items, cols=4, w=300, h=26):
    out = []
    for k, (txt, sub) in enumerate(items):
        r, c = divmod(k, cols)
        x = 6 + c * (w // cols)
        y = 8 + r * 30
        out.append('<rect x="%d" y="%d" width="%d" height="24" rx="6" fill="#fffdf6" stroke="%s"/>' % (x, y, w // cols - 8, AMBER))
        out.append('<text x="%d" y="%d" text-anchor="middle" font-size="6.5" fill="%s">%s</text>' % (x + (w // cols - 8) / 2, y + 10, INK, txt))
        if sub:
            out.append('<text x="%d" y="%d" text-anchor="middle" font-size="5.5" fill="#6b6280">%s</text>' % (x + (w // cols - 8) / 2, y + 19, sub))
    rows = (len(items) + cols - 1) // cols
    return '<svg viewBox="0 0 %d %d" width="100%%" height="%d">%s</svg>' % (w, 8 + rows * 30, 8 + rows * 30, ''.join(out))

def fig_laws():
    return _chips([('المول','عدد أفوجادرو'), ('الكتلة المولية','جرام'), ('عدد المولات','كتلة ÷ مولية'), ('عدد الجزيئات','مولات × أفوجادرو'),
                   ('حجم الغاز','مولات × 22.4'), ('الكثافة','كتلة ÷ حجم'), ('التركيز المولاري','مولات ÷ لتر'), ('النسبة الكتلية','× 100')], 4, 300)

def fig_anions():
    return _chips([('الكربونات','يعكّر ماء الجير'), ('البيكربونات','نفس الغاز'), ('الكبريتيت','رائحة نفاذة'), ('الكبريتيد','يسوّد أسيتات الرصاص'),
                   ('الثيوكبريتات','راسب كبريت أصفر'), ('النيتريت','أبخرة بني محمر'), ('الكاشف','حمض هيدروكلوريك مخفف'), ('المجموعة','الأولى')], 4, 300)

def fig_twoGroups():
    out = ['<text x="6" y="12" font-size="7" fill="%s">المجموعة التانية · حمض كبريتيك مركز + تسخين</text>' % INK]
    for k, t in enumerate(['الكلوريد: سحب بيضاء', 'البروميد: أبخرة برتقالية', 'اليوديد: أبخرة بنفسجية', 'النترات: أبخرة بني محمر']):
        x = 6 + k * 74
        out.append('<rect x="%d" y="18" width="68" height="18" rx="5" fill="#fffdf6" stroke="%s"/>' % (x, AMBER))
        out.append('<text x="%d" y="30" text-anchor="middle" font-size="5.5" fill="%s">%s</text>' % (x + 34, INK, t))
    out.append('<text x="6" y="54" font-size="7" fill="%s">المجموعة التالتة · كلوريد الباريوم</text>' % INK)
    for k, t in enumerate(['الفوسفات: راسب يذوب في الحمض', 'الكبريتات: راسب ما بيذوبش']):
        x = 6 + k * 148
        out.append('<rect x="%d" y="60" width="142" height="18" rx="5" fill="#fffdf6" stroke="%s"/>' % (x, AMBER))
        out.append('<text x="%d" y="72" text-anchor="middle" font-size="6" fill="%s">%s</text>' % (x + 71, INK, t))
    return '<svg viewBox="0 0 300 84" width="100%%" height="84">%s</svg>' % ''.join(out)

def fig_cations():
    out = []
    for k, (name, col, txt) in enumerate([('الألومنيوم', '#f2f2f2', 'أبيض جيلاتيني'), ('الحديد الثنائي', '#d9e8d2', 'أبيض مخضر'), ('الحديد الثلاثي', '#a8412c', 'بني محمر')]):
        x = 20 + k * 95
        out.append('<circle cx="%d" cy="34" r="16" fill="%s" stroke="%s" stroke-width="1"/>' % (x, col, PURPLE))
        out.append('<text x="%d" y="62" text-anchor="middle" font-size="6.5" fill="%s">%s</text>' % (x, INK, name))
        out.append('<text x="%d" y="72" text-anchor="middle" font-size="5.5" fill="#6b6280">%s</text>' % (x, txt))
    out.append('<text x="150" y="12" text-anchor="middle" font-size="7" fill="#6b6280">الكاشف: هيدروكسيد الأمونيوم — والفرق في اللون</text>')
    return '<svg viewBox="0 0 300 80" width="100%%" height="80">%s</svg>' % ''.join(out)

def fig_titration():
    return _chips([('السحاحة','المحلول القياسي'), ('الدورق المخروطي','فيه الدليل'), ('نقطة التكافؤ','تغيّر لون الدليل'),
                   ('قانون المعايرة','يوازن المولات'), ('الغسل','بالمحلول مش بالماية'), ('الهوا','اطرده من الصنبور')], 3, 300)

def fig_steps():
    out = []
    for k, t in enumerate(['المعادلة الموزونة', 'حوّل لمولات', 'نسبة المعادلة', 'الوحدة المطلوبة']):
        x = 4 + k * 74
        out.append('<rect x="%d" y="18" width="66" height="26" rx="6" fill="#fffdf6" stroke="%s"/>' % (x, AMBER))
        out.append('<text x="%d" y="34" text-anchor="middle" font-size="6" fill="%s">%d. %s</text>' % (x + 33, INK, k + 1, t))
        if k < 3:
            out.append('<path d="M%d 31 h6" stroke="%s" stroke-width="1.4" marker-end="url(#ar)"/>' % (x + 66, PURPLE))
    out.append('<defs><marker id="ar" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0 L4 2 L0 4 z" fill="%s"/></marker></defs>' % PURPLE)
    out.append('<text x="150" y="10" text-anchor="middle" font-size="6.5" fill="#6b6280">خطوات أي مسألة حسابات</text>')
    out.append('<text x="150" y="58" text-anchor="middle" font-size="6.5" fill="%s">والمول هو الجسر: كتلة ← مولات ← جزيئات أو حجم أو تركيز</text>' % INK)
    return '<svg viewBox="0 0 300 66" width="100%%" height="66">%s</svg>' % ''.join(out)

def fig_gravimetric():
    out = ['<path d="M40 20 h40 l-18 26 h-4 z" fill="#fffdf6" stroke="%s"/>' % PURPLE,
           '<path d="M58 46 v10" stroke="%s" stroke-width="2"/>' % PURPLE,
           '<rect x="44" y="58" width="32" height="20" rx="4" fill="#efeaf7" stroke="%s"/>' % PURPLE,
           '<text x="96" y="26" font-size="6.5" fill="%s">إذابة العينة</text>' % INK,
           '<text x="96" y="40" font-size="6.5" fill="%s">إضافة الكاشف</text>' % INK,
           '<text x="96" y="54" font-size="6.5" fill="%s">الهضم: تكبير البلورات</text>' % INK,
           '<text x="96" y="68" font-size="6.5" fill="%s">الترشيح والغسل بمية مقطرة</text>' % INK,
           '<text x="96" y="82" font-size="6.5" fill="%s">التجفيف والوزن بميزان دقيق</text>' % INK]
    return '<svg viewBox="0 0 300 90" width="100%%" height="90">%s</svg>' % ''.join(out)

FIGS2 = {'laws': fig_laws, 'anions': fig_anions, 'twoGroups': fig_twoGroups,
         'cations': fig_cations, 'titration': fig_titration, 'steps': fig_steps, 'gravimetric': fig_gravimetric}
CAPS2 = {'laws': 'قوانين الباب اللي الحسابات كلها مبنية عليها، كما يجمعها الفيلم',
         'anions': 'المجموعة الأولى: ست أنيونات بكاشف واحد، كما يرسمها الفيلم',
         'twoGroups': 'المجموعتان التانية والتالتة وكاشف كل واحدة، كما يرسمهما الفيلم',
         'cations': 'الكاتيونات التلاتة بكاشف واحد والفرق في اللون، كما يرسمه الفيلم',
         'titration': 'أدوات المعايرة وخطواتها، كما يرسمها الفيلم',
         'steps': 'خطوات حل أي مسألة حسابات، كما يرسمها الفيلم',
         'gravimetric': 'خطوات التحليل الوزني من الإذابة للوزن، كما يرسمها الفيلم'}

# ---------- صفحات ----------
def header(chap):
    return ('<div class="hband"><div class="mark">ع</div><div class="hchap">%s</div></div>' % esc(chap))

def foot(n, chap):
    return '<div class="foot"><span>%s · %s</span><span class="pg">%d</span></div>' % (BRAND, esc(chap), n)

def cover(d):
    lis = ''.join('<li><span class="num">%s</span><span class="tt">%s</span><span class="d">%s</span></li>'
                  % (l.get('num', i + 1), esc(l['title']), esc(l.get('dur', ''))) for i, l in enumerate(d['lessons']))
    nv = len(d['lessons']); nq = len(d.get('quiz', []))
    badges = ('<span class="bdg">%d فيديو</span><span class="bdg">امتحان · %d أسئلة</span>' % (nv, nq)) if nq else ('<span class="bdg">%d فيديو</span>' % nv)
    return ('<div class="page cover">'
            '<div class="cband"></div>'
            '<div class="cbrand"><div class="mark big">ع</div><div><div class="bname">%s</div><div class="bsub">ملازم الفصل · تالتة ثانوي</div></div></div>'
            '<div class="ctitle"><div class="csub">%s</div><h1>%s</h1><div class="cbadges">%s</div></div>'
            '<div class="cless"><div class="cless-h">دروس الفصل</div><ul>%s</ul></div>'
            '<div class="cnote">كل اللي في الملزمة دي جاي من كلام أفلام الفصل نفسه، بنفس الترتيب وبنفس الأمثلة.</div>'
            '</div>' % (BRAND, esc(d['subject']), esc(d['chapter']), badges, lis))

def _h_rule(t):
    return 11 + 4 * (len(t) // 78)

def _h_ex(e):
    h = 16 + 8 * len(e.get('steps', [])) + 6 * (len(e['q']) // 62)
    if e.get('a'):
        h += 6
    return h

def lesson_page(i, l, chap, n):
    # كتل المحتوى مع تقدير ارتفاع كل كتلة بالمليمتر
    blocks = []
    if l.get('summary'):
        h = 6 + sum(11 if len(t) > 70 else 8 for t in l['summary'])
        blocks.append((h, '<div class="sum">%s</div>' % ''.join('<p>%s</p>' % esc(t) for t in l['summary'])))
    fkey = l.get('fig')
    if fkey and fkey in FIGS2:
        blocks.append((48, '<div class="fig">%s<div class="cap">%s</div></div>' % (FIGS2[fkey](), CAPS2[fkey])))
    elif i in FIGS and not fkey:
        blocks.append((48, '<div class="fig">%s<div class="cap">%s</div></div>' % (FIGS[i](), CAPS[i])))
    if l.get('terms'):
        rows = ''.join('<tr><td class="t">%s</td><td>%s</td></tr>' % (esc(a), esc(b)) for a, b in l['terms'])
        blocks.append((9 + 9 * len(l['terms']),
                       '<div class="sec"><div class="sec-h">مصطلحات الدرس</div><table>%s</table></div>' % rows))
    if l.get('rules'):
        blocks.append((9, '<div class="sec-h solo">قواعد وصيغ</div>'))
        for r in l['rules']:
            blocks.append((_h_rule(r), '<div class="card rule"><span class="chip">قاعدة</span><div>%s</div></div>' % esc(r)))
    if l.get('examples'):
        blocks.append((9, '<div class="sec-h solo">أمثلة محلولة</div>'))
        for e in l['examples']:
            steps = ''.join('<li>%s</li>' % esc(x) for x in e.get('steps', []))
            blocks.append((_h_ex(e),
                           '<div class="card ex"><span class="chip amber">مثال محلول</span><div class="q">%s</div>%s%s</div>'
                           % (esc(e['q']), ('<ol>%s</ol>' % steps) if steps else '',
                              ('<div class="ans">الإجابة: %s</div>' % esc(e['a'])) if e.get('a') else '')))
    CAP = 178  # ارتفاع المحتوى المتاح بالمليمتر
    total_h = sum(h for h, _ in blocks)
    n_pages = max(1, -(-int(total_h) // CAP))
    target = CAP
    pages, cur, used, first = [], [], 0, True
    for h, html in blocks:
        if used + h > target and cur:
            carry = []
            if 'sec-h solo' in cur[-1]:          # عنوان قسم ميتمش لوحده في آخر صفحة
                carry = [(9, cur.pop())]
            pages.append((cur, first))
            cur, used, first = [c[1] for c in carry], sum(c[0] for c in carry), False
        cur.append(html)
        used += h
    if cur:
        pages.append((cur, first))
    out = []
    total = len(pages)
    for k, (chunk, is_first) in enumerate(pages):
        n += 1
        if is_first:
            head = ('<div class="lh"><div class="ln">الدرس %d</div><h2>%s</h2><div class="ldur">%s</div></div>'
                    % (i + 1, esc(l['title']), esc(l.get('dur', ''))))
        else:
            head = ('<div class="lh cont"><div class="ln">تكملة الدرس %d</div><h2>%s</h2></div>'
                    % (i + 1, esc(l['title'])))
        out.append('<div class="page"><div class="wrap">%s%s%s</div>%s</div>'
                   % (header(chap), head, ''.join(chunk), foot(n, chap)))
    return ''.join(out), n

def quiz_page(d, n):
    out = []
    qs = d['quiz']
    chunks = [qs[i:i + 4] for i in range(0, len(qs), 4)]
    total = len(chunks)
    for k, chunk in enumerate(chunks):
        n += 1
        body = ''
        for j, q in enumerate(chunk):
            idx = k * 4 + j + 1
            opts = ''.join('<li>%s</li>' % esc(o) for o in q['o'])
            body += '<div class="quiz"><div class="qq">%d. %s</div><ol>%s</ol></div>' % (idx, esc(q['q']), opts)
        if k == total - 1:
            ans = ' · '.join('%d: %s' % (i + 1, esc(q['o'][q['c']])) for i, q in enumerate(qs))
            body += '<div class="answers"><b>الإجابات</b><div>%s</div></div>' % ans
        head = ('<div class="lh"><div class="ln">في آخر الباب</div><h2>امتحن نفسك</h2><div class="ldur">%d أسئلة اختيار من متعدد</div></div>' % len(qs)
                if k == 0 else '<div class="lh cont"><div class="ln">امتحن نفسك</div><h2>تكملة الأسئلة</h2></div>')
        out.append('<div class="page"><div class="wrap">%s%s<div class="qgrid">%s</div></div>%s</div>'
                   % (header(d['chapter']), head, body, foot(n, d['chapter'])))
    return ''.join(out), n

CSS = '''
@font-face{font-family:CairoX;src:url(data:font/woff2;base64,__FONT__) format("woff2");font-weight:400 900}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:'Noto Kufi Arabic',CairoX,sans-serif;color:%(ink)s;background:#fff}
.page{width:210mm;height:297mm;page-break-after:always;position:relative;overflow:hidden;background:#fff}
.wrap{padding:0 18mm 16mm}
.hband{height:20mm;background:%(purple)s;display:flex;align-items:center;gap:6mm;padding:0 18mm;color:%(amber)s}
.mark{width:11mm;height:11mm;border-radius:3mm;background:%(amber)s;color:%(purple)s;font-weight:900;font-size:6mm;display:flex;align-items:center;justify-content:center}
.hchap{font-size:3.4mm;font-weight:700;letter-spacing:.2px}
.lh.cont h2{font-size:5mm}
.lh{margin:8mm 0 5mm;border-bottom:.6mm solid %(amber)s;padding-bottom:3mm}
.ln{font-size:3mm;color:%(amberd)s;font-weight:700}
.lh h2{font-size:6.4mm;margin:1mm 0 0;line-height:1.5;font-weight:800}
.ldur{font-size:3mm;color:#7a7290;margin-top:1mm}
.sum{background:#fffdf6;border:.5mm solid #f2e4c0;border-radius:3mm;padding:4mm 5mm;margin-bottom:5mm}
.sum p{margin:0 0 2mm;font-size:3.5mm;line-height:2;text-align:justify}
.sum p:last-child{margin-bottom:0}
.fig{border:.5mm solid #eee6d6;border-radius:3mm;padding:4mm 4mm 2mm;margin-bottom:5mm;background:#fff}
.cap{font-size:2.8mm;color:#8b849c;text-align:center;margin-top:1mm}
.sec{margin-bottom:5mm}
.sec-h.solo{display:flex;margin-bottom:2mm}
.sec-h{font-size:3.6mm;font-weight:800;color:%(purple)s;margin-bottom:2.5mm;display:flex;align-items:center;gap:2mm}
.sec-h:before{content:"";width:2mm;height:2mm;background:%(amber)s;border-radius:.6mm;display:inline-block}
.card{border-radius:3mm;padding:3.5mm 4mm;margin-bottom:2.5mm;font-size:3.4mm;line-height:1.95}
.card.rule{background:#fffdf6;border:.5mm solid #f0dfae;border-inline-start:1.4mm solid %(amber)s}
.card.ex{background:#faf8ff;border:.5mm solid #e6ddf6;border-inline-start:1.4mm solid %(purple)s}
.chip{display:inline-block;font-size:2.6mm;font-weight:800;background:%(amber)s;color:%(purple)s;border-radius:1.5mm;padding:.6mm 2mm;margin-bottom:1.5mm}
.chip.amber{background:%(purple)s;color:#fff}
.card .q{font-weight:700;margin-bottom:1mm}
.card ol{margin:1mm 0;padding-inline-start:5mm}
.card ol li{font-size:3.3mm;line-height:1.9}
.card .ans{font-weight:800;color:%(purple)s;margin-top:1mm}
table{width:100%%;border-collapse:collapse;font-size:3.4mm}
td{padding:2mm 3mm;border-bottom:.3mm solid #efe9f7;vertical-align:top;line-height:1.9}
td.t{font-weight:800;color:%(purple)s;width:34%%}
.foot{position:absolute;inset-inline:18mm;bottom:8mm;display:flex;justify-content:space-between;font-size:2.6mm;color:#6f6785;border-top:.3mm solid #efe9f7;padding-top:2mm}
.pg{font-weight:800;color:%(purple)s}
.qgrid{display:grid;grid-template-columns:1fr;gap:2.5mm}
.quiz{border:.5mm solid #efe9f7;border-radius:3mm;padding:2.5mm 4mm}
.qq{font-size:3.4mm;line-height:1.9;font-weight:700}
.quiz ol{columns:2;column-gap:6mm;margin:1.5mm 0 0;padding-inline-start:5mm;list-style:arabic-indic}
.quiz ol li{font-size:3.2mm;line-height:1.8}
.answers{margin-top:4mm;background:#fffdf6;border:.5mm solid #f0dfae;border-radius:3mm;padding:3.5mm 4mm;font-size:3.1mm;line-height:1.9}
.cover{background:linear-gradient(170deg,#fffdf6 0%%,#ffffff 55%%,#fdf7e8 100%%)}
.cband{height:12mm;background:%(purple)s}
.cbrand{display:flex;align-items:center;gap:5mm;padding:10mm 18mm 0}
.mark.big{width:16mm;height:16mm;border-radius:4mm;font-size:8mm}
.bname{font-size:4.4mm;font-weight:800;color:%(purple)s}
.bsub{font-size:3mm;color:#8b849c;margin-top:1mm}
.ctitle{padding:16mm 18mm 0}
.csub{font-size:4mm;color:%(amberd)s;font-weight:700}
.ctitle h1{font-size:9mm;line-height:1.45;margin:2mm 0 5mm;font-weight:900;color:%(purple)s}
.cbadges{display:flex;gap:3mm}
.bdg{background:%(purple)s;color:#fff;font-size:3mm;font-weight:700;border-radius:2mm;padding:1.5mm 3mm}
.cless{padding:12mm 18mm 0}
.cless-h{font-size:3.4mm;font-weight:800;color:%(amberd)s;margin-bottom:3mm}
.cless ul{list-style:none;margin:0;padding:0}
.cless li{display:flex;align-items:center;gap:4mm;padding:3mm 0;border-bottom:.3mm solid #efe6d0;font-size:3.6mm}
.num{width:7mm;height:7mm;border-radius:2mm;background:%(amber)s;color:%(purple)s;font-weight:900;font-size:3mm;display:flex;align-items:center;justify-content:center;flex:none}
.tt{flex:1;line-height:1.6}
.d{color:%(purple)s;font-weight:800;font-size:3.2mm}
.cnote{position:absolute;inset-inline:18mm;bottom:16mm;font-size:2.9mm;color:#8b849c;line-height:1.9;border-top:.3mm solid #efe6d0;padding-top:3mm}
''' % dict(ink=INK, purple=PURPLE, amber=AMBER, amberd=AMBER_D)

def build(src, out):
    d = json.loads(pathlib.Path(src).read_text(encoding='utf-8'))
    font = base64.b64encode(CAIRO.read_bytes()).decode()
    pages = [cover(d)]
    n = 1
    for i, l in enumerate(d['lessons']):
        html, n = lesson_page(i, l, d['chapter'], n)
        pages.append(html)
    if d.get('quiz'):
        html, n = quiz_page(d, n)
        pages.append(html)
    html = ('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>'
            + CSS.replace('__FONT__', font) + '</style></head><body>' + ''.join(pages) + '</body></html>')
    tmp = pathlib.Path('/tmp/booklet/page.html')
    tmp.parent.mkdir(exist_ok=True)
    tmp.write_text(html, encoding='utf-8')
    subprocess.run(['google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
                    '--print-to-pdf=%s' % out, '--no-pdf-header-footer', '--virtual-time-budget=4000',
                    'file://%s' % tmp], check=True, capture_output=True)
    print(out)

if __name__ == '__main__':
    build(sys.argv[1], sys.argv[2])
