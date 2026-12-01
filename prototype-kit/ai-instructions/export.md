# Năng lực 3 — Export prototype

*Dành cho Builder: đóng gói prototype thành 1 file HTML duy nhất để gửi cho PD hoặc Dev.*

## Khi nào dùng

Builder nói: "export", "xuất prototype", "gửi cho PD", "đóng gói", "tạo file gửi đi".

## Workflow

1. **Hỏi Builder** muốn export feature nào (nếu chưa nói rõ). Liệt kê các features có trong `prototypes/`.
2. **Xác định pages** — tìm tất cả `.html` trong `prototypes/{feature-slug}/`
3. **Chạy build script** — `node output/build-export.mjs` (xem mục Build Script bên dưới)
4. **Nếu chưa có build script** cho feature → tạo mới dựa trên template `output/build-export.mjs`
5. **Báo Builder** — nói rõ: *"File đã export tại `output/{feature-slug}.html`. Anh/chị có thể gửi file này trực tiếp — người nhận chỉ cần double-click mở."*
6. **Gửi dev kèm đặc tả** (AGENTS Rule 20) — nếu người nhận là dev: gửi thêm `prototypes/{feature-slug}/_dev-spec.md`,
   `ai-instructions/html-to-angular.md` và `ai-instructions/html-to-angular-api.md`. Trước khi gửi, báo Builder các màn còn
   "nháp tự quét" trong mục 0 của spec và các dòng "giả định — PD xác nhận" còn mở.

## ⛔ Những điều KHÔNG ĐƯỢC LÀM khi export

1. **KHÔNG dùng regex / string replace để resolve `data-pattern`** — HTML lồng nhau (nested divs) khiến regex luôn sai. Filter-bar slot, data-table checkbox injection, conditional blocks — tất cả sẽ vỡ.
2. **KHÔNG tự viết lại nội dung text** — phải copy nguyên văn từ source HTML. Viết lại sẽ mất dấu tiếng Việt, sai data, sai tên cột.
3. **KHÔNG delegate export cho agent mà không kiểm tra** — agent có thể strip Unicode, bỏ dấu, hoặc generate nội dung sai. Luôn verify output sau khi build.

## Build Script — Cách đúng để resolve patterns

**Nguyên tắc:** Dùng JSDOM chạy pattern JS runtime thật → patterns tự resolve chính xác.

### Tại sao phải dùng JSDOM

Pattern-loader.js có custom processors phức tạp:
- `data-table` (pattern cũ, ngừng dùng 2026-10-14 — chỉ còn ở trang cũ): inject checkbox column + seq column vào mỗi row, build footer HTML với pagination, bulk snackbar — **không thể replicate bằng string manipulation**
- `filter-bar`: slot content là innerHTML gốc → cần DOM API để extract đúng (regex sẽ match sai `</div>` nếu slot chứa nested divs)
- `page-header`: conditional `{{#if}}` blocks, comma-separated action buttons

JSDOM eval đúng pattern-loader.js → tất cả logic trên chạy đúng, output giống browser 100%.

### Template build script

File `output/build-export.mjs` là template sẵn. Khi tạo export cho feature mới:

1. Copy `build-export.mjs` → sửa paths cho feature mới
2. `npm install --save-dev jsdom` (nếu chưa có)
3. Chạy `node output/build-export.mjs`

### Cấu trúc build script

```
1. Đọc 5 CSS files → concatenate vào <style>
2. Đọc logo SVG → inline vào sidebar
3. Đọc source HTML pages (giữ nguyên UTF-8)
4. Với mỗi page:
   a. Tạo JSDOM instance từ source HTML
   b. Eval pattern JS files (page-header.js, filter-bar.js; data-table.js chỉ khi trang cũ còn nạp nó — pattern đã ngừng dùng 2026-10-14)
   c. Eval pattern-loader.js → patterns tự resolve trong DOM
   d. Extract .main-area innerHTML → đã resolved, sẵn sàng dùng
5. Build sidebar tĩnh (menu items link bằng hash)
6. Ghép tất cả vào template output
7. Thêm interaction JS (shell.js + page navigation + checkbox + currency)
8. Ghi file output UTF-8
```

### Validate sau khi build

- `grep 'data-pattern=' output.html` → phải trả về 0 kết quả
- Mở file trong browser → so sánh visual với prototype gốc
- Kiểm tra: filter-bar grid ngang, table cột đúng, tiếng Việt có dấu
- `data-table` (trang cũ): số `<th>` = số `<td>` trong mỗi tbody row

---

## Output requirements

- **1 file HTML duy nhất** — zero dependencies, mở offline được
- **Inline tất cả CSS** — không reference external files
- **Trang đã qua `migrate-prototype.mjs`** (có `<!-- kit-migrated … -->`) → inline thêm `core/styles/legacy-reset.css` NGAY SAU CSS của kit, TRƯỚC `<style>` của trang (thứ tự quyết định độ ưu tiên — xem đầu file đó), và `core/js/legacy-shim.js` ngay SAU `sd-components.js` nếu trang có nạp nó. Trang mới không có hai file này
- **Inline tất cả JS tối thiểu** — chỉ giữ interaction (dropdown toggle, tab switch, checkbox select)
- **KHÔNG cần** pattern-loader.js, shared-nav.js, pattern definitions — tất cả đã render thành HTML tĩnh
- **CSS nạp theo thứ tự `theme.css` → `tokens.css` → layout / components / utilities / page-patterns → `sd-tokens.css`** (2026-11-18). `tokens.css` mở đầu bằng hai `@import` (`vendor/sd-fonts/fonts.css` — font icon; `./theme.css` — theme components.build, tự `@import` `vendor/geist-fonts/fonts.css`). Khi inline thì BỎ các dòng `@import` (đường dẫn tương đối không còn đúng), inline `theme.css` (bỏ `@import` đầu file) TRƯỚC `tokens.css`, rồi chọn một trong hai cách nạp font:
  - **Có mạng (gọn):** thêm `<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap" rel="stylesheet">` và `<link href="https://fonts.googleapis.com/css2?family=Material+Icons&family=Material+Icons+Outlined&family=Material+Symbols+Outlined" rel="stylesheet">`
  - **Offline hoàn toàn:** inline `vendor/geist-fonts/fonts.css` (~100 KB woff2) và `vendor/sd-fonts/fonts.css` (chỉ phần Material, bỏ Roboto) với các `url()` đổi sang data URI
- **`utilities.css` ~210 KB** (bộ tiện ích sd-core đầy đủ: khoảng cách 0–200px, w/h, gap, rounded, màu…) — inline nguyên file là chấp nhận được; muốn gọn thì chỉ giữ các rule có class xuất hiện trong trang
- **Trang có `sd-preview-pdf`** — viewer cần pdf.js (`design-system/vendor/pdfjs/pdf.min.js` + `pdf.worker.min.js`, ~1,7 MB). Inline cả hai vào `<script>` TRƯỚC `sd-components.js` (viewer thấy sẵn `window.pdfjsLib` / `window.pdfjsWorker` thì không nạp lại), hoặc báo Builder file sẽ nặng thêm ~1,7 MB
- **Trang có `sd-mini-editor` / `sd-editor` / `sd-document-builder` / `sd-header-footer-builder`** — editor là CKEditor 5 thật (`design-system/vendor/ckeditor5/ckeditor5.min.js`, ~1,3 MB). Hai component document-builder còn cần `design-system/vendor/sd-document-builder/document-builder-plugins.min.js` (~50 KB, inline NGAY SAU bundle CKEditor — thấy sẵn `window.SdDocumentBuilderPlugins` thì không nạp lại). Inline nó vào `<script>` TRƯỚC `sd-components.js` (component thấy sẵn `window.SdCKEditor5` thì không nạp lại). CSS `core/styles/sd-ckeditor-styles.css` inline thành `<style id="sd-ckeditor-styles">` — có sẵn phần tử id đó thì component không chèn `<link>` nữa. Hoặc báo Builder file sẽ nặng thêm ~1,3 MB
- **Trang có `sd-bar-chart` / `sd-line-chart` / `sd-pie-chart` / `sd-doughnut-chart`** — biểu đồ là Chart.js 4.5.1 thật (`design-system/vendor/chartjs/chart.umd.min.js`, ~210 KB). Inline vào `<script>` TRƯỚC `sd-components.js` (component thấy sẵn `window.Chart` thì không nạp lại), hoặc báo Builder file sẽ nặng thêm ~210 KB. Không inline thì khung biểu đồ vẫn dựng nhưng canvas trống
- **Trang có `sd-import-excel`** — đọc / ghi .xlsx cần exceljs (`design-system/vendor/exceljs/exceljs.min.js`, ~950 KB). Inline vào `<script>` TRƯỚC `sd-components.js` (component thấy sẵn `window.ExcelJS` thì không nạp lại), hoặc báo Builder file sẽ nặng thêm ~950 KB. Không inline thì màn xem trước (`setData`) vẫn chạy, chỉ Tải lên / tệp mẫu / Tải về không chạy
- **Multi-page** → dùng hash navigation: `#danh-sach`, `#chi-tiet` — mỗi page là 1 `<section>`, JS toggle visibility
- **UTF-8 encoding** — `<meta charset="UTF-8">` + ghi file với encoding UTF-8. Tuyệt đối không strip dấu tiếng Việt

## Cấu trúc file output

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <title>{Feature Name} — OMEU Prototype</title>
  <!-- font: Geist + Material Icons — <link> Google Fonts hoặc @font-face data URI, xem mục trên -->
  <style>
    /* === theme.css (components.build) === */
    /* === tokens.css === */
    ...
    /* === layout.css === */
    ...
    /* === components.css === */
    ...
    /* === utilities.css === */
    ...
    /* === page-patterns.css === */
    ...
  </style>
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <!-- Sidebar HTML tĩnh — đã render, không cần JS inject -->
    </aside>
    <div class="main-area">
      <!-- Page 1 -->
      <section id="page-danh-sach" class="export-page active">
        <!-- page-header đã render thành HTML tĩnh -->
        <!-- content-zone giữ nguyên -->
      </section>
      <!-- Page 2 -->
      <section id="page-chi-tiet" class="export-page">
        ...
      </section>
    </div>
  </div>
  <script>
    /* Minimal interaction JS: dropdown, modal, tab, checkbox, page navigation */
  </script>
</body>
</html>
```

## Rules

- **Không sửa nội dung prototype** — export nguyên trạng, không thêm/bớt gì
- **Không export design-system files** — chỉ export prototype pages + inline resources
- **Tạo folder `output/`** nếu chưa tồn tại
- **Ghi đè** file cùng tên nếu đã có (Builder có thể export lại sau khi sửa)
