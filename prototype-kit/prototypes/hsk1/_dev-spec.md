# Dev spec — HSK 1 · Lộ trình 6 tuần

> Cập nhật: 2026-11-18 · Nguồn: memory.md, prototype (`hsk1-bai-hoc.js`, `hsk1-data.js`), giáo trình New HSK 1 bản tiếng Việt · Phần sd-* chuẩn: `ai-instructions/html-to-angular.md`
> Ký hiệu: **giả định — PD xác nhận** = AI suy luận, chưa có nguồn · `⚠ trần` = giá trị không qua token trong prototype

## 0. Danh sách màn

| Màn | File | Loại BREAD | Trạng thái spec |
|---|---|---|---|
| Chi tiết bài học (15 bài, một khuôn) | `bai-01.html` … `bai-15.html` | Read | đủ |

## Chi tiết bài học — `bai-NN.html`

**Header:** `read` · "Bài N · {title_zh}" · badge trạng thái học (`pending` Chưa học / `inprogress` Đang học / `success` Hoàn thành) ·
Thoát → `../index.html` · nút chính "Bài tiếp theo" (`light primary`, icon `arrow_forward`) → `bai-(N+1).html`; Bài 15: "Tổng ôn tuần 6" →
`bai-01.html#luyen-tap` · không có Lịch sử · tab trang: Lộ trình · Bài khoá · Từ mới · Ngữ pháp · Luyện tập (hash `#lo-trinh` `#bai-khoa`
`#tu-moi` `#ngu-phap` `#luyen-tap` mở thẳng tab).

### A. Khối tự viết

Không có CSS riêng — mọi khối dựng bằng sd-* + tiện ích sd-core. Các khối bố cục (nhóm C) cần dựng lại khi lên Angular:

| Khối | Vì sao không dùng Core | Bố cục / số đo (token) | Màu / chữ (token) | Trạng thái, tương tác |
|---|---|---|---|---|
| Dòng hội thoại (tab Bài khoá) | Core không có component hội thoại | `d-flex gap-12 py-12 border-bottom`; `sd-avatar` 36 · khối chữ `flex-1` · nút nghe | người nói `T12R text-black400`; phiên âm `T14R text-primary`; chữ Hán `T24R`; nghĩa `T14R text-black400` | phiên âm / nghĩa ẩn theo 2 `sd-switch` (thêm / bỏ `d-none`) |
| Hàng thẻ số liệu (tab Lộ trình) | Hàng thẻ không có component bọc (như catalog) | `d-flex flex-wrap gap-16 mb-16` × 4 `bpm-kpi-card` | — | tĩnh |
| Ô công thức ngữ pháp | Core không có khối "công thức" | `rounded-8 px-12 py-8 mb-12` | `T16M text-primary bg-primary-light` | tĩnh |
| Lưới bảng tham chiếu (Bài 5: tháng / thứ) | Không phải dữ liệu dạng bảng | `grid-container grid-cols-4 gap-8`; ô `border rounded-8 px-12 py-8` | `T16M` + `T12R text-black400` | nút nghe mỗi ô |
| Câu trắc nghiệm | Core không có component câu hỏi | `py-12 border-bottom`; tiêu đề `d-flex flex-wrap gap-8 mb-8`; `sd-radio display="column"` | `T14M` "Câu i." · `T24R` chữ Hán của đề | sau Nộp: `sd-radio color=success|error` + `inlineError` "đáp án: …" |

### B. Dữ liệu và hành vi

**B1. Ô nhập / bộ lọc**

| Ô (nhãn) | Thẻ | Gắn với | Nguồn danh sách | Bắt buộc / kiểm tra | Phụ thuộc ô khác |
|---|---|---|---|---|---|
| 5 bước kế hoạch buổi học | `sd-checkbox` × 5 | `progress.lessons[N].tasks.{warmup,texts,vocab,grammar,practice}` | cố định (`TASKS`) | — | `practice` tự tick khi Luyện tập đạt |
| Hiện phiên âm / Hiện nghĩa tiếng Việt | `sd-switch` × 2 | trạng thái giao diện, không lưu | — | — | — |
| Câu 1…10 | `sd-radio` (nhóm, `items`) | đáp án người học | sinh ngẫu nhiên từ từ mới của bài (B4) | không bắt buộc; câu bỏ trống tính sai | — |

**B2. Bảng**

| Bảng | Nguồn dữ liệu | Cột chính | Lọc · sắp xếp · phân trang | Hành động dòng |
|---|---|---|---|---|
| Lộ trình 6 tuần (tab Lộ trình) | local — `weeks` + tiến độ | Tuần · Chủ đề · Bài học · Mục tiêu · Trạng thái (`status`) | ẩn lọc cột (`hide-inline-filter`); phân trang 10; Tải lại / Export / Thiết lập | `commands` "Mở bài đầu tuần" → bài đầu của tuần (tuần 6 → `bai-01.html#luyen-tap`) |
| Từ mới (tab Từ mới) | local — `texts[].vocab` + `texts[].proper_nouns` | Từ · Phiên âm · Từ loại · Nghĩa · Xuất hiện ở (+ Ghi chú khi bài có từ ★) | lọc cột mặc định; phân trang 10; Tải lại / Export / Thiết lập | `commands` "Nghe phát âm" (đọc chữ Hán) |

**B3. Nút và luồng**

| Nút / hành động | Hiện / khoá khi | Kết quả |
|---|---|---|
| Thoát (header) | luôn | về Prototype Hub — **giả định — PD xác nhận** (chưa có trang cha) |
| Bài tiếp theo / Tổng ôn tuần 6 | luôn | điều hướng (xem Header) |
| Mở Bài n (trong stepper tuần) | bước không phải bài đang mở | điều hướng `bai-0n.html`; bài đang mở hiện badge "Bạn đang ở bài này" |
| Loa (dòng hội thoại, ví dụ, bảng, câu nghe) | luôn | đọc chữ Hán bằng Web Speech API, `lang=zh-CN`, rate 0.8, ưu tiên giọng `zh-CN` / `zh-Hans` |
| Nghe cả bài (header bài khoá) | luôn | đọc nối các câu của bài khoá |
| Nộp bài | luôn | chấm, tô đúng / sai từng câu, hiện `sd-inform` kết quả (success ≥ 8/10, warning < 8), lưu điểm cao nhất, đạt thì tick bước Luyện tập |
| Làm đề khác | luôn | sinh lại 10 câu mới |

**B4. Quy tắc nghiệp vụ**

- Trạng thái bài: `success` khi đủ 5 bước; `inprogress` khi có ít nhất một bước hoặc đã nộp bài; còn lại `pending` (`hsk1-bai-hoc.js` `lessonStatus`).
- Trạng thái tuần (bảng 6 tuần): `success` khi cả 3 bài `success`; `inprogress` khi có bài khác `pending`; tuần 6 `inprogress` khi đủ 15 bài (`weekStatus`).
- Luyện tập: 10 câu (hoặc số từ mới nếu ít hơn), lần lượt 3 dạng chữ → nghĩa / nghĩa → chữ / nghe → chữ; 4 phương án, nhiễu lấy từ bài và bài liền trước; đạt từ 8/10 (`PASS`) — **giả định — PD xác nhận**.
- Lộ trình 6 tuần: tuần 1–5 mỗi tuần 3 bài theo nhịp trang 学习小结 của sách (sau Bài 3, 6, 9, 12, 15); tuần 6 tổng ôn (memory.md Decisions).
- Từ ★ (8 từ ngoài đề cương HSK 1) lấy từ bảng từ vựng cuối sách (`beyondSyllabus`).
- Tiến độ lưu `localStorage['hsk1-progress-v1']` — mất khi xoá dữ liệu trình duyệt; lên sản phẩm thật cần API lưu theo người học — **giả định — PD xác nhận**.

**B5. Giả định cần PD xác nhận**

1. Thoát về Prototype Hub (chưa có trang tổng quan / danh sách làm trang cha).
2. Ngưỡng đạt 8/10 và cách sinh câu hỏi trắc nghiệm.
3. Thời lượng các bước buổi học (5 / 20 / 15 / 10 / 10 phút) và lịch 6 buổi / tuần.
4. Lưu tiến độ ở phía người dùng hay máy chủ.
