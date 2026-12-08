#!/usr/bin/env python3
"""يبني ملزمة فصل PDF من ملف محتوى JSON.

الاستخدام:
    python3 tools/booklet/build.py content.json out.pdf

شكل ملف المحتوى:
{
  "subject": "الكيمياء",
  "chapter": "الفصل الأول: العناصر الانتقالية",
  "lessons": [
    {
      "title": "العناصر الانتقالية",
      "dur": "12:55",
      "summary": ["سطر", "سطر", ...],            # 4-6 سطور من كلام الفيلم نفسه
      "terms": [["مصطلح", "معناه"], ...],
      "rules": ["قاعدة أو صيغة", ...],
      "examples": [{"q": "السؤال", "steps": ["خطوة", ...], "a": "الإجابة"}]
    }
  ],
  "quiz": [{"q": "سؤال", "o": ["أ","ب","ج","د"], "c": 0}, ...]
}
"""
import base64, json, subprocess, sys, pathlib

FONT = pathlib.Path(__file__).resolve().parents[2] / 'study/assets/fonts/cairo-arabic.woff2'

def page(inner, cls=''):
    return '<div class="page %s">%s</div>' % (cls, inner)

def build(data, out):
    font = base64.b64encode(FONT.read_bytes()).decode()
    subj, chap = data['subject'], data['chapter']
    foot = '<div class="foot">منصة على احمد صلاح · %s · %s</div>' % (subj, chap)

    lessons_li = ''.join(
        '<li><b>%d.</b> %s <span class="d">%s</span></li>' % (i + 1, l['title'], l.get('dur', ''))
        for i, l in enumerate(data['lessons']))
    pages = [page(
        '<div class="brand"><span class="mark">ع</span> منصة على احمد صلاح</div>'
        '<h1>%s<br>%s</h1><div class="sub">ملزمة الفصل · مبنية على أفلام الفصل</div>'
        '<h2 style="color:#ffd23f;font-size:15px">دروس الفصل</h2><ul>%s</ul>'
        '<div class="note">كل اللي في الملزمة دي جاي من كلام أفلام الفصل نفسه، والملزمة من إعداد المنصة.</div>'
        % (subj, chap, lessons_li), 'cover')]

    for i, l in enumerate(data['lessons']):
        terms = ''.join('<tr><td class="t">%s</td><td>%s</td></tr>' % (a, b) for a, b in l.get('terms', []))
        rules = ''.join('<li>%s</li>' % r for r in l.get('rules', []))
        exs = ''.join(
            '<div class="ex"><b>مثال:</b> %s<br>%s%s</div>' % (
                e['q'],
                ''.join('%s<br>' % s for s in e.get('steps', [])),
                '<b>الإجابة: %s</b>' % e['a'] if e.get('a') else '')
            for e in l.get('examples', []))
        body = '<h2>%d. %s</h2>' % (i + 1, l['title'])
        if l.get('summary'):
            body += '<p class="sum">%s</p>' % '<br>'.join(l['summary'])
        if terms:
            body += '<h3>مصطلحات الدرس</h3><table>%s</table>' % terms
        if rules:
            body += '<h3>قواعد وصيغ</h3><ul class="rules">%s</ul>' % rules
        if exs:
            body += '<h3>أمثلة محلولة</h3>%s' % exs
        pages.append(page(body + foot))

    if data.get('quiz'):
        qs = ''.join(
            '<div class="q"><b>%d. %s</b><ol>%s</ol></div>' % (
                i + 1, q['q'], ''.join('<li>%s</li>' % o for o in q['o']))
            for i, q in enumerate(data['quiz']))
        ans = ' · '.join('%d: %s' % (i + 1, q['o'][q['c']]) for i, q in enumerate(data['quiz']))
        pages.append(page('<h2>امتحن نفسك</h2>%s<div class="answers"><b>الإجابات</b><br>%s</div>%s'
                          % (qs, ans, foot)))

    html = '''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:Cairo;src:url(data:font/woff2;base64,%s) format("woff2");font-weight:400 900}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{font-family:Cairo,sans-serif;margin:0;color:#1a1030}
.page{width:210mm;min-height:296mm;padding:16mm 15mm;page-break-after:always;display:flex;flex-direction:column}
.cover{background:linear-gradient(160deg,#2b0f5e,#5b21b6 60%%,#7c3aed);color:#fff}
.brand{display:flex;align-items:center;gap:10px;font-size:13px;opacity:.9}
.mark{width:34px;height:34px;border-radius:10px;background:#ffd23f;color:#2b0f5e;font-weight:900;display:flex;align-items:center;justify-content:center}
h1{font-size:30px;margin:22mm 0 6px;line-height:1.35}
.sub{font-size:16px;color:#ffd23f;font-weight:800;margin-bottom:22px}
h2{font-size:20px;margin:0 0 10px;color:#5b21b6}
h3{font-size:15px;margin:16px 0 6px;color:#2b0f5e}
ul{list-style:none;padding:0;margin:0}
.cover ul li{display:flex;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.16);font-size:14px}
.d{margin-inline-start:auto;color:#ffd23f;font-weight:800;font-size:13px}
.note{font-size:12px;opacity:.85;margin-top:16px;line-height:1.7}
.sum{font-size:14px;line-height:2;background:#faf8ff;border-radius:14px;padding:12px 14px;margin:0 0 6px}
table{width:100%%;border-collapse:collapse;font-size:13.5px}
td{padding:8px 10px;border-bottom:1px solid #eee9f7;vertical-align:top;line-height:1.7}
td.t{font-weight:900;color:#5b21b6;width:32%%}
.rules li{font-size:13.5px;line-height:1.9;padding:6px 0;padding-inline-start:20px;position:relative}
.rules li:before{content:"◆";color:#ffd23f;position:absolute;inset-inline-start:0}
.ex{background:#faf8ff;border-radius:14px;padding:12px 14px;margin-bottom:10px;font-size:13.5px;line-height:1.9}
.ex b{color:#5b21b6}
.q{font-size:12.5px;line-height:1.6;padding:5px 0;border-bottom:1px solid #eee9f7}
.q ol{margin:2px 0 0;padding-inline-start:18px;list-style:arabic-indic;columns:2;column-gap:14px}
.answers{margin-top:auto;background:#f1edf8;border-radius:14px;padding:12px 14px;font-size:12.5px;line-height:1.9}
.foot{margin-top:auto;font-size:11px;color:#8a83a0;border-top:1px solid #eee9f7;padding-top:8px}
</style></head><body>%s</body></html>''' % (font, ''.join(pages))
    tmp = pathlib.Path('/tmp/booklet-build.html')
    tmp.write_text(html, encoding='utf-8')
    subprocess.run(['google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
                    '--print-to-pdf=%s' % out, '--no-pdf-header-footer', 'file://%s' % tmp],
                   check=True, capture_output=True)
    return out

if __name__ == '__main__':
    data = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
    print(build(data, sys.argv[2]))
