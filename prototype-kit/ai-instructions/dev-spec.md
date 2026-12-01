# `_dev-spec.md` — đặc tả bàn giao dev cho mỗi feature

> Viết 2026-10-14 (Builder: *„tiếp tục mục (4) _dev-spec.md“*). Áp cho **mọi** feature trong `prototypes/` — AI tự tạo và
> cập nhật, PD không phải ra lệnh riêng (AGENTS Rule 20).

## Vì sao cần

Prototype HTML trả lời "trông thế nào". Dev còn cần hai thứ HTML không chứa:

- **A. Khối tự viết** (Rule 0b nhóm B / C — Core không có component): CSS riêng trong `<style>`, `style=""`, lớp riêng của trang.
  Không có spec thì AI của dev chép nguyên CSS trần sang Angular (không token, lệch DS dần).
- **B. Dữ liệu và hành vi**: ô nào gắn trường nào, danh sách lấy từ đâu, luật kiểm tra nhiều ô, nút khi nào hiện / khoá, gọi
  API gì. Prototype chỉ có dữ liệu mẫu + JS demo.

Phần **chuẩn** (thẻ `sd-*`, page-header) dịch bằng `ai-instructions/html-to-angular.md` — spec **không** chép lại phần đó.

## Ai làm, khi nào

| Lúc | Việc của AI |
|---|---|
| Dựng / sửa một trang | Chạy `node ai-instructions/tools/spec-scan.mjs prototypes/<feature>/<trang>.html` → lấy nháp số liệu; cập nhật mục của trang trong `_dev-spec.md` |
| "Kết thúc phiên" | Rà `_dev-spec.md` khớp các trang đã chạm trong phiên (cùng lúc với `memory.md`) |
| Feature có nhiều màn chưa rà | Lưu nháp cả thư mục: `node ai-instructions/tools/spec-scan.mjs prototypes/<feature>/ > prototypes/<feature>/_dev-spec-scan.md`; mục 0 của spec ghi màn đó là "nháp tự quét" |
| Builder nói "xuất / gửi dev" | Kiểm mục 0 không còn màn "nháp tự quét"; liệt kê các dòng **giả định — PD xác nhận** còn mở |

**PD chỉ duyệt:** đọc mục "Giả định cần PD xác nhận" của từng màn, xác nhận hoặc sửa.

## Nguồn để điền — theo thứ tự tin cậy

1. `requirements.md` / PRD / BRD Builder đưa · 2. mục Decisions / Data Model của `memory.md` · 3. JS demo của trang (hành vi
đang chạy) · 4. suy luận của AI → **luôn ghi "giả định — PD xác nhận"**. Không bịa tên API / tên trường: chưa có nguồn thì ghi
tên mô tả + giả định.

## Quy tắc viết

- Mỗi số đo phải là **token hoặc lớp tiện ích sd-core** (`gap-8`, `p-16`, `--sd-black200`, `T14M`…). Giá trị trần thì ghi
  kèm token gần nhất và đánh dấu `⚠ trần` — spec-scan liệt kê sẵn các khối có giá trị trần.
- Không chép lại thứ đã có trong component / bảng dịch (ví dụ "sd-input cao 43.5px") — chỉ ghi thứ **riêng của màn**.
- Mỗi màn ngắn gọn: bảng hơn văn xuôi. Màn đơn giản (chỉ sd-* + bảng) có thể chỉ có phần B.

## Mẫu

Copy khối dưới vào `prototypes/<feature>/_dev-spec.md`, mỗi màn một mục `##`.

````md
# Dev spec — <Tên feature>

> Cập nhật: <ngày> · Nguồn: requirements.md, memory.md, prototype · Phần sd-* chuẩn: `ai-instructions/html-to-angular.md`
> Ký hiệu: **giả định — PD xác nhận** = AI suy luận, chưa có nguồn · `⚠ trần` = giá trị không qua token trong prototype

## 0. Danh sách màn

| Màn | File | Loại BREAD | Trạng thái spec |
|---|---|---|---|
| Danh sách X | `danh-sach-x.html` | Browse | đủ / nháp tự quét / chưa có |

## <Tên màn> — `<file>.html`

**Header:** biến thể · tiêu đề · nút chính → hành động · tab trang (nếu có)

### A. Khối tự viết

| Khối (selector / vùng) | Vì sao không dùng Core | Bố cục / số đo (token) | Màu / chữ (token) | Trạng thái, tương tác |
|---|---|---|---|---|

### B. Dữ liệu và hành vi

**B1. Ô nhập / bộ lọc**

| Ô (nhãn) | Thẻ | Gắn với | Nguồn danh sách | Bắt buộc / kiểm tra | Phụ thuộc ô khác |
|---|---|---|---|---|---|

**B2. Bảng**

| Bảng | Nguồn dữ liệu (local / server) | Cột chính | Lọc · sắp xếp · phân trang | Hành động dòng / chọn nhiều |
|---|---|---|---|---|

**B3. Nút và luồng**

| Nút / hành động | Hiện / khoá khi | Kết quả (điều hướng, gọi API, thông báo) |
|---|---|---|

**B4. Quy tắc nghiệp vụ** — gạch đầu dòng, mỗi luật một dòng, kèm nguồn (`requirements.md §…` / `memory.md Decisions` / JS demo).

**B5. Giả định cần PD xác nhận** — danh sách đánh số.
````
