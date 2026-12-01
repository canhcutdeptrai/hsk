"""Sinh prototypes/hsk1/: hsk1-data.js + bai-01..15.html từ JSON đã chép của giáo trình New HSK 1.

Chạy từ thư mục prototypes/hsk1:   python3 -I _nguon/gen_hsk1.py _nguon .
Nguồn: lesson-01..15.json + appendix.json (chép từ bản scan "hsk1 3.0- tiếng việt bản in.pdf", 2026-11-18).
Sửa nội dung bài → sửa JSON; sửa lộ trình tuần → sửa WEEKS / WEEK_SESSIONS dưới đây; rồi chạy lại lệnh trên.
Giao diện của trang nằm ở hsk1-bai-hoc.js (không sinh), khuôn HTML ở PAGE dưới đây.
"""
import json, sys, os, html

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

# ── Lộ trình 6 tuần (cấp tốc) — 5 tuần × 3 bài theo nhịp 学习小结 của sách + 1 tuần tổng ôn ──
WEEKS = [
    {"week": 1, "lessons": [1, 2, 3], "theme": "Chào hỏi & làm quen",
     "goal": "Chào hỏi, cảm ơn, tạm biệt; giới thiệu tên và quốc tịch; câu chữ 是, câu hỏi 吗.",
     "review": "Tự đánh giá Bài 1–3 (学习小结, giáo trình tr. 16–17)"},
    {"week": 2, "lessons": [4, 5, 6], "theme": "Gia đình, ngày tháng & liên lạc",
     "goal": "Nói về gia đình và số đếm; ngày, tháng, thứ; xin số điện thoại, rủ đi đâu đó.",
     "review": "Tự đánh giá Bài 4–6 (学习小结, giáo trình tr. 43–44)"},
    {"week": 3, "lessons": [7, 8, 9], "theme": "Giờ giấc, nơi làm việc & lịch học",
     "goal": "Hỏi – nói giờ; nơi làm việc và vị trí (方位词, 在); sắp xếp lịch học theo thời gian, địa điểm.",
     "review": "Tự đánh giá Bài 7–9 (学习小结, giáo trình tr. 68–69)"},
    {"week": 4, "lessons": [10, 11, 12], "theme": "Mua sắm, việc học & thời tiết",
     "goal": "Hỏi giá và trả tiền; nói việc đang làm (在/正在); mô tả thời tiết, thay đổi với 了.",
     "review": "Tự đánh giá Bài 10–12 (学习小结, giáo trình tr. 93–94)"},
    {"week": 5, "lessons": [13, 14, 15], "theme": "Nhà hàng, giải trí & du lịch",
     "goal": "Gọi món, nhờ vả lịch sự (可以, 一下); kể việc đã làm (了); hẹn gặp khi đi du lịch.",
     "review": "Tự đánh giá Bài 13–15 (学习小结, giáo trình tr. 120–121)"},
    {"week": 6, "lessons": [], "theme": "Tổng ôn & luyện đề HSK 1",
     "goal": "Ôn toàn bộ bảng từ vựng của sách, làm lại phần Luyện tập các bài chưa đạt, thi thử HSK 1.",
     "review": "Thi thử HSK 1 (nghe + đọc)"},
]
# Một tuần cấp tốc: 6 buổi × ~60 phút
WEEK_SESSIONS = [
    "Buổi 1 — Bài thứ nhất của tuần",
    "Buổi 2 — Bài thứ hai của tuần",
    "Buổi 3 — Bài thứ ba của tuần",
    "Buổi 4 — Ôn tập: tự đánh giá theo trang 学习小结 của sách",
    "Buổi 5 — Luyện nghe – nói: đọc theo và nhập vai 9 bài khoá trong tuần",
    "Buổi 6 — Kiểm tra tuần: làm lại phần Luyện tập của 3 bài, mục tiêu từ 8/10",
]

KEEP_TEXT = ("id", "scene_zh", "scene_vi", "dialogue", "vocab", "proper_nouns", "tips")
KEEP_GRAM = ("title_zh", "title_vi", "explanation_zh", "explanation_vi", "pattern", "examples", "reference_tables", "practice")

lessons = []
for n in range(1, 16):
    d = json.load(open(os.path.join(SRC, f"lesson-{n:02d}.json"), encoding="utf-8"))
    lessons.append({
        "lesson": n,
        "title_zh": d["title_zh"], "title_pinyin": d.get("title_pinyin", ""), "title_vi": d["title_vi"],
        "book_pages": d.get("book_pages", ""),
        "objectives": d.get("objectives_vi", []),
        "texts": [{k: t.get(k, [] if k in ("dialogue", "vocab", "proper_nouns", "tips") else "") for k in KEEP_TEXT} for t in d["texts"]],
        "grammar": [{k: g[k] for k in KEEP_GRAM if k in g} for g in d.get("grammar", [])],
        "pronunciation": d.get("pronunciation", []),
        "culture": d.get("culture", []),
    })

app = json.load(open(os.path.join(SRC, "appendix.json"), encoding="utf-8"))
beyond = sorted({w["hanzi"] for w in app["words"] if w.get("beyond_syllabus")})
pos_table = app.get("pos_table", [])

data = {
    "source": "Giáo trình New HSK 1 (新HSK教程 1), bản tiếng Việt — chép từ bản scan, 2026-11-18",
    "weeks": WEEKS, "weekSessions": WEEK_SESSIONS,
    "lessons": lessons,
    "beyondSyllabus": beyond,
    "bookWordCount": len(app["words"]),
    "posTable": pos_table,
}
with open(os.path.join(OUT, "hsk1-data.js"), "w", encoding="utf-8") as f:
    f.write("/* HSK 1 — dữ liệu giáo trình New HSK 1 (bản tiếng Việt) + lộ trình 6 tuần.\n"
            "   SINH TỰ ĐỘNG từ bản chép JSON — sửa nội dung bài thì sửa JSON nguồn rồi sinh lại, không sửa tay file này. */\n")
    f.write("window.HSK1_DATA = ")
    json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")

def week_of(n):
    return next(w for w in WEEKS if n in w["lessons"])

PAGE = """<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bài {n} · {title_zh} — HSK 1</title>

  <link rel="stylesheet" href="../../design-system/core/styles/tokens.css">
  <link rel="stylesheet" href="../../design-system/core/styles/layout.css">
  <link rel="stylesheet" href="../../design-system/core/styles/components.css">
  <link rel="stylesheet" href="../../design-system/core/styles/utilities.css">
  <link rel="stylesheet" href="../../design-system/core/styles/page-patterns.css">
  <link rel="stylesheet" href="../../design-system/core/styles/sd-tokens.css">
</head>
<body>

<!-- HSK 1 · Bài {n} — trang SINH TỰ ĐỘNG (gen_hsk1.py): nội dung dựng từ hsk1-data.js bởi hsk1-bai-hoc.js.
     Tuần {week}/6 · {theme}. Sửa giao diện ở hsk1-bai-hoc.js (dùng chung 15 bài), không sửa riêng trang này. -->
<div class="app-shell">

  <aside class="sidebar" id="sidebar"></aside>

  <div class="main-area">

    <!-- Header Chi tiết (HDR-READ): tiêu đề · badge trạng thái học | Thoát → nút chính. Badge do hsk1-bai-hoc.js
         đặt lại theo tiến độ đã lưu trước khi pattern-loader dựng header. Không có Lịch sử (bài học không có lịch sử thay đổi). -->
    <div data-pattern="page-header" data-variant="read"
         data-title="Bài {n} · {title_zh_attr}"
         data-badge="Chưa học" data-badge-status="pending"
         data-show-history="false"
         data-back-href="../index.html"
{primary}         data-page-tabs="Lộ trình,Bài khoá,Từ mới,Ngữ pháp,Luyện tập,Mẹo &amp; mở rộng"></div>

    <div class="content-zone" id="hsk1-lesson" data-lesson="{n}">
      <div data-hsk1-panel="0"></div>
      <div data-hsk1-panel="1" class="d-none"></div>
      <div data-hsk1-panel="2" class="d-none"></div>
      <div data-hsk1-panel="3" class="d-none"></div>
      <div data-hsk1-panel="4" class="d-none"></div>
      <div data-hsk1-panel="5" class="d-none"></div>
    </div>

  </div>
</div>

<script src="../../design-system/sd-components/sd-components.js"></script>
<script src="../../design-system/patterns/page-header.js"></script>
<script src="hsk1-data.js"></script>
<script src="hsk1-meo.js"></script>
<script src="hsk1-bai-hoc.js"></script>
<script src="../../design-system/core/js/pattern-loader.js"></script>
<script src="../../design-system/core/js/shell.js"></script>
<script src="../../design-system/patterns/sidebar.js"></script>
<script src="../shared-nav.js"></script>

</body>
</html>
"""

for L in lessons:
    n = L["lesson"]
    w = week_of(n)
    if n < 15:
        primary = (f'         data-primary-action="Bài tiếp theo" data-primary-icon="arrow_forward"\n'
                   f'         data-primary-href="bai-{n + 1:02d}.html"\n')
    else:
        primary = ('         data-primary-action="Tổng ôn tuần 6" data-primary-icon="flag"\n'
                   '         data-primary-href="bai-01.html#luyen-tap"\n')
    page = PAGE.format(n=n, title_zh=html.escape(L["title_zh"]), title_zh_attr=html.escape(L["title_zh"], quote=True),
                       week=w["week"], theme=w["theme"], primary=primary)
    with open(os.path.join(OUT, f"bai-{n:02d}.html"), "w", encoding="utf-8") as f:
        f.write(page)

print("lessons", len(lessons), "beyond", len(beyond), "book words", len(app["words"]))
print("data KB", os.path.getsize(os.path.join(OUT, "hsk1-data.js")) // 1024)
