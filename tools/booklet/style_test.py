#!/usr/bin/env python3
"""صفحة نموذج لتصميم الملزمة: الغلاف + صفحة درس واحدة.

python3 tools/booklet/style_test.py tools/booklet/chem1.json out.pdf
"""
import base64, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
AR = ROOT / 'study/assets/fonts/cairo-arabic.woff2'
LAT = ROOT / 'study/assets/fonts/cairo-latin.woff2'

PURPLE, AMBER, INK, PANEL, EX = '#4A2E8F', '#F3C969', '#0B1220', '#F6F5FA', '#EDE8F7'


def b64(p):
    return base64.b64encode(pathlib.Path(p).read_bytes()).decode()


def head(chapter):
    return ('<div class="hdr"><span class="mk"><i class="badge">ع</i>منصة على أحمد صلاح</span>'
            '<span>%s</span></div>' % chapter)


def foot(n, chapter):
    return '<div class="ftr"><span>%s</span><span class="lat">%d</span></div>' % (chapter, n)


def build(data, out, fig1, fig2):
    L = data['lessons'][0]
    subj, chap = data['subject'], data['chapter']

    terms = ''.join('<tr><td class="t">%s</td><td>%s</td></tr>' % (a, b) for a, b in L['terms'])
    rules = ''.join('<li>%s</li>' % r for r in L['rules'])
    summ = ''.join('<p>%s</p>' % s for s in L['summary'])
    ex = L['examples'][0]
    steps = ''.join('<li>%s</li>' % s for s in ex['steps'])

    cover = '''<div class="sheet cover">
%s
<div class="body">
  <div class="cv-top"><span class="mark">ع</span><span class="cv-brand">منصة على أحمد صلاح</span></div>
  <div class="cv-hero">
    <div class="big">1</div>
    <div class="cv-text">
      <div class="subject">%s</div>
      <h1>الفصل الأول:<br>العناصر الانتقالية</h1>
      <div class="rule"></div>
      <div class="sub2">ملزمة الفصل · مبنية على أفلام الفصل نفسه</div>
    </div>
  </div>
  <div class="cv-list"><b>دروس الفصل</b><span>سبع دروس · من العناصر الانتقالية لأسئلة الباب الأول محلولة</span></div>
  <div class="cv-band"><span>ملزمة الفصل الأول · كيمياء</span><span>منصة على أحمد صلاح</span></div>
</div>
%s
</div>''' % (head(chap), subj, foot(1, chap))

    lesson = '''<div class="sheet">
%s
<div class="body">
  <div class="lhead"><span class="lnum">1</span><h2>%s</h2><span class="dur lat">%s</span></div>
  <div class="sum">%s</div>
  <h3 class="sec">مصطلحات الدرس</h3>
  <table class="terms">%s</table>
  <figure class="fig"><img src="data:image/png;base64,%s" alt=""><figcaption>الشكل زي ما جه في الفيلم: المنطقة اللي فيها أكتر من ستين عنصر في وسط الجدول الدوري الطويل.</figcaption></figure>
  <h3 class="sec">قواعد وصيغ</h3>
  <ul class="rules">%s</ul>
  <div class="ex"><span class="chip">مثال</span><p class="q">%s</p><ol>%s</ol><p class="ans">%s</p></div>
</div>
%s
</div>''' % (head(chap), L['title'], L.get('dur', ''), summ, terms, fig1, rules,
              ex['q'], steps, ex['a'], foot(2, chap))

    css = '''@font-face{font-family:Cairo;src:url(data:font/woff2;base64,%s) format("woff2");font-weight:400 900}
@font-face{font-family:CairoL;src:url(data:font/woff2;base64,%s) format("woff2");font-weight:400 900}
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:Cairo,"Noto Naskh Arabic",sans-serif;color:%s;direction:rtl;font-size:11.5pt;line-height:1.6}
.sheet{position:relative;width:210mm;height:297mm;overflow:hidden;background:#fff;page-break-after:always}
.sheet:last-child{page-break-after:auto}
.hdr{position:absolute;top:0;left:0;right:0;height:9mm;background:%s;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 18mm;font-size:8.6pt;font-weight:700}
.mk{display:flex;align-items:center;gap:2mm}
.badge{width:6mm;height:6mm;border-radius:1.8mm;background:%s;color:%s;font-style:normal;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:8pt}
.body{position:absolute;top:9mm;left:18mm;right:18mm;bottom:15mm}
.ftr{position:absolute;bottom:7mm;left:18mm;right:18mm;display:flex;justify-content:space-between;align-items:center;font-size:8.2pt;color:#6b6480;border-top:.4pt solid #E7E4F0;padding-top:2.2mm}
.lat{font-family:"DejaVu Sans",sans-serif;font-weight:700;font-size:.95em;letter-spacing:.2px}
/* الغلاف */
.cv-top{display:flex;align-items:center;gap:3mm;padding-top:14mm}
.mark{width:11mm;height:11mm;border-radius:3mm;background:%s;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:15pt}
.cv-brand{font-size:11pt;font-weight:700;color:%s}
.cv-hero{position:relative;margin-top:22mm}
.big{position:absolute;top:-20mm;right:-4mm;font-size:90pt;font-weight:900;color:%s;line-height:1;z-index:0}
.cv-text{position:relative;z-index:1}
.subject{font-size:12pt;font-weight:700;color:%s;margin-bottom:2mm}
h1{font-size:29pt;line-height:1.32;margin:0 0 6mm;font-weight:900;color:%s}
.rule{width:30mm;height:2.4mm;border-radius:1.2mm;background:%s}
.sub2{font-size:11pt;font-weight:700;color:%s;margin-top:6mm}
.cv-list{margin-top:14mm;background:%s;border-radius:3mm;padding:5mm 6mm;border-inline-end:1.2mm solid %s}
.cv-list b{display:block;color:%s;font-size:12pt;margin-bottom:1.5mm}
.cv-band{position:absolute;bottom:0;left:-18mm;right:-18mm;height:16mm;background:%s;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 18mm;font-size:10pt;font-weight:700}
.cv-band span:last-child{color:%s}
.cv-list span{font-size:10.5pt;color:#4b4763}
/* صفحة الدرس */
.lhead{display:flex;align-items:center;gap:4mm;margin:6mm 0 4mm}
.lnum{width:12mm;height:12mm;border-radius:50%%;background:%s;color:%s;font-weight:900;font-size:15pt;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.lhead h2{font-size:19pt;font-weight:900;margin:0;flex:1}
.dur{color:#6b6480;font-size:9.5pt}
.sum{background:%s;border-inline-end:1.1mm solid %s;border-radius:2mm;padding:3.6mm 4.5mm}
.sum p{margin:0 0 .8mm;font-size:10.4pt;line-height:1.55}
.sum p:last-child{margin:0}
.sec{font-size:11pt;color:%s;margin:4.2mm 0 1.8mm;font-weight:700}
.sec:before{content:"";display:inline-block;width:3mm;height:1mm;background:%s;border-radius:.6mm;margin-inline-end:2mm;vertical-align:middle}
table.terms{width:100%%;border-collapse:collapse}
table.terms td{padding:1.5mm 3mm;border-bottom:.4pt solid #E7E4F0;vertical-align:top;font-size:10.2pt;line-height:1.5}
table.terms td.t{color:%s;font-weight:700;width:34%%}
.fig{margin:3.5mm 0 0;text-align:center}
.fig img{width:82%%;border:.4pt solid #E7E4F0;border-radius:2mm}
.fig figcaption{font-size:8.8pt;color:#6b6480;margin-top:1.5mm;line-height:1.45}
ul.rules{list-style:none;margin:0;padding:0}
ul.rules li{position:relative;padding:1mm 0 1mm 0;padding-inline-start:6mm;font-size:10.2pt}
ul.rules li:before{content:"◆";color:%s;position:absolute;inset-inline-start:0;font-size:9pt}
.ex{position:relative;background:%s;border-radius:2mm;padding:5.5mm 4.5mm 4mm;margin-top:4mm}
.chip{position:absolute;top:0;inset-inline-start:5mm;transform:translateY(-45%%);background:%s;color:%s;font-size:9pt;font-weight:700;border-radius:1.2mm;padding:.8mm 3mm}
.ex .q{margin:0 0 1.5mm;font-weight:700;font-size:10.6pt}
.ex ol{margin:0;padding-inline-start:6mm;font-size:10.2pt}
.ex ol li{margin-bottom:1mm}
.ex .ans{margin:2mm 0 0;font-weight:900;font-size:10.6pt;border-bottom:1mm solid %s;display:inline-block;padding-bottom:.5mm}
''' % (b64(AR), b64(LAT), INK, PURPLE, AMBER, INK, PURPLE, PURPLE, EX, PURPLE, INK, AMBER, PURPLE,
       PANEL, PURPLE, PURPLE, AMBER, INK, PANEL, PURPLE, PURPLE, AMBER, PURPLE, AMBER, EX, AMBER, INK, AMBER, PURPLE, AMBER)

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
    print(build(data, sys.argv[2], b64('/tmp/fig1.png'), b64('/tmp/fig2.png')))
