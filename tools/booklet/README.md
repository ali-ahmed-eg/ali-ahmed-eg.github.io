# ملازم الفصل (booklets)

`build.py` turns one JSON content file into the chapter booklet PDF (A4, platform fonts and colours).

Structure it produces, per the standing brief:
1. cover: subject, chapter, the chapter's lessons in order with durations
2. one page (or more) per lesson, in chapter order: a 4-6 line summary of what that lesson's film teaches, the lesson's terms with meanings, its rules/formulas, its worked examples with steps
3. last page: exam-style questions with the answers at the foot of the page

Content must come from the film scripts (`/downloads/*-scripts*.tgz`, one folder per lesson with numbered line files plus LINES.txt), so the booklet and the film cannot disagree. Nothing is published to the site until the parent has approved the PDF.

Run: `python3 tools/booklet/build.py chem1.json /downloads/booklet-chem1.pdf`
