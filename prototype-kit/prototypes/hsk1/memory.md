# HSK 1 — Lộ trình 6 tuần — hsk1

## 🔥 Hot
- **Status:** in-progress
- **Last session:** 2026-11-18
- **Next:**
  - Builder mở thử vài bài trên máy thật (Chrome / Safari): nghe giọng đọc zh-CN, làm bài luyện tập, kiểm tiến độ lưu lại
  - Quyết định có cần trang tổng quan lộ trình / sổ từ vựng / ôn tập riêng không (đợt này chỉ dựng trang Chi tiết bài học)
  - Rà các chỗ "giả định" trong mục Assumptions

## Overview
- **Goal:** Giao diện cho người tự học HSK 1 theo giáo trình New HSK 1 (新HSK教程 1, bản tiếng Việt), sắp nội dung 15 bài vào lộ trình 6 tuần cấp tốc.
- **Actors:** Người học tiếng Trung trình độ mới bắt đầu (người Việt), tự học trên trình duyệt.
- **In scope:** 15 trang Chi tiết bài học (`bai-01` … `bai-15`), mỗi trang 5 tab: Lộ trình · Bài khoá · Từ mới · Ngữ pháp · Luyện tập; phát âm bằng giọng đọc của trình duyệt; tiến độ học lưu trên trình duyệt.
- **Out of scope:** Trang tổng quan lộ trình, sổ từ vựng toàn bộ 307 từ, flashcard / đề kiểm tra giai đoạn (Builder chỉ chọn "Chi tiết bài học"); file audio gốc của sách; tài khoản / đồng bộ tiến độ giữa các máy; bài tập trong sách (chỉ có trắc nghiệm từ vựng sinh tự động).
- **PRD/BRD link:** Không có — nguồn nội dung là `HSK/hsk1 3.0- tiếng việt bản in.pdf` (bản scan 129 trang), chép sang JSON ở `prototypes/hsk1/_nguon/`.

## Data Model
| Entity | Fields (key) | Notes |
|---|---|---|
| Tuần (`weeks`) | week, lessons[], theme, goal, review | 6 tuần: tuần 1–5 mỗi tuần 3 bài, tuần 6 tổng ôn — định nghĩa trong `_nguon/gen_hsk1.py` |
| Bài (`lessons`) | lesson, title_zh, title_pinyin, title_vi, book_pages, objectives, texts[], grammar[], pronunciation[], culture[] | 15 bài, chép từ sách |
| Bài khoá (`texts`) | id, scene_zh, scene_vi, dialogue[{speaker_zh, speaker_pinyin, zh, pinyin, vi}], vocab[{no, hanzi, pinyin, pos, vi}], proper_nouns[], tips[] | 3 bài khoá / bài |
| Ngữ pháp (`grammar`) | title_zh, title_vi, explanation_zh?, explanation_vi, pattern, examples[{zh, pinyin, vi}], reference_tables?, practice? | Ví dụ trong sách chỉ có chữ Hán; `pattern` là tóm tắt của người chép |
| Tiến độ (localStorage `hsk1-progress-v1`) | lessons[n].tasks{warmup, texts, vocab, grammar, practice}, lessons[n].best | Trạng thái bài: Chưa học (pending) · Đang học (inprogress) · Hoàn thành (success = đủ 5 bước) |

## BREAD Matrix
| # | Trang | File | Type | Purpose | Status |
|---|---|---|---|---|---|
| 1 | Chi tiết bài học (15 bài, cùng một khuôn) | bai-01.html … bai-15.html | Read | Học một bài: vị trí trong lộ trình, bài khoá, từ mới, ngữ pháp, luyện tập | ✅ Done |
| 2 | Kiến thức cơ bản (4 trang, cùng một khuôn) | thanh-mau.html · van-mau.html · thanh-dieu.html · meo-hoc.html | Browse | Cách đọc thanh mẫu, vận mẫu, thanh điệu, biến điệu; mẹo học chung và mẹo theo từng bài | ✅ Done |

## Assumptions (AI đoán — Builder review)
| # | Giả định | Trạng thái | Ghi chú |
|---|---|---|---|
| A1 | Chủ đề và mục tiêu của từng tuần (tên tuần trong menu, cột "Mục tiêu" của bảng 6 tuần) do AI tóm tắt từ tiêu đề + ngữ pháp các bài | unverified | Sửa ở `WEEKS` trong `_nguon/gen_hsk1.py` rồi sinh lại |
| A2 | Một tuần cấp tốc = 6 buổi × ~60 phút (3 buổi học bài mới, 1 ôn tập theo 学习小结, 1 luyện nghe – nói, 1 kiểm tra) | unverified | `WEEK_SESSIONS` trong `gen_hsk1.py` |
| A3 | Thời lượng 5 bước của một buổi: 5 / 20 / 15 / 10 / 10 phút | unverified | `TASKS` trong `hsk1-bai-hoc.js` |
| A4 | Ngưỡng hoàn thành Luyện tập: 8/10 câu | unverified | `PASS` trong `hsk1-bai-hoc.js` |
| A5 | Trắc nghiệm sinh từ từ mới của bài (3 dạng: chữ → nghĩa, nghĩa → chữ, nghe → chữ), phương án nhiễu mượn thêm từ bài liền trước | unverified | Không dùng bài tập in trong sách |
| A7 | Nội dung "Kiến thức cơ bản" (cách đọc gần tiếng Việt, quy tắc phiên âm, mẹo theo bài) do AI biên soạn — sách không in phần phiên âm; vài mẹo ghi "mở rộng" nằm ngoài sách (số 1 đọc yāo, 您多大年纪) | unverified | Sửa ở `hsk1-kien-thuc.js`; nên nhờ người biết tiếng Trung rà |
| A6 | Thoát ở header đưa về Prototype Hub (`../index.html`) | unverified | Feature chưa có trang danh sách / tổng quan làm trang cha |

## Decisions
- **2026-11-18** — Builder chọn chỉ dựng trang **Chi tiết bài học**; lộ trình **6 tuần (cấp tốc)**; phát âm **bằng giọng máy** (Web Speech API zh-CN), không dùng file audio.
- **2026-11-18** — Nhịp lộ trình theo chính sách: cứ 3 bài có một trang tự đánh giá 学习小结 (sau Bài 3, 6, 9, 12, 15) → tuần 1–5 mỗi tuần 3 bài + ôn tập, tuần 6 tổng ôn.
- **2026-11-18** — 15 trang sinh từ một khuôn (`_nguon/gen_hsk1.py`), nội dung dựng bởi `hsk1-bai-hoc.js` từ `hsk1-data.js` — sửa giao diện một chỗ cho cả 15 bài; sửa nội dung ở JSON nguồn rồi sinh lại.
- **2026-11-18** — Header dùng biến thể `read` (HDR-READ): tiêu đề "Bài N · tên bài", badge trạng thái học theo STATUS_MAP (pending / inprogress / success), không có Lịch sử; nút chính "Bài tiếp theo" (Bài 15: "Tổng ôn tuần 6"). Lệch HDR-READ có chủ ý: tiêu đề không bắt đầu bằng "Chi tiết …" và nút chính là điều hướng thay vì "Chỉnh sửa" — trang học không có thao tác sửa.
- **2026-11-18** — Tiến độ chỉ lưu localStorage của trình duyệt (không có backend).

## Kiểm theo rule-chung §10 (2026-11-18, đo bản render Chrome 1366px, Bài 5 / Bài 3 / Bài 4)
| Rule ID | Kết quả |
|---|---|
| `HDR-SPACING` | Đạt — padding hàng header 16px, tiêu đề 500 20px/28px (T20M), gap trái / phải 8px, nút `sm` |
| `HDR-BACK` / `HDR-DESCRIPTION` | Đạt — không có ← Quay lại, không có dòng mô tả |
| `HDR-LAYOUT` | Đạt — trái: tiêu đề → badge; phải: Thoát (link) → nút chính |
| `SECTION-HEADER-ICON` | Đạt — 0 section có `icon` |
| `TABLE-PAGINATION` / `TABLE-FOOTER` | Đạt — bảng Từ mới và bảng 6 tuần có phân trang Core (10 dòng) + đủ Tải lại → Export → Thiết lập |
| `TABLE-SECTION-INSET` | Bảng 6 tuần cách mép section 17px mỗi bên (16px body + 1px viền của section) — chưa đối chiếu được với `REF-LAYOUT` (feature không có mẫu) |
| `NAV-WORKFLOW` | Stepper là `sd-stepper` Core; chọn sẵn bài đang học, bài xong mang `completed` |
| `NAV-WORKFLOW-SPACING` | Chưa đạt hẳn — stepper 4 bước rộng hết section (991px); rule chỉ có mốc 2 bước 480px / 3 bước 768px |
| `STATUS-CORE` | Đạt — badge header / cột Trạng thái tra STATUS_MAP qua `sdStatusBadgeAttrs`, không tự chọn màu |
| Chưa kiểm | Viewport hẹp (< 1024px); giọng đọc trên máy thật (Chrome headless không có giọng zh-CN); đạt ≥ 8/10 → tự tick bước Luyện tập (logic có, chưa chạy kịch bản đạt) |

## History

### 2026-11-18 — [NEW] Kiến thức cơ bản + gỡ Design System khỏi giao diện
> Nguyên văn yêu cầu Builder:
> "Không cần hiển thị design system hub lên trên UI hiện tại. Ngoài ra bổ sung vào menu giao diện các kiến thức cơ bản về cách đọc thanh mẫu, vận mẫu và thanh điệu cùng các kiến thức và tip and trick liên quan đến bài học."

**Action:** Gỡ icon "Design System" khỏi thanh bên (còn icon Trang chủ). Thêm nhóm menu "Kiến thức cơ bản" 4 trang dựng bởi `hsk1-kien-thuc.js`; ví dụ lấy từ từ mới của 15 bài, có nút nghe. Bảng âm bọc trong div để tránh Browse Scroll Mode của layout. Đã chụp kiểm 4 trang (Chrome 1366px); chưa nghe thử giọng đọc.
**Files changed:** hsk1/thanh-mau.html, van-mau.html, thanh-dieu.html, meo-hoc.html, hsk1-kien-thuc.js, memory.md, memory.html, ../shared-nav.js, ../index.html

### 2026-11-18 — [NEW] Khởi tạo feature
> Nguyên văn yêu cầu Builder:
> "kiểm tra preview, sau đó tạo một giao diện cho người học hsk level 1 bằng design system đã có. Cùng với đó là sắp xếp nội dung sao cho phù hợp cùng với lộ trình"

**Action:** Chép nội dung 15 bài + bảng từ vựng từ bản scan (5 agent song song) → hỏi Builder phạm vi (chọn: Chi tiết bài học · 6 tuần · giọng máy) → dựng khuôn trang + renderer + dữ liệu, menu theo tuần, thẻ ở Prototype Hub → kiểm tương tác (tick tiến độ, bật / tắt phiên âm, nộp bài) và đo theo rule-chung.
**Files changed:** prototypes/hsk1/* (bai-01…15.html, hsk1-bai-hoc.js, hsk1-data.js, _nguon/, memory.md, memory.html, _dev-spec.md), prototypes/shared-nav.js, prototypes/index.html
