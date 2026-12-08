#!/usr/bin/env python3
"""صفحة نموذج لتصميم الملزمة: الغلاف + صفحة درس واحدة.

python3 tools/booklet/style_test.py tools/booklet/chem1.json out.pdf
"""
import base64, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
AR = ROOT / 'study/assets/fonts/cairo-arabic.woff2'
LAT = ROOT / 'study/assets/fonts/cairo-latin.woff2'

PURPLE = '#4A2E8F'
AMBER = '#F3C969'
INK = '#0B1220'
PANEL = '#F6F5FA'
EX = '#EDE8F7'
TINT = '#EDE8F7'
MUTED = '#5F5A73'
HAIR = '#E7E4F0'

CSS = """
@font-face{font-family:Cairo;src:url(data:font/woff2;base64,{{AR}}) format("woff2");font-weight:400 900}
@font-face{font-family:CairoL;src:url(data:font/woff2;base64,{{LAT}}) format("woff2");font-weight:400 900}
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff}
body{font-family:Cairo,"Noto Naskh Arabic",sans-serif;color:{{INK}};direction:rtl;font-size:10.6pt;line-height:1.6}
.sheet{position:relative;width:210mm;height:297mm;overflow:hidden;background:#fff;page-break-after:always}
.sheet:last-child{page-break-after:auto}
.hdr{position:absolute;top:0;left:0;right:0;height:9mm;background:{{PURPLE}};color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 18mm;font-size:8.6pt;font-weight:700}
.mk{display:flex;align-items:center;gap:2mm}
.badge{width:6mm;height:6mm;border-radius:1.8mm;background:{{AMBER}};color:{{INK}};font-style:normal;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:8pt}
.body{position:absolute;top:9mm;left:18mm;right:18mm;bottom:15mm}
.ftr{position:absolute;bottom:7mm;left:18mm;right:18mm;display:flex;justify-content:space-between;align-items:center;font-size:8.2pt;color:{{MUTED}};border-top:.4pt solid {{HAIR}};padding-top:2.2mm}
.lat{font-family:"DejaVu Sans",sans-serif;font-weight:700;font-size:.95em;letter-spacing:.2px}
/* ---------- الغلاف ---------- */
.cv-hero{position:relative;margin-top:14mm;padding:11mm 12mm 12mm;border-radius:6mm;background:{{TINT}};overflow:hidden}
.big{position:absolute;left:12mm;top:16mm;font-size:90pt;font-weight:900;color:#C9BCE8;line-height:1;z-index:0}
.cv-text{position:relative;z-index:1}
.subject{font-size:12pt;font-weight:700;color:{{PURPLE}};margin-bottom:2mm}
h1{font-size:28pt;line-height:1.32;margin:0 0 5mm;font-weight:900;color:{{INK}}}
.rule{width:30mm;height:2.4mm;border-radius:1.2mm;background:{{AMBER}}}
.sub2{font-size:10.5pt;font-weight:700;color:{{PURPLE}};margin-top:5mm}
.cv-map{margin-top:14mm}
.cv-map h2{font-size:12pt;color:{{PURPLE}};margin:0 0 4mm;font-weight:900}
.cv-map h2:before{content:"";display:inline-block;width:3mm;height:1mm;background:{{AMBER}};border-radius:.6mm;margin-inline-end:2mm;vertical-align:middle}
ol.map{list-style:none;margin:0;padding:0}
ol.map li{display:flex;align-items:center;gap:4mm;padding:3.6mm 0;border-bottom:.4pt solid {{HAIR}}}
ol.map .n{width:8.5mm;height:8.5mm;border-radius:50%;background:{{AMBER}};color:{{INK}};font-weight:900;font-size:10.5pt;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
ol.map .t{flex:1;font-size:10.6pt;font-weight:700;color:{{INK}}}
ol.map .d{font-size:9pt;color:{{MUTED}}}
/* ---------- صفحة الدرس ---------- */
.lhead{display:flex;align-items:center;gap:4mm;margin:4mm 0 3mm}
.lnum{width:12mm;height:12mm;border-radius:50%;background:{{AMBER}};color:{{INK}};font-weight:900;font-size:15pt;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.lhead h2{font-size:18pt;font-weight:900;margin:0;flex:1;color:{{INK}}}
.dur{color:{{MUTED}};font-size:9.5pt}
.sum{background:{{PANEL}};border-inline-start:1.1mm solid {{PURPLE}};border-radius:2mm;padding:3.6mm 4.5mm;color:{{INK}}}
.sum p{margin:0 0 .8mm;font-size:10.2pt;line-height:1.55;color:{{INK}}}
.sum p:last-child{margin:0}
.sec{font-size:11pt;color:{{PURPLE}};margin:3.4mm 0 1.4mm;font-weight:900}
.sec:before{content:"";display:inline-block;width:3mm;height:1mm;background:{{AMBER}};border-radius:.6mm;margin-inline-end:2mm;vertical-align:middle}
table.terms{width:100%;border-collapse:collapse}
table.terms td{padding:1.5mm 3mm;border-bottom:.4pt solid {{HAIR}};vertical-align:top;font-size:10pt;line-height:1.5;color:{{INK}}}
table.terms td.t{color:{{PURPLE}};font-weight:900;width:34%}
.fig{margin:3mm 0 0;text-align:center}
.fig img{border:.4pt solid {{HAIR}};border-radius:2mm}
.fig.a img{width:66%}
.fig.b img{width:50%}
.fig figcaption{font-size:8.6pt;color:{{MUTED}};margin-top:1.4mm;line-height:1.45}
ul.rules{list-style:none;margin:0;padding:0}
ul.rules li{position:relative;padding:1mm 0;padding-inline-start:6mm;font-size:10pt;color:{{INK}}}
ul.rules li:before{content:"\\25C6";color:{{AMBER}};position:absolute;inset-inline-start:0;font-size:9pt}
.ex{position:relative;background:{{EX}};border-radius:2mm;padding:5.5mm 4.5mm 5mm;margin-top:4mm;color:{{INK}}}
.chip{position:absolute;top:0;inset-inline-start:5mm;transform:translateY(-45%);background:{{AMBER}};color:{{INK}};font-size:9pt;font-weight:900;border-radius:1.2mm;padding:.8mm 3mm}
.ex .q{margin:0 0 1.5mm;font-weight:900;font-size:10.6pt;color:{{INK}}}
.ex ol{margin:0;padding-inline-start:6mm;font-size:10pt;color:{{INK}}}
.ex ol li{margin-bottom:1mm}
.ex .ans{margin:2mm 0 0;font-weight:900;font-size:10.4pt;color:{{INK}};border-bottom:1mm solid {{AMBER}};display:inline-block;padding-bottom:.5mm}
"""

TOK = {'AR': None, 'LAT': None, 'PURPLE': PURPLE, 'AMBER': AMBER, 'INK': INK,
       'PANEL': PANEL, 'EX': EX, 'TINT': TINT, 'MUTED': MUTED, 'HAIR': HAIR}


def b64(p):
    return base64.b64encode(pathlib.Path(p).read_bytes()).decode()


def head(chapter):
    return ('<div class="hdr"><span>%s</span>'
            '<span class="mk"><i class="badge">ع</i>منصة على أحمد صلاح</span></div>' % chapter)


def foot(n, chapter):
    return '<div class="ftr"><span>منصة على أحمد صلاح</span><span class="lat">%d</span></div>' % n


def build(data, out, figs):
    L = data['lessons'][0]
    subj, chap = data['subject'], data['chapter']

    terms = ''.join('<tr><td class="t">%s</td><td>%s</td></tr>' % (a, b) for a, b in L['terms'])
    rules = ''.join('<li>%s</li>' % r for r in L['rules'])
    summ = ''.join('<p>%s</p>' % s for s in L['summary'])
    ex = L['examples'][0]
    steps = ''.join('<li>%s</li>' % s for s in ex['steps'])
    lessons = ''.join(
        '<li><span class="n">%d</span><span class="t">%s</span><span class="d lat">%s</span></li>'
        % (i + 1, l['title'], l.get('dur', '')) for i, l in enumerate(data['lessons']))

    cover = '''<div class="sheet cover">
%s
<div class="body">
  <div class="cv-hero">
    <div class="big">1</div>
    <div class="cv-text">
      <div class="subject">%s</div>
      <h1>الفصل الأول:<br>العناصر الانتقالية</h1>
      <div class="rule"></div>
      <div class="sub2">ملزمة الفصل · مبنية على أفلام الفصل نفسه</div>
    </div>
  </div>
  <div class="cv-map"><h2>دروس الفصل</h2><ol class="map">%s</ol></div>
</div>
%s
</div>''' % (head(chap), subj, lessons, foot(1, chap))

    lesson = '''<div class="sheet">
%s
<div class="body">
  <div class="lhead"><span class="lnum">1</span><h2>%s</h2><span class="dur lat">%s</span></div>
  <div class="sum">%s</div>
  <h3 class="sec">مصطلحات الدرس</h3>
  <table class="terms">%s</table>
  <figure class="fig a"><img src="data:image/png;base64,%s" alt=""><figcaption>%s</figcaption></figure>
  <h3 class="sec">قواعد وصيغ</h3>
  <ul class="rules">%s</ul>
  <figure class="fig b"><img src="data:image/png;base64,%s" alt=""><figcaption>%s</figcaption></figure>
  <div class="ex"><span class="chip">مثال</span><p class="q">%s</p><ol>%s</ol><p class="ans">%s</p></div>
</div>
%s
</div>''' % (head(chap), L['title'], L.get('dur', ''), summ, terms,
              figs[0][0], figs[0][1], rules, figs[1][0], figs[1][1],
              ex['q'], steps, ex['a'], foot(2, chap))

    css = CSS
    TOK['AR'], TOK['LAT'] = b64(AR), b64(LAT)
    for k, v in TOK.items():
        css = css.replace('{{%s}}' % k, v)

    html = ('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
            '<style>%s</style></head><body>%s%s</body></html>' % (css, cover, lesson))
    tmp = pathlib.Path('/tmp/booklet-style-test.html')
    tmp.write_text(html, encoding='utf-8')
    subprocess.run(['google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
                    '--print-to-pdf=%s' % out, '--no-pdf-header-footer', 'file://%s' % tmp],
                   check=True, capture_output=True)
    return out


if __name__ == '__main__':
    data = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
    figs = [
        (b64('/tmp/fig1.png'), 'الشكل زي ما جه في الفيلم: المنطقة اللي فيها أكتر من ستين عنصر في وسط الجدول الدوري الطويل.'),
        (b64('/tmp/fig2.png'), 'الشكل التاني من الفيلم: المستويات الفرعية وأسماؤها زي ما الفيلم رسمها.'),
    ]
    print(build(data, sys.argv[2], figs))
