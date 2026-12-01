# Changelog

Lịch sử cập nhật OMEU Prototype Kit.

---

## v2.12.0 — 2026-09-22 · ĐANG MỞ

> Đợt mirror đang làm dở. **Mọi thay đổi của các lần update tiếp theo bồi thẳng vào entry này**, không mở version mới. Chỉ khi Builder nói "kết thúc update" mới bỏ chữ ĐANG MỞ và chốt version.

### Removed — gỡ nghiệp vụ và nhận diện dự án cũ (Builder 2026-11-18: *„Xoá bớt toàn bộ những phần không liên quan đến nghiệp vụ và UI đang có… Bao gồm cả logo hiện tại“*)

- Xoá: `design-system/core/assets/logo-omeu.svg`, `prototypes/history-changes.js`, `reviews/cnpq-*`, `reviews/raw/`, `DS-MIRROR-REVIEW.md`,
  `DS-MIRROR-REPORT-TOKEN-01/02.md`; prototype `maker/` và `quan-tri-du-lieu-chu/` (Builder đã xoá từ trước).
- Sidebar (`patterns/sidebar.js`): không vẽ logo khi không khai `logoPath`; gỡ avatar mẫu "Nguyen Van A"; tắt nhãn "Build: …" ở góc màn
  hình (gọi `window.sdShowBuildStamp()` khi cần). Menu `prototypes/shared-nav.js` chỉ còn HSK 1, tiêu đề "Học HSK 1" (trước: "AAM Portal").
- Hub `prototypes/index.html` chỉ còn thẻ HSK 1; bỏ hậu tố "Enterprise Portal" ở tiêu đề trang. AGENTS.md mục "Về dự án" viết lại cho sản phẩm học HSK.

### Changed — THEME components.build: đổi toàn bộ lớp hình ảnh (Builder 2026-11-18: *„Dùng design system của bộ này để thay thế cho design system hiện có“* — chọn *„Đổi giao diện“*, màu chính *„Xanh components.build“*, *„Chỉ light“*, quy ước *„Mốc hình ảnh mới“*)

- **Nguồn mới:** [vercel/components.build](https://github.com/vercel/components.build) — `app/styles/geistdocs.css` (token shadcn
  `new-york`, nền neutral) + `lib/geistdocs/fonts.ts` (Geist / Geist Mono). Catalog `@sd-angular/core` 19.0.10 vẫn là mốc **API /
  hành vi / DOM / kích thước**; chỉ màu, font, bo góc, bóng, focus đổi nguồn. Khung quyết định ở đầu `AGENTS.md`.
- **`core/styles/theme.css` (mới)** — nguồn giá trị DUY NHẤT: khối 1 chép nguyên văn `:root` của components.build (`--background`,
  `--primary` oklch(57.61% 0.2508 258.23) ≈ #006bff, `--muted-foreground`, `--border`, `--ring`, `--radius` 10px, chart-1…5, sidebar-*),
  bo góc dẫn xuất (sm 6 · md 8 · lg 10 · xl 14px), font, thang bóng Tailwind v4, vòng focus `ring-[3px] ring/50`; khối 2 mở rộng màu
  trạng thái success / warning / info + thang neutral (Tailwind v4, chọn bậc đạt 4.5:1 khi làm chữ). Nạp bằng `@import` ở đầu `tokens.css`.
- **`tokens.css`** — `--color-*` / `--surface-*` / `--text-*` / `--icon-*` / `--border-*` / `--chart-*` / font / bo góc / bóng trỏ về
  theme.css; không còn hex. Nền trang `#fafafa`, sidebar `--sidebar`.
- **`sd-tokens.css`** — bảng `--sd-*` trỏ về theme (primary #ae7129 → `--primary`, info #1890ff → blue-600, success #4caf50 → green-700,
  warning #ff9600 → amber-600, error #f82c13 → `--destructive`, secondary #212121 → `--secondary-foreground`, black100–500 → thang
  neutral); `--sd-border-radius` 4px → `--radius-md` 8px; `--sd-font-family` Roboto → Geist. **356 màu viết cứng** (nâu MH, đỏ / chàm /
  xanh / xám của Material) đổi sang `var(--sd-*)`; 18 biến `--mat-*-shape: 4px` đổi sang `--sd-border-radius` (dialog / bottom-sheet
  → `--radius-xl`); Roboto → Geist ở 61 khai báo (`sd-tokens.css`, `components.css`, `layout.css`).
- **Nút `sd-button color="secondary"`** — 7 rule `.mat-secondary` (fill / light / outline / link + spinner) đổi `#000` → `var(--sd-secondary)` (= `--secondary-foreground` #171717); rà ảnh chụp preview sau `git lfs pull` (known-gaps 2026-11-18).
- **Khối "THEME components.build — LỚP HÌNH KHỐI"** cuối `sd-tokens.css`: card / `sd-section` rounded-xl + viền 1px + shadow-xs; ô nhập
  focus `border-ring` + vòng 3px (lỗi: destructive/20); `sd-button` chữ 500 + vòng focus bàn phím; `sd-badge` rounded-md; sidebar /
  page-header viền 1px thay bóng; modal rounded-xl shadow-lg; menu rounded-md shadow-md. Không đổi kích thước / khoảng cách / DOM.
- **Font tự host:** `vendor/geist-fonts/` (Geist + Geist Mono biến thiên 100–900, subset latin · latin-ext · vietnamese, OFL 1.1).
  Gỡ `<link>` Google Fonts (JetBrains Mono, Material Icons) khỏi 65 trang HTML (shell, preview, prototypes/index) — Material Icons /
  Symbols đã tự host ở `vendor/sd-fonts/`. Hướng dẫn `generate-components.md`, `generate-skeletons.md`, `export.md` sửa theo.
- **Skill `.claude/skills/building-components/`** — chép nguyên văn từ components.build (Apache 2.0, `NGUON.md`): nguyên tắc dựng component
  nhóm B (Rule 0b).
- **AGENTS.md** Rule 2 (giá trị màu chỉ ở theme.css), Rule 3 (Geist / Geist Mono thay Roboto / JetBrains Mono), Rule 15 (màu chữ phụ /
  link theo theme); `rule-chung.md` §12 ghi nguồn hình ảnh mới.

### Changed — áp `rule-chung.md` vào phần dùng chung của kit (Builder 2026-11-02: *„đây là rule chung của cả prototype-kit mỗi khi thiết kế“*; chọn *„Sửa pattern cho cả kit“*, *„Sửa sd-tokens.css“*)

- **AGENTS.md** thêm mục „Rule UI dùng chung — `rule-chung.md`“: đọc trước / kiểm checklist §10 sau mỗi lần sửa UI, thứ tự ưu tiên
  (Builder → rule-chung → hướng dẫn kit), bảng các hướng dẫn cũ đã bị thay; bảng BREAD theo `HDR-*` / `LIST-BODY`; file structure có
  `rule-chung.md`. `generate.md` thêm bước đọc rule-chung (bước 3) + kiểm §10 (bước 10) + rà khi „kết thúc phiên“; đầu
  `generate-skeletons.md` / `generate-components.md` ghi rule-chung thắng khi khác.
- **Pattern page-header** (`HDR-BACK` / `HDR-READ` / `HDR-ADD` / `HDR-EDIT`): ← Quay lại mặc định KHÔNG vẽ (`data-back="true"` mới
  hiện); read / read-approval có **Thoát** (link primary) đứng đầu, Lịch sử đổi `light secondary` → `light primary` (+ `data-ph-history`),
  nút chính read (vd Chỉnh sửa) `fill` → `light primary`; nhãn thoát mặc định của edit / add `Bỏ qua` → `Thoát`. Áp cho mọi trang dùng
  pattern; trang tự viết header (quan-ly-bo-lenh) không đổi.
- **`.c-table-link`** (`sd-tokens.css`) `font-weight` 500 → 400 (`TABLE-CODE-REGULAR`).
- **`layout.css` Browse Scroll Mode**: `sd-table` con trực tiếp của `.content-zone` (và bảng trong `.browse-tab-table`) đổi `flex: 1` →
  `flex: 0 1 auto` — bảng cao theo nội dung, footer ngay sau dòng cuối; dữ liệu dài thì vẫn co lại và cuộn trong vùng dữ liệu (`TABLE-FOOTER`).
- Feature `maker/danh-muc-doi-tac` (mới) dựng và kiểm theo rule-chung — bảng Rule ID ở `memory.md`.

### Changed — thanh chọn dòng của `sd-table` trở lại snackbar nổi (Builder 2026-10-30: *„Phần tick checkbox thì hiện snackbar như cũ chứ không hiện dòng ở dưới table“*; hỏi lại kiểu nội dung → *„Trả lại hẳn bản cũ“*)

- `selector-action` lại là **snackbar nổi giữa đáy màn hình** (cách đáy 90px) đúng bản catalog 19.0.10 / kit trước 2026-10-30: ô số
  nâu `.c-bg-length` + " dữ liệu được chọn " + nút `selector.actions` (light sm, mặc định primary) + ❌ bỏ chọn (outline secondary);
  hiện khi có dòng được chọn, kể cả bảng không khai `actions`. Đặt sau khung bảng (anh em `.sd-table-surface`), không trong bảng.
- Giữ trong khung cũ các phần đã làm: nút "Thêm" từ hành động thứ 3, hành động nhóm có menu con, `selector.message` (thay chữ
  " dữ liệu được chọn ").
- Gỡ `contained` khỏi `sd-quick-action` và CSS thanh-trong-bảng (`.sd-selection-*`, `.c-quick-action.contained`) — `sd-quick-action`
  trùng lại bản trước 2026-10-30.
- Ngoại lệ trong ngoại lệ: bảng theo 22.2.14 nhưng thanh chọn dòng theo 19.0.10 — AGENTS (mục „Ngoại lệ phiên bản“), known-gaps,
  `sd-data.md` mục „Chọn dòng“, `generate-components.md`, `sd-overlay.md`, Pattern Table + Browse (mô tả, câu PRD mẫu).
- Bản vá: `TABLE-SNACKBAR-2026-10-30.patch` (sau `TABLE-22.2.14-GROUP-TREE-EXPORT-2026-10-30.patch`).

### Added — `sd-table` 22.2.14: nhóm hành động trên thanh chọn dòng · menu Export Excel / CSV · tìm nhanh + dòng tổng cho bảng cây · nhóm dòng + tổng con (Builder 2026-10-30: *„Làm tiếp các phần chưa làm: Thao tác dạng nhóm có menu con trên thanh chọn dòng. Menu Excel/CSV của nút Export. Tìm nhanh và dòng tổng cho bảng cây, tổng theo nhóm.“*)

- **Nhóm hành động** (`selector.actions[] = { variant: 'group', title, icon, children }`): trong 2 vị trí đầu → nút mở menu con;
  trong "Thêm" → vạch ngăn + tiêu đề nhóm + hành động con (22.2.14 `sd-button-item-divider`). Menu dựng trong overlay của bảng.
- **Export**: `export.visible` `'ALL'` / `true` / `export-visible` → menu "Export Excel" · "Export CSV"; `'EXCEL'` / `'CSV'` → xuất
  thẳng; `type: 'custom'` → `onExport(filter)`. Xuất **thật** file: mọi dòng sau lọc + sắp xếp (không cắt trang; bảng cây = cây đã
  lọc), giá trị theo luật `TableExportService` (ngày `yyyy/MM/dd`, `values` → tên, `transform(…, { isExport: true })`); Excel = mẫu
  `SdExcelService` (dòng field + dòng tiêu đề), CSV UTF-8 BOM. Chế độ server xin dữ liệu theo khúc `maxItemsPerRequest`. Lệch có chủ
  ý: tên Excel thiếu đuôi → kit thêm `.xlsx`.
- **Bảng cây — tìm nhanh**: giữ nhánh có node khớp, ẩn con không khớp, tự mở node có con cháu khớp; chân bảng đếm node gốc còn lại.
- **Bảng cây — dòng tổng**: `aggregate.tree = { items: 'leaves' (mặc định) | 'roots' | 'all', subtotal: true }` — tổng chung tính
  trên cây đã lọc; tổng con (`tr.sd-aggregate-row`) sau con cháu của mỗi nhánh đang mở.
- **Nhóm dòng** `option.group = { fields, collapsible, defaultCollapsed }`: dòng tiêu đề nhóm (chọn cả nhóm — có trạng thái chọn một
  phần, thu / mở), `aggregate.group: true` → tổng con sau mỗi nhóm đang mở. Nhãn mặc định = JSON giá trị nhóm như thư viện; kit nhận
  `group.template(ctx) → HTML` thay `<ng-template sdGroupDef>` (Rule 18 ngoại lệ 2). Dòng trong nhóm thu gọn vẫn được chọn / thao tác.
- Sửa kèm: bảng có `export.visible: 'EXCEL' | 'CSV'` hoặc `export.type: 'custom'` trước đây không hiện nút Export.
- Preview: `components/table.html` (nhóm hành động trong bảng Tìm nhanh, mục "Nhóm dòng + tổng con", "Bảng cây — Tìm nhanh + Dòng
  tổng"); Pattern Table `patterns/table.html` (2 bảng mẫu mới + tab BA/PO, Dev). Tài liệu: `sd-data.md` (mục mới „Nhóm dòng“, „Export“;
  „Chọn dòng“, „Tìm nhanh“, „Dòng tổng“, bảng `option`), `html-to-angular.md` §4, `generate-components.md`, known-gaps.
- Bản vá: `TABLE-22.2.14-GROUP-TREE-EXPORT-2026-10-30.patch` (sau `TABLE-22.2.14-PATTERN-2026-10-30.patch`).

### Changed — `sd-table` theo Core UI `@sdcorejs/angular` 22.2.14 + Tìm nhanh + Dòng tổng (Builder 2026-10-30: *„Cập nhật các table trong Kit theo Core UI này: https://sdcorejs.github.io/sdcorejs-angular/2.14/v/22.2.14/components/table/examples“* — phạm vi *„Chỉ sd-table“*, thêm *„Tìm nhanh (quick search), Dòng tổng (aggregate)“*)

- **Ngoại lệ phiên bản** (như `sd-stepper`): riêng `sd-table` và phần của nó theo 22.2.14; component khác (kể cả ô lọc / nút trong
  bảng) vẫn theo catalog 19.0.10. Ghi ở AGENTS (mục „Ngoại lệ phiên bản“), known-gaps (mục „sd-table — theo @sdcorejs/angular
  22.2.14“ + đánh dấu các dòng 19.0.10 bị thay), `html-to-angular.md` §0. Nguồn đối chiếu: mã gói npm 22.2.14 (trang tài liệu là SPA).
- **Khung**: `div.sd-table-surface` (nền trắng, bo 6px) bọc `c-container`; góc trên của bảng / lớp phủ tải bo 6px.
- **Tiêu đề sắp xếp**: `th[aria-sort]` + `div.c-header-title.sd-table-sort-header[role=button][tabindex=0]` (bỏ
  `.mat-sort-header-container/-content`); mũi tên như cũ nhưng **cột canh phải cũng có**; Enter / Space; viền dưới khi focus.
- **Chân bảng**: tổng ≤ số dòng/trang → **ẩn phân trang** (cả ô số dòng/trang), hiện "Đang hiển thị: 1-N/N"; nút ‹ › 32px icon
  20px, paginator nền trong suốt; nút chân bảng cách 8px 5px. Bảng không khai phân trang vẫn không có chân bảng (kit ≙ `paginate.hidden`).
- ~~**Thanh chọn dòng** (`selector-action`)~~ **[ĐÃ TRẢ LẠI SNACKBAR cùng ngày — mục „thanh chọn dòng … trở lại snackbar nổi“ ở trên]**: nằm trong bảng, giữa dòng và chân bảng (thay thanh nổi đáy màn hình); ✓ "Đã chọn N" (hoặc
  `selector.message`), 2 hành động đầu là nút, từ hành động thứ 3 vào "Thêm"; nút ✕ "Xóa lựa chọn"; chỉ hiện khi có dòng chọn **và**
  có `actions`. `sd-quick-action` nhận thêm `contained` (input 22.2.14) — chỉ dùng cho thanh này.
- **Tìm nhanh** `option.filter.quickSearch` `{ containFields, equalFields, placeholder, filters[] }`: dropdown áp ngay (một giá trị
  EQUAL / chọn nhiều IN, AND), từ khoá áp khi Enter (OR trên các field); dropdown `required` chưa chọn → ô từ khoá khoá + gợi ý, bảng
  "Vui lòng chọn bộ lọc để bắt đầu"; chế độ server nhận `filter.quickSearch = { term, filters }`. Thanh không bị vẽ lại khi lọc (gõ dở
  / bảng chọn nhiều không mất).
- **Dòng tổng** `columns[].aggregate` (`SUM` · `AVERAGE` · `COUNT` · `MIN` · `MAX` · hàm) + `option.aggregate.scope` (`page` mặc định
  · `filtered`): dòng dính đáy bảng; không tính được → `---`.
- Trang cũ: giữ `.c-paginator`, `c-action`, chế độ `data-legacy-dom`, Bộ lọc ngoài, ô `---`. Mã trang không bám DOM bên trong (Rule 21)
  nên không phải sửa. Kịch bản kiểm của kit đọc "1-7/7" / `.c-length` đã đổi theo DOM mới.
- Tài liệu: `sd-data.md` (đầu mục sd-table, bảng `option`, Sortable, mục „Chọn dòng“ viết lại, thêm „Tìm nhanh“, „Dòng tổng“),
  `generate-components.md`, `sd-overlay.md`. Preview `components/table.html` thêm 2 mục "Tìm nhanh + Dòng tổng", "dropdown bắt buộc".
- Bản vá: `TABLE-22.2.14-2026-10-30.patch` (trong `prototype-kit-patches.zip`).
- **Đồng bộ phần liên quan** (Builder: *„Đã cập nhật trong Pattern Table chưa? phải đồng bộ tất cả chỗ liên quan“*):
  - `preview/patterns/table.html` — tab Preview: thêm bảng "Tìm nhanh + Dòng tổng" khai thuần HTML (attribute `option` JSON +
    `"aggregate"` trên cột), bảng chọn dòng có 3 thao tác (thấy nút "Thêm"), sửa mô tả thanh chọn dòng; tab BA/PO: mục mới
    "Tìm nhanh + Dòng tổng", câu PRD mẫu, sửa mục Thao tác hàng loạt; tab Dev: thuộc tính `option`, `paginated` (ẩn phân trang khi
    ≤ 1 trang), sắp xếp bằng phím / cột canh phải, `selector.message`, mục mới cú pháp + hành vi Tìm nhanh / Dòng tổng.
  - `preview/patterns/browse-page.html`, `browse-page-outgrid.html` — mô tả thanh chọn dòng.
  - `generate-components.md` — Tìm nhanh / Dòng tổng chỉ thêm khi Builder/PO yêu cầu tường minh (như filter-bar).
  - `html-to-angular.md` §4 — dòng dịch `filter.quickSearch`, `columns[].aggregate` / `aggregate` (22.2.14).
  - `migrate-prototype.mjs` — báo mã trang bám `.mat-sort-header*` (tiêu đề sắp xếp 19.0.10) vào `_migrate-report.md`; chỉ báo,
    không đổi trang, không đổi `VERSION`.
  - `_memory/lessons.md` — bài học rà mọi chỗ liên quan khi đổi một component.
  - Bản vá: `TABLE-22.2.14-PATTERN-2026-10-30.patch` (sau `TABLE-22.2.14-2026-10-30.patch`).

### Changed / Fixed — `sd-table` ô trống hiện `---`; nút X của `sd-date-range` xoá cả hai ngày (Builder 2026-10-30: *„Với table: khi những cell nào không có dữ liệu thì để dạng 3 gạch ngang "---". Với date range: khi nhấn nút X close/clear thì chỉ đang xoá giá trị Ngày đến thôi -> tôi cần khi nhấn X thì xoá cả ngày Từ đến ngày Đến.“*)

- **`sd-table`**: ô có nội dung vẽ ra rỗng (`null` / `undefined` / `""`, kể cả `transform` trả rỗng) hiện `---` (hằng
  `SD_TABLE_EMPTY_CELL`). Bỏ qua cột `raw` và cột không tiêu đề (cột tiện ích — mã trang cũ hay tự chèn cờ / nút vào). `0` và
  `false` là có dữ liệu. LỆCH THƯ VIỆN CÓ CHỦ Ý (thư viện để trống) — known-gaps; `html-to-angular.md` ghi cách làm bằng
  `transform`; `sd-data.md` mục Column types.
- **`sd-date-range`**: nút X (`cancel`) trước chỉ xoá chắc chắn khi không ô nào đang gõ dở — ô đang có con trỏ giữ nguyên chữ qua
  lần vẽ lại rồi lúc rời ô chốt lại chữ đó, nên một đầu ("Từ" hoặc "Đến") còn giá trị. Nay X xoá chữ trong cả hai ô trước khi đặt
  khoảng rỗng → cả "Từ" lẫn "Đến" về trống, sự kiện `sd-change` mang `{ from: null, to: null }`. Áp cho mọi nơi dùng: form,
  ô lọc theo cột của bảng, khung Bộ lọc.
- Kiểm: `sd-date-range` (gõ tay, chọn trên lịch, đang gõ ở "Từ" / ở "Đến" rồi bấm X → cả hai trống, rời ô không hiện lại);
  194 trang kit cũ chụp lại — chỉ thêm `---` ở 60 ô trống của 3 trang preview, không đổi gì khác; 110 trang `design-test` không
  thêm `---` mới (ô trống ở đó trang đã tự ghi `---` / `—`); 94 trang kit 0 lỗi JS, 57/57, 16 khung Bộ lọc lọc như trước.
- Bản vá: `TABLE-EMPTY-DATERANGE-X-2026-10-30.patch` (trong `prototype-kit-patches.zip`).

### Changed — bỏ tham chiếu Figma, component chỉ đối chiếu Core UI Catalog (Builder 2026-10-30: *„trong agents.md còn mô tả tham chiếu đến figma … Bỏ qua nhé, giờ chỉ đối chiếu component đến Core UI Catalog Anglular“*)

- AGENTS.md: gỡ dòng "Figma DS" (link file Figma OMEU Design System); thêm vào mục "Nguồn chuẩn": không đối chiếu component với
  Figma — các ghi chú "theo Figma" trong tài liệu cũ chỉ là nguồn gốc lịch sử của quy tắc bố cục, không phải chỗ tra số đo.
- `ai-instructions/build.md` (Năng lực 2) và README mục "Dành cho PD": bỏ "PD cung cấp Figma link" — component theo mục catalog
  (`reference/core-ui-catalog/`), ảnh / mô tả chỉ cho bố cục trang và pattern catalog không có; đổi hai prompt mẫu cho khớp.
- Giữ nguyên (không đổi hành vi): các quy tắc bố cục từng ghi nguồn "Figma" trong `sd-layout.md`, `generate-skeletons.md`,
  `sd-data.md`, `sd-interactive.md`; lịch sử trong known-gaps / CHANGELOG.

### Changed — catalog có sẵn trong bộ kit (Builder 2026-10-30 gửi lại thư mục kit đã đặt `reference/core-ui-catalog/`: *„Kiểm tra xem đã đúng chưa? Đúng thì từ giờ sẽ update tiếp trên folder này“*)

- Đã kiểm: thư mục Builder gửi đúng cấu trúc (`reference/core-ui-catalog/index.html`, không lồng cấp) và trùng từng file với kit
  + gói catalog. Từ nay đây là bản gốc để cập nhật → file zip của kit **có kèm catalog** (~6,6 MB). AGENTS / README /
  `reference/README.md` sửa chữ "phát hành riêng" thành "có sẵn trong kit; bản rời `core-ui-catalog-19.0.10.zip` khi cần gửi lại".
  Thư mục `__MACOSX/` trong zip Builder gửi là tệp phụ của macOS — không đưa vào kit.

### Changed — Core UI Catalog đọc từ bản lưu trong kit, không dùng link artifact (Builder 2026-10-30: *„Link artifact UI catalog cũ đang bị expired. Làm sao để AI luôn đọc được link đó mà không lo việc hết hạn?“* → *„để bộ catalog này ra một nơi riêng rồi trong Kit thì file AGENTS và tài liệu trỏ vào bản này dưới dạng link“*)

- Catalog (63 khối, 227 biến thể, chạy offline) phát hành **riêng**: `core-ui-catalog-19.0.10.zip` (1 MB) — giải nén ra thư mục
  `core-ui-catalog`, kéo vào `reference/` của kit → `reference/core-ui-catalog/index.html` (kèm `NGUON.md`: phiên bản, nguồn, không
  sửa). Zip của kit không tăng. (Builder hỏi lại cách đặt → zip đổi gốc thành thư mục `core-ui-catalog` để giải nén trên máy ra
  thẳng thư mục đó, hướng dẫn ghi từng bước.)
- AGENTS.md: link artifact (đã hết hạn) thay bằng link tương đối `reference/core-ui-catalog/index.html`, cách tra từng component
  (`#c-<id>`, `css/components/<id>.css`), và luật: không thấy thư mục → hỏi Builder, không mở lại link cũ / không đoán số đo.
  Cây thư mục, README mục Thiết lập (PD giải nén catalog vào kit), `RA-SOAT-2-CHIEU.md` trỏ cùng đường dẫn.
- Vì sao không dùng link web: link artifact có khoá chia sẻ hết hạn; agent khác hãng (Codex…) không đọc được claude.ai; công cụ
  đọc web của AI cắt / tóm tắt trang 1 MB nên không lấy được số đo chính xác. Đọc file trong thư mục đang mở thì AI nào cũng đọc đủ.

### Added / Changed — bộ lọc ngoài: menu "Thiết lập" chạy thật; nút đặt lại không xám (Builder 2026-10-23: *„1. phần Thiết lập bộ lọc bấm vào đang chưa hoạt động 2. Phần reset bộ lọc mặc định không có background xám -> hiện icon bình thường“*)

- **Menu "Thiết lập"** (nút bánh răng, `sd-components.js` `sdExtToggleMenu`): như `ExternalFilterComponent` của thư viện —
  `mat-menu.sd-custom-panel-filter-configuration` (240px, tối đa 550px cuộn), mỗi ô lọc một `button[mat-menu-item]` bọc
  `sd-checkbox` tên ô; bấm dòng = bật / tắt ô (menu vẫn mở); ô `required` khoá; đóng khi bấm ra ngoài / Esc; mở xuống dưới nút,
  thiếu chỗ bên phải thì canh mép phải. Cấu hình nhớ theo phiên trình duyệt (thư viện: cache 'session'). Khác thư viện: ô trong
  pattern mặc định hiện hết (thư viện chỉ hiện `defaultShowing`); tắt ô đang có giá trị → xoá giá trị + lọc lại. CSS menu chép từ
  khối Material menu của `sd-query-bar` (cùng theme), phạm vi pane riêng — cuối mục FILTER BAR của `components.css`.
- **Nút đặt lại** không còn bị khoá xám khi chưa lọc — luôn hiện icon thường; bấm khi chưa có giá trị thì không làm gì.
  LỆCH THƯ VIỆN CÓ CHỦ Ý (thư viện `[disabled]="!_filtered"`), ghi known-gaps.
- Kiểm: preview outgrid (mở menu, tắt / bật "Khu vực", tải lại trang vẫn nhớ, tắt "Danh mục" đang lọc → bảng về đủ dòng, Esc /
  bấm ngoài đóng menu), trang `quan-ly-bo-lenh/danh-sach` của `design-test` (menu chạy, khung không bị thu gọn khi bấm),
  16 khung Bộ lọc lọc như trước, 94 trang kit 0 lỗi JS, 57/57.
- Bản vá: `FILTER-CONFIG-2026-10-23.patch` (trong `prototype-kit-patches.zip`).

### Fixed — ô lọc của bộ lọc ngoài (filter-bar) có nhãn nổi như ô form thường (Builder 2026-10-23: *„Các field trong pattern table phần external đang không nhảy label lên giống component form field -> fix lại“*)

- Mã nguồn thư viện (`ExternalFilterComponent`, @sd-angular/core 19.0.10): mỗi ô lọc ngoài là `sd-input / sd-select / … [label]="item.title"`
  — tên ô là **nhãn nổi**: lúc trống nằm trong ô, focus / có giá trị / mở bảng chọn thì nổi lên viền. Đợt 2026-10-12 đọc ảnh chụp
  tĩnh của catalog thành "chỉ placeholder, không nhãn nổi" nên `pattern-loader.js` đổi `label` → placeholder và nhãn không bao giờ nổi.
- `normalizeFilterField` nay làm ngược lại: ô chỉ có `placeholder` → thêm `label` cùng chữ; `placeholder` = `label` (như thư viện);
  vẫn bỏ `size`, thêm `hideInlineError`. Khung có widget tự dựng (không phải toàn ô sd-*) giữ nguyên như cũ.
- Hệ quả đúng Core: ô có nhãn được `padding-top: 4px` (host `sd-has-label` của thư viện — chỗ cho nhãn nổi) → mỗi hàng ô lọc cao thêm
  4px so với trước. `sd-date-range` trong khung nay hiện tên ô (vd "Ngày tạo") thay vì "Từ – đến" khi trống.
- Liên kết lọc (`sd-components.js`): suy field theo nhãn trước rồi placeholder; nút đặt lại bắn `sd-change` trên các ô vừa xoá để mã
  trang tự lọc (trang cũ) cũng lọc lại — trang Treasury request (đọc `getAttribute('label')`) nay tự lọc lại được như bản gốc của trang,
  và đặt lại về đủ dòng; `phuong-an-dieu-nguon` đặt lại nay về đủ dòng (trước kẹt 9/13).
- Tài liệu: `generate-components.md` (Variant A), `patterns/filter-bar.js`, preview `browse-page-outgrid.html`; bài học ở `_memory/lessons.md`.
- Kiểm: preview outgrid (lúc nghỉ / focus / có giá trị / mở chọn nhiều — nhãn nổi), 16 khung Bộ lọc của `design-test` lọc như lần trước,
  94 trang kit 0 lỗi JS, 57/57.
- Bản vá: `FILTER-LABEL-2026-10-23.patch` (trong `prototype-kit-patches.zip`).

### Changed — giảm dung lượng kit: tách 119 bản vá ra khỏi bộ kit (Builder 2026-10-15: *„Hiện file prototype kit đang khá nặng? có giảm dung lượng đi được không? giảm xong có bị ảnh hưởng không?“*)

- `reviews/ds-mirror/*.patch` (119 tệp, 10,8 MB — 40% bộ kit giải nén, 30% tệp zip) chỉ là **lịch sử bản vá** để áp từng đợt
  cập nhật lên bản sao kit khác; không trang, component, công cụ hay hướng dẫn AI nào đọc tới. Nay tách sang
  `prototype-kit-patches.zip` (giữ nguyên đường dẫn `reviews/ds-mirror/…`, giải nén vào thư mục kit là về như cũ).
  Mọi dòng "Bản vá: `reviews/ds-mirror/<TÊN>.patch`" trong CHANGELOG trỏ vào tệp trong gói đó. Bản vá các đợt sau cũng
  nằm trong gói đó.
- Gỡ 2 tệp rác macOS `.DS_Store`.
- **Giữ nguyên** (đã soát, không giảm được mà không ảnh hưởng): `design-system/vendor/` (5 MB — pdf.js, CKEditor 5, ExcelJS,
  Chart.js, font của thư viện; đều bản min, không có tệp thừa, component cần để chạy offline), `sd-components.js` (không nén /
  minify — AI và người sửa kit phải đọc được chú thích), `design-system/preview/`, prototype mẫu `cam-nang-phan-quyen`, phần
  còn lại của `reviews/` (công cụ rà soát AGENTS nhắc tới, ảnh đối chiếu).
- Kết quả: kit giải nén 27 MB → 16 MB; zip 7,9 MB → ~5,5 MB. Không đổi tệp nào khác.

### Added — bộ lọc ngoài (filter-bar) LỌC THẬT bảng; lọc cột số theo Core (Builder 2026-10-15: *„select field trong External filter thì các giá trị trong table phía dưới apply theo. Hoặc khi search, filter trong header của table thì các giá trị trong table cũng lọc theo“* → *„Ok bạn làm đi“* — đưa vào kit chung)

- **Bộ lọc ngoài → `sd-table`** (`sd-components.js` mục "Bộ lọc ngoài → sd-table"): khung `data-pattern="filter-bar"` lọc bảng
  phía sau nó. Mỗi ô = một mục `externalFilters` của thư viện: `data-field` (field), thẻ (type), `data-operator`
  (defaultOperator); khung `data-for="<id bảng>"` (pattern truyền thuộc tính này). Luật so khớp = toán tử
  `SdConvertToPagingReq` của @sd-angular/core 19.0.10 (đọc từ mã nguồn thư viện): string chứa · number / values / boolean bằng ·
  values nhiều → một trong · daterange theo ngày. Nhịp như `ExternalFilterComponent`: ô chọn / ngày lọc ngay, ô chữ / số khi
  Enter; nút đặt lại xoá mọi ô + lọc cột, khoá khi trống. AND với lọc cột, về trang 1, ảnh "Không có kết quả phù hợp", chân
  bảng đếm đúng số dòng sau lọc (kể cả khi `total` là tổng giả). Chế độ server: không lọc tại chỗ — giá trị vào
  `items(filter)` ở `filter.rawExternalFilter` (tên khoá của thư viện).
  - **LỆCH CORE CÓ CHỦ Ý:** bảng `local` của thư viện không lọc theo externalFilters (chỉ server) — kit lọc tại chỗ để prototype
    tĩnh chạy được. Ghi known-gaps + `html-to-angular.md` (dev dùng `items` + `SdConvertToPagingReq`).
  - **Trang cũ chạy luôn, không sửa tay:** ô không có `data-field` → suy từ nhãn trùng tiêu đề cột; nhãn "Tìm kiếm / Từ khoá /
    Tìm …" → tìm mọi cột; mục "Tất cả" = không lọc; ô chọn không mục nào khớp dữ liệu cột (luật riêng của trang) → bỏ qua chứ
    không lọc ra bảng rỗng. Bảng trang cũ (`data-legacy-dom`): kit không bật / tắt nút đặt lại (giữ sự kiện mã trang tự gắn); ô
    trang đã sửa của dòng bị lọc ẩn vẫn giữ khi dòng hiện lại.
  - `migrate-prototype.mjs`: báo vào `_migrate-report.md` các ô của khung Bộ lọc chưa gắn được cột (kể cả ô chọn trùng tên
    cột mà mục không khớp dữ liệu) → khai `data-field`; luật riêng → thêm trường tính sẵn vào `data`.
- **Lọc theo cột (header)** — cột `number` nay khớp đúng số hoặc theo `>=` `<=` `>` `<` như `matchesColumnFilter` của thư viện
  (trước kit so chuỗi con: "25" khớp cả 1250).
- Tài liệu: `generate-components.md` mục filter-bar (bắt buộc `data-field`, luật riêng = trường tính sẵn), `sd-data.md` mục
  "Bộ lọc ngoài", `html-to-angular.md` dòng filter-bar, AGENTS Rule 10, preview `browse-page-outgrid.html` (đủ `data-field`,
  "Danh mục" cùng mã với cột, "Ngày tạo" thành `sd-date-range`, "Trạng thái" chọn nhiều).
- Kiểm: preview outgrid (chọn / chọn nhiều / tìm Enter / khoảng ngày / đặt lại / bảng rỗng), 16 khung Bộ lọc của `design-test`
  (ô chọn kit gắn được đều lọc đúng cột, 0 dòng sai; ô luật riêng bỏ qua + báo), 194 trang kit cũ chụp lại không đổi, 94 trang kit 0 lỗi JS, 57/57.
- Bản vá: `reviews/ds-mirror/FILTER-LINK-2026-10-15.patch`.

### Changed — hộp nhắc nâng cấp hiện trên MỌI trang công cụ còn đổi, ở mọi prototype (Builder 2026-10-15: *„phần này cần hiện ở mỗi trang có thay đổi của prototype. Lưu ý là với tất cả prototype khi gửi cho người khác dùng kit này chứ không chỉ prototype trong folder hiện tại“*)

- Hộp nhắc nay nhận trang **đúng theo luật của `migrate-prototype.mjs`** (công cụ còn đổi trang nào thì trang đó có hộp, công cụ bỏ
  qua thì không). Dấu hiệu nằm trong kit (`sd-components.js` + `components.css`), không phụ thuộc thư mục — prototype nào đặt vào kit
  cũng nhận.
  - Thêm dấu hiệu `sd-badge type="status"` và dấu hiệu nằm trong `<script>` nội tuyến (công cụ quét cả hai; trước hộp chỉ xem link
    Google Fonts + `slot` trong DOM).
  - Trang **đã nâng bằng bản công cụ cũ** (`<!-- kit-migrated vN -->`, N < 5): công cụ còn chạy các bước mới → hộp *"Trang nâng cấp
    bằng công cụ bản cũ (vN) — chưa theo kit hiện tại"*. Số so sánh `SD_MIGRATE_VERSION` (sd-components.js) phải bằng `VERSION` của
    công cụ — công cụ tự kiểm, lệch thì in `⚠`.
  - Trang **không nạp `sd-components.js`** (vd `prototypes/index.html` của kit cũ chỉ nạp CSS) trước không có hộp → nay hộp cùng hình
    vẽ bằng CSS (`components.css` cuối tệp). CSS không có nút đóng (bấm xuyên qua được).
- `migrate-prototype.mjs`: trang không có thẻ `<head>` nay vẫn được đóng dấu `kit-migrated` (ngay sau `<html>` / `<!doctype>`) —
  trước không đóng dấu → lần chạy sau nâng LẠI (đổi thang khoảng cách hai lần) và hộp nhắc không bao giờ tắt.
- Kiểm: prototype thật `design-test` 110 trang + bộ 194 trang kit cũ — mọi trang công cụ còn đổi đều có hộp (trước thiếu 3 trang
  index), sau khi nâng không trang nào còn hộp; 97 trang của kit không trang nào có hộp.
- Bản vá: `reviews/ds-mirror/NOTICE-ALL-2026-10-15.patch`.

### Changed — `sd-inform`: tiêu đề cùng màu chữ thân, không theo màu của loại — LỆCH CATALOG CÓ CHỦ Ý (Builder 2026-10-15: *„Tiêu đề trong inform đang để màu theo loại inform -> update lại theo màu của text. Chấp nhận khác core“*)

- `sd-tokens.css`: gỡ `.c-inform-title` khỏi 6 luật màu theo loại; `.c-inform-title` nay `color: var(--sd-black500)` (#212121), vẫn 14px/600.
  Viền, nền, icon giữ màu của loại như catalog. Lớp cũ `.alert.alert-X` (components.css) theo cùng quy tắc.
- Ghi lệch vào `sd-interactive.md` mục sd-inform, `generate-components.md`, known-gaps (kèm cách giữ hình này khi dịch sang Angular).
- Bản vá: `reviews/ds-mirror/INFORM-TITLE-2026-10-15.patch`.

### Changed — hộp nhắc "trang kit cũ chưa nâng" ghi câu để DÁN VÀO AI (Builder 2026-10-15: *„Ghi rõ dùm tôi lại chạy lệnh trên AI để người dùng kit biết nên paste câu trên vào AI. Gợi ý thêm là họ có thể yêu cầu AI chạy update hết các feature theo kit này thay vì chỉ từng feature“*)

- Hộp vàng góc phải dưới: *"Khoảng cách và component sẽ lệch Core cho tới khi nâng cấp. Muốn nâng cấp tất cả feature một lần thay vì
  từng feature: dán "Nâng cấp toàn bộ prototype theo kit mới" (AI chạy node ai-instructions/tools/migrate-prototype.mjs prototypes/ cho cả
  thư mục)."* Câu lệnh cho từng feature đã bỏ khỏi hộp (Builder: *„Bỏ câu "Dán câu sau vào AI đang mở thư mục kit … _migrate-report.md"“*).
- AGENTS → Session Commands thêm câu **"nâng cấp toàn bộ prototype theo kit mới"** (AI chạy công cụ cho `prototypes/`, đọc
  `_migrate-report.md`, tóm tắt cho Builder); `generate.md` Mode C 1b và README bước 2 ghi cùng câu đó.
- Bản vá: `reviews/ds-mirror/NOTICE-AI-2026-10-15.patch`.

### Added — đưa kit cho người khác áp vào prototype của họ: một lệnh + một báo cáo (Builder 2026-10-15: *„Tôi không muốn chỉ giải quyết trên file này, tôi muốn giờ làm sao để tôi đưa bộ kit này cho người khác thì họ cũng vẫn dùng được mà không gặp vấn đề“*)

- **Một lệnh cho cả thư mục**: `node ai-instructions/tools/migrate-prototype.mjs prototypes/` nay quét **đệ quy** mọi trang (bỏ
  `_pre-migrate/`, thư mục ẩn, `design-system/`). Trước chỉ lấy file ngay trong thư mục — chạy `prototypes/` là chỉ nâng `index.html`.
  Kiểm: chạy một lần trên design-test ra đúng từng byte như chạy từng feature.
- **`prototypes/_migrate-report.md`** (công cụ tự viết): mọi dòng `!` theo từng trang + mục **"Mã dùng chung bám vào DOM bên trong
  component kit cũ"** — công cụ quét JS / CSS trong trang và file `.js` / `.css` cục bộ trang nạp, tìm selector vào ruột component cũ
  (`.sd-dropdown-item`, `input.sd-input`, `.sd-form-field`, `.c-checkbox-input`, ô lọc / chân phân trang sd-table cũ, đầu sd-section cũ),
  báo file + dòng + cách viết theo API. Không tự sửa (viết lại logic trang là việc của người dựng — không chắc thì không sửa).
  design-test: 56 file dùng chung bị báo (41 JS · 15 CSS, mỗi vai một bản sao — multi-filter.js, table-filter.js, du-lieu-chu-form.js, ds-gaps.css…).
- **AGENTS Rule 21 — không bám vào DOM bên trong `sd-*`**: JS / CSS của trang chỉ dùng thuộc tính / sự kiện / method công khai, không
  đếm ô bảng theo vị trí. Đây là nguyên nhân gốc của các lỗi trên prototype thật; giữ rule thì lần đồng bộ catalog sau không vỡ lại.
- **README → "Cập nhật toolkit — và áp kit vào prototype có sẵn"** viết lại thành 4 bước (thay file kit giữ `prototypes/` · chạy một lệnh ·
  đọc `_migrate-report.md` · mở trang kiểm, hộp vàng = chưa nâng). Bản cũ ghi *"Các trang prototype hiện có không cần sửa"* — sai từ
  2026-10-13, chính là đường dẫn tới các lỗi Builder gặp. Yêu cầu Node.js ghi thêm cho việc nâng trang.
- Bản vá: `reviews/ds-mirror/KIT-HANDOFF-2026-10-15.patch`.

### Fixed — chạy trên prototype THẬT của Builder (`design-test.zip`, 110 trang, 4 vai): cột Mã biến mất, dòng lệch dữ liệu, inform warning lệch Core (Builder 2026-10-15: *„đây là mục prototype thật đang bị các lỗi layout khi áp dụng kit mới“*)

- **Cách tìm**: dựng lại bản gốc từ `_pre-migrate/` (trang Builder đã nâng bằng công cụ v4), mở từng trang ba bản (kit 12/10 · kit
  Builder đang dùng · kit mới + công cụ v5), so chữ trên màn hình theo component + **ghi lại mọi selector JS của trang** (querySelector /
  closest) và số phần tử tìm được ở bản cũ / bản mới → ra đúng móc DOM nào gãy. 88 trang (bỏ trang nháp `_*`, `__probe*`).
- **Nguyên nhân cột Mã biến mất / dòng lệch (Danh sách bộ lệnh…)**: trang cũ ĐẾM Ô theo vị trí trên DOM của kit cũ —
  `.table-hide-seq sd-table td.c-td:nth-child(2){display:none}` (ẩn cột "#"), `cells[7].innerHTML = statusHtml(…)`, `tbody tr` thứ i =
  dòng dữ liệu thứ i, tự cắt trang / ẩn dòng bằng JS. Kit mới theo catalog bỏ cột "#" và chèn `tr.c-detail-row` sau mỗi dòng → lệch một
  ô / một dòng: cột Mã bị CSS ẩn, ô Mục đích bị ghi icon cờ, "false/true" hiện ở cột cờ, trạng thái lấy nhầm dòng, chữ "han" rơi ra.
  **Sửa**: chế độ tương thích `sd-table[data-legacy-dom]` (công cụ v5 gắn lên mọi sd-table của trang cũ; `legacy-shim.js` gắn cho bảng
  JS tạo lúc chạy): giữ cột "#" như kit cũ · không chèn `tr.c-detail-row` (đường kẻ dòng chuyển sang ô, hình như cũ) · ô chọn mang lại
  lớp cũ (`c-th`/`c-td`, `.sd-table-row-check`/`.sd-table-check-all`) · vẽ lại khi chọn dòng / sắp xếp mà dữ liệu chưa đổi thì giữ ô trang
  đã tự sửa (kit cũ không vẽ lại khi chọn dòng) · ô trang tự tick bằng JS được nhận · không cắt trang phía client (kit cũ vẽ hết dòng,
  trang tự cắt). Ô / tiêu đề / chân bảng vẫn vẽ theo catalog. Bảng `<table>` tĩnh công cụ đổi sang sd-table mang `no-index`.
- **Popup lịch nằm trong thẻ một nhịp sau khi vẽ** (`sd-date` / `sd-date-range` / `sd-datetime` / `sd-chip-calendar` / `sd-autocomplete`):
  khối lịch chỉ được tách ra overlay khi MutationObserver chạy (bất đồng bộ) → JS chạy ngay sau khi bảng vẽ đếm `sd-table tbody tr`
  trúng 5 hàng tuần của ô lọc ngày trong tiêu đề (Phân cấp danh mục: số "1.1" gắn nhầm dòng). Nay tách ngay khi host vẽ lại bằng innerHTML.
- **Inform warning lệch Core (Chỉnh sửa Treasury request)**: hộp "đã từ chối…" dựng bằng JS (`banner.className = 'alert alert-warning'`
  + innerHTML) — công cụ không đổi được markup trong JS, hộp vẽ theo CSS `.alert` CŨ của kit (chữ cam, icon viền). **Sửa**: lớp `.alert` /
  `.alert-info|success|warning|error|danger|primary` (lớp cũ, trang mới không dùng) nay vẽ Y HÌNH `sd-inform` catalog — viền + nền màu chủ
  đề, icon trạng thái đặc 20px (icon viền cũ đổi bằng `::before`), dòng đầu là tiêu đề 14/600 màu chủ đề, thân 14/20 #212121, đệm
  12px 16px. Đo cạnh `<sd-inform color="warning" title description>`: trùng.
- **Nút mất** (`type="primary"` / `type="secondary"` — "Lưu", "Đẩy ERP"): kit cũ vẽ như `light`, thư viện không vẽ type lạ → công cụ đổi
  `type` lạ thành `light` (đúng hình cũ).
- **Kết quả trên design-test**: sau khi nâng, không còn chữ / nút nào mất, không lỗi JS; chênh lệch còn lại là theo Core (helperText thành
  icon (i), nhãn ô hiện trong khung, nút quay lại chỉ icon, `data-cancel-label="Thoát"` trang khai nay được tôn trọng).
- **CÒN LẠI — mã riêng của trang dựa vào DOM bên trong component cũ** (kit không thể giả lập mà vẫn theo Core; ghi known-gaps):
  `multi-filter.js` (`.sd-dropdown-item`, `input.sd-input` — biến sd-select thành chọn nhiều), `table-filter.js` (`th.c-has-filter
  .c-th-filter` — lọc trên tiêu đề; kit mới có lọc thật nên phần này tự thôi chạy), `treasury-request.js` / `danh-sach.js`
  (`.sd-form-field`), `tr-table-bulk.js` (`.c-checkbox-input`), `theo-doi.html` (chờ `.sd-dropdown-item` mới chạy lọc + phân trang
  riêng → không chạy), chân bảng tự điều khiển (`.c-paginator-center .T12M`, `aria-label="Trang đầu"`). Hình không vỡ, nhưng các bộ lọc
  / phân trang tự viết đó không còn tác dụng.
- **Trang xuất tự chứa kit** (export.md — không nạp `design-system/`): công cụ nay bỏ qua (trước sửa vào chính mã kit nhúng →
  `<sd-textarea>` đệ quy vô hạn ở `danh-muc-du-lieu-chu.html`). Áp kit mới không ảnh hưởng trang loại này.
- Kiểm tra: kit 94 trang 0 lỗi JS · 13 kịch bản tương tác PASS · bài so 193 trang mẫu không lùi · design-test 88 trang 0 lỗi JS.
- Bản vá: `reviews/ds-mirror/LEGACY-DOM-2026-10-15.patch`.

### Fixed — áp kit vào prototype cũ: không lệch / vỡ (Builder 2026-10-15: *„giờ tôi cần áp dụng kit này thì các file đã có trong folder prototype không bị lệch/vỡ“* — sau hai lỗi: *„inform warning thì lệch core“*, *„Các cột Mã trong một số trang bị biến mất và lỗi layout“*)

- **Cách tìm**: bài so tự động — mỗi trang dựng bằng kit 12/10 mở 3 lần (kit cũ · kit mới chưa nâng · kit mới đã nâng), so chữ hiện trên
  màn hình theo TỪNG component, kích thước, lỗi JS. Bộ trang: 29 trang cẩm nang gốc, 59 + 8 trang preview cũ, 92 trang dựng từ mọi ví dụ HTML
  trong tài liệu cũ, 2 trang mẫu kiểu AI tự viết (có đủ hai lỗi Builder gặp). 193 trang.
- **Công cụ nâng trang làm hỏng (`migrate-prototype.mjs` → v5)**:
  - **Bảng JS đổ dòng bị đổi thành `sd-table` cố định** (`<table>…<tbody id="x"></tbody>` — JS ghi `#x.innerHTML`): mất id → JS không ghi được,
    bảng trống / cột "biến mất" (chi-tiet-workitem mất 128 chữ). Nay chỉ đổi bảng thật sự tĩnh: không id bên trong, không lớp JS dùng làm móc,
    không ô nhập / nút / onclick, tiêu đề một hàng, có sẵn dòng. Lớp của trang có luật nhắm vào ô (`.x td`) không gắn lên `sd-table`.
  - **Nhãn mất**: `<label for>` của `<select>` / ô nhập bị ẩn (`display:none`, `[hidden]`, lớp ẩn — chỗ JS giữ trạng thái) bị gộp vào thẻ ẩn. Ô ẩn nay giữ nguyên.
  - **Ô chọn tràn đè cột bên cạnh**: `min-width` cứng (vd 29ch) trên `sd-select` trong ô lưới hẹp. Nay ghi `data-legacy-minw`, `legacy-shim.js` chỉ
    áp trong hàng flex (nơi sd-* co về ~0). Mũi tên tự vẽ cạnh `<select>` cũ được bỏ (khỏi hai mũi tên).
  - **Header lộ `#{{RECORD_ID}} {{STATUS}} {{SUB_TITLE}}`**: header viết tay theo template cũ có markup để sẵn trong `<!-- … -->`; công cụ bốc cả
    phần chú thích. Nay bỏ qua chú thích (giữ nguyên văn). Cùng sửa cho modal / drawer / card (`pickPart`).
  - **Sửa nhầm nội dung**: bước reset chèn `data-legacy-reset` vào HTML của `sd-mini-editor` (lộ khi xuất nội dung); chữ `class="mb-2"` trong
    `<code>` bị đổi. Nay nội dung `<pre>` / `<code>` / `<xmp>` / `sd-mini-editor` / `sd-editor` / `sd-document-builder` / `sd-code-editor` /
    `[contenteditable]` được cất ra trước khi nâng, trả lại nguyên văn.
  - **Badge trạng thái mất chữ**: `type="status" status="pending"` không có `title` — kit cũ hiện "Pending", bản đổi chỉ còn icon. Nay giữ chữ đó.
- **Hộp cảnh báo tô bằng lớp CSS của trang** (`.reject-banner{background:var(--color-warning-50)…}` + icon) — đúng hộp warning Builder chụp — trước
  không nhận (chỉ nhận style viết thẳng trên thẻ) → nay đổi sang `<sd-inform>` khi tên lớp có nghĩa thông báo (alert / banner / notice / warning /
  reject / reason / hint / note…) và có icon hoặc viền; lớp tô hộp không gắn lên sd-inform. Nhận thêm nền `-100`. Hộp mà JS ghi chữ vào, có id /
  nút bên trong, hoặc dựng bằng JS → vẫn chỉ báo `!` (không chắc → không đổi).
- **Kit (bí danh tương thích ngược — Rule 18 ngoại lệ 3, hình ra là component catalog)**:
  - `sd-badge type="status" status="…"` (gỡ 2026-10-13) dựng bằng JS mà công cụ không với tới → trước rơi về **chấm tròn xám không chữ** (đúng
    "chấm đen" trong ảnh Danh sách bộ lệnh). Nay vẽ như bản đã nâng: badge icon theo STATUS_MAP + chữ.
  - `<sd-scorecard>` (gỡ 2026-10-12) → trước trống trơn, mất số liệu. Nay vẽ bằng `bpm-filter-scorecard` / `bpm-kpi-card` (`interactive="false"`),
    giữ `active`, sự kiện `sd-scorecard-click`; `unit` nối sau `value`.
- **Trang kit cũ CHƯA nâng** (có link Google Fonts Roboto / `slot="header-*"`, không có dấu `kit-migrated`): góc phải dưới hiện `sd-inform` warning
  nhắc chạy công cụ (đóng được; không hiện ở `memory.html` / `CHANGELOG.html`).
- **Trang đã nâng bằng bản công cụ cũ (v4)**: chạy lại là nâng tiếp (min-width → `data-legacy-minw`, hộp cảnh báo tô bằng lớp); id của bản gốc
  mà JS dùng tới nay mất → báo `!`. Cờ mới **`--redo`**: nâng lại từ `_pre-migrate/` (bản trước mọi lần nâng) — kết quả trùng nâng mới từ đầu (kiểm 30/30
  trang); bản đang có chép sang `_pre-migrate/redo-<ngày>/`.
- **Còn khác kit cũ, CÓ CHỦ Ý (theo Core, không phải vỡ)**: cột `#` của sd-table (catalog không có) · `helperText` thành icon (i) cạnh nhãn ·
  dòng phân trang "1-20/156", "Export", "Thiết lập" · nút quay lại chỉ icon · `sd-section avatar` (báo `!`).
- **Kiểm tra**: kit 94 trang 0 lỗi JS; 13 kịch bản tương tác kit đều PASS; 29 trang cẩm nang nâng: cấu trúc thẻ không lệch, modal / drawer mở đóng
  đúng; trang mẫu AI: select / input / toggle / modal / drawer / tab / JS sinh nút đều chạy; bài so 193 trang: sau khi nâng không còn chữ nào mất
  do công cụ (chỉ còn các khác biệt theo Core ở trên).
- Bản vá: `reviews/ds-mirror/LEGACY-SAFE-2026-10-15.patch`.

### Added — `migrate-prototype.mjs` v4: đổi MỌI markup tự dựng sang component Core (Builder 2026-10-14: *„giờ tôi cần tất cả các component phải đổi được vì tôi cần đưa bộ prototype kit này cho những người khác dùng nữa. Bộ sẽ apply được cho các prototype cũ của họ“* — chọn *„Đổi hết, kể cả bảng/modal“*, *„Đổi sang tên Core“*)

- **`ai-instructions/tools/lib/components.mjs`** (+ `lib/html-lite.mjs`: đọc HTML trên chuỗi nguồn, phần không đổi giữ nguyên từng ký tự;
  hiểu cả markup trong chuỗi JS, đoán đúng dấu nháy của chuỗi). Tự đổi: nút `.btn*` / `<button>` trần → `sd-button` · `span.badge` → `sd-badge` ·
  `<input>` text / number / date / datetime-local (+ `<label for>` / `<label>` bọc, `datalist` → `sd-autocomplete`) · `<select>` · `<textarea>` ·
  checkbox / radio / `role=switch` / `button.toggle` · `<table>` tĩnh → `sd-table` · modal / drawer tự dựng → `sd-modal` / `sd-side-drawer` (tiêu đề,
  phụ đề có id → `[sdHeaderLeft]`, nút trên đầu → `[sdHeaderRight]`, chân → `[sdFooter]`) · thanh tab + khối nội dung → `sd-tab-group` ·
  `.card` / `.form-card` / `.detail-section` → `sd-section` · `.detail-info-item` → `sd-section-item` · header viết tay → khung header `sd-page` ·
  tên cũ của kit → tên Core (`sd-inform type/dismissible/cta`, `collapsable`, `sd-button type="text"`, `slot="header-*|footer"`).
- **`design-system/core/js/legacy-shim.js`** (chỉ trang đã nâng nạp, tự gắn): JS cũ chạy tiếp trên component mới — `change` cho sd-select / sd-date…,
  `el.disabled` / `el.focus()`, mở / đóng modal & drawer bằng `style.display` / lớp `open|show|active` / `hidden`, onclick nút X cũ khi đóng bằng
  component, lớp `active` của toggle, onclick nút tab khi chọn tab, `<select>` có option dựng bằng JS (giữ làm nguồn, vẽ `sd-select` thay hình).
  `legacy-reset.css` thêm: bỏ hình lớp trang trên ô đã đổi (`data-legacy-ctl`), host modal / drawer, select gốc đã thay.
- **An toàn**: widget riêng của trang (nút có CSS trang — hàng cây, thẻ chọn…) giữ nguyên, báo; JS dùng thứ component không có (`.innerHTML`
  của nút, `.select()`…) → không đổi, báo; `<script>` nào vốn chạy mà hỏng cú pháp sau khi đổi → đổi lại chỉ HTML tĩnh. Cờ mới `--components`
  (chỉ bước này, chạy được trên trang mới). Trang đã nâng v1–v3 chạy lại là được nâng tiếp.
- **Kiểm tra**: 29 trang cẩm nang bản 2026-10-12 (150+ component đổi: 43 select + 26 select dựng bằng JS, 33 ô nhập, 16 ô ngày, 12 checkbox,
  7 bảng, 6 modal, 3 drawer…) + 67 trang preview cũ + một trang mẫu đủ mọi kiểu tự dựng: 0 lỗi JS, cấu trúc thẻ không lệch, kịch bản mở / đóng
  modal / drawer bằng JS cũ và bằng nút X, chọn tab, đổi select (cả select dựng bằng JS), toggle, khoá nút, nút sinh bằng JS — đều chạy.
- **`ai-instructions/migrate-components.md`** (MỚI): bảng đổi từng loại + cách sửa tay từng dòng `!` + ghi chú dịch sang Angular.
- **Kit**: `chi-tiet-workitem` (hộp phiên bản), `danh-sach-workitem` (Clone, Nhập nguồn) → `sd-modal` + `open()` / `close()` (không dùng shim);
  `tra-cuu-cam-nang-v2`, `uy-quyen-noi-bo`: `slot="footer"` → `sdFooter`. **Sửa lỗi kit**: overlay của `sd-modal` z 100 → ô dính của sd-table (z 103)
  nổi trên nền mờ / hộp — nay 1250 (trên khay drawer, dưới overlay dùng chung ở body). Tài liệu: `generate.md` (Mode C 1b, bước 10 tự kiểm
  `--components --dry`), AGENTS (Rule 15, cây thư mục), `export.md`, `html-to-angular.md` (bỏ `data-legacy-*`).
- Bản vá: `reviews/ds-mirror/MIGRATE-COMPONENTS-2026-10-14.patch`.

### Fixed — dải thông báo (inform) chưa khớp Core khi sinh giao diện (Builder 2026-10-14: *„Khi lên giao diện UI inform đang chưa khớp với Core UI“*)

- **Nguyên nhân**: `sd-inform` của kit đã khớp catalog `#c-inform` (đo lại: viền + nền màu chủ đề, icon đặc 20px, tiêu đề 14px/600 màu chủ đề, thân
  14px #212121, đệm 12px 16px, gap 12px — trùng từng giá trị). Khối trong ảnh Builder gửi là **div tự dựng**: icon viền, thân chữ cam, viền nhạt,
  đệm lệch. AI chép kiểu đó từ chính prototype mẫu trong kit — 8 trang cẩm nang còn dải báo tự dựng (`div.rounded-8.flex.gap-12` +
  `background:var(--color-*-50)`), tài liệu chỉ cấm dạng `div.alert`.
- **Prototype kit**: 10 dải → `<sd-inform>` (chi-tiet-position, lich-su-sync, sua-position, tao-position, danh-sach-position ×2, sua-workitem ×2,
  tao-workitem ×2) + `.request-banner` của drawer chi tiết `uy-quyen-noi-bo` (gỡ CSS tự viết). Thân là `description` chữ thuần như Core (thư viện không
  nhận HTML trong thân — bỏ `<strong>`/`<br>`); `sua-position` đổi chữ bằng `setAttribute('description', …)`. Giữ nguyên: khối trống "Chưa cấu hình
  ApprovalTier" (có nút, căn giữa — là trạng thái trống, không phải dải báo) và thẻ đếm của `quan-ly-cam-nang`.
- **Tài liệu**: `generate-components.md` thêm đúng dạng sai hay gặp (div tô màu + icon) vào bảng ❌/✅ kèm số đo Core; `generate-skeletons.md` mục 10;
  `sd-interactive.md` ví dụ dải "bị từ chối / trả về"; `generate.md` bước 10 tự kiểm.
- **`migrate-prototype.mjs` v3**: bước 12 tự đổi khối thông báo tự dựng (`div` tô `--color-X-50` có viền / icon, `div.alert.alert-X`) → `<sd-inform>`
  (giữ id, lớp lề, ẩn/hiện, margin inline; icon viền mặc định → icon Core); có nút / ô nhập / id bên trong thì chỉ báo `!`.
  Cờ mới `--inform`: CHỈ làm bước này, chạy được cả trên trang mới (không đụng gì khác). Trang đã nâng v1 / v2 được nâng tiếp.
- Bản vá: `reviews/ds-mirror/INFORM-CORE-2026-10-14.patch`.

### Fixed — `migrate-prototype.mjs` v2: còn lệch khoảng cách trên các prototype cũ khác (Builder 2026-10-14: *„khi áp vào các prototype cũ còn đang bị lỗi spacing“* — *„các prototype khác chứ không phải prototype trong folder hiện tại“*)

- **Đo thay vì đoán**: dựng từng trang cũ bằng kit cũ và bằng kit mới (sau khi nâng), so `getComputedStyle` (margin / padding / gap) của
  **mọi thẻ do trang viết** — 29 trang cẩm nang + 67 trang preview cũ + một trang mẫu cố tình viết kiểu AI hay viết (lớp Tailwind, CSS trang đè lớp
  tiện ích, inline style). Bản v1 chỉ khớp ở bộ cẩm nang; trang mẫu còn **60 chỗ lệch** → v2: **0**. Bản v1 đã chạy rồi thì chạy lại là đủ (tự nâng tiếp).
- **Ba nguồn lệch v1 chưa xử lý**, đều do tiện ích sd-core khác tiện ích kit cũ:
  1. **Lớp "chết" sống lại** — kit cũ chỉ có ~225 lớp tiện ích; `p-3`, `my-4`, `ml-2`, `mb-5`, `px-6`, `py-3`, `overflow-hidden`… trước KHÔNG có tác dụng,
     nay sd-core (~4.600 lớp) cho nghĩa px. → gỡ khỏi `class="…"` (giữ lớp trang tự định nghĩa hoặc JS dùng làm móc), in danh sách đã gỡ.
     Đúng cách đợt dọn prototype 2026-10-13 đã làm cho kit ("giữ hình").
  2. **!important** — tiện ích kit cũ không `!important` nên inline style và CSS của trang đè được; sd-core thì có. → inline cùng thuộc tính: thêm
     `!important` vào khai báo inline · luật `.lớp{…}` của trang phủ hết thuộc tính: bỏ lớp tiện ích · phủ một phần lớp m/p: tách theo cạnh
     (`p-16` + `padding-left:0` → `pt-16 pr-16 pb-16`) · trang tự định nghĩa lớp trùng tên (`.p-3{padding:12px}`): thêm `!important` vào luật đó
     (trừ lớp kit cũ vốn đã !important như `text-primary`) · `legacy-reset.css`: khối `d-flex` ẩn bằng `style.display='none'` lại ẩn được.
  3. **Ô nhập trong bảng tự dựng** — ô sd-* trong `<td>` (và ô tìm "Tìm…" không nhãn) chừa 20px vạch lỗi làm dòng bảng cao vọt → `hideInlineError`
     (đúng quy tắc kit cho ô bảng / hàng công cụ).
- **Form giữ 20px dưới mỗi ô như Core** (Builder chọn *„Theo Core“*) — form trang cũ thưa hơn bản cũ ~20px mỗi hàng ô, đúng như trang kit.
- Dấu `kit-migrated v2`; trang mang dấu v1 được nâng tiếp các bước mới, KHÔNG đổi thang khoảng cách lần hai; bản gốc giữ ở `_pre-migrate/`, bản v1
  ở `_pre-migrate/v1/`. Đường dẫn CSS kit nhận cả `core/styles/` không có tiền tố `design-system/`.
- Bản vá: `reviews/ds-mirror/MIGRATE-SPACING-2026-10-14.patch`.

### Added — nâng prototype dựng bằng kit cũ lên kit hiện tại (Builder 2026-10-14: *„các prototypes khác khi áp kit này vào vẫn bị lỗi“*)

- **Nguyên nhân** (đo trên 29 trang cẩm nang phân quyền bản 2026-10-12 + design-system hiện tại): kit đã đổi nền theo Core UI nhưng trang cũ vẫn
  viết theo luật cũ. Năm chỗ vỡ chính: (1) reset `*{margin:0;padding:0}` → reboot sd-core (p lề 16px, ul thụt 40px, label lề 8px, nút trần có đệm);
  (2) thang khoảng cách Tailwind ×4 → pixel (`mb-3` từ 12px còn 3px); (3) `slot="header-right"` của sd-section đã gỡ → nút "Nhân bản / Xoá Luồng"
  rơi vào thân card; (4) `sd-badge type="status"` đã gỡ; (5) cột số của sd-table nay 2 số lẻ như catalog. Thêm: `div.sd-form-field` bọc ô sd-* ra
  hai khung chồng nhau, `sd-button href` không chạy, chữ trong `<sd-button>` không hiện.
- **`ai-instructions/tools/migrate-prototype.mjs`** (Node thuần): `node ai-instructions/tools/migrate-prototype.mjs prototypes/<feature>/ [--dry]`.
  Tự đổi: 20 lớp khoảng cách cũ → lớp px cùng số đo (cả trong chuỗi JS) · gắn `data-legacy-reset` lên thẻ trang tự viết + nạp `legacy-reset.css` ·
  badge status → `color` + `icon` theo STATUS_MAP · `slot="header-right|left"` → thêm `sdHeaderRight|Left` (giữ `slot`) · chữ trong sd-button → `title` ·
  `sd-button href` → `onclick` · cột `number` chưa khai precision → `precision: 0`. Báo `!` (không tự sửa, kèm cách sửa): sd-button-item, sd-scorecard,
  màu black / type lạ của sd-button, avatar của sd-section, thuộc tính đã gỡ của sd-input / sd-checkbox / sd-date…, lớp site-tab*, header viết tay,
  `type="tag"`, `slot="footer"`. Bản gốc chép sang `_pre-migrate/`; dấu `<!-- kit-migrated … -->` để chạy lại không đổi lần hai; trang có lớp kit mới thì bỏ qua.
- **`design-system/core/styles/legacy-reset.css`** — chỉ trang đã nâng nạp. `tag:where([data-legacy-reset])` = độ ưu tiên (0,0,1): thắng reboot,
  thua mọi luật có lớp của trang — đúng vị trí `*{}` cũ, và chỉ chạm thẻ trang viết (không vào ruột `sd-*`). Kèm luật bỏ khung của `div.sd-form-field`.
- **Kiểm tra**: 29/29 trang nâng, 0 lỗi JS, chạy lại bỏ qua cả 29; ảnh so với bản 2026-10-12 — hết dãn chữ / thụt danh sách / mất khoảng cách / mất nút
  header card; phần còn lệch là kích thước component theo Core (ô nhập + 20px dưới mỗi ô, header có nút quay lại, textarea cao hơn). Trang trong kit không đổi
  (không trang nào nạp `legacy-reset.css`).
- **Tài liệu**: `generate.md` Mode C bước 1b, AGENTS Rule 15 + cây thư mục, `export.md` (inline `legacy-reset.css` cho trang đã nâng),
  `generate-skeletons.md` (footer side-drawer `sdFooter` như catalog thay `slot="footer"`).
- Bản vá: `reviews/ds-mirror/MIGRATE-PROTOTYPE-2026-10-14.patch`.

### Fixed — header trang vỡ khi AI tự viết header (Builder 2026-10-14: *„Header page đang bị lỗi khi gen giao diện prototype“*)

- **Nguyên nhân** (dựng lại đúng ảnh Builder gửi): trang tạo nhiều bước ("Lập Treasury request" — Thoát · Tiếp tục →) không có biến thể
  page-header nào diễn đạt được, nên AI tự viết markup kiểu cũ `div.page-header > .page-header-content > h1.page-title + .page-header-actions`.
  Từ khi header theo `sd-page` (2026-10-14) các lớp móc đó không còn CSS → tiêu đề là `h1` 40px của reboot, nút rơi xuống dòng, mất nền trắng.
  Thêm một đường vỡ thứ hai: `data-variant` gõ sai (`wizard`, `stepper`…) làm pattern-loader bỏ qua → trang **mất hẳn** header.
- **Sửa**:
  - Pattern `page-header` (edit / add) thêm `data-cancel-label` (chỉ Bỏ qua · Thoát · Quay lại — Rule 16) và `data-primary-suffix-icon` (icon đuôi nút
    chính) — trang nhiều bước viết được bằng pattern, không cần tự viết header.
  - pattern-loader: biến thể lạ quy về `add` / `read` / `browse` (bảng bí danh) + cảnh báo console, không còn bỏ trống.
  - layout.css: lưới an toàn cho header viết tay (chỉ khi KHÔNG có `.c-page-header`) — vẽ lại đúng hình `sd-page` (nền trắng + bóng, hàng p-16
    giãn hai đầu, tiêu đề T20M, mã T20M primary, mô tả T14R). Header do pattern dựng không đổi (ảnh 96 trang so trước / sau: không lệch).
  - `generate-components.md`: ví dụ trang tạo nhiều bước + nhắc lại Rule 10; preview page-header + `html-to-angular.md`: hai thuộc tính mới.
- Bản vá: `reviews/ds-mirror/PAGE-HEADER-WIZARD-2026-10-14.patch`.

### Changed — badge trạng thái lifecycle đồng bộ kiểu `icon` (Builder 2026-10-14: *„Tôi muốn các trạng thái đồng bộ lại dạng UI dạng icon“*)

- **STATUS_MAP +5 khoá (PD duyệt)**: `draft` Nháp (`secondary`, `edit_note`) · `upcoming` Sắp hiệu lực (`info`, `update`) · `expired` Hết hiệu lực
  (`secondary`, `event_busy`) · `unpublished` Ngưng phát hành (`secondary`, `unpublished`) · `partial` Một phần (`warning`, `incomplete_circle`).
  Màu hai trạng thái từng lệch giữa các màn của cùng feature nay thống nhất: Sắp hiệu lực = info, Hết hiệu lực = secondary.
- **Page-header**: badge `data-badge-status` nay kiểu icon (trước `round` như portal-template — lệch có chủ ý, known-gaps).
- **Prototype**: 12 badge trạng thái tĩnh + 2 drawer (`stat-status`) + 4 cột `useBadge` (danh-sach-workitem, quan-ly-cam-nang) đổi sang kiểu icon theo
  STATUS_MAP; `uy-quyen-noi-bo` dùng khoá `upcoming` / `expired` (trước `pending` / `deactivated`); cây Đầu việc của `quan-ly-cam-nang` đổi màu icon
  theo bảng tra. **Giữ `round`**: nhãn phân loại (SAP HCM / Manual, Cấp 2, vai trò, số bước), cột Có / Không, cột `boolean`.
- **`sd-table`**: cột `type:"status"` vẽ đúng như thư viện vẽ `useBadge → { type:'icon', color, icon, title }` — **không `fontSet`** (ô bảng thư viện không
  nhận) nên icon trong bảng là bộ đặc.
- **Preview**: Badge (bảng tra 22 trạng thái, ghi chú ô bảng), page-header, side-drawer, tooltip; pattern browse-page / table: "Nháp" dùng khoá `draft`.
- **Tài liệu**: `html-to-angular.md` (cột `status` → `useBadge … type: 'icon'` — sửa lỗi cũ ghi `round`; header bỏ `type="round"`), `sd-data.md`,
  `generate-components.md`, `generate-skeletons.md`, `sd-layout.md`, `sd-interactive.md` (ví dụ `round` đổi sang nhãn phân loại), `_dev-spec.md` mục B4
  (màu + icon từng trạng thái).
- **Kiểm**: 94 trang không lỗi JS; bộ kịch bản prototype qua (3 kịch bản sửa cách đọc chữ badge — ô kiểu icon có chữ ligature); đối chiếu catalog badge /
  table / tooltip / side-drawer không đổi. Bản vá: `reviews/ds-mirror/STATUS-BADGE-ICON-2026-10-14.patch`.

### Docs — rà bảng dịch HTML → Angular và `_dev-spec.md` sau vòng lịch / bảng (Builder 2026-10-14: *„Đã update các file về bảng mapping và _dev-spec.md chưa?“*)

- `html-to-angular-api.md` + `kit-api.json`: sinh lại từ mã hiện tại — attribute / sự kiện của mọi `sd-*` **không đổi** (vòng vừa rồi chỉ đổi DOM
  bên trong); bảng chỉ đổi thứ tự một dòng sự kiện `sd-table-command`.
- `html-to-angular.md` mục 7 "Chỗ dễ sai": thêm 2 ý — móc DOM bên trong `sd-*` của JS demo không chép sang Angular (dùng `selector.onSelect`,
  `commands[].click`, `[(model)]`); phần kit vẽ thay thư viện (menu ⋮ của bảng, nút huỷ "Bỏ qua" trong lịch `sd-datetime`) thì Angular sẽ ra hình
  của thư viện.
- `_dev-spec.md` (cam-nang-phan-quyen): không cần sửa — `spec-scan` trang `danh-sach-workitem.html` trước / sau chỉ khác số dòng JS (+1 dòng chú
  thích); spec ghi hành vi, không ghi DOM.

### Changed — `sd-table`: dòng / ô / chân bảng dựng đúng DOM mat-table của catalog (Builder 2026-10-14: *„Cần bạn quyết -> tiếp tục làm cả 3 mục“* — mục 2)

- **Đầu bảng**: `tr.mat-mdc-header-row.mdc-data-table__header-row.c-first-header`; mọi ô `th.mat-mdc-header-cell.mdc-data-table__header-cell`
  — cột dữ liệu `.px-8.py-8.c-th.mat-column-<field>`, cột chọn `.sd-selection-cell.p-0.mat-mdc-table-sticky.mat-column-sdSelection`,
  cột lệnh `.p-0.mat-mdc-table-sticky.mat-mdc-table-sticky-border-elem-left.mat-column-sdCommand`; vị trí dính là inline style như
  CDK (`position: sticky; left…; top: 0px; z-index: 103 / 100`). Container sắp xếp thêm `mat-focus-indicator` (+ `mat-sort-header-sorted`).
- **Mũi tên sắp xếp**: chép nguyên luật catalog (`background-image` của `.mat-sort-header[aria-sort]`), bỏ glyph `span.c-sort-ind`.
- **Thân bảng**: `tbody.mdc-data-table__content`, `tr.mat-mdc-row.mdc-data-table__row.c-row`, ô `td.mat-mdc-cell.mdc-data-table__cell.c-td.px-0
  .mat-column-<field> > desktop-cell.d-block.px-8 > view > div.text-break` (ô badge: `sd-badge` thẳng trong `view`, như catalog), dòng
  chi tiết `tr.c-detail-row > td.p-0.mat-column-sdSubInformation.mat-mdc-table-sticky`, thêm `<tfoot>` rỗng.
- **Ô chọn**: `mat-checkbox.mat-mdc-checkbox.c-selection.px-8.mat-primary` thuần (trước bọc `<sd-checkbox>`); Space giữ focus đúng ô.
- **Nút lệnh**: `desktop-command > button[mat-icon-button].mdc-icon-button.mat-mdc-icon-button.mat-mdc-button-base` + ripple (trước
  `button.c-command-btn`). Menu ⋮ "Thao tác khác" (và cột `type:"menu"` kiểu cũ): bảng chọn KHÔNG còn nằm trong ô — mở thì dựng ở overlay
  `.cdk-overlay-pane.sd-table-pane` (hình, toạ độ, sự kiện như cũ), đóng khi chọn / bấm ngoài / Esc (focus về nút) / cuộn / vẽ lại.
- **Chân bảng**: `mat-paginator[role=group]`, nút ‹ › là `mat-icon-button` như catalog (icon vẫn glyph — Rule 4); chữ bảng rỗng dùng tiện ích
  `T16R text-secondary` / `T16M` như `<template data-empty>` của catalog. `sd-table sd-badge` host `inline` (đo catalog).
- **CSS**: luật dòng / ô / ô chọn / nút lệnh / sắp xếp / nút ‹ › chép nguyên `table.css` của catalog (`reviews/ds-mirror/table/gencss.py`,
  token `--mat-sys-*` từ material-tokens.css; luật checkbox bó vào `.c-selection`, luật nút bó vào `desktop-command` — không chạm `sd-*` lồng
  trong ô); gỡ luật tay `.c-th` / `.c-td` / `.c-sticky-col` / `.c-command-btn` / `sd-checkbox.c-selection` / `.c-detail-cell` / `.c-paginator-btn`
  / `.c-no-data-title`. `overflow:hidden` của ô nay áp như catalog (menu và panel ô lọc đều ở overlay). Thêm viền `:focus-visible` (Rule 9).
- **Móc JS đổi** (ghi `sd-data.md`, known-gaps): `mat-checkbox[data-sel-row]` (đang chọn `.mat-mdc-checkbox-checked`), `desktop-command button[title]`,
  `button[data-menu-target]`, menu ở `.sd-table-pane`; ô chọn / ô lệnh không còn `c-td`. Prototype `danh-sach-workitem.html` sửa một selector theo.
- **Kiểm**: so 3 mẫu `#c-table` (bỏ ô lọc) — dòng / ô / chân bảng trùng style 100%, lệch còn lại là ô lọc giản lược của catalog, lớp
  `mat-column-bank` (catalog tự mâu thuẫn với mã ví dụ `bankId`), icon ‹ › (Rule 4); kịch bản bấm thật 21 bước (chọn dòng / tất cả / bàn phím,
  lệnh, menu overlay, sắp xếp, dính, cột `type:"menu"`); bộ kịch bản prototype qua hết; 94 trang không lỗi JS; ảnh 96 trang so t19 chỉ lệch
  ≤ 1–2px (bề ngang cột theo badge inline). Bản vá: `reviews/ds-mirror/TABLE-MAT-TABLE-2026-10-14.patch`.

### Changed — ruột lịch là `mat-calendar` như catalog; mũi tên `sd-select` theo ngữ cảnh (Builder 2026-10-14: *„Cần bạn quyết -> tiếp tục làm cả 3 mục“*)

- **`sd-date` · `sd-date-range` · `sd-datetime` · `sd-chip-calendar`**: lịch trước là lưới div `.form-field-datepicker-*` tự dựng;
  nay là DOM Material của catalog — `mat-datepicker-content > .mat-datepicker-content-container > mat-calendar.mat-calendar`
  (`mat-calendar-header` · nút kỳ / ‹ › `mat-mdc-button` · `mat-month-view > table.mat-calendar-table` · `tbody.mat-calendar-body`
  · `button.mat-calendar-body-cell` + `-content` / `-focus-indicator`, ô nhãn tháng `colspan` như catalog). `sd-datetime` là
  `sd-datetime-picker > .sd-datetime-picker > .picker-calendar / .picker-divider / .picker-time / .picker-footer`;
  `sd-chip-calendar` là `.mat-mdc-menu-panel > .mat-mdc-menu-content > div[280px]`. Một hàm dựng chung `sdMatCalendarHtml`
  (ngày chọn, hôm nay, khoảng start / end / in-range, ô khoá `aria-disabled`, `dateClass` `sd-chip-calendar-selected-date`,
  `aria-label` kiểu catalog). Pane overlay mang lớp catalog (`mat-datepicker-popup`, `sd-datetime-overlay-panel`).
- **CSS**: chép nguyên `date.css` · `date-range.css` · `datetime.css` · `chip-calendar.css` của catalog, chỉ phần áp lên DOM popup
  (87 · 87 · 115 · 84 luật, phạm vi `.cdk-overlay-pane.sd-<x>-pane`; `reviews/ds-mirror/calendar/gencss.py`) + token `--mat-sys-*`
  cần dùng. Gỡ luật cũ không còn phần tử: `.sd-date-popup` / `.sd-range-popup` / `.sd-cc-popup` / `.sd-cc-days`, ô
  `.form-field-datepicker-day` trong bốn thẻ, dải `sd-range-*`, lớp bọc `.form-field-datetime-popup` của `sd-datetime`.
  Giữ nguyên `.form-field-datepicker*` của `components.css` và `shell.js` (markup viết tay, không phải `sd-*`).
- **Hành vi giữ như cũ**: chọn ngày, ‹ ›, min / max (ô khoá không bấm được), khoảng hai lần bấm, `sd-datetime` chọn tạm rồi
  Áp dụng / Bỏ qua, `sd-chip-calendar` bấm lại để bỏ, bấm ra ngoài / Esc đóng. Nút huỷ vẫn "Bỏ qua" (catalog "Hủy" — Rule 16).
- **`sd-select` — `div.mat-mdc-select-arrow`**: vẽ theo ngữ cảnh như chính catalog — có khi nằm trong `sd-table` /
  `sd-query-builder` / `sd-form-render` / `sd-form-builder`, không có ở chỗ khác (mục #c-select). Thẻ vẫn ẩn, không đổi hình.
- **Kiểm**: so pane catalog ↔ kit (cùng ngày 08/10/2026) — số nút 185/185 · 185/185 · 212/212 · 186/186, style trùng (chỉ còn
  `text-align start/left` và toạ độ touch-target ẩn); kịch bản bấm thật 26 + 16 bước qua; đối chiếu ô đóng không đổi; 94 trang
  không lỗi JS; bộ kịch bản prototype qua hết. Bản vá: `reviews/ds-mirror/CALENDAR-MAT-CALENDAR-SELECT-ARROW-2026-10-14.patch`.

### Fixed — các lệch nhỏ còn nhìn thấy (Builder 2026-10-14: *„Các lệch nhỏ còn nhìn thấy được“*)

- **Cỡ chữ nút / ô nhập của `sd-query-bar` · `sd-operator` · `sd-inform` · `sd-query-builder`**: catalog không có reboot
  `font-size / line-height: inherit` cho bốn mục này → chữ nút 13.333px / line-height mặc định, ô tìm của query-bar dùng font mặc
  định. Kit trước kế thừa 14px / 21px từ reboot toàn cục. Sửa bằng `revert` có phạm vi (không đụng `sd-*` lồng bên trong) → đối
  chiếu: query-bar 6/6, operator 8/8, inform 12/13 (mẫu còn lại khác lớp demo), query-builder 3/7 (4 mẫu còn lại là dòng dưới ô do
  catalog tự dựng).
- **Host `position`**: `sd-input` · `sd-textarea` · `sd-input-number` (cùng các thẻ có popup ở mục trên) nay `static` như catalog —
  đã kiểm không còn phần tử `absolute` nào neo theo host. Input 12/15, input-number 11/13 (còn lại: trạng thái focus của mẫu preview).
- **`sd-table`**: thẻ `<table>` đủ lớp catalog (`mat-mdc-table mdc-data-table__table cdk-table mat-sort`). DOM dòng / ô vẫn của kit —
  ghi known-gaps, chờ Builder quyết.
- Trang preview `tab-group.html`: mẫu pills / segmented bỏ `stretchTabs="false"` cho trùng catalog (không đổi hình — theme ép bề ngang).
- **Kết luận không sửa** (ghi known-gaps): `sd-label` cao 22px, `sd-inline-text` flex, chiều cao thân tab, bề ngang ô… là khung của
  trang preview, không phải component; dòng lỗi form-generic là bản giản lược của catalog.

### Changed — `sd-tree` · `sd-upload-file` · `sd-chip` · `sd-query-builder` theo DOM catalog (Builder 2026-10-14: *„Tree, upload-file, chip, query-builder“*)

- **`sd-tree`**: ô chọn là `mat-checkbox` thuần như catalog (trước: `<sd-checkbox>` lồng); nút ⋮ là `mat-icon-button`
  (`mdc-icon-button mat-mdc-icon-button mat-mdc-button-base` + ripple / focus / touch-target) + `<mat-menu>` rỗng; bảng lệnh
  `div.mat-mdc-menu-panel.sd-tree__command-menu.mat-menu-before.mat-menu-below > .mat-mdc-menu-content > button.mat-mdc-menu-item`
  nằm ở **overlay** (`.cdk-overlay-pane.sd-tree-pane`), toạ độ như cũ, lật lên khi thiếu chỗ. CSS chép nguyên `tree.css` của
  catalog (64 luật; bỏ phần kit có bản chung — sd-button, quick-action, spinner, tiện ích; `reviews/ds-mirror/tree/gencss.py`).
  Sửa kèm lỗi cũ: thẻ bị `sd-section` chuyển chỗ thì mất "bấm ra ngoài để đóng" (listener gỡ ở disconnect, không gắn lại) —
  sửa cho cả `sd-tree` và `sd-autocomplete`.
- **`sd-upload-file`**: thêm `<preview></preview>` rỗng cuối thẻ như catalog; host bỏ `position:relative`.
- **`sd-chip`**: nút × trên chip nay `inline-flex` căn giữa như catalog (luật nền icon của kit thắng luật chip khi bỏ id — cùng
  sửa cho `sd-chip-calendar`). Lệch "viewed" của báo cáo là ghép nhầm mẫu: trang preview thiếu mẫu "Đang nhập thêm" → đã thêm.
- **`sd-query-builder` / `sd-select`**: `div.mat-mdc-select-arrow` rỗng trong `.mat-mdc-select-arrow-wrapper` (ẩn bằng CSS như
  catalog) — catalog có ở 24 mẫu, riêng mục #c-select bỏ (known-gaps). Trang preview: mẫu "So sánh với trường khác" mở sẵn menu "+".
- **Không sửa (đã kiểm là bản giản lược của trang catalog)**: dòng dưới ô ở #c-form-generic / #c-query-builder / #c-form-builder
  (catalog dựng bằng JS `mat-form-field[data-ff]`).
- **Kiểm**: đối chiếu tự động — tree 3/4 + 1 khác do dữ liệu demo, chip 6/6 + chip-calendar 3/3 khớp (bỏ lớp demo `*-cat-*`),
  upload-file chỉ còn lệch lớp demo catalog (`uf-i-*`) và tooltip-trigger của sd-label; kịch bản bấm thật cây 11 bước qua (chọn ô
  → thanh thao tác, menu ⋮ ở overlay, gọi lệnh, bấm ra ngoài, lazy). Trang preview `tree.html` thêm hai trạng thái mở sẵn như ảnh
  catalog (menu dòng KH-2026-0012, nhánh đang tải). Bản vá: `reviews/ds-mirror/TREE-UPLOAD-CHIP-QB-2026-10-14.patch`.

### Changed — popup ra lớp nổi: lịch / bảng gợi ý nằm ở overlay như catalog (Builder 2026-10-14: *„Chuyển popup ra lớp nổi“*)

- `sd-date` · `sd-date-range` · `sd-datetime` · `sd-chip-calendar` · `sd-autocomplete`: khối mở (lịch, bảng gợi ý) trước là con
  `absolute` NẰM TRONG thẻ (kể cả khi đóng) → bị bảng / khung cuộn / khay cắt. Nay: đóng thì thẻ chỉ còn ô; mở thì khối vào
  `body > .cdk-overlay-container > .cdk-overlay-pane.sd-float-pane.sd-<tên>-pane`, đặt ngay dưới khung ô, **lật lên** khi dưới
  thiếu chỗ, **dời trái** khi tràn mép phải, bám theo khi cuộn, ẩn khi ô bị cuộn khuất (như CDK). `sd-select`: panel đã ở overlay từ
  2026-10-13, nay thêm — đóng thì gỡ panel khỏi thẻ. Host các thẻ này bỏ `position:relative` (catalog `static`).
- Làm bằng một lớp chung `sdFloatInstall` (sd-components.js) — **không viết lại** logic từng component: khối được tách khỏi thẻ
  sau mỗi lần vẽ; `el.querySelector(...)` / `el.contains(...)` của thẻ tìm cả trong khối; sự kiện trong pane chuyển cho listener
  của thẻ. CSS: 67 luật `sd-x … <phần trong popup>` đổi thành `:is(sd-x, :where(.sd-x-pane)) …` (cùng độ ưu tiên —
  `reviews/ds-mirror/float/rewrite.py`).
- **Kiểm**: chụp computed style mọi nút của 120 popup (9 trang) trước / sau → chỉ còn khác ở chỗ chủ ý (chữ kế thừa từ overlay
  Roboto 400 / #212529 như catalog thay vì từ ô lọc của bảng; lật lên / dời trái khi thiếu chỗ). Đối chiếu tự động: thẻ
  date / date-range / datetime / chip-calendar / autocomplete / select **không còn khối popup bên trong**. Kịch bản mới bấm thật 26
  bước (chọn ngày, › tháng, bấm ra ngoài, Esc, khoảng ngày, giờ + Xác nhận, chip lịch, gợi ý, select, lịch ô lọc của bảng không tràn):
  đều qua. 0 lỗi JS / 94 trang; kịch bản prototype chạy lại đủ; ảnh 96 trang: chỉ 4 trang preview có mẫu "đang mở" khác.
- **Còn khác** (known-gaps): ruột lịch vẫn là lưới `.form-field-datepicker-*` của kit, chưa phải `mat-calendar`.
- Docs: `design-system/components/sd-form.md` (JS trang tìm popup qua chính thẻ). Kịch bản `pos-interact.mjs` đổi chỗ tìm bảng gợi ý.
  Bản vá: `reviews/ds-mirror/POPUP-OVERLAY-2026-10-14.patch`.

### Changed — `sd-checkbox` và `sd-switch` dựng đúng DOM Material của catalog (Builder 2026-10-14: *„Checkbox và switch, vì dùng ở rất nhiều trang“*)

- **`sd-checkbox`**: trước là `label.c-checkbox-wrap > span.c-checkbox-hit > input.c-checkbox-input…` tự dựng. Nay đúng
  `mat-checkbox.mat-mdc-checkbox[.mdc-checkbox--disabled.mat-mdc-checkbox-disabled][.mat-mdc-checkbox-checked].mat-accent >
  div.mdc-form-field.mat-internal-form-field > div.mdc-checkbox (touch-target · input.mdc-checkbox__native-control ·
  __ripple · __background + svg checkmark + mixedmark · mat-mdc-checkbox-ripple) + label.mdc-label[for]`, lỗi inline là
  `mat-error.mat-mdc-form-field-error.mat-mdc-form-field-bottom-align`. Chế độ xem vẽ thẳng hai div `T14R text-black400` +
  `T14M` như template thư viện (trước đi qua `<sd-view>`).
- **`sd-switch`**: gỡ lớp bọc `span.c-switch-wrap`, dùng đúng thẻ `mat-slide-toggle` + `div.mdc-form-field`, nút có đủ
  touch-target / `mdc-elevation-overlay` / `mat-mdc-slide-toggle-ripple`, `id` / `aria-labelledby` / `label[for]`. Bấm nhãn → một
  sự kiện duy nhất (`label[for]` chuyển cú bấm sang nút). Đổi trạng thái tại chỗ, không vẽ lại → giữ focus.
- **CSS**: chép nguyên `css/components/checkbox.css` (67 luật) và `switch.css` (109 luật) của catalog, đổi scope giữ tương quan độ
  ưu tiên (`reviews/ds-mirror/cbsw/gencss.py`) — thay hai khối tự dựng trong `sd-tokens.css`. `sd-tree` đổi luật màu indigo sang
  `--sd-c`.
- **API giữ nguyên**: `label` · `color` / `sd-c-*` · `checked` / `model` · `disabled` · `viewed` · `inlineError` (hiện sau khi chạm) ·
  `autoId` (`data-autoid` nay nằm trên `mat-checkbox` / `mat-slide-toggle` như thư viện) · `name` · `value` · `required` ·
  `sd-change`. Gỡ `data-disabled` / `data-empty` / `data-value` / `data-required` — catalog không có (known-gaps).
- **Kiểm**: đối chiếu tự động 13/13 mẫu `#c-checkbox` + 13/13 `#c-switch` khớp cấu trúc và computed style; ảnh chụp 96 trang
  trước / sau: chỉ 3 trang preview khác (dòng lỗi checkbox nay trùng catalog từng px), mọi prototype giống hệt; 0 lỗi JS; kịch
  bản tương tác prototype chạy lại đủ. Trang preview `switch.html`: mẫu "Bắt buộc" đặt trong ô flex như catalog.
  Bản vá: `reviews/ds-mirror/CHECKBOX-SWITCH-MATERIAL-DOM-2026-10-14.patch`.

### Added — báo cáo đối chiếu tổng kit ↔ catalog (Builder 2026-10-14: *„vòng đối chiếu tổng kit ↔ catalog“*)

- `reviews/ds-mirror/DOI-CHIEU-TONG-2026-10-14.md` + công cụ `reviews/ds-mirror/audit-tong/` (`extract.mjs`, `compare.py`): so tự động
  56 mục catalog với trang preview kit — cấu trúc cây + 37 computed style / nút. Chưa sửa gì; kết quả và thứ tự sửa đề xuất ở
  known-gaps. Dọn 2 dòng known-gaps đã cũ (`<select>` thuần, phân trang trang trí).

### Changed — `sd-tab-group` dựng đúng DOM Material của catalog `#c-tab` (Builder 2026-10-14: *„fix phần này cho giống Core“*)

- Trước: hình khớp catalog nhưng cấu trúc tự dựng (`.sd-tab-header > .sd-tab-track > button.sd-tab__button` + một
  `div.sd-tab-indicator` đo vị trí bằng JS). Nay: `mat-tab-group.mat-mdc-tab-group.sd-tab-group.mat-primary > mat-tab-header
  (2 nút phân trang + .mat-mdc-tab-label-container > .mat-mdc-tab-list > .mat-mdc-tab-labels > div.mdc-tab.mat-mdc-tab[role=tab]
  có .mdc-tab-indicator riêng) + .mat-mdc-tab-body-wrapper > mat-tab-body[role=tabpanel]`. Đối chiếu 5 mục của catalog: **HTML
  thanh tab trùng từng ký tự** (bỏ id), lớp / thuộc tính thân tab trùng, computed style trùng (chỉ khác bề ngang khung và chiều
  cao nội dung demo).
- CSS: chép nguyên `css/components/tab.css` của catalog (121 rule), đổi scope giữ tương quan độ ưu tiên — thay cả khối CSS tự
  dựng cũ trong `sd-tokens.css`.
- Hành vi giữ nguyên: `sd-tab-change` / `sd-tab-close` (cancelable), `selectedIndex`, phân trang khi tràn (nay là
  `mat-mdc-tab-header-pagination-controls-enabled`), `headerPosition` / `alignTabs` / `dynamicHeight` / `stretchTabs` bằng lớp
  Material; thêm phím ← → Home End Enter Space. Ảnh chụp 96 trang trước / sau: khác ≤ 17 điểm ảnh (khử răng cưa).
- Kéo theo: cầu tab trang (`pattern-loader.js`) và CSS `.tab` (`layout.css`) đổi sang `.mat-mdc-tab`; kịch bản kiểm thử dùng
  `.mat-mdc-tab-labels > .mat-mdc-tab` / `.mdc-tab--active`. Docs: `sd-layout.md`, `preview/components/tab-group.html`.
  Bản vá: `reviews/ds-mirror/TAB-GROUP-MATERIAL-DOM-2026-10-14.patch`.

### Added — bảng dịch HTML → Angular và `_dev-spec.md` cho mỗi feature (Builder 2026-10-14: *„tiếp tục mục (5) Bảng dịch cú pháp và (4) _dev-spec.md“*)

- **`ai-instructions/html-to-angular.md`** — quy tắc dịch prototype → Angular `@sd-angular/core` 19.0.10: thuộc tính /
  `[(model)]` / sự kiện (`$event` = giá trị trơn) / vùng chiếu / form + validator (`[form]` + `name`, `SdCustomValidator`) /
  `sd-table` attribute phẳng → `SdTableOption` (đối chiếu từng khoá với `.d.ts`; `items` local là HÀM) / kiểu cột riêng của kit
  (`status` → `useBadge`, `raw` → `sdTableCellDef`, `action`/`menu` → `commands`) / page-header → `sd-page` / checklist cho AI của dev.
- **`ai-instructions/html-to-angular-api.md`** — bảng tra 59 component, **tự sinh** từ khai báo `ɵcmp` trong `.d.ts` 19.0.10
  + `observedAttributes` / `CustomEvent` của kit. Script + bản chụp: `reviews/ds-mirror/html-to-angular/` (`lib.py`, `kit.mjs`, `gen.py`).
- **Rule 20 (AGENTS.md)**: mỗi feature có `_dev-spec.md` (A khối tự viết · B dữ liệu và hành vi), AI tự tạo / cập nhật khi
  dựng / sửa trang và lúc "kết thúc phiên"; mẫu `ai-instructions/dev-spec.md`; bước 11 trong `generate.md`, bước 3b "kết thúc
  phiên", bước 6 trong `export.md` (gửi dev kèm spec + bảng dịch).
- **`ai-instructions/tools/spec-scan.mjs`** (Node thuần) — quét trang → nháp số liệu: header, thẻ sd-* (tĩnh / sinh bằng JS),
  ô nhập + kiểm tra, cột bảng, HTML thuần, `style=""`, CSS riêng + giá trị trần, sự kiện / hàm JS demo.
- **Thử nghiệm** trên `cam-nang-phan-quyen`: `_dev-spec.md` (mục 0 cho 29 màn; 3 màn rà đủ — Danh sách Đầu việc, Tạo Đầu việc,
  Ủy quyền nội bộ — kèm 43 giả định cần PD xác nhận) + `_dev-spec-scan.md` (nháp tự quét cả thư mục).
- **Sửa kèm:** `page-header` nay đọc `data-back-href` cho ← Quay lại và "Bỏ qua" (19 trang đã khai từ trước, pattern bỏ qua →
  nút về `history.back()`).

### Changed — tab trang là `sd-tab-group`, nền vùng trang `#f9f9f9` theo `sd-page` (Builder 2026-10-14: *„tôi đã đồng bộ phần tab group vào kit rồi mà, sao không dùng luôn“ · „Nền trang: đổi theo core“*)

- `data-page-tabs` nay dựng `<sd-tab-group stretchTabs="false">` + `<sd-tab label>` (như portal `detail-tabbed`:
  `div.bg-white > sd-tab-group [stretchTabs]="false"`) thay cho `.tabs > button.tab` tự dựng.
- Cầu tương thích (`phBindPageTabs` trong pattern-loader): nút của sd-tab-group mang thêm lớp móc `.tab` / `.tab.active`;
  bấm tab → `.active` theo; JS trang bật `.active` → sd-tab-group chọn theo; JS đặt `hidden` → ẩn được và đo lại gạch chân.
  CSS `.tab` tự dựng loại nút này ra bằng `:not(:where(.sd-tab__button))` (giữ độ ưu tiên). Kiểm: hành vi chuyển tab của
  bản đóng băng, v2 và 3 trang preview giống hệt bản trước; đổi chế độ bằng code (`setLookupMode`) thì tab hiển thị theo.
- `.main-area` tô nền `#f9f9f9` (= `:host` của `sd-page` 19.0.10) — trước trong suốt, lộ nền body `#EBECED`.
- **Gỡ `data-site-tabs`** (tab kiểu trình duyệt — Core / portal-template không có; Builder: *„không hiện trong kit và các
  prototype“*): bỏ `buildSiteTabZone` + 2 bộ bắt click trong `pattern-loader.js`, CSS `.site-tab*` trong `layout.css`, mẫu demo
  và tài liệu trong `preview/patterns/page-header.html`. Không prototype nào dùng; trang nào lỡ khai thì thuộc tính bị bỏ qua.
- **Sửa lỗi do mục page header bên dưới gây ra:** nút chính nay có icon (`Lưu` → save) nên `textContent` thành "saveLưu" —
  `sua-workitem.html` bấm "Lưu" không mở popup nâng version nữa, `tao-workitem.html` cùng kiểu so chữ. Hai chỗ nay so nhãn
  `sd-button` (`_title`); kịch bản kiểm thử `workitem-interact.mjs` / `wi-extra.mjs` nhận cả "saveLưu".
- Đổi `pattern-loader.js`, `layout.css`, docs (`page-header.js`, `generate-components.md`, `preview/patterns/page-header.html`).
  Bản vá: `reviews/ds-mirror/PAGE-TABS-BG-2026-10-14.patch`.

### Changed — `page-header` theo Core: header của `sd-page` + pattern Page Header của portal-template (Builder 2026-10-14: *„chấp nhận bản đóng băng đổi phần header“ · „giữ tác vụ“ · „Còn lại đồng bộ theo core như file tôi đã gửi, cùng với link phần sd-page“*)

- **Khung** = đúng DOM header của `sd-page` (@sd-angular/core 19.0.10 `modules/layout`; bản 22.3.1 Builder gửi link giống hệt):
  `div.c-page-header.bg-white > div.p-16.d-flex.align-items-center.w-full.justify-content-between > div.d-flex + headerRight`,
  bóng `0 1px 2px #2f31361a`. Tiêu đề `T20M` (20px/500), mô tả `T14R text-secondary mt-4` (trước: 12px xám), mã bản ghi
  `T20M text-primary`. Bỏ hàng 60px + `border-bottom` + `.page-title` nowrap của kit.
- **Nội dung** theo pattern Page Header của portal-template (mã nguồn Builder gửi: `src/modules/pattern/features/header`,
  `docs/pattern.md`): read / read-approval / edit có nút **← Quay lại** (`type="link"` — 19.0.10 không có `text` của 22.3.1);
  badge `sd-badge type="round"`; nút chính "Chỉnh sửa" icon `edit`, "Lưu" icon `save`, và `data-primary-icon` nay được đọc ở
  read / edit (trước bị bỏ qua); read-approval: Từ chối light warning · Duyệt light success · Chỉnh sửa fill primary ngoài cùng phải.
- **Giữ tác vụ kit** portal không có: "Lịch sử thay đổi" (nay light secondary, chỉ icon + tooltip như biến thể "Tác vụ nhỏ gọn"),
  "Bỏ qua" (link primary — Rule 16/17 giữ nguyên), "Lưu nháp".
- `data-page-tabs` nằm **dưới** khung header (portal: `sd-tab-group` trong nội dung); markup tab giữ như cũ để JS các trang
  chạy đúng. `data-variant="add"` (có trong tài liệu nhưng pattern không có) nay là bí danh của `edit`.
- Cỡ nút giữ `sm` — mặc định của `sd-button` 19.0.10 (portal không khai size).
- Lớp móc cũ giữ trên DOM mới (`.page-header`, `.page-header-content`, `.page-title`, `.record-id`, `.page-subtitle`,
  `.page-header-actions`, `.page-tab-zone .tab`) — prototype và ~45 trang preview đang tìm theo chúng.
- Kéo theo: `memory-doc.css` ẩn vùng phải bằng `!important` (vùng phải nay có `d-flex`); `preview/index.html` (không nạp
  pattern-loader) chép tay đúng DOM mới; prototype `tao-orgbase.html` so nhãn nút "Tạo" bằng `_title` (nút nay có icon).
  Bản đóng băng `tra-cuu-cam-nang.html` đổi phần header theo (Builder chấp nhận) — không sửa file, chuyển tab vẫn như cũ.
- Tài liệu: AGENTS.md (bảng BREAD + ghi chú nguồn), `generate-components.md`, `preview/patterns/page-header.html`
  (thêm code Angular `<sd-page>` tương ứng cho dev). Bản vá: `reviews/ds-mirror/PAGE-HEADER-CORE-2026-10-14.patch`.

### Fixed — ô chọn số dòng/trang của `sd-table` là `mat-select` như catalog (Builder 2026-10-14: *„nếu chưa làm thì làm cho khớp“*)

- Trước: ô "Đang hiển thị" là `<select class="c-page-size">` của trình duyệt — danh sách xổ là của hệ điều hành.
  Nay in đúng DOM catalog `#c-table`: `mat-form-field.mat-mdc-paginator-page-size-select` (outline, không nhãn, rộng 84px)
  > `mat-select[role=combobox]` > trigger + mũi tên SVG. CSS chép từ `css/components/table.css` của catalog (45 rule, đổi
  scope `#c-table` → `sd-table .mat-mdc-paginator`, giữ nguyên độ ưu tiên). Đối chiếu computed style + toạ độ 19 nút
  với catalog: khớp (chỉ khác chuỗi font-family dự phòng và một notch ẩn).
- Bấm ô → panel `mat-select` ra overlay ở `<body>` (`.cdk-overlay-container > .cdk-overlay-pane.sd-paginator-pane >
  .mat-mdc-select-panel[role=listbox] > mat-option`), mục đang chọn có `mat-pseudo-checkbox` dạng minimal; rộng bằng ô,
  nằm dưới ô (hết chỗ thì lật lên). Phím: Enter / Space / ↑ ↓ mở; ↑ ↓ di chuyển; Enter / Space chọn; Esc / Tab đóng.
  Bấm ra ngoài đóng; chọn xong trả focus về ô. CSS panel lấy từ `css/components/select.css` (mat-option mặc định
  của Material: cao 48px, chữ 16px) — catalog không chụp paginator ở trạng thái mở nên không có mẫu riêng.
- Kit thêm viền focus bàn phím (`:focus-visible`, Rule 9) — catalog không có.
- Đổi `sd-components.js` (SdTable), `sd-tokens.css`. Kịch bản kiểm thử dùng `[data-sd-pagesize]` +
  `.sd-paginator-pane mat-option[data-value]`. Bản vá: `reviews/ds-mirror/TABLE-PAGESIZE-2026-10-14.patch`.

### Fixed — `sd-table` phân trang thật + `option.items` dạng mảng (Builder 2026-10-14: *„Sửa đi“*)

- Trước: chân bảng chỉ là UI tĩnh — ‹ › và ô "Đang hiển thị" không làm gì, mọi dòng hiện hết. Nay như MatPaginator
  của catalog: cắt dòng theo trang, ‹ › chuyển trang (khoá ở trang đầu / cuối), đổi số dòng về trang 1, nhãn `x–y/tổng`
  tính sau khi lọc; đổi lọc / sắp xếp → trang 1. Chế độ server (`option.items` là hàm) nhận `paging.page` thật.
- Giữ tĩnh như cũ khi trang khai `total` lớn hơn số dòng có sẵn (tổng giả của prototype) và ở bảng cây — các trang
  đó không đổi hình.
- `option.items` dạng mảng nay được đọc (trước chỉ nhận hàm, trái với `sd-data.md`).
- Đổi `sd-components.js` (SdTable), docs `sd-data.md`. Bản vá: `reviews/ds-mirror/TABLE-PAGINATION-2026-10-14.patch`.

### Changed — dọn HTML thuần + tên cũ trong kit và prototype `cam-nang-phan-quyen` (Builder 2026-10-14)

Builder: *„1. Sửa các chỗ vỡ … 2. Giảm HTML thường: `<button>` → `sd-button`, `<select>` → `sd-select`, `<table>` → `sd-table`
(hoặc ghi rõ lý do giữ lại). 3. Đổi tên cũ sang tên catalog …“* → *„Ok làm đầy đủ đi“*.

**Kit (tài liệu mẫu mà AI sao chép):**
- `collapsable` → `collapsible` ở 37 chỗ (`generate-skeletons.md` 13, `read-page` 10, `sd-layout.md` 6, `add-page` 4, `edit-page` 2,
  `generate-components.md`, `sd-data.md`). Bí danh cũ vẫn chạy. `sd-inform type=` → `color=`, `dismissible` → `closable` (7 chỗ preview).
- `shell/template.html` viết lại: page-header bằng `data-pattern` (trước là HTML tay + `.btn` + `button.tab` + `sd-badge type=status`),
  nội dung `sd-section`, bỏ `data-table.js`. Pattern `data-table` **ngừng dùng** (không trang nào dùng; file giữ cho bản đóng băng) —
  AGENTS Rule 10, `export.md`, README cập nhật.
- `add-page` / `edit-page`: bảng điều kiện tự dựng (`table.inline-table` + dropdown `.form-field-dropdown` + ô nhập trần + script
  riêng) → `sd-table addable` + cột `raw` (`sd-select` / `sd-input-number` / `sd-date`, toán tử between = 2 ô); ô có đơn vị →
  `sd-input-number suffix`; `.form-check` → `sd-checkbox` + `sd-radio`. `add-side-drawer`: 2 radio trần → `sd-radio` nhóm.
  `read-page`: `.tabs > button.tab` → `sd-tab-group` + `sd-tab badge`. `tooltip.html`: bảng minh hoạ → `sd-table` cột `raw`.
  `input.html` + `generate-components.md`: nút trong ô (`sd-input-action-icon`) → `sd-button`. `generate-skeletons.md` Quy tắc Add
  bỏ hướng dẫn cũ "Checkbox/Radio giữ nguyên HTML".
- Gỡ 4 trang preview HTML cũ catalog không có: **Password · OTP · Unit · Tag Chip** (Rule 18) + mục nav + thẻ ở trang chủ; cách
  thay ghi ở `SD_MIGRATION_TODO.md`.
- Docs hết hướng dẫn thứ đã gỡ: `sd-form.md` bỏ mục `mask` + hàng `mode`/`mask`/`clearable`/`blurOnEnter` của sd-input (thêm
  `suffix`/`suffixIcon`), `clearable` của sd-date/sd-datetime, `helperText` của sd-datetime, `size` của sd-switch;
  `sd-interactive.md` bỏ `size` của sd-checkbox; ví dụ `sd-side-drawer open` → `open()`.
- Bảng `sd-table addable` (mẫu `patterns/table.html`, add/edit-page): mở overflow cả host để lịch `sd-date` ở dòng cuối không bị cắt.

**Prototype `cam-nang-phan-quyen`** (30 trang; bản đóng băng `tra-cuu-cam-nang.html` không đổi): 56 `collapsable`, 5 `sd-inform`
legacy, 28 thẻ nạp `data-table.js`; `<select>` 68 → 0, `<input>` 75 → chỉ còn `hidden`/`file` ẩn, `<table>` 19 → 2 bảng kết quả tra
cứu của v2 (+ 8 bảng tài liệu CHANGELOG.html) giữ có lý do; `<button>` hành động → `sd-button`, tab → `sd-tab-group`, drawer tự
dựng → `sd-side-drawer`, toggle → `sd-switch`, khung soạn → `sd-editor`. Sửa kèm loạt chỗ vỡ có từ trước (selector
`sd-button[title=…]`, `sd-textarea` nội dung con, drawer ném TypeError…). Chi tiết: `prototypes/cam-nang-phan-quyen/memory.md`.

Bản vá: `reviews/ds-mirror/HTML-CLEANUP-2026-10-14.patch`.

### Fixed — ô nhập chỉ còn 2 cỡ `sm` / `md` trong preview + docs (Builder 2026-10-14)

Builder: *„trong kit tôi đang thấy 3 size: sm, md, lg?“* → *„Làm đi“*.

- Thư viện catalog 19.0.10 chỉ có style cho `sd-md` (43.5px) và `sd-sm` (32px); `size="lg"` không có thiết kế. Kit vốn
  đã vẽ `lg` / `xs` như `md` (bí danh, Rule 18-3) nhưng trang preview còn ô mẫu "Large" và bảng API ghi `sm | md | lg`.
- Gỡ ô mẫu `lg` ở preview input, select, date, datetime, chip, chip-calendar; bảng Dev của 7 trang (thêm textarea) và
  `sd-form.md` (input, select, textarea, date, datetime, chip, chip-calendar) ghi `sm`, `md` + chú thích bí danh.
  Không đổi JS/CSS. Bản vá: `reviews/ds-mirror/FIELD-SIZE-DOCS-2026-10-14.patch`.

### Changed — dòng bảng có ô nhập đệm đều 8px; icon header thanh lọc màu nhạt (Builder 2026-10-14)

Builder: *„1. Trong table có Thêm dòng, padding top và bottom của row đang khác nhau → đồng bộ lại 1 số đo. 2. Trừ fields
thì các icon trong external filter (icon filter, icon reset filter, icon setting, icon arrow up/down) để màu nhẹ hơn“*.

- `sd-table` dòng có ô nhập: đệm trên = dưới = 8px, dòng cao 48px (trước 8px trên / 20px dưới do vạch lỗi luôn chừa
  chỗ). Vạch lỗi trong ô bảng theo kiểu `subscriptSizing="dynamic"` của Material: chỉ chiếm chỗ khi có lỗi.
- `filter-bar`: icon `filter_alt`, nút đặt lại, nút thiết lập và mũi tên thu/mở về `--sd-black400` #757575. Ô lọc và
  chữ "Bộ lọc" giữ nguyên.
- Đổi `sd-tokens.css`, `components.css`, `patterns/filter-bar.js`; docs `sd-data.md`. Lệch catalog có chủ ý — known-gaps.
  Bản vá: `reviews/ds-mirror/ROW-PAD-FILTER-ICON-2026-10-14.patch`.

### Changed — `sd-stepper` theo Core UI `@sdcorejs/angular` 22.3.1 (Builder 2026-10-14)

Builder: *„Cập nhật phần Stepper theo Core UI này https://sdcorejs.github.io/sdcorejs-angular/3.1/v/22.3.1/components/stepper/examples“*.

- Mốc chuẩn của RIÊNG stepper đổi sang gói npm 22.3.1 + `@angular/material` 22.1.5. `sd-stepper` / `sd-step` viết lại:
  DOM, class, aria, CSS và logic là MatStepper / CdkStepper thật (header 72px, vòng tròn 32px, bước đang chọn nền đặc,
  bước xong nền `-light` + dấu tích, nhãn bước chọn màu + 600, dọc mở nội dung dưới bước, bàn phím như CDK).
  Đối chiếu với trang demo tài liệu 3.1 dựng lại thật qua 8 kịch bản thao tác: 0 khác biệt ngoài các dòng known-gaps.
- API thêm lại theo 22.3.1: `autoId`, `disableRipple`, `goTo(index)`; `sd-step` thêm `invalid` (≙ `stepControl.invalid`);
  `sd-selection-change` mang đủ `{selectedIndex, previouslySelectedIndex, previousIndex, selectedStep, previouslySelectedStep}`.
  `completed` / `state="completed"` giữ làm bí danh. `state="error"` vẫn không hiện gì (thư viện không bật `showError`).
- `:root` thêm `--sd-{primary…error}-contrast: #ffffff`. Trang `preview/components/stepper.html` dựng lại đúng 9 ví dụ của
  trang tài liệu (cơ bản, dọc, linear wizard có kiểm tra form, optional, error, vị trí nhãn, bảng màu, điều khiển từ
  ngoài, editable=false); hai tab hướng dẫn cập nhật API. Docs `sd-layout.md`.
- Bản vá: `reviews/ds-mirror/STEPPER-22.3.1-2026-10-14.patch`; công cụ so sánh: `reviews/ds-mirror/stepper-22.3.1/`.

### Fixed — bảng trong section thiếu lề dưới; ô nhập trong dòng bảng lệch nút × (Builder 2026-10-14)

Builder: *„1. với table trong section thì không có padding bottom · 2. Với table khi Thêm dòng thì icon và các field
đang bị lệch nhau“*.

- Section `noPaddingBody`: lề dưới 16px của bảng bị gộp lề lọt ra ngoài thẻ → thân section nay `display:flow-root`
  khi chứa `sd-table`; bảng cách đều 16px bốn phía.
- Dòng `sd-table` có ô nhập chừa vạch lỗi (cột `raw`, bảng `addable`): ô căn đầu + đệm trên 8px thay vì căn giữa —
  nút × / chữ thẳng hàng khung ô nhập (trước tụt 10px). Ô khai `hideInlineError` giữ căn giữa như cũ.
- Chỉ đổi `sd-tokens.css`. Bản vá: `reviews/ds-mirror/TABLE-ROW-ALIGN-2026-10-14.patch`.

### Changed — `sd-table` đặt trong `sd-section` có khung riêng, cách mép 16px (Builder 2026-10-14)

Builder: *„table khi đặt ở ngoài (như trang danh sách) thì bình thường, còn nếu table đặt trong section thì để padding
với table giống ảnh“*.

- Bảng trong thân section: viền 1px `#e6e6e6`, bo 8px, đường kẻ trên chân bảng — như bảng nhập liệu của add-page.
  Section `noPaddingBody` thì bảng tự lùi 16px. Bảng đặt thẳng trong trang danh sách giữ nguyên.
- Chỉ đổi CSS (`sd-tokens.css`); docs `sd-data.md`, `generate-skeletons.md`. Lệch catalog có chủ ý — ghi known-gaps.
  Bản vá: `reviews/ds-mirror/TABLE-IN-SECTION-2026-10-14.patch`.

### Fixed — `sd-select`: bảng chọn nổi trong overlay ở `<body>`, không còn bị che / cắt

Builder: *„Hiện các dropdown của các ô select thường hay bị ở phía dưới nên hay bị che, khắc phục lại“*.

- Panel chuyển từ con `absolute` của host sang `body > .cdk-overlay-container > .cdk-overlay-pane.sd-select-pane`
  như `mat-select` của thư viện: hết bị ô lọc hàng tiêu đề `sd-table` / khung cuộn cắt và bị dòng bảng đè; neo mép
  dưới khung 4px, tự đặt lại khi cuộn, **lật lên trên** khi phía dưới không đủ chỗ.
  Ô bị cuộn khuất khỏi khung chứa thì panel ẩn theo (không lơ lửng đè tiêu đề trang). Preview `select.html` đổi
  script điền sẵn ô tìm sang `el._pane`.
- Overlay chung ở body `z-index` 100 → 1300 — menu / bảng chọn mở trong `sd-side-drawer` không còn bị khay che.
- `minWidthPanel` như thư viện: inline mặc định 200px, ô lọc `sd-table` 200px (chữ trong panel hẹp hết xuống dòng).
- Hành vi chọn / bỏ chọn / bàn phím / ô tìm trùng bản cũ (đối chiếu tự động). Docs `sd-form.md`. Còn treo: popup lịch
  của `sd-date-range` (ô lọc cột ngày), `sd-date`, `sd-datetime`, `sd-chip-calendar`, gợi ý `sd-autocomplete` — ghi
  known-gaps. Bản vá: `reviews/ds-mirror/SELECT-OVERLAY-2026-10-13.patch`.

### Changed — Style chung theo Core UI: tiện ích sd-core (px), reboot, màu `--sd-*`, font thư viện, bóng mat-elevation

Builder: *„Rà soát kỹ tất cả style chung…“* → spacing *„Theo Core UI, giữ hình“*, shell *„Theo Core UI hết“*.

- **`utilities.css` = sd-core 19.0.10 biên dịch nguyên văn** (14 partial, ~4.500 lớp, `!important`): khoảng cách 0–200px,
  `w-/h-`, `gap-`, `rounded-`, `T10R…T48M`, `fs-*`, `font-weight-*`, `d-*`, `position-*`, `overflow-*`, `row/col-*`,
  `grid-container`, `mat-elevation-z0…z8`, màu, `sd-image-*` (15 ảnh thư viện → `core/assets/images/`). Gỡ 125 bản sao
  trong `sd-tokens.css`, `.gap-*` trong `layout.css`, `.H1–H6` (không ai dùng) và hai bản vá thu hẹp phạm vi
  (`sd-label .mb-2`, `.side-drawer-body-custom .mb-4/.mb-12`).
- **Thang khoảng cách đổi sang px, giữ hình:** 732 chỗ viết lại (`mb-3` → `mb-12`, `gap-6` → `gap-24`, `p-4` → `p-16`…);
  698 bí danh đổi sang tên sd-core (`text-sm` → `fs-12`, `font-medium` → `font-weight-medium`, `items-center` →
  `align-items-center`, `rounded-lg` → `rounded-8`…); 26 lớp kiểu Tailwind trước nay không ăn được gỡ. Bí danh cũ vẫn
  chạy (Rule 18-3) — `flex` / `hidden` cố ý không `!important`.
- **Reboot sd-core** (`_base.scss` + `scrollbar.scss`) thay `*{margin:0;padding:0}`: body Roboto 14px/1.5 `#212529`,
  ô nhập / nút kế thừa font, link `#007bff`, lề mặc định của `p`/`h*`/`ul`/`label`, `[hidden]` `!important`, thanh cuộn
  7px. Khung kit + nhãn component tự khai lề; 415 phần tử trang thêm `mb-0`/`pl-0`/`p-0` để giữ hình.
- **Màu:** 25 bậc `--color-*` trỏ `--sd-*` (info `#1890ff`, warning `#ff9600`, error `#f82c13`, `-50` → `-light`,
  `-600/700` → `-dark`, xám → `--sd-black*`); chữ phụ `text-secondary` → `text-black400` ở 470 chỗ (trong sd-core
  `text-secondary` là `#212121`).
- **Font thư viện tự host** `design-system/vendor/sd-fonts/` (Roboto 400/500/600/italic + Material Icons/Symbols,
  `@import` đầu `tokens.css`); bỏ Roboto khỏi link Google (103 trang). `.material-icons` inline-block như thư viện.
- **Bóng:** `--shadow-*` → mat-elevation (xs z1 · sm z2 · md/lg z8 · xl 24).
- Kiểm: computed style mọi phần tử 100 trang trước/sau (0 lệch spacing ở khung + prototype; chiều cao preview ≤ 19px do
  font nút/code của reboot), dò ẩn/hiện bằng JS (0 lần bị `!important` chặn mới), harness catalog 26 mục (bằng hoặc giảm
  ở 23), 98 trang 0 lỗi JS. Docs: AGENTS Rule 15 + Rule 3, `build.md`, `export.md`, `generate-skeletons.md`.
  Báo cáo: `reviews/ds-mirror/GLOBAL-STYLES-AUDIT-2026-10-13.md`; bản vá `reviews/ds-mirror/GLOBAL-STYLES-2026-10-13.patch`.

### Changed — `sd-anchor` + `sd-anchor-item` đồng bộ mã thư viện 19.0.10 (bản trước theo gói npm 22.2.12)

Builder: *„Tiếp tục phần Anchor `sd-anchor`…“*.

- Đối chiếu `sd-angular-core-components-anchor.mjs` 19.0.10 + catalog `#c-anchor`: DOM 2/2 ví dụ trùng nguyên văn
  (thẻ `anchor-nav`, `<section>` bọc nội dung, icon `mat-icon`, chữ có khoảng trắng), toạ độ + computed 0 lệch, mục active
  khi cuộn trùng catalog.
- **Gỡ `hideNavOnMobile`** (input của 22.2.12): `hideNav` nay mặc định = điện thoại (userAgent `Mobi|Android`) như thư
  viện; ẩn thì không dựng nav. Gỡ role / aria tự thêm; `color` không giới hạn 6 giá trị; active theo đúng tập
  IntersectionObserver của thư viện.
- CSS nguyên văn thư viện (đúng phạm vi emulated); gỡ phần kit tự thêm: host `display:block; height:100%`, nav tự cuộn,
  mục không co, cỡ chữ / màu / icon 20px riêng — trang tự cho chiều cao như catalog (`style="display: block; height: …"`).
- Preview `anchor.html` dựng lại theo 2 ví dụ catalog + hideNav / overScroll; docs `sd-layout.md`. Bản vá:
  `reviews/ds-mirror/ANCHOR-2026-10-13.patch`.

### Changed — `sd-avatar` đồng bộ mã thư viện 19.0.10: ảnh lỗi rơi về chữ, DOM nguyên văn catalog

Builder: *„Tiếp tục phần Avatar `sd-avatar`…“*.

- Đối chiếu `sd-angular-core-components-avatar.mjs` 19.0.10 + catalog `#c-avatar`: 15/15 avatar trùng DOM nguyên văn
  (chuỗi `style`, chữ có khoảng trắng hai bên), toạ độ + computed 0 lệch.
- **Ảnh tải lỗi** → chữ đầu của chính chuỗi URL trên nền băm (như thư viện; trước để ảnh vỡ); đổi `src` thì thử lại.
  Tách từ theo dấu cách như thư viện; `size` nhận số lẻ.
- Gỡ style host `inline-block` + `flex-shrink` kit tự thêm (thư viện không có) — đo lại mọi chỗ dùng: không đổi.
- Preview `avatar.html` dựng lại theo 4 ví dụ catalog (gồm ảnh lỗi, rỗng, ô "Thử với tên bất kỳ"); docs `sd-overlay.md`.
  Bản vá: `reviews/ds-mirror/AVATAR-2026-10-13.patch`.

### Removed — `sd-badge type="status"` + màu `neutral` (Builder chọn phương án C: giống catalog nhất)

Builder: *„giải thích dễ hiểu, giờ tôi muốn giống Catalog core UI nhất thì sao?“* → *„C“*.

- Gỡ `type="status"`, thuộc tính `status`, màu `neutral` khỏi `sd-badge` — thư viện 19.0.10 chỉ có `icon | round | tag`
  và 6 màu. 67 thẻ HTML + 7 ví dụ docs viết lại sang `color` + `icon` (+ `fontSet`) — **hình không đổi** (ảnh chụp 98
  trang trước / sau: 0 khác).
- `STATUS_MAP` thành **bảng tra quy ước** (docs `generate-components.md` có cột color / icon / fontSet); JS có
  `sdStatusBadge(khoá, nhãn)`. Pattern page-header `data-badge-status` và cột `type:"status"` của `sd-table` tự tra bảng.
- `sd-table` cột `boolean` theo thư viện: viên thuốc `round` success / error, chữ mặc định **True / False**; `useBadge`
  nhận thêm `type` + `icon`. Bản vá: `reviews/ds-mirror/BADGE-STATUS-2026-10-13.patch`.

### Changed — `sd-badge` đồng bộ mã thư viện 19.0.10: tooltip kiểu Material, click không nổi, lớp chỉ cho giá trị hợp lệ

Builder: *„Tiếp tục phần Badge `sd-badge`…“*.

- **Đối chiếu `sd-angular-core-components-badge.mjs` 19.0.10** + catalog `#c-badge`. Harness sinh tự động từ DOM catalog
  (32 badge): innerHTML 32/32 trùng nguyên văn, toạ độ + computed 0 lệch.
- **Tooltip** = `matTooltip` của thư viện → bong bóng kiểu Material (#424242, ≤ 200px, chữ 12/16, không bóng đổ, căn trái
  khi nhiều dòng), hiện ngay — trùng từng px với tooltip catalog. `sd-button` `tooltip` (cũng `matTooltip`) đổi theo.
- **Click** như thư viện: `stopPropagation()` rồi phát `click` trên chính badge — hàng / thẻ cha không nhận cú bấm vào badge.
- `size` / `color` / `fontSet` ngoài danh sách → không sinh lớp (ngClass của thư viện).
- Preview `badge.html`: sửa mô tả màu (`--sd-{color}`, không phải `-dark`), tooltip, click; docs `sd-interactive.md`.
  `type="status"` (mở rộng của kit) giữ — chờ Builder quyết (xem known-gaps). Kiểm hành vi `bdint`.
  Bản vá: `reviews/ds-mirror/BADGE-2026-10-13.patch`.

### Changed — `sd-button` đồng bộ mã thư viện 19.0.10: gỡ phần dựng theo gói npm cũ, chép đúng template thật

Builder: *„Tiếp tục phần Button `sd-button`…“*.

- **Đối chiếu `sd-angular-core-components-button.mjs` 19.0.10** (template + styles nguyên văn) + catalog `#c-button`.
  Harness sinh tự động từ DOM catalog (64 nút, đúng bố cục `.bt-*`): thứ tự lớp / thuộc tính 64/64 trùng, toạ độ +
  computed 0 lệch, trạng thái nghỉ / hover 0 lệch.
- **Gỡ (Rule 18 — 19.0.10 không có, là phần dựng theo `@sdcorejs/angular` 22.2.12 hồi 2026-10-10):** `sd-button-item`,
  `sd-button-item-divider` và cả menu hành động (`openOnHover`, `openMenu()` / `closeMenu()`, `sd-item-click`), màu
  `black`, nhãn viết trong thẻ (thư viện không có `ng-content` — luôn dùng `title`), sự kiện `sd-click`, viền focus
  `outline 2px` (thư viện `:focus{outline:none}`). 0 prototype dùng các thứ này.
- **Chép đúng template thật:** chỉ `suffixIcon` → hai icon (hai nhánh `@if` cùng khớp); `size` lạ → không lớp cỡ;
  `type` lạ (so đúng chữ) → **không vẽ nút** như thư viện (Builder: *„giống theo thư viện Core UI catalog“*);
  `htmlType` đưa thẳng vào `type`; cỡ icon áp mọi `mat-icon` trong nút; `cursor: pointer` chỉ lúc rê; `hidden` ẩn nút
  như catalog; lớp phủ nút disabled `#44474e`. Lớp phủ focus bàn phím / lúc bấm 12% giữ — Material 19.2 thật có
  (`cdk-keyboard-focused`, `:active`), catalog tĩnh không có.
- Preview `components/button.html` dựng lại theo 7 ví dụ catalog (lưới type × color, cỡ, icon, nút vuông, loading có
  nút "Lưu hồ sơ" chuyển trạng thái, disabled, block / width) + htmlType. Docs `sd-interactive.md`,
  `generate-components.md` (bảng type theo Rule 17/19, ví dụ nút thoát `link primary`). Kiểm hành vi `btnint3`.
  Bản vá: `reviews/ds-mirror/BUTTON-2026-10-13.patch`.

### Added — `sd-bar-chart` · `sd-line-chart` · `sd-pie-chart` · `sd-doughnut-chart` (Chart.js 4.5.1 thật), khớp catalog `#c-chart` + mã thư viện

Builder: *„Tiếp tục phần Chart `sd-bar-chart · sd-line-chart · sd-pie-chart · sd-doughnut-chart`…“*.

- **Dựng mới 4 component** — trước đây xếp "không mirror nổi vì cần Chart.js". Nhúng **Chart.js 4.5.1** (đúng `^4.5.1`
  thư viện khai) vào `design-system/vendor/chartjs/` (208 KB, MIT), nạp lười khi biểu đồ đầu tiên vào trang — cùng cách
  pdf.js / CKEditor 5 / exceljs. Canvas thật: tooltip, animation, bấm legend ẩn dataset (catalog chỉ là SVG tĩnh).
- **DOM = template thư viện**, chuỗi `style` trùng nguyên văn catalog: cột / đường hai lớp `div` (> 15 nhãn →
  `overflow-x: auto` + `min-width = nhãn × 50px`), pie / doughnut một lớp. Không có style riêng.
- **API `[data]` `[options]` `[plugins]`**: property JS (data / options nhận thêm JSON qua attribute); đổi input = effect
  thư viện `chart.data = …; chart.options = …; chart.update()`; gỡ thẻ → `destroy()`. Đọc thêm getter `chart`, sự kiện `sd-ready`.
- So với catalog (harness cùng khung): host / vùng vẽ trùng từng px ở 4/5 ví dụ. Khác có chủ ý, theo Chart.js thật: pie /
  doughnut **màu đặc**, thứ tự cam-vàng-ngọc (mock catalog tô alpha 0.5, thứ tự khác); ví dụ 20 nhãn cao 500px chứ không
  300px (tỉ lệ 2:1 mặc định) — ghi ở `_memory/known-gaps.md`. Kiểm hành vi `chint` (update / cuộn / destroy / JSON / sd-ready).
- Preview mới `components/chart.html` (4 ví dụ catalog, số liệu đọc ngược từ SVG + nút đổi data) + mục sidebar **Data → Chart**.
  Docs `sd-data.md`, `sd-components.md`, `generate-components.md`, `export.md` (inline Chart.js), `AGENTS.md`;
  `CORE-CATALOG-GAP.md`: 56 dựng / 3 chưa dựng. Bản vá: `reviews/ds-mirror/CHART-2026-10-13.patch` (không gồm `vendor/`).

### Changed — `sd-document-builder` + `sd-header-footer-builder` chạy CKEditor 5 thật, khớp catalog `#c-document-builder` + mã thư viện

Builder: *„Tiếp tục phần Document builder `sd-document-builder · sd-header-footer-builder`…“*.

- **CKEditor 5 48.0.0 thật** thay vỏ tĩnh (icon Material, nút không chạy): cấu hình đúng thư viện — toolbar 25 mục
  (xoay giấy | Heading · Font Family | Font Size · màu chữ · màu nền | B I U x₂ x² | căn lề · danh sách | bảng · ảnh · ngắt
  trang | undo redo), cỡ chữ 9–24pt, heading 24/20/16pt, bảng màu 15 màu, bảng có thanh công cụ thuộc tính, ảnh base64
  + kiểu căn, Tab / Shift+Tab thụt lề, chỉ đọc khi `disabled`. Header/footer: toolbar 14 mục + nút Số trang / Tổng số trang.
- **11 plugin của thư viện chép nguyên văn** (`vendor/sd-document-builder/`, nạp sau CKEditor): biến `{{…}}` (kéo-thả
  `ck-variable`, dán, `bindValue` chữ / HTML, `getContent` lưu `data-binding-value`), bình luận (balloon "Bình luận",
  `setComments` / `setPendingSelection` / `selectComment` …), xoay khổ A4 dọc/ngang, heading highlight, TableCustom,
  BlockSpace, dán từ Word / Google Docs / Sheets. Bundle `ckeditor5.min.js` đóng lại thêm các plugin cần (~1,28 MB).
- **API đúng class thư viện**: `option` (orientation · onOrientation · onSelection · comment · onDropVariable ·
  onPasteVariable), `setContent` (làm sạch biến HTML cũ) / `getContent`, `setOrientation` / `getOrientation`, `scrollToTop`,
  `heading.all/scroll`, `getVariablePluginAPI` / `getCommentPluginAPI`, `exportDocx({ fileName, header, footer })` (HTML
  Office nguyên văn) + `exportWord` (tên catalog), `hightSelectRange`. Sự kiện `sd-change` (normalize màu, throttle 500ms),
  `sd-ready`, `sd-orientation-change`. Bỏ API tự đặt cũ `insert()` / `bind()` / `setState()` / `insertMarker()`.
- CSS = styles nguyên văn hai component (thêm h4–h6, `ol`, `.landscape`, biến đang chọn, bình luận selected/modified/broken,
  `highlight-range`, `ck-heading-highlight`); thanh công cụ vẫn không dính như bản thật.
- So với catalog: toolbar trùng thứ tự / lớp / nhãn / toạ độ (≤ 0,7px); nội dung khác ở chỗ plugin thật chuẩn hoá (bảng viền
  đen + padding, khoảng cách 6pt, marker số trang) — ghi ở `_memory/known-gaps.md`. Thử thật 28 thao tác (`dbint`), balloon
  bình luận. Preview viết lại (mẫu catalog + biến kéo-thả + Event log). Docs `sd-components.md`, `generate-components.md`,
  `export.md`, `AGENTS.md`. Bản vá: `reviews/ds-mirror/DOCBUILDER-2026-10-13.patch` (không gồm `vendor/` — chép từ zip).

### Changed — `sd-form-builder` dựng lại theo catalog `#c-form-builder` + mã thư viện (schema `SdFormGeneric`, chạy thật)

Builder: *„Tiếp tục phần Form Builder `sd-form-builder`…“*.

- **Template `SdFormBuilder` nguyên văn** + phần catalog dựng bằng script: palette 4 nhóm / 13 component (Material Symbol,
  tay nắm kéo), ô tìm component, header Bố cục (Xem JSON · Cấu hình biến · Cấu hình xác thực · Thiết kế / Xem thử), dòng
  (`.fb-row__drag`, nút Ngắt dòng), item (`.fb-actions` Chỉ xem / Nhân bản / Ẩn / Xóa, chip Đã ẩn > Chỉ đọc > Có điều kiện,
  pill co dãn), group (header màu theo `properties.color`, đếm fields, thân tĩnh), break, trạng thái rỗng, panel thuộc tính
  (đầu chọn + placeholder). 12 `*-control` theo template thư viện (cả chế độ chỉ xem, table-control, html-control).
- **Schema thư viện**: `chip-string` / `chip-calendar`, `layout.columns`, `validate.*`, `values`, `properties.viewed / hidden /
  *WhenExpression / icon / color`; dòng tính theo tổng ≤ 12 cột, `layout.row` tự đánh lại. Bỏ dạng cũ (`columns`, `row`,
  `required`, `conditional`, `mode=`) — dạng cũ vẫn đọc được qua SdFormatComponent.
- **Hành vi của class thư viện**: thêm bằng bấm / kéo từ palette, chọn, Chỉ xem, Ẩn, Nhân bản (id/key mới), Xóa, Ngắt dòng,
  co dãn (`changeSizeControl`, 2–12 cột), kéo dòng, kéo item trong dòng / sang dòng khác (cảnh báo quá 12 cột), Thiết kế group
  (palette ẩn Group, Xác nhận giữ / Bỏ qua hoàn tác), Xem thử bằng `sd-form-render` + Gửi (`getValidationMessages` lỗi →
  notify, cảnh báo → confirm). `getForm()` / `getComponents()` / `getVariables()`; sự kiện `sd-form-generic-change`.
- **Panel thuộc tính đủ 13 kiểu** (`*-attribute` của thư viện): Thông tin chung / Hiển thị / Ràng buộc bằng `sd-input` ·
  `sd-textarea` · `sd-input-number` · `sd-select` (Có/Không) cỡ `sm` + `hideInlineError`; pill FEEL + **modal Thiết lập biểu
  thức** (WHERE / AND·OR, 2 cấp, toán tử theo kiểu trường, ngày liên quan); Dữ liệu tĩnh / API của Select·Radio; Danh sách cột +
  modal Cấu hình cột của Table; Gán tham số (modal) của Upload; mẫu HTML + tham số; group: nhãn, icon, màu, thành phần con.
  Modal Xem JSON (lưu lại được), Cấu hình biến, Cấu hình xác thực (biểu thức / phương thức sẵn có).
  `window.SD_FORM_GENERIC_CONFIGURATION.form` (≙ token): `templates`, `selections`, `tables`, `htmls`, `validation.functions`.
- **CSS**: toàn bộ styles của SdFormBuilder + các control (catalog là tập con, 0 khai báo lệch); `.msi` theo catalog
  (Material Symbols — kit nạp bản tĩnh từ Google); biến `--mat-*` M2 của mục; reboot nút/ô nhập như trang catalog. Rule
  không `::ng-deep` nhắm component con (chọn icon / màu group, link Thêm cột) **không chép** — ở thư viện thật chúng không ăn.
- **Sửa chung**: `sd-form-render` chạy `validations` kiểu `function`; `sd-textarea size="sm"` có rule sm của sd-core.
- So với catalog (`fcmp`, cấu hình đúng mục): palette / canvas / panel trùng toạ độ, màu, chữ — lệch còn lại ghi ở
  `_memory/known-gaps.md` mục `sd-form-builder`. Thử thật 50 thao tác (`fbint2`). 97 trang không lỗi JS; ảnh chụp toàn kit
  chỉ đổi trang preview form-builder. Preview viết lại (cấu hình catalog + cấu hình dùng chung + Event log). Docs
  `sd-components.md`, `generate-components.md`. Bản vá: `reviews/ds-mirror/FORMBUILDER-2026-10-13.patch`.

### Changed — `sd-editor` chạy CKEditor 5 thật, khớp catalog `#c-editor` + mã thư viện

Builder: *„Tiếp tục phần Editor `sd-editor`…“*.

- **CKEditor 5 48.0.0 thật** thay khung mô phỏng (nút không chạy): cấu hình đúng `editorConfig` của thư viện — Bold · Italic ·
  Underline | Font Size (10–20, nhận mọi giá trị) · Font Color (5 cột, 10 màu tài liệu, bảng chọn hex) | căn lề 4 kiểu |
  danh sách chấm · số [| Upload image]. Gói `vendor/ckeditor5/ckeditor5.min.js` đóng lại thêm FontSize · Alignment · Image* ·
  FileRepository (~1,09 MB, sd-mini-editor dùng chung).
- **Upload ảnh như thư viện:** `window.SD_EDITOR_CONFIGURATION = { key, upload }` (≙ token DI, chọn theo `key`) hoặc
  `option.imageConfig.uploadFn`; chế độ `deferred` (blob, `upload()` trước khi lưu) / `immediate`, kiểm định dạng theo byte,
  dung lượng, kích thước, số ảnh mỗi lần, `alt` / `loading="lazy"` / `id`, ảnh co 100% và căn trái / giữa / phải.
- **Khung + lỗi đúng template:** `sd-editor[--readonly|--error] has-counter`, biến chiều cao mặc định 250px, `data-disabled` /
  `data-empty` / `data-autoId`; lỗi "Vui lòng nhập nội dung" (trước ghi nhầm) · "Số ký tự tối đa: {max}" · validator (cả
  Promise) · inlineError — chỉ hiện khi đã chạm; `mat-error` thật; bộ đếm ẩn khi `disabled` / `hideInlineError`.
  Gõ không vẽ lại cây (chỉ cập nhật lớp / bộ đếm / lỗi tại chỗ).
- **Sửa chung:** icon gợi ý của `sd-label` dùng đúng `style="height: 1rem; width: 1rem; font-size: 1rem"` của thư viện.
- So 5/5 mẫu catalog: toạ độ / màu / chữ trùng (phần khác là DOM thật của CKEditor so với bản mock). Thử thật: gõ, in đậm,
  cỡ chữ, chọn ảnh → `upload()` thay src, lỗi bắt buộc khi xoá hết. Trang preview viết lại theo 5 mẫu + Event log.
  97 trang không lỗi JS. Docs `sd-components.md`, `export.md`, `AGENTS.md`. Bản vá: `reviews/ds-mirror/EDITOR-2026-10-13.patch`
  (không gồm `vendor/ckeditor5/ckeditor5.min.js` — chép từ zip).

### Changed — `sd-form-render` khớp catalog `#c-form-generic` + mã thư viện (kéo theo `sd-radio` nhóm, `sd-label`, nút ×)

Builder: *„Tiếp tục phần Form Generic `sd-form-render`…“*.

- **Cấu hình đúng schema thư viện** (`SdFormGeneric`): `layout.columns` (lib-item `col-{n||6} px-8 py-8`), `validate.required /
  maxlength / pattern / min / max`, `values [{value,label}]`, `valuesKey`, `subtype` date/datetime, `columns` của table,
  `properties.direction / multiple / viewed / hidden / icon / extensions / maxSize / max`. SdFormatComponent tự sinh `id`/`key`,
  `layout.columns '12'`. Cấu hình cũ của kit (`columns`, `required`, `properties.items`, hàm điều kiện) vẫn nhận.
- **Biểu thức JSON của thư viện** `visible/hidden/required/disabledWhenExpression` (EvaluateExpression nguyên văn, 8 toán tử +
  combinator, `now` / `NLastDay`); đổi giá trị → debounce 500ms → tính lại, không cần trang gán lại `entity`.
- Đủ kiểu của lib-item: thêm `chip-string`, `chip-calendar`, `break`, `html` (nội dung `entity[key]` + biến); `datetime` →
  `sd-datetime` khi `subtype: 'datetime'`. Chế độ xem theo đúng template: number `text-secondary` + `T16M`, radio
  `T14R` + `T14M`, upload nhãn + danh sách tệp khoá. `getValidationMessages()` (đánh dấu đã chạm) · `defaultEntity`.
- Host `display: contents` như thư viện; biến màu `--mat-form-field-*` / `--mat-radio-*` của mục; nhãn nổi không lề dưới;
  tên tệp màu thương hiệu. Bảng `lib-table` vẫn tĩnh như catalog, số định dạng vi-VN.
- **`sd-radio` nhóm dựng DOM Material** (`section.c-section` › `sd-label` › `mat-radio-group` › `mat-radio-button` …) + chép
  nguyên `radio.css` của catalog — `#c-radio` 8/8 mẫu trùng toạ độ / màu; trong form vẽ dạng rút gọn của `#c-form-generic`.
  Nút đơn kiểu cũ (không `items`) giữ nguyên.
- **Sửa chung:** ô `required` không còn nút × (sd-input · sd-input-number · sd-date · sd-datetime — `showClear()` thư viện);
  `sd-label` dùng đúng `style="display: flex; align-items: center; gap: 4px"`; `window.SD_UPLOAD_FILE_CONFIGURATION`
  (≙ token DI) cấp `upload` / `details` cho mọi `sd-upload-file`.
- Trang preview viết lại theo 3 mẫu catalog + mục biểu thức + Event log. 97 trang không lỗi JS; ảnh chụp chỉ đổi ở trang
  Form Generic (Radio lệch < 1px khử răng cưa). Docs `sd-components.md`, `sd-interactive.md`. Bản vá:
  `reviews/ds-mirror/FORMGENERIC-2026-10-13.patch`.

### Changed — `sd-history` khớp catalog `#c-history` + mã thư viện (kéo theo DOM `sd-badge`)

Builder: *„Tiếp tục phần History `sd-history`…“*.

- **Thẻ mục không còn viền:** CSS cũ để selector trần `.history-item .card` nên dính `.card` chung của kit
  (viền 1px #e6e6e6, `overflow:hidden`) — nay chép nguyên `history.css` của catalog, phạm vi `sd-history`, gỡ `.card` của kit.
- **Ngày theo pipe `viewDateTime`** của thư viện (`isDate` / `toFormat` của @sdcorejs/utils): không phải ngày → `--`;
  không có ngày → trống như catalog; chuỗi đã định dạng sẵn vẫn nhận. Mô tả có khoảng trắng hai bên như template.
- **Trạng thái = `<sd-badge [icon] [title] [color]>` đúng template:** không ép `type="icon"` / `color="primary"`
  (mặc định thư viện: icon · secondary → icon xám `c-black400`), host trống thuộc tính như catalog.
- **`sd-badge` dựng DOM theo template thư viện ở mọi nơi:** `aria-hidden="true"` + `mat-mdc-tooltip-trigger`; nhánh
  icon `d-flex c-badge-icon` › `span.c-material-icon.mr-4` (chữ có khoảng trắng) + `div.d-flex.flex-column` (bỏ khung
  `.c-badge-copy` tự chế); secondary / neutral của icon ra `c-black400`; thứ tự lớp theo mục (`#c-history`, `#c-table`,
  `#c-import-excel` không trigger, `class` trước `aria-hidden`). Bỏ `role="button"` / `tabindex` tự thêm (thư viện không có).
  CSS nhánh icon thay bằng khối catalog (bỏ gap / font / line-height tự thêm); icon trong badge `inline-block` như Google Fonts.
- Component tự sinh badge (`sd-history`, `sd-table` useBadge, `sd-import-excel`) truyền cấu hình qua `data-sd-cfg` — badge đọc rồi gỡ.
- So 2/2 mẫu `#c-history`: DOM + computed style **trùng 100%**; 32/32 badge `#c-badge` trùng DOM + computed; badge
  `#c-table` / `#c-import-excel` trùng DOM. 97 trang không lỗi JS; ảnh chụp chỉ đổi ở trang History / Badge và icon
  trạng thái "neutral" (Ngừng bán…) chuyển xám `black400` đúng thư viện. Trang preview History theo 2 mẫu catalog.
  Docs `sd-data.md`, `sd-interactive.md`. Bản vá: `reviews/ds-mirror/HISTORY-2026-10-13.patch`.

### Changed — `sd-import-excel` đọc / ghi Excel thật, khớp catalog `#c-import-excel` + mã thư viện

Builder: *„Tiếp tục phần Import Excel `sd-import-excel`…“* — chọn **„Nhúng exceljs vào kit“**.

- **exceljs 4.4.0** (đúng bản thư viện khai, MIT) ở `design-system/vendor/exceljs/`, tự nạp khi cần. Chạy thật:
  khung nét đứt tải **tệp mẫu .xlsx** (dòng mã cột đỏ nếu bắt buộc, dòng tiêu đề xanh, dòng mô tả); **Tải lên**
  đọc file người dùng chọn (.xlsx, ≤ 10 MB); **Tải về** xuất các dòng đang lọc kèm cột Thông báo.
- **Logic theo mã thư viện:** luật kiểm từng cột (bắt buộc, độ dài, số + min/max, bool, danh sách giá trị,
  ngày / giờ theo format, giá trị mặc định, cột ẩn), `transform` · `validateItem` · `validateItems` · `limit` ·
  `sheets`, thông báo file rỗng / quá giới hạn, `setValidation`, khoá nút sau khi lưu, chuỗi vi nguyên văn.
- **DOM theo catalog:** nút đếm KHÔNG có icon (bản cũ có — thư viện truyền `icon` không phải input), cột
  Trạng thái chỉ khi có dữ liệu, ô `align-middle` + tooltip lỗi, giá trị số / ngày hiển thị kiểu vi-VN,
  **mat-paginator** thật (50 dòng, "1 – 9 of 9"), **mat-menu** cho cột kiểu array, modal rộng mặc định 60vw.
- CSS chép nguyên `import-excel.css` của catalog (utility, bảng, paginator, icon-button, menu).
- Dùng chung: `sd-button` khoá có `disabled="true"`; nút dạng B có tooltip thêm `mat-mdc-tooltip-trigger`;
  tooltip kiểu mat đa dòng căn trái; `sd-badge` thừa hưởng phông; phông nút `Roboto, sans-serif` (dự phòng offline).
- So DOM + computed style 3 mẫu catalog: trùng; thử file thật 60 dòng (đọc · phân trang · lọc · xuất · lưu ·
  đóng · mở lại · file rỗng · sai định dạng) PASS. Trang preview viết lại 3 tab + Event log. Docs `sd-data.md`,
  `export.md`, `AGENTS.md`, `lessons.md`. Bản vá: `reviews/ds-mirror/IMPORTEXCEL-2026-10-13.patch` (không gồm vendor).

### Changed — Chỉnh nốt các chỗ lệch catalog của `sd-button` (vòng xoay, nút trang demo, nút huỷ hộp xác nhận)

Builder: *„Chỉnh những cái lệch giống Catalog“*.

- **Vòng xoay `mat-spinner` thật** thay 4 vòng CSS tự vẽ: `sd-button` loading (18px), `sd-upload-file` (18px),
  `sd-table` loading (100px), `sd-tree` lazy (`mat-progress-spinner` 16px) — markup nguyên văn từng mục catalog +
  khối CSS MatProgressSpinner chép từ catalog (màu nét theo kiểu / màu nút). Hình tĩnh trùng catalog từng điểm ảnh.
- **Icon trong nút** xếp lớp theo mục catalog; nút `outline` có lớp phủ trùm viền như catalog.
- **Nút của trang demo**: trang preview đánh dấu vùng demo `data-catalog-section` → nút trên trang Quick action,
  Import excel, Upload file, Tooltip, Service (Notify / Confirm / Loading) mang đúng dạng của mục catalog tương ứng.
- **`SdConfirmService`**: nút huỷ mặc định `light` · `secondary` như thư viện / catalog, chữ giữ "Bỏ qua"
  (Builder: *„Kiểu catalog, giữ chữ Bỏ qua“*); ghi ngoại lệ vào Rule 17 của `AGENTS.md`; `sd-service.md` cập nhật.
- Kiểm: 11 mục + 6 trang preview không còn dạng nút lạ; 97 trang không lỗi JS; ảnh chụp chỉ đổi vòng xoay bảng.
  Bản vá: `reviews/ds-mirror/BUTTONFIX2-2026-10-13.patch`.

### Changed — `sd-button` dựng DOM theo mục catalog chứa nút (kéo theo `sd-inform`)

Builder: *„Làm cho khớp với catalog“* (phần còn lệch của vòng Inform: ruột `sd-button` trong `[sdInformAction]`).

- Catalog vẽ `sd-button` với **thứ tự lớp / thuộc tính khác nhau theo mục** (đo 220 nút). `sdButtonDomFix()` dựng đúng
  dạng của mục chứa nút: mặc định (#c-button, có `mat-flat-button` + `mat-mdc-tooltip-trigger`), A (inform · modal ·
  modal-resizable · quick-action · side-drawer), B (import-excel · upload-file), T (table — không có 2 span cuối),
  F (form-generic — dạng rút gọn), S (stepper · tree), N (hộp xác nhận). Thêm `mat-mdc-button-disabled` khi khoá.
- `span.c-projected-label` / `div.c-definitions` chỉ dựng khi dùng tới; `font-family: Roboto` như catalog;
  `.mat-focus-indicator` có hộp phủ kín nút (trước `display:none`).
- `sd-inform` `lineClamp`: đo lại khi font nạp xong (như `js/components/inform.js` của catalog).
- Đo lại 11 mục: 0 dạng nút lạ; `#c-inform` 13/13 mẫu trùng, chỉ còn thuộc tính cấu hình trên thẻ host.
  97 trang: ảnh chụp không đổi, không lỗi JS; bấm / khoá / menu hành động / nhãn chiếu vẫn chạy.
  Bản vá: `reviews/ds-mirror/BUTTONCTX-2026-10-13.patch`.

### Changed — `sd-inform` khớp catalog `#c-inform` + mã thư viện

Builder: *„Tiếp tục phần Inform `sd-inform`…“*

- **DOM:** thứ tự lớp `<mat-icon>` như catalog (`mat-icon notranslate c-inform-icon …`); bỏ `data-type` tự thêm;
  `-webkit-line-clamp` gắn qua CSSOM (`style="-webkit-line-clamp: 2;"`); `fontSet` chỉ nhận 4 bộ của thư viện.
- **Hành vi theo thư viện:** đóng thì bỏ nội dung, thẻ host ở lại (bỏ `display:none`); link `actionLabel`
  chặn nổi bọt rồi phát `sd-action`; `lineClamp` đo tràn lại khi khung đổi cỡ (ResizeObserver).
- **CSS chép nguyên `inform.css`:** nút trong `[sdInformAction]` về **32px** như catalog (gỡ luật ép 24px);
  gỡ phần kit tự thêm (@media mobile 44px, viền focus-visible, `min-width:0`) theo Rule 18; thêm reboot
  `:where(sd-inform) button{border-radius:0;font-family:inherit}`; nút đóng chọn `mat-icon` như thư viện.
- So 13 mẫu catalog: DOM + computed style trùng (phần lệch còn lại là ruột `sd-button`, để vòng sd-button).
- Trang preview viết lại theo 8 mục catalog + Event log + nút "Hiện lại"; docs `sd-interactive.md`, ví dụ trong
  `generate-components.md` / `generate-skeletons.md` chuyển sang API catalog (`color` + `description`).

Kiểm: thử tương tác (đóng, link hành động, Xem thêm / Thu gọn, đổi cỡ, bí danh cũ, slot) PASS; 97 trang
không lỗi JS, ảnh chụp chỉ đổi trang inform. Bản vá: `reviews/ds-mirror/INFORM-2026-10-13.patch`.

### Changed — `sd-mini-editor` chạy CKEditor 5 thật, khớp catalog `#c-mini-editor`

Builder: *„Tiếp tục phần Mini editor `sd-mini-editor`…“* — chọn **„Nhúng CKEditor 5 vào kit“**.

- **Bỏ vỏ tĩnh, chạy CKEditor 5 ClassicEditor thật** đúng bản thư viện dùng (`ckeditor5` 48.0.0, `licenseKey: 'GPL'`):
  đóng gói ở `design-system/vendor/ckeditor5/ckeditor5.min.js` (~960 KB, kèm giấy phép), tự nạp khi trang có
  `<sd-mini-editor>` (`window.SD_CKEDITOR_BASE` để đổi chỗ). Toolbar Bold · Italic · Underline | Font Color |
  Bulleted · Numbered | Link chạy thật; panel mention / ô liên kết / bảng màu của CKEditor gắn vào `body`.
- **Theo mã thư viện:** editorConfig nguyên văn (plugin, toolbar, link, fontColor, mention feeds, +Markdown khi
  `outputFormat: 'markdown'`); onReady: chip `span.ck-custom-mention`, Backspace / Delete xoá cả chip,
  `onMentionSelect`; `sd-change` throttle 500ms leading + trailing; `disabled` = readOnly mode;
  method `setContent` · `getContent` · `getHtmlContent` · `focusEditor` · `insertMention` · `getMentions`.
  Gỡ `showMentions()` / `hideMentions()` và bộ đổi Markdown tự viết (Rule 18).
- **CSS:** `sd-ckeditor-styles.css` nay là nguyên văn `SdCKEditorStyles` (1044 rule, thay 134 rule trích); styles
  component chép theo thứ hạng ưu tiên catalog (`sd-mini-editor:is(sd-mini-editor) …` thắng reboot — đoạn cách 8px).
- So 5 mẫu catalog bằng computed style: kích thước host, toolbar, vùng soạn thảo, danh sách, panel mention trùng;
  lệch còn lại do CKEditor thật (`<i>` thay `<em>`, `data-list-item-id`, panel trong `ck-balloon-rotator`).
- Trang preview viết lại 3 tab (Preview · BA/PO · Dev) + Event log; docs `sd-components.md`, `export.md` (inline vendor),
  `AGENTS.md` (thư mục vendor), `_memory/lessons.md`.

Kiểm: thử tương tác (đậm / nghiêng, bảng màu 15 ô, Ctrl+K liên kết, mention chọn + xoá, Markdown, cuộn maxHeight,
disabled bật / tắt, API) PASS; 97 trang không lỗi JS, ảnh chụp chỉ đổi trang mini-editor. Chi tiết lệch:
`_memory/known-gaps.md`. Bản vá: `reviews/ds-mirror/MINIEDITOR-2026-10-13.patch` (không gồm thư viện vendor).

### Changed — `sd-modal` khớp catalog `#c-modal` + mã thư viện

Builder: *„Tiếp tục phần Modal `sd-modal`…“*

- **Cây DOM đúng overlay CDK + Material** như catalog: `.cdk-overlay-container` > backdrop + `.cdk-global-overlay-wrapper` >
  `.cdk-overlay-pane.mat-mdc-dialog-panel` (`style="width: W; max-width: W; position: static;"`) >
  `mat-dialog-container` > inner-container > surface > `.sd-modal-root`; bottom sheet là `mat-bottom-sheet-container
  -large`. Bỏ khung riêng `.sd-modal-panel / -header / -body / -footer` của kit. Template `.sd-modal-root` nguyên văn
  thư viện (header `p-16`, thân `px-16` 80vh, footer `p-8` + `ml-auto`).
- **Theo thư viện:** không `title` → không header; footer luôn có; slot lấy MỌI phần tử khớp; `[sdHeader]` / `[sdFooter]`
  nối sau `sdHeaderRight` / `sdFooterRight` (nghĩa thư viện, khác bản kit đã gỡ 2026-10-12); `modalClass` lên pane;
  `autoId` lên root + nút X; Esc đóng khi được phép; focus đầu / bẫy Tab / trả focus; nhận diện di động theo UA
  (bottom sheet); khoá cuộn kiểu CDK.
- **Theo catalog:** hai nút footer sát nhau 0px (bỏ gap 8px tự chèn), `aria-label="Close"`, nút X dùng font trang.
- CSS chép nguyên thứ tự `modal.css` (CDK + MatDialog + MatBottomSheet + token M2 + styles sd-modal + tiện ích
  `!important`), bỏ khung demo và bản sao CSS sd-button.
- Kéo theo: `SdConfirmService` mặc định title "Xác nhận" (`core.confirm.title`) và nút Đồng ý `class="ml-8"` như thư
  viện; `sd-import-excel` footer theo template thư viện (`sdFooterLeft` Tải lên màu info + `<div sdFooter>`).
- So 5 ví dụ catalog: DOM + tên lớp trùng; cùng khung thì toạ độ / màu / chữ trùng. Trang preview: markup 5 ví dụ chép
  nguyên catalog. Docs `sd-overlay.md`.

Kiểm: 25 phép thử tương tác + 13 phép thử trên các trang dùng modal (confirm, upload preview, import-excel,
preview-pdf / image, prototype) PASS. Chi tiết lệch có chủ ý: `_memory/known-gaps.md`. Bản vá:
`reviews/ds-mirror/MODAL-2026-10-13.patch`.

### Changed — `sd-modal-resizable` khớp catalog `#c-modal-resizable` + mã thư viện

Builder: *„Tiếp tục phần Modal resizable `sd-modal-resizable`…“*

- **Logic viết lại theo mã thư viện:** panel gắn vào `<body>` ngay khi dựng, `position:fixed`; header /
  body / footer chỉ có khi đang mở; đóng → `width:0; right:0` + `c-closed`; xếp panel trễ 200ms duyệt
  mọi `.modal-resizable` theo thứ tự trang (`data-width` đo lúc mở). `maximize()` nay là **bung lại từ
  thu nhỏ** như thư viện (trước: toàn màn hình — dùng `toggleMaximum()`); nút toàn màn hình đổi
  "Thoát toàn màn hình" / `fullscreen_exit`; `startLoading()` vẽ lớp phủ SdLoadingService + lớp
  `modal-resizable--loading` (trước: lớp `c-loading` không hình); `close()` tắt loading; mới
  `toggleEditable()` → `sd-editing-changed`, `isLoading` / `isEditing`.
- **DOM nút như catalog:** `mat-icon-button` đủ lớp + ripple / focus-indicator / touch-target, chỉ `title`.
- **CSS chép nguyên thứ tự `modal-resizable.css`** (cả CSS `mat-icon-button`), giữ thứ hạng ưu tiên; thêm
  token `--mat-sys-on-surface-variant` (icon `#44474e` như catalog — trước ra `#212529`) và reboot font nút.
- So 4 ví dụ catalog (5 panel): DOM, toạ độ, `style` width / right, `data-width`, màu / chữ **trùng**.
  Trang preview dựng lại 3 tab theo 4 biến thể catalog + event log; docs `sd-overlay.md`.

Kiểm: 19 phép thử tương tác PASS. Chi tiết lệch có chủ ý: `_memory/known-gaps.md`. Bản vá:
`reviews/ds-mirror/MODALRESIZABLE-2026-10-13.patch`.

### Changed — `sd-operator` khớp catalog `#c-operator` + mã thư viện

Builder: *„Tiếp tục phần Operator `sd-operator`…“*

- **DOM y hệt catalog:** nút `c-op-trigger mat-mdc-menu-trigger mat-mdc-tooltip-trigger` + `aria-haspopup` /
  `aria-expanded` + thẻ `<mat-menu>`; menu mở là `.mat-mdc-menu-panel.c-op-menu` trong
  `.cdk-overlay-pane` ở `body > .cdk-overlay-container` (trước: lớp nổi con của host), dòng
  `button.mat-mdc-menu-item.c-op-row` + ripple. Tooltip `matTooltip` thay `title`.
- **CSS chép nguyên thứ tự `operator.css`** (styles thư viện + MatMenu + token M2) và reboot nút của
  catalog — nút trước đây mang font UA (Arial).
- **Logic theo thư viện:** `operators` mặc định `[]` (trước: đủ 17 mã); `autoId` → `data-autoId` trên nút,
  nguyên giá trị (trước: `operator-…` trên host); `sd-change` chỉ phát khi đổi giá trị. Bàn phím như
  mat-menu (Enter / Space mở, ↑ ↓ Home End, Enter chọn, Esc / Tab đóng, trả focus về nút), lật menu khi
  thiếu chỗ, bám nút khi cuộn. Nút không còn bị vẽ lại mỗi lần đổi (giữ focus).
- Catalog vẽ nút khác nhau ở `#c-query-bar` / `#c-query-builder` → kit vẽ theo đúng mục chứa nó; query-bar
  vẫn 0 lệch như trước, query-builder DOM nút trùng catalog. Menu toán tử trong popover query-bar: chọn
  xong popover vẫn mở, Esc chỉ đóng menu.
- So 8 nút + 2 menu catalog: **0 lệch**. Trang preview dựng lại 3 tab (2 biến thể catalog + `open()` +
  event log + bảng 17 mã); docs `sd-data.md`.

Kiểm: 23 phép thử tương tác + 4 phép thử trong query-bar / query-builder PASS. Chi tiết lệch có chủ ý:
`_memory/known-gaps.md`. Bản vá: `reviews/ds-mirror/OPERATOR-2026-10-13.patch`.

### Changed — `sd-org-chart` khớp catalog `#c-org-chart` + mã thư viện

Builder: *„Tiếp tục phần Org chart `sd-org-chart`…“*

- **CSS chép lại nguyên thứ tự `org-chart.css` của catalog** (trùng 1:1 styles thư viện), có phạm vi
  `sd-org-chart` thay vì lớp toàn cục; thêm luật reboot nút của catalog — nút thu gọn trước đây mang
  font UA (Arial 13.33px), nay Roboto 14px như catalog.
- **Logic theo mã thư viện:** `option` (`items` / `collapsible` / `itemTemplate` / `onToggle` /
  `autoId`) thắng input rời; `onToggle({ item, expanded })` (trước gọi `(id, expanded)`); trạng thái
  mở / đóng giữ nguyên khi gán items mới; `collapsible` tắt thì bỏ qua `expanded: false`; autoId tiền
  tố đúng `components-org-chart-` (trước `org-chart-`) và gắn cho thẻ / ảnh / tiêu đề / mô tả / nút.
- **Mới: `itemTemplate`** (≙ `[itemTemplate]` / `sdOrgChartItemDef`) — hàm `ctx → HTML`, `ctx` y hệt
  thư viện; `data-sd-org-toggle` để thu gọn từ trong thẻ tuỳ biến. Vẽ lại tại chỗ nên nút giữ focus.
- So 3/3 ví dụ catalog: DOM, toạ độ / màu / chữ, đường nối `:before`/`:after` **0 lệch**. Trang preview
  dựng lại 3 tab, đủ 3 ví dụ catalog (dữ liệu + ảnh chép nguyên) + ví dụ itemTemplate + event log; docs
  `sd-data.md`.

Kiểm: 14 phép thử tương tác PASS. Chi tiết lệch có chủ ý: `_memory/known-gaps.md`. Bản vá:
`reviews/ds-mirror/ORGCHART-2026-10-13.patch`.

### Changed — `sd-preview-image` khớp catalog `#c-preview-image` + mã thư viện

Builder: *„Tiếp tục phần Preview image `sd-preview-image`…“*

- **Viết lại component theo mã thật của thư viện** (`@sd-angular/core` 19.0.10, cùng file với
  preview-pdf): template, mặc định (`showToolbar` / `zoomable` / `downloadable` / `loop` = true), chuỗi
  tiếng Việt, phím tắt, tên phương thức (`updateCurrentImage`, `zoomIn`, `fitToScreen`, `rotate`,
  `retryActive`, `requestClose`…). Mới chạy được: `thumbnailPosition` **top · left · dots · none**
  (trước quy về bottom), trạng thái **"Đang tải ảnh..."**, header ẩn khi rỗng (`title` chỉ hiện khi
  không có ảnh), dung lượng lấy từ file thật khi không khai `size`, ảnh hỏng ở thumbnail
  (`__broken`), lăn chuột / nhấp đúp zoom, kéo di ảnh, vuốt chuyển ảnh, pinch, phím `+ - 0 r R f d`.
- Sửa cho đúng thư viện: zoom bước **10%** (trước 25%); **Esc không còn phát `sd-close`**; nút
  "Vừa khung" luôn còn khi `zoomable="false"` và không có `title`; nhãn toàn màn hình không đổi.
- Theo catalog chỗ catalog khác thư viện: ảnh lỗi **không vẽ toolbar** và vẫn hiện `size` khai sẵn;
  thumbnail mang `data-i` (không có `id`).
- CSS chép nguyên thứ tự `preview-image.css` của catalog + 16 luật thư viện cho phần catalog không
  minh hoạ (fullscreen, header đơn giản, 4 vị trí thumbnail, chấm, spinner, thumbnail lỗi); thêm
  padding UA cho nút điều hướng (reset `*{padding:0}` của kit làm lệch 6px).
- So DOM + số đo 4/4 ví dụ catalog: **0 lệch**. Trang preview dựng lại theo catalog (4 bản scan
  hồ sơ giả lập lấy nguyên từ catalog) + ví dụ top / left / dots / none / tắt cờ / modal; docs
  `sd-overlay.md`. Gỡ helper `sdHasFlag` / `sdIconBtn` không còn ai dùng.

Kiểm: 30 phép thử tương tác PASS (chuyển ảnh · loop · thumbnail · chấm · zoom · xoay · vừa khung ·
phím · lăn · nhấp đúp · kéo · vuốt · thử lại · File · lỗi vẽ · sự kiện). Chi tiết lệch có chủ ý:
`_memory/known-gaps.md`. Bản vá: `reviews/ds-mirror/PREVIEWIMAGE-2026-10-13.patch`.

### Changed — `sd-preview-pdf` chạy pdf.js thật, khớp catalog `#c-preview-pdf` + mã thư viện

Builder: *„Tiếp tục phần Preview PDF `sd-preview-pdf`…“* → chọn **„Nhúng pdf.js vào kit“**.

- **Nhúng pdf.js 4.10.38** — đúng bản `@sd-angular/core` 19.0.10 dùng — ở `design-system/vendor/pdfjs/`
  (đóng gói lại thành script thường để mở được bằng file://; giữ nguyên license Apache-2.0). Viewer tự
  nạp khi trang có `<sd-preview-pdf>`.
- **Viết lại component theo mã thật của thư viện** (`npm pack @sd-angular/core@19.0.10`): template,
  mặc định (`sidebarOpen` / `showToolbar` / `downloadable` = true), chuỗi tiếng Việt, phím tắt, các
  phương thức công khai. Nay chạy thật: số trang ("12 trang"), thumbnail từng trang (vẽ lười, có
  cache), chuyển trang (nút · ô số trang · thumbnail · phím), zoom ± / Vừa trang / Vừa rộng / Ctrl+lăn
  chuột, xoay, tìm chữ toàn văn (phân biệt hoa thường · nguyên từ · ↑↓ · Enter/F3 · tab "Tìm" liệt kê
  kết quả + `sd-search-change`), trạng thái **đang tải %** / **lỗi** (hỏng file · mật khẩu · mạng ·
  khác) với "Thử lại" / "Tải file gốc", `password`, `httpHeaders`. Bỏ `<iframe>` và mọi nút "cần pdf.js".
- Theo thư viện (Rule 18): tab Mục lục hiện "Mục lục sẽ được bổ sung trong phiên bản kế tiếp.",
  "Từng trang" chỉ đổi nhãn, **Esc không còn phát `sd-close`** (chỉ đóng thanh tìm).
- CSS chép nguyên thứ tự `preview-pdf.css` của catalog (bỏ trang giả của demo). So khung với 4 mẫu
  catalog: tên lớp + toạ độ / màu / chữ trùng hết (lệch duy nhất: ô tìm đang focus).
- Trang preview dựng lại theo 3 biến thể catalog (mặc định · tìm kiếm · trạng thái) + modal, dùng PDF
  mẫu 12 trang "Hop_dong_tin_dung_VCB_2026.pdf" (`design-system/preview/assets/sd-preview-pdf-demo.js`,
  có bản khoá mật khẩu `123456`). Docs `sd-overlay.md`, `export.md` (nhúng pdf.js khi export).

Kiểm: 97 trang, 0 lỗi JS; thử tương tác đủ nút / phím / tìm / mật khẩu / file hỏng; ảnh chụp 97 trang
chỉ đổi đúng trang preview-pdf. Chi tiết lệch có chủ ý: `_memory/known-gaps.md`. Bản vá:
`reviews/ds-mirror/PREVIEWPDF-2026-10-13.patch`.

### Changed — Mọi ô nhập dùng DOM Material y hệt catalog (`mat-form-field`), vạch dưới 20px

Builder: *„Đồng bộ tiếp phần còn khác với catalog“* → chọn **„Cả hai nhóm, mọi ô nhập“**.

- **`sd-input`, `sd-textarea`, `sd-select`, `sd-autocomplete`, `sd-date`, `sd-datetime`,
  `sd-date-range`, `sd-chip`, `sd-chip-calendar`** (cùng `sd-input-number` từ trước) in đúng cây
  `mat-form-field` của catalog — notched outline + nhãn nổi, `mat-select` / `mat-date-range-input` /
  `mat-chip-grid` + `mat-chip-row`, hàng `icon-suffix`, `subscript-wrapper` + `mat-error`. Bỏ khung
  `.sd-form-field` / `.sd-label` / `.sd-input` bên trong `sd-*`. CSS chép nguyên thứ tự từng mục
  `css/components/<mục>.css`, giữ đúng độ ưu tiên tương đối của catalog.
- **Vạch dưới 20px như catalog** (host `sd-input` 67.5px thay 47.5px; form thôi giật khi lỗi hiện).
  Ô trong `thead` / `column-filter` / `.filter-row` / `.filter-bar` / `external-filter` / thanh lọc
  mixed tự `hideInlineError`. **Nền ô trong suốt** như catalog (ô lọc của bảng giữ nền trắng).
- Bảng chọn / lịch vẫn nằm trong host nhưng neo sát mép dưới khung (đã trừ vạch dưới).
- Đo bằng bộ so mới `fcmp` (tên lớp từng thẻ theo thứ tự + toạ độ / màu / chữ): c-select · c-textarea ·
  c-chip-calendar **0 lệch**; phần còn lại chỉ là lệch có chủ ý (icon lịch có `role/tabindex` cho bàn
  phím, chữ đang gõ dở trong ảnh mẫu…) — ghi ở `_memory/known-gaps.md`. Ô lọc trong `#c-table`
  khớp từng px; query-bar 6 thanh + 3 popup, query-builder 7 mẫu vẫn 0 lệch.
- **Lỗi thật sửa kèm:** `sd-input-color` gõ mã màu chỉ giữ lại ký tự đầu (dựng lại cả ô sau mỗi
  phím) — nay giữ con trỏ; ô màu nằm đúng chỗ catalog (cuối hàng suffix của `sd-input`).
  `sd-autocomplete` có trạng thái focus như catalog. `sd-date-range` / `sd-chip-calendar` rời ô
  là "đã chạm" (hiện lỗi bắt buộc). `sd-confirm` `withInput({maxlength})` khai thẳng trên `sd-input`.
- Gỡ theo Rule 18: `mode` của `sd-select`; placeholder "Từ/Đến dd/MM/yyyy" do `sd-query-bar` tự ép
  (catalog không có); listener toàn cục "bấm ô → focus `.sd-input`" (nay `sdMatBindContainer`).
- Docs: `sd-form.md` thêm mục **DOM Material dùng chung** (cây DOM, bảng 10 ô, ba điều dễ vấp);
  `ai-instructions/generate-components.md` thêm quy tắc `hideInlineError` cho ô trong hàng công cụ.

Kiểm: 97 trang, 0 lỗi JS; thử tương tác 9 ô (gõ, chọn, xoá, chạm, bàn phím, lịch). **Trang nào tự
chọc vào `.sd-form-field` / `.sd-input` bên trong `sd-*` phải đổi** sang `.mat-mdc-text-field-wrapper`
/ `input.mat-mdc-input-element`. Prototype không sửa: form cao thêm 20px/ô; ô tìm kiếm tự viết nên
khai `hideInlineError`. Bản vá: `reviews/ds-mirror/FORMFIELD-MATERIAL-2026-10-13.patch`.

### Changed — Đồng bộ thêm theo catalog: `sd-input-number` dùng DOM Material, popup `sd-query-bar` ra overlay

Builder: *„Đồng bộ giống Catalog đi“* → chọn **Query Bar + sd-input-number**.

- **`sd-input-number` in đúng cây `mat-form-field` của catalog** (`d-flex` › `mat-form-field.sd-md|sd-sm`
  › `mdc-text-field--outlined` › notched outline + nhãn nổi › `input.mat-mdc-input-element` › hàng
  `icon-suffix` › `subscript-wrapper` với `mat-error`), thay khung `.sd-form-field` chung. CSS chép
  nguyên văn `input-number.css` của catalog (phạm vi `sd-input-number`) + cỡ `sd-sm`. Đo 13 mẫu
  `#c-input-number`: tên lớp từng thẻ trùng cả thứ tự, toạ độ / màu / chữ trùng; ô `<input>` nay cao
  24px như catalog (trước 21px), nền ô trong suốt (trước trắng). Nhãn nổi + khe viền tính như Angular
  (`calc(Wpx × 0.75 + 9px)`), lớp `ng-touched/dirty/invalid` theo trạng thái. `helperText` → icon
  `info_outline` trong nhãn (như `#c-input`); `size="lg"` cũ quy về md.
- **Popup `sd-query-bar` nằm ngoài thẻ host** như overlay CDK: `body > .cdk-overlay-container >
  .cdk-overlay-pane > .mat-mdc-menu-panel`. CSS của thanh đổi phạm vi sang
  `:is(sd-query-bar, :where(.cdk-overlay-pane[data-sd-overlay="query-bar"]))` — giữ nguyên độ ưu
  tiên. Cuộn bên trong panel không còn đóng panel.
- Ô lọc số của `sd-table` thêm `hideInlineError` (đúng `#c-table`), cao 36px như cũ.

Kiểm: 97 trang, 0 lỗi JS; 26 bộ so catalog không đổi (trừ `numc` nay 13/13 ✓); query-bar 6 thanh
+ 3 popup và query-builder 7 mẫu vẫn khớp. Trang nào tự chọc vào `.sd-form-field` / `.sd-input`
bên trong `sd-input-number` phải đổi sang `.mat-mdc-text-field-wrapper` / `input.mat-mdc-input-element`
(trong kit đã đổi hết).

### Changed — `#c-query-bar`: `sd-query-bar` khớp catalog — 6 thanh + 3 popup, toán tử theo bảng `OPERATORS`

Builder: *„Tiếp tục phần Query Bar“*. Đo 6 thanh của catalog và 3 popup đang mở. Sau khi sửa:
**6 thanh 0 lệch / 336 mục, 3 popup 0 lệch / 132 mục** (toạ độ, màu, viền, cỡ / trọng số / line-height
chữ); cây DOM trùng hệt (chi tiết lệch còn lại ở `_memory/known-gaps.md`).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Khung DOM | thẻ vỏ `sd-query-chip-popover` · `sd-query-popover-chip` · `sd-query-field-picker` · `sd-query-actions-bar` · `sd-query-saved-filters-menu`; inline: `sd-query-inline-value-chip` / `-inline-chip` / `-build-chip` | `.qb` bọc ngoài, không thẻ vỏ | khớp |
| 3 popup | `.mat-mdc-menu-panel` `.c-chip-popover` / `.c-field-picker-menu` / `.c-saved-filters-menu` (CSS mat-menu M2) | `.qb-popover` / `.qb-menu` tự chế, popover có nút Áp dụng / Huỷ | khớp — chép nguyên CSS + markup; đóng = commit (không footer); field picker liệt kê MỌI field, field đã dùng mờ + dấu check |
| Mã toán tử | bảng `OPERATORS` của `sd-operator` (`START_WITH`, `END_WITH`, `LESS_THAN`, `GREATER_THAN`) | `START` / `END` / `BEFORE` / `AFTER` | mã catalog; mã cũ vẫn nhận (bí danh) |
| Toán tử trên chip / chip boolean | `sd-operator` **disabled** thay dấu ":" | chữ | khớp |
| Chip chưa có giá trị | không nút xoá | có × | khớp |
| Ô tìm kiếm | 224px (ô nhập Arial UA, đệm `1px 2px`) | 220px | khớp |
| Chip inline | `size` = max(2, độ dài); số `1.250.000.000`; chip values bọc `sd-select.sd-bare.sd-viewed`; chip đang dựng không tính vào "Xóa tất cả (N)" | size +1 (tối thiểu 7); số thô; không thẻ vỏ; đếm cả chip dựng | khớp |
| Icon mặc định theo type | `text_fields` · `tag` · `list` · `event` · `toggle_on` | `payments`, `apartment`, `calendar_today`… | khớp |
| Bộ lọc đã lưu | khoá `sd-query-bar:savedFilters:<key>`; chọn dòng → nạp lại + `(apply)` | khoá `sd-query-bar:<key>`, không apply | khớp (khoá cũ tự chuyển) |

**Lỗi thật đã sửa:** bấm chip (mode popover) không mở được popover — `_render()` thay DOM nên lúc sự
kiện tới `document` thì `e.target` đã rời cây, bộ bắt "bấm ra ngoài" đóng ngay; Esc không commit số
đang gõ dở; đổi toán tử rời BETWEEN để lại `data` dạng `{from,to}`. `sd-operator` (mọi nơi) chỉ có
`.c-op-menu` trong DOM khi đang mở, như overlay của catalog. Preview thêm mục **0. Catalog — 6 biến
thể** đúng dữ liệu portal-fins. Docs `sd-data.md`. 97 trang, 0 lỗi JS; 26 bộ so catalog của các
component khác + query-builder không đổi.

### Changed — `#c-query-builder`: `sd-query-builder` khớp catalog — ô chọn có icon, bề rộng ô, nút, disabled

Builder: *„Tiếp tục phần Query Builder“*. Đo 7 query-builder của 4 mẫu catalog. Trước khi sửa lệch
gần hết mọi hàng (ô chọn rộng 224px thay vì 170/140px, cao 32 thay vì 36px, ô trường thiếu icon,
nút AND/OR font Arial, toán tử cao 28 thay vì 30px → cả cây lệch 4px mỗi hàng). Sau khi sửa: **mọi
khối trùng toạ độ** cả 7.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Ô chọn trường / nguồn giá trị / chế độ ngày / trường so sánh | `qb-opt`: icon 18px + nhãn, cao 36px | chỉ nhãn, 32px | khớp — thêm `sd-select.selectedTemplate` (trải phẳng `sdSelectedDef`), icon mặc định theo kiểu trường |
| Bề rộng ô chọn | đúng `min-width` (phần giá trị `width:0`) | 224px | khớp |
| Nút AND / OR / + / ✕ | font của trang, `.qb-btn` đệm `1px 6px` | Arial, đệm 0 | khớp |
| `sd-operator` | host `inline` → cao 30px trong hàng | `inline-flex`, 28px | khớp (đổi cho mọi chỗ dùng `sd-operator`) |
| `disabled` | khoá nút + × của ô chọn; ô chọn vẽ như thường dưới lớp mờ | ô chọn bị disabled (mất ×, hiện mũi tên) | khớp |

Gỡ theo Rule 18: `addRule()` / `addGroup()` / `removeAt()` (catalog không có). Preview dùng đúng dữ
liệu catalog. Docs `sd-data.md`, `sd-form.md` (`selectedTemplate`). 97 trang, 0 lỗi JS; 26 bộ so
catalog của các component khác không đổi.

### Changed — Icon theo NGỮ CẢNH catalog: `sd-button` trong bảng / modal / drawer / thanh thao tác, icon tự bấm của upload

Builder: *„những phần icon theo Catalog luôn nhé“*. Hai chỗ còn khác ở lượt icon trước, nay theo catalog:

- **Icon `sd-button` đổi theo vật chứa** (khi nút không khai `fontSet`) — catalog vẽ cùng markup
  `<sd-button prefixIcon="…">` là **viền** trong `#c-button` / `#c-tree` / `#c-import-excel` /
  `#c-upload-file` / `#c-section`, nhưng **đặc** trong `#c-table` / `#c-modal` / `#c-side-drawer` /
  `#c-quick-action` / `#c-form-generic`. Kit thêm bộ quan sát DOM `sdIconContextFix()` (một
  `MutationObserver` toàn trang): nút nằm trong nhóm thứ hai → `material-icons`; nằm trong
  `sd-tree` / `sd-import-excel` / `sd-upload-file` → giữ viền (thanh thao tác của cây là viền như catalog,
  của bảng là đặc). Cùng bộ quan sát chỉnh **dạng lớp** của `<mat-icon>` theo mục chứa: trong `sd-table`
  là `mat-icon … mat-ligature-font`, trong `sd-form-render` là dạng rút gọn — đúng DOM của hai mục đó.
- **Upload: `mat-icon.c-zoom` và `mat-icon.c-close` tự bấm được như catalog**, bỏ `<button>` bọc ngoài;
  thêm `role="button"` `tabindex="0"` `aria-label` + Enter/Space để vẫn bấm Tab tới được (Rule 9).
  CSS bỏ các khai báo chỉ dành cho nút (đệm, viền, nền, flex).

Đo lại: 26 bộ so catalog **không đổi một số nào**; vị trí mọi icon trên 97 trang trùng trước/sau (riêng
trang quick action đã dựng lại ở lượt trước); 41 icon section/tree/stepper vẫn trùng catalog. 0 lỗi JS.
**Thấy được trên prototype:** nút có icon trong bảng, modal, side drawer và thanh thao tác hàng loạt nay
icon đặc.

### Verified — `#c-quick-action`: `sd-quick-action` đã khớp catalog — chỉ dựng lại trang preview

Builder: *„Tiếp tục phần Quick action“*. Đo 2 mẫu catalog (thông điệp + hành động · chỉ thông điệp)
trong khung cùng cỡ: vỏ thanh (bóng, bo 8px, nền, `gap` 16px / `padding-right` 16px khi không có
hành động, `z-index`), vị trí (giữa khung, cách đáy 90px), vùng thông điệp, vùng hành động, hai nút
và chữ trong nút **trùng toạ độ**. Phép kit → catalog: API kit đúng ba mục `opened` · `[sdMessage]` ·
`[sdAction]`, không thừa gì. Không sửa component.

Chỉ hai chỗ khác, đều đã ghi: thanh là `position:fixed` (demo catalog nhốt bằng `absolute` và tự ghi
chú "Thanh dùng `position:fixed` trong app"); icon `check` của `sd-button` trong demo catalog là
đặc, mục `#c-button` thì viền (catalog tự mâu thuẫn — kit theo `#c-button`).

Preview `quick-action.html` dựng lại theo đúng hai ví dụ catalog: khung nền + danh sách hồ sơ + nút
bật/tắt `outline secondary` (nền của ví dụ), **cả hai thanh mở sẵn** như catalog, nút không khai
`size` (mặc định `sm`). Trước đây hai thanh cùng neo đáy cửa sổ nên mở cả hai là đè nhau; nay khung
có `transform` để thanh `fixed` nằm trong khung. 97 trang, 0 lỗi JS.

### Changed — Icon trong mọi component: `<mat-icon>` đặc/viền đúng catalog (cả kit, một lượt)

Builder: *„đổi một lượt cho cả kit → ok“*. Kiểm 40 mục catalog có icon, so từng glyph (thẻ · lớp ·
font) giữa catalog và trang preview của kit, rồi đổi phần dựng icon của 30 component:

- **Thẻ + lớp:** `<span class="material-icons-outlined">` → `<mat-icon …>` đúng dạng catalog của
  mục đó — dạng đầy đủ (`mat-icon notranslate … mat-ligature-font mat-icon-no-color`, `role="img"`,
  `data-mat-icon-type="font"`) hoặc dạng rút gọn (`mat-icon … material-icons`) như ô nhập của catalog;
  thêm lớp vai trò của catalog (`sd-suffix-icon`, `cursor-pointer`, `sd-error-icon`, `c-icon-prefix`,
  `c-inform-icon c-material-icon`, `mat-secondary`, `mat-mdc-chip-remove …`, `c-field-item-icon`…).
- **Đặc thay viền** (catalog vẽ `material-icons`): tab (icon + ×), ô nhập/chọn/ngày/khoảng ngày/số/
  autocomplete/inline-text (×, mũi tên, `today`, `cancel`, icon lỗi, gợi ý), bảng (👁, ⋮, menu),
  upload (× ), side drawer / modal / modal-resizable (×), inform (×), anchor, org chart, preview
  ảnh/PDF, label (gợi ý), import excel, autoid inspector, code editor, editor (icon lỗi), badge.
- **Giữ viền** (catalog cũng viền): `sd-button` (theo `#c-button`), query bar, nút tải lên của upload.
- **`sd-badge`: `fontSet` mặc định đổi `material-icons-outlined` → `material-icons`** (catalog chỉ vẽ
  viền khi khai `fontSet="material-icons-outlined"`). Badge/history không khai `fontSet` nay icon đặc.
- CSS: mọi luật trỏ `.material-icons-outlined` trong component có thêm vế `.mat-icon`; thêm style gốc
  `.mat-icon` (không khoá 24×24 — xem chú thích); luật `.sd-error-icon` của editor thu về `sd-editor`.
- AGENTS.md Rule 4: icon bên trong component theo catalog; Rule 4 còn áp cho HTML trang.

Kiểm: 26 bộ so catalog chạy lại trước/sau — không chỗ nào lệch thêm, 4 chỗ khớp hơn (font gợi ý của
`sd-label`, `sd-inline-text`, màu nút phân trang, gợi ý upload). Vị trí của **mọi icon trên 97 trang**
trước/sau trùng nhau (trừ `fit_screen`: bản font đặc của catalog thiếu glyph này — catalog cũng vỡ y vậy;
font Google trực tuyến có đủ). 0 lỗi JS.

### Changed — `#c-section` lượt 3 + `#c-tree` + `#c-stepper`: icon `<mat-icon>` đặc như catalog, gỡ bí danh slot

Builder: *„Chỗ khác catalog thì làm giống catalog đi“*.

- **Icon dựng đúng DOM catalog** — `<mat-icon role="img" class="… mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color|mat-primary" aria-hidden="true" data-mat-icon-type="font">` qua hàm chung `sdMatIconHtml()` / `sdMatIconEl()`, cùng style gốc `.mat-icon` (24×24, cắt tràn, căn baseline như font của Google):
  - `sd-section`: chevron thu gọn.
  - `sd-tree`: mũi tên mở nhánh + icon dòng **đổi sang đặc** (thư mục đặc, như catalog); nút ⋮ và icon menu lệnh `<mat-icon>` outlined (catalog cũng outlined).
  - `sd-stepper`: ký hiệu `create` / `done` trong vòng tròn và icon cạnh nhãn bước **đổi sang đặc**.
  - Đo lại 41 icon của 3 mục catalog: thẻ, lớp, font, cỡ, màu trùng hết; toạ độ các component không đổi.
  - AGENTS.md Rule 4: thêm các icon này vào danh sách ngoại lệ đặc.
- **Gỡ bí danh `slot="header-right"` / `slot="header-left"` của `sd-section`** (catalog không có). Đã chuyển sang `<div class="d-flex align-items-center gap-8" sdHeaderRight>` — cùng hình — ở pattern Add, `generate-skeletons.md` và 4 trang prototype (`tao-workitem`, `sua-workitem` gồm cả JS nhân bản luồng, `tra-cuu-cam-nang`, `tra-cuu-cam-nang-v2`).

97 trang, 0 lỗi JS.

### Changed — `#c-section` lượt 2: `sd-section` giống y hệt catalog — bỏ mọi chỗ lệch có chủ ý

Builder: *„Không được khác Core UI catalog, làm giống y hệt“*. Đo lại 5 mẫu catalog — toạ độ, màu,
**lớp CSS và style nội tuyến** của vỏ / header / vùng trái / vùng phải / icon / thân / hàng item đều trùng.

| | Lượt 1 | Nay (= catalog) |
|---|---|---|
| Margin của component | `margin-bottom:16px` | không có; 16px giữa các section xếp chồng chuyển sang bố cục trang (`page-patterns.css`) — chụp so 97 trang, không trang nào xê dịch |
| Chữ trần trong ô giá trị `sd-section-item` | 500 · `--sd-black500` | kế thừa trang (`div[style=flex:1]`, không lớp chữ) — muốn đậm thì bọc `span.T14M` như ví dụ catalog |
| Chevron | `material-icons-outlined` | `material-icons` (ĐẶC) — thêm vào ngoại lệ Rule 4 của AGENTS.md |
| Bàn phím | `role="button"` `tabindex` `aria-expanded`, Enter/Space | bỏ — catalog không có |
| Thu gọn | giữ `.c-shadow-section` + `.c-section-collapsed` | bỏ lớp `c-shadow-section` như catalog |
| Lớp DOM | lớp riêng của kit | thêm đủ lớp catalog: `rounded-8 bg-white c-shadow-section` · `d-flex align-items-center justify-content-between w-full px-16 py-8 cursor-pointer` · `p-16` / `c-no-padding-body` + `style="border-top:…"` · `div[style="flex: 1;"]` |
| `avatar` | deprecated, còn chạy | **gỡ**; 3 trang prototype đã sửa (bỏ ô số ở "Luồng 1/2" vốn đã có số trong tiêu đề; card drawer ủy quyền thêm "1. " / "2. ") |

Thêm utility `.rounded-8` (sd-core). `shell.js` và `page-patterns.css` đọc `[hidden]` thay cho lớp
`c-collapsed`. 97 trang, 0 lỗi JS.

### Changed — `#c-section`: `sd-section` khớp catalog — header không viền, icon 24px, chevron, thu gọn, hàng `sd-section-item`

Builder: *„Tiếp tục phần Section“*. Đo 5 section catalog (title + subTitle · icon + collapsible +
`[sdHeaderRight]` · đang thu gọn · `noPaddingBody` + `sd-section-item` 180px · `hideHeader`).
Sau khi sửa, mọi mốc trùng toạ độ: vỏ (nền, bo, bóng), header, icon, tiêu đề, phụ đề, nút trong
`sdHeaderRight`, chevron, đường kẻ, thân, từng hàng / nhãn / giá trị.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Đường kẻ dưới header | `border-top` #e6e6e6 của **body** (không có khi `hideHeader`; thu gọn thì mất theo body) | `border-bottom` của header — section thu gọn vẫn có vạch ở đáy | khớp |
| Chiều cao header | không min-height: 40px (chỉ tiêu đề) / 56px (có phụ đề) | `min-height:48px` — section chỉ tiêu đề cao thừa 8px | khớp |
| Icon | `span.mr-8` outlined **24px** | 20px, khe 8px | khớp |
| Chevron | `div > mat-icon` 24px, màu chữ, sát ngay sau `[sdHeaderRight]` | `button` đệm 4px màu xám, cách 8px, `aria-label` tiếng Anh | khớp — cả header là vùng bấm, có Enter/Space + `aria-expanded` |
| Con trỏ tay | header **luôn** `cursor-pointer` | chỉ khi collapsible | khớp |
| Thu gọn | body `hidden`, vỏ **mất bóng** | trượt `max-height` 0 ↔ 2000px, giữ bóng; nội dung dài hơn 2000px tràn khỏi card | khớp (không còn trần 2000px) |
| `[sdHeaderRight]` | phần tử chiếu nguyên vẹn | các con bị trải ra | khớp (`slot="header-right"` cũ vẫn trải ra như trước) |
| Hàng `sd-section-item` | 38px (giá trị kế thừa cao dòng trang 21px), kẻ dưới **cả hàng cuối**, nhãn co được | 37px, hàng cuối không kẻ | khớp |

Thêm: `el.collapsed` (đọc/ghi) và sự kiện `sd-collapsed-change` (`detail.collapsed`) ≈ `[(collapsed)]`;
`title` / `subtitle` / `label` / `labelWidth` đổi lúc chạy thì hình đổi theo.

Gỡ theo Rule 18: `field` của `sd-section-item` (tooltip QA — cùng lý do đã gỡ khỏi `sd-input`;
dọn luôn chỗ `sd-form.md` / `generate-components.md` còn hướng dẫn gắn `field`). `avatar`
**thôi hướng dẫn** (docs, skeleton, pattern Add) — card đánh số ghi số trong `title`; runtime còn
giữ dạng deprecated vì 4 trang prototype `cam-nang-phan-quyen` đang dùng (xem known-gaps).

Preview `section.html`: 5 mục đúng catalog ở đầu trang, bỏ các ví dụ trùng và ví dụ `avatar`,
bảng thuộc tính viết lại theo API catalog. 97 trang, 0 lỗi JS.

### Changed — `#c-side-drawer`: `sd-side-drawer` khớp catalog — tiêu đề, footer, lớp đang tải, thân dạng thẻ

Builder: *„Tiếp tục phần Side drawer“*. Đo 3 drawer catalog (hẹp 480px · rộng 800px đang
tải · header tuỳ biến + thân dạng thẻ 560px). Sau khi sửa, mọi mốc trùng toạ độ: tấm trượt
(nền, bóng), header, tiêu đề, nút ×, nút `sdHeaderRight`, thân, thẻ `.content-wrapper`, footer
và nút trong footer, lớp phủ đang tải + spinner, nền mờ.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Tiêu đề | chữ trần trong `.sd-side-drawer-title`, 20px/28px/500, khối | bọc `span.T16M`, title là flex + gap 12px | khớp; đổi `title` lúc chạy thì tiêu đề đổi theo |
| Footer | chỉ `padding:8px` + kẻ trên — `[sdFooter]` tự căn | footer tự flex, dồn phải, gap 8px | khớp (bí danh `slot="footer"` vẫn căn phải) |
| `startLoading()` | DOM của SdLoadingService: `div.sd-loading` trắng 60% + vòng 5rem | lớp riêng trắng 80% + vòng 32px | khớp |
| Thân dạng thẻ | lớp global `.side-drawer-body-custom` của portal | không có | thêm |
| DOM | `div.sd-side-drawer.sd-side-drawer-active` rồi nền mờ đứng sau | nền mờ trước, `.sd-side-drawer-panel` | theo catalog (giữ lớp cũ cho prototype) |

Preview `side-drawer.html` + pattern `add-side-drawer.html` + `sd-overlay.md`: `[sdFooter]` dùng class
căn của catalog; thêm 3 mục đúng catalog ở đầu preview. 97 trang, 0 lỗi JS.

### Changed — `#c-stepper`: `sd-stepper` khớp catalog — dòng chữ, đệm nội dung, "Optional", lỗi ẩn, bước khoá

Builder: *„Tiếp tục phần Stepper“*. Đo 4 stepper catalog (ngang · `labelPosition="bottom"` ·
dọc · linear + optional + icon) và trạng thái rê chuột của 15 header. Sau khi sửa, mọi header,
vòng tròn, số/ký hiệu, nhãn, icon nhãn, "Optional", đường nối, khối nội dung và nút trong bước
trùng toạ độ; 15/15 trạng thái rê chuột trùng.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Dòng chữ nhãn / số trong vòng tròn | thừa hưởng trang (đo 21px) | `normal` (16px) — header `bottom` thấp 5px | khớp |
| Đệm khối nội dung (ngang) | `0 24px 24px` | 0 — nội dung sát mép, thiếu 24px dưới | khớp |
| Nhãn bước tuỳ chọn | "Optional" 12px/500, .54 | "Không bắt buộc" 12px/400 xám nhạt | khớp |
| `state="error"` / `errorMessage` | không hiển thị gì (portal tắt `showError`) | tô đỏ + dòng lỗi | không hiển thị |
| Bước chưa với tới (linear) | `aria-disabled="true"`, con trỏ mặc định, nền rê chuột #00000005 | như bước thường | khớp |
| Vùng bấm | cả header bước | chỉ vòng tròn | cả header |

Gỡ theo Rule 18: `autoId`, method `goTo()` (catalog: `next()` · `previous()` · `reset()`).
Preview `stepper.html`: thêm 4 mục đúng catalog ở đầu (nút trong bước chạy thật). 97 trang, 0 lỗi JS.

### Changed — `#c-tab`: `sd-tab-group` đo lại bằng font catalog — giãn chữ, gạch chân, segmented, pills hover

Builder: *„Tiếp tục phần Tab“*. Lượt trước so computed style với font dự phòng; lượt này đo
toạ độ thật của 5 nhóm tab catalog (line · đóng được · pills · segmented · `color="success"`)
và trạng thái rê chuột của cả 19 tab. Sau khi sửa, mọi tab / chữ / icon / badge / nút × /
gạch chân trùng toạ độ, 19/19 trạng thái hover trùng màu.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Giãn chữ nhãn + badge | `.006rem` (title-small-tracking, đo 0.096px) | `normal` — mỗi tab hẹp 1–2px, tab thứ 4 lệch 4px | khớp |
| Gạch chân sau khi webfont tải | đúng bề ngang tab | đo một lần lúc dựng, lệch tới 7px khi Roboto tải xong | đo lại khi thanh tab đổi cỡ và khi `document.fonts` xong |
| Header `segmented` | giãn hết bề ngang (inline-flex bị blockify) | co theo nội dung | khớp |
| Rê chuột viên `pills` đang chọn | nền nhạt `--sd-tab-badge-bg` + phủ 12%, chữ trắng | giữ nền primary | khớp (xem known-gaps) |

Gỡ `autoId` khỏi `sd-tab-group` (Rule 18 — bảng API `#c-tab` không có). Preview `tab-group.html`:
thêm 5 mục đúng catalog ở đầu. 97 trang, 0 lỗi JS.

### Changed — `#c-table`: `sd-table` dựng lại theo catalog — đầu bảng, cột chọn, cột lệnh, phân trang, thanh thao tác hàng loạt

Builder: *„Tiếp tục phần Table“*. Đo 3 biến thể của catalog (đầy đủ · đang tải · trống) với
kit cùng `SdTableOption`. Sau khi sửa, **mọi ô trùng toạ độ**: 9 cột đầu bảng (nền, tiêu đề,
mũi tên sắp xếp, 4 kiểu ô lọc), 4 dòng × 9 ô (checkbox, 2 nút lệnh, chữ, badge), đường kẻ
dòng, chân bảng (3 nút, „Đang hiển thị“, ô 84px, „1-5/37“, ‹ ›), thanh thao tác (khối số,
thông điệp, 3 nút), lớp phủ đang tải + spinner, khối trống + 2 nút. Lệch duy nhất: ô checkbox
0.1px (làm tròn scale).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Cột `#` | không có | luôn có (tắt bằng `no-index`) | gỡ |
| Cột chọn | 42px dính trái, `mat-checkbox.px-8` thu 85% | `<input>` thô 16px | `sd-checkbox` y số đo |
| Lệnh trên dòng | `option.commands` → cột dính trái sau cột chọn, nút icon 24px + `more_vert` | chỉ có cột `type: menu` riêng của kit | dựng `commands` |
| Đầu bảng | `c-header-title.mat-sort-header` + `column-filter`, mũi tên ở mép phải | nút sort cạnh chữ | đúng DOM catalog |
| Ô lọc ngày | `sd-date-range` „Từ – đến“ cho cả date và datetime | `sd-date` | đổi |
| Ô dữ liệu | `td.px-0 > desktop-cell.px-8`, không đệm dọc, chữ .87 giãn .016rem | đệm 8px (ô 2 dòng cao 56px), #212121 | khớp, dòng luôn 40px |
| Đường kẻ dòng | ô của `tr.c-detail-row` 1px #f2f2f2 | không có | khớp |
| Rê chuột dòng | không có nền | nền --sd-black100 | gỡ |
| Phân trang | `mat-paginator` | `<select>` + 4 nút | khớp |
| Thanh chọn nhiều | `selector-action` (sd-quick-action) | pattern `snackbar-batch` ngoài bảng | của chính sd-table |
| Đang tải | `.c-loading` + spinner 100px | không có | có (chế độ server) |
| Số mặc định | 2 số lẻ | 0 | 2 (thêm `precision: 0` cho 27 cột số có sẵn) |

Thêm theo catalog: `option.columns` (kèm `width`, `transform`, `useBadge`), `option.items` dạng
hàm nhận `filter` + `orderBy/orderDirection`, `option.commands`, `selector.actions[].click(rows)`.
Pattern `snackbar-batch` gỡ khỏi `browse-page`, `browse-page-outgrid`, `table` (pattern),
`generate-components.md`, `sd-data.md`. Preview `table.html`: thêm 3 mục đúng catalog ở đầu.
`sd-date-range` không nhãn nay luôn hiện placeholder „Từ – đến“. 97 trang, 0 lỗi JS.

### Changed — `#c-tree`: `sd-tree` khớp catalog — icon dòng, nút ⋮, menu lệnh

Builder: *„Tiếp tục phần Tree“*. Đo 4 cây mẫu của catalog (tĩnh · chọn nhiều + thanh thao
tác · lệnh trên từng dòng với menu mở · lazy đang tải) với kit cùng dữ liệu. Sau khi sửa, mọi
dòng trùng toạ độ: nền dòng (thường / chọn / rê chuột), mũi tên, checkbox, icon, nhãn, nút ⋮,
spinner; menu lệnh (vị trí, bóng, từng mục, icon, chữ); thanh thao tác (khối số, thông điệp,
nút „Gửi duyệt“, nút ❌).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Icon dòng | 20px, màu primary `#AE7129` | glyph 24px tràn ô 20px (bị `.material-icons-outlined` đè), màu chữ dòng `#102047` | khớp |
| Nút ⋮ | `inline-block` (Material đè `inline-flex`), nút kế thừa cỡ chữ → icon cách đỉnh 1px | `inline-flex` canh giữa, icon thấp hơn 3px | khớp |
| Chữ menu lệnh | 14px **500**, giãn .006rem | 400, không giãn (menu hẹp hơn 1.8px) | khớp |
| Vị trí menu | dưới đỉnh dòng 36px, sát mép phải | 40px, cách mép 4px | khớp |

Gỡ theo Rule 18: `autoId`, `expand()` / `collapse()` / `clearSelection()` / `selectedIds`
(không có trong API catalog), tooltip „Bỏ chọn“ trên nút ❌ (giữ `aria-label`). Thêm setter
`selectedItems` / `tree` vì có trong bảng API. Preview `tree.html`: hai mục chọn nhiều / lệnh
dùng đúng dữ liệu `plans` của catalog, chọn sẵn 2 kế hoạch qua `selectedItems`; `sd-data.md`
cập nhật bảng method. 97 trang, 0 lỗi JS.

### Changed — `#c-upload-file`: `sd-upload-file` khớp catalog — nhãn sd-label, ô ảnh, hàng tài liệu, modal „Xem ảnh“

Builder: *„Tiếp tục phần Upload File“*. Đo 5 ô mẫu của catalog (rỗng · bắt buộc đã touched ·
3 tài liệu · 4 ảnh đã tải / rê chuột / đang tải / lỗi · disabled `maxOfImage=3` „+2“) và modal
PreviewComponent. Sau khi sửa, mọi mốc trùng toạ độ: nhãn, dấu *, mô tả, icon gợi ý, ô tải
lên + icon, từng ô ảnh, nút xoá, nút phóng to, spinner, ảnh lỗi, overlay „+2“, từng hàng tài
liệu (icon, tên, dung lượng, nút ×), dòng lỗi; trong modal: cột thumbnail, viền thumbnail đang
chọn, icon tài liệu 64px, tên, nút „Tải file“, nút ‹ ›.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Nhãn | `<sd-label>`: T14M · * đỏ · icon `info_outline` khi có `helperText` · mô tả T12R xám | `label.sd-label-top` + `div.sd-upload-desc`; `helperText` là dòng chữ dưới ô | khớp (dựng bằng `sd-label` của kit) |
| Ô ảnh | `img{vertical-align:middle}`; nút xoá bám `.c-area` | ảnh trên baseline (ô ảnh dọc cao thêm 6px, ảnh ngang lệch 3px); nút xoá bám khung ảnh | khớp |
| Đang tải | `mat-spinner` 18px sát trái, giữa dọc | vòng 20px có vệt xám, giữa ô | khớp |
| Ảnh lỗi | `c-area-error` + ảnh thay thế | không bao giờ hiện (thiếu bắt `error`) | khớp |
| Hàng tài liệu | tên `#007bff`; „- 2.457,63KB“ xám `text-black400` | tên màu primary; `2458KB` làm tròn | khớp |
| `preview()` | modal „Xem ảnh“ 60vw: thumbnail MỌI tệp bên trái, ảnh/tài liệu giữa, ‹ ›, „Tải file“ | `sd-preview-image` nền tối, thumbnail dưới, chỉ ảnh | khớp |

Gỡ theo Rule 18 (catalog không có): `autoId`, `maxWidth`, `maxHeight`, `imageValidator`,
`getFiles()`, khối CSS mobile phóng nút lên 44px và các class chết. Preview `upload-file.html`:
thêm 5 mục đúng catalog ở đầu (ảnh minh hoạ là hình SVG của catalog); `sd-form.md` cập nhật
bảng thuộc tính. 97 trang, 0 lỗi JS.

### Verified — `#c-view`: `sd-view` đã khớp catalog, không phải sửa

Builder: *„Tiếp tục phần View“*. Đo 14 mẫu của catalog (label + display ×6 · hyperlink ×3 ·
giá trị rỗng ×2 · không nhãn · nội dung riêng `#sdValue` ×2) với kit cùng nội dung: markup
(`div.T14R.text-black400` + `div.T14M` / `<a>`), toạ độ chữ, cỡ / độ đậm / line-height, màu
link `#007bff` không gạch chân (gạch khi hover), chuỗi rỗng `--`, bỏ dòng nhãn khi không có
label — **trùng hết**. Lệch duy nhất là màu chữ `#212529` của khung demo catalog (kit
`#212121`, đã ghi từ trước). Không đổi code; ghi phần còn lại vào `_memory/known-gaps.md`.

### Changed — `#c-autocomplete`: `sd-autocomplete` khớp catalog — panel gợi ý, dòng gợi ý, cụm icon đuôi

Builder: *„Tiếp tục phần Autocomplete“*. Đo 7 ô mẫu của catalog (rỗng · đã chọn · panel
đang mở với „Viet“ · bắt buộc lỗi · disabled · viewed · viewed="inline") và 4 dòng gợi ý
trong panel. Sau khi sửa, ô và panel trùng toạ độ từng mốc: chữ dòng gợi ý, icon kính lúp,
nút ×, viền/bo/bóng panel. Còn lại: vùng 20px dưới khung (chờ Builder quyết), hộp `<input>`
dùng chung của khung form (tâm chữ lệch 0.25px — đã ghi từ trước).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Panel gợi ý | không viền, bo `0 0 4px 4px` (mở xuống), bóng mức 8 của Material | viền 1px xám, bo đủ 4 góc, bóng nhạt `0 4px 12px` | khớp |
| Dòng gợi ý | chữ rgba(0,0,0,.87) giãn .006rem; hover nền đen 4%; đang chọn nền đen 12% + chữ primary | #212121 không giãn; hover --sd-black100; đang chọn nền --sd-primary-light | khớp |
| Cụm icon đuôi | cách chữ 12px, icon cuối cách mép phải 12px | sát chữ, cách mép 16px | khớp |

Preview `autocomplete.html`: thêm mục „Panel gợi ý đang mở“ (gõ sẵn „Viet“), ô bắt buộc hiện
lỗi sẵn như catalog; dòng bị khoá bởi `disabledField` đổi sang **VietABank** đúng dữ liệu
mẫu của catalog (trước kit khoá Vietbank). 97 trang, 0 lỗi JS.

### Decided — `sd-chip-calendar` disabled: giữ nút ×, theo catalog

Builder: *„trong Core UI catalog ghi là không rồi mà, mọi thứ tuân theo Core UI“*.
Catalog `#c-chip-calendar` không ghi việc ẩn nút × khi disabled → kit **không đổi gì**
(không suy từ `sd-chip`). Đóng câu hỏi trong `_memory/known-gaps.md`; thêm bài học vào
`_memory/lessons.md`.

### Changed — `#c-checkbox`: `sd-checkbox` khớp catalog — cao 28px, disabled giữ màu nhãn, lỗi không tô viền; gỡ 5 thuộc tính

Builder: *"Tiếp tục phần Checkbox"*. Đo 13 ô mẫu của catalog (chưa / đã chọn · disabled ×2 ·
6 màu · lỗi inline · viewed ×2) với kit cùng nội dung. Sau khi sửa, cả 13 ô trùng toạ độ ô
tích, dấu tích, chữ nhãn, dòng lỗi và màu từng trạng thái.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Mật độ | `.mdc-checkbox{padding:5px}` → vùng bấm / state layer **28px**, ô ở (5,5), cả cụm cao **28px** | 40px, ô ở (11,11), cụm cao 46px | khớp — `sd-tree` cũng tự khớp luôn (ô 23.8px như catalog) |
| Nhãn | 14px/20px rgba(0,0,0,.87), giãn **.016rem** | #212121, không giãn | khớp |
| Viền ô chưa tích | rgba(0,0,0,.54) | #757575 | khớp |
| Disabled | nhãn **giữ màu**, con trỏ thường; ô chưa tick nền --sd-light + viền --sd-black300; ô đã tick nền đen 38% | nhãn xám, con trỏ cấm, ô chưa tick trong suốt, ô đã tick #bfbfbf | khớp |
| Lỗi inline | chỉ có dòng `mat-error` 14px/21px #f44336 bên dưới — **ô không đổi viền đỏ** | viền đỏ + dòng 12px/16px | khớp |

**Gỡ (Rule 18 — catalog không có, chỉ trang preview dùng):** `size`, `viewed="inline"`,
`indeterminate`, `helperText`, `error`. Markup cũ vẫn chạy (bị bỏ qua; `viewed="inline"`
coi như xem tĩnh). Ô "chọn một phần" trong catalog là `mat-checkbox` thuần (màu indigo
#3f51b5 của theme M2), không phải `sd-checkbox`. Giữ `value` / `name` (attribute HTML) và
`checked` (bí danh model). Preview bỏ mục "Size", "Legacy" và ví dụ "Chọn tất cả".

**Lỗi tự bắt được:** khối CSS màu state layer theo `color` có dấu phẩy thừa sau `}`
(`{ … },`) — trình duyệt bỏ gần hết các luật đó (rê chuột vào ô `color="success"` vẫn ra
vòng nâu), và nuốt luôn luật đứng ngay sau. Đã viết lại, kiểm toàn file không còn `},`.

Preview `checkbox.html`: thêm 5 mục mẫu đúng catalog ở đầu trang. 97 trang, 0 lỗi JS.

### Changed — nút xoá trên chip (`sd-chip`, `sd-chip-calendar`) dùng icon ĐẶC

Builder: *"icon close trong chip và chip calendar dùng dạng icon filled"*. Đổi nút xoá
`cancel` từ `material-icons-outlined` (vòng tròn rỗng) sang `material-icons` (vòng tròn
đặc) — đúng `mat-icon.mat-mdc-chip-remove.material-icons` của catalog `#c-chip` /
`#c-chip-calendar`. Cỡ 18px, màu, độ mờ .54 và vị trí giữ nguyên. Ghi thành ngoại lệ
Rule 4 trong `AGENTS.md` (cùng nhóm với icon của `bpm-kpi-card`). Font `Material Icons`
đã có sẵn trong `shell/template.html` và các trang preview.

### Changed — `#c-chip`: `sd-chip` khớp catalog — khung 74px, chip đúng bề ngang, disabled không có nút xoá

Builder: *"Tiếp tục phần Chip"*. Đo 6 ô mẫu của catalog (2 chip · đang gõ · lỗi bắt buộc ·
vượt max · disabled · viewed) với kit cùng nội dung. Sau khi sửa, cả 6 ô trùng toạ độ từng
chip, chữ chip, nút ×, ô nhập, nhãn, dòng lỗi. Còn lại: vùng 20px dưới khung (chờ Builder
quyết), icon × đặc của catalog (Rule 4), màu `#212529` của khung demo.

Cùng nhóm lệch với `sd-chip-calendar` vừa sửa (hai component dùng chung `mat-chip-grid`):

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Khung cỡ md | lưới chip `margin-top:10px`, infix đệm dưới 8px, ô nhập **không** có lề trên → rỗng 43.5px, 2 chip + ô nhập xuống hàng **74px** | đệm 5/5, căn giữa → 68px, chip cao hơn 4px | khớp |
| Vị trí / bề ngang chip | chip đầu x=16; đệm trái 12 + nhãn + × sát mép phải; nhãn giãn .006rem | x=24; đệm phải 4 + khe 2; nhãn 0.496px → mỗi chip rộng hơn 6–14px | khớp |
| Ô nhập | `flex: 1 0 150px`, lề trái 8px — đủ chip thì xuống hàng | `flex:1; min-width:120px` → chen cùng hàng chip | khớp |
| Disabled | chip **không còn nút xoá**, ô chính đệm phải 12px | vẫn hiện × (tabindex −1) | khớp |
| viewed | nối bằng `,` **không** khoảng trắng | `, ` | khớp |
| `viewed="false"` | không xem | vẫn xem tĩnh | khớp |

Preview `chip.html`: thêm 4 mục mẫu đúng catalog ở đầu trang. 97 trang, 0 lỗi JS.

### Changed — `#c-chip-calendar`: `sd-chip-calendar` khớp catalog — khung 52 / 84px, chip đúng bề ngang, lịch sát mép ô

Builder: *"Tiếp tục phần Chip calendar"*. Đo 3 ô mẫu của catalog (3 chip · lịch đang mở ·
lỗi bắt buộc) và 11 mốc trong lịch với kit cùng nội dung. Sau khi sửa, ba ô trùng toạ độ
từng chip, chữ chip, nút ×, ô nhập, nhãn, dòng lỗi; lịch trùng từng mốc. Còn lại: vùng 20px
dưới khung (chờ Builder quyết), icon × đặc của catalog (Rule 4), màu `#212529` của khung demo.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Khung cỡ md | `mat-chip-grid{margin-top:10px}` + infix đệm dưới 8px, ô nhập lề trên 10px → rỗng **52px**, 3 chip **84px** (chip một hàng, ô nhập xuống hàng) | 43.5px rỗng, 76px có chip, căn giữa | khớp |
| Vị trí chip | chip đầu ở x=16 (danh sách lùi −8px, mỗi chip lề trái 8px) | x=24 | khớp |
| Bề ngang chip | đệm trái 12 + nhãn + × 18px **sát mép phải**; nhãn giãn **.006rem** | đệm phải 4 + khe 2; nhãn kế thừa 0.496px của khung → chip rộng hơn ~24px, chip thứ 3 rớt xuống hàng 2 | khớp |
| Nhãn lúc nghỉ (khung rỗng 52px) | cách mép trên 13px (không nằm giữa) | nằm giữa khung | khớp |
| Lịch mở | `mat-menu` sát mép dưới khung (khe 0) | khe 4px | khớp |
| Khung khi lịch mở | trạng thái focus: viền --sd-black200 dày 2px, nhãn primary | viền NÂU + quầng ngoài | khớp |
| `viewed="false"` | không xem | vẫn xem tĩnh | khớp |

Sửa kèm: chip `removable="false"` có lại đệm phải 12px; bỏ luật CSS mồ côi `.sd-field-suffix`
của icon `today` đã gỡ từ trước. Preview `chip-calendar.html`: thêm 3 mục mẫu đúng catalog ở
đầu trang (có lịch mở sẵn). 97 trang, 0 lỗi JS.

### Changed — `#c-date`: `sd-date` khớp catalog — nút xoá, icon `today`, hàng suffix cỡ sm; sửa lỗi bấm × không xoá

Builder: *"Tiếp tục phần Date"*. Đo 10 ô mẫu của catalog (rỗng · có giá trị · bắt buộc ·
disabled · lỗi touched · min + hideInlineError · sm · lịch đang mở · viewed có / không giá
trị) và 12 mốc trong lịch. Sau khi sửa, cả 10 ô trùng toạ độ nút ×, icon `today`, icon lỗi,
chữ; lịch trùng từng mốc (khe 0 + bóng mức 4 đã sửa ở lượt `#c-date-range`). Còn lại: vùng
20px dưới khung (chờ Builder quyết), vòng "hôm nay" theo ngày thật.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Nút × | `sd-clear-btn sd-hover`, luôn có ở ô có giá trị kể cả `required` (API không có `clearable`), ẩn khi disabled | phải khai `clearable`, luôn hiện, ẩn khi `required` | khớp |
| Icon `today` | `mat-icon.cursor-pointer.sd-suffix-icon` 20px (sm 16px) #757575, giữ màu khi disabled, cách mép phải 12px (sm 8px) | `<button>` icon 18px, cách mép 17px, xám nhạt khi disabled | khớp |
| Icon lỗi `hideInlineError` | 20px, trước nút × (khe 8px); rê chuột vào ô lỗi thì sẫm #BA200E | 18px, lệch 30px | khớp |
| Giá trị khi disabled | `--sd-black400` | `.87` đen | khớp |
| viewed rỗng | `-` (một gạch) | `--` | khớp |
| `viewed="false"` | không xem | vẫn thành xem tĩnh | khớp |

**Hàng suffix cỡ sm — dùng chung.** Luật Material `.sd-sm .mat-mdc-form-field-icon-suffix
{padding:0 8px; gap:4px}` + icon 16px nay áp cho `sd-input`, `sd-input-number`,
`sd-datetime`, `sd-date` (trước chỉ có luật cỡ md).

**Gỡ (Rule 18):** `clearable` — markup cũ vẫn chạy, bị bỏ qua. `minDate` / `maxDate` đổi
vai thành **bí danh** của `min` / `max` (catalog dùng `[min]` / `[max]`); hành vi không đổi.
Bỏ luôn khối CSS `sd-date-suffix-btn` / `sd-date-clear-btn` vì không còn component nào dùng.

**Lỗi tự bắt được khi test — sửa cho cả `sd-date`, `sd-datetime`, `sd-input-number`:**
bấm × khi con trỏ đang ở trong ô thì **ô không xoá**. Nguyên nhân: chốt model → dựng lại
DOM → trình duyệt bắn `blur` lên ô chữ CŨ (vẫn mang giá trị cũ) → handler blur chốt lại
giá trị cũ. Sửa: cờ `_inRender` chặn lượt blur đó, và nhấn chuột lên × / icon đuôi không
làm mất focus ô chữ (như `matSuffix`). Đã thử: xoá khi đang focus, gõ rồi rời ô, gõ rồi bấm
icon lịch — cả ba component.

Preview `date.html`: thêm 5 mục mẫu đúng catalog ở đầu trang (có lịch mở sẵn), bỏ ví dụ
`clearable`, cập nhật bảng thuộc tính. 97 trang, 0 lỗi JS.

### Changed — `#c-date-range`: `sd-date-range` khớp catalog — cao 44px, giãn chữ, hàng icon đuôi, lịch sát mép ô

Builder: *"Tiếp tục phần Date range"*. Đo 8 ô mẫu của catalog (rỗng · có khoảng ·
bắt buộc · disabled · lỗi touched · sm · lịch đang mở · viewed) và 15 mốc trong lịch với
kit cùng nội dung. Sau khi sửa, cả 8 ô trùng toạ độ chữ nhãn, hai ô ngày, dấu `–`, hai
icon, dòng lỗi; lịch trùng từng mốc (thanh tiêu đề, nhãn thứ, ô đầu/cuối khoảng, dải giữa).
Còn lại: vùng 20px dưới khung (chờ Builder quyết), nền trắng của khung.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Chiều cao khung | md **44px**, sm **34px** (khác 43.5 / 32 của ô khác) | 43.5 / 32 | khớp |
| Dòng chữ | cao 24px, thấp hơn tâm khung 2px | 21px, nằm giữa | khớp |
| Giãn chữ 0.496px | có ở nhãn, thẻ mirror (quyết định bề ngang ô) và dấu `–`; chỉ `<input>` là `normal` | `normal` cả cụm (ghi chú cũ đo sai) → ô "Từ" hẹp 5px, dấu `–` + ngày "đến" lệch trái 5px, nhãn hẹp 10px | khớp |
| Icon `cancel` / `today` | 20px (sm 16px), khe 8px (sm 4px), icon cuối cách mép phải **20px** (sm 12px) — thẻ rỗng `mat-date-range-picker` ăn thêm một khe | 18px, khe 4px, cách mép 16px | khớp |
| Ô disabled có giá trị | vẫn hiện `cancel`, hai icon giữ màu #757575, placeholder rỗng | ẩn `cancel`, `today` xám nhạt | khớp (nút ở trạng thái disabled, bấm không làm gì) |
| Lịch | nằm **sát** mép dưới khung (khe 0), bóng mức 4 của Material | khe 4px, bóng mức 8 | khớp — **áp cả cho `sd-date`** (cùng `mat-datepicker-content`, đo `#c-date` ra đúng số này) |

Preview `date-range.html`: thêm mục "Lỗi bắt buộc + touched · size sm" và "Lịch đang mở"
đúng catalog. 97 trang, 0 lỗi JS.

### Changed — `#c-datetime`: `sd-datetime` khớp catalog — icon đuôi, nút xoá, thanh tiêu đề lịch; gỡ `clearable` / `helperText`

Builder: *"Tiếp tục phần Datetime"*. Đo 6 ô mẫu của catalog (rỗng · có giá trị · disabled ·
lỗi bắt buộc · popup đang mở · viewed) và 24 mốc trong popup (thanh tiêu đề, nhãn thứ,
đường kẻ, ô ngày, bộ đếm giờ, footer) với kit cùng nội dung. Sau khi sửa, ô và popup trùng
toạ độ từng mốc; ảnh chụp popup đặt cạnh nhau trùng khít. Còn lại: vùng 20px dưới khung
(chờ Builder quyết), nút "Bỏ qua" thay "Hủy" (Rule 16), vòng "hôm nay" theo ngày thật.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Icon đuôi ô | `span.cursor-pointer.sd-suffix-icon` 20px #757575 — SVG lịch-đồng-hồ riêng của component (giữ màu khi disabled) | nút icon `today`, cách mép phải 16px, xám nhạt khi disabled | khớp — chép nguyên `path` (ngoại lệ Rule 4, cùng nhóm 4 glyph của popup) |
| Nút × | `sd-clear-btn sd-hover`, luôn có ở ô có giá trị (API không có `clearable`) | phải khai `clearable`, luôn hiện, ẩn khi `required` | khớp |
| Thanh tiêu đề lịch trong popup | `mat-calendar-header{padding:4px 4px 0}` + lề 5% của `.mat-calendar-controls` → nút ‹ › ở y 22.8 | chỉ có đệm 4px → nút ở y 6 | khớp — **mọi thứ bên dưới hết lệch 33.6px**, popup cao 481px như catalog |
| Ô số giờ / phút | Roboto | rơi về Arial mặc định của `<input>` | khớp |
| Giá trị khi disabled | `--sd-black400` | `.87` đen | khớp |
| `viewed="false"` | không xem | vẫn thành xem tĩnh (đọc `hasAttribute`) | khớp |

**Gỡ (Rule 18 — catalog không có, chỉ trang preview dùng):** `clearable`, `helperText`.
Markup cũ có hai thuộc tính này vẫn chạy — bị bỏ qua. `minDate` / `maxDate` giữ làm bí
danh tương thích ngược của `min` / `max` (ngoại lệ 3).

Icon đuôi là `span` như catalog nhưng kit thêm `role="button"`, `tabindex="0"`,
`aria-label="Mở lịch"` và mở bằng Enter / Space — bản trước là `<button>` nên bấm Tab tới
được; giữ lại khả năng đó (Rule 9).

Preview `datetime.html`: thêm 4 mục mẫu đúng catalog ở đầu trang (có popup mở sẵn), bỏ ví
dụ `clearable` / `helperText`, cập nhật bảng thuộc tính. 97 trang, 0 lỗi JS.

### Changed — `#c-input`: `sd-input` khớp catalog — nút xoá, helperText trong nhãn, hậu tố, `viewed="inline"`; gỡ 6 thuộc tính catalog không có

Builder: *"Tiếp tục phần Input"*. Đo 15 ô mẫu của catalog (mặc định · có giá trị · focus
+ bộ đếm · required · lỗi maxlength · disabled · readonly · helperText + hậu tố ·
hideInlineError · viewed · viewed="inline") với 15 ô kit cùng nội dung. Sau khi sửa, cả 15
ô trùng toạ độ chữ nhãn, chữ lỗi, nút ×, icon gợi ý, icon hậu tố, icon lỗi, bộ đếm (theo
chiều ngang) và ô `sd-inline-text`. Còn lại là các lệch đã ghi từ trước: vùng 20px dưới
khung (chờ Builder quyết), viền thật + nền trắng thay `mdc-notched-outline`, màu chữ thân
trang `#212529` của khung demo.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Nút × | **luôn có** ở ô có giá trị (không có input `clearable`), ẩn khi disabled / readonly | phải khai `clearable`; gõ vào ô rỗng thì × không xuất hiện | khớp — × theo giá trị **trực tiếp** khi gõ / xoá |
| `helperText` | icon `info_outline` sau chữ nhãn (cách 4px, cùng màu nhãn, 14px → 10.5px khi nhãn nổi), nội dung ở tooltip | dòng chữ dưới khung | khớp — tooltip kiểu `matTooltip` |
| Hậu tố `sdSuffixDef` | `mat-icon.sd-suffix-icon` 20px #757575, sau nút × (khe 8px, mép phải 12px) | không có | thuộc tính `suffixIcon` / `suffix` |
| `hideInlineError` | viền đỏ #F82C13 khi lỗi; icon 20px, rê chuột vào ô lỗi thì icon sẫm #BA200E | viền xám nếu lỗi xuất hiện SAU khi trang dựng; icon 18px lệch 2px | khớp (cả ở `sd-input-number`) |
| Giá trị khi disabled | `--sd-black400` | `.87` đen | khớp |
| `placeholder` không khai | lấy chính nhãn | để trống | khớp |
| `viewed="inline"` | `sd-inline-text` (ô co theo chữ, nền xám nhạt, × chỉ khi có giá trị) | khung `.sd-form-field` ẩn viền, rộng cả cột, có nhãn nổi | khớp |

**Gỡ (Rule 18 — catalog không có, không trang prototype nào dùng):** `mode` (nhãn đặt
trên), `field`, `mask` (cùng bảng 5 preset của gói npm), `clearable`, `blurOnEnter`,
`focusForceBlur`. Markup cũ có các thuộc tính này vẫn chạy — bị bỏ qua.

Sửa kèm, dùng chung:
- `sd-inline-text` rỗng không còn hiện × khi rê chuột (luật `:hover` cũ đè mất `hidden`).
- `sd-input-number viewed="inline"` không còn bắn `sd-change` hai lần (một lần mang chuỗi đã format).
- Pattern `sd-input-action`: nút hành động nay đứng trong hàng suffix sau nút × (trước là
  tuyệt đối ở mép phải — sẽ đè lên nút × mới). Bỏ ví dụ "Clear field" trong preview vì
  `sd-input` đã có nút × sẵn.

Preview `input.html`: thêm 6 mục mẫu đúng catalog ở đầu trang, bỏ các ví dụ `mask` /
`clearable` / `blurOnEnter`, cập nhật bảng thuộc tính + sự kiện. 97 trang, 0 lỗi JS.

### Changed — `#c-input-number`: `sd-input-number` khớp catalog — nút xoá, hàng hậu tố, disabled, `viewed="inline"`

Builder: *"Tiếp tục phần Input number"*. Đo 13 ô mẫu của catalog (mặc định · có giá trị ·
precision · hậu tố VND · required · min/max · disabled · readonly · hideInlineError ·
viewed · viewed="inline") với 13 ô kit cùng nội dung. Sau khi sửa, cả 13 ô trùng toạ độ
nhãn, chữ, hậu tố, nút xoá, icon lỗi, dòng lỗi; chỉ còn hai lệch đã ghi từ trước của khung
form dùng chung (viền thật + nền trắng thay ba mảnh `mdc-notched-outline`; tâm chữ lệch 0.25px).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| `clearable` | **mặc định bật** — nút × (`sd-clear-btn sd-hover`) có ở mọi ô có giá trị, ẩn tới khi rê chuột / focus | phải khai `clearable`; nút luôn hiện; ô `required` không có nút | khớp — catalog không có input `clearable` nên kit cũng không có cách tắt; `clearable` cũ bị bỏ qua; ô `required` cũng có nút |
| Hàng hậu tố | `padding:0 12px; gap:8px` — phần tử đầu cách chữ 12px, cuối cách mép phải 12px | cách chữ 4px, mép phải 16px | khớp |
| Chữ hậu tố (VND) | `T14R text-black400` | 14px, màu riêng | khớp (dùng đúng class catalog) |
| Icon lỗi (`hideInlineError`) | 20×20px | 24px | khớp |
| Giá trị khi disabled | `--sd-black400` | `.87` đen | khớp |
| `viewed="inline"` | dựng `sd-inline-text` (ô co giãn theo chữ, nền xám nhạt, × khi rê chuột), **sửa được** | coi như `viewed` thường — chỉ xem | khớp — rời ô thì chốt giá trị theo `format` |

Preview `input-number.html` thêm 5 mục mẫu theo đúng catalog ở đầu trang; bảng thuộc tính
ghi `clearable` là thuộc tính không có trong catalog (bị bỏ qua) và `viewed` nhận `inline`. 97 trang, 0 lỗi JS.

### Changed — `#c-label`: tooltip của icon gợi ý chuyển sang kiểu `matTooltip`; icon theo màu nhãn

Builder: *"Tiếp tục phần Label"*. Đo 7 nhãn mẫu của catalog (label · required ·
description · helperText) với 7 nhãn kit cùng nội dung: chữ nhãn, dấu `*`, dòng mô tả,
icon gợi ý **trùng toạ độ và cỡ** (markup đã đúng từ 2026-10-11). Lệch nằm ở tooltip
và màu icon.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Tooltip của icon gợi ý | **`matTooltip`** của Angular Material: nền #424242, đệm 4px 8px, rộng tối đa **200px**, cao tối thiểu 24px, chữ 12px/16px giãn 0.025rem, **căn giữa**, không bóng đổ, phóng .8→1 trong 150ms | bong bóng của `sdTooltip` (#616161, 250px, 12px/18px, căn trái, có bóng) | khớp — ảnh chụp tooltip đặt cạnh nhau trùng cả chỗ xuống dòng |
| Màu icon `info_outline` | kế thừa màu chữ (`mat-icon-no-color`) | --sd-black400 | khớp |
| Con trỏ trên icon | auto | default | khớp |

Cơ chế: tooltip chung của kit nhận thêm `data-sd-tooltip-kind="mat"` để bật kiểu
`matTooltip` (lớp `.sd-tooltip--mat`); sd-label gắn sẵn thuộc tính đó cho icon gợi ý.
Kèm một sửa nhỏ dùng chung: vị trí tooltip đo theo `offsetWidth/Height` (cỡ thật), không
theo `getBoundingClientRect` — hiệu ứng phóng làm số đo giữa chừng nhỏ hơn 20% và
tooltip lệch tâm 20px. 97 trang, 0 lỗi JS.

### Changed — `#c-radio`: `sd-radio` (chế độ nhóm) khớp catalog; sửa lỗi cả trang chỉ chọn được một ô

Builder: *"Tiếp tục phần Radio"*. Đo 8 nhóm mẫu của catalog (ngang có nhãn + bắt buộc ·
dọc · disabled · 3 màu · lỗi bắt buộc · chế độ xem) với 8 nhóm kit cùng nội dung: vòng
tròn, chấm, chữ từng lựa chọn, nhãn nhóm, dấu *, dòng lỗi — **trùng toạ độ và màu**.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Nhãn nhóm | `<sd-label>` — `*` màu --sd-error | div tự dựng, **dấu `*` ra màu chữ thường** | markup sd-label, khớp |
| Chữ lựa chọn | 14px · line-height **20px** · giãn chữ **0.016rem** | line-height 21px, không giãn chữ | khớp |
| Lỗi bắt buộc | vòng tròn **giữ xám .54**, dòng lỗi 14px/21px #f44336 ngay dưới nhóm (cao 22px) | vòng tròn **đỏ**, dòng lỗi 12px cách 4px | khớp |
| Disabled + đã chọn | viền + chấm `rgba(0,0,0,.87)` mờ .38 | viền + chấm màu primary mờ .38 | khớp |
| Con trỏ khi disabled | mặc định, không nhận chuột | "cấm" (not-allowed) | khớp |
| Màu `secondary` / `info` | không khai → ra primary | kit tự thêm 2 màu | gỡ (Rule 18) |
| Thẻ host chế độ nhóm | `display:flex; flex-direction:column; height:100%` | inline-block | khớp |

**Lỗi chức năng tìm ra khi dựng preview:** mọi nhóm không có `id` đều dùng chung
`name="sd-radio-group"` cho các `<input type="radio">` bên trong, nên **trên cả trang trình
duyệt chỉ giữ được MỘT ô được chọn** — có hai nhóm trở lên là nhóm trước mất lựa chọn.
Nay mỗi nhóm tự có name riêng khi trang không đặt.

**Nút radio đơn** (không có `items`) là chế độ RIÊNG của kit, catalog không có — giữ để
tương thích ngược (4 trang prototype, `sd-query-builder`, `SdConfirmService.withRadio`
đang dùng), ghi rõ trên preview. Preview `radio.html`: thêm đủ 6 biến thể của catalog ở
đầu trang; các mục nút đơn đổi tiêu đề thành "Nút đơn (kiểu cũ của kit)". 97 trang, 0 lỗi JS.

### Changed — `#c-select`: `sd-select` khớp catalog — panel, dòng chọn, ô tích, nút xoá; nhãn nổi dùng chung

Builder: *"Tiếp tục phần Select"*. Đo 8 ô mẫu của catalog (rỗng · đã chọn · bắt buộc
+ lỗi · disabled · panel mở một lựa chọn · panel nhiều lựa chọn · panel có ô tìm kiếm ·
chế độ xem) với 8 ô kit cùng nội dung. Panel, từng dòng chọn, ô tích, ô tìm kiếm,
nút xoá: **trùng số đo và màu**; ảnh chụp đặt cạnh nhau không phân biệt được.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Panel | không viền, padding 0, bo **dưới** 4px, bóng elevation 3 lớp, cao tối đa 275px | viền 1px, padding 4px, bo 4 góc, bóng nhẹ 1 lớp, 240px | khớp |
| Dòng chọn | 16px · line-height 1.4 · giãn 0.096px · `rgba(0,0,0,.87)`, cao 38.4px; nhiều lựa chọn 14px, cao 36px | 14px/20px #212121, cao 36px | khớp |
| Dòng đã chọn | nền `rgba(0,0,0,.87)` **12%** + chữ primary + tick vẽ bằng CSS (`mat-pseudo-checkbox-minimal`) | nền primary-light + icon `check` | khớp |
| Hover | 4% của `rgba(0,0,0,.87)` | #f2f2f2 | khớp |
| Ô tích nhiều lựa chọn | `mat-pseudo-checkbox-full` 18px viền 2px .54, scale .75, chọn = nền primary + tick #fafafa | ô 16px viền 1.5px + icon `check` **bằng inline style** (Rule 11) | khớp, bỏ inline style |
| Nút xoá | có giá trị + không required + không disabled → **× thay chỗ mũi tên** (`clearable` mặc định true) | chỉ có ở biến thể inline | khớp |
| Placeholder mặc định | = nhãn (ô rỗng đang mở hiện chữ nhãn .54) | "Chọn..." | khớp |
| Giá trị khi disabled | `--sd-black400` | .87 | khớp |
| Ô tìm kiếm | chữ đen, ô cao 28px | .87 | khớp |

**Thay đổi DÙNG CHUNG cho mọi khung form — nhãn nổi:** catalog giữ chữ 14px
`line-height: normal` (hộp 16px) rồi `transform: scale(.75)` khi nổi; kit trước dùng
hộp 20px và đổi cỡ chữ 10.5px. Kết quả cũ: chữ nhãn lúc nghỉ thấp 0.8px, lúc nổi thấp
1px và **rộng hơn** (giãn chữ 0.496px không co theo). Nay đo lại #c-input · #c-textarea ·
#c-date · #c-input-number · #c-select: nhãn lúc nghỉ ở 13px, lúc nổi ở -6.8px cao 12px —
trùng cả năm mục. Dấu `*` của nhãn cách chữ **1px** (catalog `::after{margin-left:1px}`),
trước là 2px.

Preview `select.html`: thêm 5 biến thể của catalog ở đầu trang (ba khối panel mở sẵn),
giữ các mục riêng của kit. 97 trang, 0 lỗi JS.

### Changed — `#c-switch`: `sd-switch` khớp catalog — màu track, disabled, nhãn, chế độ xem

Builder: *"Tiếp tục phần Switch"*. Đo 13 công tắc mẫu của catalog (tắt/bật · bắt buộc ·
disabled tắt/bật · 6 màu · 2 chế độ xem) với 13 công tắc kit cùng nội dung: sau khi
sửa, **11/11 công tắc trùng mọi số đo và màu** (hộp, track, tay nắm, icon, bóng, nhãn,
dấu *); 2 khối chế độ xem trùng vị trí/cỡ chữ, chỉ khác màu chữ kế thừa từ `body`
của trang catalog.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Track khi BẬT | `--sd-<color>-light` (vd. primary #f5eee6) | màu pha tự đặt, đậm hơn hẳn (#c49e6d, #9a9a9a, #8bc7ff…) | khớp |
| Disabled | nền track + tay nắm `rgba(0,0,0,.87)`, track mờ .12, tay nắm .38 | track xám .12, tay nắm .38 đặc | khớp |
| Nhãn | `<label><sd-label>` — span.T14M + `*` sát chữ (`text-error mb-2`); màu `rgba(0,0,0,.87)`, giãn chữ `0.016rem` | `label.T14M` tự dựng, `*` cách 2px, màu #212121, không giãn chữ (nhãn hẹp 6–8px) | khớp |
| Nhãn khi disabled | `color-mix(.87, 38%)`, con trỏ mặc định | .38, con trỏ tay | khớp |
| Chế độ xem | hai `div` trần: `.T14R.text-black400` + `.T14M` "Bật/Tắt" | bọc `<sd-view>` | khớp |
| `size` sm/lg | **không có** (một cỡ) | có | **gỡ** (Rule 18) — chỉ trang preview dùng |
| Luật trên host | không có | `display:inline-block; vertical-align:middle` | gỡ |

Preview `switch.html` dựng lại theo 5 biến thể của catalog (Tắt/Bật · Bắt buộc ·
Disabled · Màu · Chế độ xem), bỏ mục size. 97 trang, 0 lỗi JS.

### Changed — `#c-tooltip`: tooltip nhận đúng tên `sdTooltip*` của catalog, bong bóng khớp từng điểm

Builder: *"Tiếp tục phần Tooltip"*. Đo 9 bong bóng mẫu của catalog (4 vị trí · 3 màu ·
chữ dài · template) với 9 bong bóng kit: **kích thước và độ lệch so với nút trùng
hết** (đo cả node sống khi hover lẫn khối "mở sẵn" trên preview).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Tên thuộc tính | `sdTooltip` · `sdTooltipPosition` · `sdTooltipDelay` · `sdTooltipColor` | chỉ `data-sd-tooltip*` | nhận tên catalog; `data-sd-tooltip*` giữ làm bí danh (Rule 18, ngoại lệ 3) — mọi trang cũ chạy như cũ |
| Dòng cao | 12px × `line-height:1.5` kế thừa = **18px**, bong bóng 1 dòng cao **30px** | 16px → **28px** | khớp |
| Chữ khai ở đâu | trên CẢ bong bóng (`.c-sd-tooltip-container{color:#fff;font-size:12px;font-family:Roboto…}`) | chỉ trên `.sd-tooltip-text` → nội dung **template** ra chữ đen 14px trên nền xám | khớp |
| Đóng khi rời | rời nút **300 ms**, rời chính tooltip 200 ms | 150 ms cả hai | khớp |
| Toạ độ | lẻ (CDK, translate -50%) | làm tròn px → lệch ≤0.5px | không làm tròn |

**Thay đổi DÙNG CHUNG — giãn chữ của `sd-button`:** catalog `letter-spacing:
var(--mat-sys-label-large-tracking)` = `0.006rem` (0.096px), đo ra cùng giá trị ở
#c-button · #c-tooltip · #c-notify · #c-table; kit để `normal` nên nút hẹp hơn
~0.1px mỗi ký tự (nút "Hover xem câu dài" hẹp 1.7px, kéo lệch vị trí tooltip theo).

Preview `tooltip.html`: thêm đủ 5 biến thể của catalog ở đầu trang (Bốn vị trí ·
Màu nền · Chữ dài · Nội dung là template · Độ trễ), bốn khối đầu mở sẵn bằng lớp
demo `.tt-anchor` / `.c-sd-tooltip-panel.pos-*` của catalog. Các mục riêng của kit
(gắn lên ô bảng, chữ bị cắt, tự lật, thoát khung overflow) giữ lại và đổi sang tên
`sdTooltip`. **Bỏ** mục "Nội dung phong phú" (thẻ nền trắng có badge + nút "Mua ngay",
thẻ có ảnh) — catalog chỉ minh hoạ template vài dòng chữ; cơ chế template vẫn còn.
Bảng Attributes ở tab Dev ghi tên catalog, mặc định (bottom · 100 · #616161) và tên cũ.
97 trang, 0 lỗi JS.

### Changed — `#c-notify`: `SdNotifyService` dựng lại theo catalog — hành vi, API, nút hành động

Builder: *"Tiếp tục phần Notify (toast)"*. Phần hình (vỏ 350px, dải màu 6px, icon,
tiêu đề, ×) đã mirror từ 2026-10-11; lệch lớn nằm ở **hành vi** và **API**.

#### Hành vi

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Thời gian tự tắt | success/info **3 s**, warning/error **5 s** | 4 s mọi loại | khớp |
| warning / error | **gom trong 500 ms** thành MỘT toast nhiều dòng, gộp thông điệp trùng, tiêu đề "Lỗi (4)" | mỗi lời gọi một toast | khớp |
| Nhiều dòng | 2 dòng đầu "- …" + nút "Hiện thêm (n)" / "Thu gọn" | không có | khớp (`.msg-list`, `.toggle-more`) |
| Số toast | tối đa **5**, mới nhất **ở trên**, quá 5 bỏ cái cũ nhất | tối đa 3 + **hàng chờ**, mới nhất ở dưới | khớp — hàng chờ đã gỡ |
| Hover | dừng đếm giờ, rời ra đếm tiếp phần còn lại | không | khớp |
| Tiêu đề mặc định | Thành công / Thông tin / Cảnh báo / Lỗi | **rỗng** khi không truyền `title` | khớp |

#### API

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| `warning` / `error` | `msg \| msg[]` | chỉ chuỗi | nhận cả mảng |
| `opt` | `title · duration · actionLabel · onAction · html` | thiếu `onAction`, `html` | đủ |
| `remove(id)` · `clearAll()` · `clearByType(type)` | có | **không có** | có; các hàm hiện toast trả về `id` để dùng với `remove` |
| Nút hành động | `.btn-action` nền nhạt cùng màu loại, chữ 13px/600, gọi `onAction`, **không** tự đóng | link chữ primary, bấm là đóng toast | khớp |

#### Hình — phần còn lệch, đã sửa
`font-family: Roboto` trên toast; nút × màu đen (`buttontext`) thay vì kế thừa
`#212529`; gỡ ba thứ kit tự thêm (`max-width` của container và toast,
`min-width:0` của `__content`). Thẻ bọc nay là `<toast-container>` + `<toast>`
như catalog, có `data-autoid="services-notify-toast-{type}"`.

Đo 7 toast mẫu của catalog (4 loại, lỗi nhiều dòng đóng/mở, có nút hành động, HTML)
với 7 toast kit dựng bằng cùng lời gọi: hộp, dải màu, icon, tiêu đề, ×, thân,
dòng, nút — **trùng số đo**.

Hai chỗ kit cố ý khác, giữ: lớp container là `.sd-toast-container` (`.toast-container`
đã là lớp của mẫu toast viết tay cũ mà `uy-quyen-noi-bo.html` còn dùng); icon là
glyph font `material-icons` thay cho inline SVG (Rule 4) — cùng 4 hình đặc của Material.
× có `aria-label="Đóng"` (Rule 9).

Preview `service.html`: ba biến thể như catalog (Bốn loại · Lỗi nhiều dòng · Tiêu đề
riêng / nút hành động / HTML) với toast mẫu đứng yên + nút gọi service thật; tab Dev
viết lại theo API mới. Đã thử: gom 2 lần gọi error trong 500 ms → một toast "Lỗi (2)";
hover giữ toast quá 5 s; gọi 7 lần → còn 5, mới nhất ở trên; `remove` / `clearByType`
đóng đúng. 97 trang, 0 lỗi JS.

### Changed — `#c-kpi-card`: `bpm-kpi-card` khớp catalog tới từng điểm ảnh

Builder: *"Tiếp tục phần KPI card"*. Sau khi sửa, ảnh chụp hàng 4 thẻ của kit và
catalog **0 điểm ảnh khác** (cùng font thật của catalog).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Bố cục thẻ | icon **bên trái**, nhãn + số bên phải; thẻ đầu 140×76 | icon nằm **trên** nhãn; thẻ 104×112 | khớp |
| Nguyên nhân | — | lớp `.kpi-card` của mẫu HTML viết tay cũ ("KPI stat chip", components.css) có `flex-direction:column`, **trùng tên** lớp bên trong `bpm-kpi-card` và rò sang | luật cũ đổi thành `.kpi-card:not(bpm-kpi-card > .kpi-card)` — giữ cho trang đã sinh (build.md: không xoá class), không chạm vào thẻ catalog |
| Icon | `material-icons` (đặc) | `material-icons-outlined` (Rule 4) | **đặc — QUYẾT ĐỊNH CỦA BUILDER**, ngoại lệ Rule 4 riêng cho `bpm-kpi-card` |
| Thẻ host | không khai | `bpm-kpi-card { display:block }` | gỡ (Rule 18) |

**Hướng dẫn cho AI (`generate-components.md`) — quyết định của Builder:** bỏ mẫu
HTML viết tay "KPI stat chip" (`.kpi-card` + icon `filter_list`), thay bằng mục
"Thẻ số liệu / thẻ lọc phía trên bảng" chỉ sang `bpm-filter-scorecard` (bấm để lọc)
và `bpm-kpi-card` (chỉ xem). 0 trang đang dùng mẫu cũ. Cùng file: sửa mẫu
`filter-bar` Variant A cho đúng kiểu ô lọc của catalog (chỉ `placeholder`, không
`label`/`size`) và bỏ chữ "nút Tìm kiếm" (nút đã gỡ ở vòng external filter).

Preview `work-center.html`: thêm bảng Attributes của `bpm-kpi-card` ở tab Dev.
97 trang, 0 lỗi JS.

### Changed — `#c-filter-scorecard`: `bpm-filter-scorecard` rà soát theo catalog

Builder: *"Tiếp tục phần Filter scorecard"*. So bốn trạng thái (thường · hover ·
active · active+hover) với font thật của catalog: hộp, padding, viền, nền, vị trí
icon lọc, nhãn, con số, khe 16px, viền focus — **trùng hết**; ảnh chụp hàng
"Bốn trạng thái" của kit và catalog **0 điểm ảnh khác**.

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Icon lọc khi **active** | `material-icons` (đặc) — JS của catalog đổi kiểu chữ theo trạng thái | luôn `material-icons-outlined` (rỗng) | đặc khi active, rỗng khi thường/hover. Ngoại lệ Rule 4 có tiền lệ: `sd-scorecard` của kit cũng đổi đặc/rỗng y hệt |
| Thẻ host | không khai gì | `bpm-filter-scorecard { display:block }` | gỡ (Rule 18) |
| `prefers-reduced-motion` | không có | kit tự thêm | gỡ (Rule 18) |
| Biến thể "Bốn trạng thái" trên preview | có | **không có** | có — ép hover bằng `[data-force-hover]` như catalog, đặt trên thẻ host nên component không nhận thêm attribute nào |
| Hàng thẻ trên preview | `.strip { display:flex; flex-wrap:wrap; gap:16px }` | inline style | lớp `d-flex flex-wrap gap-16` (Rule 11) |

Preview `work-center.html` thêm hai tab bắt buộc theo `build.md` (Hướng dẫn BA/PO,
Hướng dẫn Dev). Bấm thẻ: overdue → done → bỏ lọc, `aria-pressed` và icon đổi
đúng. 98 trang, 0 lỗi JS.

#### Removed — `sd-scorecard` (quyết định của Builder, Rule 18)

`sd-scorecard` là component RIÊNG của kit dựng theo Figma OMEU-Scorecard
(2 cỡ 300×80 / 160×60, 5 màu `meaning`, icon trái, `unit`, sự kiện
`sd-scorecard-click` / `sd-scorecard-filter-click`). Core UI catalog **không có**
component này. Builder chọn: *"Gỡ, dùng thẻ catalog"*.

Đã gỡ: class `SdScorecard` + `customElements.define` (sd-components.js), khối
`.sd-scorecard*` (components.css), trang `preview/components/scorecard.html`, mục
"Scorecard" trong nav (từ khoá "kpi / scorecard / thẻ lọc" chuyển sang mục
Work Center), mục `sd-scorecard` trong `sd-data.md` và hai dòng tra cứu trong
`sd-components.md` (nay trỏ sang `bpm-kpi-card` / `bpm-filter-scorecard`).
Trước khi gỡ đã grep: **0 trang prototype** đặt thẻ `<sd-scorecard>`;
`uy-quyen-noi-bo.html` chỉ còn một luật CSS `.summary-grid sd-scorecard` không
trỏ vào phần tử nào — để nguyên vì là file của Builder. 97 trang, 0 lỗi JS.

Thay thế: thẻ bấm để lọc → `bpm-filter-scorecard`; thẻ số liệu chỉ xem → `bpm-kpi-card`.

### Changed — external filter: nút "xoá bộ lọc" đổi icon sang `restart_alt` (quyết định của Builder)

Builder: *"đổi icon trên external filter thành icon reset"*. Nút đầu trong header
đổi `cleaning_services` → `restart_alt`, `aria-label` "Xoá bộ lọc" → "Đặt lại bộ lọc".
Đây là chỗ **lệch catalog có chủ ý** (catalog dùng `cleaning_services`) — đã ghi vào
`_memory/known-gaps.md`. Cỡ, vị trí, kiểu `sd-button` link/square/sm giữ nguyên.
Chỉ một chỗ dùng: `patterns/filter-bar.js`; mọi trang có filter-bar đổi theo.

### Changed — `#c-table` external filter (pattern `filter-bar`): rà soát lần 2, khớp tới từng điểm ảnh

Builder: *"phần external filter đang chưa khớp với core UI"*. Lần này đo bằng một
trang thử dựng **đúng bốn ô của catalog** (Mã hồ sơ · Ngân hàng · Trạng thái ·
Kỳ kế hoạch) ở cùng bề ngang 1242px, nạp font thật của catalog, rồi so toạ độ
từng nét chữ / icon trên ảnh chụp. Sau khi sửa: tiêu đề, icon lọc, hai nút, chevron,
bốn placeholder và mũi tên select **trùng toạ độ** (x/y min–max giống hệt).

| | Catalog | Kit trước | Kit nay |
|---|---|---|---|
| Ô lọc hiện gì | `title` làm **placeholder**, không nhãn nổi | Nhãn nổi (`label=`) + placeholder riêng | Placeholder; `pattern-loader` tự chuyển `label` → placeholder |
| Cỡ ô | luôn `sd-md` 43.5px | trang cũ còn `size="sm"` 32px | loader bỏ `size` → 43.5px |
| Dòng lỗi | `hide-inline-error` | không | loader thêm `hideInlineError` |
| Vị trí ô | x = 24 / 326.5 / 629 / 931.5, rộng 286.5 (lề ngoài 8px của `.px-8`) | x = 16 / 322.5 / …, rộng 290.5 | khớp (`.filter-bar-grid{padding:0 8px}`) |
| Mũi tên `sd-select` | `keyboard_arrow_down` 20px, cách mép phải 12px, cách chữ 12px, không xoay | `expand_more` 18px, cách mép 16px, cách chữ 4px, xoay 180° khi mở | khớp; cỡ `sm` 16px / 8px (đo ở ô lọc theo cột) |
| Màu placeholder trong mục bảng | `rgba(0,0,0,.6)` | `.54` | `.6` (chỉ ô lọc của bảng — `#c-input` / `#c-select` vẫn `.54`) |
| Giãn chữ trong khung form | `0.496px` (`--mat-sys-body-large-tracking: 0.031rem`); `mat-error` 0.4px | `normal` | khớp — **áp cho mọi khung form**, trừ ba chỗ catalog đo ra `normal`: ô lọc theo cột, `sd-date-range`, `sd-query-bar` |
| Thân khi thu gọn | (không có hiệu ứng) | trượt `max-height:500px` + mờ dần — cắt mất hàng ô lọc thứ 7 trở đi | ẩn hẳn, header còn 48px |

**Chuẩn hoá ô lọc ở `pattern-loader.js`** (`normalizeFilterField`): chỉ chạy khi
**mọi** con trực tiếp của `data-pattern="filter-bar"` là ô nhập `sd-*`. Có con
khác (vd. `<details>` lọc nhiều lựa chọn tự dựng ở `danh-sach-position.html`) là
trang tự căn bố cục theo cỡ riêng — để nguyên, không thì lệch hàng.
`lich-su-sync.html` vì vậy tự đổi theo catalog mà không phải sửa file.

**Giãn chữ 0.496px là thay đổi DÙNG CHUNG**, tìm ra ở đây nhưng có ở mọi mục
form của catalog (đo #c-input · #c-textarea · #c-select · #c-date · #c-datetime ·
#c-chip · #c-input-number · #c-autocomplete). `<input>`/`<textarea>` không tự kế
thừa letter-spacing nên thêm `letter-spacing: inherit` như `.mat-mdc-input-element`
của catalog. Chữ trong ô rộng ra ~0.5px mỗi ký tự.

Bốn chỗ catalog **tự mâu thuẫn** nên kit không chép (ô input 46px do luật của ô lọc
theo cột rò sang, `.bg-white` không được khai, màu `body` Bootstrap, icon filled):
xem `_memory/known-gaps.md`.

Preview: `table.html` dùng đúng bốn ô của catalog; `browse-page-outgrid.html`
bỏ `label`/`size` khỏi ô lọc và thêm quy tắc viết ô lọc vào Hướng dẫn Dev.
Đã mở 98 trang, 0 lỗi JS. Không sửa file nào trong `prototypes/`.

### Changed — `#c-loading`: `SdLoadingService` dựng lại theo catalog — API, số lớp phủ, hình spinner

Builder: *"Tiếp tục phần Loading"*. Bản cũ dựng theo mốc chuẩn CŨ (Portal
`/service/loading`) — lệch ở cả API, mô hình lẫn hình.

#### API và mô hình

| | Catalog `#c-loading` | Bản trước của kit |
|---|---|---|
| Bắt đầu | `start(selector = 'body')` | `start({ target, duration })` |
| Dừng | `stop(selector = 'body')` — gỡ đúng phần tử đó | `stop()` — không chọn được phần tử |
| Kiểm | `isLoading(selector = 'body')` | **không có** |
| Số lớp phủ | **mỗi phần tử một lớp**, độc lập nhau | **một lớp toàn cục** — mở cái mới là tắt cái cũ |
| `position` của phần tử | **KHÔNG tự đặt** — ghi chú catalog: *"lớp phủ absolute 100% × 100% sẽ bám vào tổ tiên gần nhất có position"* | tự đặt `relative` rồi khôi phục |
| Phủ `body` | `absolute` 100% × 100% | `position: fixed` phủ viewport |
| id | **mọi lớp phủ dùng chung một id** (`L` + uuid) | không có id |

Đã thử: `start()` ba lần → đúng 1 lớp phủ; lớp phủ của phần tử và của `body` cùng
tồn tại độc lập; `stop()` không tham số **không** gỡ lớp phủ của phần tử; selector
không tồn tại hoặc sai cú pháp → không ném lỗi.

**Bí danh tương thích ngược** (ngoại lệ 3 của Rule 18): dạng cũ
`start({ target, duration })` vẫn chạy — để trang lỡ viết theo tài liệu cũ không bị
lớp phủ kẹt. 0 trang prototype đang dùng dạng này; tài liệu nay chỉ ghi dạng catalog.

#### Hình — đúng style inline mà service thật đặt

| | Catalog | Bản trước của kit |
|---|---|---|
| Lớp phủ | `#fff`, **`opacity: .6` trên CẢ lớp** (spinner mờ theo), `z-index: 99999` | `rgba(255,255,255,.7)`, `z-index` 1400 / 10 |
| Spinner | **5rem = 80px**, viền **.5rem = 8px** | 32px, viền 3px |
| Màu viền | cạnh trên **xám** `--sd-black200`, ba cạnh kia **nâu** `--sd-primary` | NGƯỢC LẠI: trên nâu, ba cạnh xám |
| Vị trí | `absolute`, `top/left: calc(50% - 2.5rem)` | flex căn giữa |
| Quay | `1s linear infinite` | `.6s` |

Catalog đặt các số đo bằng **style inline** do service sinh; kit dùng lớp CSS cùng
giá trị (Rule 11 của `AGENTS.md`, cùng cách đã làm với nút sao chép của
`[sdHoverCopy]`). So `getComputedStyle` từng thuộc tính: khớp hết, trừ kích thước
lớp phủ / vị trí spinner — vốn tính theo % của phần tử đích.

**Bẫy tên lớp đã tránh:** catalog đặt tên lớp phủ là `sd-loading`, mà `sd-button`
của kit cũng gắn `sd-loading` lên thẻ host lúc nút đang tải. Khai trần
`.sd-loading{position:absolute;width:100%…}` sẽ thổi bay mọi nút đang loading — nên
luật bó theo thẻ: `div.sd-loading`. Đã thử: `sd-button.sd-loading` vẫn `static`.

Gỡ luôn bộ lớp cũ `.sd-loading-overlay` / `--fixed` / `--absolute` — chỉ service
sinh ra chúng, 0 trang HTML dùng.

#### Tài liệu `sd-service.md` — sửa NGAY, không đợi duyệt preview

Ngoại lệ có chủ ý với thứ tự Phase 1 → Phase 2 của `build.md`: tài liệu cũ dạy
`start({ target })` rồi `stop()`. Với API mới, `stop()` không tham số chỉ gỡ lớp phủ
của `body` — AI generate theo tài liệu cũ sẽ để **lớp phủ kẹt mãi trên phần tử**.
Tài liệu nay ghi đúng ba phương thức của catalog, kèm bốn điểm dễ sai.

### Changed — `#c-textarea`: `rows` hỏng từ trước tới nay, dòng 24px, biến thể `viewed='inline'`, và dòng lỗi của CẢ nhóm form

Builder: *"Tiếp tục phần Textarea"*. Chạy đủ ba phép trên cả 4 biến thể của
catalog (mặc định · focus + bộ đếm · lỗi + disabled · viewed + inline), bằng
trang thử đặt `sd-textarea` của kit với **đúng nội dung từng ô catalog**.

#### Lỗi lớn nhất: `rows` KHÔNG CÓ TÁC DỤNG

`.sd-form-field .sd-input { height: 21px }` — luật của `sd-input` — cũng ăn vào
`<textarea class="sd-input">`, rồi `min-height: 60px` của textarea thắng. Kết quả:
**mọi textarea cao đúng 60px** dù khai `rows` bằng mấy. Đo được: `rows=3` và
`rows=4` cùng ra 60px. Lọt qua mọi vòng trước vì không vòng nào ĐỔI `rows` rồi đo
lại — đúng bài học `lessons.md` *"kiểm bằng cách BẤM, không bằng cách nhìn"*.

Nay `height:auto; min-height:0` và mỗi dòng **24px** như catalog:
`rows=2` 66px · `rows=3` 90px · `rows=4` 114px · mặc định 5 dòng 138px — trùng
catalog từng pixel. **Hệ quả cần biết:** 20 textarea ở 16 trang prototype đổi
chiều cao theo `rows` khai trong markup (trước đều bị ghim 78px); 2 thẻ không khai
`rows` lên 138px vì mặc định thật của thư viện là 5.

#### Riêng textarea — đã sửa

| Chỗ | Trước | Sau (catalog) |
|---|---|---|
| Chiều cao dòng | 20px | **24px** |
| `resize` | `vertical` | **`none`** (`sd-textarea textarea{resize:none}`) |
| Vị trí ô gõ trong khung | (13, 9) | **(16, 10)**, đáy chừa 8px |
| Nhãn nổi | `top:-10px` — chữ cao hơn catalog 2.2px | **`-7.75px`** đúng như `sd-input`; đo bằng Range ra trùng `[16, -6.8]` |
| Chữ khi `disabled` | `.87` | **`--sd-black400`** (`textarea:disabled{color:var(--sd-black400)!important}`) |
| `viewed` | bọc `<sd-view>` | **hai `div` trần** ngay dưới host — catalog `#c-textarea` không bọc, khác `#c-input`/`#c-select`/`#c-input-number` |

#### Dựng mới — `viewed='inline'`

Catalog liệt kê trong bảng API và có hẳn một ô demo: *"inline: mat-form-field
bị làm phẳng, nền xám nhạt"*. Đây là biến thể **SỬA ĐƯỢC**, không phải chỉ xem.
`known-gaps.md` từng ghi `.sd-inline-textarea` là *"không rõ là biến thể công khai
hay style riêng của trang demo"* — nay đã rõ, đã dựng và sửa dòng đó.
Chép nguyên văn sáu luật: nền `#0000000a` · hover `#00000014` · focus `#0000000f`
+ viền trong 1px primary · bỏ khung viền và nhãn · bỏ dòng lỗi · lề ngang 6px.
Đo: ô gõ ở (6, 10), `rows=2` khung 66px — trùng catalog. Trước đây kit hiểu
`viewed="inline"` là `viewed` thường nên ra chế độ CHỈ XEM.

#### Phép 3 — gỡ `mode`

`mode="default"` (nhãn đặt trên thay cho nhãn nổi) là của KIT. Toàn catalog
chỉ có `mode=` ở `mat-spinner` và tab của form-builder. **0 trang** dùng trên
`sd-textarea`. Gỡ theo Rule 18. (`sd-input` / `sd-select` cũng có `mode` y hệt —
để tới đợt của hai component đó.)

Đã tra luôn những thứ không có trong bảng API `#c-textarea` nhưng kit có:
`inlineError` có thật trong catalog (6 chỗ, ở `#c-date`) → giữ; `autoId` 19 chỗ →
vẫn chờ Builder quyết chung như đợt `sd-tab`; `readonly` — catalog ghi rõ *"Không
có [readonly]"*, kit cũng không dựng, nhưng **bảng Dev Guide của preview lại ghi
có** → đã xoá dòng đó, đồng thời sửa `rows` mặc định ghi `3` thành `5`.

#### Chung cả nhóm form — hai giá trị đã sửa

Đo song song với `sd-input` để tách lệch riêng/lệch chung:

1. **Nhãn khi `disabled`**: catalog `color-mix(rgba(0,0,0,.87) 38%)` = alpha `.33`
   ở cả `#c-input` lẫn `#c-textarea`; kit để `.54` như ô thường. Sửa ở
   `.sd-form-field.sd-disabled .sd-label`.
2. **Dòng lỗi / gợi ý dưới khung**: đo ở CẢ SÁU mục `#c-input` · `#c-textarea` ·
   `#c-select` · `#c-date` · `#c-input-number` · `#c-chip-calendar` — chữ thụt
   **16px**, cách đáy khung 5px, màu **`#f44336`**. Kit để sát mép, màu
   `--sd-error` (#f82c13). Nay trùng ở `sd-textarea` · `sd-input` ·
   `sd-input-number` · `sd-select` · `sd-date` · `sd-datetime` · `sd-date-range` ·
   `sd-autocomplete`. Luật chỉ áp khi dòng chữ đứng SAU khung form
   (`.sd-form-field ~` / `.sd-input-field-wrap ~`) — `sd-checkbox`, `sd-radio`,
   `sd-upload-file` cũng phát hai lớp này nhưng không có khung `mat-form-field`.

#### Chưa làm — CHỜ BUILDER: catalog luôn chừa 20px dưới mỗi khung form

`mat-form-field` của catalog LUÔN có `subscript-wrapper` cao 20px dưới khung, kể
cả khi không có lỗi; dòng lỗi và bộ đếm `maxlength` đè lên chỗ đó (`position:
absolute`), nên **form không giật khi lỗi hiện ra**. Kit không chừa: dòng lỗi
chèn vào làm mọi thứ bên dưới tụt 20px, và bộ đếm `90/500` rơi vào TRONG góc khung
thay vì nằm dưới khung như catalog. Sửa thì **mọi ô nhập trong mọi form cao thêm
20px** — đụng mọi trang, nên không lồng vào đợt textarea. Xem `known-gaps.md`.

### Changed — LỊCH DÙNG CHUNG theo catalog: locale en-US, bố cục tiêu đề, nhãn tháng — cho cả 4 component ngày tháng

Builder: *"Đổi theo catalog để khớp sát nhất"* — trả lời hai chỗ đang treo của đợt
`#c-chip-calendar` (locale + bố cục thanh tiêu đề). Áp cho **`sd-date` ·
`sd-datetime` · `sd-chip-calendar` · `sd-date-range`**.

#### Gốc rễ: bốn bản sao lịch, không có hàm dùng chung

Mỗi component giữ MỘT BẢN SAO markup lịch riêng — thanh tiêu đề, bảy nhãn thứ,
vòng lặp ô ngày tháng trước/tháng sau — và bản của `sd-datetime` còn sinh nhãn
thứ theo cách khác ba bản kia. Đó là lý do chúng trôi lệch nhau qua các vòng sửa.
Nay phần NHÌN THẤY ĐƯỢC của lịch đi qua đúng bốn hàm chung ở đầu
`sd-components.js`: `sdCalHeaderHtml` · `sdCalWeekdaysHtml` · `sdCalPeriodLabel` ·
`sdCalLeadHtml`. Logic chọn ngày riêng của từng component (một ngày / nhiều chip /
khoảng / ngày-giờ) giữ nguyên, kể cả các lớp CSS mà code gắn sự kiện đang tìm.

Bộ hàm đặt **ngay sau `sdAssetPath`**, không đặt cạnh component đầu tiên dùng nó:
custom element đã có sẵn trong trang sẽ chạy `connectedCallback` NGAY lúc
`define()`, nên mảng `var` khai muộn hơn sẽ còn `undefined` (bài học
`lessons.md` "Custom Elements chụp ảnh lifecycle callback tại define()").

#### Đã đổi theo catalog

| Chỗ | Trước | Sau (catalog) |
|---|---|---|
| Locale | tiếng Việt `Tháng 10, 2026` | en-US **`OCT 2026`** |
| Nhãn thứ | `T2 T3 T4 T5 T6 T7 CN` | **`S M T W T F S`** (+ tên đầy đủ cho trình đọc màn hình) |
| Tuần bắt đầu | Thứ hai | **Chủ nhật** |
| Thanh tiêu đề | `‹  Tháng 10, 2026  ›` | **`[OCT 2026 ▾]`** trái · khoảng đệm · **`[‹] [›]`** phải |
| Nút ‹ › | 28px vuông bo 4px, icon 16px | **36px tròn**, đệm 6px, icon 24px |
| Đường kẻ dưới hàng thứ | không có | 1px `rgba(0,0,0,.12)` chạy hết mép khung |
| Đầu lưới | ngày cuối tháng trước (xám) | **nhãn tháng `OCT`** + ô trống, đúng luật `MatMonthView` |
| Cuối lưới | ngày đầu tháng sau (xám) | **trống** — dừng ở ngày cuối tháng |
| Ô ngày | ghim 34px | **90% bề ngang ô, vuông** — 33.9px ở khung 280, 36px ở 296, 37px ở datetime |
| Khung `sd-date`/`sd-date-range` | 280px, cao theo nội dung | **296 × 354px** (`.mat-datepicker-content .mat-calendar`) |
| Khung `sd-chip-calendar` | 280px, đệm 8px 8px 16px | **280px** (`mat-menu`), đệm `8px 0` |
| Màu ‹ › của `sd-date`/`sd-date-range` | đậm | **`rgba(0,0,0,.54)`** — luật chỉ có trong `mat-datepicker-content` |

**Luật nhãn tháng của `MatMonthView`:** số ô trống trước ngày 1 ≥ 3 thì nhãn nằm
chung hàng đầu, chiếm đúng số ô đó (10/2026: `[OCT×4] 1 2 3`); < 3 thì nhãn ra
hàng riêng phía trên rồi mới tới ô trống (12/2026: `[DEC×7]` / `(·×2) 1 2 3 4 5`;
11/2026 ngày 1 là Chủ nhật: `[NOV×7]` / `1 2 3 …`).

**Mũi tên ▾** của nút kỳ: catalog vẽ bằng `<svg>` polygon 10×5. Kit vẽ bằng tam
giác CSS cùng số đo — Rule 4 của `AGENTS.md` cấm inline SVG cho icon, và Material
Icons không có glyph 10×5. Hai nút ‹ › thì dùng `chevron_left`/`chevron_right`.

#### `sd-date-range` — dải khoảng vẽ lại đúng cách

Đo `#c-date-range`: dải không nằm trên ô ngày mà trên
`button.mat-calendar-body-cell::before` — phủ **cả ô** (rộng 100%, cao 90%); hai
đầu là hình **tròn** nâu đặc đè lên. Bản trước của kit tô thẳng nền ô và **bẹt góc**
hai đầu. Nay dải là `::before` tràn đúng 5% mỗi bên (ô ngày rộng 90% ô lưới), hai
đầu giữ tròn; màu ra đúng `color(srgb .682 .443 .161 / .2)` của catalog.

#### Kết quả đo

`sd-date` khớp catalog **ở mọi số đo**: khung 296×354, nút kỳ `[13.2, 28, 101.2, 24]`,
nút ‹ › `[218.8 / 254.8, 22, 36, 36]`, nhãn thứ, nhãn tháng `[8, 104, 160, 40]`,
ô ngày 1 `[170, 106, 36, 36]`, ô ngày 31 `[250, 266, 36, 36]`. `sd-chip-calendar`
khớp toàn bộ sau khi trừ 8px đệm của `mat-menu` (khung 314.8px trùng hệt).
Bấm thử: chuyển tháng, chọn ngày, thêm chip, chọn khoảng — đều chạy.
98 trang preview + prototype mở lại, 92 lịch dựng ra, **0 lỗi JS**.

#### Không dựng — nút kỳ đứng yên

Bấm `[OCT 2026 ▾]` **không** mở bảng chọn tháng/năm. Catalog chỉ có
`mat-month-view` (8 chỗ), **0** chỗ `mat-year-view` / `mat-multi-year-view`, và
không file JS nào dựng hai view đó — nút trên catalog cũng là nút tĩnh. Không có
markup thì dựng là đoán. **Không thụt lùi so với trước:** bản cũ của kit cũng chỉ
có ‹ ›. Ghi ở `known-gaps.md`.

### Changed — `#c-chip-calendar`: chip còn nguyên bản nâu cũ, lịch dùng chung sai 7 số đo, một icon tự thêm

Builder: *"Tiếp tục phần Chip calendar"*. Soát cả mục từ đầu theo đúng bài học của
đợt `#c-table` — không chỉ riêng thẻ `sd-chip-calendar`.

#### Chip: vòng mirror trước sửa `sd-chip` nhưng BỎ QUÊN `sd-chip-calendar`

Đo `mat-chip-row` ở `#c-chip` và `#c-chip-calendar`: **giống hệt nhau** — nền xám
`rgba(0,0,0,.1045)`, chữ `rgba(0,0,0,.87)`, bo **16px**, cao 24px, nhãn 14px/500.
`sd-chip` của kit đã đúng từ lượt trước; `sd-chip-calendar` thì có **bộ rule
riêng** vẫn giữ nguyên bản cũ: nền `--sd-primary-light`, chữ `--sd-primary`, bo
4px, chữ 13px — chip nhìn ra "thẻ màu thương hiệu" thay vì thẻ trung tính.

| Chỗ | Trước | Sau |
|---|---|---|
| nền chip | `--sd-primary-light` (nâu nhạt) | `rgba(0,0,0,.87)` ở 12% (xám) |
| chữ chip | `--sd-primary` (nâu) | `rgba(0,0,0,.87)` |
| bo góc | `--sd-border-radius` (4px) | **16px** |
| cỡ chữ | 13px | **14px** |
| nút xoá | 16px nâu, bo tròn 50%, **hover đổi nền sang nâu đặc** | hộp flex **18×18** vuông, cùng màu chữ, mờ `.54` → rõ khi hover |
| khe giữa chip | `gap: 4px` trên danh sách | lề **`4px 0 4px 8px`** trên từng chip, đúng catalog |
| bề rộng tối thiểu ô nhập | `flex:1; min-width:80px` | **`flex: 1 0 150px`** — đủ chip thì ô nhập tự xuống dòng, khung cao thêm một hàng |

Sửa `gap`/lề và nút xoá cho **cả `sd-chip`**, vì catalog dựng hai chỗ y hệt nhau
và để đó thì lượt sau lại phát hiện "mới".

#### Lịch dùng chung `.form-field-datepicker`: 7 số đo

Đo `mat-calendar` ở **cả bốn** mục `#c-date` · `#c-chip-calendar` · `#c-date-range`
· `#c-datetime` — số đo giống nhau, nên một chỗ sửa áp cho cả bốn component.

| Chỗ | Trước | Sau (catalog) |
|---|---|---|
| bo góc khung | `--radius-md` (8px) | **4px** |
| viền khung | `1px solid #e6e6e6` | **không có** — chỉ bóng ba lớp của Material |
| lề trong khung | `12px` đều | **`8px 8px 16px`** |
| nhãn thứ | 12px, `--text-secondary`, đệm `4px 0` | **14px**, `rgba(0,0,0,.54)`, đệm `0 0 8px` |
| ô ngày | 32×32, **bo 4px**, chữ 12px | **34×34, bo 999px (TRÒN)**, chữ 14px, màu `rgba(0,0,0,.87)` |
| ô "hôm nay" | viền `--color-primary-500` + chữ đậm | viền **`rgba(0,0,0,.54)`**, không đậm chữ |
| hôm nay + đang chọn | không có | `box-shadow: inset 0 0 0 1px #fff` — vòng trắng lồng trong |

#### Ngày đã chọn của `sd-chip-calendar` khác `sd-date` — và một dòng known-gaps SAI

`chip-calendar.css` của catalog có luật riêng:
`.sd-chip-calendar-selected-date .mat-calendar-body-cell-content
{ border-radius:50%; background: var(--sd-primary-light) !important;
  color: var(--sd-primary) !important }`
— tức viên **TRÒN nền nâu NHẠT, chữ nâu**, khác hẳn `.mat-calendar-body-selected`
(nền nâu ĐẶC, chữ trắng) mà `sd-date` / `sd-date-range` dùng.

`known-gaps.md` đang ghi lớp này là *"do script của trang catalog gắn vào `<tbody>`
tĩnh, không phải của thư viện"* — **SAI**. Nó có luật CSS thật trong chính tệp CSS
của component, và nhãn biến thể của catalog cũng ghi *"ngày đã chọn tô
--sd-primary-light"*. Đã sửa lại dòng đó và dựng đúng luật cho kit.

#### Phép 3 — gỡ icon `today`

Kit gắn một `<span class="material-icons-outlined sd-field-suffix">today</span>` ở
mép phải ô. Đếm trong cả mục `#c-chip-calendar`: `icon-suffix` **0 lần**,
`sd-suffix-icon` **0 lần**. `sd-date` thì CÓ icon lịch, `sd-chip-calendar` thì
không — ô vẫn mở lịch khi bấm vì chính nó `readonly` + con trỏ pointer. Rule 18.

#### Chưa làm — chờ Builder quyết

Hai thứ còn lại của lịch đều gắn với nhau và đụng **cả bốn** component ngày tháng:
bố cục thanh tiêu đề (catalog: nút `OCT 2026 ▾` bên trái, hai nút điều hướng bên
phải; kit: `‹ Tháng 10, 2026 ›`) và **locale**. Xem `known-gaps.md`.

### Changed — `.c-container`: gỡ khung thẻ kit tự thêm, trả nền trắng về đúng thẻ `<table>`

Builder: *"Làm đúng theo Core UI"*. Đây là chỗ cuối cùng còn treo của đợt `#c-table`.

Rule `#c-table sd-table .c-container` của catalog có **đúng năm** khai báo:
`position:relative` · `min-height:50px` · `display:flex` · `flex-direction:column` ·
`flex:1`. Kit thêm `background:#fff`, `border-radius:8px`,
`box-shadow:0 1px 3px #00000014` và `overflow:hidden` — **đã gỡ hết**. Gỡ luôn
`overflow-x:auto` của `.c-table` (catalog khai đúng 4 dòng, việc cuộn ngang do
`sd-table{overflow:auto}` ở thẻ host lo).

**Bù lại một chỗ đã đo ra từ lượt trước mà chưa sửa:** catalog khai
`--mat-table-background-color:#fff` rồi
`.mat-mdc-table{background-color:var(--mat-table-background-color)}` — tức **chính
thẻ `<table>` tự tô nền trắng**. Kit để trong suốt và mượn nền của `.c-container`;
gỡ `.c-container` mà không bù chỗ này thì bảng sẽ trong suốt. Nay `<table>` tự
trắng, `.c-paginator` vốn đã có nền trắng riêng — hai mảnh đó đủ phủ bảng.

**Hệ quả cần biết, không phải lỗi:** trên trang mà `sd-table` giãn cao hơn nội
dung (các trang Browse), khoảng trống giữa dòng cuối và thanh phân trang nay lộ
**nền trang** thay vì trắng. Đó đúng là cách catalog phân vai: component không tô
nền vùng trống, trang mới tô — trang catalog làm việc đó bằng khung demo
`.cat-table-box{background:#fff}`. Muốn vùng đó trắng thì bọc bảng trong
`<sd-section>`; 7/13 bảng trong `preview/` đã nằm sẵn trong `sd-section`, 6 bảng
còn lại (chủ yếu các trang Browse) thì chưa.

**Sau lượt này `.c-container` và `.c-table` khớp catalog ở MỌI thuộc tính đo được.**

### Changed — RÀ SOÁT LẠI TOÀN MỤC `#c-table`: `external-filter`, ô lọc theo cột, nút lệnh trên dòng

Builder: *"Vẫn chưa khớp với Core UI — ví dụ phần External filter. So khớp lại
toàn bộ phần Table (sd-table) của Core UI với Prototype kit"*. **Builder đúng.**
Vòng trước chỉ so riêng thẻ `<sd-table>` và bỏ qua mọi thành phần khác nằm trong
cùng mục `#c-table`: `external-filter`, `column-filter`, `desktop-command`,
`desktop-cell`, `selector-action`. Đây là lỗi **chọn sai phạm vi** — ba phép của
`RA-SOAT-2-CHIEU.md` đều chạy đúng, nhưng chạy trên một tập nhỏ hơn mục cần soát.
Cùng họ với ba ca đã ghi ở `lessons.md`: *"phép đo chạy đúng, cái sai là câu hỏi"*.

#### `external-filter` → pattern `filter-bar`: 8 chỗ

Cây DOM catalog: `external-filter.mb-16 > sd-section > .rounded-8.bg-white.c-shadow-section`
`> header(.px-16.py-8.cursor-pointer) + .p-16{border-top:1px solid #e6e6e6} > .row.mx-0{row-gap:16px}`.

| # | Chỗ | Trước | Sau (catalog) |
|---|---|---|---|
| 1 | Vỏ | `border: 1px solid #e6e6e6`, không bóng | `.c-shadow-section` — bốn inset 1px `#f2f2f2` làm viền + `0 1px 2px #2f31361a` |
| 2 | Header | cao **36px**, `padding: 0 16px` | cao **48px**, `padding: 8px 16px` |
| 3 | Đường kẻ ngăn | `box-shadow: inset 0 -1px` **#f2f2f2** dưới header | `border-top: 1px solid` **#e6e6e6** trên thân |
| 4 | Tiêu đề "Bộ lọc" | 14px / 500 / 21px | `.T16M` = **16px / 500 / 24px** |
| 5 | Icon `filter_alt` | 16px, `--icon-default` | **24px** (`.mi-xl`), `.text-secondary` |
| 6 | Hai nút trong header | `<button>` thuần + icon 14px — **vi phạm Rule 0b** | `sd-button` type=link size=sm (tự thành `c-square`), icon 16px |
| 7 | Lưới ô lọc | `repeat(6, 1fr)` ở **mọi** bề ngang | **4 cột** từ 768px · 2 cột từ 576px · 1 cột dưới đó, đúng `col-lg-3 col-md-3 col-sm-6` |
| 8 | Nút "Tìm kiếm" cuối thân | **Có** | **GỠ** — catalog không có nút áp dụng nào (Rule 18) |

Chỗ số 6 đáng nói nhất: pattern này tự dựng nút bằng `<button>` + `<span>` icon
trong khi DS đã có `sd-button`. Rule 0b của `AGENTS.md` ghi rõ *"widget nhóm B
được custom LAYOUT của nó, nhưng nút nằm bên trong vẫn phải là `sd-button`"* —
và chính `filter-bar` là ví dụ của loại vi phạm đó. Nằm im từ trước tới nay vì
chưa vòng rà soát nào mở pattern này ra so với catalog.

#### Ô lọc theo cột — `xs` 24px → `sm` 36px, và một bẫy token suýt dẫm

`#c-table` dùng `sd-sm`, khung đo được **36px**. Kit đang dựng `size="xs"` 24px ở
cả 9 chỗ. Builder yêu cầu sát catalog nên đã đổi — header bảng nay **92px, khớp hệt**.

**Chỗ suýt sai:** kit khai `--sd-input-height-sm: 32px`, nên đổi sang `sm` mới chỉ
ra 32px. Phản xạ đầu tiên là sửa token dùng chung lên 36px — **sai**. Đo `sd-sm`
ở các mục khác của catalog: `#c-query-bar` **32px**, `#c-date` **32px**. Tức 36px
là luật RIÊNG của `#c-table` (`.sd-sm .mat-mdc-form-field-infix{border-top-width:6px;
min-height:32px}` cộng lại), không phải cỡ `sm` toàn cục. Đẩy lên token chung là
lệch mọi form khác trong kit. Đã khai bó trong phạm vi bảng:
`sd-table .c-th-filter .sd-form-field { min-height: 36px }`.
Đây đúng bẫy `.mb-2` của `sd-label` và `.mr-2` của `sd-import-excel` — lần thứ ba.

#### Nút lệnh trên dòng — icon 18px → 16px, thêm màu

Ba chỗ trong `SdTable` ghi `style="font-size:18px"` **inline** lên icon, đè mất
rule CSS `.c-table-menu-btn .material-icons-outlined{font-size:16px}` vốn đã đúng.
Catalog: icon 16px, màu `--sd-black400`. Lại là bài học *"grep CSS xong vẫn chưa
đủ, phải tìm STYLE INLINE"*.

#### Kết quả đo sau khi sửa

Chạy lại harness đặt kit song song catalog: `th` · `headRow` · `title` ·
`row` · `paginator` · `.c-action` **không còn chênh lệch nào**; `filter-bar`
chỉ còn chênh chiều cao do trang preview có 6 ô lọc trong khi catalog có 4.
Phần còn lại là ba lệch cấu trúc đã ghi lý do ở `known-gaps.md` (thẻ bọc ô dữ
liệu · `overflow:hidden` · chỗ chừa cho mũi tên sắp xếp) và **một chỗ chờ Builder
quyết**: khung thẻ bo góc + đổ bóng của `.c-container` mà catalog không có.

### Changed — `sd-table` theo catalog `#c-table`: 11 chỗ lệch số đo, 1 input gỡ, 3 nút footer sai nhãn/thứ tự, và một dòng known-gaps SAI bị xoá

Builder: *"Rà soát và update phần table trong Kit cho khớp với Core UI"*. Lượt này
chạy trên **bản catalog cục bộ** (`Core UI/`, `@sd-angular/core` 19.0.10, theme
`portal-fins`) — bản này tách CSS theo từng component (`css/components/table.css`,
336 rule) nên đo được chính xác hơn bản một-tệp 2,7 MB. Chạy đủ **ba phép** của
`RA-SOAT-2-CHIEU.md` bằng harness Playwright đặt kit song song catalog, ép cùng
một chuỗi font dự phòng.

**Một bẫy đo đã dẫm và gỡ được ngay:** ô đầu tiên của bảng kit là cột `#`, mang
`style="color:var(--sd-black400)"` **inline**. So nó với ô dữ liệu đầu của catalog
cho ra "chữ bảng của kit đang xám #757575" — sai. Ô dữ liệu thật của kit là
`#212121`, còn `rgba(0,0,0,.87)` của catalog đè lên nền trắng cũng ra đúng
`rgb(33,33,33)`. Đây là bài học `lessons.md` **"So CHỮ không phải so GIÁ TRỊ"** và
**"grep CSS xong vẫn chưa đủ, phải tìm STYLE INLINE"** gặp nhau trong một phép đo.

#### Phép 1 — 11 giá trị đã sửa trong `sd-tokens.css`

| # | Chỗ | Trước | Sau (catalog) |
|---|---|---|---|
| 1 | `.c-th` nền | `#F9F9F9` | `#f2f3f4` |
| 2 | `.c-th` viền dưới | `1px solid #e6e6e6` | `0` (catalog: `border-bottom:0!important`), màu giữ `#f2f2f2` |
| 3 | `.c-th` lề | `10px 12px` | `8px` (markup catalog là `px-8 py-8`) |
| 4 | `.c-th` chiều cao | ghim `56px` | `40px` (`tr.c-first-header{height:40px}`) |
| 5 | `.c-th.c-has-filter` chiều cao | ghim `88px` | `auto` — catalog không ghim, hàng giãn theo nội dung |
| 6 | `.c-th-inner` lề | `8px 12px` | `8px` |
| 7 | `.c-th-label` | `flex:1` → cao 47px | `flex:0 0 auto; height:40px` đúng `.c-header-title` |
| 8 | `.c-td` lề ngang | `12px` | `8px` (catalog: `td.px-0` + `desktop-cell.px-8`) |
| 9 | `.c-td` màu viền dưới | `--sd-black200` (#e6e6e6) | `--sd-black100` (#f2f2f2) |
| 10 | `line-height` của `<tr>` | thiếu → `normal` = 21px | `20px`, khai trên HÀNG đúng chỗ catalog khai |
| 11 | `.c-loading` nền | `rgba(0,0,0,.15)` | `#00000026` (alpha .149) |

**`.c-paginator` — gỡ bốn khai báo kit tự thêm.** Rule của catalog chỉ có **năm**
dòng (`display` · `flex-direction` · `justify-content` · `align-items` ·
`background-color`). Kit còn thêm `padding:8px 12px`, `gap:8px`,
`border-top:1px solid` và `height:50px`. Gỡ hết → chiều cao nay do nội dung
quyết: **42px, khớp hệt catalog**. `.c-action` cũng bỏ `display:flex; gap:4px`
(catalog để block, tách nút bằng `.mr-8` trên từng nút).

#### Ba nút footer sai cả thứ tự, nhãn lẫn icon

| | Catalog | Kit (trước) |
|---|---|---|
| Thứ tự | Tải lại → Export → Thiết lập | Cài đặt → Tải lại → Xuất |
| Nhãn | "Tải lại" · **"Export"** · "Thiết lập" | "Tải lại" · "Xuất" · "Cài đặt" |
| Icon | `refresh` · **`get_app`** · `settings` | `refresh` · `download` · `settings` |

"Export" giữ nguyên tiếng Anh vì **ghi chú cuối mục catalog nói thẳng**: *"Export"
là chuỗi cứng của thư viện*. Đúng bài học `lessons.md` — ghi chú chân trang là một
nguồn dữ kiện, không phải lời tán gẫu.

#### Phép 3 — gỡ `hideReadError` khỏi `sd-table`

Chuỗi `hideReadError` / `readError` xuất hiện **0 lần** trong cả catalog. Trong
`SdTable` nó nằm trong `observedAttributes` nhưng **không một dòng nào đọc**, và
**0 trang** trong `preview/` lẫn `prototypes/` dùng tới. Tàn dư của mốc chuẩn cũ
`@sdcorejs/angular` 22.2.12, cùng họ với `sdReadStateChange` — và cùng hình dạng
với `disableRipple` / `beforeClose` đã gỡ ở đợt `sd-tab`. Ca **"khai mà không ăn"
thứ 9**. `sd-input` vẫn giữ `hideReadError` của nó (có getter, có đọc) — không đụng.

Bốn thứ khác phép 3 bắt được (`hide-inline-filter` 12 trang · `no-index` 5 trang ·
`addable` + `add-label` 5 trang) đều **0 lần trong catalog**, nhưng không thuộc ba
ngoại lệ của Rule 18 và đang được dùng thật → **hỏi Builder**, đã ghi
`known-gaps.md`. (`addable` CÓ trong catalog, nhưng là input của `sd-autocomplete`
và `sd-chip`, không phải `sd-table` — đúng cảnh báo "đừng tìm-thay theo tên" của
`RA-SOAT-2-CHIEU.md`.)

#### Phép 2 — và một dòng `known-gaps` SAI đã xoá

Dòng *"`sd-table` — catalog chia header **hai hàng**"* là **sai**. `#c-table` chỉ
có **một** `<tr class="c-first-header">`; mỗi `<th>` chứa
`div > (div.c-header-title + column-filter)` — đúng y cấu trúc một hàng mà kit
đang dựng. `height:40px` là chiều cao tối thiểu, hàng vẫn giãn (đo được 92px).
Dòng cũ kết luận từ **tên class** chứ không mở DOM ra xem, rồi nằm im qua hai
vòng rà soát như một món nợ cấu trúc không hề tồn tại.

Năm chỗ phép 2 bắt được mà **chưa sửa** (đều đổi hình thức mọi trang Browse hoặc
đổi cấu trúc DOM) đã ghi thành bảng riêng trong `known-gaps.md`: cỡ ô lọc
`sd-sm` 36px vs `xs` 24px của kit · khung thẻ bo góc + đổ bóng của `.c-container`
mà catalog không có · cột `#` catalog không có · `selector-action` +
`sd-quick-action` cho thanh chọn hàng loạt · `mat-paginator` thật.

### Changed — `sd-tab` theo catalog `#c-tab`: 5 chỗ lệch số đo, 2 input gỡ bỏ theo Rule 18

Builder: *"Tiếp tục rà soát phần Tab và kit để update cho chính xác"*. Chạy đủ **ba phép** của `RA-SOAT-2-CHIEU.md` trên cả 5 biến thể catalog (line · closable · pills · segmented · `color="success"`), bằng harness đặt kit song song catalog trong cùng một trang và so computed style — có ép cùng một chuỗi font dự phòng, vì hai bên rơi về hai font khác nhau thì bề rộng tab lệch vài px mà không phải lỗi CSS.

**Năm chỗ lệch giá trị, đã sửa trong `sd-tokens.css`:**

**1. Nhãn tab mỏng hơn Core đúng một nấc — 400 → 500.** Tầng Material đọc `--mat-sys-title-small-weight`, và khối token M3 trên `html` của catalog (`@angular/material` 20.2.14, prebuilt azure-blue) khai biến đó là **500**. Kit khai cứng 400 từ đầu. Cùng loại với chuyện `sd-button .c-lg` đã sửa lượt trước: giá trị thật nằm ở tầng token toàn cục chứ không ở rule của component.

**2. `stretchTabs` là input CHẾT — xoá rule `flex: 1 1 0`.** Mặc định thật của thư viện là `input(true)` (đọc source map), nhưng theme `portal-fins` đè `.mat-mdc-tab{flex-grow:0!important;min-width:auto!important}` **lên trên** rule của Material, nên bật hay tắt thì tab vẫn rộng theo nội dung. Đo trên catalog: 4 tab ra **164/140/197/150px**, không phải 4 × 225px như kit đang vẽ. Class `sd-tab-group--stretch` và `.sd-tab-track{width:100%}` giữ nguyên cho khớp API, chỉ rule `flex` là đi. Ca **"khai mà không ăn"** thứ 8 của đợt này.

**3. Thanh tab luôn căn trái** — portal đè `.mat-mdc-tab-label-container{justify-content:flex-start!important}`; kit thiếu `justify-content` nên rơi về mặc định.

**4. Nền header biến thể `segmented`: `#f0f3f7` → `#fff`.** Rule của component **có** khai `#f0f3f7` thật, nhưng portal đè `.mat-mdc-tab-header{background-color:#ffffff!important}` lên trên — và nhãn biến thể của chính catalog cũng ghi vậy. Lại một ca "khai mà không ăn", lần này nguy hiểm hơn vì chép đúng rule của component ra lại SAI.

**5. `color` KHÔNG đổi màu chữ tab đang chọn.** Catalog ghi thẳng ở nhãn biến thể: *"color="success" chỉ đổi màu gạch chân và badge; chữ tab active vẫn theo token Material (#AE7129)"*. Kit đang đổi cả chữ. Tách biến riêng `--sd-tab-active-label-text-color` cho chữ; `--sd-tab-label-active-color` cũ **vẫn** dùng cho nền viên `pills` và chữ ô `segmented`, nên `color` còn tác dụng ở hai biến thể đó — chỉ `line` là không.

**Hai input GỠ BỎ (phép 3: kit → catalog, Rule 18):**

**`disableRipple` trên `sd-tab-group`.** Không có trong bảng API `#c-tab`; đến từ gói npm 22.2.12 tức mốc chuẩn CŨ. Kit không vẽ ripple, và class `sd-tab-group--no-ripple` nó gắn ra **không có một rule CSS nào** — nhận rồi chẳng làm gì. Gỡ cùng lượt với `sd-stepper`.

**`beforeClose` — gỡ ở CẢ BA component (`sd-tab`, `sd-modal`, `sd-side-drawer`), kèm sự kiện `sd-close-error`.** Đây là chỗ đáng nói nhất của lượt này. Chuỗi `"beforeClose"` xuất hiện **0 lần trong cả 2,7 MB catalog** — không ở bảng API nào, không ở markup, không ở ví dụ. Ba bảng API liên quan chỉ phơi `(sdClosed)` · `(close)` · `open()` · `close()`. Tức nó là tàn dư của mốc chuẩn cũ, y hệt `disableRipple`, chỉ khác là nó **chạy thật** nên khó thấy hơn.

Đáng nói hơn nữa: CHANGELOG mục 2026-10-10 của chính kit này từng ghi *"Ghi chú cũ nói Web Component không nhận hàm qua attribute nên mirror KHÔNG dựng — đó là kết luận vội. Nhận được…"*. Hoá ra kết luận cũ **đúng chiều** (đừng dựng), chỉ sai lý do. Lượt đó sửa lý do rồi dựng thêm một thứ mốc chuẩn không có — đúng cái Rule 18 ra đời để chặn.

Không mất năng lực nào: `sd-tab-close` vốn đã `cancelable: true`, trang gọi `preventDefault()` trong listener là chặn đóng — đúng cái `(close)` của catalog dùng để làm; modal/side-drawer thì trang tự quyết khi nào gọi `close()`. Và không trang nào của kit dùng `beforeClose` ngoài chính demo của nó ở `preview/components/tab-group.html`, demo đó đã dựng lại bằng `preventDefault()`.

**Một thứ CHỜ BUILDER QUYẾT, không tự gỡ:** `autoId` trên `sd-tab-group`. Bảng API `#c-tab` không liệt kê nó, và markup mục đó không có `data-autoid` nào — nhưng `data-autoid` có mặt 17 chỗ khắp catalog, 15/63 mục có `autoId` trong bảng API, và catalog còn có hẳn `sd-autoid-inspector` để soi móc đó. Rất có thể bảng API mục này chỉ viết tắt. Khác hẳn `beforeClose` (0 lần trong toàn file). Rule 18 cho đúng một lối thoát cho ca không thuộc ba ngoại lệ: hỏi. Đã ghi vào `known-gaps.md` kèm hướng dẫn gỡ nếu Builder bảo gỡ.

**Lệch CÓ CHỦ Ý, ghi lại để đừng báo nhầm:** cơ chế vẽ gạch chân. Catalog dùng `.mdc-tab-indicator__content--underline` trong suốt với màu nằm ở `border-top: 2px solid`; kit dùng một `div` cao 2px tô nền đặc. Khác tầng hạ tầng (kit không có MDC), nhưng **kết quả đo giống nhau**: dày 2px, màu primary, rộng đúng bằng tab đang chọn.

**Đi ngược lại bộ test cũ.** Gỡ một input thì các assertion cũ khẳng định nó CHẠY ĐÚNG quay ra chứng minh điều ngược lại. 7 assertion trong `test-misc-core.mjs` và `test-core-defaults.mjs` đã được **đảo chiều chứ không xoá**: giữ nguyên kịch bản, đổi kỳ vọng, kèm chú thích ngay trên nói vì sao đảo — để bộ test vẫn gác đúng chiều mới mà không mất dấu vết chiều cũ. Thêm `test-batch19.mjs` (51 assertion) khoá toàn bộ số đo tab của cả 5 biến thể.

**Tài liệu cập nhật:** `sd-layout.md` (bảng attribute tab-group dựng lại đủ 8 dòng, bảng `sd-tab` còn đúng 5 dòng như catalog, khối "Hình thức" sửa 400→500 và nền segmented, ghi chú `beforeClose`/`stretchTabs`), `sd-overlay.md` (bỏ dòng `beforeClose` ở cả `sd-modal` và `sd-side-drawer`), `preview/components/tab-group.html` (demo `stretchTabs` đổi thành minh hoạ "khai mà không ăn", demo `beforeClose` dựng lại bằng `preventDefault()`, bảng Attributes thêm `color`/`alignTabs`/`headerPosition`/`dynamicHeight`/`autoId`), `known-gaps.md`, `lessons.md` (hai bài mới).

### New — **ĐÓNG HẾT NHÓM B**: `sd-document-builder` · `sd-header-footer-builder` · `sd-form-builder` (còn 4/63)

**`sd-document-builder` + `sd-header-footer-builder`** (`#c-document-builder`) — trình soạn văn bản khổ A4. Trang đo đúng từng con số: rộng `210mm` (793.69px), cao tối thiểu `1123px`, lề `20mm` (75.59px), nền trắng có đổ bóng, **Times New Roman 13pt**. Toolbar đúng thứ tự cấu hình (nút xoay giấy · Heading · Font Family/Size/Color/Background · B/I/U/Sub/Sup · alignment · danh sách · bảng · ảnh · ngắt trang · Undo/Redo).
Ba trạng thái `.variable-widget` mirror đủ theo `data-binding`: chưa bind (chip xanh dương, `font-size:0`, chữ hiện bằng `::before` lấy `attr(data-display)`) · đã bind (gạch chân 2px xanh lá, hiện giá trị thật) · `html` (khối nét đứt). Bình luận hai trạng thái `normal`/`pending`.
API dựng thật vì đều là DOM thuần: `setContent` · `getContent` · `setOrientation` + `option.onOrientation` · `heading.all/scroll` · `getVariablePluginAPI()` (all/insert/bind) · `getCommentPluginAPI()` (all/setState) · `exportWord()`.
`sd-header-footer-builder` có toolbar rút gọn; hai nút cuối giữ **tiếng Việt** đúng catalog ("nút số trang lấy chuỗi VI_MESSAGES") và chèn `[PAGE]`/`[TOTAL]` kèm inline style nguyên văn.
**Bổ sung `sd-ckeditor-styles.css` thêm 25 rule** (widget, bảng, ô lồng, dropdown Heading) — đúng điều đã ghi ở known-gaps từ đợt 1.

**`sd-form-builder`** (`#c-form-builder`) — ba cột palette / canvas / thuộc tính, chép **118 rule** `.fb-*` và các thẻ `*-control` / `*-attribute`. Palette 4 nhóm × 13 component; canvas bố cục theo dòng với `column-{n}`; ba chip `conditional`/`readonly`/`hidden`; group có header màu brand + đếm `N fields`; panel phải ba mục `<details>` mở sẵn và ba ô biểu thức badge **FEEL**.
**Kit dựng thêm ba thứ catalog để tĩnh**, cả ba là DOM thuần: bấm item để chọn (panel thuộc tính vẽ lại theo) · đổi tab Thiết kế/Xem thử (Xem thử render bằng chính `sd-form-render` ở mục 69) · lọc palette (chỉ vẽ lại palette nên không mất focus). **Không dựng**: kéo-thả CDK và bốn modal — đúng như catalog ghi.
Chip "Có điều kiện" bám **đúng cờ `conditional`**, không suy từ biểu thức: catalog có item vừa mang `disableExpression` trong panel vừa không có chip trên canvas.

**Một chỗ đổi CSS:** lớp `.msi` khai font **Material Symbols Rounded** mà cả portal lẫn kit đều không nạp — chính catalog ghi "ở đây cho rơi về Symbols Outlined; trên portal thật biểu tượng có thể hiện thành chữ". Kit đổi sang `'Material Icons Outlined'` (Rule 4), tên icon giữ nguyên văn.

**Quirk của catalog mirror đúng — lần thứ tư:** `.ck-editor__top` khai `position: sticky` nhưng rule nền `.ck.ck-reset_all{…position:static}` (2 lớp) hơn điểm rule component (1 lớp + 1 thẻ), nên thanh công cụ **không dính**. Tương quan điểm y hệt trong catalog. Đã thành nếp kiểm: đếm lớp/thẻ của cả hai rule TRONG CATALOG trước khi gọi là lỗi.

Preview mới: `components/document-builder.html`, `components/form-builder.html` (+ hai mục sidebar).

Ghim bằng test trình duyệt thật: `test-batch11.mjs` — **64 PASS**.

**→ Nhóm A và nhóm B đã đóng hết.** Bốn mục còn lại không mirror nổi: nhóm C cần thư viện ngoài (`c-chart` cần Chart.js, `c-tab-router` cần Angular Router), nhóm D không có giao diện (`c-base`, `c-form-template-defs`).

### New — nhóm B đợt 3: `sd-query-builder` (còn 6/63)

Trình dựng bộ lọc trực quan: nhóm AND/OR **lồng nhau**, mỗi điều kiện là trường – toán tử – giá trị, phát ra Filter chuẩn qua `[(value)]`.

Chép nguyên văn đủ **56 rule** `.qb-*` / `.c-op-*` của catalog, kể cả hai đường nối **nét đứt** vẽ bằng `::before`/`::after` của `.qb-treenode` và viền trái 2px màu brand của nhóm lồng. Không chép phần `mat-*`/`mdc-*` đi kèm — đấy là giàn giáo Angular Material mà trang catalog cần vì nó dán DOM đã render; kit dựng thẳng `sd-select`, `sd-input`, `sd-input-number` thật (cùng quyết định như `sd-form-render`).

**Lần đầu trong cả đợt mirror, kit dựng VƯỢT mức catalog.** Catalog ghi *"menu toán tử và panel của select không mở"*. Kit có `sd-operator` (dựng ở mục 61) và `sd-select` chạy thật, nên đổi trường / toán tử / giá trị đều hoạt động, thêm/xoá điều kiện và nhóm hoạt động, `[(value)]` cập nhật ngay. Vượt bằng component đã dựng từ trước, không bịa thêm gì.

**`mode="view"` khớp ĐÚNG TỪNG KÝ TỰ với catalog** — chuỗi `Ngân hàng cho vay in ('Vietcombank', 'BIDV') and … and (Trạng thái hồ sơ = 'Chờ phê duyệt' or Hạn mức còn lại (VND) < 500000000)`, kể cả lớp token (`qb-tok-field`/`-op`/`-value`/`-logic`/`-paren`/`-plain`), cách gói `IN` trong ngoặc tròn và `BETWEEN` nối bằng `" and "`.

Đủ cả bốn biến thể: nhóm lồng · `comparisonMode="value-or-field"` (ô nguồn giá trị + so sánh với trường khác) · trạng thái rỗng và rule chưa chọn trường · `mode="view"` (có giá trị / rỗng) và `disabled`.

**Ba chỗ phải quyết vì catalog không nói** (đều ghi ở `_memory/known-gaps.md`): chuỗi toán tử cho 12 mã `mode="view"` không in ra; bảng toán tử hợp lệ theo kiểu trường; hai lựa chọn còn lại của ô chế độ ngày.

Preview mới: `components/query-builder.html` (+ mục sidebar "Query Builder", nhóm Data).

**Một bài học mới ghi vào `_memory/lessons.md`:** đặt `innerHTML` **trước** `appendChild` thì custom element tự vẽ xoá sạch — `connectedCallback` chạy lúc gắn vào DOM. Suýt kết luận nhầm là rule CSS "không ăn". Cùng họ với bẫy `attributeChangedCallback` chạy trước `connectedCallback`.

Ghim bằng test trình duyệt thật: `test-batch10.mjs` — **65 PASS**.

### New — nhóm B đợt 2: `sd-editor` · `sd-form-render` (còn 7/63)

**`sd-editor`** (`#c-editor`) — trình soạn thảo rich-text gắn với form. Dùng lại hạ tầng CKEditor vừa dựng ở đợt 1. Đủ năm biến thể catalog: mặc định (label + required + helperText) · placeholder + `maxlength` kèm bộ đếm **chạy thật** + nút Upload image khi cấu hình có `upload` · lỗi validate (viền đỏ cả editable/toolbar/hàng đếm + `mat-error` nguyên văn *"Số ký tự tối đa: 500"*) · `hideInlineError` (icon `error` góc dưới phải, câu lỗi ở `title`) · `readonly`.
Toolbar đúng cấu hình catalog: Bold · Italic · Underline | Font Size · Font Color | Align left/center/right · Justify | Bulleted · Numbered. `[option]` của thẻ thắng `window.SD_EDITOR_CONFIGURATION` (thay cho token DI).
**Quirk của catalog mirror đúng:** rule `.sd-editor--readonly sd-editor .ck-editor__editable` **không bao giờ khớp** (`.sd-editor` là CON của `sd-editor`), nên chế độ chỉ đọc không có nền xám — catalog ghi thẳng điều này, kit giữ nguyên.

**`sd-form-render`** (`#c-form-generic`) — form động theo cấu hình JSON, lưới 12 cột. **Đây là chỗ kit mirror ĐÚNG HƠN catalog:** catalog dán DOM Angular Material đã render vì trang nó không chạy được Angular (ghi chú cuối mục nói rõ đó là *"DOM đã render của sd-input, sd-input-number, sd-select, sd-date, sd-textarea, sd-radio"*); kit có các component đó chạy thật nên dựng thẳng chúng, còn khung ngoài (`.row.mx-0`, `lib-item`, `.col-{n}.px-8.py-8`, `lib-textfield`…) thì chép nguyên văn với `display: contents`.
Ánh xạ: `textfield`/`textarea`/`number`/`datetime`/`select` → component cùng loại · `radio` → `sd-label` + hàng `sd-radio` · `upload` → `sd-upload-file` · `group` → `sd-section` có icon, nằm ngoài `lib-item`, chiếm `col-12 mt-16` · `table` → bảng tĩnh `.fg-table` + nút "Thêm mới" · `html` → HTML tĩnh.
`hidden` / `required` / `disabled` nhận boolean **hoặc hàm** `(entity, vars) => boolean` — catalog nói "biểu thức FEEL" nhưng không in ra cú pháp nào. `break` và `checkbox` **không dựng** (catalog tự ghi `lib-item` không render `checkbox`).
Chế độ `[viewed]`: `sd-input`/`sd-select`/`sd-date`/`sd-textarea` đi qua `<sd-view>` đúng catalog; riêng `radio` và `upload` thì catalog **tự mâu thuẫn** (render thẳng `T14R`/`T14M`) — kit chép đúng chỗ mâu thuẫn đó.

Preview mới: `components/editor.html`, `components/form-generic.html` (+ mục sidebar "Editor", "Form Generic").

**Sửa chung:** `escAttr` nay **ép về chuỗi** trước khi `.replace`. Cấu hình JSON của `sd-form-render` truyền cả số (`maxSize: 10`, `item.id: 1`) và `(10 || '').replace` thì nổ, làm hỏng cả lần vẽ — không test cũ nào bắt được vì mọi component khác luôn truyền chuỗi.

**Hai bài học mới ghi vào `_memory/lessons.md`:**

1. **Helper dùng chung phải nhận đúng kiểu dữ liệu thật đi qua nó** (`escAttr` + số). Chỉ `page.on('pageerror')` mới bắt được — mọi test preview nên assert mảng lỗi rỗng.
2. **Trong test, `el.querySelectorAll('a b')` KHÔNG bị giới hạn ở `el`** — selector khớp cả tài liệu, chỉ *kết quả* mới lọc theo con cháu. Ba assertion báo sai oan vì `sd-section` khớp luôn thẻ bọc của trang preview. Selector nhiều cấp trong test phải mở đầu bằng `:scope > …`.

Ghim bằng test trình duyệt thật: `test-batch8.mjs` — **55 PASS**; `test-batch9.mjs` — **46 PASS**.

### New — nhóm B đợt 1: `sd-ckeditor-styles` · `sd-code-editor` · `sd-mini-editor` (còn 9/63)

**Nhóm B = "dựng được phần VỎ, đúng mức catalog đang có".** Catalog tự ghi trong ghi chú cuối mỗi mục: *"Mock tĩnh, không nạp CKEditor"*, *"vùng soạn thảo gõ được; nút toolbar không hoạt động"*. Kit dựng đúng mức đó — dựng quá là tự đoán thư viện.

**`sd-ckeditor-styles`** — component **không render gì**. Việc duy nhất: nạp một lần stylesheet global của CKEditor 5 vào `<head>`. Kit giữ đúng cơ chế — thẻ chèn một `<link>` tới tệp mới `design-system/core/styles/sd-ckeditor-styles.css` (134 rule, nguyên văn phần "chỉ giữ rule dùng tới" của catalog; `#c-mini-editor{--ck-…}` → `:root{--ck-…}`). Không nhét vào `sd-tokens.css` để trang không có editor thì không gánh 60 biến `--ck-*`, và để giữ đúng hành vi quan sát được của component.

**`sd-code-editor`** — khung xem/sửa code kiểu cửa sổ macOS tối: ba chấm, `.lang-badge` `(EDITING)`/`(READ ONLY)` kèm **nguyên văn inline style** của catalog, nút copy đổi sang `check`/`Copied`, `<textarea>` chữ trong suốt chồng lên `<pre>` tô màu (caret trắng). `[(model)]` · `language` · `viewed` · `maxHeight`; `language="json"` + model object thì tự format, gõ JSON hợp lệ thì `sd-change` trả lại object.
Tô màu: catalog ghi rõ *"không nạp PrismJS"*, kit cũng không thêm phụ thuộc — viết bộ tách tối giản sinh **đúng hình dạng DOM** Prism của catalog (`json`, `typescript`, `markup` lồng `tag > attr-value > attr-equals`, thêm `css`/`scss`). `language="html"` ra lớp `language-markup`, đúng tên Prism.

**`sd-mini-editor`** — đúng cây DOM ClassicEditor v48, toolbar đúng thứ tự cấu hình (Bold · Italic · Underline | Font Color | Bulleted · Numbered | Link), tooltip giữ **tiếng Anh** đúng catalog. Đủ năm biến thể: định dạng sẵn · `option.placeholder` · mention (chip + panel balloon) · `option.maxHeight` · `disabled`. API: `.option`, `.content`, `getContent()`, `getMentions()`, `insertMention()`, `showMentions()`/`hideMentions()`, sự kiện `sd-change`/`sd-focus`/`sd-blur`.

Preview mới: `components/code-editor.html`, `components/mini-editor.html` (+ mục sidebar "Mini Editor", "Code Editor"). `sd-ckeditor-styles` không có trang riêng vì không có giao diện — giải thích ở cuối trang mini-editor.

**Ba bài học mới ghi vào `_memory/lessons.md`:**

1. **Comment CSS lồng nhau giết im lặng mọi rule phía sau.** Trích tên một khối catalog kèm cả cặp `/* */` làm comment đóng sớm, nuốt luôn rule `:root` ngay sau — 60 biến `--ck-*` biến mất. `node --check` không thấy, đếm ngoặc vẫn cân, tệp vẫn tải được. Chỉ một assertion đọc **computed style** mới lòi ra.
2. **Chép markup mock thì chép CẢ bộ lớp.** Đổi `<svg class="ck ck-icon … ck-button__icon">` sang `<span class="material-icons-outlined">` mà bỏ `ck-button__icon` → trạng thái `disabled` không làm mờ icon. Đổi thẻ thì được, bỏ lớp thì không.
3. **Rule component thua rule nền — kiểm tương quan điểm trước khi gọi là lỗi.** `border: var(--ck-focus-ring)` của `sd-mini-editor` không bao giờ ăn vì rule nền 2 lớp hơn điểm. Catalog cũng vậy. Lần thứ ba cùng loại (nhãn `sd-stepper`, nút `.c-action--white` của `sd-modal-resizable`).

Ghim bằng test trình duyệt thật: `test-batch7.mjs` — **90 PASS**.

### New — nhóm A: `sd-autoid-inspector` — **ĐÓNG NỐT NHÓM A** (còn 12/63)

Catalog: *"Công cụ dev/QA dạng nút nổi góc phải dưới: quét trang tìm phần tử `sd-*` thiếu hoặc trùng `data-autoid`, tô viền trực tiếp trên DOM (xanh: hợp lệ, đỏ: trùng, cam nét đứt: thiếu), liệt kê element kèm trạng thái và xuất JSON/CSV/Markdown hoặc bộ test E2E."*

Mục cuối của **nhóm A (dựng được đầy đủ)**. Từ lượt này, 12 mục catalog còn lại đều thuộc nhóm B (vỏ tĩnh, 8), C (cần thư viện ngoài, 2) và D (không có giao diện, 2).

- **CSS**: chép nguyên văn 98 rule của khối `#c-autoid-inspector`, chỉ đổi tiền tố thành `sd-autoid-inspector ` và `mat-icon` → `.material-icons-outlined`.
- **Markup**: đủ bốn biến thể catalog in ra — FAB đóng (icon `tag`) · Audit · Elements · Export — kể cả `data-segment`, `data-highlight-on`, `data-element-count`, `data-missing-count`, `data-duplicate-count` trên panel và `data-autoid="sd-autoid-inspector-fab"` / `"sd-autoid-inspector-panel"`.
- **Quét thật**: duyệt mọi thẻ `sd-*` trên trang, đếm autoid trùng, tìm thẻ thiếu autoid kèm selector (`form.giai-ngan > sd-textarea:nth-of-type(1)` đúng hình dạng catalog), gắn inline style tô viền **nguyên văn chuỗi catalog** (kể cả fallback `rgba(76, 175, 80, 0.12)`), tắt công tắc là trả lại `style` gốc.
- **Tab Elements**: lọc theo autoid/name/tag, bảng 6 cột, state chip, nút copy xpath + toast "Đã copy ✓", nhóm riêng "Inside &lt;autoid bảng&gt;" cho `sd-*` nằm trong một `sd-table`.
- **Tab Export**: Copy JSON · JSON · CSV · MD POM · MD Table — tải file thật. Khối "Tạo E2E test" chỉ hiện khi có `config.host`.
- **API**: `[enabled]`, `[config]`, `config.requireSelectors`, `config.host`, cộng `window.SD_AUTOID_INSPECTOR_CONFIGURATION` thay cho token DI (`[config]` của thẻ thắng).
- Preview mới `components/autoid-inspector.html` + mục sidebar "AutoId Inspector" (nhóm Overlay).

**Ba chỗ phải tính lại vì trang catalog là trang giả lập, trang kit thì không:**

1. **"Top-level" theo tổ tiên CÓ autoid**, không phải tổ tiên `sd-*`. Mọi trang kit bọc trong `sd-section`; theo đúng chữ catalog thì bảng Top-level rỗng sạch.
2. **`data-autoid` của kit không nằm trên host** ở `sd-button`/`sd-select`/`sd-checkbox`/`sd-radio` (thư viện thật dùng `@HostBinding`). Inspector dò thêm một cấp — nhưng chỉ nhận phần tử **không phải** `sd-*`, không thì `sd-section` mượn autoid của `sd-table` bên trong và báo trùng ảo.
3. **Giá trị hiển thị ≠ `.value`**: `sd-select` giữ id ở `.value` ("vcb"), chữ đang hiện ở `.sd-trigger-text`; ô bật/tắt thì `.value` luôn là "on" nên phải đọc `checked`.

**Không dựng (đã ghi `_memory/known-gaps.md`):** dialog "Ngữ cảnh QC cho Robot Framework" — chính catalog ghi "không dựng", nên CSS `__context-*` cũng không chép; `__success-card` / `__empty` — có CSS, không có markup mẫu; sinh file `.zip` bộ test E2E — cần host generator ngoài, nút chỉ hiện `__export-message.is-error`.

Ghim bằng test trình duyệt thật: `test-batch6.mjs` — **88 PASS**.

### New — nhóm A: `sd-import-excel` (còn 13/63)

Catalog: *"Modal nhập dữ liệu từ file Excel: tải tệp mẫu, đọc file người dùng chọn, kiểm tra từng ô theo cấu hình cột rồi hiển thị bảng xem trước với trạng thái hợp lệ / cảnh báo / lỗi trước khi xác nhận lưu."*

Khung modal dùng lại `sd-modal` của kit, nên chỉ chép phần riêng: bảng xem trước (cột `#` sticky + cột **"Trạng thái"** chèn thêm khi có dữ liệu), khung nét đứt "chưa có dữ liệu" bấm để tải tệp mẫu, thanh đếm bốn nút lọc, chân bảng `1 – N of N`.

Chi tiết lấy thẳng từ script catalog: ô `#` là `sd-badge type="tag"` tô theo trạng thái; ô có lỗi tô `--sd-error-light` kèm tooltip là câu lỗi của ô; dòng cảnh báo tô `--sd-warning-light`; cột `type:'array'` hiện **"N {unitString}"** chứ không liệt kê; nút **"Xác nhận & Lưu"** chỉ bật khi `(success || warning) && !error`; nút **"Tải về"** chỉ xuất hiện khi đã có dữ liệu.

> ⚠ **Tooltip hai nút đếm catalog ghi ngược nhau**: nút *warning* chú thích "Số dòng dữ liệu **có lỗi**", nút *error* chú thích "Số dòng dữ liệu **có cảnh báo**". Kit chép nguyên văn và ghi known-gaps — sửa là cố ý lệch mốc chuẩn.

**Đọc file `.xlsx` thật thì không dựng** (cần thư viện ngoài, kit là prototype tĩnh). Kit mở `setData(rows)` để trang nạp dữ liệu đã đọc, và `setValidation()` đúng như catalog.

### Fixed — ba bẫy, hai trong số đó đã gặp dạng khác ở lượt trước

**`sd-modal` của kit chỉ dựng DOM khi `open()`.** `sd-import-excel` vẽ lại cả cây mỗi lần dữ liệu đổi → tạo `<sd-modal>` mới chưa mở, mà `SdModal` giữ nội dung slot trong JS cho tới lúc mở. Bấm nút lọc là **bảng biến mất**. Sửa hai tầng: ghi `wasOpen` rồi mở lại sau khi vẽ; và lọc theo trạng thái **chỉ bật/tắt `hidden`** từng dòng, không vẽ lại.

> Đây là lần thứ ba cùng một họ bẫy trong đợt này — `sd-date-range` mất lớp `open` của lịch, `sd-inline-text` mất focus, nay `sd-import-excel` mất cả nội dung. Mẫu số chung: **`innerHTML = …` xoá sạch mọi trạng thái không nằm trong attribute.**

**Utility trùng tên, khác thang đo — lần thứ hai.** Sau `.mb-2` của `sd-label` (catalog 2px vs kit 8px) là `.mr-2` / `.px-4` của `sd-import-excel` (catalog 2px/4px vs kit 8px/16px). Catalog dùng thang **px theo tên**, kit dùng thang **token**. Khai đè trong phạm vi component, không đụng lớp toàn cục.

**`.sd-table` là tên quá chung.** Catalog khai `.sd-table`, `.table-responsive`, `.empty-state-wrapper` ở mức toàn cục trong section của nó. Kit đã có **thẻ** `<sd-table>` riêng, nên bó tất cả dưới `sd-import-excel`.

**Test:** `test-batch5.mjs` — **36 assertion** mới. Toàn bộ **1391 PASS / 0 FAIL / 0 CRASH**, chạy trên đúng bản zip đã giao.

### New — nhóm A: `sd-operator` và `sd-modal-resizable` (còn 14/63)

Hai mục đầu của **nhóm A** (dựng được đầy đủ, hành vi là DOM thuần).

**`sd-operator`** (catalog `#c-operator`) — nút chọn toán tử so sánh cho bộ lọc. 17 toán tử + nhãn tiếng Việt (`VI_MESSAGES`) + **icon SVG** đều trích nguyên văn từ markup catalog. Chưa chọn → icon **cái phễu**, không có tooltip; đã chọn → icon của toán tử và tooltip là nhãn đã dịch. `operators` giữ **đúng thứ tự truyền vào**, không sắp xếp lại.

> Icon ở đây là **glyph riêng của component** (hai gạch ngang = bằng, mũi tên hai đầu = trong khoảng…), không phải icon chọn theo tên như Material — nên giữ SVG đúng catalog, cùng ngoại lệ Rule 4 đã áp cho dấu tích của `sd-checkbox`.

**`sd-modal-resizable`** (catalog `#c-modal-resizable`) — panel nổi góc phải dưới, kiểu cửa sổ soạn thư. Ba trạng thái với số đo đọc thẳng từ `style=` trong markup catalog: mở (`480px`, `right:0`), thu nhỏ (`c-minium`, `300px`, ẩn body + footer), toàn màn hình (`c-fullscreen`, `calc(100% - 16px)`, `right:8px`). Nhiều panel **tự xếp hàng ngang**, cách nhau 8px, panel ngoài cùng `right:0`.

Hai chỗ phải xử lý vì kit là Web Component: panel được **chuyển sang `<body>`** đúng câu catalog "gắn vào `<body>`" (để trong `.content-zone` thì `position:absolute` neo nhầm khung cha); và sau khi chụp ba slot phải **dọn `innerHTML` của host** — `display:contents` không ẩn nội dung còn sót, nó hiện thẳng trên trang phía sau panel.

> **⚠ Chữ trên thanh tiêu đề là chữ TỐI `#212529` trên nền xám `#5d6165`**, dù lớp nút tên là `.c-action--white`. Bundle CSS mà catalog chụp **không có luật nào tô trắng** cho nó hay cho `.modal-resizable__title` — đã dựng lại nguyên văn CSS catalog trong trình duyệt để đo, không đoán. Cùng loại với **màu checkbox indigo của `sd-tree`**: tên lớp nói một đằng, CSS thật làm một nẻo. Kit mirror kết quả thật và ghi known-gaps **chờ Builder quyết**.

### Fixed — hai bẫy đo đạc mới, đã ghi `_memory/lessons.md`

**`transition: all` nuốt luôn `z-index`.** Test đọc `zIndex` sau 50ms ra **998** trong khi CSS khai `999`. Mất một vòng CDP `CSS.getMatchedStylesForNode` mới loại trừ specificity — cả hai rule khớp, `.c-fullscreen` thắng đúng như mong đợi. Thủ phạm là `transition: all .3s` của catalog: `z-index` **là thuộc tính animatable kiểu số nguyên** nên nó nội suy 998 → 999 trong 300ms. Bài học: computed không khớp CSS mà specificity đã đúng thì **nghi transition trước khi nghi CSS**.

**`display: contents` không ẩn nội dung còn sót.** Nó chỉ bỏ hộp của chính phần tử đó; con vẫn render. Chỉ phát hiện khi **chụp ảnh preview**, không assertion nào đỏ — thêm một lần nữa cho thấy chụp ảnh là bước kiểm thật, không phải thủ tục.

**Test:** `test-batch4.mjs` — **36 assertion** mới. Toàn bộ **1355 PASS / 0 FAIL / 0 CRASH**, chạy trên đúng bản zip đã giao.

### New — dựng tiếp nhóm 1: `sd-org-chart`, `bpm-kpi-card`, `bpm-filter-scorecard` (còn 16/63)

**`sd-org-chart`** (catalog `#c-org-chart`) — sơ đồ tổ chức, vẽ **hoàn toàn bằng CSS**. Ba biến thể thẻ tự chọn theo dữ liệu (đầy đủ / `--no-image` / `--compact`), `color` tô nền node, thu gọn nhánh con, `expanded: false` thu sẵn.

> **Đối lập với `sd-tree` ở đúng chỗ dễ dựng sai nhất.** `sd-tree` là danh sách **phẳng** thụt lề bằng biến; `sd-org-chart` **lồng `<ul>` trong `<ul>` thật** — vì đường nối vẽ bằng `:before`/`:after` của từng `<li>` (nửa trái/nửa phải đường ngang nối anh em, cộng đường dọc từ cha xuống), những thứ chỉ chạy khi có quan hệ cha–con thật trong DOM. Chép cấu trúc của `sd-tree` sang là mất sạch đường nối mà CSS vẫn "hợp lệ", không lỗi nào báo. Đã ghi bài học.

**`bpm-kpi-card`** + **`bpm-filter-scorecard`** (catalog `#c-kpi-card`, `#c-filter-scorecard`) — hai thẻ của màn Trung tâm công việc, thuộc **lib-bpm** chứ không phải `@sd-angular/core`, nên giữ tiền tố `bpm-`. Ba chi tiết lấy thẳng từ catalog: `value = 0` **vẫn render bình thường** (nên code không được dùng `value || ''`); filter-scorecard là **`<button>` thật** có `aria-pressed`, không phải `div` bắt click; và quy tắc "tối đa MỘT thẻ active" **do trang cha giữ** — component chỉ bắn `sd-filter-toggle`, không tự bỏ chọn thẻ khác.

### Changed — 16 mục còn lại nay xếp theo "dựng được tới đâu", không chỉ theo nhóm chức năng

Đọc kỹ ghi chú cuối mục của chín mục nặng nhất thì thấy **chính catalog cũng chỉ dựng chúng ở dạng bản sao tĩnh**: *"vùng soạn thảo gõ được, nút toolbar không hoạt động"*, *"dropdown, chèn bảng/ảnh, xoay giấy không hoạt động"*, *"menu toán tử và panel của select không mở"*. Tức là mức mirror khả thi cho kit **chính là mức catalog đang có** — chứ không phải "không dựng được".

Bảng trong `CORE-CATALOG-GAP.md` nay chia 16 mục thành bốn mức:

| Mức | Số mục | Mục |
|---|---|---|
| **A. Dựng được đầy đủ** | 4 | `c-operator`, `c-modal-resizable`, `c-autoid-inspector`, `c-import-excel` |
| **B. Dựng được phần vỏ, đúng mức catalog** | 8 | 6 mục soạn thảo + `c-form-generic`, `c-query-builder` |
| **C. Cần thư viện ngoài, không mirror nổi** | 2 | `c-chart` (wrapper quanh **Chart.js**), `c-tab-router` (thay `router-outlet` của **Angular Router**) |
| **D. Không có giao diện** | 2 | `c-base` (lớp kiểm license), `c-form-template-defs` (4 `ng-template` directive) |

**Test:** `test-batch3.mjs` — **41 assertion** mới. Toàn bộ **1319 PASS / 0 FAIL / 0 CRASH**, chạy trên đúng bản zip đã giao.

### New — dựng tiếp nhóm 1: `sd-history`, `sd-input-color` và 4 directive (còn 19/63)

Builder yêu cầu bổ sung tiếp phần chưa dựng. Lượt này chọn theo giá trị cho back-office × độ rõ của bằng chứng: hai component hay dùng trên màn Read/Edit, và trọn bộ directive — thứ rẻ nhất mà markup chép từ catalog cần có để chạy được ngay.

**`sd-history`** (catalog `#c-history`) — dòng thời gian dọc. CSS chép nguyên văn: đường dọc `#94b0ff` 2px ở `left:8px`, chấm tròn 12px ở `left:-16px; top:12px`, thẻ bo 6px bóng `0 2px 4px #0000001a`, mô tả `-webkit-line-clamp:2`. Trạng thái render bằng `sd-badge` kiểu icon. Chi tiết dễ bỏ sót: **mục thiếu trường vẫn render thẻ bọc RỖNG** (`.status`, `.date`, `.meta` trống) để bố cục không nhảy — đã kiểm trên ví dụ "Hệ thống" của catalog.

**`sd-input-color`** (catalog `#c-input-color`) — ô nhập mã HEX. Catalog ghi nó "**bọc `sd-input`**", và markup xác nhận đúng nghĩa đen: bên trong là một `<sd-input>` đầy đủ, phần riêng chỉ là cụm suffix (ô màu 22px + `<input type="color">` ẩn). Kit dựng y vậy nên không chép lại dòng CSS nào của khung ô. Ô màu rỗng **hoặc mã sai** đều hiện ô caro; lỗi cố định trong component.

**Bốn directive** (`a[sdHref]` · `[sdHoverCopy]` · `[sdScroll]` · `*sdDesktop`/`*sdMobile`) — dựng bằng attribute + xử lý uỷ quyền trên `document`, **giữ nguyên tên attribute của catalog** để markup chép từ catalog chạy được ngay. Hai chỗ theo Rule của AGENTS.md: nút sao chép đổi inline SVG → `material-icons-outlined` (Rule 4) và inline style → class (Rule 11), giá trị tính ra giống hệt.

Sau lượt này: **40 dựng / 4 tương đương / 19 chưa dựng**.

### Fixed — hai lỗ hổng NHÓM 2 của `sd-input`, lộ ra khi dựng `sd-input-color`

Catalog ghi `sd-input-color` "bọc `sd-input`", nên phải đọc kỹ markup `sd-input` trong mục `#c-input-color`. Ở đó bắt được hai chỗ đã qua nhiều lượt rà soát mà không ai thấy.

**1. Nút xoá.** Kit phát `<span class="material-icons-outlined sd-input-clear">` nằm **tuyệt đối** ở mép phải và **luôn hiện** khi có giá trị. Catalog (`#c-input` 11 lần) phát `<button class="sd-clear-btn sd-hover" title="Xóa">`: nút **tròn 20px** trong hàng suffix, `visibility:hidden` và chỉ hiện khi khung `:hover` hoặc `:focus-within`, hover thì nền `rgba(0,0,0,.06)` + chữ `--sd-error`. Đã đổi cả markup lẫn CSS, khai ở tầng dùng chung vì `sd-autocomplete` dùng đúng lớp này.

**2. Chế độ `viewed` của TOÀN BỘ form control phải đi qua `<sd-view>`.** Catalog gọi `sd-view` là *"đường render chung cho mọi form control ở chế độ xem"*, và markup xác nhận ở `#c-input-color`, `#c-autocomplete`, `#c-date-range`: `<sd-view>` + đúng hai `<div class="T14R text-black400">` / `<div class="T14M">`.

> Điểm đáng nhớ: kit **cố ý** bỏ thẻ `<sd-view>` từ lâu, CHANGELOG cũ ghi rõ lý do — *"bỏ thẻ `<sd-view>` chết"*. Lý do đó **đúng vào lúc đó** (sd-view chưa phải component, chỉ là thẻ trống không làm gì), nhưng dựng `sd-view` ngày 2026-10-11 làm nó hết hiệu lực mà không có cơ chế nào tự nhắc. Đã ghi bài học vào `_memory/lessons.md`.

Đổi **11 chỗ** trong `sd-components.js` sang hàm dùng chung `sdViewHtml()`. Ba thứ đi kèm: bỏ hẳn `.sd-view-mode` / `.sd-view-label` / `.sd-view-value` (catalog không có ba lớp này ở đâu cả), bỏ `gap:2px` và `color:--sd-black500` trên giá trị, và giá trị rỗng đổi từ `—` (em dash kit tự chọn) sang `--` (EMPTY_STR của `@sdcorejs/utils`). Bảy file test đổi selector theo.

Chi tiết đối chiếu: `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md` mục **54–58**.

**Test:** `test-batch2.mjs` — **51 assertion** mới. Toàn bộ **1278 PASS / 0 FAIL / 0 CRASH**, chạy trên đúng bản zip đã giao.

### Fixed — con số "32 mục chưa dựng" đếm bằng tay và cộng không khớp; nay đếm bằng script

Builder hỏi lại trạng thái hai nhóm vấn đề, nên đi kiểm con số thay vì đọc lại dòng cũ. Bảng trong `CORE-CATALOG-GAP.md` ghi nhãn **"32 mục chưa dựng"** nhưng chính bảng đó liệt kê **34 dòng**, và nhóm Directive đánh số "(4)" trong khi liệt kê 5 mục. Con số đã sai từ lượt rà soát 2026-10-11 đầu tiên.

Đếm lại bằng script: lấy đủ **63** `<section class="cmp">` của catalog, lấy tên thẻ ở khối API từng mục, so với **toàn bộ** `customElements.define()` trong `sd-components.js`.

| | Số mục |
|---|---|
| Khớp thẻ `sd-*` — kit đã dựng | **34** |
| Catalog xếp là Directive/Service, kit có tương đương | **4** |
| **Chưa dựng** | **25** |

Cái bẫy làm lệch số: một mục catalog có thể khai **nhiều thẻ** (`c-chart` khai bốn loại biểu đồ, `c-document-builder` khai hai) — đếm theo thẻ thì ra số khác đếm theo mục. Bảng mới ghi rõ đang đếm theo **mục catalog** và liệt kê id của từng mục để lượt sau kiểm lại được.

Kèm theo: thêm mục **"Trạng thái hai nhóm vấn đề"** ở đầu `_memory/known-gaps.md` — phân loại 54 dòng trong bảng thành 15 "không đủ bằng chứng", 37 "lệch có chủ ý", **2 "còn mở, chờ Builder"** (locale lịch enUS; màu checkbox indigo của `sd-tree`). Để lượt sau không phải đọc hết 54 dòng mới biết chỗ nào thật sự còn treo.

### New — dựng nốt `sd-tree` và `sd-quick-action`: HẾT nhóm "đáng làm trước cho back-office"

Hai mục cuối trong danh sách ưu tiên. Sau lượt này kit dựng **34/63** mục catalog, và 25 mục còn lại không có mục nào là component form hay điều hướng thường dùng — toàn soạn thảo & tài liệu (6), chart & org-chart (5), dựng form động (2), nhập/xuất + hạ tầng + directive + lib-bpm (12).

**`sd-quick-action`** (catalog `#c-quick-action`) — thanh công cụ nổi giữa đáy màn hình, hiện khi `opened` = true; hai slot `[sdMessage]` + `[sdAction]`. API đúng ba mục nên dựng gọn. Hai điểm phải để ý:

- CSS lấy từ bản trong **bundle `#c-tree`** (`position:fixed; bottom:90px`), KHÔNG lấy bản của trang demo `#c-quick-action` — trang demo đổi thành `absolute` để nhốt thanh trong khung ảnh và tự ghi chú điều đó.
- Component **không tự thêm padding** cho phần thông điệp: chỉ `gap:16px`, và `padding-right:16px` khi `[sdAction]` rỗng. Catalog ghi rõ, và ví dụ của chính catalog tự thêm `px-16` / `p-8`. Kit giữ đúng vậy.

**`sd-tree`** (catalog `#c-tree`) — cây phân cấp. Điểm dễ dựng sai nhất, đã kiểm từng dòng DOM để chắc: cây là **DANH SÁCH PHẲNG**, không `<ul>` lồng `<ul>`, không thẻ bọc nhánh. Mỗi dòng là một `div.sd-tree__row` **anh em**, thụt lề bằng biến `--sd-tree-level`, dòng nằm dưới nhánh đóng thì mang attribute `hidden`.

Dựng đủ bốn biến thể của catalog: cây tĩnh · chọn nhiều bằng checkbox kèm thanh `sd-quick-action` · menu lệnh ⋮ trên từng dòng (có `hidden: item => …`) · lazy load (`items` là hàm trả Promise, `onExpandChildren` nạp nhánh, vòng xoay 16px trong nút khi đang tải). Thêm `filter()` giữ dòng khớp **và mọi tổ tiên**, `reload()`, `expand()`/`collapse()`, `selectedItems`, `clearSelection()`.

Chi tiết hình dáng theo catalog: nhánh mở icon `folder_open`, đóng `folder`; **lá không có icon** trừ khi item tự khai; lá vẫn render nút mũi tên dạng `--placeholder` để nhãn thẳng hàng; `aria-label` để nguyên tiếng Anh `Expand tree item` / `Collapse tree item`.

> **⚠ Checkbox trong `sd-tree` là indigo `#3f51b5`, không phải nâu `--sd-primary`.** Không phải kit nhầm. Catalog ghi nguyên văn: *"Checkbox hiện màu accent indigo (#3f51b5) của theme M2 trong portal: `sd-tree` chỉ đặt biến cũ `--mdc-checkbox-*`, Material 20 không đọc các biến này."* Gần như chắc chắn là lỗi còn sót của thư viện — nhưng sửa nó là **cố ý lệch catalog**, mà catalog đang là mốc chuẩn. Kit mirror kết quả thật và ghi `known-gaps.md` **chờ Builder quyết**.

> **`tree.defaultExpanded: N` KHÔNG dựng.** Cách hiểu hiển nhiên ("mở tới cấp N") không khớp DOM của chính ví dụ đó: `tc`(cấp 0) và `nv`(cấp 1) mở, nhưng `kt`(cấp 1, cùng cấp với nv) và `nh`(cấp 0, cùng cấp với tc) đóng. Còn ít nhất ba cách hiểu khác vừa khít đúng một ví dụ ấy. Kit chỉ dựng `expanded: true` trên từng item — thứ duy nhất xác định được, và nằm sẵn trong kiểu item mà catalog ghi rõ.

Kèm theo: 2 trang preview mới (`tree` · `quick-action`), bổ sung `shared-nav.js`, bảng tra `generate-components.md`, `design-system/components/sd-data.md` + `sd-overlay.md`.

Chi tiết đối chiếu: `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md` mục **52–53**.

**Test:** `test-tree.mjs` — **54 assertion** phủ cả hai component. Toàn bộ **1227 PASS / 0 FAIL / 0 CRASH**, chạy trên đúng bản zip đã giao.

### New — dựng 5 component catalog có mà kit chưa có: `sd-label`, `sd-view`, `sd-inline-text`, `sd-autocomplete`, `sd-date-range`

Builder chọn hướng "dựng component còn thiếu" sau khi chốt rằng 27 component kit đang có **đã khớp catalog**. Lượt này dựng 5 mục đầu trong nhóm hay gặp nhất ở back-office. Mỗi mục đối chiếu đủ ba lớp: markup DOM, CSS theo selector, và hành vi — rồi ghim bằng test trình duyệt thật (**115 assertion mới**: 47 + 32 + 36).

**`sd-label`** (catalog `#c-label`) — nhãn trường nhập liệu rời, dùng khi dựng form không qua `sd-input`/`sd-select`. `label` · `required` · `description` · `helperText`. Khối `<style>` của catalog cho mục này **không có một luật nào của component**, toàn bộ hình thức đến từ utility class, nên markup được chép đúng từng lớp. `label` rỗng thì **không render gì** — đúng câu catalog.

**`sd-view`** (catalog `#c-view`) — cặp nhãn/giá trị chỉ đọc. Catalog gọi đây là *"đường render chung cho mọi form control ở chế độ xem"* và STYLE-GUIDE **yêu cầu dùng nó** thay vì tự dựng cặp label/value trên màn DETAIL. CSS của nó đúng **hai luật** (`sd-view a` và `:hover`) — catalog tự ghi "sd-view không có styles riêng". `display` rỗng → `--`; `label` rỗng → bỏ hẳn dòng nhãn; `hyperlink` → `<a>` trần, link `http(s)` mở tab mới.

> Dựng `sd-view` **mở khoá luôn `hyperlink`**, thứ trước đây nằm trong known-gaps là "chỉ có tên, không có ví dụ". Ví dụ nằm ở `#c-view`, không nằm ở `#c-radio` — nên phần còn thiếu chỉ là `hyperlink` của `sd-radio`.

**`sd-inline-text`** (catalog `#c-inline-text`) — ô nhập không viền, co giãn theo nội dung. Trước lượt này kit có CSS của nó nhưng **bó trong `sd-query-bar`**; nay thành component dùng chung, hai chrome `standalone` / `seamless`, bốn trạng thái `pending/active/focus/error`, `size = max(minSize, dài value || dài placeholder)`. Hành vi **không phải suy đoán**: trang catalog kèm sẵn script điều khiển của chính nó, chép nguyên văn vào chú thích.

> Component **không đụng vào markup trang tự viết**. `sd-query-bar` tự phát `<input class="sd-inline-text__input">` trong chip seamless và tự lo sự kiện + `size` riêng (`max(7, min(28, len+1))`); vẽ đè sẽ xoá mất `data-qb-role` và hỏng cả thanh lọc.

**`sd-autocomplete`** (catalog `#c-autocomplete`) — ô nhập có gợi ý. Bốn điểm nhận dạng lấy thẳng từ markup catalog: (1) giá trị đã chọn nằm ở **placeholder màu đen** (`input.c-selected`), không nằm ở `value`; (2) nút xoá **thay chỗ** icon `search` — catalog ghi `data-replace` ngay trên nút; (3) option panel `min-height:36px` chứ không phải 48px của `mat-option`; (4) `viewed='inline'` ra `.sd-bare` + `.sd-inline-view`. `items` nhận mảng tĩnh **hoặc hàm** tìm kiếm phía server (trả mảng hoặc Promise), đúng `searchBanks = (text) => this.api.searchBanks(text)` của catalog.

**`sd-date-range`** (catalog `#c-date-range`) — ô "Từ – đến", giá trị `{ from, to }`. Dấu ngăn là **EN DASH U+2013** (không phải `-`), ẩn bằng `opacity:0` khi cả hai ô trống. Đuôi ô: rỗng chỉ `today`; có giá trị thì **`cancel` đứng trước `today`** (sd-date dùng `close` — hai component khác nhau ở chi tiết này). Nền dải giữa khoảng lấy nguyên văn `color-mix(in srgb, #ae7129 20%, transparent)` = `--sd-primary` 20%.

Kèm theo: 5 trang preview mới (`label` · `view` · `inline-text` · `autocomplete` · `date-range`), bổ sung vào `shared-nav.js`, vào bảng tra của `ai-instructions/generate-components.md`, và 5 mục tài liệu trong `design-system/components/sd-form.md`.

Chi tiết đối chiếu từng mục: `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md` mục **46–50**.

**Test:** ba file mới — `test-newcomp.mjs` (47), `test-autocomplete.mjs` (32), `test-date-range.mjs` (36). Toàn bộ **1173 PASS / 0 FAIL / 0 CRASH**, chạy trên đúng bản zip đã giao.

### Chưa làm — PHÁT HIỆN: lịch của catalog dùng locale enUS, lịch của kit dùng tiếng Việt

Bắt được khi dựng `sd-date-range`. Catalog ghi cuối mục `#c-date-range`: *"Lịch dùng locale enUS (component tự provide), nên tiêu đề tháng và thứ bằng tiếng Anh như app thật."* Kiểm lại markup **cả `#c-date`, `#c-chip-calendar` và `#c-date-range`**: hàng `<th>` đều là `Sunday S · Monday M · …` → tuần bắt đầu từ **Chủ nhật**, nhãn tiếng Anh.

Kit ngược lại ở **cả ba** component đã dựng: `Tháng 10, 2026` và `T2 T3 T4 T5 T6 T7 CN`, tuần bắt đầu từ **Thứ hai**.

**Chưa sửa, chờ Builder quyết.** Đổi sang enUS là đổi hành vi **nhìn thấy được** của ba component đang chạy, trong một hệ back-office mà người dùng là nhân viên vận hành người Việt — AGENTS.md dặn "hai nguồn mâu thuẫn mà không quyết được thì hỏi Builder, đừng đoán". `sd-date-range` dựng mới tạm theo bản tiếng Việt của kit để ba cái lịch trong cùng một app không khác nhau. Đã ghi `_memory/known-gaps.md`.

### Fixed — hai lỗi vòng đời Web Component, cùng một gốc: `attributeChangedCallback` chạy TRƯỚC `connectedCallback`

Gán component bằng `innerHTML` thì phần tử được nâng cấp **lúc chèn vào cây**, nên khi trình duyệt đặt từng attribute thì `isConnected` đã là `true`. Thứ tự thật: constructor → attributeChangedCallback cho từng attribute → connectedCallback. Hai hậu quả đã dẫm phải trong lượt này:

- `sd-view` chụp nội dung gốc ở `connectedCallback` → chụp đúng phần `_render()` vừa vẽ ra → vòng sau **nhân đôi cả cây**.
- `sd-inline-text` tự vẽ ra `.sd-inline-text__input` ở `attributeChangedCallback`, rồi `connectedCallback` tưởng là markup trang tự viết nên **bỏ qua `_bind()`** — component im lặng không chạy, không ném lỗi nào.

Cả hai sửa bằng cách chặn `attributeChangedCallback` cho tới khi vòng đời đã chốt. Ghi vào `_memory/lessons.md` cùng hai bài khác bắt được cùng lượt: vẽ lại `innerHTML` làm mất focus / mất lớp `open` của popup, và `str.replace` trong file 13k dòng phải `assert count == 1` (một lần thay nhầm đã làm `SdRadio` nhận logic của `sd-inline-text` mà `node --check` vẫn xanh).

### Fixed — hai dòng known-gaps ghi sai lý do

Soát lại toàn bộ 10 mục "không dựng" thuộc component kit **đã dựng**, kiểm từng lý do thay vì tin dòng chữ cũ:

- **`sdReadStateChange`** — chuỗi này xuất hiện **0 lần** trong Core UI Catalog. Nó là input của gói npm `@sdcorejs/angular`, mà npm đã thôi làm mốc từ 2026-10-10. **Không phải lỗ hổng so với catalog.**
- **`option.filter.externalFilters`** — lý do cũ ("kit đã có hàng lọc riêng, gộp hai cơ chế đẻ ra hai nguồn sự thật") **so sai đối tượng**: nó so với hàng lọc theo cột. Catalog dựng lọc ngoài thành `<external-filter>` bọc một `sd-section` tiêu đề **"Bộ lọc"** (icon `filter_alt`, cụm nút bên phải, lưới ô lọc) — **đúng y pattern `filter-bar` của kit**. Kit CÓ năng lực này, chỉ khác **chỗ khai**: catalog khai trong `option` của bảng, kit để trang đặt pattern (Rule 10 của AGENTS.md vốn đã bắt vậy).

Bảy mục còn lại đã kiểm và lý do đứng vững: `appearance` (grep `appearance=` ra **0** lần trong cả catalog), `floatLabel` (chỉ nằm trong bảng API của `c-date`/`c-date-range`), `hyperlink` trên `sd-radio` (ví dụ chỉ có cho `sd-view`), `[sdSelectFooterAction]`, `httpHeaders`, tìm chữ trong PDF, và điều khiển trang/zoom của PDF (không kiểm chứng được trong Chromium headless).

### Changed — soát nhóm "đã dựng nhưng bên trong chưa đủ": ba hình chip của `mode="inline"`, `sd-select.sd-bare`, `option.items` dạng hàm

Builder yêu cầu sửa đúng nhóm này. Rà lại từng mục, tách **"thật sự không dựng được"** khỏi **"tôi kết luận vội"** — và hai mục thuộc loại thứ hai:

| Mục | Lý do cũ ghi trong known-gaps | Đúng ra |
|---|---|---|
| `option.items` dạng hàm (sd-table) | "prototype tĩnh không gọi API" | **Sai lý do.** Kit không gọi API nào — nó gọi lại hàm mà TRANG đưa vào, y như Angular. Dựng được |
| Lớp `sd-bare` (sd-select) | "không rõ bare bỏ đi những gì" | **Bằng chứng có sẵn** trong `#c-query-bar`: markup + CSS cho thấy `sd-bare` + `sd-viewed` = bỏ nhãn và khung xem tĩnh |

#### 1. `sd-query-bar` `mode="inline"` — catalog có BA hình chip, kit chỉ có MỘT

Catalog chọn hình chip theo **kiểu field**:

| Kiểu field | Hình | Cấu trúc |
|---|---|---|
| `string` · `number` | `.c-seamless` — **chip CHÍNH LÀ ô nhập** | `__label` (icon + `__field` + `__sep`) · `__input` > `sd-inline-text` > `input.sd-inline-text__input` · `button.__x` |
| `values` · `lazy-values` | `.c-token` + **tóm tắt chỉ-đọc** | `.c-token-value-edit` > `.sd-inline-view` > `.c-token-multi-head` + "+N"; bấm mới mở bảng chọn |
| `boolean` | `.c-token.c-token-building` | `.c-bool-toggle` gồm `.c-bool-btn.c-bool-true` / `.c-bool-false` |

Kit dựng `.qb-inline` cho mọi loại, và với field nhiều lựa chọn thì **đổ nguyên danh sách checkbox lên thanh** — chip cao **96px** thay vì 30px. Đã dựng lại đủ ba hình.

Đo đối chiếu **18 selector** giữa trang catalog dựng lại và kit: **18/18 khớp tuyệt đối** trên mọi thuộc tính (cao, cỡ chữ, đậm, màu, nền, đệm, bo, gap, viền). `data-state` = `pending`/`active`; ô nhập trong chip cập nhật tại chỗ theo từng phím (con trỏ không nhảy) và `size` co theo độ dài giá trị.

Hai chỗ phải bù vì cấu trúc khác: catalog bọc `.sd-inline-view` trong `<sd-select class="sd-bare sd-viewed">` làm vỏ chiếu nội dung, nhưng `sd-select` của kit là component **sống** nên tự xoá lớp con — kit phát thẳng `.sd-inline-view`; và vì bỏ thẻ vỏ đó nên mất `line-height: 1` catalog đặt trên nó (ô cao 17px thay vì 15px), đã chuyển sang `.c-token-value-edit`.

#### 2. `sd-select.sd-bare` — dựng được, gỡ khỏi known-gaps

`sd-bare` + chế độ xem = bỏ nhãn và khung xem tĩnh, chỉ còn `.sd-inline-view` bấm được.

#### 3. `sd-table` `option.items` dạng hàm — chế độ `type: 'server'`

```js
tableEl.option = { type: 'server', paginate: { pageSize: 5 },
  items: (filter, paging) => fetch(...).then(r => r.json()) };  // → { items, total }
tableEl.reload();
```

Nhận cả kết quả **đồng bộ** lẫn **Promise**; `total` trong kết quả dùng cho dòng "1–5 / 37"; `reload()` bắt lấy lại dữ liệu. Gọi đúng **một lần** mỗi lần vẽ (không lặp vô hạn).

#### 4. `sd-preview-pdf` — vẫn không dựng, và lần này ghi rõ là KHÔNG KIỂM CHỨNG ĐƯỢC

Định nối nút chuyển trang / zoom / vừa trang bằng **PDF Open Parameters** (`#page=` · `#zoom=` · `#view=FitH`) trên iframe — cơ chế kit đã dùng sẵn cho `startPage`. Dựng PDF 12 trang, đổi fragment, chụp màn hình: **PDF viewer của Chromium headless không vẽ ra ảnh chụp**, vùng tài liệu đen trơn ở cả 5 lần chụp.

Tức là có thể viết code trông rất hợp lý mà không có cách nào biết nó chạy hay không. Nối rồi nói "chạy được" là đoán → dừng, và ghi vào `known-gaps.md` **cả lý do không kiểm chứng được**, để người đọc sau phân biệt "chưa làm vì chưa kiểm được ở đây" với "chưa làm vì không thể làm".

#### 5. Một lỗi có sẵn của `sd-query-bar` lộ ra khi viết test

`_bind()` khai `var self = this;` **bên trong** nhánh `if (!this._bound)` nhưng dùng `self` ở nhánh `if (!this._docBound)` phía sau. `var` theo phạm vi HÀM nên `self` tồn tại với giá trị `undefined`; khi nhánh đầu bị bỏ qua mà nhánh sau thì không, listener trên `document` ném `Cannot read properties of undefined (reading '_onDocClick')`. Đã đưa `var self` lên đầu hàm — lần thứ ba cùng kiểu lỗi này trong file.

**Test:** `test-catalog-sweep.mjs` lên **140 assertion** (+17). Toàn bộ **1058 PASS / 0 FAIL / 0 CRASH**.

### Changed — công cụ đo còn ba vùng mù; token stepper chiếm tên của catalog với nghĩa ngược, tab close-hover sai màu, `prefers-reduced-motion` thiếu ba rule, `sd-section` thiếu slot, `sd-table option` chưa bao giờ được đọc

Vòng trước mới mở bộ lọc **selector** của công cụ đo. Vòng này soi lại chính công cụ xem nó còn giấu gì — và nó giấu ba thứ, mỗi thứ vì một lý do nghe rất hợp lý lúc viết:

| Dòng code trong `cssdiff.py` | Lý do lúc viết | Thứ bị mất |
|---|---|---|
| `if prop.startswith('--'): continue` | "biến thì so giá trị cuối là đủ" | **Toàn bộ 108 token `--sd-*`** — nền của cả hệ |
| bỏ khối `@media` ở **cả hai** phía | "tránh rule mobile đè giá trị gốc" | Mọi rule đáp ứng và `prefers-reduced-motion` |
| chỉ quét rule thường | (không ai nghĩ tới) | Mọi `@keyframes` |

Thêm ba script soi riêng từng vùng: `cat/tokdiff2.py`, `cat/mediadiff.py`, `cat/keydiff.py`. `@keyframes` soát ra sạch. Hai vùng kia thì không.

#### 1. `--sd-stepper-completed-color` — kit chiếm tên của catalog với nghĩa NGƯỢC LẠI

Catalog có **một** token cho mỗi trạng thái vòng tròn, và nó là **màu nền**; màu ký hiệu bên trong viết cứng `color:#fff!important`. Kit đẻ thêm bốn token (`--sd-stepper-completed-bg`, `-active-contrast`, `-error-bg`, `-error-contrast`) và dùng `--sd-stepper-completed-color` làm **màu chữ**.

Nhìn thì y hệt nhau. Chỉ lòi ra khi ai đó đọc tài liệu catalog rồi đặt `--sd-stepper-completed-color: red` và nhận được **chữ đỏ** thay vì vòng tròn đỏ. Đã bỏ bốn token tự đẻ, trả tên về đúng nghĩa.

Cùng chỗ còn một lỗi nữa: `_applyAppearance()` **luôn** ghi bộ token này thành inline style trên host, kể cả khi trang không khai `color` — nên trang đè bằng inline style thì lần vẽ lại kế tiếp xoá mất. Catalog khai chúng trong CSS của component nên đè được. Nay kit chỉ ghi khi có `color`.

#### 2. `--sd-tab-close-hover-color` — lại đúng cái bẫy `--sd-color-*`

Catalog: `var(--sd-color-error, #d32f2f)`. Portal **không khai** `--sd-color-error` (cùng họ với `--sd-color-primary` của sd-splitter), nên giá trị thật là **#d32f2f**, không phải `--sd-error` (#f82c13) của theme. Dựng lại CSS catalog trong trình duyệt rồi rê chuột: `rgb(211,47,47)`.

Nhân thể kiểm cả bộ `--sd-tab-*`: chúng đều viết `var(--sd-color-*, …)` nên **mặc định của component là xanh #1565c0**. Nhưng mọi ví dụ trong catalog đều có inline style đè sang nâu `var(--sd-primary)`. Đo trên trang catalog dựng lại: `rgb(174,113,41)` — **kit đang đúng**, chỉ riêng `close-hover-color` không bị đè nên phải theo #d32f2f. Khác hẳn sd-splitter, nơi catalog KHÔNG đè nên giá trị xanh xám mới là thật.

#### 3. `prefers-reduced-motion` — catalog khai cho ba component, kit chỉ có một

Kit mới tắt vòng xoay của `sd-button`. Catalog còn khai cho `sd-inform` (nút đóng), `sd-side-drawer` (tấm trượt + nền mờ) và toast (hoạt ảnh vào/ra). Chỗ side-drawer đáng kể nhất vì vòng trước vừa thêm `transition: all .3s ease-in-out` cho nó.

Bẫy khi sửa: gom cả ba vào một khối `@media` ở **đầu file** thì không ăn — rule gốc nằm sau, cùng độ ưu tiên nên thắng. Phải đặt khối giảm-chuyển-động **ngay sau** phần của từng component, đúng cách catalog làm.

#### 4. `sd-section` — thiếu hẳn vùng `[sdHeaderLeft]`

Bảng API catalog khai `[sdHeaderLeft]` và `[sdHeaderRight]`. Kit chỉ nhận `slot="header-right"` và **không có vùng header-left nào** — trang viết theo catalog thì nội dung rơi thẳng vào thân. Nay nhận cả hai tên (cùng cách đã làm với `sd-side-drawer`), `[sdHeaderLeft]` nối vào cuối vùng trái sau icon và cụm title/subTitle.

#### 5. `sd-table` — `option` khai trong `observedAttributes` nhưng CHƯA BAO GIỜ được đọc

Catalog chỉ có **một** input: `<sd-table [option]="option">` với `SdTableOption` gồm `type · items · selector · commands · filter · paginate · reload · export · config`. Kit tách thành attribute phẳng và có để `'option'` trong danh sách theo dõi — nhưng không dòng nào đọc nó. Trang viết đúng theo catalog thì **không có tác dụng gì**.

Nay đọc `option` (property JS hoặc attribute JSON) và ánh xạ các khoá catalog ghi rõ trong ví dụ: `selector.visible` → cột chọn dòng · `paginate.pageSize/pages` → phân trang · `reload/export/config.visible` → ba nút. Attribute phẳng khai tay vẫn thắng. `items` dạng hàm, `filter.externalFilters` và `commands` không mirror — ghi rõ lý do từng cái ở `known-gaps.md`.

#### 6. Đếm ngoặc cân bằng không chứng minh CSS đúng cấu trúc

Chèn khối `@media` sau `@keyframes sd-toast-leave` bằng cách tìm dấu `}` thứ hai — nhưng keyframes có ngoặc **lồng** nên khối media rơi vào trong keyframes. Số `{` và `}` vẫn cân bằng tuyệt đối, mắt đọc diff không thấy; chỉ lộ ra khi đo trong trình duyệt (`animation` của toast không chịu tắt). Đã viết `cat/cssvalid.py` đi từng ký tự để bắt loại lỗi này.

**Soát chiều ngược lại** (thứ chưa vòng nào làm): liệt kê token kit khai mà catalog không có — 22 cái, đều là biến nội bộ kit cần vì không có tầng biến của Material (`--sd-cb-size`, `--sd-sw`, `--sd-uf-*`…), không cái nào chiếm tên của catalog. Chính chiều ngược này mới lòi ra bốn token stepper tự đẻ ở mục 1.

**Test:** `test-catalog-sweep.mjs` lên **123 assertion** (+13). Toàn bộ **1041 PASS / 0 FAIL / 0 CRASH**.

### Changed — lớp host của cả nhóm form, màu qua lớp `sd-c-*`, nhãn bước, ô chọn cắt chữ, tooltip nhiều dòng, ba khối rỗng của bảng, splitter theo tên catalog

Builder yêu cầu soát **cả pattern lẫn component** xem còn gì. Vòng trước mới mở bộ lọc của công cụ đo cho lối đặt tên `.sd-…`; vòng này soát tiếp những gì lộ ra, xếp theo **mức ảnh hưởng** chứ không theo thứ tự component.

#### 1. `sd-has-label` / `sd-viewed` trên thẻ host — thiếu ở CẢ NHÓM FORM

Catalog khai cho **từng** component form cùng một cặp rule — `sd-input:not(._ng).sd-has-label{padding-top:4px}` và `.sd-viewed{padding-top:0}` — và markup catalog dùng lớp `sd-has-label` **98 lần**. Kit không có lớp nào trong số đó.

4px ấy không phải trang trí: nhãn nổi nằm ở `top:-7.75px` nên nó **tràn lên trên** khung ô. Đo trên kit trước khi sửa: nhãn **thò ra ngoài hộp host 6.8px** — xếp hai ô sát nhau là nhãn của ô dưới đè lên ô trên. Nay JS gắn hai lớp đó lên host cho cả **8** component kit dựng (`input`, `select`, `textarea`, `date`, `datetime`, `input-number`, `chip`, `chip-calendar`).

#### 2. `sd-c-{color}` — catalog render input `color` thành LỚP TRÊN HOST

`<sd-checkbox class="sd-c-success">`, rồi lớp đó khai `--sd-c`. Kit chỉ đọc attribute `color`, nên **markup chép từ catalog ra không có màu**. Nay `sd-checkbox` / `sd-radio` / `sd-switch` nhận cả hai chiều.

Một chỗ suýt sai: bản đầu tôi cho nó **ghi ngược** vào attribute `color` cho tiện (để 20 rule CSS cũ chạy nguyên). `test-checkbox.mjs` đỏ ngay — nó dùng `sd-checkbox:not([color])` để kiểm màu mặc định, và việc tự điền attribute đã **đổi nghĩa DOM của trang**. Sửa lại: chỉ gắn lớp, CSS mở rộng selector thành `[color="x"], .sd-c-x`.

#### 3. `sd-step` — `icon` nằm sai chỗ

Catalog: `<sd-step label="…" icon="description">` cho icon **cạnh chữ nhãn** (`.sd-step__icon` 18px trong `.sd-step__label` inline-flex gap 4px), còn **vòng tròn vẫn là số bước**. Kit làm ngược — nhét `icon` vào vòng tròn, nuốt mất số. Đã dựng lại đúng kèm ba rule `.sd-step__label/__icon/__text`.

#### 4. `sd-select` — giá trị dài bị cắt cụt

Catalog gọi ô hiện giá trị là `.sd-trigger-text` với `text-overflow: ellipsis`. Kit dựng ô này bằng `<input readonly>` nhưng không khai `text-overflow`, đo ra `clip`: tên chi nhánh dài bị **cắt ngang chữ**, không có dấu `…`. Đã gắn lớp của catalog và chép rule.

#### 5. Tooltip nhiều dòng — `\n` bị nuốt

`sd-badge` của catalog dựng tooltip với `matTooltipClass="sd-multiline-tooltip"` (`white-space: pre-line`); chính script demo của catalog chỉ thêm lớp đó khi chuỗi có `\n`. Kit để `white-space: normal` nên tooltip hai dòng dồn thành một. Nay thêm lớp đúng điều kiện đó; node tooltip cũng mang thêm tên `.c-sd-tooltip-container` / `.c-sd-tooltip-text` của catalog.

#### 6. `sd-table` — ba khối rỗng, không phải một

Catalog có ba `<template data-empty="…">` với **ba ảnh và ba câu chữ khác nhau**:

| Khi nào | Ảnh | Chữ |
|---|---|---|
| Chưa có dữ liệu | `sd-image-data-empty` | "Chưa có dữ liệu" |
| Lọc không ra gì | `sd-image-filter-empty` | "Không có kết quả phù hợp" (đậm 500) + "Vui lòng tìm kiếm hoặc lọc theo tiêu chí khác" |
| Bắt buộc lọc trước | `sd-image-filter-required` | "Vui lòng chọn bộ lọc để bắt đầu" |

Kit dùng **chung một** minh hoạ và tự viết câu chữ khác, không có dòng gợi ý. Ba SVG trích **nguyên văn** từ `content:url(...)` của catalog, lưu thành file trong `core/assets/` theo Rule 12. Chữ cũng sửa theo catalog: 16px/24px thay cho 14px/20px.

Trạng thái thứ ba bật bằng `filterRequired` — **tên do kit đặt**, vì catalog chỉ có nút bật/tắt trong trang demo và không khai tên input nào. Ghi rõ ở `known-gaps.md` thay vì đoán tên của thư viện.

#### 7. `sd-splitter` — đổi sang bộ tên và cấu trúc của catalog

Thanh chia nay là **thẻ riêng** `<sd-splitter-handle class="sd-splitter__handle sd-splitter__handle--horizontal">` bọc `<span class="sd-splitter__handle-bar">`; host mang `sd-splitter--horizontal|--vertical|--disabled|--dragging`; panel mang `sd-splitter__panel` (+ `--collapsed`). Bản trước là `div.sd-splitter__gutter` với thanh vẽ bằng `::before` — lớp đó vẫn giữ trên cùng phần tử nên trang cũ không vỡ.

Bẫy trong lúc sửa: `_applyOrientation()` chạy **trước** `_rebuildGutters()` nên thanh vừa dựng không được gắn lớp hướng — đo ra thanh `0×0`, con trỏ `auto`. Lớp đúng, CSS đúng, **thứ tự sai**.

#### 8. `sd-query-bar` (pattern filter bar) — thiếu đúng một vạch ngăn

Soát riêng vì Builder hỏi cả pattern. Thanh chính của kit **khớp catalog**: `.c-query-bar__main` / `__actions`, `.c-chip` + `-label` / `-sep` / `-value` / `-remove`, `.c-logic-toggle`, `.c-clear-all`, `.c-saved-filters`, `.c-search-trigger`, `.c-divider`. Thiếu đúng `<span class="c-bar-divider">` (1px, cao tối thiểu 28px, `#e2e4e7`) ngăn giữa hai vùng — đã thêm. Nhóm `.c-token*` / `.c-seamless*` / `.c-bool-*` / `.c-op-*` còn thiếu thuộc **popover sửa chip** và **query-builder**, là cấu trúc Angular CDK đã ghi trong danh sách "chưa xong" từ trước.

**Không dựng:** `thumbnailPosition` = `top`/`left`/`dots`/`none` (catalog nhắc tên, không có lớp và không có ví dụ); `.c-sd-tooltip-panel.pos-*` (lớp định vị của CDK — kit định vị bằng JS trên node dùng chung để không bị `overflow:hidden` cắt).

**Test:** `test-catalog-sweep.mjs` lên **110 assertion** (+21 cho vòng này). Toàn bộ **1028 PASS / 0 FAIL / 0 CRASH**.

### Changed — công cụ đo bỏ sót nửa catalog; dựng lại preview-image, preview-pdf, toast; thêm bộ đếm maxlength

**Phát hiện gốc của vòng này là một lỗi của chính công cụ đo.** `cssdiff.py` có một dòng lọc: chỉ giữ selector nào chứa class `.c-…`. Lý do ban đầu hợp lý — bỏ tầng Angular Material (`.mat-*`, `.mdc-*`) mà kit không dựng lại. Nhưng Core đặt tên theo **hai lối**: `.c-button`, `.c-inform` và `.sd-preview-thumb__badge`, `.sd-toast__bar`, `.sd-side-drawer-content`, `.sd-maxlength-counter`. Dòng lọc đó **cắt mất toàn bộ lối thứ hai, im lặng**.

Hậu quả: bảng của vòng trước báo `c-preview-image 0 lệch` trong khi kit dùng **hẳn một bộ tên khác** cho cả component; `c-notify 0 lệch` trong khi toast kit có cấu trúc khác hẳn. Mục "rà soát TOÀN BỘ 63 mục catalog" ở trên thật ra chỉ soát được một nửa. Mở bộ lọc cho cả `.sd-…`: số mục có chênh **nhảy từ 24 lên 48**. Đây là lần thứ **chín** công cụ đo phải sửa, và lần nào nó cũng đưa ra một con số trông hợp lý thay vì báo lỗi.

#### 1. Bộ đếm ký tự `maxlength` — tính năng catalog CÓ mà kit KHÔNG có

Catalog `#c-input` và `#c-textarea` đều hiện bộ đếm ` 18/50 ` nấp ở mép dưới phải ô nhập, **mờ 0 cho tới khi focus hoặc rê chuột**, chuyển đỏ đậm kèm `title="Vượt quá số ký tự tối đa"` khi vượt. Kit **không có một dòng nào** về `maxlength-counter`.

Đã dựng đúng CSS catalog: `.sd-input-field-wrap` / `.sd-textarea-field-wrap` (`position:relative;flex:1;min-width:0`) bọc ô nhập, bên trong `.sd-maxlength-counter` (`right:4px; top:calc(100% - 16px); font-size:10px; line-height:1.1; color:#00000061; pointer-events:none; transition:opacity .12s ease; z-index:1`). Catalog treo điều kiện hiện lên `.sd-input-container.c-focused` / `:hover`; kit không dựng container riêng nên chính `.sd-input-field-wrap` đóng vai đó, JS bật/tắt `c-focused` khi focus/blur. Số đếm cập nhật **tại chỗ theo từng phím** — đo trong trình duyệt: gõ 3 ký tự vào ô 18/50 ra ` 21/50 `, `selectionStart` vẫn 21.

#### 2. `sd-side-drawer` — slot sai tên, thiếu hai thuộc tính đọc, thiếu bốn rule

Catalog ghi cảnh báo thẳng trong ví dụ: *"⚠ `sdFooter`, KHÔNG `slot="footer"`: SdSideDrawer chiếu footer bằng `<ng-content select="[sdFooter]">`"*. Kit chỉ nhận `slot="header-left"` / `slot="footer"` — **trang viết đúng theo catalog thì nội dung rơi thẳng vào thân**. Nay nhận cả hai, ưu tiên tên catalog (`sdHeaderLeft`, `sdHeaderRight`, `sdFooter`); `slot=` giữ cho trang cũ.

Thêm `isOpened` / `isLoading` (catalog khai trong bảng API) và `data-opened` / `data-loading` trên tấm trượt. Bốn rule còn thiếu: thân `position:relative` + nội dung `position:absolute; inset:0; overflow:auto` (vùng cuộn không còn bị header/footer đẩy cao); nút đóng nguyên văn (`line-height:0`, chặn bôi chọn, chuyển màu **80ms**, `:focus-visible` vòng primary); nền mờ `#0006` + `transition: all .3s ease-in-out`; tấm trượt `translate3d(100%,0,0)` → `translateZ(0)`. Vì `display:none` chặn transition trong cùng khung hình, `open()` bật `sd-side-drawer-mounted` trước, ép tính lại bố cục, rồi mới bật `sd-side-drawer-active`; `close()` đợi `.3s` rồi mới gỡ.

Bỏ `background: var(--surface-page)` (#EBECED) mà kit tự thêm cho vùng nội dung — catalog không khai nền, nội dung thừa hưởng #fff của tấm trượt.

#### 3. `sd-preview-image` — dựng lại toàn bộ theo catalog

Kit cũ: lưới ba hàng, thanh công cụ nằm trên cùng, tên class `-main`, `-toolbar-group`, `-thumb-num`. Catalog: `.sd-preview-shell` (bo 12px, bóng `0 30px 80px #0000008c`) > `.sd-preview-header` **cao 68px** (icon + tên file + **dung lượng**, bộ đếm `2 / 4` là viên thuốc canh **giữa tuyệt đối**) + `.sd-preview-body` > `.sd-preview-stage` + `.sd-preview-thumbs`.

Thanh công cụ **nổi ở đáy khung ảnh** (`bottom:24px`, nền mờ + `backdrop-filter`, bo 12px), hai mũi tên tròn **48px** hai bên, gợi ý phím `← →` góc trên trái, nền stage ca-rô 24px. Thumbnail **120×76** (dọc 128px, dải rộng 152px) có `__badge` số thứ tự. Hai khối trạng thái (`__tile--muted` "Không có thông tin ảnh", `__tile--danger` + nút **Thử lại**) chép nguyên cả chữ.

Item thêm trường **`size`** cho dòng phụ dưới tên file: nhận chuỗi sẵn hoặc số byte, đổi sang `2.4 MB` / `844.0 KB` đúng cách catalog hiển thị; `File` thì tự lấy `file.size`.

#### 4. `sd-preview-pdf` — dựng lại khung theo catalog, giữ iframe

Catalog: `.sd-preview-pdf-shell` > `__header` **cao 57px** (nút menu, gạch dọc, huy hiệu `PDF` **32px** nền đỏ nhạt, tên + số trang, rồi tìm/tải/toàn màn hình) + `__body` > thanh bên **240px ba tab** (Trang · Mục lục · Tìm) + `.sd-preview-pdf-stage` chứa trang và **thanh công cụ nổi** (đầu/trước/ô số trang **36×24**/sau/cuối · thu nhỏ/`68%`/phóng to · Vừa trang · Vừa rộng · xoay · Từng trang). Có cả `.sd-preview-pdf-searchbar` khi `sidebar="search"`.

Kit dựng đúng bộ khung đó, **nội dung trang vẫn là `<iframe>` của trình duyệt** (Rule 2 cấm kéo pdf.js về), nên nút nào chỉ làm được bằng pdf.js vẫn `disabled` kèm tooltip "cần pdf.js". `sidebar` nay nhận `search` bên cạnh `thumbnails`. Riêng `.sd-preview-pdf-page{width:340px;aspect-ratio:612/792}` **không chép** — đó là cỡ trang GIẢ mà trang demo của catalog tự vẽ. `data-scroll-mode` chuyển lên chính thẻ host.

#### 5. Toast (`SdNotifyService`) — dải màu là phần tử riêng, không phải viền trái

Catalog `#c-notify`: `<toast>` **rộng 350px**, bo 8px, `overflow:hidden`, bóng `0 4px 12px #00000026`; bên trong `.sd-toast__bar` **rộng 6px** tô màu loại, `.sd-toast__icon` (đệm `12px 0 0 12px`, icon 24px), `.sd-toast__content` gồm `__header` (`__title` 16px/600 + nút `__close` là **ký tự ×**) và `__body` 14px/1.4. Kit cũ: một khối `padding:12px 16px`, **viền trái 4px**, nút đóng là icon `close`, body 14px màu `#212121`.

Dựng lại theo catalog, kể cả lớp `.sd-toast--closing` chạy `sd-toast-leave .2s` rồi mới gỡ khỏi DOM — **bản trước gỡ ngay nên hoạt ảnh rời chưa bao giờ chạy**. Container về `top/right: 20px; z-index: 9999`.

#### 6. Ba chỗ nhỏ

`sd-modal` nút đóng: thêm `margin-left:8px`, `line-height:0`, chặn bôi chọn, `transition: background-color 80ms ease, color 80ms ease`, `:focus-visible` vòng primary. `sd-splitter`: thiếu `.sd-splitter--dragging sd-splitter-panel{transition:none!important}` — không có nó thì mỗi lần chuột nhích panel lại chạy đuổi `.2s`, kéo bị giật. `sd-upload-file`: `.sd-image-image-error` thiếu `content:url(...)` của catalog nên thẻ `<img>` không có src hiện biểu tượng ảnh hỏng mặc định của trình duyệt.

#### Không dựng — ghi vào `_memory/known-gaps.md`

`sidebar="search"` + `(searchChange)` của `sd-preview-pdf` (tìm chữ phải trích text layer, chỉ pdf.js làm được — kit hiện ô tìm nhưng **vô hiệu**); `[sdSelectFooterAction]` (toàn catalog nhắc tên **một lần** trong bảng API, không markup không CSS không ví dụ); lớp `sd-bare` (chỉ có trong CSS của trang demo `#c-query-bar` / `#c-autocomplete`); `.c-document-image` của `#c-form-generic` (trang demo vẽ hộp màu có chữ, khác hẳn component `#c-upload-file` vẽ ảnh SVG — kit theo component); `thumbnailPosition` các giá trị `top`/`left`/`dots`/`none` (catalog nhắc tên, không có ví dụ).

**Test:** `test-catalog-sweep.mjs` lên **89 assertion** (+33 cho vòng này: bộ đếm, side-drawer, preview-image, preview-pdf); `test-notify-icon.mjs` viết lại theo cấu trúc BEM của catalog; `test-misc-core.mjs` đổi selector theo bộ tên mới. Toàn bộ **1007 PASS / 0 FAIL / 0 CRASH**.

### Changed — rà soát TOÀN BỘ 63 mục catalog: 5 chỗ lệch thật, 7 báo nhầm, 32 mục chưa dựng

Builder yêu cầu soát lại cả bộ "xem còn gì không". Quét ba lớp thay vì một: so CSS theo selector · **giải giá trị trong trình duyệt** · đối chiếu danh sách input của từng component.

**Bước giải giá trị là bước mới, và nó đổi hẳn kết luận.** Công cụ cũ so **chữ**, nên trong 64 cặp bị báo lệch có tới **31 cặp chỉ khác cách viết**: `.6` ≡ `0.6`, `#0000008a` ≡ `rgba(0,0,0,.54)`, `var(--sd-black200)` ≡ `#e6e6e6`, `1px var(--x) dashed` ≡ `1px dashed var(--x)`. Nay mỗi giá trị được đặt lên một phần tử thật rồi đọc computed; chỉ cặp nào giải xong **vẫn khác** mới tính. Không có bước này thì nửa đợt rà soát sẽ trôi vào việc "sửa" những chỗ vốn đã đúng.

**Năm chỗ lệch thật — đã sửa:**

| Chỗ | Catalog | Kit (trước) |
|---|---|---|
| `sd-select` — ô tìm kiếm trong panel | **Tự hiện khi danh sách > 10 mục** | **Không có** |
| `sd-tooltip` | max-width 250px · nền `#616161` · đổ bóng 3 lớp · trễ 100ms | 320px · `#212121` · không bóng · trễ 200ms |
| `sd-splitter` thanh chia | Vùng bấm **8px**, thanh **4px** màu **`#b0bec5`**, hover **`#1976d2`** | Gutter 4px màu `#e6e6e6`, hover nâu primary |
| `sd-upload-file` khung tài liệu | nền **`#f9f9f9`** | `var(--sd-light)` = `#f8f9fa` |
| `sd-anchor` nhãn mục | khai đủ 4 tiền tố `user-select` | thiếu `-moz-` và `-ms-` |

**Chỗ đáng kể nhất là ô tìm kiếm của `sd-select` — đây là TÍNH NĂNG, không phải nước sơn.** Catalog ghi rõ *"tự hiện ô tìm kiếm khi danh sách > 10 phần tử hoặc items là hàm tải từ server"* và có hẳn một biến thể minh hoạ; kit chưa bao giờ có. Dựng lại đúng số đo đo trên trang catalog: khung 8px nền trắng **dính trên đầu panel**, hộp cao 38px viền 1px `--sd-black200` bo 4px, ô chữ cao 28px đệm 4px, icon kính lúp 24px màu `#dadada`. Mở panel là con trỏ nhảy thẳng vào ô. Lọc bằng cách **ẩn/hiện dòng** chứ không vẽ lại panel — vẽ lại là ô nhập mất focus giữa chừng gõ.

**Thanh chia `sd-splitter` là chỗ dễ "sửa cho sai".** Catalog khai `--sd-splitter-handle-color: var(--sd-color-primary-light, #b0bec5)`, nhìn qua tưởng phải theo nâu của theme. Nhưng **portal không khai `--sd-color-primary*`** — chính ghi chú của catalog nói vậy — nên màu thật rơi về **xanh xám**. Đã dựng lại CSS nguyên văn của catalog để đo cho chắc: `rgb(176,190,197)`.

**Một lỗi của kit tự lòi ra:** hàng "Tất cả" của `sd-select` (`showSelectAll`) tham chiếu `SD_SELECT_TEXT.selectAll` mà chuỗi đó **chưa bao giờ được khai** — nhãn render ra RỖNG. Đã bổ sung.

**Bảy chỗ còn lại là báo nhầm, đã truy ngược tận nơi:** bốn mục thuộc component kit **chưa dựng** (`sd-form-render`, `sd-modal-resizable`, `sd-tab-router-outlet`) mà trùng tên class với component khác của kit; `c-table` thì `table{border-collapse:collapse}` là **reset của chính trang catalog** (bảng kit đang render đo ra `separate`, ô `.c-td` có `border-bottom-width: 0` — khớp); `c-upload-file .c-area.c-view` thì kit dùng biến khai trên **thẻ host** nên đầu dò rời không giải được (component đang render đo ra `1px solid rgb(230,230,230)` — khớp).

**Bốn input catalog khai nhưng KHÔNG có ví dụ: KHÔNG dựng.** `appearance` (5 ô nhập), `floatLabel` (`sd-date`), `hyperlink` (`sd-radio`), `httpHeaders` (`sd-preview-pdf`). Catalog chỉ liệt kê tên, không có biến thể nào dùng tới — suy từ tên ra hành vi là đoán. Đã ghi vào `_memory/known-gaps.md` kèm lý do để Builder quyết.

**Phạm vi còn lại:** 63 mục catalog · kit dựng **27** · thêm **4** mục catalog xếp là directive/service mà kit có tương đương (`[sdTooltip]`, `SdConfirmService`, `SdLoadingService`, `SdNotifyService`) · **32 chưa dựng**. Đáng làm trước cho back-office: `sd-label`, `sd-view`, `sd-autocomplete`, `sd-date-range`, `sd-inline-text`, `sd-tree`, `sd-quick-action`. Danh sách đầy đủ theo nhóm ở `reviews/ds-mirror/CORE-CATALOG-GAP.md`.

**Công cụ đo sai thêm hai lần nữa (lần 7 và 8), cả hai đều im lặng.** Selector của catalog giữ nguyên danh sách phân tách bằng dấu phẩy nên khoá đầy đủ không khớp — báo "kit tô đỏ cả sáu màu inform" trong khi kit hoàn toàn đúng. Và bảng tra phía kit **gộp** mọi rule cùng khoá nên rule biến thể che mất rule gốc: `.c-clear-all` 28px bị `.c-density-comfortable` 32px che, `.c-item` có đường kẻ bị `:last-child` che. Đã sửa cả hai, và tách khối `@media` ở phía catalog cho khớp phía kit (rule `transition:none` trong `prefers-reduced-motion` từng bị tính là lệch).

**Kiểm chứng:** `test-catalog-sweep.mjs` lên **56 assertion** (thêm 22 cái neo năm chỗ vừa sửa). Toàn bộ: **966 PASS / 0 FAIL / 0 CRASH** trên đúng mã giao.

### Changed — `sd-button` theo catalog: 8 chỗ lệch, trong đó một chỗ là mâu thuẫn của chính catalog

Builder chỉ thẳng vào `#c-button`. Khung của kit **đã đúng** từ đợt 2026-10-10 (cao 32/40/48px, padding `2px 12/16px`, bo 4px, icon 16/20/24px, ba mặc định `light`/`secondary`/`sm`) — nhưng phần **nhìn** thì lệch tám chỗ, vì bản đó dựng theo SCSS của gói npm 22.2.12 chứ không theo catalog.

| | Catalog 19.0.10 | Bản kit theo npm 22.2.12 |
|---|---|---|
| Chữ trên nút | **400** | 500 |
| `color="secondary"` | **#000 đen tuyền** (trùng `black`) | `--sd-secondary` = `#212121` |
| Viền `outline` | **#d3d3d3** | `--sd-black300` = `#bfbfbf` |
| Nút vuông (`c-square`) | padding **0** | vẫn giữ `2px 12/16px` |
| Khoảng cách icon ↔ chữ | `.ml-8` / `.mr-8` gắn **trên nhãn** | `gap` trên wrapper (sm 6px, md/lg 8px) |
| `disabled` | nền `#e9e9e9`, chữ `#a6a6a6`, mờ `.5` — **mọi type** | `#e6e6e6` / `#757575`, không mờ; outline & link nền trong suốt |
| Hover / focus | phủ **lớp màu mờ** 4% / 12% | `filter: brightness()` |
| Con trỏ | `wait` khi loading, `not-allowed` khi disabled, trên **thẻ host** | trên `<button>` — vô hiệu, vì nút đã `pointer-events:none` |

**Hover là chỗ sai cả hướng, không chỉ sai sắc độ.** Material không đổi màu nền khi rê chuột — nó **phủ một lớp màu mờ 4%** lên trên, và màu lớp phủ đổi theo `.mat-primary`: `fill`/`light` + primary phủ **trắng** nên nút **SÁNG lên**; `outline`/`link` + primary phủ màu chủ đạo; mọi màu khác phủ `rgba(0,0,0,.87)` nên tối đi. Kit trước đây dùng `filter: brightness(.92)` cho mọi nút `fill`, tức nút chính luôn **tối đi** — ngược hẳn. Nay dựng lại bằng chính lớp `.mat-mdc-button-persistent-ripple` mà kit vẫn render sẵn trong DOM (trước đó bị `display:none`).

**⚠ Một chỗ catalog tự mâu thuẫn, kit chép lại nguyên tình trạng — Builder nên xem lại.** Catalog để `[disabled]{color:#a6a6a6!important;background-color:#e9e9e9!important}` đấu với `.c-fill.mat-secondary{background-color:#000!important}`. Cả hai đều `!important`, nhưng rule sau **năm class** còn rule trước **hai class + một attribute** → rule màu thắng, nên nút `color="secondary"` lúc disabled **vẫn giữ nền/chữ đen** trong khi mọi màu khác chuyển xám. Cùng với việc `secondary` nay là **#000 đen tuyền**, hai điều này đổi diện mạo nút khá rõ — đã ghi vào `_memory/known-gaps.md` kèm cách hoàn tác (đổi `#000` thành `var(--sd-secondary)` ở bốn rule).

Trước khi chép, đã dựng một trang chỉ dùng **CSS nguyên văn của catalog** với đúng bốn tổ hợp class để xác nhận, rồi đối chiếu kit ra **đúng bốn giá trị giống hệt**:

```
fill+secondary  disabled → bg #000     color #a6a6a6  opacity .5
fill+primary    disabled → bg #e9e9e9  color #a6a6a6  opacity .5
light+secondary disabled → bg #e9e9e9  color #000     opacity .5
link+secondary  disabled → bg #e9e9e9  color #000     opacity .5
```

**Đổi tên class của type thứ tư.** Catalog gọi là `link` và sinh `c-link`; kit trước đây sinh `c-text` theo tên của gói npm. Nay **sinh `c-link`**, giữ `text` làm bí danh **đầu vào** và giữ `.c-text` trong selector CSS cho các trang viết trước đó — 224 chỗ đang viết `type="link"` cùng Rule 17/18 của `AGENTS.md` không phải sửa gì.

**Một bài học về đọc CSS, và một lỗi tự bắt được.** Đợt trước tôi đọc thấy `.c-square{padding:0!important}` đứng **trước** `.c-sm{padding:2px 12px!important}`, kết luận "rule size thắng nên nút vuông giữ padding của size", và viết hẳn lời giải thích đó vào comment. Sai: catalog còn **rule thứ ba** `.c-sm.c-square{padding:0!important}` — bốn class, cao điểm hơn cả hai. Đo cột catalog ra `padding: 0px`. Suy luận thứ tự/điểm số trong đầu luôn có nguy cơ bỏ sót một rule; đo trước, giải thích sau. Lỗi tự bắt: vòng xoay `loading` của kit thiếu `box-sizing: border-box` nên viền 2px cộng thêm 4px bề ngang.

**Kiểm chứng:** `sd-button` nay **khớp từng giá trị computed** trên cả bảy khối ví dụ của catalog (4 type × 6 màu · ba cỡ + nút vuông · prefix/suffix icon · chỉ-icon · loading · disabled · block/width). `test-button.mjs` lên **62 assertion**; `test-catalog-sweep.mjs` thêm **5 assertion** neo lớp phủ hover — trước đó không test nào ghim nó. Toàn bộ: **939 PASS / 0 FAIL / 0 CRASH** trên đúng mã giao.

### Changed — quét hình năm component còn lại theo catalog: avatar · stepper · tab · ô nhập dùng chung · radio

Tiếp đợt đổi nguồn chuẩn, lần này soát bằng **mắt** chứ không chỉ bằng bảng so CSS: dựng trang hai cột (markup + CSS nguyên văn của catalog bên trái, component kit tự render bên phải), chụp lại rồi đo từng con số. Cách này bắt được đúng loại lệch mà bảng so CSS không thấy: những chỗ kit **đặt tên class khác** nên script coi là "không có gì để so".

**`sd-avatar` — cùng một cái tên ra màu khác hẳn.** Kit chỉ có **12 màu** và xếp thứ tự khác, nên "Nguyễn Văn An" ra xanh dương trong khi catalog ra xám `#7f8c8d`. Nay chép nguyên **bảng 19 màu** và hàm băm của catalog. Kéo theo ba lệch nữa cùng chỗ: cỡ mặc định **32px** (kit để 40), tên **một từ** chỉ lấy **một** chữ cái đầu (kit lấy hai ký tự), tên rỗng → `?` trên nền `#bdc3c7`. Thêm input `src` — ở catalog đây là input **duy nhất**, vừa là URL ảnh vừa là tên; `name` của kit giữ lại làm bí danh nên hàng chục trang đang dùng không phải sửa. Cỡ chữ = `size / 2.5` không làm tròn (32 → 12.8px). Các khai báo nền/căn/bo chuyển từ inline style của JS sang CSS `.sd-avatar` đúng như catalog.

**`sd-stepper` — bản cũ dựng theo gói npm, catalog khác thật.** Chiều cao một bước 72 → **40px** và bỏ bo góc; vòng tròn 32 → **24px**; icon trong vòng tròn 18 → **16px**; bước chưa tới `#f2f2f2`/`#757575` → **`#e0e0e0` / `rgba(0,0,0,.54)`**; đường nối min-width 16 → **32px**, màu `#e6e6e6` → `rgba(0,0,0,.12)`.

Đáng kể nhất là **ký hiệu trong vòng tròn**. Catalog theo đúng `_getDefaultIndicatorLogic` của `MatStepHeader`: bước đang làm hiện **số**, bước đã đi qua hiện **bút chì** (`create`, vì `editable` mặc định true) hoặc **dấu tích** (`done`) khi `editable="false"` — và cả hai đều tô **nền primary ĐẶC + ký hiệu trắng**, không phải nền nhạt như kit đang làm. Kit trước đây chỉ coi là "đã xong" khi trang khai `state="completed"`, nên bấm Tiếp tục xong thì bước cũ vẫn là số xám. Nay suy ra từ chỉ số bước (`i < selectedIndex` = đã đi qua) và vẽ lại mỗi lần đổi bước.

**Và một chỗ catalog tự mâu thuẫn, kit chép lại nguyên tình trạng đó:** catalog **có** rule `.mat-step-label-selected .mat-step-text-label{color: brand; font-weight:600}`, nhưng rule `.mat-step-label.mat-step-label-active .mat-step-text-label{color:#1a1a1a; font-weight:500}` đứng trước lại **nhiều class hơn** nên luôn thắng → trên trang thật nhãn bước đang làm **không** đổi màu. Kit giữ nguyên cả hai rule với đúng tương quan điểm đó để hành vi giống hệt, và ghi vào `_memory/known-gaps.md` để Builder quyết có muốn lệch đi không.

**`sd-tab-group` — thanh tab và badge.** Thanh tab cao 48 → **36px** và **bỏ hẳn đường kẻ dưới** (`--mat-tab-divider-height: 0`). Nhãn chưa chọn `#212121` → `rgba(0,0,0,.54)`, đang chọn màu brand nhưng **không đậm thêm**, và **hover không đổi màu** (trước đây kit chuyển sang primary). Icon 16 → **18px**, khoảng cách icon ↔ chữ 8 → **4px**. Badge cao 16 → **18px**, `min-width` 16 → 18, padding `0 5px` → `0 6px`, bo 100px → **10px**, cách chữ **2px**.

Markup cũng đổi cho khớp tên của catalog: `button > span.sd-tab__label` (bọc, flex gap 4px) `> .sd-tab__icon + span.sd-tab__text + .sd-tab__badge`. Trước đây kit nhét thẳng vào `button` và dùng `.sd-tab__label` cho **chính chữ** — ngược nghĩa với catalog, và chính vì tên khác nên bảng so CSS không hề báo gì. Hai biến thể `pills` và `segmented` cũng chỉnh theo: viên thuốc đang chọn tô **đặc** màu chủ đạo chữ trắng (trước là nền nhạt chữ nâu), segmented nền `#f0f3f7` bo 8px không viền, ô đang chọn nền trắng + bóng nhẹ.

**Ô nhập dùng chung (`.sd-form-field`) — thay đổi có bán kính rộng nhất đợt này.** `sd-input`, `sd-select`, `sd-date`, `sd-datetime`, `sd-input-number`, `sd-textarea`, `sd-chip`, `sd-chip-calendar` dùng chung khung này. Chiều cao cỡ md **36 → 43.5px**, cỡ sm **28 → 32px**; lề trong 12 → **16px**; ô chữ cao 16 → **21px**, màu `#212121` → `rgba(0,0,0,.87)`; nhãn lúc nổi từ `-10px`/12px sang **`-6.75px`/10.5px** (= 14px × .75 của Material) và đổi sang `rgba(0,0,0,.54)`.

**⚠ Ba trạng thái viền khác hẳn — Builder nên xem lại.** Catalog ghim màu viền ô nhập ở **mọi trạng thái** bằng `!important`:

```
.mat-mdc-form-field .mat-mdc-notch-piece.mdc-notched-outline__leading{
  border-color: var(--sd-black200) !important }
```

nên **hover không đổi màu viền**, **focus chỉ dày lên 2px** chứ không chuyển nâu, và **ô lỗi vẫn giữ viền xám** — chỉ khi `hideInlineError` (không có dòng lỗi ở dưới để báo) viền mới đỏ. Kit đã mirror đúng như vậy theo yêu cầu "mọi thứ giống catalog", nhưng bản cũ của kit (hover xám đậm, focus nâu + quầng, lỗi viền đỏ) **dễ thấy hơn nhiều khi điền form dài** — đã ghi vào `_memory/known-gaps.md` kèm cách hoàn tác.

Hai cỡ riêng của kit: `sd-xs` (hàng lọc trong bảng, 24px) **giữ lề 12px** vì lề 16px của catalog sẽ ăn gần hết bề ngang ô lọc; `sd-lg` nâng 44 → **52px** cho khỏi trùng `md` mới.

**`sd-radio`.** Vùng bấm 24 → **28×28**; vòng ngoài 16 → **20×20** viền 1.5 → **2px**; chấm trong 8 → **10×10**; chưa chọn `rgba(0,0,0,.54)`; nhãn cách ô 8 → **4px**; xếp dọc cách nhau 8 → **0**. Hover chưa chọn **chỉ đậm viền** lên `rgba(0,0,0,.87)` chứ không tô nền primary-light, hover đã chọn **giữ nguyên màu** chứ không chuyển primary-dark. Disabled: viền/chấm `rgba(0,0,0,.87)` mờ `.38` thay cho mờ cả cụm `.4`. Mục `sd-radio` trong `_memory/known-gaps.md` ("còn số đo Figma cũ") nay đóng được.

**Hai cái bẫy trong chính công cụ đo, lần thứ năm và thứ sáu.**

1. Script tách mục catalog cắt tới `</section>` **đầu tiên**, nhưng markup của `sd-radio` có `<section class="c-section">` **lồng bên trong** → khối cắt ra dừng giữa chừng, mất mốc mà bước sau cần, mục `c-radio` ra **rỗng** và trang so sánh hiện hai cột trắng. Không có lỗi nào được báo; nhìn ảnh thì tưởng catalog không có ví dụ radio. Đã sửa sang **đếm độ sâu** thẻ.
2. Viết test neo nhãn nổi, tôi cộng thêm `+ 1` để "bù viền 1px" — nhưng `getBoundingClientRect()` đã đo từ mép ngoài, viền nằm sẵn trong đó. Hai assertion đỏ trong khi code đúng; suýt đi sửa CSS cho vừa test.

**Một lỗ hổng tự lộ ra:** đổi chiều cao khung nhập dùng chung 36 → 43.5px — ảnh hưởng 8 component form và mọi trang có form — mà **902 assertion không ai đỏ**. Nghĩa là trước đợt này không có test nào ghim số đo khung nhập. Đã bổ sung **`test-catalog-sweep.mjs`, 29 assertion** neo đúng năm nhóm số đo vừa đổi (bảng màu avatar + initials + cỡ, hình học ô nhập + nhãn nổi, thanh tab + badge, hình học radio).

**Kiểm chứng:** **931 PASS / 0 FAIL / 0 CRASH** trên đúng mã giao.

### Changed — `sd-table` và `sd-upload-file` theo catalog: trạng thái rỗng, khung cuộn, bộ icon file

Tiếp đợt đổi nguồn chuẩn. Sau đợt này **cả hai component không còn giá trị nào lệch** so với catalog.

**`sd-table` — bảng rỗng trước đây render ra KHÔNG CÓ GÌ.** Người dùng chỉ thấy phần đầu bảng rồi trống trơn. Nay dựng `.c-no-data-row` theo catalog: minh hoạ 96px, câu chữ canh giữa, `position: sticky; left: 0` để khối vẫn nằm giữa khung nhìn khi bảng cuộn ngang. Câu chữ đổi theo ngữ cảnh — đang lọc mà không ra gì thì nói vậy, chưa có dữ liệu thì nói khác. Catalog dùng ba ảnh rỗng riêng (`sd-image-data-empty` / `-filter-empty` / `-filter-required`), kit chỉ có một minh hoạ nên phân biệt bằng câu chữ.

**Khung bảng.** Host thành **cột flex tự cuộn** (`display:flex; flex-direction:column; overflow:auto`) thay cho `display:block`; `.c-container` và `.c-table` cũng là cột flex để khối rỗng giãn hết chỗ trống. `border-collapse` thành `separate` — catalog cần vậy để viền của header dính không bị nuốt. Thêm `.c-header-title` 40px · `.c-loading` phủ `inset: 0 0 56px` (chừa 56px cho paginator) · `.sd-selection-cell` rộng cố định 42px · `.c-selection` thu nhỏ còn 85% · `.c-detail-row` cao 0. Paginator `justify-content: space-between`. Nút lệnh trên dòng từ 32px xuống **24px**, icon 16px màu `--sd-black400`. Dòng đang chọn nhận cả `.selected` (tên catalog) lẫn `.c-selected` (tên kit).

**⚠ Catalog bỏ hẳn đường kẻ ngang giữa các dòng dữ liệu** (`tr.c-row td { border-bottom-width: 0 }`) — phân tách dòng bằng nền hover và nền dòng đang chọn. Kit đã mirror theo vì yêu cầu là "mọi thứ giống catalog", **nhưng đây là chỗ Builder nên xem lại**: bảng back-office dày đặc mất đường kẻ ngang thì dò theo hàng khó hơn, mà Data Density là một trong các nguyên tắc thiết kế của OMEU. Muốn trả lại chỉ cần bỏ một dòng rule — đã ghi cách hoàn tác vào `_memory/known-gaps.md`.

Nhân tiện: catalog viết `.c-td:first` — đó là selector **không hợp lệ** (phải là `:first-child`), một lỗi trong chính CSS của catalog. Kit mirror theo **ý đồ**, dùng `:first-child`.

**`sd-upload-file` — đổi bộ icon theo đuôi file sang bộ của catalog.** Catalog chỉ định nghĩa bốn icon (mặc định · pdf · xls/xlsx · doc/docx), nét phẳng nền be với nhãn chữ trên dải màu. Bộ cũ của kit lấy từ gói npm có thêm png/jpg/ppt/csv/zip nhưng vẽ theo phong cách khác hẳn (nền trắng, dải gradient). **Giữ lẫn hai bộ thì mỗi hàng tài liệu một kiểu** — tệ hơn cả hai — nên bỏ các đuôi catalog không định nghĩa để chúng rơi về icon mặc định, đúng như catalog làm. Cùng với đợt trước (`.c-document-container` 4px, nút xoá 16px bo tròn), `sd-upload-file` hết lệch.

**Lần thứ tư phải sửa công cụ đo, và lần này là hai lỗi ngược nhau.** Script so CSS dùng một khoá duy nhất cho selector. Khoá "bỏ tiền tố scope" không khớp được catalog viết lồng sâu (`sd-table .c-container .c-table .c-no-data-row`) với kit viết phẳng (`sd-table .c-no-data-row`) — báo nhầm "kit không có". Đổi sang khoá "đoạn cuối" thì sinh lỗi ngược: gộp `.c-badge .c-material-icon` với `.c-badge-icon .c-material-icon` — hai thứ khác nhau, cùng đoạn cuối — và báo lệch giả 14 chỗ ở badge. Nay dùng **cả hai khoá**, khớp theo bất kỳ khoá nào cũng tính là có. Cũng nhờ vậy mới lòi ra một thiếu sót thật: `.c-badge .c-material-icon.c-{sm,md,lg}` chưa khai `line-height`.

**Kiểm chứng:** **901 PASS / 0 FAIL / 0 CRASH** trên đúng mã giao.

### Changed — `sd-query-bar` dựng lại bố cục theo catalog (phần lệch nhiều nhất đã đóng)

Tiếp đợt đổi nguồn chuẩn sang Core UI Catalog. Chi tiết ở `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md`.

**Thanh chia làm HAI VÙNG, không còn là một hàng phẳng.** Catalog dựng `.c-query-bar__main` (ô tìm kiếm · vạch ngăn · các chip · nút "+", có `flex-wrap`) và `.c-query-bar__actions` (AND/OR · xoá hết · bộ lọc đã lưu · tìm, `nowrap`, dồn phải). Chính vì `__main` được phép xuống dòng mà chip nằm **hàng riêng** bên dưới ô tìm kiếm khi có nhiều chip — đây là điểm làm hai bản nhìn khác hẳn nhau, không phải chuyện màu sắc. Khung ngoài `nowrap`, bo 8px, viền `#e2e4e7`, đệm 8px (comfortable 10px).

**Chip đổi cấu trúc cho đúng catalog.** Trước: hai `<button>` anh em trong một `<span>` bọc. Nay: **`div[role="button"]` chứa `span[role="button"].c-chip-remove`** — đó là cách catalog tránh lồng `<button>` trong `<button>`, và nhờ vậy `.c-chip` mang được đúng viền/nền của catalog thay vì phải chia cho hai lớp. Thêm chevron `arrow_drop_down` ở cuối chip. Chip **chưa có giá trị** nay là `c-chip-inactive` (nền trắng, không in dấu `:`) — bản trước in `—` nên chip nào cũng trông như đã lọc; chip có giá trị là `c-chip-active`, nền `--sd-primary-light` và giá trị tô `--sd-primary`.

**Ba nút bên phải thành nút ICON 28px có viền** (comfortable 32px) thay cho `sd-button` chữ: `delete_sweep` xoá hết · `bookmark_border` bộ lọc đã lưu · `search` tìm. Nút "+" thành nút tròn **viền nét đứt**. AND/OR in chữ tiếng Anh viết hoa bằng font mono, không phải "VÀ"/"HOẶC".

**Icon chip lấy từ `field.icon`.** Catalog khai icon trên **từng field** (`text_fields`, `list`, `account_balance`, `event`, `tag`) chứ không suy từ `type`. Kit nay ưu tiên `field.icon`, thiếu mới rơi về bảng theo type — nên bảng cũ vẫn dùng được mà khai icon riêng cũng ăn.

**Đổi tên class ở cấp thanh** sang tên catalog: `c-query-bar`, `c-query-bar__main`, `c-query-bar__actions`, `c-search`, `c-divider`, `c-chip` (+ `-icon`/`-label`/`-operator`/`-sep`/`-value`/`-chevron`/`-remove`), `c-add-filter`, `c-logic-toggle`/`c-logic-segment`, `c-clear-all`, `c-saved-filters`, `c-search-trigger`. Các `qb-*` còn lại chỉ nằm trong popover và menu — catalog style chúng qua `.mat-mdc-menu-panel` của Angular CDK, kit không có tầng đó nên giữ tên riêng và ghi vào phần "chưa xong".

**Bộ test mới `test-query-bar.mjs` — 20 assertion đo hành vi**, không đo khai báo: khung hai vùng và chiều `flex-wrap` của từng vùng, số đo hai density, chip đúng thẻ `div[role=button]` với nút xoá `span` nằm trong, chevron, phân biệt active/inactive theo việc có giá trị hay không, viền nét đứt của nút "+", đúng ba icon hành động, và không còn class `qb-*` nào sót trên thanh.

**Kiểm chứng:** **901 PASS / 0 FAIL / 0 CRASH** trên đúng mã giao.

### Changed — chuyển tiếp sang catalog: switch dựng lại từ đầu, chip/section/upload-file/table theo số đo catalog

Tiếp đợt đổi nguồn chuẩn. Tiến độ đầy đủ ở `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md`.

**`sd-switch` — dựng lại hoàn toàn, đây là cái lệch rõ nhất.** Catalog render switch bằng `mat-slide-toggle` của Angular Material, nên kit nay chép đúng cấu trúc MDC: `button.mdc-switch` chứa `.mdc-switch__track` và `.mdc-switch__handle-track > .mdc-switch__handle > __shadow + __ripple + __icons`. Track đổi trạng thái bằng **hai lớp `::before`/`::after` trượt ngang** (xám ↔ tông nhạt) chứ không đổi `background`; tay nắm 20px tròn, **xám đậm khi tắt, màu chủ đề khi bật**, và **bên trong có icon** ✓ khi bật / — khi tắt. Số đo catalog: khung 36 · track 14 bo 7 · tay nắm 20 bo 10 · icon 18. Bản trước là pill viền + tay nắm trắng không icon, ba cỡ 36/52/60 — nhìn là ra ngay hai thứ khác nhau. Catalog chỉ có MỘT cỡ, nên `sm`/`lg` nay là phần mở rộng riêng của kit, giữ để 20 chỗ đang khai `size` không vỡ.

**`sd-chip`** — nền đổi từ nâu thương hiệu (`--sd-primary-light` + chữ `--sd-primary`) sang **xám trung tính** `color-mix(rgba(0,0,0,.87) 12%)` + chữ `rgba(0,0,0,.87)`, bo 16px, đệm trái 12px, chữ 14/20 weight 500. Nút xoá dùng `opacity .54` → 1 khi hover/focus thay vì đổi nền sang màu thương hiệu.

**`sd-section`** — `.c-item` căn giữa theo chiều dọc (trước `flex-start`), đệm `8px 16px` (trước `10px 16px`), `column-gap: 8px` (trước `gap: 16px`), kẻ `--sd-black100` (trước `--sd-black200`). `.c-shadow-section` dùng **bốn đường `inset` 1px** làm viền cộng bóng nhẹ — bản trước chỉ có một bóng đổ nên thiếu hẳn đường viền.

**`sd-upload-file`** — `.c-document-container` đệm/khoảng cách 4px và bo 4px (trước 8px cả ba), nền `--sd-light`; nút xoá trong hàng tài liệu 16px **bo tròn** (trước 32px bo 6px).

**`sd-table`** — dòng đang chọn đổi sang `#eef2ff` thay cho `--sd-primary-light`: nền chọn là tông trung tính để không lẫn với badge/nhãn màu thương hiệu trong cùng dòng. `.c-th` thêm `vertical-align: middle` + `line-height: 20px`.

**Ba thay đổi quy ước kéo theo sửa test — không phải code hỏng:** `test-switch-radio` đo `.c-switch-track`/`.c-switch-handle` và số đo 52×32 → viết lại theo cấu trúc MDC và cỡ catalog, thêm assertion cho icon trong tay nắm và màu tay nắm hai trạng thái.

**Một lỗi của công cụ đo, lần thứ ba.** `cssdiff.py` gộp cả rule nằm trong `@media` vào cùng selector, nên giá trị mobile (touch target 44px) đè lên giá trị gốc và script báo `sd-upload-file` lệch `.c-btn-remove` 24px→44px, `.c-zoom` 18px→44px. Cả hai **vốn đã đúng**. Đã bóc khối `@media` trước khi so. Ba lượt liên tiếp công cụ đo sai theo ba kiểu khác nhau (regex không chịu comment · grep sót cú pháp khai báo · gộp @media) — nên quy tắc "lấy vài mẫu script báo lệch rồi mở code kiểm ngược" giờ là bắt buộc, không phải khuyến nghị.

**Kiểm chứng:** **882 PASS / 0 FAIL / 0 CRASH** trên đúng mã giao.

**Còn lại, đã ghi rõ mức nặng:** `sd-query-bar` là phần lệch nhiều nhất và lệch **BỐ CỤC** chứ không chỉ màu — catalog xếp ô tìm kiếm bên trái, chip xuống hàng riêng, cụm AND/OR và nút dồn sang phải; kit để chip cùng hàng với ô tìm kiếm. Sau đó là `sd-table` và `sd-upload-file`, mỗi cái còn vài chục selector catalog có mà kit không khai.

### Changed — ĐỔI NGUỒN CHUẨN sang Core UI Catalog (`@sd-angular/core` 19.0.10)

**Builder chốt ngày 2026-10-10:** mốc chuẩn của kit là **Core UI Catalog**, không còn là gói npm `@sdcorejs/angular` 22.2.12. Nguyên văn: *"Tôi cần mọi thứ phải dùng giống catalog @sd-angular/core 19.0.10"*, phạm vi *"cả bộ, một lượt"*. Quyết định này **đảo ngược** cảnh báo trong `AGENTS.md` viết ngày 2026-09-19 và đảo ngược mọi ghi chú "mặc định THẬT của thư viện là X" trong entry này viết trước ngày 2026-10-10 — những dòng đó đang nói về gói npm. `AGENTS.md` đã có khung quyết định ở đầu file; chi tiết ở `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md`.

**Chuyện đã xảy ra trước khi chốt, ghi lại vì nó là bài học.** Builder chỉ vào mục `#c-inform` của catalog và nói kit làm khác. Tôi sửa `sd-inform` theo catalog — rồi khi đọc `inform.component.html`/`.scss` thật trong gói npm thì thấy **kit vốn đã khớp 1:1 với gói npm**: bản trước không sai, chỉ là đang theo nguồn khác. Tôi hoàn tác, dựng ảnh đối chiếu ba cột (`reviews/ds-mirror/inform-catalog-vs-npm-vs-kit.png`) rồi mới hỏi. Đo lúc đó: kit ↔ npm **0 lệch**, kit ↔ catalog **446 lệch**. Nếu cứ thế sửa theo chỗ Builder chỉ mà không tra nguồn thì đã âm thầm phá vỡ một mirror đang đúng — và sẽ không ai biết tại sao.

**1. Bảng màu `--sd-*` — sửa ở đây là đòn bẩy lớn nhất.** Khối token trước đây ánh xạ sang thang màu OMEU (`--color-*`), và **17/25 token lệch** so với catalog: `--sd-info` `#3062eb` → `#1890ff`, `--sd-secondary` `#757575` → `#212121`, `--sd-secondary-dark` `#000000` → `#757575`, `--sd-error` `#e73722` → `#f82c13`, `--sd-warning` `#f0930d` → `#ff9600`, `--sd-primary-light` `#f7f2ed` → `#f5eee6`, `--sd-primary-dark` `#9c5c10` → `#834111`, `--sd-dark` `#212121` → `#343a40`, cùng 9 token nữa. Vì mọi component `sd-*` đều ăn bộ token này, lệch ở đây làm lệch toàn bộ kit — và sửa nó kéo phần lớn component về sát catalog mà không phải đụng vào từng cái. Thang `--color-*` của OMEU **không bị đụng**: pattern riêng của kit (page-header, sidebar, filter-bar) vẫn dùng như cũ.

**2. `sd-inform` — dựng lại toàn bộ phần nhìn.** Viền ĐẶC màu chủ đề thay cho `color-mix` nhạt · nền là token `-light` nguyên bản · icon **trần 20px**, bỏ ô tròn 32px · tiêu đề **cùng màu với icon** (trước là chữ đen) · `gap` 2px, `padding` `12px 16px` · `actionLabel` là **link chữ màu info**, không còn là `sd-button` · nút đóng 24px bo tròn 50%, hover nền mờ + chữ đỏ. Harness đo: **0 thuộc tính lệch**. Bổ sung luôn nhánh `[sdInformAction]` — slot này trước đây bị gộp vào `.c-inform-body` thay vì có vùng riêng, và slot được ưu tiên hơn `actionLabel` như cả hai nguồn đều quy định.

**3. `sd-badge`.** Màu chữ/viền lấy **token gốc** thay cho biến thể `-dark` · `.c-badge-icon` `min-width: 50px` · icon trong `type="icon"` có **khung tròn + padding `2px 2px 2px 0`** và to hơn khung icon thường (sm 20px / md 22px / lg 28px thay vì 16/18/24) · thêm lớp màu `c-black400` · khai số đo tương đương `T14R`/`T12R`/`T10R`.

**Chưa xong, đã ghi rõ trong `DOI-NGUON-CATALOG-2026-10-10.md`:** `sd-switch` (catalog dùng `mat-slide-toggle` — track tô đặc, tay nắm có icon; kit đang là pill viền, phải dựng lại markup) · `sd-chip` · `sd-section` (4 giá trị lệch nhẹ) · `sd-table`, `sd-upload-file`, `sd-query-bar` (mỗi cái vài chục selector). Nhóm form và `sd-button`/`sd-modal`/`sd-side-drawer`/`sd-anchor`/`sd-stepper`/`sd-tooltip` thì **sau khi đổi token đã không còn giá trị nào lệch**.

**Ba test phải sửa vì quy ước đổi, không phải vì code hỏng:** `test-badge` đòi màu `-dark` → đổi sang token gốc; `test-stepper` hardcode `rgb(247,242,237)`/`rgb(231,55,34)` của palette cũ → đổi sang **giải token lúc chạy** để lần sau đổi palette không đỏ oan; `test-inform-core` bấm `.c-inform-action-link button` → nay action là chính cái link đó.

**Và một lỗi của bộ chạy test.** Script tổng đếm file crash thành `0 PASS / 0 FAIL` rồi cộng vào tổng — nên một file lỗi cú pháp **biến mất im lặng** khỏi phép đếm. Con số "774 PASS" lượt trước vì vậy không bao gồm 38 assertion của `test-misc-core.mjs` đang crash. Đã thêm cột CRASH vào `runall.sh`; nó lập tức lòi ra 7 bộ test bám vào `.c-badge-status` — tên class đã đổi từ đợt mirror badge và **đang hỏng âm thầm từ lúc đó**. Tổng thật sau khi sửa: **876 PASS / 0 FAIL / 0 CRASH**.

### Fixed — rà soát toàn bộ với Core bằng phương pháp đo khác, lật lại kết luận "0 input thiếu" của lượt trước

Builder yêu cầu "rà soát lại tất cả với core". Lượt này đổi cách đo, và chính việc đổi cách đo là thứ tìm ra lỗi. Báo cáo đầy đủ: `reviews/ds-mirror/RA-SOAT-TOAN-BO-2026-10-10.md`.

**Nguồn API: dùng bảng do trình biên dịch sinh, bỏ cách grep theo cú pháp.** Trước đây tôi grep `InputSignal` trong `.d.ts`. Cách đó **bỏ sót im lặng** mọi component khai input theo kiểu khác — `sd-select`, `sd-table`, `sd-upload-file`, `sd-autocomplete`, `sd-tree` không ra một dòng nào, mà "không ra dòng nào" thì trông y hệt "component này không có input". Nay đọc `ɵɵComponentDeclaration<Class, "selector", _, {inputs}, {outputs}>` — bảng chính Angular dùng để nối template với class, có cả `alias` là tên công khai. Mặc định thì đọc thẳng `input(<default>)` trong `sourcesContent` của source map, không còn chỗ nào phải ghi "giả định mirror".

#### 1. Tám input có TÊN mà không có HÀNH VI

`startIndex` · `startPage` · `scrollMode` · `password` · `keyboardStep` · `fullPage` · `collapsible` (sd-section) · `collapsed` (sd-splitter-panel), cộng `actionLabel` / `icon` / `fontSet` / `compact` của `sd-data-state`. Mỗi cái xuất hiện **đúng một lần** trong cả `sd-components.js`: trong `observedAttributes`. Không chỗ nào đọc ra dùng.

Đáng nói hơn là vì sao chúng lọt: sáu assertion tôi viết lượt trước để "kiểm chứng" chúng đều có dạng `ok('nhận startIndex', el.constructor.observedAttributes.includes('startIndex'))` — **kiểm tôi có gõ đúng chuỗi hay không**. Test lặp lại đúng giả định của code nên không thể đỏ. Đã thay bằng assertion mô tả được bằng câu nói thường: `startIndex=2` phải cho bộ đếm "3 / 4", `startPage=7` phải ghép `#page=7` vào `src` của iframe, `keyboardStep=40` phải cho bước dịch khác mặc định, `actionLabel` phải dựng nút và bấm phải bắn sự kiện, `collapsed` phải gập panel thật.

**`sd-data-state` dựng lại 1:1** theo `data-state.component.ts`/`.html`/CSS đã biên dịch: `state` có **5** giá trị (`loading`/`empty`/`error`/`forbidden`/`success`) và mặc định là **`success`**, mà `success` thì **chiếu thẳng nội dung bên trong ra** — component đóng vai lớp bọc trong suốt khi dữ liệu bình thường, chứ không render rỗng như trước. Icon mặc định theo từng trạng thái, markup và tên class chép đúng (`__symbol`/`__icon`/`__title`/`__message`/`__actions`, `--compact`/`--full-page`/`--with-icon`), tên class cũ giữ làm bí danh.

Nhân tiện lòi ra một lỗi cũ hơn hẳn: `_bindRetry()` kiểm `if (!btn._bound)` để khỏi gắn listener hai lần — nhưng `_bound` là **cờ nội bộ của chính `SdButton`**, nó tự đặt `this._bound = true` trong `connectedCallback` của nó. Điều kiện luôn sai, nên **`sd-retry` chưa từng bắn một lần nào**. Bài học: đừng mượn tên thuộc tính nội bộ trên element thuộc component khác.

#### 2. Mười hai mặc định sai — và một LỚP lỗi, không phải lỗi lẻ

`sd-modal`: `width` là **thang tên** `sx`/`sm`/`md`/`lg` → 20/40/60/80vw, mặc định `md`, chứ không phải `560px` — mọi modal trong kit đang sai bề rộng. `disableBackdropClose` mặc định **`true`** (chú thích trong mã nguồn thật ghi rõ "default to true to keep backward compatibility"), kit đang để `false` nên bấm nền là đóng — ngược hẳn. `lazyLoadContent` cũng **`true`**.

`sd-tab-group`: `stretchTabs` **`true`** (tab giãn đều), `animationDuration` **`500ms`**. Hai giá trị này trước đây ghi trong docs là "giả định mirror" vì mọi demo Portal đều truyền tường minh.

`sd-textarea` `rows` **5** không phải 3. `sd-query-bar` `showClearAll` **`true`**. `sd-data-state` `state` **`success`**. `sd-preview-pdf` `scrollMode` **`page`**.

Và cái quan trọng nhất về hành vi: **`valueField`/`displayField` của `sd-select` và `sd-radio` mặc định là RỖNG**, vì template thật có nhánh riêng cho trường hợp cả hai rỗng — khi đó **item CHÍNH LÀ value và label**. Kit ép mặc định `'id'`/`'name'` nên `<sd-select items='["Hà Nội","Đà Nẵng"]'>` hỏng hoàn toàn. Nay chạy đúng; item là object mà không khai field thì vẫn dự phòng `'id'`/`'name'` để 61 trang hiện có không vỡ (lệch có chủ ý, đã ghi).

**Nhóm cờ boolean mặc định `true` là một lớp lỗi.** Thư viện khai `input(true, { transform: booleanAttribute })` cho `disableBackdropClose`, `lazyLoadContent`, `stretchTabs`, `showToolbar`, `loop`, `zoomable`, `downloadable`, `sidebarOpen`, `showClearAll` — nghĩa là **không khai attribute = BẬT**, khai `="false"` = tắt. `sdHasFlag` của kit thì ngược, nên 11 cờ loại này đều sai cùng một kiểu. Thêm `sdFlagDefaultTrue()` dùng chung thay vì vá lẻ từng cái.

`lazyLoadContent = true` có hệ quả thật và tôi để nguyên hệ quả đó: nội dung modal chỉ dựng ở lần `open()` đầu, nên trang nào với tay vào trong một modal chưa mở sẽ gặp `null` — đúng như bên Angular. Hai trang preview đang làm vậy, đã khai `lazyLoadContent="false"` tường minh thay vì lặng lẽ đổi lại mặc định cho dễ.

#### 3. Mười hai event thật kit không có đối ứng nào

`sd-keyup-enter` (có **trim** trước khi bắn, y `onKeyupEnter()` thật) · `sd-blur` · `sd-cleared` · `sd-focus-force-blur` · `sd-closed` cho `sd-side-drawer` — component này trước đó **không phát sự kiện nào cả**, trang không có cách nào biết drawer đã đóng · `sd-close-error` khi `beforeClose` ném lỗi hoặc Promise reject (trước đây nuốt im lặng: không đóng mà cũng không báo) · `sd-resize-end` và `sd-collapsed-change` cho `sd-splitter` · `sd-query-change` gộp cho `sd-query-bar` · `sd-action` cho `sd-data-state`.

`sdFocusForceBlur` là chỗ duy nhất **không mirror 1:1 được**: thư viện bật nó theo `EventEmitter.observed` — "có ai đang nghe output này không" — mà DOM không có cách hỏi điều đó cho `CustomEvent`. Kit đổi sang bật tường minh bằng attribute `focusForceBlur`; hành vi sau khi bật giống hệt. `sdReadStateChange` thì cố ý không mirror: nó báo trạng thái một lượt gọi API, mà component trong kit không gọi API bao giờ.

#### 4. Tên attribute camelCase không ăn

`sd-query-bar` nhận 5 input `showClearAll`, `showLogicToggle`, `showSavedFilters`, `savedFiltersKey`, `showOperatorOnChip`, nhưng `observedAttributes` chỉ khai dạng kebab. HTML hạ mọi tên attribute về chữ thường, nên viết **đúng tên thư viện** thì trình duyệt thấy `showclearall`, không khớp dòng nào, và gắn/gỡ sau khi render không vẽ lại. Hàm `_flag()` vốn đã đọc cả hai dạng — chỉ thiếu ở `observedAttributes`. Đã khai đủ.

#### Phạm vi: catalog và gói npm KHÔNG cùng tập component

Catalog 19.0.10 có 63 mục; gói `@sdcorejs/angular` 22.2.12 có **85 selector `sd-*`**. Catalog có mà gói thật không: `sd-document-builder`, 4 loại chart, `bpm-*`. Gói thật có mà catalog không trưng: `sd-card`/`sd-card-group`, `sd-breadcrumb`, `sd-job-progress`, `sd-audit-diff`, `sd-entity-picker`, `sd-tree-select`, `sd-time`/`sd-time-range`, `sd-icon`, nhóm `sd-layout`/`sd-sidebar-*`. Theo `AGENTS.md`, gói npm là mốc API — `CORE-CATALOG-GAP.md` đã viết lại theo mốc đó: **còn 50 tag kit chưa dựng**.

#### Công cụ đo lại tự đẻ ra việc — lần thứ hai liên tiếp

Script quét lệch bắt `observedAttributes` bằng regex `\{\s*return\s*\[`. Tôi thêm một dòng chú thích `/* */` giữa `{` và `return`, và nó lập tức báo **toàn bộ 10 input** của `sd-query-bar` là thiếu. Tin ngay thì đã đi sửa một thứ không hỏng. Đã bóc comment trước khi khớp. Hai lượt liên tiếp công cụ đo sai theo hai kiểu khác nhau, nên từ nay: lấy vài mẫu script báo "thiếu" rồi mở code kiểm ngược trước khi tin con số.

**Kiểm chứng:** **774 PASS / 0 FAIL** trên đúng mã giao, trong đó `test-core-defaults.mjs` là bộ mới chuyên đo mặc định và sự kiện (thang width của modal, 11 cờ mặc định true, mảng chuỗi thuần, 6 sự kiện mới), và 11 assertion trong `test-misc-core.mjs` được viết lại để đo hành vi thay vì đo khai báo.

### Changed — đóng nốt 11 component còn thiếu input lẻ: **kit hết khoảng trống API**

Đợt này quét nốt phần đuôi của bảng lệch: những component chỉ thiếu 1–6 input. Sau đợt này, **cả 27 component kit đang có đều đủ API so với `.d.ts` thật** (trừ 9 input Angular-only đã chốt không mirror được: `form`, `model`, `stepControl`, `hyperlink`, `appearance`, `floatLabel`, `transform`, `validator`, `httpHeaders`). Việc còn lại không còn là vá input lẻ nữa mà là dựng mới 36 mục catalog kit chưa có — `reviews/ds-mirror/CORE-CATALOG-GAP.md` đã viết lại theo mốc mới.

**`sd-tab-group` — thêm 6 input.** `alignTabs` (`start` mặc định / `center` / `end`) · `color` 6 màu · `headerPosition` (`above` mặc định / `below`, đẩy thanh tab xuống dưới nội dung) · `dynamicHeight` · `disableRipple` · `autoId`. `color` không đẻ thêm bảng màu mới: nó ghi thẳng vào 4 custom property `--sd-tab-indicator-color` / `--sd-tab-label-active-color` / `--sd-tab-badge-bg` / `--sd-tab-badge-color` vốn đã có sẵn trên host, nên trang nào đang tự ghi đè 4 biến đó vẫn thắng như cũ. `disableRipple` kit nhận nhưng không có gì để tắt — kit chưa bao giờ vẽ ripple — vẫn gắn class `sd-tab-no-ripple` để code viết theo API thật không bị lỗi.

**`autoId` cho 7 component — và cái tiền tố dễ sai.** `sd-modal`, `sd-side-drawer`, `sd-table`, `sd-preview-image`, `sd-preview-pdf`, `sd-query-bar`, `sd-tab-group`. Thư viện thật **gắn tiền tố theo tên component** rồi mới sinh `data-autoId`: `components-modal-`, `components-side-drawer-`, `components-table-`, `components-preview-image-`, `components-preview-pdf-`, `components-query-bar-`. **Riêng `sd-tab-group` KHÔNG có tiền tố.** Chép đúng từng cái, vì đây là thứ test E2E bám vào — sai một tiền tố là hỏng cả bộ selector.

**`beforeClose` cho `sd-modal`, `sd-side-drawer`, `sd-tab`.** Ghi chú cũ trong `sd-layout.md` nói "Web Component không nhận hàm qua attribute nên mirror KHÔNG dựng" — đó là kết luận vội. Nhận được, bằng hai đường: gán property từ JS, hoặc truyền **tên hàm toàn cục** qua attribute (`beforeClose="tenHam"` ↔ `window.tenHam`). Trả `false` là chặn, nhận cả `Promise` cho khớp `boolean | Observable<boolean>`. Quan trọng hơn: mirror **bọc quanh `close()`** chứ không chỉ bắt sự kiện bấm X, nên verdict `false` chặn được cả nút X, click backdrop lẫn `close()` gọi từ code. Sự kiện `sd-tab-close` cancelable cũ vẫn chạy song song, trang đang dùng `preventDefault()` không phải sửa.

**Còn lại:** `sd-data-state` +5 (`actionLabel`, `icon`, `fontSet`, `compact`, `fullPage`) · `sd-preview-pdf` +3 (`startPage`, `password`, `scrollMode`) · `sd-preview-image` +1 (`startIndex`) · `sd-splitter` +1 (`keyboardStep`) · `sd-splitter-panel` +1 (`collapsed`) · `sd-upload-file` +1 (`args`, truyền làm tham số thứ hai vào `upload`/`details`/`download`, nhận cả JSON attribute lẫn property) · `sd-section` nhận **`collapsible`** — tên thật của thư viện; `collapsable` kit viết sai từ đầu vẫn đọc được nên 390 chỗ đang dùng không vỡ.

#### Hai cái bẫy đợt này húc phải — ghi lại để khỏi lặp

**Custom Elements chụp ảnh lifecycle callback tại `customElements.define()`.** Lần đầu tôi định gắn `autoId` cho cả 7 component bằng một vòng lặp vá `connectedCallback` và `attributeChangedCallback` trên prototype sau khi đã `define()`. Code chạy, không lỗi gì, và **không có tác dụng gì cả**: trình duyệt đã giữ tham chiếu tới hàm cũ cùng với `observedAttributes` ngay lúc `define()`, vá sau là vá vào chỗ không ai gọi. (Vá method thường như `close()` thì lại được, vì chính code của kit gọi chúng qua prototype — đó là lý do `beforeClose` vá được còn `autoId` thì không.) Đã bỏ vòng lặp, gọi thẳng `sdSyncAutoId()` trong thân từng class, và ghi chú ngay tại chỗ.

**Script tự quét lệch báo thừa.** `rescan.py` chỉ đọc `observedAttributes` nên báo `upload`/`details`/`download`/`imageValidator` của `sd-upload-file` là thiếu, trong khi chúng vốn đã có từ lâu dưới dạng property accessor — input kiểu hàm thì không thể là attribute được. Thiếu thật chỉ có `args`. Đã sửa script đọc cả `get`/`set`. Bài học: **công cụ đo khoảng cách cũng phải được kiểm chứng như code**, không thì nó đẻ ra việc không có thật và che việc có thật.

**Kiểm chứng:** bộ test chạy trên đúng mã giao (giải nén từ chính file zip gửi đi), **784 PASS / 0 FAIL**, trong đó `test-misc-core.mjs` 32 assertion mới cho riêng đợt này (6 input tab-group, 7 tiền tố `autoId` + đường gỡ attribute, 5 nhánh `beforeClose`, `args` theo cả hai đường). Nhân tiện sửa 6 assertion mục rữa trong các bộ test cũ: 3 bộ `test-order-banner-*` đòi banner chẩn đoán phải vắng mặt, nhưng banner `[FONT]` **hiện đúng theo thiết kế** khi mạng chặn `fonts.googleapis.com` (sandbox luôn chặn) — đã đổi thành "banner chỉ được chứa cảnh báo `[FONT]`, không được chứa lỗi JS thật"; 3 bộ `test-index-patterns-*` bám vào chữ hoa và vị trí của một nhãn đã đổi chỗ — đã đổi sang tìm nhãn theo nội dung.

Và một mục **đỏ ngẫu nhiên** trong `test-tabgroup.mjs` — hai assertion "tab ngoài tầm nhìn tự cuộn vào" đỏ khoảng 40% số lần chạy, trên cả bản trước lẫn bản này. Không phải lỗi kit: thanh tab cuộn bằng `scroll-behavior: smooth` và lệnh cuộn nằm trong `setTimeout`, còn test thì chờ cứng 200ms rồi đo — đua với animation. Đã thay bằng chờ `scrollLeft` đứng yên, nhưng phải để trôi 120ms cho cuộn KỊP BẮT ĐẦU trước đã; chỉ chờ "đứng yên" không thôi thì nó chốt ngay ở mấy frame im lặng TRƯỚC khi cuộn và đo trúng trạng thái cũ — lần sửa đầu làm đúng kiểu đó và biến đỏ-ngẫu-nhiên thành đỏ-đều, tưởng là tìm ra bug thật. Sau khi sửa đúng: 6/6 lần chạy xanh.

### Changed — `sd-switch` (+3 input, số đo theo size) và `sd-radio` (thêm chế độ NHÓM đúng thư viện)

**`sd-switch` — thêm `size`, `name`, `autoId`.** Số đo lấy đúng SCSS thật: **sm 36×20** tay nắm 16 · **md 52×32** tay nắm 24 (mặc định, kit vốn đã khớp) · **lg 60×36** tay nắm 28. Thư viện đặt size trên **chính host** qua `:host([data-size=sm|lg])` rồi đổi bộ biến `--sd-switch-*` chứ không dùng class — kit làm y vậy, nên `md` không gắn `data-size` nào. Lề tay nắm và quãng trượt tính bằng `calc()` từ ba biến đó (lề = (cao − tay nắm)/2, quãng trượt = rộng − cao) nên không phải khai cứng từng size, thêm size mới cũng không phải sửa thêm rule.

`viewed` của `sd-switch` cũng là `SdViewed` ba trạng thái — `viewed="false"` trước đây bị hiểu thành xem tĩnh, nay vẫn bật tắt được.

**`sd-radio` — hai bản không cùng một thứ.** `sd-radio` của thư viện là **một NHÓM radio**: nhận `items` rồi tự dựng từng lựa chọn, `model` là **giá trị đang chọn**. Bản trước của kit là **một nút đơn lẻ**, `model` là boolean "đã tích chưa", gom nhóm bằng cách dùng chung `name`. Không phải thiếu input — là khác hẳn mô hình.

Cách hoà, cùng lối đã dùng cho `sd-inform`: **có `items` thì chạy chế độ nhóm (đúng thư viện), không có `items` thì giữ nguyên chế độ nút đơn cũ.** 20 chỗ trong kit đang dùng nút đơn, không chỗ nào phải sửa, mà code mới vẫn viết đúng API thật.

Chế độ nhóm có đủ 10 input còn thiếu: `items`, `valueField`, `displayField`, `display` (`row`/`column`), `placeholder`, `color` (6 màu, đổi màu chấm và viền ô đã chọn), `required`, `inlineError`, `viewed`, `autoId`. Item mang `disabled: true` thì bị khoá; `viewed` hiện chữ của lựa chọn đang chọn, chưa chọn gì thì "—"; `placeholder` hiện khi `items` rỗng; `sd-change` mang `detail: { value }`.

**Verify:** 30 assertion mới (`test-switch-radio.mjs`) gồm các ca dễ sai — ba bộ số đo switch phải khớp từng pixel và quãng trượt phải đúng công thức, `viewed="false"` phải không phải xem tĩnh, `model` của radio nhóm phải là **giá trị** còn nút đơn phải là **boolean**, và chế độ nút đơn phải vẫn tự bỏ tích nút anh em như cũ.

**Files chạm:** `design-system/sd-components/sd-components.js` · `design-system/core/styles/sd-tokens.css` · `design-system/preview/components/switch.html`, `radio.html` · `design-system/components/sd-form.md`, `sd-interactive.md` · `reviews/ds-mirror/CORE-CATALOG-GAP.md`.

### Fix — 13 file test trỏ vào bản snapshot CŨ suốt hai lượt giao, con số verify không đáng tin

**Phải nói trước vì nó làm hỏng chính phần verify của hai lượt vừa rồi.** Quy trình kiểm của tôi là: `sed` đổi `const KIT = '...'` trong mỗi file test sang thư mục giải nén từ zip, chạy, rồi `sed` đổi ngược lại. Lượt badge/iconfont đổi sang `/tmp/verify-bi/...`, nhưng lệnh khôi phục sau đó viết theo mẫu của lượt **button**, nên **không khớp** — 13 file nằm im ở đường dẫn cũ. Hai lượt sau (`sd-select`, nhóm form) chúng vẫn đo bản snapshot `BADGE-ICONFONT-1010b` chứ không đo source sống. Con số "362" và "428 assertion" tôi báo ở hai lượt đó **không phải đo trên code đã giao**.

Chạy lại tử tế thì may là không có gì vỡ — **474 PASS / 0 FAIL** trên source sống. Nhưng lời bảo đảm thì đã sai, nên ghi vào đây.

**Sửa tận gốc, không sửa bằng cách cẩn thận hơn:** đường dẫn kit nay đọc từ biến môi trường, `const KIT = process.env.SD_KIT || '<source sống>'`. Mặc định luôn là source sống, kiểm trên zip thì đặt `SD_KIT=...` khi chạy. Không còn lệnh sửa-rồi-khôi-phục nào để mà quên.

**Việc này cũng lòi ra một file test đã mục:** `test-inform-icon.mjs` dò `.si-icon`/`.si-close` — tên class cũ của `sd-inform`. Nếu nó đang trỏ đúng source thì đã đỏ ngay khi tôi đổi markup; vì trỏ vào snapshot cũ nên vẫn xanh. Đã cập nhật sang `.c-inform-icon`/`.c-inform-close`, yêu cầu gốc (6 icon trạng thái cùng bộ filled) vẫn được canh.

### Changed — `sd-inform` dựng lại theo Core (bản trước là thiết kế riêng của kit, lệch gần như toàn bộ API)

**Nguồn:** `inform.component.ts`/`.html` lấy nguyên văn từ source map, SCSS từ khối `styles:[…]` đã biên dịch, chuỗi vi từ bundle i18n (`core.component.inform.show-more` = "Xem thêm", `show-less` = "Thu gọn", `core.common.close` = "Đóng").

**Thư viện không có input `type`.** Nó dùng `color` 6 giá trị cộng 6 cờ boolean (`primary` … `error`, bật cờ nào thắng `color`). Kit trước đây có `type` 5 giá trị không tồn tại bên kia. Đã giữ `type` làm **bí danh**: `neutral`→`secondary`, `inform`→`info`, `positive`→`success`, `negative`→`error`, `warning` giữ nguyên — 43 chỗ đang khai không phải sửa.

**Thêm 14 input thật:** `color`, 6 cờ boolean, `description`, `hideIcon`, `fontSet`, `closable`, `actionLabel`, `lineClamp`, `autoId`. Cộng 2 output `sd-closed` / `sd-action` (bí danh cũ `sd-inform-dismiss` vẫn được phát).

**`icon` đổi nghĩa — chỗ dễ làm hỏng 16 trang, đã xử lý riêng.** Bên thư viện `icon` là **tên** Material Icon và banner **luôn** có icon trừ khi `hideIcon`; bên kit cũ `icon` là cờ "có hiện icon không", mà **16 banner trong kit cố ý không có icon**. Bê thẳng Core vào là 16 banner đó tự mọc icon. Quy ước đã chọn: **khai `type` thì chạy theo lối cũ** (không khai `icon` là không có icon), **khai `color` thì chạy theo thư viện** (luôn có icon, `icon` là tên glyph). Trang cũ không đổi một pixel, code mới vẫn đúng Core.

**Thêm `lineClamp` + Xem thêm / Thu gọn**, mirror cả phần đo tràn dòng: chỉ hiện nút khi đang clamp mà nội dung thật sự tràn (`scrollHeight > clientHeight + 1`, cộng 1 chống sai số sub-pixel như thư viện), hoặc khi đang mở rộng để còn thu lại. Nội dung ngắn thì không có nút.

**Hình thức dựng lại theo SCSS thật:** icon nằm trong ô tròn 32px bên trái thay vì đặt tuyệt đối; title trên, thân dưới, nút hành động xuống dòng riêng; nền và viền tính bằng `color-mix` từ token `--sd-{color}` thay cho **5 bộ mã hex cứng** của bản trước (vốn phạm Rule 2); `actionLabel` dựng ra `sd-button` thật thay vì một `div` giả link; `error`/`warning` nhận `role="alert"`, còn lại `role="status"`.

Ánh xạ token: thư viện dùng `--sd-text` / `--sd-surface` / `--sd-text-secondary` mà bộ token của kit không có → `--sd-black500` / `--color-neutral-0` / `--sd-black400`.

**Verify:** 46 assertion mới (`test-inform-core.mjs`) gồm các ca dễ sai — cả 5 bí danh `type` phải ra đúng màu, `error="false"` phải là FALSE, banner khai `type` mà không khai `icon` phải **vẫn không có icon**, nút Xem thêm chỉ hiện khi tràn thật, và `sd-closed` + bí danh `sd-inform-dismiss` phải cùng phát. Tổng **474 assertion** trên source sống.

**Files chạm:** `design-system/sd-components/sd-components.js` · `design-system/core/styles/sd-tokens.css` · `design-system/preview/components/inform.html` · `design-system/components/sd-interactive.md` · `reviews/ds-mirror/CORE-CATALOG-GAP.md`.

### Changed — nhóm Form: `sd-input` (+6), `sd-textarea` (+8), `inlineError` đồng bộ cả 6 control

Tiếp lộ trình trong `reviews/ds-mirror/CORE-CATALOG-GAP.md`. Lần này gom cả nhóm form thay vì vá lẻ, vì `inlineError` lặp ở 6 component — vá từng cái là mỗi cái một kiểu.

**`sd-input` — thêm 6 input thật** (nguồn `sdcorejs-angular-forms-input.d.ts` + `input-mask.ts` v22.2.12):

- `type` (`text`/`number`/`password`/`email`, mặc định `text`)
- `readonly` — khác `disabled` ở chỗ vẫn focus và bôi đen được
- `clearable` — nút × xoá giá trị. **Mặc định `false`**, ngược với `sd-select` vốn mặc định `true`; đây là khác biệt có thật giữa hai component, không phải nhầm lẫn
- `blurOnEnter` — Enter là rời ô, tránh submit form ngầm
- `inlineError`
- `mask` — xem dưới

**`mask`: model giữ raw, dấu phân cách chỉ là phần hiển thị.** Dựng lại `sdCreateInputMask` với đúng bộ token của thư viện (`#` chữ số bắt buộc · `9` chữ số tuỳ chọn · `A`/`a` chữ cái · `*`/`?` chữ-số), cộng đủ 5 preset nghiệp vụ `VN_PHONE` · `VN_ID` · `VN_TAX_CODE` · `BANK_ACCOUNT` · `BUSINESS_CODE` lấy nguyên văn từ `SD_INPUT_MASKS`. Ô nhập hiện `0912 345 678` còn `model` vẫn là `0912345678`; gõ vào thì literal tự chèn lại. Mang thêm `data-mask-status` (`empty`/`incomplete`/`valid`) và `inputmode` theo preset. Có mask thì `type` bị ép về `text` — đúng `effectiveType` của thư viện, vì `type="number"` không hiển thị nổi literal.

**Sửa — `viewed` của `sd-input` cũng không phải boolean**, y hệt lỗi vừa sửa ở `sd-select`: `SdViewed = false | true | 'inline'`, mà kit đọc `hasAttribute` nên `viewed="false"` vẫn thành xem tĩnh. Với `sd-input`, `'inline'` nghĩa là ô nhập không khung — chính cái input là mặt ngoài, rê chuột hoặc focus mới hiện viền (khác `sd-select` vốn có panel).

**`sd-textarea` — trước đây KHÔNG có validation nào.** `required` chỉ vẽ dấu `*` rồi thôi. Nay có đủ 8 input thư viện khai: `maxlength`, `pattern`, `helperText`, `hideInlineError`, `inlineError`, `autoHeight`, `name`, `autoId`, cùng cơ chế cập nhật lỗi tại chỗ (không dựng lại ô) để con trỏ đang gõ không nhảy — giống `sd-input`.

**`inlineError` đồng bộ 6 control** — `sd-input`, `sd-select`, `sd-textarea`, `sd-date`, `sd-datetime`, `sd-input-number` nay cùng một ngữ nghĩa: lỗi từ server/nghiệp vụ nên **hiện ngay**, không chờ touched/dirty như lỗi `required` tự tính; kèm `hideInlineError` thì thành icon ⚠ + tooltip như mọi lỗi khác.

**`sd-date`/`sd-datetime`: `minDate`/`maxDate` là tên thật**, `min`/`max` của kit nay chỉ là bí danh — các trang đang khai `min=` không phải sửa. `sd-input-number` thêm `blurOnEnter`.

**Một lỗi phép đo tự bắt được:** bản regression đầu báo 4 trang có control "rỗng". Truy ra là **heuristic của bài test sai**, không phải code: nó dò `.sd-form-field` trong khi `sd-switch` dựng `.c-switch-wrap`. Đã đổi sang kiểm "custom element có dựng ra con hay không" — không phụ thuộc class của riêng component nào.

**Verify:** 42 assertion mới (`test-form-core.mjs`) gồm các ca dễ sai — `clearable` mặc định phải khác nhau giữa input và select, `readonly="false"` phải là FALSE, mask phải giữ model raw khi gõ, `viewed="false"` không phải xem tĩnh, và `inlineError` phải hiện ngay ở **cả 6** control. Cộng regression quét **43 trang có control form, 429 control**, không cái nào rỗng, không trang nào lỗi JS.

**Files chạm:** `design-system/sd-components/sd-components.js` · `design-system/core/styles/sd-tokens.css` · `design-system/preview/components/input.html`, `textarea.html` · `design-system/components/sd-form.md` · `reviews/ds-mirror/CORE-CATALOG-GAP.md`.

### Changed — `sd-select` bổ sung 11 input còn thiếu + `viewed` ba trạng thái

**Bối cảnh.** Builder yêu cầu "làm đồng bộ và đầy đủ giống Core", mốc là catalog Core UI đã gửi. Đã rà toàn bộ: catalog có **63 mục**, kit có **27**; trong 27 mục đó còn khoảng **90 input thiếu thật**. Kết quả rà nằm ở `reviews/ds-mirror/CORE-CATALOG-GAP.md`, xếp theo **mức dùng thật trong prototype × độ lệch** — nên `sd-select` (125 chỗ dùng, 11 input thiếu) làm trước.

**Thêm 11 input thật** (nguồn `sdcorejs-angular-forms-select.d.ts` v22.2.12): `autoId` (ra `data-autoid="forms-select-{x}"` — đúng tiền tố trong `autoId = computed(...)` của thư viện, khác tiền tố của `sd-button`), `name`, `helperText`, `inlineError`, `hideReadError`, `limit`, `minWidthPanel`, `disabledField`, `clearable`, `showSelectAll`, `cacheChecksum`.

**Sửa — `viewed` không phải boolean.** `SdViewed = false | true | 'inline'`. Bản trước đọc `hasAttribute('viewed')` nên **`viewed="false"` vẫn bị hiểu là xem tĩnh** (sai `booleanAttribute`), và không có nhánh `inline` nào. Nay `inline` dựng editor nhưng giấu khung: mặt ngoài chỉ còn chữ, bấm vào mới mở panel, rê chuột mới hiện mũi tên và nút ×. `clearable` mặc định **`true`** đúng thư viện.

**`inlineError` khác lỗi `required`.** `required` chờ `touched` (mở rồi đóng panel) mới hiện; `inlineError` là lỗi nghiệp vụ truyền từ ngoài vào nên **hiện ngay**. Bản đầu tôi gộp chung vào `_touched` nên nó không bao giờ hiện — assertion bắt được trước khi giao.

**Hàng "Tất cả" (`showSelectAll`)** mirror đúng `toggleSelectAll()`: chỉ hiện khi có `multiple` và còn item thao tác được; trạng thái tính trên item **enabled**, bỏ qua item bị khoá (`unchecked` / `indeterminate` / `checked`); đang `checked` thì bấm lại bỏ chọn cả phạm vi, ngược lại chọn thêm cả phạm vi theo kiểu union. Chuỗi "Tất cả" lấy nguyên văn từ `core.form.select.selectAll` trong bundle i18n, không tự đặt.

**`disabledField`** thay cho việc đọc cứng `item.disabled`, hỗ trợ cả đường dẫn lồng nhau.

**Verify:** 29 assertion mới (`test-select-core.mjs`), gồm cả các ca dễ sai — `viewed="false"` phải KHÔNG phải xem tĩnh, `showSelectAll` mà không `multiple` thì không hiện, "Tất cả" phải bỏ qua item bị khoá khi tính trạng thái, `clearable="false"` thì không có ×, và 25 `sd-select` trên trang preview không cái nào hỏng.

**Files chạm:** `design-system/sd-components/sd-components.js` · `design-system/core/styles/sd-tokens.css` · `design-system/preview/components/select.html` · `design-system/components/sd-form.md` · `reviews/ds-mirror/CORE-CATALOG-GAP.md` (mới).

### Changed — `sd-button` mirror lại đầy đủ theo Core (sai 3 mặc định, thiếu 7 input + toàn bộ menu hành động, sai mọi số đo)

**Nguồn:** `@sdcorejs/angular` v22.2.12 — `button.component.ts`/`.html`, `action-popover.ts`, `button-item.component.ts`, `button-item-divider.component.ts` lấy nguyên văn từ `sourcesContent` của source map; SCSS lấy từ khối `styles:[…]` đã biên dịch; CSS nền `mat-button` lấy từ `@angular/material@22.1.6`. Catalog `@sd-angular/core 19.0.10` Builder đưa chỉ dùng đối chiếu hình thức.

**Sai — 3 mặc định ngược với thư viện:**

| | Thư viện | Bản trước của kit |
|---|---|---|
| `type` | **`light`** | `fill` |
| `color` | **`secondary`** | `primary` |
| `size` | **`sm`** | `md` |

**Đổi tên — kiểu nút thứ tư.** 22.2.12 khai `SdButtonType = 'fill' \| 'light' \| 'outline' \| 'text'`; `link` là tên của bản 19.0.10. Kit đang dùng `type="link"` ở **224 chỗ** và Rule 17/18 của `AGENTS.md` cũng viết thẳng `link`. **Quyết định của Builder 2026-10-10: nhận cả hai.** `link` là bí danh câm của `text`, class sinh ra là `c-text` đúng thư viện; không call site nào phải sửa, `AGENTS.md` giữ nguyên.

**Thiếu — 7 input thật:** `width`, `tooltip`, `block`, `htmlType` (`button`/`submit`/`reset`), `fontSet`, `autoId` (ra `data-autoid="components-button-{giá trị}"`), `openOnHover`. Thêm màu thứ bảy **`black`** (`SdButtonColor = Color | 'black'`).

**Thiếu — hành vi click.** Thư viện chặn click ở **pha capture** khi `disabled`/`loading`: `preventDefault` + `stopPropagation` + `stopImmediatePropagation`, nên không listener nào nhận được kể cả ở thẻ cha. Click hợp lệ đi qua `throttleTime(300, leading)`. Cả hai nay đã có. Vì Web Component không có `output`, nút chặn event gốc rồi **phát lại một click thật trên host** — nếu không, 524 chỗ đang đặt `onclick` trên `<sd-button>` sẽ chết sạch (đã có assertion riêng cho đúng chuyện này).

**Thiếu — nhãn slot.** Thư viện có `<ng-content/>`; kit trước đây `_render()` ghi đè `innerHTML` nên nội dung sáng bị xoá. Nay nội dung được giữ lại và gắn vào `.c-projected-label`, và `isIconOnly()` đọc cả nhãn slot chứ không chỉ `title`.

**Thiếu — toàn bộ menu hành động.** Dựng mới `sd-button-item`, `sd-button-item-divider` và lớp popover: định vị theo 4 vị trí ưu tiên của `action-popover.ts` (phải-dưới → phải-trên → trái-dưới → trái-trên, lề khung nhìn 8px, đẩy vào trong khi không lọt), đóng khi bấm ra ngoài, `openOnHover` với độ trễ đóng 150ms, bàn phím ↓/↑ (vòng ở hai đầu, bỏ qua item disabled) · Home/End · Enter · Esc/Tab trả focus về nút, divider kèm tiêu đề nhóm, `color` trên item đổi `--sd-action-accent`. Nút có menu bị ép `htmlType="button"` và tự thêm `expand_more` + `aria-haspopup="menu"`.

**Sai — số đo.** sm 28→**32px** chữ 12→**14px**, md 32→**40px** chữ 14→**16px**, lg 44→**48px**; padding `0 12/16/20` → **`2px 12px` / `2px 16px` / `2px 16px`**; icon 18px cố định → **16/20/24 theo size**; khoảng cách icon–chữ chuyển lên `.c-button-content-wrapper` với **8px, riêng sm 6px**; bỏ `.c-title{margin:0 4px}` mà thư viện không có. Nút chỉ-icon nay dùng đúng class **`c-square`** của `buttonClasses()` thay vì dò `:not(:has(.c-title))` — tài liệu cũ ghi "thư viện không có class cho trường hợp này", **sai**, `button.component.ts` có `'c-square': this.isIconOnly()`.

**Hai lỗi phép đo tự bắt được, không lọt ra ngoài:**

- Lần vẽ đầu tiên tràn stack ở mọi nút `disabled`: `_render()` tự `setAttribute('disabled')` mà `disabled` nằm trong `observedAttributes`, nên gọi lại chính nó. Đã thêm cờ chống đệ quy quanh `_render()`.
- Harness báo lệch 216 giá trị. Hai nguyên nhân đều là lỗi thật của kit: `.c-button` dán `border: 1px solid transparent` cho **mọi** nút trong khi `.mdc-button` nền khai `border: none` và chỉ `.mat-mdc-outlined-button` mới thêm viền 1px — mỗi nút của kit rộng dư 2px; và `.c-square` đặt **sau** nhóm size nên `padding: 0` thắng, còn trong SCSS gốc nó đặt trước nên padding của size mới là cái thắng. Sửa xong còn **lệch 0**.

**Khác biệt có chủ ý** (đã ghi vào `_memory/known-gaps.md`): bo góc nút. SCSS của thư viện **không khai** `border-radius` — nó thừa hưởng theme Material của ứng dụng, mà mặc định `--mat-sys-corner-full` là **viên thuốc**. Đây là lựa chọn cấp theme chứ không phải đặc tả thư viện, nên kit giữ `--sd-border-radius` (4px). Muốn nút bo tròn thì đổi token đó.

**Cách verify lần này khác trước — theo đúng bài học của lượt badge:** danh sách thuộc tính đem so **sinh tự động từ SCSS gốc + CSS nền `mat-button`** (37 thuộc tính, có cả `font-family` — đúng cái lượt trước liệt kê tay nên bỏ sót), chứ không do tôi tự chọn. Harness dựng nút Core thật (markup + CSS nguyên văn + token theme khai rõ) cạnh nút kit, so **4.329 giá trị computed trên 7 nhóm → lệch 0**. Thêm 54 assertion hành vi (3 mặc định, bí danh `link`, 7 màu, 3 size, `c-square`, loading/disabled, throttle, nổi bọt click, 15 assertion cho menu hành động) và regression quét **toàn bộ 63 trang có `sd-button` — 717 nút**, không nút nào rỗng, không class cũ sót lại, không trang nào lỗi JS.

**Files chạm:**

- `design-system/sd-components/sd-components.js` — viết lại `SdButton`; thêm `SdActionPopover`, `SdButtonItem`, `SdButtonItemDivider`.
- `design-system/core/styles/sd-tokens.css` — viết lại khối `sd-button` theo SCSS thật; thêm khối `.sd-action-popover`; `--sd-button-height*` đổi 28/32/44 → 32/40/48.
- `design-system/preview/components/button.html` — SSOT: 7 section mới (mặc định, 4 type × 7 màu, 3 size, icon + chỉ-icon, disabled/loading/block/width, menu hành động, htmlType trong form) + 3 demo có kịch bản chạy thật.
- `design-system/components/sd-interactive.md` — bảng attribute đầy đủ, bảng số đo theo size, mục menu hành động, sửa ghi chú sai về `c-square`.
- `_memory/known-gaps.md` (**mới**) + `_memory/lessons.md` + `AGENTS.md` — xem mục dưới.

### New — `_memory/known-gaps.md`: sổ ghi lỗ hổng đã biết, để phát hiện không chết trong khung chat

Builder hỏi "vì sao lại có những lỗi, làm sao để không lặp lại" sau vụ icon badge. Nguyên nhân gốc của vụ đó: lỗ hổng `.material-icons-outlined` **đã được phát hiện vài lượt trước khi làm `sd-inform`, báo miệng trong chat rồi đi tiếp** — không ghi vào đâu trong repo, nên lượt sau dẫm đúng vào nó.

File mới ghi hai thứ:

- **Đang treo** — phát hiện gì mà không sửa ngay thì một dòng: ngày, chỗ, triệu chứng, vì sao hoãn. Hiện có 5 món (`sd-radio` còn số Figma, paginator `sd-table` là `<select>` thuần, ~60 `<select>` trong prototype, `filter-bar` chưa tự nối, pagination còn trang trí).
- **Lệch có chủ ý** — những chỗ kit cố ý khác thư viện, mỗi chỗ kèm lý do đã tra tận nguồn. Để lần sau ai soát lại không báo nhầm là thiếu rồi "sửa cho giống" ngược lại. Hiện có 7 món, gồm đường nối `sd-stepper`, class `pointer` của `sd-badge`, bo góc `sd-button`.

`AGENTS.md` thêm dòng trỏ vào file này trong sơ đồ `_memory/`: **đọc trước khi mirror component tiếp theo**.

`_memory/lessons.md` thêm 4 bài học rút từ chính các lỗi của đợt này — phép đo đối chiếu phải tự sinh danh sách thuộc tính và phải có thêm phép đo tuyệt đối (hai cột hỏng giống nhau thì hiệu số bằng 0, ra xanh giả); đổi mặc định là việc khác hẳn thêm input, kể cả mặc định nội bộ; hằng số trong thư viện không phải mặc định của ứng dụng; và triệu chứng đã dán nhãn "vô hại" thì phải kèm cách phân biệt nó với lỗi thật, nếu không nó sẽ che mất lỗi thật.

### Fix — Icon `material-icons-outlined` toàn kit không có rule nền, mất font khi CDN Google không tới được

**Triệu chứng Builder báo:** sau bản badge, các icon trong badge không hiện nữa, trong khi mục `type="status"` vẫn còn icon.

**Nguyên nhân thật — không nằm ở badge.** `utilities.css` khai rule nền cho `.material-icons` (`font-family: 'Material Icons', sans-serif`) nhưng **chưa bao giờ khai cho `.material-icons-outlined`**, dù kit dùng bộ outlined ở **662 chỗ** (chính là Rule 4 của `AGENTS.md`). Toàn bộ 662 icon đó phụ thuộc 100% vào stylesheet remote `fonts.googleapis.com/icon?family=Material+Icons+Outlined`. Proxy công ty chặn CDN, hoặc máy chỉ cài sẵn font "Material Icons" mà không có "Material Icons Outlined", là tất cả tụt về Roboto và hiện ra nguyên chữ ligature — trong ô icon 16px thì bị cắt thành trống trơn.

Đo trên trang preview badge khi chặn CDN:

| class | font-family thực tế |
|---|---|
| `c-material-icon material-icons-outlined c-sm` | `Roboto, -apple-system, …` ← hỏng |
| `c-material-icon material-icons c-sm` | `"Material Icons", sans-serif` ← chạy |

Lỗi này có từ trước, chỉ không lộ ra vì badge cũ **luôn** dùng `material-icons` (filled) cho mọi icon. Bản badge mới theo `DefaultSdIconSet` của thư viện nên mặc định là outlined — và `STATUS_MAP` thì vẫn ép filled cho các trạng thái `filled: true`, đúng khớp với "status còn icon, phần còn lại mất".

**Sửa:** thêm rule nền `.material-icons-outlined` vào `utilities.css`, đặt ngay sau `.material-icons` và **trước** nhóm `.mi-*` để thứ tự cascade không đổi. Các khai báo chép **đúng nguyên văn stylesheet của Google** — kể cả `display: inline-block` (không phải `inline-flex` như `.material-icons` của kit) — để rule này là bản thay thế 1-1 cho sheet remote, 662 chỗ đang dùng không xê dịch pixel nào. Riêng `font-family` thêm một nấc dự phòng: `'Material Icons Outlined', 'Material Icons', sans-serif`, vì phần lớn icon hai bộ chỉ khác nét vẽ nên rơi về bộ filled vẫn đọc được, hơn hẳn rơi về Roboto ra chữ.

**Guard mới (`test-icon-font.mjs`, 13 assertion):** chạy trong môi trường **đã chặn fonts.googleapis.com** — đúng cảnh máy bị proxy chặn — và bắt buộc mọi `.material-icons` / `.material-icons-outlined` trên 8 trang (371 icon) phải resolve ra font-family có chữ "Material Icons". Thêm 4 assertion đọc thẳng `utilities.css` để rule nền không bị xoá nhầm, và chốt luôn `display: inline-block` + chuỗi fallback.

Cùng lúc vá luôn `.material-symbols-outlined` — y hệt lỗ hổng đó, chỉ có size class `.msi-*` mà không có rule nền; 3 trang đang dùng.

**Files chạm:** `design-system/core/styles/utilities.css`.

### Changed — `sd-badge` mirror lại đầy đủ theo Core (sai cả 3 mặc định, `round`/`tag` hiểu ngược, thiếu 8 input)

**Nguồn:** `@sdcorejs/angular` v22.2.12 — `badge.component.ts`/`.html` lấy nguyên văn từ `sourcesContent` của source map, SCSS lấy từ khối `styles:[…]` đã biên dịch, `.d.ts` để chốt kiểu input. Builder đưa thêm một bản catalog Core UI dựng từ `@sd-angular/core 19.0.10` (portal-fins) làm đối chiếu hình thức — **không lấy làm chuẩn API** (xem `AGENTS.md`, đó là package khác); đã so hai bên và ghi rõ chỗ 19.0.10 lệch ở cuối mục này.

**Sai — 3 mặc định ngược với thư viện:**

| | Thư viện | Bản trước của kit |
|---|---|---|
| `type` | **`icon`** (icon + chữ, không nền) | `tag` |
| `color` | **`secondary`** | `primary` |
| `size` | **`sm`** | `md` |

**Sai — `round` và `tag` mang nghĩa khác hẳn thư viện:**

| | Thư viện | Bản trước của kit |
|---|---|---|
| `round` | viên thuốc bo 20px, nền `-light` | vòng tròn 20×20 đếm số (tự chế) |
| `tag` | khung viền 1px, bo 4px, hiện `description` | lại ra viên thuốc, không viền, không `description` |

Nghĩa là mọi `type="tag"` trong kit từ trước tới nay thật ra đang vẽ `round`. Đã **đổi toàn bộ 25 call site `tag` → `round`** (7 trang prototype + 2 trang preview + 1 ví dụ trong `sd-components.js`) để hình thức giữ nguyên y hệt, và trả `tag` về đúng nghĩa khung viền. Không còn kiểu badge tròn đếm số — cần số thì dùng `round` với `title` là số.

**Thiếu — 8 input thật:** `tooltip`, `fontSet`, và 6 cờ boolean `primary`/`secondary`/`success`/`info`/`warning`/`error` (bật cờ nào thì thắng `color`, xét đúng thứ tự thư viện, và `error="false"` là FALSE theo `booleanAttribute`). `icon` nay có mặc định `fiber_manual_record` như thư viện — không khai icon thì badge `icon` ra chấm tròn màu, đúng kiểu nhãn trạng thái của Core.

**Thiếu — badge bấm được.** Thư viện đọc `click.observed`: có consumer lắng nghe thì badge nhận `role="button"`, `tabindex="0"`, `aria-label` ghép từ title+description (không có thì tooltip, không có nữa thì tên icon bỏ gạch dưới) và chạy bằng Enter/Space. Web Component không đọc được listener nên kit lấy mốc là `onclick` hoặc `data-sd-clickable`.

**Sai — số đo.** Dựng lại đúng SCSS: `round` bo 20px / `tag` bo 4px; padding theo size `2px 10px` · `4px 12px` · `6px 16px` (round) và `1px 7px` · `2px 10px` · `4px 12px` (tag); chữ title 14/16/18px thay vì cố định 12px weight 500; icon 16/18/24px thay vì 24px với thang `xs/sm/lg` tự đặt; **chữ và viền dùng `--sd-{color}-dark` cho cả 6 màu** (bản cũ primary/secondary dùng màu gốc nên nhạt hơn hẳn 4 màu còn lại trên cùng một hàng).

**`type="status"` giữ nguyên là mở rộng của kit, nhưng đổi ruột.** Thư viện không có type này. Trước đây nó render markup `.c-badge-status` tự chế; nay tra `STATUS_MAP` ra icon + màu + bộ font rồi đi tiếp bằng **đúng nhánh `icon` của thư viện**, nên 75 call site `type="status"` (gồm cả cột `status` của `sd-table`) chuyển sang markup Core mà không phải sửa trang nào. Đã xoá khối CSS `.c-badge-status` / `.c-status-icon` vì không còn nơi nào sinh ra hai class đó.

**Fix kèm theo — tooltip `above` xưa nay hiện ngược xuống dưới.** `sdTooltipPosition()` chỉ hiểu `top/bottom/left/right`; giá trị `above` (dùng ở `sd-date`, `sd-datetime`, `sd-input-number` và nay cả `sd-badge`, vì thư viện khai `matTooltipPosition="above"`) không khớp bảng `opposite` nên rơi xuống nhánh fallback `bottom`. Đã nhận `above/below/before/after` làm bí danh của `top/bottom/left/right`.

**Khác biệt có chủ ý, ghi rõ để lần sau khỏi "sửa cho giống":**

- Thư viện tô `description` bằng `--sd-text-secondary`; bộ token của kit không có biến đó nên dùng `--sd-black400` (cùng vai trò chữ phụ).
- Thư viện gắn class `pointer` cho badge clickable nhưng **không rule CSS nào dùng tới** — đã grep cả bundle 22.2.12, y hệt trường hợp `--sd-stepper-line-active-color` ở mục `sd-stepper`. Kit giữ nguyên: vẫn gắn class, vẫn không đổi con trỏ chuột.
- `c-neutral` là màu cũ của kit, không nằm trong `Color` 6 giá trị của thư viện; giữ làm bí danh của `secondary` để các trang đang khai `color="neutral"` không gãy.
- Hai tiện ích `.align-items-start` và `.mr-4` mà template badge của thư viện dùng chưa có trong kit; thêm nhưng **bọc trong `sd-badge`** để không đụng namespace utility chung.

**Bản catalog 19.0.10 Builder đưa lệch 22.2.12 ở 4 chỗ** (kit bám 22.2.12): chữ/viền dùng màu gốc thay vì `-dark`; màu `secondary` ở type `icon` tô bằng class riêng `c-black400`; `.c-badge-icon` bị ép `min-width:50px`; markup luôn gắn `aria-hidden="true"` nên badge biến mất khỏi accessibility tree (22.2.12 đã bỏ, đổi sang role/tabindex có điều kiện).

**Files chạm:**

- `design-system/sd-components/sd-components.js` — viết lại `SdBadge` (3 type thật + `status` là alias, `_boolAttr()`, `effectiveColor`, `_accessibleName()`, keyboard handler); sửa bí danh vị trí trong `sdTooltipPosition()`.
- `design-system/core/styles/sd-tokens.css` — viết lại khối `sd-badge` theo SCSS thật; xoá `.c-badge-status`/`.c-status-icon`/`.c-round` (không còn ai sinh ra).
- `design-system/preview/components/badge.html` — SSOT: tab Preview dựng lại 6 section (icon mặc định, cờ boolean, icon có description/size, round, tag, tooltip+fontSet+click); tab Dev thay 3 section cũ bằng 1 bảng API đầy đủ + bảng số đo theo size.
- `design-system/preview/components/validation.html`, `tooltip.html`, `side-drawer.html` — call site và ví dụ trong code sample.
- `prototypes/cam-nang-phan-quyen/*.html` (7 trang) — `type="tag"` → `type="round"`.
- `design-system/components/sd-interactive.md`, `sd-layout.md`, `ai-instructions/generate-components.md`, `generate-skeletons.md`, `design-system/SD_MIGRATION_TODO.md`, `reviews/ds-mirror/PROTOTYPE-CSS-AUDIT.md` — bảng attribute theo API thật, ghi chú đổi nghĩa `tag`/`round`, ví dụ khớp preview.

### Changed — `sd-upload-file` mirror lại đầy đủ theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12 (đúng version `package.json` của portal-template). Lấy nguyên văn `upload-file.component.html`, SCSS và `.d.ts` từ `sourcesContent` của source map trong gói npm, không đọc trang render — xem `_memory/lessons.md` mục "Đối chiếu DS: tra đúng nguồn".

**Vấn đề:** Mirror cũ chỉ là một ô 50×50 tĩnh với 5 attribute (`label`, `maxSize`, `max`, `required`, `disabled`) và tự chế class riêng. Thư viện thật có 25 input, drag & drop, thumbnail ảnh kèm nút phóng to / xoá, hàng tài liệu có icon theo đuôi file, validate dung lượng và định dạng, overlay `+N` khi disabled, message lỗi `required`. Prototype dựng theo mirror cũ sẽ lệch hẳn Core UI, và markup không copy-paste được sang Angular.

**Giải pháp:**

- Dựng lại `sd-upload-file` với **đúng tên class DOM của thư viện** (`c-area-upload`, `c-area c-view`, `c-img-container`, `c-action`, `c-btn-remove`, `c-overlay-count`, `c-document-container`, `c-file-name`, `c-close`, `c-uploading`, `c-drag-placeholder`).
- Đủ input của portal kèm **đúng mặc định**: `type=file`, `max=10`, `maxOfImage=3`, `previewWidth/Height=50px`, `align=left`, `extensions=[]`. Mirror cũ không có mặc định nào trong số này.
- `description` tự sinh từ `extensions` + `maxSize` theo đúng 3 nhánh của thư viện, dùng nguyên chuỗi tiếng Việt trong `i18n` của gói.
- Tương tác thật: click / kéo thả chọn file, thumbnail ảnh, kéo thả đổi thứ tự, xoá qua `SdConfirmService`, cảnh báo qua `SdNotifyService`, mở gallery bằng `sd-modal` + `sd-preview-image`.
- **Không thêm attribute nào ngoài danh sách của thư viện.** Nạp file sẵn đi qua đúng contract `details` + `model` — cùng bài học "tooltip" trong `AGENTS.md`.

**Lệch có chủ ý** (ghi đủ trong `sd-form.md`): gallery dùng `sd-modal` + `sd-preview-image` thay `PreviewComponent`; nhãn hộp thoại xoá là "Bỏ qua" chứ không phải "Hủy" của thư viện (Rule 16); `scaleToPixel` nhận nhưng không nén ảnh; nhãn dùng `.sd-label-top` vì kit chưa có thẻ `sd-label`.

### New — `sd-preview-image` có setter `activeIndex`

**Vấn đề:** Component đã có getter `activeIndex` nhưng thiếu setter, nên không mở gallery đúng ảnh vừa bấm được.

**Giải pháp:** Thêm setter có kẹp biên và re-render, tương ứng `PreviewComponent.open(files, index)` của thư viện.

### New — 3 utility class còn thiếu

`.justify-content-center`, `.flex-shrink-0`, `.cursor-pointer` — markup của thư viện dùng nhưng `sd-tokens.css` chưa định nghĩa.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại `sd-upload-file`; thêm setter `activeIndex` cho `sd-preview-image`.
- `design-system/core/styles/sd-tokens.css` — block CSS đầy đủ cho `sd-upload-file` (kể cả icon theo đuôi file lấy nguyên của thư viện), 3 utility class mới.
- `design-system/preview/components/upload-file.html` — dựng lại trang preview: theo `type`, đã có file, disabled + overlay `+N`, lỗi `required`, `helperText`, `previewWidth/Height`, `align`; ba tab tài liệu viết lại.
- `design-system/components/sd-form.md` — bảng input/property/event/method đầy đủ + bảng "lệch có chủ ý".
- `_memory/lessons.md` — cách lấy nguồn chuẩn khi portal là SPA không fetch được.

**Còn treo, chưa xử trong đợt này:** `AGENTS.md` Rule 4 bắt dùng `mi-{size}` cho icon nhưng **không file CSS nào trong kit định nghĩa `.mi-16` / `.mi-18` / `.mi-24`** — các trang preview đang dùng mà không có tác dụng. `sd-upload-file` không phụ thuộc vào đó (icon được set size trong CSS của chính component), nên để riêng ra quyết định sau: thêm các class này sẽ đổi kích thước icon trên nhiều trang sẵn có.

### Changed — `sd-date` mirror lại đầy đủ theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12. Lấy nguyên văn `date.component.html`, `date.component.ts`, `date-input.util.ts` và `.d.ts` từ `sourcesContent` của source map trong gói npm đã tải sẵn từ đợt `sd-upload-file` — xem `_memory/lessons.md` mục "Đối chiếu DS: tra đúng nguồn". Chuỗi tiếng Việt lấy từ `fesm2022/sdcorejs-angular-i18n.mjs`.

**Vấn đề:** Mirror cũ là input `readonly` tĩnh, không gõ tay được, không có lịch chọn ngày, không validate `required`/`min`/`max`, không có `clearable`/`helperText`/`hideInlineError`, và bọc chế độ `viewed` trong thẻ `<sd-view>` chưa từng được `customElements.define`. Tài liệu (`sd-form.md`, preview) còn liệt kê nhầm attribute `readonly` — thư viện thật không có.

**Giải pháp:**

- Dựng lại `sd-date`: gõ tay tự chèn `/` khi đang nhập (`22081991` → `22/08/1991`, port nguyên xi `formatDateInput`/`getCaretPosition` từ `date-input.util.ts`), model chỉ chốt lúc blur (parse chặt tay `dd/MM/yyyy` — từ chối `31/02`, năm thiếu chữ số) hoặc lúc chọn ngày trên lịch.
- Thêm lịch popup single-select, **dùng lại nguyên `.form-field-datepicker*`** đã có trong `components.css` (cùng bộ `sd-chip-calendar` dùng) — không viết CSS lịch mới, đúng Rule 1.
- Đủ input còn thiếu: `min`/`max` (nhận canonical hoặc literal `"TODAY"`, đúng `#parseDateBoundary` của thư viện), `clearable`, `helperText`, `hideInlineError`, `autoId`, `name`. Validate `required` + khoảng `min`/`max`, đúng chuỗi tiếng Việt gốc.
- Sửa lỗi chế độ `viewed`: bỏ thẻ `<sd-view>` chết, render thẳng `.sd-view-mode` — cùng pattern các component khác của kit.
- **Bỏ có chủ ý** thông báo "Sai định dạng" của thư viện: theo dõi logic `onBlur()` trong `date.component.ts` thì lỗi này luôn bị chính `onBlur` xoá trước khi `touched` bật lên `true`, nên không bao giờ hiển thị được trên UI thật — mirror không tái tạo một trạng thái không quan sát được.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại toàn bộ `SdDate` (không đụng `SdDatetime`).
- `design-system/core/styles/sd-tokens.css` — thêm `.sd-error-text` (class chung, tái dùng được cho input khác) + CSS riêng cho nút suffix/xoá/icon lỗi của `sd-date`.
- `design-system/preview/components/date.html` — thêm section Required, Min/Max, Clearable & helperText, Kích thước & Disabled; bảng Attributes/Events/Methods trong tab Dev viết lại đầy đủ, bỏ attribute `readonly` sai.
- `design-system/components/sd-form.md` — viết lại toàn bộ mục `sd-date`: bảng attribute/property/event/method đầy đủ + bảng "lệch có chủ ý".

### Changed — `sd-datetime` mirror lại đầy đủ theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12. Lấy nguyên văn `datetime.component.html` + `datetime.component.ts` từ `sourcesContent` của source map trong gói npm đã tải sẵn; chuỗi tiếng Việt từ `fesm2022/sdcorejs-angular-i18n.mjs`.

**Vấn đề:** Mirror cũ là input `readonly` tĩnh với icon `event`, không gõ tay được, không có popup chọn ngày+giờ, không validate `required`/`min`/`max`, không `clearable`/`helperText`/`hideInlineError`/`showSeconds`, và bọc `viewed` trong thẻ `<sd-view>` chưa `define`. Tài liệu (`sd-form.md`, preview) còn liệt kê nhầm attribute `readonly`.

**Giải pháp:**

- Dựng lại `sd-datetime`: gõ tay `dd/MM/yyyy HH:mm` (parse chặt cả biến thể `:ss`, đúng `parseFirstValid` của thư viện), commit lúc blur/Enter; gõ sai định dạng → báo "Sai định dạng" (ở datetime lỗi này hiển thị được vì `onConfirmInput` bật `touched` cùng lúc set lỗi — khác `sd-date`).
- Popup **draft-then-apply** đúng thư viện: 2 tab **Ngày** (lịch tháng) + **Giờ** (đồng hồ 24h — vòng ngoài 1–12, vòng trong 13–23/00, chọn giờ xong tự sang phút), panel trái tóm tắt năm/ngày/giờ (segment giờ:phút bấm được), footer **Bây giờ / Bỏ qua / Xác nhận**. Chọn trong popup chỉ đổi draft, bấm **Xác nhận** mới ghi model.
- **Dùng lại nguyên** bộ CSS `.form-field-datetime*` + `.form-field-timepicker*` + `.form-field-datepicker*` đã có sẵn trong `components.css` — không viết CSS popup mới, đúng Rule 1. Cụm nút footer dùng `sd-button` đúng Rule 0b/17 (Xác nhận `fill`, Bây giờ/Bỏ qua `link`), nhãn "Hủy" đổi "Bỏ qua" (Rule 16).
- Đủ input còn thiếu: `min`/`max`(+`minDate`/`maxDate`), `clearable`, `helperText`, `hideInlineError`, `showSeconds`, `autoId`, `name`. Sửa lỗi `viewed`: bỏ thẻ `<sd-view>` chết, render thẳng `.sd-view-mode`.
- Không đụng các component khác; tái dùng helper của `sd-date` trong cùng IIFE (`sdDatePad`, `SD_DATE_MONTHS_VI`).
- Icon nút mở picker để **`today`** (giống `sd-date` và đúng thư viện thật — `<sd-icon name="today">`), không phải `event` — cho hai component nhất quán.
- **Fix (nguyên nhân thật):** khối CSS `sd-datetime` bị hỏng bởi chính comment mở đầu — dòng `.form-field-datetime*/.form-field-timepicker*/...` chứa `*/` giữa câu, khiến CSS hiểu nhầm là **kết thúc comment sớm**, biến phần chữ tiếng Việt còn lại thành "CSS" vô nghĩa và làm hỏng luôn rule `.sd-date-suffix-btn`/`.sd-date-clear-btn` phía sau — icon rơi về mặc định `<button>` của trình duyệt (khung viền + nền xám), trong khi `sd-date` (comment không có lỗi này) vẫn đúng. Đã viết lại comment không còn `*/` giữa câu; đồng thời vẫn giữ thêm `appearance`/`-webkit-appearance`/`-moz-appearance: none` cho chắc trên mọi trình duyệt.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại toàn bộ `SdDatetime`.
- `design-system/core/styles/sd-tokens.css` — CSS riêng cho nút suffix/xoá/icon lỗi + segment giờ:phút của `sd-datetime` (popup tái dùng CSS sẵn có).
- `design-system/preview/components/datetime.html` — thêm section Required, Min/Max, Clearable·helperText·showSeconds, Kích thước & Disabled; bảng Attributes/Events/Methods viết lại, bỏ `readonly` sai.
- `design-system/components/sd-form.md` — viết lại mục `sd-datetime` đầy đủ + bảng "lệch có chủ ý".

### Changed — `sd-input-number` mirror lại đầy đủ theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12. Lấy nguyên văn `input-number.component.html` + `input-number.component.ts` từ `sourcesContent` của source map trong gói npm đã tải sẵn; xác nhận `format` mặc định thật (`'1.234.567,89'`) qua `src/app/configurations/portal-config.ts` của `portal-template` (git clone), không đoán từ `.ts` trần vì đó chỉ là fallback quốc tế của thư viện.

**Vấn đề:** Mirror cũ chỉ tự chèn dấu phân cách hàng nghìn lúc gõ, không có `precision`/`format`/`type`/`min`/`max` thật, không validate `required`/`min`/`max`, không có `clearable`/`helperText`/`hideInlineError`, không xử lý paste, và bọc chế độ `viewed` trong thẻ `<sd-view>` chưa từng được `customElements.define`.

**Giải pháp:**

- Dựng lại `sd-input-number`: model luôn là số thô (dấu chấm thập phân) bất kể `format` hiển thị; `format` hỗ trợ `1.234.567,89` (mặc định, VN) và `1,234,567.89` (quốc tế); `precision` (mặc định `3`, đúng thư viện) chỉ chặn ký tự ở tầng `keydown` theo regex mirror `regexPattern`, **không** làm tròn/đệm giá trị đã set qua `value` — quyết định đổi mặc định `0→3` đã hỏi và được Builder chốt, xác minh không phá 17/22 chỗ dùng cũ vì `precision` không tác động hiển thị tĩnh.
- Gõ tay tự chèn/giữ dấu phân cách hàng nghìn khi đang nhập (không commit model, chỉ format lại text); paste thử ungroup theo cả hai kiểu phân cách để nhận diện số dán từ nguồn khác định dạng; commit model thật lúc blur.
- Đủ input còn thiếu: `type` (`positive`/`negative`), `min`/`max`, `clearable`, `helperText`, `hideInlineError`, `autoId`, `name`. Validate `required`/`min`/`max` đúng chuỗi tiếng Việt gốc.
- Sửa lỗi chế độ `viewed`: bỏ thẻ `<sd-view>` chết, render thẳng `.sd-view-mode` — cùng pattern các component khác của kit.
- CSS nút xoá/icon lỗi **dùng chung** một khối với `sd-date`/`sd-datetime` (đã consolidate 2 block gần trùng thành 1, mở rộng selector thêm `sd-input-number`) thay vì viết block CSS thứ ba gần trùng — đúng Rule 1, và tránh lặp lại bẫy comment `*/` giữa câu vừa vá ở mục `sd-datetime` trên.

**Fix bổ sung sau khi Builder rà lại so với Portal (cùng đợt, chưa tăng version):**

- **Thiếu hẳn suffix** (`<ng-template sdSuffixDef>` của thư viện thật — trang demo chính thức của Core UI có cả một control "suffix" riêng, minh hoạ 2 kiểu: text đơn vị như "VNĐ" hoặc icon). Kit vanilla JS không có content projection nên mirror bằng 2 attribute tĩnh mới: `suffix` (text) và `suffixIcon` (icon) — luôn nằm bên phải cùng, sau cả nút xoá/icon lỗi, đúng thứ tự `matSuffix` trong `input-number.component.html` thật. CSS mới `.sd-input-suffix-text`/`.sd-input-suffix-icon`, đặt tên chung (không phải `sd-date-*`) để input khác sau này tái dùng được.
- **Bug gõ số bị chặn im lặng từ chữ số thứ 5 trở đi**: phát hiện qua Playwright khi verify — gõ "12345" chỉ ra được "1.234" rồi đứng im. Nguyên nhân: `_onKeydown` build chuỗi "sắp gõ" trực tiếp trên giá trị ĐÃ CÓ dấu phân cách hàng nghìn (do `_onInputEvent` tự chèn sau mỗi phím trước đó), nên số mới làm một nhóm hàng nghìn dư 1 chữ số (`"2345"` thay vì đúng 3 chữ số/nhóm) → regex fail → `preventDefault()` chặn luôn phím đó và mọi phím sau. Sửa bằng đúng logic thật (`#checkValue` trong `.ts`): khi phím kế tiếp là chữ số và giá trị hiện tại đã khớp regex (đã ở dạng group hợp lệ), bỏ dấu phân cách hàng nghìn ra khỏi chuỗi trước khi test lại.
- **Dán (paste) không kiểm tra grouping đúng-3-chữ-số**: cách cũ chỉ "bỏ dấu rồi `Number()`", nên một chuỗi nhóm sai (vd dán `"9.999,50"` — đang cố đọc theo quy ước quốc tế) vẫn "parse được" thành số sai nghĩa (`9.99950`) thay vì bị từ chối hoặc đọc đúng theo quy ước còn lại. Viết lại theo đúng `#normalizeClipboard` thật: thử lần lượt quy ước riêng của `format` rồi quy ước ngược lại, mỗi lần validate CẢ CỤM bằng regex nhóm-đúng-3-chữ-số; không khớp ở cả hai thì bỏ qua paste (không chèn gì) — đúng hành vi thật. Có cắt phần thập phân dư theo `precision` trên chuỗi (không làm tròn nhị phân), mirror đúng bước cắt trong `onPaste` gốc.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại toàn bộ `SdInputNumber` (không đụng `SdSwitch` hay component khác); thêm `suffix`/`suffixIcon`; sửa `_onKeydown` (bug chặn phím) và viết lại `_onPaste` + hàm mới `sdNumNormalizeClipboard` (bug paste sai grouping).
- `design-system/core/styles/sd-tokens.css` — gộp CSS nút xoá/icon lỗi của `sd-date` + `sd-datetime` thành 1 khối dùng chung, mở rộng thêm `sd-input-number .sd-date-clear-btn` / `.sd-date-error-icon`; thêm mới `.sd-input-suffix-text` / `.sd-input-suffix-icon`.
- `design-system/preview/components/input-number.html` — dựng lại toàn bộ: thêm section Required, Min/Max, Precision (giải thích rõ không làm tròn giá trị có sẵn), Format·Type, Suffix, Clearable·helperText, Kích thước & Disabled; bảng Attributes/Events/Methods viết lại đầy đủ.
- `design-system/components/sd-form.md` — viết lại toàn bộ mục `sd-input-number`: bảng attribute/property/event/method đầy đủ (kể cả `suffix`/`suffixIcon`) + bảng "lệch có chủ ý", sửa lại default `precision` từ `0` thành `3`.

**Đã verify bằng Playwright (headless Chromium)** trên chính trang preview thật (không phải trang test rời): gõ tay tạo nhóm hàng nghìn liên tục 7 chữ số, `precision` chặn đúng số chữ số thập phân dư, lỗi `min`/`max`/`required` hiện đúng khi blur, nút xoá hoạt động, paste chuẩn hoá đúng cả 2 quy ước và từ chối chuỗi nhóm sai, chế độ `viewed` không còn `<sd-view>` chết, suffix text/icon hiện đúng vị trí + đổi màu khi `disabled`. Regression trên toàn bộ 8 trang preview/prototype đang dùng `sd-input-number` (kể cả 17 chỗ không set `precision`) — 0 lỗi console, hiển thị không đổi.

### Changed — `sd-chip` mirror lại đầy đủ theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12. Lấy nguyên văn `chip.component.ts/html` + `removable-chip.pipe.ts` từ `sourcesContent` của source map trong gói npm đã tải sẵn; đối chiếu thêm với `.d.ts` (`sdcorejs-angular-forms-chip.d.ts`) để rà đủ input/method public, và trang demo thật của portal-template (`chip.component.html`) để không lặp lại bài học "bỏ sót feature được minh hoạ trên demo" của `sd-input-number` (suffix) — lần này trang demo không có bất ngờ nào, khớp đúng danh sách input trong `.ts`.

**Vấn đề (đã dẫm phải với input-number, rà kỹ lần này để không lặp lại):**

- **`min`/`max` bị hiểu sai là rào chặn cứng**: bản cũ không cho xoá chip xuống dưới `min`, và im lặng bỏ qua khi thêm quá `max`. Đọc kỹ `.ts` thật thì `min`/`max` bên thư viện **chỉ là `Validators.minLength`/`maxLength`** — thuần hiển thị lỗi, không hề chặn `#add`/`#remove`. Đã sửa: luôn cho thêm/xoá, chỉ tính lỗi hiển thị khi blur.
- **`removable` hoàn toàn không có tác dụng**: nút xoá luôn hiện trên mọi chip bất kể attribute — tài liệu cũ còn ghi chú "portal không đọc được mặc định nên mirror giả định". Đọc `.d.ts` thì `removable` mặc định `true`, nhận boolean hoặc callback; đã mirror đúng phần boolean (ẩn hết nút xoá khi `removable="false"`).
- **Thiếu hẳn**: `addable` (chặn thêm chip mới nhưng vẫn xoá trắng ô nhập khi Enter — đúng `#add` thật luôn `setValue('')` ở cuối bất kể có thêm được hay không), `viewed` (chế độ xem tĩnh — trước đây không có, giá trị luôn hiện dạng ô nhập tương tác), `required`/`min`/`max` không có thông báo lỗi nào cả (im lặng), `hideInlineError`, `autoId`, `name`.
- **Label dùng `.sd-label-top` tĩnh** thay vì floating `.sd-label` như mọi input khác trong kit (sd-input mode mặc định là "floating") — không nhất quán với phần còn lại của DS đã mirror trong đợt này.

**Giải pháp:**

- Dựng lại `sd-chip` theo đúng `.ts` thật: `#add`/`#remove` không còn bị `min`/`max` chặn; `errorMessage` tính đúng thứ tự `required` → `minlength` → `maxlength`, dùng nguyên chuỗi tiếng Việt `core.form.chip.*` từ i18n gốc.
- `removable` (boolean, mặc định `true`) ẩn/hiện đúng nút xoá; `addable` (boolean, mặc định `true`) mirror đúng hành vi "vẫn xoá trắng ô nhập, không tạo chip" khi tắt.
- Thêm `viewed` (static `.sd-view-mode`, giá trị nối bằng ", "), `hideInlineError` (icon đỏ + tooltip dùng `data-sd-tooltip` chung của kit), `autoId` → `data-autoId="forms-chip-{autoId}"`, đủ bộ `data-disabled/invalid/empty/value/count/required/error-message` trên `<input>` như `.d.ts` khai báo (`dataCount`, `dataErrorMessage`...).
- Đổi label sang floating `.sd-label` (tái dùng CSS `.sd-form-field .sd-label` có sẵn — không viết CSS label mới) cho nhất quán với `sd-input`/`sd-date`/`sd-input-number`.
- Mirror timing thật của focus/blur/refocus (`#onFocus`/`#onBlur` 150ms cancel-window, `#focus` 100ms refocus sau khi thêm/xoá) — giữ đúng để tránh chớp lỗi "touched" khi bấm nút xoá trên chip.
- Method `focus()` public (trước đây không có).

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại toàn bộ `SdChip` (không đụng `SdSwitch` ở ngay phía trên hay `SdChipCalendar` ở ngay phía dưới).
- `design-system/core/styles/sd-tokens.css` — mở rộng khối `.sd-date-error-icon` dùng chung thêm `sd-chip`; không cần CSS mới cho label (tái dùng `.sd-form-field .sd-label` có sẵn) hay disabled (tái dùng `.sd-form-field.sd-disabled` với `pointer-events:none` có sẵn).
- `design-system/preview/components/chip.html` — dựng lại toàn bộ: section Required, Min/Max (giải thích rõ không chặn thao tác), Removable·Addable, Kích thước·Disabled·Viewed; bảng Attributes/Events/Methods viết lại đầy đủ.
- `design-system/components/sd-form.md` — viết lại toàn bộ mục `sd-chip`: bảng attribute/property/event/method đầy đủ + bảng "lệch có chủ ý", sửa mô tả `min`/`max` từ "chặn" thành "chỉ báo lỗi".

**Đã verify bằng Playwright**: thêm/xoá chip qua Enter và dấu phẩy, chặn trùng giá trị, `removable="false"` ẩn đúng mọi nút xoá, `addable="false"` xoá trắng ô nhập nhưng không tạo chip, lỗi `required`/`min`/`max` hiện đúng sau blur **và xác nhận thêm/xoá vẫn được phép** dù đang ngoài khoảng min/max, `hideInlineError` chuyển đúng sang icon+tooltip, `viewed` hiện đúng danh sách nối bằng ", " không còn wrapper chết, `disabled` khoá toàn bộ tương tác qua `pointer-events:none` có sẵn. Gặp một race điều kiện trong lúc test (blur ngay trong cửa sổ 100ms refocus nội bộ sau khi Enter sẽ bị huỷ bởi refocus) — xác nhận đây là hành vi thật của thư viện (cùng cơ chế timer 100ms/150ms), không phải bug kit, đã ghi vào `_memory/lessons.md`.

### Changed — `sd-chip-calendar` mirror lại đầy đủ theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12. Lấy nguyên văn `chip-calendar.component.ts/html` từ `sourcesContent` của source map trong gói npm đã tải sẵn; đối chiếu `.d.ts` (`sdcorejs-angular-forms-chip-calendar.d.ts`) để rà đủ input/method public, và trang demo thật của portal-template (`chip-calendar.component.html`) — demo chỉ show `label/size/required/min/max/disabled`, không có bất ngờ nào kiểu suffix của `sd-input-number`.

**Vấn đề (áp lại đúng bài học vừa rút ra từ `sd-chip`, rà kỹ để không lặp lại):**

- **`min`/`max` bị hiểu sai là rào chặn cứng** — giống hệt lỗi vừa sửa ở `sd-chip`: bản cũ không cho xoá ngày xuống dưới `min` (`_removeAt` có `if (this._values.length <= min) return`), và im lặng bỏ qua khi chọn thêm quá `max` (`_addDate` có `if (this._values.length >= max) return`). Đọc `.ts` thật xác nhận lại đúng pattern: `min`/`max` chỉ nạp vào `computed<ValidatorFn[]>` qua `Validators.minLength`/`maxLength`, không hề được tham chiếu bên trong `#selectDate`/`#remove`.
- **Thiếu hẳn hành vi toggle**: bấm lại một ngày **đã chọn** trong lịch trước đây là no-op (`if (this._values.indexOf(value) !== -1) return;`). Thư viện thật (`#selectDate`) luôn toggle: `values.includes(value) ? values.filter(...) : [...values, value]` — bấm lại ngày đã chọn phải **bỏ chọn**, không phải không làm gì. Đây là lỗi hành vi thật (không phải chỉ thiếu feature) — nếu không đọc kỹ `.ts` sẽ không phát hiện được vì UI cũ trông vẫn "hoạt động bình thường".
- **`removable` hoàn toàn không có tác dụng**: nút xoá luôn hiện trên mọi chip.
- **Không có thông báo lỗi nào** cho `required`/`min`/`max` — im lặng hoàn toàn, không có khái niệm "touched" nào được theo dõi.
- **Thiếu**: `hideInlineError`, `viewed`, `autoId`, `name`, `placeholder` thật (bản cũ hardcode chữ "Chọn ngày" thay vì đọc attribute).
- **Label dùng `.sd-label-top` tĩnh** thay vì floating `.sd-label` — cùng lỗi thiếu nhất quán nội bộ vừa sửa ở `sd-chip`.
- **Xác nhận không thêm** (đối chiếu `.d.ts` để tránh bịa API, đúng cảnh báo Rule 0 trong `AGENTS.md`): `addable` — component này **không có** đường gõ tay để thêm giá trị (input `readonly`, chỉ chọn qua lịch), nên thư viện thật không có input này; và `focus()` — **không** nằm trong danh sách method public của `.d.ts` (khác `sd-chip` có `focus()` public), nên không expose làm method tài liệu hoá.

**Giải pháp:**

- Dựng lại `sd-chip-calendar` theo đúng `.ts` thật: `_removeAt`/`_selectDate` không còn bị `min`/`max` chặn; `_selectDate` toggle đúng (đã chọn → bỏ, chưa chọn → thêm); `errorMessage` tính đúng thứ tự `required` → `minlength` → `maxlength`, dùng nguyên chuỗi tiếng Việt `core.form.chip-calendar.*` từ i18n gốc (khớp verbatim với `sd-chip`, chỉ khác namespace).
- "Touched" mirror đúng `#closeCalendar` thật: đóng lịch (bấm ra ngoài, Esc, hoặc bấm lại vào field) mới bật cờ hiển thị lỗi — không gắn vào blur input trực tiếp vì input `readonly` không có đường gõ tay riêng để tự nhiên blur.
- `removable` (boolean, mặc định `true`) ẩn/hiện đúng nút xoá trên chip — không ảnh hưởng đường bỏ chọn qua lịch (đúng thật: cả hai đường đều gọi chung một hàm cập nhật giá trị).
- Thêm `viewed` (static `.sd-view-mode`), `hideInlineError` (icon đỏ + tooltip dùng `data-sd-tooltip` chung của kit), `autoId` → `data-autoId="forms-chip-{autoId}"`, `placeholder` đọc từ attribute thật (fallback `label`, đúng `.html` thật `[placeholder]="placeholder() || _label"`), đủ bộ `data-disabled/invalid/empty/value/count/required/error-message` trên `<input readonly>` như `.d.ts` khai báo.
- Đổi label sang floating `.sd-label` (tái dùng CSS `.sd-form-field .sd-label` có sẵn).
- Tách một hàm `_syncFieldUi()` cập nhật chip/lỗi/data-* mà **không đụng tới popup lịch đang mở** — vì `sd-chip-calendar` (khác `sd-chip`) có trạng thái popup (tháng đang xem, đang mở/đóng) cần giữ nguyên trong lúc người dùng chọn nhiều ngày liên tiếp; chỉ khi lịch đóng lại mới cho phép full re-render.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại toàn bộ `SdChipCalendar` (không đụng `SdChip` ở ngay phía trên hay `SdBadge` ở ngay phía dưới).
- `design-system/core/styles/sd-tokens.css` — mở rộng khối `.sd-date-error-icon` dùng chung thêm `sd-chip-calendar`; thay khối CSS `.sd-cc-placeholder` (span tĩnh cũ) bằng `.sd-chip-input` cho `sd-chip-calendar` (input `readonly` thật, theo đúng pattern `sd-chip` đã có).
- `design-system/preview/components/chip-calendar.html` — dựng lại toàn bộ: section Normal, Required, Min/Max (giải thích rõ không chặn + demo toggle bỏ chọn gây lỗi), Removable, Kích thước·Viewed; bảng Attributes/Events viết lại đầy đủ, không liệt kê `addable`/`focus()`.
- `design-system/components/sd-form.md` — viết lại toàn bộ mục `sd-chip-calendar`: bảng attribute/property/event đầy đủ + bảng "lệch có chủ ý", sửa mô tả `min`/`max` từ "chặn" thành "chỉ báo lỗi", nêu rõ không có `addable`/`focus()` public.

**Đã verify bằng Playwright**: bấm chọn ngày trong lịch tạo chip đúng; **bấm lại đúng ngày đó bỏ chọn được** (toggle — trọng tâm sửa lỗi lần này); `removable="false"` ẩn đúng nút xoá trên chip nhưng vẫn bỏ chọn được qua lịch; lỗi `required`/`min`/`max` hiện đúng sau khi đóng lịch **và xác nhận chọn/bỏ chọn vẫn được phép** dù đang ngoài khoảng min/max; `hideInlineError` chuyển đúng sang icon+tooltip; `viewed` hiện đúng danh sách nối bằng ", "; `disabled` khoá toàn bộ tương tác (không mở được lịch, không xoá được chip); popup lịch giữ nguyên tháng đang xem và không tự đóng khi chọn nhiều ngày liên tiếp. Không phát sinh lesson mới — hai lesson vừa ghi cho `sd-chip` (min/max-là-validator, timer-race khi test) áp dụng lại nguyên vẹn cho component này.

### Fix — `sd-chip` và `sd-chip-calendar`: label chồng chữ lên placeholder khi field rỗng

**Vấn đề (Builder phát hiện qua ảnh chụp màn hình, không phải lỗi phát hiện qua Playwright):** khi một field có cả `label` và `placeholder` khác chữ nhau, lúc field rỗng và chưa focus, chữ label (đang ở vị trí "nghỉ" chồng lên input) và chữ placeholder gốc của `<input>` **cùng hiển thị chồng lên nhau tại một chỗ**, tạo ra chữ lem nhem đọc không nổi (ví dụ "Không có giá trị" chồng "Nhập tag..." thành một chuỗi ký tự rối). Bug có sẵn ở CSS chung `.sd-form-field`, không phải lỗi riêng của `sd-chip`/`sd-chip-calendar`.

**Nguyên nhân:** `sd-tokens.css` đã có sẵn rule xử lý đúng vấn đề này — comment ghi rõ "Hide placeholder only when a floating label exists (to avoid double-text in resting state)" — nhưng selector chỉ nhắm `.sd-input::placeholder` (dùng bởi `sd-input`/`sd-textarea`...), **không bao gồm `.sd-chip-input::placeholder`** mà `sd-chip` và `sd-chip-calendar` dùng. Rule này được viết từ trước, còn `sd-chip`/`sd-chip-calendar` mới đổi sang cùng convention label nổi (floating `.sd-label`) trong đúng đợt update này — nên bị lọt, không có trong danh sách nghi ngờ ban đầu vì cả hai trang preview cũ đều không có test case nào set `label` và `placeholder` khác chữ nhau đồng thời trên field rỗng để lộ ra.

**Giải pháp:** Mở rộng selector — thêm `.sd-chip-input::placeholder` vào cùng rule ẩn placeholder khi field rỗng/chưa focus và đã có label nổi. Không viết CSS mới, chỉ nối thêm một selector vào rule sẵn có (đúng Rule 1).

**Files chạm:**
- `design-system/core/styles/sd-tokens.css` — mở rộng rule `.sd-form-field:not(:focus-within):not(.sd-has-value):has(.sd-label) .sd-input::placeholder` thêm `.sd-chip-input::placeholder`.

**Đã verify:** chụp lại cả hai field từng bị lỗi ("Không có giá trị" ở `sd-chip`, "Placeholder tuỳ chỉnh" ở `sd-chip-calendar`) — chữ hiện rõ ràng, không còn chồng; chạy lại toàn bộ 27 assertion Playwright của `sd-chip-calendar` và regression trên `sd-chip`/`sd-date`/`sd-datetime`/`sd-input-number` — không lỗi.

### Changed — `sd-input`/`sd-select` mirror phần Form/Validation & hideInlineError theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12 (`input.component.ts/html`, `select.component.ts/html` — lấy nguyên văn từ `sourcesContent` của source map trong gói npm đã tải sẵn) + **`@sdcorejs/utils` v1.1.4** (gói phụ thuộc riêng, `npm pack` lần đầu trong đợt này — hosts bảng `ValidationPatternType`/`VALIDATION_PATTERNS` và `StringUtilities.REGEX_*` mà `sd-input` dùng cho shortcut `pattern`). Đối chiếu thêm trang demo thật của portal-template (`form/validation` — `validation.component.ts/html`) để biết chính xác phạm vi tính năng cần mirror, không suy đoán từ `.d.ts` không thôi.

**Vấn đề:** `sd-input`/`sd-select` trong kit trước đợt này **hoàn toàn không có cơ chế validation nào** — không `required`-error, không `pattern`, không `minlength`/`maxlength`, không `hideInlineError`, không theo dõi touched/dirty. Đây là khoảng trống lớn nhất từ đầu tới giờ vì cả hai đều là component nền tảng (Nhóm A) dùng khắp prototype, khác các lần trước chỉ sửa một component đơn lẻ.

**Giải pháp:**

- **`sd-input`** — dựng lại đúng `#errorMessage`/`#validators` thật:
  - Precedence lỗi: `required` → `maxlength` → `pattern`. `minlength` **có** đăng ký validator (viền đỏ khi ngắn hơn) nhưng **không bao giờ có message riêng** — mirror đúng thật: `errorMessage()` thật không có nhánh nào đọc `errors['minlength']`. Lệch có chủ ý, không phải thiếu sót.
  - Cổng hiển thị: `control.invalid && (control.touched || control.dirty)` — **touched HOẶC dirty**, khác hẳn nhóm `sd-chip`/`sd-date`/`sd-chip-calendar` (chỉ touched). Gõ sai định dạng là thấy lỗi ngay, không cần blur.
  - `pattern` nhận regex string thô HOẶC tên `ValidationPatternType` có sẵn (tra bảng đủ **21 loại** mirror nguyên `VALIDATION_PATTERNS` của `@sdcorejs/utils`: EMAIL, PHONE, VN_PHONE, VN_ID, PASSPORT, VN_ID_OR_PASSPORT, TIME, URL, DOMAIN, IPV4, IPV6, IMAGE_URL, SLUG, NUMBER, INTEGER, DECIMAL, POSITIVE_NUMBER, UUID, CODE_16, CODE_32, HEX_COLOR, BASE64) — cộng `LEGACY_PATTERN_ALIAS` cho 3 tên cũ portal-template hay dùng (`PHONE_VN`→`VN_PHONE`, `IDVN`→`VN_ID`, `IDVN_OR_PASSPORT`→`VN_ID_OR_PASSPORT`). `patternErrorMessage` custom luôn thắng message tự tra.
  - `onBlur` trim khoảng trắng đầu/cuối — mirror thật.
  - Xử lý kỹ thuật quan trọng: cập nhật lỗi/viền đỏ theo từng keystroke qua một hàm `_updateValidationUI()` **không rebuild toàn bộ `innerHTML`** — chỉ toggle class + thêm/bớt icon/text lỗi, giữ nguyên `<input>` DOM để không mất con trỏ đang gõ giữa chừng (khác `sd-chip`, vốn re-render toàn bộ mỗi lần đổi vì không có vấn đề con trỏ do input luôn bị xoá trắng sau mỗi token).
- **`sd-select`** — chỉ mirror đúng phần `errorMessage()` thật liên quan đến lỗi user tự gây ra: nhánh `required` (2 nhánh còn lại — `customValidator`, `inlineError` — set từ ngoài, không thuộc phạm vi đợt này). Cổng hiển thị **chỉ touched** (không có "dirty" vì đây là control kiểu chọn, không gõ tự do) — `touched` được set khi dropdown đã mở rồi đóng lại (bấm chọn ở single-select, hoặc bấm ra ngoài), có guard `wasOpen` tránh đánh dấu touched sai khi bấm ra ngoài lúc dropdown vốn đã đóng (áp lại đúng lesson `_closeCalendar` guard từ `sd-chip-calendar`).
- Cả hai: thêm `hideInlineError` (icon lỗi đỏ + tooltip dùng `data-sd-tooltip` chung của kit, giống `sd-chip`/`sd-date`).

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại toàn bộ `SdInput` và `SdSelect` (không đụng `SdBadge` ngay trên hay `SdTextarea` ngay dưới).
- `design-system/core/styles/sd-tokens.css` — mở rộng khối `.sd-date-error-icon` dùng chung thêm `sd-input`, `sd-select`.
- `design-system/preview/components/validation.html` — **trang mới**, mirror 3 section của portal (`Validation cơ bản`, `So sánh trong cell table`, `ValidationPatternType có sẵn`) + mã nguồn mẫu; có nút Validate/Reset mô phỏng `FormGroup.markAllAsTouched()`/`reset()` (harness demo-only, đọc thẳng field nội bộ `_touched`/`_render`, không phải public API thật). Thêm vào `shared-nav.js` (group Form) và card ở `preview/index.html`.
- `design-system/preview/components/input.html` — thêm section Required & lỗi, Pattern, hideInlineError; sửa lại bảng Attributes/Events ở tab Dev cho đúng thật (bảng cũ có `error`/`hint`/`readonly` là thuộc tính **không tồn tại** trong implementation — dọn theo "rà soát kỹ").
- `design-system/preview/components/select.html` — thêm section Required & hideInlineError; cập nhật bảng Attributes.
- `design-system/components/sd-form.md` — viết lại mục `sd-input`/`sd-select`: bảng attribute đầy đủ + bảng "lệch có chủ ý/ngoài phạm vi".

**Phạm vi cố ý bỏ qua đợt này** (đã ghi rõ trong `sd-form.md` và trang `validation.html`, không phải thiếu sót): `sd-input` — mask, clearable, hyperlink, appearance, floatLabel, `type` (luôn text), `viewed="inline"`, `validator` (async custom), `inlineError`, `blurOnEnter`, `readonly`; `sd-select` — `customValidator`, `inlineError`, `autoId`, `name`, `appearance`, `floatLabel`, `form`, `hyperlink`, `viewed="inline"`, `showSelectAll`, `clearable`, footer actions, `SdSearch` lazy-load. Tất cả nằm ngoài phạm vi trang demo `form/validation` của portal.

**Đã verify bằng Playwright** (22 assertion, `test-validation.mjs`): lỗi `required` của `sd-input` hiện ngay khi đang gõ (dirty, không cần blur); `pattern` regex tùy chỉnh + `patternErrorMessage` custom; `minlength` làm invalid nhưng **không** hiện message; `maxlength` hiện đúng message có nội suy `{max}`; `pattern` shortcut `EMAIL`/`TIME` tự tra đúng regex + message tiếng Việt; alias cũ `PHONE_VN` trỏ đúng sang `VN_PHONE`; `hideInlineError` chuyển đúng icon+tooltip cho cả `sd-input` và `sd-select`; con trỏ gõ **không bị nhảy** giữa chừng (xác nhận không rebuild `innerHTML` mỗi keystroke); `sd-select` required chỉ hiện lỗi sau khi đã mở rồi đóng dropdown (mở lần đầu chưa hiện ngay), chọn item xoá lỗi; nút Validate/Reset harness hoạt động đúng cả qua gọi hàm trực tiếp lẫn qua click DOM thật. Regression trên `index.html`, `input.html`, `select.html`, `chip.html`, `chip-calendar.html`, `date.html`, `datetime.html`, `input-number.html`, `textarea.html` — không phát sinh lỗi console/page mới.

### Changed — `sd-tab-group` thêm phần "Nhiều nhóm nội dung" (nhiều tab tràn hàng) theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12 — `.d.ts` (`sdcorejs-angular-components-tab.d.ts`, đã tải sẵn từ trước) xác nhận `SdTabGroup` bọc thẳng `MatTabGroup` của Angular Material (`protected matTabGroup: Signal<MatTabGroup | undefined>`). Trang demo `/pattern/tab-group/many` trên portal-template là SPA client-side route, `WebFetch` trực tiếp 404 (đã thử cả route con, route cha, và root — không có server-render fallback) — lấy nguồn thật từ repo `portal-template` đã clone sẵn trong máy, đọc nguyên văn `tab-group.component.ts`/`.html`.

**Vấn đề:** Mirror cũ dựng tab button trực tiếp là con của `.sd-tab-header`, không có bất kỳ cơ chế nào xử lý khi số tab vượt quá bề rộng khung chứa — 10 tab của biến thể "many" (Tổng quan, Thông tin liên hệ, Đơn hàng, Hợp đồng, Địa chỉ giao hàng, Công nợ, Thanh toán, Tài liệu, Lịch sử, Cấu hình) sẽ tràn ra ngoài khung mà không có cách nào bấm tới các tab bị che khuất. Đọc `.ts` xác nhận đây **không phải** input/output riêng của `SdTabGroup` (không có attribute nào điều khiển) mà là hành vi PAGINATION có sẵn của `MatTabHeader` thật — đi kèm bất kỳ số lượng tab nào một khi khung chứa không đủ rộng.

**Giải pháp:**

- Tái cấu trúc DOM header: tab button giờ nằm trong `.sd-tab-track` (bề rộng `max-content` để đo được overflow thật), bọc trong `.sd-tab-scroll` (viewport `overflow:hidden`, `min-width:0` vì là flex item — nếu không sẽ tự phình theo track thay vì cắt), và 2 nút `.sd-tab-pagination` (mũi tên trái/phải) hai bên — chỉ hiện khi `.sd-tab-header--scrollable` được gắn (tràn thật, không hiện cứng như một số thư viện tab khác).
- Cuộn bằng `transform: translateX()` trên track (không dùng scrollbar trình duyệt) — mirror đúng cơ chế MDC tab scroller: `_scrollStep()` cuộn theo từng mép tab (không phải khoảng pixel cố định), 2 nút tự disable ở hai đầu; `_scrollSelectedIntoView()` tự cuộn tab đang chọn vào tầm nhìn khi bị che khuất — kích hoạt cả khi bấm tab lẫn khi đổi `selectedIndex` bằng code, đúng hành vi Material thật.
- `ResizeObserver` mới (chưa có tiền lệ trong kit) theo dõi bề rộng khung chứa để tính lại overflow khi khung đổi bề rộng mà không phải do resize cửa sổ (sidebar thu gọn, splitter kéo...).
- Sửa 3 chỗ CSS có nguy cơ hồi quy do đổi DOM: gap của biến thể pills (chuyển từ `.sd-tab-header` sang `.sd-tab-track` vì header giờ chỉ còn 3 con là 2 nút + viewport); `stretchTabs` (thêm `.sd-tab-track { width: 100% }` đè `max-content` mặc định, nếu không track co khít nội dung sẽ không còn chỗ trống cho `flex:1` giãn ra); biến thể segmented (`max-width:100%` trên `.sd-tab-header` gốc, nếu không header `inline-flex` sẽ tự phình theo 10 tab mà không bao giờ kích hoạt overflow).
- Indicator (biến thể line) tính vị trí so với `.sd-tab-track` thay vì `.sd-tab-header` — track là phần tử mang transform cuộn nên hiệu số vị trí luôn đúng bất kể đang cuộn tới đâu.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — dựng lại toàn bộ `SdTab`/`SdTabGroup` (không đụng `SdSectionItem` ngay trên hay `SdStep`/`SdStepper` ngay dưới).
- `design-system/core/styles/sd-tokens.css` — thêm khối `.sd-tab-scroll`/`.sd-tab-track`/`.sd-tab-pagination`; `max-width:100%` trên `.sd-tab-header` gốc; di chuyển `gap` của pills sang `.sd-tab-track`; thêm `.sd-tab-group--stretch .sd-tab-track { width: 100% }`.
- `design-system/preview/components/tab-group.html` — thêm section "Nhiều nhóm nội dung (nhiều tab tràn hàng)" ở tab Preview (10 tab đúng nhãn + icon thật từ `tabIcon()` của portal, bọc trong khung 640px để lộ rõ nút cuộn); ghi chú hành vi pagination tự động vào mục "GHI CHÚ mirror" ở tab Dev.
- `design-system/components/sd-layout.md` — thêm ghi chú pagination/tràn hàng vào mục `sd-tab-group`.

**Đã verify bằng Playwright** (`test-tabgroup.mjs`, 22 assertion): header tự gắn `sd-tab-header--scrollable` khi 10 tab tràn khung 640px; 2 nút mũi tên chỉ hiện khi tràn, disable đúng ở hai đầu (trái lúc mới vào, phải sau khi cuộn hết); bấm mũi tên cuộn đúng theo mép tab; bấm thẳng vào tab cuối đang bị che (`Cấu hình`) tự cuộn vào tầm nhìn và chọn đúng; đổi `selectedindex` bằng code cũng tự cuộn đúng; indicator (line) vẫn định vị đúng theo track khi đang cuộn. Regression: 3 biến thể cũ (line 4 tab, pills 3 tab, segmented 3 tab) không bị gắn nhầm class tràn; `stretchTabs` vẫn chia đều 2 tab đúng như trước; sự kiện `sd-tab-change` demo cũ vẫn bắn đúng. Regression thêm trên 3 trang prototype khác có dùng `sd-tab-group` (`cam-nang-phan-quyen/tra-cuu-cam-nang-v2.html`, `sua-workitem.html`, `tao-workitem.html`, đều ít tab nên không kích hoạt overflow) — render không lỗi console/page. Chạy lại toàn bộ 22 assertion của `test-validation.mjs` (đợt trước) để chắc splice vào cùng file `sd-components.js` không đụng `SdInput`/`SdSelect` — không lỗi.

**Phạm vi cố ý bỏ qua đợt này** (chưa mirror, không thuộc phạm vi "nhiều tab tràn hàng"): các input khác của `SdTabGroup` thật theo `.d.ts` — `color`, `headerPosition`, `alignTabs`, `disableRipple`, `dynamicHeight`, `autoId` — đây là khoảng trống có từ trước, không phát sinh mới trong đợt này.

### Changed — `sd-table` sửa sort cột (bỏ multi-sort bịa) + cột `menu` thêm màu + sự kiện thật theo Portal

**Nguồn:** `@sdcorejs/angular` v22.2.12 — `.d.ts` (`sdcorejs-angular-components-table.d.ts`, đã tải sẵn từ trước, 1500+ dòng — đọc toàn bộ phần `SdTableOptionSort`, `SdTableFilterRequest`, `SdTableCommand`/`SdTableCommandChildren`, `SdTableOptionSelector`/`SdTableAction`) + `results-table.component.ts` (component demo dùng chung cho nhiều trang pattern/table, đọc để biết chính xác `groupedActions` — cờ bật biến thể "children" — dựng `command.commands[].children` và `selector.actions[].children` thế nào) + `@sdcorejs/utils` (`Order` type — `{ field, direction }`, không phải mảng).

**Vấn đề (2 lỗi độc lập, phát hiện qua đọc kỹ `.d.ts` — đúng lesson "rà soát kỹ" của kit):**

- **Sort bịa multi-column:** Mirror cũ cho shift+click cộng dồn sort nhiều cột cùng lúc, hiện badge số thứ tự ưu tiên (`c-th-sort-badge`). Đọc `.d.ts` thật: `SdTableOptionSort` chỉ có `enable?: boolean` — không có cấu hình multi-sort nào; `SdTableFilterRequest.orderBy` là `string` **số ít** (không phải mảng `Order[]`) — xác nhận UI thật (dựa trên `MatSort` của Angular Material) chỉ có **1 cột sort active tại một thời điểm**, bấm cột khác luôn thay thế cột đang active chứ không cộng dồn. Feature shift+click/badge là bịa API — đúng lỗi Rule 0 AGENTS.md cảnh báo, chưa từng dẫm phải ở component nào trước đây trong đợt mirror này vì đây là component ĐẦU TIÊN có tính năng sort được rà lại kỹ.
- **Cột `type: "menu"` (row action, "cột icon more") hoàn toàn không actionable:** Portal `/pattern/table/children` dùng `command.commands[].children` — một command cha icon `more_horiz` chứa 3 command con, MỖI con có `color` riêng (`success` cho "Duyệt đơn hàng", `info` cho "Hoàn tất đơn hàng") và bắt buộc có `click: (rowData) => void`. Mirror cũ: item không có `href` render `<button>` **hoàn toàn no-op** — chỉ đóng dropdown, không cách nào biết user vừa bấm item nào trên dòng nào; không có `color` per-item (mọi item cùng màu xám); icon nút trigger hardcode cứng `more_vert` (Portal dùng `more_horiz` cho command có children). Vì `columns` là JSON string attribute (không giữ được function), không thể nhận thẳng `click` callback như Angular — cần cơ chế khác để bù đắp.

**Giải pháp:**

- **Sort:** `_sortState` đổi từ mảng `[{field,dir}]` sang một object `{field,dir} | null` — CHỈ MỘT cột active. Click cột: cycle `unfold_more → arrow_upward → arrow_downward → unfold_more` (giữ nguyên 3-state cycle cũ, đúng hành vi MatSort mặc định); bấm sang cột `sortable` khác luôn RESET (không còn nhánh `e.shiftKey`). Bỏ hẳn `.c-th-sort-badge` (CSS + JS). `defaultSort` giờ chỉ áp dụng cho CỘT ĐẦU TIÊN khai hợp lệ trong `columns` (trước đây áp cho mọi cột khai — nay khớp đúng "chỉ 1 cột active"). Vẫn giữ nguyên triết lý "visual only, không tự sắp xếp `data`" đã có sẵn cho filter/pagination của `sd-table` — đây KHÔNG phải lỗi cần sửa, chỉ multi-sort mới là bịa.
- **Cột `menu`:** thêm `option.icon` (icon nút trigger tuỳ chỉnh, mặc định giữ nguyên `more_vert` để không phá 2 trang pattern preview đang dùng). Mỗi `option.items[]` thêm `id` (định danh action) và `color` (Color token, tái dùng class `.text-*` có sẵn trong `sd-tokens.css` — không viết token màu mới, đúng Rule 1; thêm 1 selector CSS `[class*="text-"] .material-icons-outlined { color: inherit }` để icon ăn theo màu chữ). Item không có `href` giờ bắn `CustomEvent('sd-table-menu-click', { bubbles: true, detail: { field, itemId, itemIndex, label, row, rowIndex } })` khi bấm — `row` là object dòng thật (cache `_lastRowsToRender` ở cuối `_render()`, map ngược từ `data-menu-row` lúc click), `rowIndex` là display index. Đây là cách kit "thay thế" cho việc JSON attribute không giữ được function `click` — mirror đúng Ý NGHĨA của `command.click(rowData)` thật dù khác cơ chế kỹ thuật.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — sửa `SdTable`: constructor (`_sortState`/`_sortInited`/`_menuUid`/`_lastRowsToRender`), `_sortLabelHtml()`, khởi tạo sort trong `_render()`, cache `_lastRowsToRender`, nhánh `col.type === 'menu'` trong vòng lặp cột, click handler sort + click handler menu-item trong `_bind()` (không đụng `_formatCell`, tree logic, hay component khác trong file).
- `design-system/core/styles/sd-tokens.css` — bỏ `.c-th-sort-badge`; thêm `sd-table .c-table-menu-item[class*="text-"] .material-icons-outlined { color: inherit }`.
- `design-system/preview/components/table.html` — thêm section "Sort cột + Row command menu (command có children)" ở tab Preview (5 cột: 3 sortable + 1 status + 1 menu 3 màu, script demo lắng `sd-table-menu-click` để đổi status thật khi bấm Duyệt/Hoàn tất); thêm 2 bảng + ghi chú kỹ thuật ở tab Dev (sort visual-only, schema `option.items[]`, event `sd-table-menu-click`).
- `design-system/components/sd-data.md` — thêm mục "Sortable columns"; viết lại mục `menu` type với `option.icon`/`id`/`color`/event; cập nhật "Quy tắc" cho cột `menu` + `sortable`; ghi rõ phạm vi ngoài mirror (`selector.actions[].children` → dùng `snackbar-batch` riêng của kit, không mirror trực tiếp).

**Đã verify bằng Playwright** (`test-table.mjs`, 22 assertion): sort cycle đúng 3 trạng thái trên 1 cột; bấm cột khác reset cột cũ về `unfold_more` và kích hoạt cột mới (không cộng dồn); xác nhận **không còn** `.c-th-sort-badge` nào trong DOM; nút trigger đổi đúng icon `more_horiz` qua `option.icon`; dropdown mở đúng 3 item; item màu `success`/`info` có class đúng và icon ăn theo màu chữ (so `getComputedStyle`); bấm "Duyệt đơn hàng" bắn đúng `sd-table-menu-click` với `itemId`/`row`/`rowIndex` chính xác, script demo dùng data đó set lại `data` attribute và **badge trạng thái đổi thật** từ "Chờ xử lý" → "Đã duyệt"; dropdown tự đóng sau khi bấm item; bấm "Xem chi tiết" (item không có `click` logic gán) không đụng tới status. Regression: 2 trang pattern preview đang dùng `type:"menu"` (`browse-page.html`, `browse-page-outgrid.html`) vẫn render đúng icon mặc định `more_vert` (backward-compat qua `option.icon` optional) và không lỗi console; 5 section khác trên trang preview `table.html` (full-featured, simple, 2 tree mode) vẫn render đủ. Chạy lại `test-validation.mjs` (22 assertion) và `test-tabgroup.mjs` (22 assertion) của 2 đợt trước — không lỗi, xác nhận sửa `SdTable` không đụng `SdInput`/`SdSelect`/`SdTabGroup` trong cùng file.

**Phạm vi cố ý bỏ qua đợt này:** `selector.actions[].children` thật (bulk action toolbar dạng dropdown khi chọn nhiều dòng, phần còn lại của demo "children") — kit đã có cơ chế RIÊNG cho bulk action là `snackbar-batch` (thiết kế theo Figma MAG DS, không phải mirror `SdTable`), quy tắc "gộp vào dropdown khi >3 action" của `snackbar-batch` đã ghi nhưng chưa có CSS/ví dụ cụ thể — để riêng, không thuộc phạm vi "sort cột + cột icon more" của yêu cầu lần này.

### Fix — `sd-table` preview: đổi thứ tự section + thêm banner tự chẩn đoán lỗi hiển thị

**Vấn đề:** Sau khi giao file ở mục trên, Builder báo cột icon `more` "chưa có" và icon sort "chưa hoạt động" dù đã mở cửa sổ ẩn danh (loại được cache) và đã re-export lại nguyên vẹn (đã tự verify: md5 khớp 100% với source, `node --check` pass, và chạy đủ 22 assertion Playwright trên chính file zip đã giao — tất cả PASS). Vì kết quả test tự động không tái hiện được lỗi Builder thấy, phải tìm nguyên nhân khác thay vì export lại y nguyên lần nữa:

- **Rà lại tự cấu trúc trang** — phát hiện section demo mới ("Sort cột + Row command menu") được thêm làm section **THỨ HAI**, sau section "Full featured" đã có sẵn từ trước (bảng đầu tiên Builder nhìn thấy khi mở trang). "Full featured" **không có** cột `sortable` hay cột `type: menu` nào cả — nên nếu Builder chỉ thử tương tác với bảng đầu tiên trên trang (thói quen tự nhiên khi mở trang mới), sẽ đúng là "không thấy gì hoạt động", dù bảng thứ hai (đúng bảng có tính năng mới) vẫn hoàn toàn bình thường.
- **Rà lại chính công cụ verify (lỗ hổng thật trong cách tự kiểm tra trước đó):** 22 assertion Playwright dùng `.textContent()` để đọc tên icon (vd `"more_horiz"`, `"unfold_more"`) — chuỗi ligature-name này CÓ trong DOM bất kể font Material Icons Outlined có tải được hay không (Playwright headless không cần font vẫn đọc được text). Tức là bộ test **chưa từng thật sự xác nhận icon có HIỂN THỊ ĐÚNG HÌNH hay không**, chỉ xác nhận đúng text/logic bên dưới. Kiểm tra lại bằng `curl` thì chính sandbox Claude cũng **không** kết nối được `fonts.googleapis.com`/`fonts.gstatic.com` (bị chặn ở tầng egress proxy) — và toàn bộ kit (không riêng `sd-table`) nạp Roboto/JetBrains Mono/Material Icons (Outlined) qua Google Fonts CDN trong mọi trang (`shell/template.html` dòng 8-12 và mọi preview page), không có bản self-host/offline. Nếu mạng nội bộ One Mount cũng chặn CDN ngoài này (rất có thể với máy back-office), icon sẽ hiện thành **chữ thường** (vd chữ "more_horiz" thay vì hình 3 chấm) — dễ bị hiểu nhầm là "không có icon" / "không hoạt động" dù nút vẫn bấm/click bình thường phía dưới.

**Giải pháp (2 phần, không đổi logic `sd-table` đã fix ở mục trên):**

- **Đổi thứ tự section** trong tab Preview của `table.html`: "Sort cột + Row command menu" chuyển lên **section đầu tiên** (trước "Full featured"), kèm 1 dòng nhấn mạnh `<span class="font-semibold text-primary">★ Demo mới nhất (cập nhật hôm nay)</span>` ngay đầu section — dùng class `.font-semibold`/`.text-primary` có sẵn trong `utilities.css`/`sd-tokens.css`, không thêm CSS mới (Rule 1).
- **Thêm banner tự chẩn đoán** (chỉ mục đích debug, ghi rõ trong comment code là "không phải thiết kế"): 1 script nhỏ ở đầu `<head>` của `table.html`, bắt lỗi JS runtime thật (`window.addEventListener('error', ...)`, lọc bỏ noise của lỗi tải tài nguyên không có `.message`) và tự kiểm tra font Material Icons Outlined có **thực sự vẽ được glyph** hay không bằng cách so bề rộng chữ vẽ trên `<canvas>` giữa font đó và font dự phòng (đáng tin hơn `document.fonts.check()` — API này trả `true` "rỗng tuếch" khi `@font-face` chưa từng đăng ký do stylesheet bị chặn, đã tự kiểm chứng lại bằng Playwright). Nếu phát hiện vấn đề, banner đỏ hiện thẳng trên trang (không cần F12) với dòng chữ tiếng Việt giải thích và câu "gửi nguyên văn dòng dưới đây cho AI" — Builder chỉ cần copy-paste, không cần biết DevTools là gì.

**Files chạm:** `design-system/preview/components/table.html` (đổi thứ tự 2 section + banner debug ở `<head>`); không đụng `sd-components.js`/`sd-tokens.css`/`sd-data.md`.

**Đã verify bằng Playwright:** chạy lại nguyên `test-table.mjs` (22 assertion mục trên) — vẫn PASS 100% sau khi đổi thứ tự section (test dùng `#table-children-demo` theo ID, không phụ thuộc thứ tự DOM). Thêm 5 assertion mới xác nhận: section "Sort cột..." đúng là section đầu tiên; dòng "★ Demo mới nhất" hiển thị; section "Full featured" vẫn còn nguyên (chỉ đổi chỗ, không mất); tổng số section không đổi (10); và xác nhận trực tiếp trong sandbox Claude (nơi Google Fonts cũng bị chặn) — banner **có** hiện đúng dòng cảnh báo `[FONT]` như thiết kế, không hiện dòng rác/`undefined`.

**Chưa xác nhận được (cần Builder xác nhận):** đây là suy luận có bằng chứng gián tiếp (font CDN bị chặn ở sandbox Claude + kiến trúc kit phụ thuộc 100% vào Google Fonts, không self-host), **không phải đã xác nhận trực tiếp trên máy Builder**. Nếu mở lại file lần này mà banner đỏ hiện dòng `[FONT]`, đúng là nguyên nhân — cần bàn hướng self-host font (Roboto/JetBrains Mono/Material Icons Outlined) cho toàn kit, ngoài phạm vi 1 component `sd-table`. Nếu banner không hiện gì mà vẫn không thấy sort/menu hoạt động, dòng banner (nếu có) hoặc mô tả cụ thể hơn (ảnh chụp màn hình) sẽ cần thiết để đi tiếp.

### Fix — tìm ra nguyên nhân thật: **2 file/mục cùng tên "Table" gây bấm nhầm**, không phải lỗi code

**Vấn đề:** Builder tiếp tục báo "index.html chưa cập nhật" và "sort chưa hoạt động" dù bản giao ở mục trên đã tự verify đầy đủ (22 assertion Playwright PASS trên đúng file zip đã giao). Thay vì export lại thêm một lần vô ích, rà lại toàn bộ cấu trúc điều hướng của kit (`design-system/preview/index.html` + `design-system/preview/shared-nav.js`, dùng chung cho sidebar mọi trang preview) thì phát hiện gốc rễ thật:

- Kit có **2 file khác nhau, cả hai đều tên `table.html`**: `design-system/preview/patterns/table.html` (trang PATTERN — filter-bar + sd-table + pagination trong ngữ cảnh Browse page, theo đúng AGENTS.md mục "Patterns vs Components" — **không** có cột sortable hay cột menu, và **chưa từng** thuộc phạm vi mirror lần này) và `design-system/preview/components/table.html` (trang COMPONENT sd-table, nơi DUY NHẤT có tính năng sort + row command menu mới).
- Nguy hiểm hơn: trong **sidebar dùng chung** (`shared-nav.js`), 2 mục trỏ tới 2 file này **được đặt tên giống hệt nhau — cả hai đều ghi "Table"** (dòng 23 nhóm Patterns, dòng 67 nhóm Data) — không có cách nào phân biệt bằng mắt thường khi nhìn sidebar. `design-system/preview/index.html` (trang danh mục) có phân biệt được (card "Table" ở mục Patterns vs card "sd-table" ở mục Components) nhưng mô tả ngắn dưới card "sd-table" trước đó cũng không nêu tính năng mới, nên không đủ nổi bật.
- Kết luận: rất có khả năng Builder đã bấm vào (hoặc từng bấm nhầm giữa) mục "Table" bên Patterns — file đó thật sự **không có** sort/menu vì chưa từng thuộc phạm vi mirror, nên "chưa hoạt động" là đúng thực tế của FILE ĐÓ, không phải lỗi ở file đã sửa.

**Giải pháp (chỉ đổi label/text điều hướng, không đổi logic `sd-table` đã fix ở 2 mục trên):**

- `shared-nav.js`: đổi nhãn sidebar nhóm Data từ `"Table"` → `"sd-table"` (khớp đúng tên component, khớp với label card ở index.html) để không còn 2 mục sidebar trùng tên.
- `design-system/preview/index.html`: card "sd-table" (mục Components) thêm dòng `"★ Mới: Sort cột + Row command menu"` (class `.font-semibold`/`.text-primary` có sẵn) và mô tả nhắc rõ "row command menu (icon more)".
- `design-system/preview/patterns/table.html`: thêm 1 dòng ghi chú ngay đầu tab Preview, nói rõ đây là trang Pattern (không có sort/menu) và trỏ đúng sang `Components → sd-table` nếu Builder tìm demo mới.

**Files chạm:** `design-system/preview/shared-nav.js`, `design-system/preview/index.html`, `design-system/preview/patterns/table.html`. Không đụng `sd-components.js`/`sd-tokens.css`/`components/table.html` (logic sort/menu giữ nguyên như 2 mục trên, đã verify đủ).

**Đã verify bằng Playwright:** sidebar ở `components/table.html` hiện đúng nhãn "sd-table" (nhóm Data) và vẫn giữ nhãn "Table" ở nhóm Patterns (không đổi, đúng là trang khác); mục "sd-table" được đánh dấu active đúng khi đang ở trang component; card index.html hiện đúng dòng "Sort cột + Row command menu"; trang pattern hiện đúng dòng ghi chú trỏ sang Components; cả 2 trang không phát sinh lỗi console mới. Chạy lại nguyên `test-table.mjs` (22 assertion) — vẫn PASS 100%, xác nhận không đụng logic sort/menu.

### Fix — Tìm ra nguyên nhân THẬT của "sort chưa hoạt động": sort trước giờ chỉ đổi icon, KHÔNG đổi thứ tự dòng

**Vấn đề:** Sau 4 lần sửa/giao lại theo các giả thuyết môi trường (font CDN, thứ tự section, tên trùng sidebar) mà Builder vẫn báo y nguyên "sort chưa hoạt động" — tất cả bằng chứng tự động (Playwright) đều PASS nên nghi ngờ chuyển hướng sang: **có khi nào "hoạt động" của Builder nghĩa là dòng dữ liệu phải đổi chỗ, còn bộ test trước giờ chỉ kiểm tra ICON đổi (`unfold_more`→`arrow_upward`...) chứ never kiểm tra THỨ TỰ DÒNG?** Đọc lại kỹ `_render()`: đúng là vậy — `_sortState` chỉ được dùng để vẽ icon, **không có dòng code nào dùng nó để sắp xếp lại mảng `rowsToRender`/`data`**. Đây là hành vi có SẴN TỪ TRƯỚC (comment cũ ghi rõ "visual only, không tự sắp xếp data", mirror đúng ý nghĩa `orderBy`/`orderDirection` của component thật — vốn chỉ là tín hiệu gửi API thật để backend trả data đã sort). Nhưng trong 1 file HTML tĩnh không có backend, hệ quả là bấm sort xong **nhìn dòng vẫn y nguyên chỗ cũ** — với người dùng bình thường test tính năng "sort", đây chính xác là "không hoạt động", bất kể icon có đổi đúng hay không. Đây rất có thể là nguyên nhân THẬT xuyên suốt từ đầu, không phải lỗi môi trường/cache/nhầm file như các giả thuyết trước.

**Giải pháp:** Thêm bước sắp xếp THẬT trên `data` tĩnh đang có sẵn (không phải gọi API — không có API để gọi), áp dụng cho mọi `sd-table` có cột `sortable` (không riêng demo mới, đặt ở tầng `_render()` của component). Chỉ áp dụng cho bảng phẳng (`!isTree`) — tree mode giữ nguyên cấu trúc cha/con. Số (`type:"number"`) so sánh numeric thật (không lexicographic), ngày (`type:"date"/"datetime"`) so theo `Date`, còn lại so chuỗi theo locale `vi`. Không thêm prop/attribute API nào mới (không phá quy tắc "không bịa API") — chỉ đổi hành vi RENDER nội bộ để prototype thể hiện đúng cảm giác sort thật, đúng mục đích của một kit demo.

**Files chạm:** `design-system/sd-components/sd-components.js` — thêm block sort thật ngay sau khi dựng `rowsToRender` trong `_render()` của `SdTable`, trước khi cache `_lastRowsToRender`.

**Đã verify bằng Playwright (test mới, 5 assertion):** bấm sort "Khách hàng" asc → thứ tự dòng thực sự đổi (không còn y nguyên ban đầu); dữ liệu vẫn đủ 5 dòng, không mất/trùng; bấm lần 2 (desc) → đúng thứ tự đảo ngược của asc; bấm lần 3 (bỏ sort) → khôi phục ĐÚNG thứ tự gốc ban đầu; sort "Giá trị" (number) → thứ tự đúng theo giá trị số thật (18.500.000 > 9.200.000, không so sánh kiểu chuỗi "18..." < "9..."). Chạy lại toàn bộ 22+4+5+4 assertion của các mục trước — tất cả vẫn PASS, không có bảng nào khác trong kit dùng `sortable:true` nên không có rủi ro ảnh hưởng nơi khác.

### Changed — Đồng bộ sort cột + row command menu sang `Patterns → Table` (trước đây chỉ có ở `Components → sd-table`)

**Yêu cầu:** Builder muốn 2 trang demo — `design-system/preview/patterns/table.html` (pattern Table: filter-bar + sd-table + pagination trong Browse page) và `design-system/preview/components/table.html` (component sd-table riêng) — **đồng bộ cả 2 bên**, không chỉ 1 bên có sort + row command menu như các bản trước.

**Giải pháp:** Áp dụng đúng cấu hình đã verify ở component vào demo chính của trang pattern (`#demo-table-sel`, bảng "Selectable + paginated + toolbar"):
- 3 cột `code`/`name`/`qty` thêm `"sortable": true` (dùng chung logic sort thật vừa sửa ở mục trên — không cần đổi code component, chỉ đổi cấu hình `columns` của demo).
- Thêm cột `"type": "menu"` cuối bảng (`option.icon: "more_horiz"`, 3 item: Xem chi tiết / Phê duyệt (`success`) / Từ chối (`error`, tái dùng `.text-error` có sẵn) — đặt tên hành động khớp với chủ đề Phê duyệt/Từ chối đã có sẵn ở khối `snackbar-batch` ngay bên dưới, cho nhất quán trong 1 trang).
- Script demo mới lắng `sd-table-menu-click` trên `#demo-table-sel`: "Phê duyệt" → set `status: "active"`, "Từ chối" → set `status: "deactivated"`, "Xem chi tiết" chỉ log — cùng khuôn mẫu với script demo ở `components/table.html`.
- Xóa ghi chú "tìm demo ở trang khác" đã thêm ở mục Fix trước đó (không còn đúng — giờ pattern này tự có tính năng, không cần trỏ sang trang khác nữa).
- Cập nhật đồng bộ tài liệu trong CHÍNH trang này (không đụng `sd-data.md`, vẫn là nguồn chuẩn cho API component): tab "Hướng dẫn BA/PO" thêm 2 dòng "Dùng khi" (sortable, row menu) + 1 dòng PRD mẫu; tab "Hướng dẫn Dev" thêm ví dụ `sortable`/`type:"menu"` vào code mẫu và 1 khối giải thích ngắn (trỏ chi tiết đầy đủ sang `sd-data.md`/`components/table.html`, tránh trùng lặp tài liệu ở 2 nơi).

**Files chạm:** `design-system/preview/patterns/table.html` (demo `#demo-table-sel`, script wiring, 2 tab hướng dẫn). Không đụng `sd-components.js`/`sd-tokens.css`/`sd-data.md`/`components/table.html` — tái dùng nguyên logic sort/menu đã có ở mục trên.

**Đã verify bằng Playwright (test mới, 9 assertion):** sort theo "Số lượng" (numeric, dữ liệu gốc không theo thứ tự — khác với "Tên" vốn tình cờ đã sẵn alpha-order nên không phải phép thử tốt) → dòng thực sự đổi chỗ; menu column có icon `more_horiz`, mở đúng 3 item; item "Từ chối" có class `.text-error`; bấm "Phê duyệt" → log đúng `sd-table-menu-click` với `itemId:"approve"`. Regression: `selectable` + `snackbar-batch` (hiện khi chọn dòng) vẫn hoạt động bình thường; 3 demo khác trên trang (tree, addable, snackbar) vẫn render đủ; không phát sinh lỗi console. Chạy lại toàn bộ bộ test của `components/table.html` (22+4+5+4 assertion) — không ảnh hưởng, do không đụng code component.

---

### Fix — `sd-table` inline filter (ô search/filter dưới tiêu đề mỗi cột) không lọc `data` thật — cùng loại lỗi với sort trước khi sửa

**Vấn đề:** Builder báo "search, filter trên header của table chưa hoạt động — gõ từ khoá thì dữ liệu bên dưới chưa update theo". Đọc lại `_render()`: hàng filter dưới header (`sd-input`/`sd-select`/`sd-date`/`sd-input-number` tuỳ `column.type`, hiện khi không có `hide-inline-filter`) **chỉ VẼ ra**, không có bất kỳ state hay logic nào đọc giá trị đang gõ để lọc `rowsToRender`/`data` — đúng lỗi cùng bản chất với sort trước khi sửa ở 2 mục trên (comment cũ trong code còn ghi thẳng "filter... cũng chỉ decorative"). Đây là lỗi ở tầng COMPONENT (`sd-components.js`), không phải ở riêng trang demo nào — ảnh hưởng MỌI `sd-table` có cột filter trong toàn kit.

**Giải pháp:** Thêm `_filterState` (constructor) lưu giá trị filter hiện tại theo từng `field` — object đơn cho hầu hết loại cột, `{from, to}` riêng cho `date`/`datetime` có `option.rangeFilter`. Mỗi input/select filter được gắn `data-filter-field` (và `data-filter-range="from"/"to"` cho range) để `_bind()` biết cập nhật đúng field khi bắt sự kiện `sd-change` (event chuẩn mọi `sd-input`/`sd-select`/`sd-date`/`sd-input-number` đã bắn sẵn — không cần thêm cơ chế mới). Trong `_render()`, lọc `rowsToRender` theo `_filterState` **trước** bước sort (chỉ áp dụng bảng phẳng, giống phạm vi fix sort) — so khớp theo đúng type cột: text/link/number = substring không phân biệt hoa thường (số so trên chuỗi, gõ "25" khớp 1250/2500); `values`/`status` có `option.items` và `boolean` = khớp đúng id/giá trị đã chọn; `date`/`datetime` = cùng ngày; `rangeFilter` = nằm trong khoảng [from, to], thiếu bên nào bỏ qua bên đó.

**Vấn đề kỹ thuật phát sinh khi làm (và đã xử lý):** `_render()` rebuild TOÀN BỘ innerHTML mỗi lần gọi (kể cả hàng filter) — mà `sd-input`/`sd-input-number` bắn `sd-change` trên TỪNG KÝ TỰ gõ (input event thật, không debounce), nên nếu không xử lý gì thêm, mỗi ký tự gõ xong input sẽ bị hủy+tạo lại → **mất focus giữa chừng**, gõ tiếp không vào ô. Đã thêm cơ chế lưu field + vị trí con trỏ (`selectionStart`/`selectionEnd`) đang focus ngay trước khi gọi `_render()`, rồi tìm đúng input mới (qua `data-filter-field`) để `.focus()` + khôi phục con trỏ ngay sau đó — verify bằng Playwright gõ nhiều ký tự liên tục, input vẫn giữ focus xuyên suốt.

**Lưu ý phát hiện thêm khi test:** `sd-input-number` (dùng cho filter cột `number`) chỉ bắn `sd-change` khi **blur** (mất focus), không bắn trên từng ký tự như `sd-input` — đây là hành vi ĐÃ CÓ SẴN, ĐÚNG THEO THIẾT KẾ của `SdInputNumber` (format số khi gõ, commit giá trị khi rời ô, xem `_onBlurEvent`/`_commit()`), không phải lỗi, không sửa. Filter cột số vì vậy cập nhật sau khi rời ô, không phải theo từng ký tự — khác `sd-input` nhưng nhất quán với hành vi input-number ở mọi nơi khác trong kit.

**Ngoài phạm vi (cố ý không sửa):** filter-bar (thanh search/select **ngoài** table, dùng `data-pattern="filter-bar"`) — đây là Pattern riêng do PD kiểm soát HTML (khác `sd-table`, xem AGENTS.md mục "Patterns vs Components"), tài liệu Dev trong `browse-page-outgrid.html` đã ghi rõ "Dev nối API khi lên Angular" — việc filter-bar không tự động lọc bảng là chủ đích (nó không biết bảng nào để lọc, cần page cụ thể tự wire), khác với ingrid filter của `sd-table` (chính component, hợp lý để tự hoạt động). Nếu Builder cần demo filter-bar thật sự lọc bảng, đó là yêu cầu riêng (viết script wiring cho từng trang, không phải sửa component).

**Files chạm:** `design-system/sd-components/sd-components.js` — `SdTable`: constructor (`_filterState`, `_pendingFilterFocus`), `attributeChangedCallback` (reset `_filterState` khi đổi `columns`), khối sinh hàng filter trong `_render()` (thêm `data-filter-field`/`data-filter-range` + pre-fill `value`), khối lọc mới trong `_render()` (trước khối sort), listener `sd-change` mới trong `_bind()` (cập nhật `_filterState` + giữ focus). `design-system/preview/components/table.html` — thêm `id="table-full-demo"` cho bảng "Full featured" (trước đây không có id, cần để viết test ổn định — không đổi hành vi). `design-system/components/sd-data.md` — sửa dòng "Visual only" đã lỗi thời ở mục "Sortable columns" (sort giờ đã sắp xếp thật, không cần tự sort `data` trước khi set attribute nữa), thêm mục mới "### Inline filter" mô tả quy tắc so khớp theo từng loại cột + lưu ý `sd-input-number` commit lúc blur + ghi rõ `filter-bar` ngoài phạm vi.

**Đã verify bằng Playwright (test mới, 3 file test, 12 assertion):** filter chữ (cột `code`, gõ liên tục nhiều ký tự) → lọc đúng, giữ focus xuyên suốt, không mất con trỏ; xoá filter → khôi phục đủ dòng; filter select (`category`) → lọc đúng theo id; filter số (`quantity`, sau khi blur) → lọc đúng theo substring số; filter boolean (`active`) → lọc đúng true/false; filter ngày đơn (`createdAt`) → lọc đúng cùng ngày, xoá filter khôi phục đủ dòng; filter khoảng ngày (`rangeFilter`, bảng test riêng vì chưa demo nào trong kit dùng) → set `from` loại đúng dòng trước khoảng, set thêm `to` thu hẹp đúng còn 1 dòng. Chạy lại toàn bộ 22+4+5+4+9 assertion của các mục trước — tất cả vẫn PASS, không ảnh hưởng sort/menu/sidebar/index đã sửa.

### Changed — `sd-stepper` mirror lại đầy đủ theo Core (sai 3 mặc định, thiếu 6 input, hình thức lệch hẳn)

**Nguồn đối chiếu:** `types/sdcorejs-angular-components-stepper.d.ts` + `stepper.component.ts`/`.html`/SCSS và `step.component.ts` lấy từ source map gói npm `@sdcorejs/angular@22.2.12`, cộng CSS nền tảng của `mat-stepper` (`@angular/material@22.1.6`) mà nó bọc. Dựng trang đặt **mat-stepper THẬT cạnh sd-stepper của kit** rồi chụp đối chiếu trước khi sửa.

**Sai — 3 mặc định ngược với thư viện:**

| | Thư viện thật | Bản trước của kit |
|---|---|---|
| `labelPosition` | **`end`** (nhãn cạnh vòng tròn) | `bottom` |
| `animationDuration` | **`500ms`** | `300ms` |
| `sd-step.editable` | **`true`** | coi như attribute boolean → vắng mặt = `false` (ngược hẳn, khiến `linear` chặn nhầm cả bước đáng ra sửa được) |

**Thiếu — 6 input thật:** `headerPosition` (top/bottom), `color` (6 giá trị), `autoId`, `disableRipple` trên `sd-stepper`; `state` (pending/completed/error) và `errorMessage` trên `sd-step`. Thêm cả 3 method còn thiếu `next()` / `previous()` / `reset()` và 2 event `sd-selection-change` (ánh xạ `selectionChange`, mang thêm `previousIndex`) / `sd-select-change` (ánh xạ `selectChange` của SdStep).

**Sai — hình thức.** Ảnh đối chiếu cho thấy:

| | Core | Bản trước |
|---|---|---|
| Vòng tròn | **32px, KHÔNG viền** | 24px, viền 2px |
| Bước đã xong | **nền NHẠT + dấu check màu brand** | nền brand đặc + chữ trắng — **trông y hệt bước đang làm** |
| Bước lỗi | nền đỏ nhạt + icon cảnh báo | **không có** |
| Icon trong vòng tròn | 18px | 16px |
| Nhãn | đang làm **600** + màu brand, đã qua **500**, chưa tới 400 | tất cả 500 |
| Header mỗi bước | bo 8px, hover nền rất nhạt, cao 72px | không có |
| Đường nối | 1px | 2px |

**Một chỗ suýt làm sai theo hướng ngược lại:** ảnh đối chiếu ban đầu cho thấy kit tô **nâu** đoạn đường nối đã qua còn Core để xám. Trước khi kết luận, đã grep lại SCSS gốc: Core **có khai** biến `--sd-stepper-line-active-color` nhưng **không rule nào dùng tới nó** — mọi đường nối đều vẽ bằng `--sd-stepper-line-color`. Vậy tô theo tiến độ là phần kit tự thêm, đã bỏ. Tương tự, nhãn bước chưa tới của kit màu xám trông "khác" Core trong ảnh, nhưng tra `.mat-step-label` của Material thì màu mặc định đúng là `on-surface-variant` (xám) — kit đã đúng, không sửa.

**Giữ nguyên, có lý do:** `stepControl` vẫn không mirror (Web Component không nhận FormGroup qua attribute) — thay bằng `state="completed"` là API thật. `completed` cũ giữ làm **bí danh** của `state="completed"`; đã kiểm toàn kit, **không trang nào đang dùng attribute này** nên đổi sang `state` là sạch. `disableRipple` nhận cho khớp API nhưng không có hiệu ứng vì kit vốn không vẽ ripple ở stepper.

**Files chạm:** `design-system/core/styles/sd-tokens.css` — viết lại khối stepper theo bộ biến `--sd-stepper-*` đúng tên Core (vòng tròn, 3 trạng thái màu, error, nhãn theo độ đậm, header bo + hover, đường nối 1px, labelPosition bottom, headerPosition bottom, vertical). `design-system/sd-components/sd-components.js` — `SdStep` thêm getter `isEditable`/`stepState` + attribute `state`/`errorMessage`; `SdStepper` thêm `headerPosition`/`color`/`autoId`/`disableRipple`, sửa 2 mặc định, render trạng thái error + errorMessage, class `--visited`/`--selected` cho nhãn, method `next`/`previous`/`reset`, event `sd-selection-change`/`sd-select-change`. `design-system/preview/components/stepper.html` — SSOT: thêm 3 section mới (state+errorMessage / color / headerPosition), đổi section cũ "labelPosition end" thành "bottom" (vì end nay là mặc định), cập nhật 2 bảng attribute + bảng event + bảng method. `design-system/components/sd-layout.md` — bảng attribute theo API thật, khối "3 mặc định dễ nhầm", mô tả hình thức.

**Đã verify bằng Playwright (test mới, 20 assertion):** vòng tròn 32px không viền, bo 50%, icon 18px; bước đã xong ra đúng nền nhạt + chữ brand và **khác** bước đang làm; bước lỗi ra nền đỏ nhạt + hiện `errorMessage`; bước chưa tới nền xám; `labelPosition` mặc định cho `flex-direction: row` còn `bottom` cho `column`; mọi đường nối cùng một màu; `color` success/info ra 2 màu khác nhau; `headerPosition="bottom"` đẩy thanh bước xuống dưới nội dung thật; nhãn ra đúng 600/500/400; `editable` mặc định true và chỉ tắt khi `="false"`; `state` mặc định pending và set được completed; `autoId` sinh `data-autoid`; `next`/`previous`/`reset` chạy đúng; `sd-selection-change` mang đủ `previousIndex`+`selectedIndex`. Cộng script đo computed style so thẳng với mat-stepper thật: 3 trạng thái vòng tròn khớp từng mã màu. Chạy lại toàn bộ 174 assertion của các đợt trước — không ảnh hưởng gì.

### Fix — Dropdown `sd-select`: bỏ in đậm ở item đang chọn (Material không in đậm)

**Vấn đề:** Builder gửi ảnh chụp trang `sd-select` (URL xác nhận đúng bản `BUILDSTAMP-1007c`) và báo dropdown của field **Trạng thái** khác các field còn lại.

**Đo ra sự thật:** mở lần lượt **cả 15 `sd-select`** trên trang đó rồi so computed style. Panel giống hệt nhau ở mọi cái (`1px solid #E6E6E6` / bo 4px / padding `4px 0` / max-height 240px), item cũng giống hệt (`36px` / `8px 12px` / `14px`). **Khác biệt duy nhất: chỉ "Trạng thái" là field CÓ SẴN GIÁ TRỊ** (`value="1"`), nên item đầu mang class `sd-selected` → nền kem + chữ nâu + **in đậm 500** + dấu check. Hai field kia (`Bộ phận`, `Khu vực`) chưa chọn gì nên không có gì nổi lên. Tức phần lớn "khác nhau" chính là **trạng thái đã-chọn**, không phải dropdown bị lệch.

**Nhưng có một chỗ lệch THẬT so với Core, đã sửa:** đối chiếu CSS gốc của `mat-option` (`@angular/material` 22.1.6 — `SdSelect` của Core render bằng `mat-option`): item đã chọn có **nền tint** (`--mat-option-selected-state-layer-color`) + **chữ đổi màu** (`-label-text-color`) + **dấu check** (pseudo-checkbox) — kit đều có, đúng. Nhưng Material **KHÔNG đổi độ đậm** khi chọn, còn kit tự thêm `font-weight: 500`. Đã bỏ. Nhờ vậy dòng đã chọn không còn "nhảy" hẳn ra so với các dòng khác, và item đã chọn của single-select với multi-select về cùng một độ đậm (trước đó single là 500 còn multi là 400 — lệch nhau ngay trong kit).

**Giữ nguyên, vì đúng Material:** multi-select item đã chọn **không có nền tint** — rule nền selected của `mat-option` loại trừ hẳn `:not(.mat-mdc-option-multiple)` vì ô checkbox đã nói rõ trạng thái.

**Đã loại trừ, không phải lỗi:** select `disabled` khi bấm **không** mở panel (`display: none`, vùng hiển thị 0x0) — đo rồi, không có lỗi ở đây.

**Files chạm:** `design-system/core/styles/sd-tokens.css` — bỏ `font-weight` ở `.sd-dropdown-item.sd-selected` và ở biến thể `--check` của multi-select, kèm ghi chú đối chiếu Material.

**Đã verify bằng Playwright:** dựng trang đặt 3 dropdown cạnh nhau (1 cái có giá trị, 2 cái không) rồi chụp ảnh đối chiếu — panel và item giống hệt nhau, độ đậm nay đồng nhất 400 ở mọi dòng, khác biệt còn lại đúng bằng phần "đã chọn". Chạy lại toàn bộ 174 assertion của các đợt trước — không ảnh hưởng gì.

### New — Build stamp: mỗi trang tự in tên bản build ra góc dưới trái

**Vấn đề (lặp nhiều lần):** Builder tải bản mới, mở bằng tab ẩn danh mà vẫn báo "chưa thấy update gì" — rồi cả hai bên mất vài vòng chỉ để xác định đang mở đúng bản nào, trong khi file zip kiểm lại thì đã đúng.

**Đã kiểm trước khi kết luận:** giải nén chính file zip vừa gửi rồi grep từng thay đổi — cả 4 đều có mặt; và `find` toàn kit chỉ có **đúng một** `sd-components.js` và **đúng một** `sd-tokens.css`, nên không có chuyện trang nạp nhầm bản sao cũ. Tức lỗi không nằm trong gói.

**Nguyên nhân thường gặp:** giải nén đè vào thư mục cũ, hoặc mở nhầm thư mục của lần tải trước. **Tab ẩn danh không giúp gì ở đây** — đây là file `file://` trên đĩa, không phải cache trình duyệt. Đó cũng là lý do mỗi lần đóng gói đều đặt tên thư mục khác nhau, nhưng vẫn khó nhận ra bằng mắt.

**Giải pháp:** thêm badge nhỏ cố định ở góc dưới trái in `Build: <tên bản> · <ngày>`, nhìn một cái là biết ngay đang xem bản nào. Đặt trong `design-system/patterns/sidebar.js` vì file này được **mọi trang preview lẫn prototype** nạp — phủ hết mà không phải sửa từng trang. Bấm vào badge thì ẩn đi (khỏi vướng khi chụp màn hình). Mỗi lần đóng gói chỉ cần sửa một hằng số `window.SD_KIT_BUILD`.

**Files chạm:** `design-system/patterns/sidebar.js` — hằng số `SD_KIT_BUILD` + IIFE gắn badge. `design-system/core/styles/sd-tokens.css` — class `.ds-build-stamp`.

**Đã verify bằng Playwright (test mới, 7 assertion):** badge hiện đúng tên bản trên cả 6 loại trang đại diện (preview index, preview component, preview pattern, prototypes index, trang prototype), không gây page error ở trang nào, và bấm vào thì biến mất.

### Fix — Dropdown field "Trạng thái" trong modal Cẩm nang là `<select>` thuần, sổ ra dropdown mặc định của trình duyệt

**Vấn đề:** Builder báo dropdown sổ xuống không đồng bộ, riêng field **Trạng thái** khác hẳn các phần còn lại.

**Cách tìm (không đoán):** viết script quét **toàn bộ** trang preview + prototype có field "Trạng thái", mở TỪNG dropdown rồi lấy vân tay computed style của panel và của item. Kết quả: **mọi `sd-select` trong kit đều ra đúng một vân tay giống hệt nhau** (`1px solid #E6E6E6 | radius 4px | shadow 0 4px 12px rgba(0,0,0,.12) | max-height 240px`, item `36px / 8px 12px / 14px`) — tức `sd-select` không hề lệch. Chỗ lệch là những thẻ **`<select>` thuần** còn sót, vì chúng sổ ra dropdown mặc định của trình duyệt chứ không phải panel của DS.

**Thủ phạm đúng chỗ Builder nêu:** `prototypes/cam-nang-phan-quyen/quan-ly-cam-nang.html`, modal "Tạo/Sửa Cẩm nang" — hai field trên là `sd-input` và `sd-textarea`, riêng **Trạng thái là `<select id="hb-status">` thuần kèm inline style** (`border-radius: 6px`, `padding: 8px 12px`, `appearance: none`...). Vi phạm cả Rule 0 (DS có sẵn thì bắt buộc dùng `sd-*`) lẫn Rule 11 (không hardcode inline style).

**Giải pháp:** đổi sang `<sd-select>` với đúng 2 option cũ. **Không phải sửa một dòng JS nào** — code cũ chỉ đọc/ghi `.value` (4 chỗ), mà `SdSelect` có sẵn getter/setter `value` (bí danh của `model`).

**Đã kiểm, KHÔNG phải lỗi do thay đổi này:** modal hiện chữ "Trạng thái" hai lần (label ngoài + label nổi của component). Đo lại cả 4 field thì **cả `sd-input` và `sd-textarea` sẵn có cũng vậy** — trang này vốn đặt một thẻ `<label>` riêng bên ngoài mỗi field bên cạnh `label` của chính component. Là pattern sẵn có của trang, không phải do đổi sang `sd-select`; muốn gọn thì phải dọn cả 4 field, không riêng field này.

**Còn tồn — các `<select>` thuần khác (chưa sửa, ngoài phạm vi Builder nêu):**

| Chỗ | Số lượng | Dùng làm gì |
|---|---|---|
| `sd-table` (DS) — footer phân trang | 1 (lặp ở mọi bảng có `paginated`) | Chọn số dòng/trang. Core dùng paginator riêng với select có panel tuỳ biến, nên đây là chỗ DS đang lệch |
| `tao-workitem.html` / `sua-workitem.html` | 23 + 24 | Bộ dựng điều kiện — `memory.html` của feature đã ghi đây là phần rủi ro nhất vì JS đang gọi `.options` 17 lần và `.selectedIndex` 10 lần, thứ `sd-select` không có |
| `chi-tiet-workitem.html` | 5 | Select điều kiện ngân sách / hợp đồng |
| `danh-sach-workitem.html` | 4 | Lọc cẩm nang, uỷ quyền, số dòng/trang |
| `danh-sach-luong` / `danh-sach-position` / `uy-quyen-noi-bo` / `lich-su-sync` | 1–2 mỗi trang | Số dòng/trang |
| `tra-cuu-cam-nang.html` / `-v2.html` | 2 mỗi trang | Bộ lọc scope, dựng bằng chuỗi JS |

Số đo cho thấy chúng lệch nhau cả với nhau chứ không riêng với `sd-select`: viền `#BFBFBF` / `#E6E6E6` / `#EBECED`, bo góc 4 / 5 / 6px, cao 22 / 23 / 24 / 30 / 34 / 36px.

**Files chạm:** `prototypes/cam-nang-phan-quyen/quan-ly-cam-nang.html` — đổi `<select id="hb-status">` thành `<sd-select>`, kèm comment lý do.

**Đã verify bằng Playwright (test mới, 10 assertion):** mở modal "Tạo Cẩm nang mới" — field Trạng thái nay là `SD-SELECT`, trong modal không còn thẻ `<select>` thuần nào, mọi field đều là `sd-*`; `openCreateHandbookModal()` set được `value="active"` qua đúng code JS cũ; dropdown sổ ra là panel của `sd-select` và **vân tay style khớp đúng chuỗi chung của mọi `sd-select` trong kit** (panel lẫn item); đủ 2 option đúng nội dung; chọn "Ngừng áp dụng" thì `.value` ra `"inactive"` đúng đường mà `saveHandbook()` đọc. Chạy lại toàn bộ 157 assertion của các đợt trước — không ảnh hưởng gì.

### Fix — Icon `sd-inform`: neutral/inform/positive viền còn warning/negative đặc → ép cả 5 dùng bộ filled

**Vấn đề:** Đúng lỗi đã nêu ở mục toast ngay dưới, lần này trên banner: Builder báo icon của **Info** và **Positive** đang nét viền trong khi Warning/Negative đã đặc. Nguyên nhân giống hệt — cả 5 type cùng khai `material-icons-outlined`, nhưng font Material Icons Outlined **không có bản nét viền cho `warning` và `error`** nên hai cái đó vẫn vẽ đặc, còn `info`/`check_circle` thì có.

**Giải pháp:** Icon trạng thái của `sd-inform` đổi sang bộ **filled** (`material-icons`). Tên glyph giữ nguyên, `.si-icon` đã khoá `font-size: 20px !important` nên cỡ không đổi, màu riêng từng type cũng giữ nguyên.

**Có đổi thêm `neutral` dù Builder chỉ nêu Info và Positive:** `neutral` dùng **chung glyph `info`** với `inform`, để outlined thì hai banner cùng một glyph lại khác kiểu — thành lỗi mới. Nên đổi cả cụm cho nhất quán. Nếu Builder muốn giữ `neutral` nét viền thì nói, sửa lại một dòng.

**Nút đóng KHÔNG đổi:** `si-close` vẫn `material-icons-outlined` — đó là icon hành động, không phải icon trạng thái, vẫn theo Rule 4.

**Đối chiếu Core:** `SdInform` để `fontSet` mặc định `undefined` → rơi về `DefaultSdIconSet = 'material-icons-outlined'`, tức **Core mặc định cũng outlined và cũng lệch y hệt**. Nhưng khác vụ toast (toast hardcode SVG nét viền, không cho đổi), ở đây Core **phơi sẵn input `fontSet`** để đổi bộ icon — nên chọn filled là cấu hình thư viện hỗ trợ sẵn, không phải bịa thêm gì.

**Phát hiện thêm khi test (chưa sửa, ngoài phạm vi):** kit **không tự định nghĩa** rule gốc `.material-icons-outlined { font-family: ... }` ở đâu cả — chỉ có vài override `font-size` theo ngữ cảnh; base rule đến từ stylesheet của Google Fonts. Trong khi `.material-icons` thì **có** định nghĩa sẵn trong `utilities.css`. Hệ quả: mạng chặn Google Fonts thì icon outlined mất luôn cả khai báo font-family (rơi về font kế thừa), còn icon filled ít nhất vẫn giữ đúng họ font. Đáng cân nhắc bổ sung rule gốc cho outlined vào `utilities.css`.

**Files chạm:** `design-system/sd-components/sd-components.js` — `SdInform._render()` đổi class `.si-icon` sang `material-icons`, kèm khối ghi chú lý do. `design-system/components/sd-interactive.md` — ghi rõ icon trạng thái dùng bộ filled, nút đóng vẫn outlined, kèm đối chiếu Core.

**Đã verify bằng Playwright (test mới, 11 assertion):** đọc computed style icon của cả 5 type trên trang preview — cùng một `font-family` là `"Material Icons"` (không còn Outlined), `inform` và `positive` đúng là filled với glyph `info`/`check_circle`, `neutral` cùng bộ font với `inform` nên không lệch kiểu, `warning`/`negative` giữ nguyên glyph, cỡ vẫn 20px ở cả 5, 5 type vẫn ra 5 màu khác nhau, và **nút đóng vẫn giữ class `material-icons-outlined`**. Chạy lại toàn bộ 146 assertion của các đợt trước — không ảnh hưởng gì.

### Fix — Icon toast của `SdNotifyService`: 4 loại lệch nhau, 2 đặc 2 viền → ép cả 4 dùng bộ filled

**Vấn đề:** Builder báo toast Success và Info hiện icon **nét viền**, trong khi Warning và Error hiện icon **đặc** — 4 loại trông không đồng bộ. Nguyên nhân: cả 4 cùng khai `material-icons-outlined`, nhưng trong font Material Icons Outlined thì `warning` và `error` **không có bản nét viền** nên vẫn vẽ đặc, còn `check_circle` và `info` thì có. Cùng một class mà ra hai kiểu.

**Giải pháp:** Ép cả 4 dùng bộ **filled** (`material-icons`) thay vì outlined — đồng bộ chắc chắn, không phụ thuộc việc từng glyph có bản outlined hay không. Tên glyph giữ nguyên (`check_circle` / `info` / `warning` / `error`), chỉ đổi font family nên cỡ 20px và màu riêng theo từng type không đổi.

**Không phá Rule 4 của AGENTS.md:** rule cấm dùng `material-icons` filled, nhưng `STATUS_MAP` của `sd-badge` đã có sẵn cơ chế `filled: true` và đang dùng đúng bộ filled cho `success`/`warning`/`error` — tức ngoại lệ cho **icon trạng thái ngữ nghĩa** đã có tiền lệ trong kit. Toast rơi đúng nhóm đó. Đã ghi chú lý do ngay tại chỗ sửa.

**Đối chiếu Core (ghi ra để không ai tưởng là mirror sai):** đã mở `toast.component.html` + SCSS của `@sdcorejs/angular@22.2.12` — toast thật **không dùng icon font**, nó vẽ inline SVG với `fill: none; stroke: currentColor; stroke-width: 1.8`, tức **cả 4 đều là nét viền**, đặt trong vòng tròn nền nhạt 32px (`--sd-{type}-light`). Vậy chọn filled là **khác biệt CÓ CHỦ Ý theo yêu cầu Builder**, không phải mirror sai. Muốn bám đúng Core thì thay bằng bộ SVG đó (giữ nguyên trong ghi chú code để lần sau khỏi tra lại).

**Files chạm:** `design-system/sd-components/sd-components.js` — `SdNotifyService._render()` đổi class icon sang `material-icons`, thêm khối ghi chú lý do cạnh `SD_NOTIFY_ICONS`. `design-system/core/styles/sd-tokens.css` — `.sd-toast-message` đổi sang T14R + màu Default. `design-system/components/sd-service.md` — ghi rõ toast dùng bộ filled + cỡ chữ/màu của description + đối chiếu Core.

**Còn tồn (chưa sửa vì ngoài phạm vi Builder nêu):** `sd-inform` dính **đúng lỗi này** — cùng bộ `check_circle`/`info`/`warning`/`error` trên `material-icons-outlined`, nên banner Success/Info cũng sẽ viền còn Warning/Error đặc. Cần thì đồng bộ nốt.

**Bồi thêm cùng đợt — text description của toast đổi sang T14R + màu Default:** trước đây `.sd-toast-message` để `font-size: 13px` và màu xám phụ `--sd-black400` (#757575) — 13px không nằm trong thang chữ của kit, và màu xám làm phần nội dung đọc mờ hơn tiêu đề. Nay đổi thành **T14R** (14px / 400 / line-height 20px, đúng class `.T14R` của kit) và **màu Default** `--sd-black500` (#212121, cùng màu tiêu đề). Trùng luôn với Core: `.sd-toast__body` của thư viện để `font-size: 14px` và **không set color**, tức kế thừa màu chữ mặc định.

**Đã verify bằng Playwright (test mới, 14 assertion):** bắn lần lượt cả 4 loại toast (bắn 4 cái một lúc thì cái thứ 4 nằm hàng chờ do `SD_NOTIFY_MAX_VISIBLE = 3` — hành vi có sẵn, không phải lỗi) rồi đo computed style từng icon: cả 4 cùng một `font-family` là `"Material Icons"` (không phải Outlined), không còn class `material-icons-outlined` nào trong toast, glyph đúng tên từng loại, cỡ vẫn 20px, và 4 type vẫn giữ đúng 4 màu khác nhau. Thêm 4 assertion cho description: cỡ/đậm/line-height **khớp đúng class `.T14R`** (đo bằng cách dựng thẳng một thẻ `.T14R` rồi so, không hardcode số), không còn 13px, màu ra đúng #212121 và cùng màu với tiêu đề. Chạy lại toàn bộ 132 assertion của các đợt trước — không ảnh hưởng gì.

### Changed — `sd-anchor` mirror lại đầy đủ theo Portal (thiếu 4 input thật, hiểu NGƯỢC `overScroll`, hình thức sai hẳn kiểu)

**Nguồn đối chiếu:** `types/sdcorejs-angular-components-anchor.d.ts` + `anchor.component.ts/.html`, `anchor-nav.component.ts/.html` và SCSS đã biên dịch, tất cả lấy từ gói npm `@sdcorejs/angular@22.2.12`. Làm đúng bài học của `sd-checkbox` ngay trước đó: **không đọc trang demo rồi suy ra** — hai trang `/component/anchor/basic` và `/component/anchor/with-section` chỉ bày 4 input (sidebarWidth, ellipsis, overScroll, hideNav), đúng bằng những gì mirror cũ có, nên nhìn demo là tưởng đã đủ. Đọc `.d.ts` mới thấy thiếu hẳn 4 thứ. Và **dựng trang so sánh đặt anchor THẬT cạnh anchor của kit rồi chụp ảnh** trước khi sửa, thay vì tự đánh giá.

**Thiếu — 4 input thật chưa hề có trong kit:**

| Input | Mặc định | Ghi chú |
|---|---|---|
| `color` | `primary` | 6 giá trị `Color`; đổi màu mục active: thanh dọc trái + chữ + icon, qua biến `--anchor-active-color` |
| `hideNavOnMobile` | **`true`** | Tự ẩn nav khi < 768px (breakpoint mobile của `SdViewportService`). Mặc định TRUE — mirror cũ không có nên nav luôn hiện |
| `autoId` (sd-anchor) | — | Sinh `components-anchor-{autoId}` |
| `key` (sd-anchor-item) | — | Ghép thành `data-autoid="components-anchor-{autoId}-{key}"` trên đúng mục nav |

**Sai — `overScroll` bị hiểu NGƯỢC.** Thư viện: `overScroll=false` (mặc định) thì THÊM class `c-stop-scroll-propagation` = `overscroll-behavior: contain`, tức **chặn** cuộn lan ra trang ngoài; `true` thì cho lan. Mirror cũ lại đi chèn `padding-bottom` giả vào cuối nội dung "để mục cuối cũng highlight được" — không liên quan gì tới ý nghĩa thật của input này. Đã bỏ hẳn phần chèn padding, làm đúng theo class.

**Sai — hình thức khác hẳn kiểu.** Ảnh so sánh cho thấy mirror cũ dựng thành "khung 2 cột có viền, mục active là pill bo tròn nền nhạt", còn Core là mục lục kiểu **thanh dọc bên trái mỗi mục**:

| | Core thật | Mirror cũ |
|---|---|---|
| Khung ngoài | không viền, không nền, không bo | khung có viền + bo + nền trắng |
| Mục nav | `border-left: 2px` xám | pill bo tròn |
| Active | thanh + chữ + icon đổi màu, **đậm 700**, KHÔNG nền | nền `primary-light`, chữ primary, đậm 500 |
| Padding mục | 8px 24px | 8px 12px |
| Hover | **không có** | đổi nền xám |
| Vùng cuộn | cả `.c-anchor-vertical`, nav dính `position: sticky` | chỉ `.c-anchor-content` cuộn, nav có kẻ dọc ngăn cách |
| Gap nội dung ↔ nav | 16px | 0 (thay bằng đường kẻ) |
| Icon | 20px (size md của `sd-icon`) | 16px |

**Sai — cơ chế active + click.** Thư viện dùng `IntersectionObserver` (root = wrapper, threshold 0, lấy section **đầu tiên đang nhìn thấy**) và seed sẵn về section đầu; click thì **debounce 200ms** rồi cuộn `behavior: "smooth"`. Mirror cũ so `offsetTop - scrollTop <= 80` và gán thẳng `scrollTop` (giật, không mượt). Đã làm lại theo đúng thư viện. Nav item cũng đổi từ `<a href="#">` (bấm vào là thêm dấu `#` vào URL) sang `<div tabindex="0">` + click/Enter như thư viện.

**Khác biệt CÓ CHỦ Ý:** thư viện bọc nội dung mỗi item trong `<section>`; mirror giữ nguyên node gốc, không bọc — đã kiểm SCSS của `sd-anchor-item` **rỗng hoàn toàn** nên thẻ đó không có tác dụng thị giác nào, bọc thêm chỉ khiến MutationObserver của kit phải xử lý vòng lặp vô ích. `containerHeight` vẫn KHÔNG dựng (chỉ là biến chiều cao thẻ bọc của trang demo, không phải input) — kết luận cũ vẫn đúng.

**Files chạm:**

- `design-system/sd-components/sd-components.js` — viết lại `SdAnchor` (+ `key` cho `SdAnchorItem`): `observedAttributes` đủ API thật, `_boolAttr` mirror `booleanAttribute`, `_navHidden` gộp `hideNav` + `hideNavOnMobile` + breakpoint, cấu trúc nav lồng 2 lớp `.c-anchor-list` đúng `anchor.component` + `anchor-nav`, `IntersectionObserver`, click debounce + smooth scroll, `data-autoid`, listener `resize`.
- `design-system/core/styles/sd-tokens.css` — viết lại khối `--- sd-anchor ---` theo SCSS gốc (bỏ viền/nền/bo khung ngoài, `gap: 16px`, wrapper cuộn, nav `sticky`, item `border-left`, active đậm 700 không nền, bỏ hover, `ellipsis` đặt trên thẻ text, icon 20px).
- `design-system/preview/components/anchor.html` — SSOT: thêm 4 section mới (color / overScroll đúng nghĩa / hideNavOnMobile / autoId+key), cập nhật 2 bảng Attributes + subtitle.
- `design-system/components/sd-layout.md` — bảng attribute theo API thật, khối "3 điểm dễ hiểu sai", mô tả hình thức và cơ chế scroll tracking mới.

**Bồi thêm sau khi Builder xem (2026-09-24) — tiêu đề dài phải XUỐNG DÒNG, không cắt ba chấm:** Builder báo "khi chữ dài hơn thì đang 3 chấm chứ không phải xuống dòng". Rà lại: trong `sd-anchor` **chỉ đúng một chỗ** cắt ba chấm là demo có gắn `ellipsis`, còn mặc định đã xuống dòng sẵn (đo 11 anchor trên trang preview: chỉ 1 cái `truncated: true`, đúng cái khai `ellipsis`). Builder chốt **bỏ `ellipsis` khỏi demo**, giữ input trong API vì thư viện có thật. Đã đổi section đó sang minh hoạ tiêu đề dài xuống dòng (thêm 1 mục tiêu đề 5 dòng có icon để thấy rõ), đổi tên section và bảng attribute ghi rõ "kit không dùng `ellipsis`".

**Và bắt được một lỗi thật khi test tình huống dễ vỡ:** dựng nav thấp (220px) với 5 mục tiêu đề rất dài → tổng chiều cao mục vượt nav, flex bóp từng mục (`flex-shrink` mặc định = 1) và `overflow: hidden` của mục **xén mất chữ đã xuống dòng** — đo được chữ cao 100px bị nhồi vào ô 43px, cả 5 mục đều bị. **SCSS gốc của thư viện cũng dính lỗi này** (không có `flex-shrink: 0`), nhưng vì Builder vừa chốt "chữ phải đọc được đủ" nên kit sửa: `flex: 0 0 auto` cho mục + cho nav tự cuộn (`max-height: 100%; overflow-y: auto`) khi tràn. Đây là **khác biệt có chủ ý**, đã ghi rõ trong CSS và `sd-layout.md`; trường hợp mục lục vừa khung (đa số) thì hai dòng này không đổi gì — script đo parity với anchor thật chạy lại vẫn báo giống hệt.

**Và một lỗi thứ hai lòi ra ngay trong lúc test chỗ sửa trên:** bấm mục thứ 3 thì mục thứ 2 lại sáng. Nguyên nhân: cuộn tới đúng đầu một section thì **đáy section trước nằm ĐÚNG mép trên wrapper**, phần giao có diện tích 0 mà trình duyệt vẫn báo `isIntersecting = true`, nên section trước thắng vòng lặp "lấy section đầu tiên đang nhìn thấy" và đè mất mục vừa bấm. **Thư viện thật cũng dính đúng chỗ này** (cùng vòng lặp, cùng `threshold: 0`), chỉ là kết quả tuỳ thời điểm callback chạy nên lúc đúng lúc sai — chạy 3 lần ra 3 kiểu. Đã làm cho xác định: quyết định active bằng **hình học** (đòi giao nhau tối thiểu 1px) thay vì tin mỗi tập `_visible` của observer. Cùng ý đồ với thư viện, nhưng ra kết quả ổn định và đúng thứ người dùng đang thực sự nhìn thấy.

**Đã verify bằng Playwright (2 file test, 28 assertion):** 22 assertion trên trang preview — cấu trúc nội dung-trước/nav-sau và nav lồng 2 lớp; vùng cuộn đúng là `.c-anchor-vertical` chứ không phải `.c-anchor-content`; gap 16px; nav `sticky top 0`; mặc định có class chặn cuộn lan còn `overscroll` thì bỏ class (đảo đúng chiều); 3 màu active khác nhau và thanh/chữ/icon cùng màu; active đậm 700 không nền, mục thường 400; `ellipsis` đặt đúng trên thẻ text và có tác dụng thật; `hideNav` ẩn hẳn; `autoId`+`key` sinh đúng `data-autoid` và thiếu một trong hai thì không sinh; click có debounce 200ms, cuộn tới đúng mục, đổi active; scroll tracking tự đổi active theo vị trí cuộn. 6 assertion riêng cho mobile — 1280px nav hiện, thu xuống 500px thì **mặc định tự ẩn nav**, `hidenavonmobile="false"` vẫn giữ, resize ngược lại nav hiện lại và vẫn có mục active. Thêm script đo computed style **so thẳng anchor của kit với anchor THẬT dựng bằng markup + CSS gốc**: không còn điểm lệch nào ở toàn bộ thuộc tính đo được.

### Fix — `sd-checkbox` "nhìn chưa giống Core": dựng lại phần HÌNH THỨC bám đúng mat-checkbox thật

**Vấn đề:** Bản mirror ở mục trên đã đúng API nhưng Builder xem xong báo "kiểm tra lại đúng chính xác theo core chưa vì tôi nhìn vào đang chưa giống". Lần này KHÔNG đoán nữa: tải luôn `@angular/material@22.1.6` (đúng version `portal-template/package.json` khai) để lấy CSS + template gốc của `mat-checkbox`, rồi **dựng một trang so sánh đặt mat-checkbox THẬT cạnh sd-checkbox của kit, cùng màu brand, chụp ảnh đối chiếu**. Nhìn ảnh là ra ngay 6 chỗ lệch — trong đó có chỗ lệch nặng mà test API không thể bắt được:

| | Core thật (mat-checkbox) | Kit (bản trước) |
|---|---|---|
| Dấu tích | SVG path `M1.73,12.91 8.1,19.28 22.79,4.59`, nét 3.12px | **icon font Material** → mạng chặn Google Fonts là hiện ra ô vuông ký tự lạ |
| Ô tích | 18px (sm 14 / lg 22) | 16px (sm 14 / lg 20) |
| Viền | 2px | 1.5px |
| Bo góc | 2px (gần vuông) | 4px (tròn hơn rõ rệt) |
| Nền khi chưa tích | trong suốt | trắng đặc |
| Hover khi chưa tích | chỉ đậm viền + lớp state layer tròn mờ | **đổ nền primary-light**, không có state layer |
| Disabled | chuyển xám, ô và dấu tích vẫn rõ | làm mờ `opacity:.4` cả cụm → nhợt hẳn |
| Gap tới nhãn | 4px (sm 2 / lg 6) | 8px cố định |

Gốc rễ: phần CSS checkbox của kit dựng theo ghi chú Figma (`node 21:637`: "1 cỡ duy nhất, box 16, hit 24, bo 4, viền 1.5, gap 8"), còn Core lại là mat-checkbox của Material. Hai nguồn này **mâu thuẫn nhau về số đo**, và bản trước chọn giữ Figma để trang cũ không xê dịch. Builder yêu cầu giống Core nên lần này **ưu tiên Core**, chấp nhận ô tích to hơn 2px so với trang đã tạo.

**Giải pháp:** Viết lại toàn bộ khối CSS `sd-checkbox` và phần markup indicator theo đúng số đo MDC ở bảng trên: thêm lớp state layer tròn (hover .08 / focus .12 đúng `--mat-sys-*-state-layer-opacity`), dấu tích SVG chạy nét bằng `stroke-dashoffset` và gạch "chọn một phần" bằng `scaleX` — đúng cơ chế MDC; disabled chuyển xám theo Core thay vì mờ opacity. Màu vẫn lấy từ token brand OMEU (portal vốn cho theme lại nên khác màu là đúng, không phải lỗi).

**Vì sao dấu tích chuyển sang SVG dù Rule 4 của AGENTS.md cấm inline SVG cho icon:** Rule 4 nói về *icon chọn theo tên* trong nội dung trang. Dấu tích ở đây là *indicator của chính control*, và thư viện thật cũng vẽ bằng SVG chứ không bằng icon font. Quan trọng hơn: dùng icon font khiến ô tích **hiện ra ô vuông ký tự lạ khi mạng chặn Google Fonts** — chụp lại preview trong môi trường bị chặn thấy rõ, và đây nhiều khả năng chính là thứ Builder nhìn thấy. Đổi sang SVG thì checkbox hết phụ thuộc font ngoài.

**Files chạm:** `design-system/core/styles/sd-tokens.css` — viết lại khối `--- sd-checkbox styles ---` (số đo theo biến `--sd-cb-size`/`-layer`/`-gap`, state layer, SVG checkmark, mixedmark, disabled theo Core, color/error giữ nguyên hành vi). `design-system/sd-components/sd-components.js` — `SdCheckbox._render()` đổi 2 span icon font thành `<svg>` + `<span class="c-checkbox-mixedmark">` + `<span class="c-checkbox-ripple">`; cập nhật khối ghi chú đầu component.

**Đã verify:** thêm file test `test-checkbox-core-parity.mjs` **đo computed style và so thẳng với số đo lấy từ CSS gốc của Material** (không eyeball): 20 assertion — ô 14/18/22, state layer 32/40/48, gap 2/4/6 khớp từng cỡ; viền 2px; bo 2px; nền trong suốt khi chưa tích; đúng path SVG của MDC; nét 3.12px; **không còn element `.material-icons-outlined` nào trong checkbox**; có mixedmark; có state layer; tích vào thì đổ nền brand + dấu tích hiện + nét chạy hết; indeterminate thì gạch ngang hiện và dấu tích ẩn. Cộng với 20 assertion API + 9 regression của mục trên và 53 assertion của các đợt trước — **tổng 102 assertion, không FAIL**. Ảnh so sánh Core-cạnh-Kit sau khi sửa: hai hàng nhìn như một.

**Lưu ý cho Builder:** `sd-radio` hiện vẫn đang theo số đo Figma cũ (viền mảnh, bo tròn, icon font) nên đặt cạnh checkbox mới sẽ thấy lệch nhau. Chưa đụng vì ngoài phạm vi yêu cầu — cần thì rà nốt cho đồng bộ.

### Changed — `sd-checkbox` mirror lại đầy đủ theo Portal (thiếu 5 input thật, thừa 4 input bịa)

**Nguồn đối chiếu (đã lấy source THẬT, không suy đoán từ trang demo):** `types/sdcorejs-angular-forms-checkbox.d.ts` + `checkbox.component.ts`/`.html` lấy từ `sourcesContent` của source map trong gói npm **`@sdcorejs/angular@22.2.12`**, cộng `checkbox.component.scss` đã biên dịch trong metadata component, và VI_MESSAGES của gói i18n. Lý do phải lấy tới source: trang demo `/form/checkbox` **chỉ phơi ra 5 thuộc tính** (label/color/disabled/viewed/inlineError) — thiếu hẳn `size`, `autoId`, `name`, và mô tả trên trang còn ghi sai là "hỗ trợ màu primary/warn" trong khi type thật là đủ 6 màu `Color`. Chỉ nhìn trang demo là mirror sẽ thiếu. (Vẫn giữ nguyên cảnh báo AGENTS.md: KHÔNG dùng `@sd-angular/core` — package khác, API khác.)

**Thiếu — 5 input thật chưa hề có trong kit, nay bổ sung đủ:**

| Input | Giá trị | Mặc định | Ghi chú mirror |
|---|---|---|---|
| `color` | primary·secondary·info·success·warning·error | `primary` | Chỉ đổi màu ô **đã tích** + vòng focus — thư viện chỉ ghi đè nhóm biến `--mdc-checkbox-selected-*` nên lúc chưa tích mọi màu viền giống hệt nhau |
| `size` | sm·md·lg | `md` | Đổi cỡ ô + khoảng cách tới label, **không** đổi cỡ chữ label (đúng thư viện) |
| `viewed` | false·true·`inline` | `false` | **Tam trạng thái**, không phải boolean — xem mục dưới |
| `inlineError` | string | `''` | Chuỗi lỗi dưới ô, chỉ hiện sau khi touched |
| `autoId` | string | — | Sinh `data-autoid="forms-checkbox-{autoId}"` trên input (hook automation test) |

Kèm 3 data attribute thật của control bên trong: `data-disabled`, `data-empty` (theo `sdIsEmpty` — model chưa set thì `"true"`), `data-value`; và `sd-change` nay gộp đúng cả `modelChange` lẫn `sdChange` của thư viện.

**Thừa — 4 attribute KHÔNG tồn tại trên `SdCheckbox` thật.** Đúng loại lỗi "bịa API" mà AGENTS.md cảnh báo (cùng loại với shift+click multi-sort đã bỏ ở `sd-table`): `indeterminate`, `helperText`, `error` (boolean), `value`. Khác với multi-sort, **lần này KHÔNG xoá thẳng** vì 4 attribute này đang được dùng trong trang đã tạo (`sua-orgbase.html`, demo parent/child…) — xoá là vỡ trang người ta đã làm, mà build.md cũng ghi rõ "không break backward compatibility với pages đã generate". Cách xử lý: **giữ chạy được nhưng tách hẳn ra bảng "Legacy — KHÔNG có trong thư viện thật, trang mới không dùng"** ở cả preview lẫn `sd-interactive.md`, kèm chỉ dẫn dùng gì thay thế. Riêng `indeterminate`: đã tra `types/sdcorejs-angular-components-table.d.ts` — thư viện thật đặt nó trên mat-checkbox **nội bộ của SdTable** (`[indeterminate]="isGroupIndeterminate(item)"`), không phơi ra trên `sd-checkbox`; kit cũng đúng như vậy sẵn rồi (`sd-table` tự dựng `<input type="checkbox">` cho ô chọn-tất-cả, không phụ thuộc attribute này), nên không có gì phải sửa ở `sd-table`.

**3 chi tiết dễ mirror sai, đã bắt đúng theo source:**

- **`viewed` là tam trạng thái.** `true` = khối xem tĩnh, `inline` = vẫn tích được, và **`disabled` + `inline` → rơi về xem tĩnh** (`sdViewedInline`: "không thể sửa một control đang bị khoá"). Thêm nữa transform là `booleanAttribute` nên **`viewed="false"` phải là FALSE**, chứ không phải "có attribute nên là true" — chỗ này nếu dùng `hasAttribute()` như thói quen là sai ngay. `disabled` cũng dùng đúng `booleanAttribute` vì lý do đó.
- **Chuỗi view mode là "Có"/"Không"**, lấy từ `core.form.checkbox.checked/unchecked` trong VI_MESSAGES — **không phải "Bật"/"Tắt"** (đó là `core.form.switch.on/off` của `sd-switch`, rất dễ chép nhầm sang vì `sd-switch` là control boolean gần nhất trong kit).
- **`inlineError` chỉ hiện SAU KHI người dùng chạm vào ô** (`formControl.errors?.['inlineError'] && formControl.touched`), mới tải trang thì chưa thấy gì. Giữ đúng hành vi này thay vì hiện ngay cho "dễ thấy", vì `sd-input` của kit cũng đã báo lỗi theo `touched` — sửa lệch đi sẽ thành hai kiểu báo lỗi khác nhau trong cùng một kit. Preview có ghi rõ "click vào ô để thấy lỗi hiện ra" để không ai tưởng là hỏng.

**Khác biệt CÓ CHỦ Ý so với thư viện (ghi ra để không bị hiểu là sót):**

- Thư viện đặt màu bằng class host `.sd-c-{color}` và cỡ bằng `[data-size]`; kit dùng selector attribute `sd-checkbox[color=…]` / `[size=…]` — cùng kết quả, đồng bộ với cách `sd-switch` đã làm từ trước.
- ~~Cỡ `md` giữ nguyên số đo Figma của kit~~ — **đã đảo lại ở mục ngay dưới** sau khi Builder xem và báo "nhìn chưa giống"; nay theo đúng số đo Material.
- View mode dùng khung `.sd-view-mode` + `.T14R.text-black400` như mọi control khác của kit (thư viện dùng `.text-secondary`).
- Không mirror input thứ 10 `form` (`ɵSdFormControlParent`) — thuần Angular Reactive Forms, không có nghĩa trong HTML tĩnh.

**Files chạm:**

- `design-system/sd-components/sd-components.js` — viết lại `SdCheckbox`: `observedAttributes` đủ API thật, `_boolAttr()` mirror `booleanAttribute`, nhánh render view-mode, data attributes, nhánh `inlineError` theo `touched`; giữ nguyên `get/set model` + bí danh `checked`.
- `design-system/core/styles/sd-tokens.css` — thêm biến thể `size` (sm/lg) và `color` (5 màu ngoài primary: nền khi tích, hover đậm một bậc, vòng focus). Không xoá rule nào sẵn có.
- `design-system/preview/components/checkbox.html` — SSOT: thêm 4 section mới (Color / Size / inlineError / viewed), tách section "Legacy", cập nhật bảng Attributes + bảng Legacy + ví dụ cú pháp + subtitle.
- `design-system/components/sd-interactive.md` — bảng attribute theo API thật, 3 ghi chú dễ hiểu sai, bảng Legacy kèm phương án thay thế, ví dụ khớp preview.
- `design-system/preview/index.html` — card `sd-checkbox` mô tả lại theo API mới (cũ ghi "8 states").

**Đã verify bằng Playwright (2 file test, 29 assertion):** 20 assertion cho API mới — 6 màu khi tích ra màu khác nhau / chưa tích thì viền 6 màu giống hệt nhau (đúng thư viện); sm<md<lg và **md vẫn đúng 16px** (không xê dịch trang cũ) / cỡ chữ label không đổi theo size; `viewed="true"` đọc ra đúng "Có"/"Không"; `viewed="inline"` vẫn tương tác được; `inline`+`disabled` rơi về xem tĩnh; **`viewed="false"` KHÔNG viewed** (đúng `booleanAttribute`); `inlineError` chưa hiện lúc tải, hiện sau khi click, và **giữ nguyên tick user vừa bấm sau khi vẽ lại**; `data-autoid`/`data-empty`/`data-value` đúng trước và sau khi tích; 3 attribute legacy vẫn chạy; `sd-change` + `model`/`checked` đúng. 9 assertion regression — demo parent/child (legacy `indeterminate`) vẫn chuyển đúng 3 trạng thái, và 5 trang khác đang dùng `sd-checkbox` (`query-bar`, `select`, `table`, `danh-sach-luong`, `sua-orgbase` — 18 checkbox) đều render xong, không page error.

**Một lỗi tự bắt được trong lúc test (không lọt ra ngoài):** `data-empty`/`data-value` bên thư viện là computed signal nên đổi ngay khi model đổi, còn mirror ban đầu chỉ đặt chúng lúc render nên tích xong vẫn còn `data-empty="true"`. Đã sửa: cập nhật thẳng 2 attribute đó trong handler `change`, vẫn giữ nguyên tắc "không vẽ lại cả cụm khi chỉ đổi tick".


---

### Fixed — `sd-stepper` rà soát theo `#c-stepper`: **chế độ DỌC dựng sai bố cục** + 6 chỗ số đo (2026-10-12)

Chạy đủ **ba phép** của `RA-SOAT-2-CHIEU.md`. Bố cục **ngang** (mặc định) đã khớp sẵn từ đợt 10-11 — đo lại bằng harness: cao 40px, đệm 0 24px, vòng tròn 24×24 bo tròn, cách nhãn 8px, đường nối 1px `rgba(0,0,0,.12)` margin `0 -16px` min-width 32px, nhãn 14/500, màu nền/chữ của 4 trạng thái vòng tròn — **tất cả trùng khít**. Lỗi nằm ở hai biến thể còn lại.

**1. `orientation="vertical"` — kit dựng MỘT BỐ CỤC KHÁC.**

Catalog (nhãn biến thể ghi thẳng: *"nội dung mở dưới bước đang chọn"*):

    .mat-stepper-vertical                       display:block
      .mat-step
        mat-step-header.mat-vertical-stepper-header      đệm 8px 24px, cao 24px
        .mat-vertical-content-container.mat-stepper-vertical-line
            display:grid · grid-template-rows:0fr → 1fr khi mở · margin-left:36px
            đường kẻ dọc = ::before, left:0, 1px
          .mat-vertical-stepper-content > .mat-vertical-content   đệm 0 24px 24px

Kit dựng **hai cột**: thanh bước thành cột trái rộng `240px`, toàn bộ nội dung dồn sang cột phải. Bố cục đó **không có trong mốc chuẩn**. Đã dựng lại: mỗi bước là một khối, nội dung mở ra ngay dưới header của chính nó, đường kẻ dọc là `::before` của khối nội dung thụt `36px` (= 24px đệm header + nửa vòng tròn 12px) nên nối đúng tâm vòng tròn này xuống tâm vòng tròn kế, và **bước cuối không kéo kẻ xuống nữa** (`.mat-step:last-child`).

**2. `labelPosition="bottom"` — bốn số đo sai:**

| Chỗ | Catalog | Kit trước |
|---|---|---|
| đệm header | `calc((40px−24px)/2) 24px` = **8px 24px** | `12px 8px` |
| `box-sizing` | `border-box` | `content-box` |
| `min-width` | không có | **`96px`** (kit tự thêm — Rule 18) |
| container `align-items` | `flex-start` | `center` |
| vị trí đường nối | `top = (40−24)/2 + 12 = **20px**` | tính theo **72px** (mặc định Material) → lệch 12px |

**3. Thanh bước ngang tự xuống dòng.** Kit thêm `flex-wrap: wrap` + `row-gap: 8px`; catalog là `white-space:nowrap`, không wrap. Vì đường nối có `margin: 0 -16px` nên khi xuống dòng thì đoạn nối thừa thò ra đầu dòng dưới. Đã bỏ (Rule 18).

**3b. `labelPosition="bottom"` — đường nối BỊ HỞ HAI ĐẦU.** Builder gửi ảnh chụp Core: ở đó đường nối chạy **liền mạch** từ mép vòng tròn này sang mép vòng tròn kia. Kit chỉ có thẻ `.sd-stepper__connector` nằm **giữa hai header**, nên hở một khoảng đúng bằng nửa bề ngang nhãn ở mỗi đầu — nhìn thành đoạn kẻ ngắn trôi lơ lửng (đo được: hở 46px và 35px).

Catalog bù hai khoảng đó bằng pseudo-element **trên chính header**:

    …-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before,
    …-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after
      { border-top:1px solid; content:""; height:0; position:absolute; width: calc(50% - 20px) }
    …:not(:first-child)::before { left: 0 }   …:not(:last-child)::after { right: 0 }
    …::before, …::after { top: calc((40px - 24px)/2 + 12px) }   /* = 20px */

`50% - 20px` = từ mép header tới chỗ cách **tâm** vòng tròn 20px (nửa vòng tròn 12 + 8 thở). Đã chép nguyên văn. Kèm theo phải bổ sung **`position: relative`** cho `.sd-stepper__step` — `.mat-step-header` của catalog có mà kit bỏ sót; thiếu nó thì hai nửa đó neo nhầm tổ tiên. Soát luôn hai khai báo còn thiếu của cùng rule đó: `overflow: hidden`, `outline: none`.

**3c. Demo `labelPosition="bottom"` trên trang preview dựng lại theo catalog** — 4 bước *Lập kế hoạch / Kiểm soát / Phê duyệt / Giải ngân*, `selectedIndex="2"`, bước 1 `editable="false"`. Biến thể này của catalog tồn tại để chỉ ra một điều mà demo cũ của kit (3 bước, không bước nào `editable="false"`) **không hề cho thấy**: bước đã qua mà **khoá sửa thì hiện dấu tích**, còn sửa được thì hiện **bút chì**.

**4. Vùng nhãn thiếu hai khai báo của `.mat-step-label`:** `min-width: 50px` (nhãn ngắn không bị bóp) và `overflow: hidden` (nhãn dài cắt kèm `…` thay vì đẩy vỡ hàng).

**5. `disableRipple` — bỏ khỏi `sd-stepper`.** Bảng API của catalog `#c-stepper` không có input này; nó đến từ gói npm 22.2.12 (mốc chuẩn CŨ) và kit vốn không vẽ ripple nên nó nhận attribute rồi chẳng làm gì. Rule 18.

**Một bẫy tự bắt được, nặng:** `SdStep.connectedCallback` gọi ngược `_rebuildHeader()` của stepper cha. Chế độ dọc phải **di chuyển** các `<sd-step>` xuống dưới từng header, mà mỗi lần chuyển node là một `connectedCallback` nữa → **đệ quy đồng bộ, tràn stack, trang treo cứng**. Ngắt `MutationObserver` KHÔNG cứu được vì callback vòng đời của custom element không đi qua observer. Phải thêm khoá `_rebuilding`.

**Verify:** `test-batch18.mjs` — **56 assertion**, phủ cả ba bố cục, **tuyến đường nối liền mạch** của `labelPosition="bottom"` (nửa trái · đoạn giữa · nửa phải khít nhau, bước đầu không có nửa trái, bước cuối không có nửa phải), và việc **đổi qua đổi lại** `orientation` mà không mất bước nào.

**Files chạm:** `design-system/sd-components/sd-components.js` (`SdStepper`: `_getSteps`, `_rebuildHeader` tách thành `_doRebuild` + khoá `_rebuilding`, `_buildStepHeader` tách ra dùng chung, `_rebuildVertical` mới, `_syncSelection`) · `design-system/core/styles/sd-tokens.css` · `design-system/preview/components/stepper.html`.

---

### Fixed — **Nội dung slot bị nhân đôi** ở 4 component (`sd-quick-action` hiện 2 icon) — 2026-10-12

Builder báo phần Quick action trong kit **có 2 icon**. Đo ra không chỉ icon: nút bị **lồng trong nút**, và lỗi có ở **bốn** component, không riêng cái Builder nhìn thấy.

**So với catalog `#c-quick-action` thì CSS và cấu trúc của kit đã đúng từ trước** (chép nguyên văn `.c-quick-action` / `-message` / `-action`, cả `:has(:empty)`). Lỗi nằm ở **cách chụp slot**.

**Cơ chế.** Bốn component chụp nội dung slot bằng `outerHTML` rồi nhả lại bằng `innerHTML`:

| Component | Slot |
|---|---|
| `sd-quick-action` | `[sdMessage]` · `[sdAction]` |
| `sd-inform` | `[sdInformAction]` + cả phần thân |
| `sd-view` | `[sdLabel]` · `[sdValue]` |
| `sd-modal-resizable` | `[sdTitle]` · `[sdBody]` · `[sdFooter]` |

`sd-components.js` định nghĩa `sd-button` ở gần đầu file, bốn component trên ở mãi dưới. Nên khi component ngoài được nâng cấp thì `sd-button` bên trong **đã render xong**; chuỗi `outerHTML` vì thế chứa luôn DOM đã render. Nhả lại sinh ra một `<sd-button>` **mới** (chưa có cờ `_harvested`) mà con của nó chính là cái nút cũ → `_harvest()` tưởng đó là nhãn được chiếu vào → **nút lồng trong nút, icon nhân đôi**.

Đo trên trang tĩnh: `sd-quick-action` 2 icon / 2 nút thật cho 1 nút khai báo · `sd-inform` 2 · `sd-view` 2 · `sd-modal-resizable` 4.

**Vì sao sống sót qua nhiều vòng test:** lỗi **chỉ tái hiện khi markup là HTML TĨNH trong trang**. Test dựng động bằng `innerHTML` rồi gắn vào DOM thì lúc đó chưa có gì được nâng cấp, nên chụp chuỗi vẫn sạch — và gần như mọi test của kit đều dựng động.

**Sửa.** Thêm helper dùng chung `sdGrabSlot` / `sdGrabRest` / `sdFillSlot`: **giữ tham chiếu NODE**, dựng khung bằng `innerHTML` rồi `appendChild` node thật vào. Node đã nâng cấp mang theo cờ của nó nên chuyển đi đâu cũng không bị hiểu lại từ đầu. Thêm một lợi ích: **event listener trang gắn vào bên trong slot vẫn sống** (chép chuỗi là mất sạch) — nay có assertion riêng cho điều này.

`sd-modal` đã làm đúng kiểu này từ đầu (có sẵn comment giải thích); nay **thống nhất cả bốn chỗ còn lại** về một helper.

**Kèm theo, cho đúng catalog hơn:** trang preview đổi hai chỗ `style="padding:…"` thành class `p-8` / `py-12` đúng như markup catalog (cũng gỡ một vi phạm Rule 11), và bổ sung tiện ích `.p-8` mà catalog có còn kit thiếu.

**Verify:** `test-batch17.mjs` — **26 assertion**, chạy trên **fixture HTML tĩnh** (điều kiện tái hiện thật), phủ cả bốn component, cả đường "`sd-view` không đánh dấu slot" mà `sd-query-bar` dựa vào, và chặn `outerHTML` quay lại trong code.

**Files chạm:** `design-system/sd-components/sd-components.js` (helper mới + `SdQuickAction`, `SdInform`, `SdView`, `SdModalResizable`) · `design-system/core/styles/sd-tokens.css` · `design-system/preview/components/quick-action.html`.

---

### Fixed — `sd-button` cỡ **lg** sai trọng số chữ; catalog tự mâu thuẫn (2026-10-12)

Builder thấy chữ trong nút mỏng và yêu cầu kiểm **cả xem catalog có đúng không**. Câu hỏi đặt đúng chỗ.

**Đo được (harness: CSS `#c-button` + khối token M3 toàn cục của catalog):**

| Cỡ | Catalog khai | Trọng số THẬT của catalog | Kit TRƯỚC |
|---|---|---|---|
| `c-sm` | `font-weight: 400` | 400 Regular | 400 ✓ |
| `c-md` | `font-weight: 400` | 400 Regular | 400 ✓ |
| `c-lg` | **không khai** | **500 Medium** | 400 ✗ |

**Vì sao `c-lg` ra 500.** Tầng Material khai `font-weight: var(--mat-button-*-label-text-weight, var(--mat-sys-label-large-weight))`. Biến thứ nhất **không được khai ở đâu** trong 2.7 MB catalog (grep: 0 lần); biến thứ hai `--mat-sys-label-large-weight: 500` khai **toàn cục trên `html`** (token M3 của `@angular/material` 20.2.14). Nên nền mọi nút là 500, rồi `sd-button` đè 400 cho `.c-sm`/`.c-md` và **quên `.c-lg`**.

**Nên câu trả lời cho Builder là: không, catalog KHÔNG chính xác.** Chữ nút mỏng ở sm/md là do thư viện cố ý đè Material 500 → 400; còn lg đậm hơn hai cỡ kia là do **sót**. Hai lần khai rõ 400 so với một lần bỏ sót ⇒ nhiều khả năng ý định là 400 cho cả ba.

**Builder xem ảnh so ba phương án (`button-font-weight-400-vs-500.png`) và chốt: mirror nguyên chỗ mâu thuẫn** — sm/md = 400, lg = 500.

**Cài đặt.** Không hardcode `font-weight: 500` lên `.c-lg`, mà **mirror đúng cơ chế**: rule nền `sd-button .c-button` khai **500** (thay cho chuỗi biến Material mà kit không có), `.c-sm`/`.c-md` đè **400**, `.c-lg` **cố ý không khai** — y hệt catalog. Làm vậy thì ai đọc CSS cũng thấy ngay nguồn gốc con số, và nếu sau này Builder muốn 500 cả ba thì chỉ việc **xoá hai dòng `font-weight: 400`**.

Kèm ghi chú dài ngay tại rule `.c-button` và một ghi chú ngắn tại `.c-lg` ("cố ý không khai"), vì đây chính xác là loại chỗ mà người sau sẽ "sửa cho nhất quán".

**Verify:** `test-batch16.mjs` — **25 assertion**, khoá cả ba con số × 4 kiểu nút (fill/light/outline/link), cả `.c-title` bên trong, cả nút vuông chỉ-icon, và khẳng định `.c-lg` **không** có `font-weight` trong CSS.

**Files chạm:** `design-system/core/styles/sd-tokens.css` · `_memory/known-gaps.md` · `design-system/components/sd-interactive.md`.

---

### Added — Chặn tái diễn: **Rule 18** + quy trình rà soát BA PHÉP + test phép ngược (2026-10-12)

Builder hỏi vì sao lại có chuyện tự ý thêm, và đã ghi nhớ để không lặp lại chưa. Tra lại gốc rồi dựng rào, không chỉ ghi chú.

**Gốc của hai slot bịa.** `DS-MIRROR-REVIEW.md` mục `sd-modal` có hẳn một đoạn tiêu đề **"Quyết định đã tự chọn (Codex)"** — `sd-modal` được dựng ở một phiên trước, đối chiếu với **mốc chuẩn CŨ** (Portal Template `/component/modal/slots`), và phiên đó tự chốt "tách 7 slot". Khi mốc chuẩn đổi sang Core UI Catalog ngày 2026-10-10, **không ai soát lại danh sách slot** — các vòng rà soát sau chỉ so màu, số đo và class CSS.

**Ba tầng nguyên nhân, không phải một:**

1. **Dựng theo nguồn cũ** — trước quyết định 10-10, hợp lệ lúc đó.
2. **Rà soát một chiều** — mọi vòng chỉ hỏi "catalog có gì mà kit thiếu", không bao giờ hỏi ngược "kit có gì mà catalog không có". Attribute và slot chưa từng được so.
3. **Thiếu luật cho tình huống kit CÓ DƯ.** `AGENTS.md` có luật "không được tự đoán" (cấm dựng thứ catalog chỉ nêu tên), nhưng **không có** luật cho thứ đã trót dựng mà catalog không có. Nên khi chính em thấy nó ở đợt rà soát 10-12, em ghi vào known-gaps là *"lệch theo hướng nhiều hơn, giữ lại"* — đúng luật hiện hành, sai kết quả.

**Rào đã dựng:**

- **`AGENTS.md` Rule 18 (mới)** — *"KHÔNG tự thêm thứ mốc chuẩn không có"*: thấy kit có mà catalog không có thì **mặc định GỠ**, không phải ghi known-gaps rồi giữ. Ba ngoại lệ được nêu rõ (attribute HTML bắt buộc · trải phẳng object `[option]` · bí danh tương thích ngược), ngoài ba cái đó thì **phải hỏi Builder**. Rule cũ về `type="outline"` dời xuống 19.
- **`reviews/ds-mirror/RA-SOAT-2-CHIEU.md` (mới)** — quy trình **ba phép** bắt buộc: (1) catalog→kit theo **giá trị** · (2) catalog→kit theo **sự tồn tại** · (3) **kit→catalog**. Ghi rõ phép nào bắt được ca nào: thiếu phép 2 thì không thấy `sd-datetime` đang dựng popup của gói npm cũ; thiếu phép 3 thì không thấy `sd-modal` có slot bịa. `AGENTS.md` trỏ về file này.
- **`reviews/ds-mirror/catalog-api-19.0.10.json` (mới)** — bản chụp bảng API của cả **63 mục** catalog, để phiên sau chạy phép 3 mà không phải tách lại từ file 2.7 MB.
- **`reviews/ds-mirror/audit-kit-extras.mjs` (mới)** — script sàng, so `observedAttributes` + slot của từng component với bảng API tương ứng. Tài liệu ghi rõ **ba loại nhiễu đã biết** (bí danh tương thích ngược · trải phẳng `[option]` · khác lối viết Angular/HTML) để người đọc sau không "dọn" nhầm.
- **`test-batch15.mjs` (mới, 16 assertion)** — phép 3 chạy **mỗi vòng test**: khẳng định không component nào đọc slot ngoài API catalog, `sdHeader`/`sdFooter`-giữa không quay lại `sd-modal`, mà `sd-side-drawer` / `sd-modal-resizable` **vẫn giữ** `[sdFooter]` thật của chúng, và `sd-modal` vẫn đủ bốn slot.

**Chạy phép 3 lần đầu trên toàn kit:** **0 slot thừa** (sau khi gỡ hai slot của `sd-modal`). Phần attribute ra 27 component có mục "thừa", nhưng soi kỹ thì **gần như toàn bộ là nhiễu đã biết** — ví dụ `collapsible`/`collapsable`, `closable`/`dismissible`, `actionLabel`/`cta`, `hideNav`/`hideNavOnMobile` đều là **bí danh**, kit nhận cả hai tên; còn `paginated`, `pagesize`, `show-search`… là trải phẳng của `[option]`. Danh sách này để lại cho vòng sau soi từng mục theo phần prose của catalog, không phải chỉ theo chip API.

---

### Changed — `sd-modal`: **gỡ 2 slot kit tự thêm**, dựng lại trang preview theo đúng 5 biến thể catalog (2026-10-12)

Builder chỉ vào hai demo trên trang preview — *"7 slots (header + footer 3 vùng)"* và *"Slot sdHeader thay toàn bộ"* — và nói: **trên Core không tìm thấy các phần này, UI nhìn như đang bị lỗi.** Đúng. Chốt: kit tuân theo Core UI.

**Nguyên nhân.** API của catalog `#c-modal` có **đúng bốn** slot:

    [sdHeaderLeft]  [sdHeaderRight]  [sdFooterLeft]  [sdFooterRight]

Kit tự thêm hai cái nữa: `sdHeader` (thay TOÀN BỘ header, bỏ qua `title`) và `sdFooter` (vùng **GIỮA** footer). Hai thứ này không có trong thư viện, và chính chúng đẻ ra hai màn hình trông sai: footer ba cụm với một nút lơ lửng giữa, và một modal không có header chuẩn, không nút X, nút "Thoát" nằm lọt trong dòng tiêu đề.

**Đã làm:**

- `SdModal._collectSlots()` chỉ còn nhận bốn slot của catalog; bỏ nhánh `sdHeader` thay header và vùng giữa của footer. `data-zones` nay chỉ còn 1 hoặc 2.
- CSS: bỏ rule `[data-zones="3"]`, rule `.sd-modal-footer > .sd-modal-footer` (vùng giữa) và `[sdfooter]` trong danh sách `display:contents`.
- **Dựng lại trang preview `modal.html` theo đúng 5 biến thể của catalog**, kể cả nội dung: *Cơ bản* (`width="400px"`, footer qua `sdFooterRight`) · *Theo màu* (sáu nút mở **chung một modal**, chỉ đổi tiêu đề và màu nút footer — đúng cách catalog demo) · *Bottom sheet* (`view="bottom-sheet" width="100%"`) · *Khoá lối thoát* (`hideClose disableBackdropClose`) · *Kích thước + slot header/footer* (`width="md"`, `sdHeaderRight` nút "Tải hợp đồng", `sdFooterLeft` "Xem lịch sử", bảng `.kv` chi tiết khoản vay). Giữ thêm demo `lazyLoadContent` vì đó là input có thật của catalog.
- Bảng Attributes/Slots trên trang preview sửa theo sự thật: `width` mặc định **md**, `disableBackdropClose` và `lazyLoadContent` mặc định **true**, `color`/`height` đánh dấu **input chết**.
- Thêm `.kv` (lưới hai cột nhãn/giá trị) chép nguyên văn từ catalog `#c-modal`.

**KHÔNG đụng `sd-side-drawer` và `sd-modal-resizable`** — API của hai component đó **thật sự có** `[sdFooter]` (một vùng duy nhất), đã tra lại bảng API của `#c-side-drawer` và `#c-modal-resizable` trước khi sửa.

**Files chạm:** `design-system/sd-components/sd-components.js` · `design-system/core/styles/sd-tokens.css` · `design-system/preview/components/modal.html` · `design-system/components/sd-overlay.md` · `DS-MIRROR-REVIEW.md` · `_memory/known-gaps.md`.

---

### Fixed — `sd-modal` rà soát riêng theo `#c-modal`: **6 chỗ lệch số đo** (2026-10-12)

Builder yêu cầu kiểm riêng mục Modal. Cách làm: dựng **harness đối chiếu** — nhúng CSS + markup NGUYÊN VĂN của `#c-modal` cạnh `sd-modal` của kit trong cùng một trang, rồi so `getComputedStyle` từng phần tử tương ứng (root/surface · header · title · nút X · body · footer). Không so bằng mắt.

> Bẫy gặp ngay bước đầu: lần tách CSS đầu tiên lấy nhầm `<style>` của `#c-modal-resizable`, vì mỗi mục trong catalog có `<style>` nằm **trước** thẻ `<section>`, nên cắt từ `id="c-modal"` tới section kế tiếp là vớ phải style của mục SAU. Biểu hiện: `.sd-modal-close-btn` và `.p-8` không ăn, nút X ra khung `border: 2px outset` mặc định của trình duyệt. Đã sửa cách cắt.
>
> Bẫy thứ hai: catalog render ở `transform: scale(0.8)` vì thiếu lớp tổ tiên `.mdc-dialog--open`, nên **mọi** kích thước đo ra đều nhỏ hơn đúng 20% và trông như sai hết. Thêm lớp đó vào harness thì toàn bộ hình hộp khớp tuyệt đối.

**Sáu chỗ đã sửa:**

1. **Thân modal thiếu chặn `max-height: 80vh`.** Catalog đặt THẲNG trên thẻ: `<div class="overflow-auto w-full px-16" style="max-height: 80vh">`. Kit chỉ chặn ở `.sd-modal-root` bằng `calc(100vh - 32px)`, nên nội dung dài thì modal của kit cao hơn catalog khoảng một header + một footer.
2. **Bề ngang tối đa sai.** Catalog khai `--mat-dialog-container-max-width: 80vw`; kit để `calc(100vw - 32px)`. Trên màn 1280: catalog cắt ở 1024px, kit cho tới 1248px. Đã sửa, loại trừ `view="bottom-sheet"` vì catalog dựng bottom sheet bằng container khác.
3. **Header thừa `gap: 16px`.** Catalog là `d-flex align-items-center p-16` — không gap nào; cụm phải được đẩy ra bằng `ml-auto`. 16px thừa ăn vào bề ngang tiêu đề.
4. **Animation mở tự nghĩ ra.** Kit dùng `translateY(8px) scale(0.98)` / `0.2s ease`. Catalog `.mat-mdc-dialog-surface` khai `transform: scale(0.8)` → `.mdc-dialog--open{transform:none}` với `cubic-bezier(0, 0, 0.2, 1)`. Nền mờ cũng vậy: catalog `transition: opacity 400ms cubic-bezier(.25,.8,.25,1)`, kit chạy `.2s ease` — nhanh gấp đôi, sai đường cong. Đã đổi cả hai về số đo của catalog.
5. **Bottom sheet mới chỉ đổi bo góc.** Catalog ghi rõ: *"Rule `.mat-bottom-sheet-container` trong styles của sd-modal bị đóng gói (emulated) nên không tác dụng; bottom sheet dùng NGUYÊN style Material (cỡ large: min 512px, padding 8px 16px)"*. Nay kit dựng đủ: `min-width 512px` · `max-width calc(100vw - 256px)` · `padding 8px 16px` · `max-height 80vh` · bo trên 4px · **bóng riêng elevation 16**, khác bóng elevation 24 của hộp thoại.
6. **Input `height` vẫn được áp.** Catalog: *"Ở bản 19.0.10, template không dùng `color` và `height`"*. Kit đã bỏ `color` từ đợt 10-11 nhưng còn áp `height` — tức làm **nhiều hơn** mốc chuẩn. Bỏ nốt; attribute vẫn nhận để markup cũ không vỡ, chỉ là vô tác dụng, y như thư viện. Không trang nào trong kit đang dùng.

**Đo lại sau khi sửa — khớp hết:** bề ngang tối đa 1024px ↔ 1024px · thân 720px ↔ 720px · header `16px` ↔ `16px` · thân `0 16px` ↔ `0 16px` · footer `8px` ↔ `8px` · bo 4px · bóng elevation 24 · nền trắng · tiêu đề 18/500/28 · nút X **"KHỚP"** tuyệt đối (32×32, bo 50%, `--sd-black400`, lề trái 8px, icon 20px).

**Verify:** `test-batch14.mjs` — **43 assertion**, gồm thang `width` sx/sm/md/lg = 20/40/60/80vw, `disableBackdropClose` mặc định **true**, `hideClose`, `color`/`height` là input chết, đủ số đo bottom-sheet, và thứ tự slot `sdHeaderRight` đứng trước nút X.

**Chỗ cố ý còn khác** (đã ghi `_memory/known-gaps.md`): hai nút footer của catalog **dính nhau 0px** còn kit để 8px (0px phạm Rule 15 — **chờ Builder quyết**) · `aria-label` nút X catalog là `"Close"`, kit là `"Đóng"` · kit gộp `.mat-mdc-dialog-surface` + `.sd-modal-root` làm một thẻ · kit có thêm slot `sdHeader`/`sdFooter` mà API catalog không có · bottom sheet luôn dùng dạng `-large` vì catalog không nói breakpoint.

**Files chạm:** `design-system/core/styles/sd-tokens.css` · `design-system/sd-components/sd-components.js` (`SdModal`) · `design-system/components/sd-overlay.md`.

---

### Fixed — Ô "Tìm component" ở sidebar **chưa bao giờ hoạt động** (2026-10-12)

Builder báo thanh tìm kiếm không chạy. Tra ra: `patterns/sidebar.js` in ra `<input type="text" placeholder="Tìm component">` nhưng **không có một dòng JS nào gắn sự kiện vào nó**. Không phải hỏng — là chưa từng được nối.

**Đã dựng `OMEU_PATTERNS['sidebar'].mountSearch()`** và gọi từ **cả hai** file `shared-nav.js` (`design-system/preview/` và `prototypes/`) ngay sau khi inject sidebar.

Cách làm:

- Dựng cây từ DOM theo đúng mẫu `renderGroup` sinh ra (header `<a>` + `<div class="submenu">` kề nhau, lồng được nhiều tầng), **nhớ trạng thái đóng/mở ban đầu** của từng nhóm.
- Gõ → ẩn mục không khớp bằng `style.display`, nhóm nào còn con khớp thì **tự bung** (bỏ `collapsed`, chevron đổi `expand_less`); nhóm rỗng ẩn cả header.
- Gõ trúng **tên nhóm** ("BREAD") thì hiện đủ mục con, không ra danh sách rỗng.
- Không khớp gì → dòng *"Không có mục nào khớp …"*.
- **Xoá ô thì trả menu về đúng nguyên trạng** — nhóm nào vốn cụp thì cụp lại, nhóm chứa trang đang mở vẫn bung. Đây là chỗ dễ sai nhất: nếu chỉ `remove('collapsed')` lúc tìm mà không nhớ trạng thái cũ thì sau một lần tìm là menu bung hết vĩnh viễn.
- `Escape` xoá ô · `Enter` mở mục đầu tiên còn hiện (bỏ qua header nhóm `href="#"` và mục `disabled`).
- Thêm `aria-label` cho ô (chỉ có icon, không có `<label>`) và `autocomplete="off"`.

**Không viết CSS mới** (Rule 1): ẩn/hiện bằng `style.display`, dòng rỗng dùng utility sẵn có `T14R text-black400 text-center py-12`.

**Thêm `data-kw` — từ khoá phụ tiếng Việt + tên thẻ `sd-*` cho 76 mục menu.** Nhãn menu toàn tiếng Anh ("Table", "Button", "Date Time") nên nếu chỉ khớp theo nhãn thì người Việt gõ "bảng", "nút", "ngày giờ" đều ra **0 kết quả** — search chạy nhưng vẫn vô dụng. Nay gõ `bảng` ra `sd-table`, `nút` ra `Button`, `hộp thoại` ra `Modal`/`Modal Resizable`, `sd-datetime` ra `Date Time`, `sdTooltip` ra `Tooltip`. Hàm chuẩn hoá bỏ dấu và hạ chữ thường cả hai phía, xử lý riêng `đ` (ký tự này `normalize('NFD')` **không** tách ra được) nên gõ có dấu hay không dấu đều trúng.

**Verify:** `test-batch13.mjs` — **37 assertion**, gồm cả sidebar của `prototypes/` (file `shared-nav.js` khác, cũng dùng chung pattern này).

**Files chạm:** `design-system/patterns/sidebar.js` · `design-system/preview/shared-nav.js` · `prototypes/shared-nav.js`.

---

### Fixed — Nút "Thêm dòng" và nút thoát của side-drawer dùng sai `color` (2026-10-12)

Builder chỉ vào nút **"Thêm dòng"** ở trang pattern BREAD → Edit và hỏi vì sao không phải màu primary-light. Tra ra: **lỗi ở trang pattern, không phải ở component.**

**1. `edit-page.html` + `add-page.html` — nút "Thêm dòng".** Hai trang này tự viết tay `<sd-button type="light" color="secondary" size="sm">` → nền `--sd-secondary-light` **#f2f3f4 (xám)**, chữ đen, **không có icon**. Trong khi chính `sd-table[addable]` của kit tự dựng nút cùng vai trò là `type="light" color="primary" prefixIcon="add"` → nền `--sd-primary-light` **#f5eee6**, chữ nâu `#ae7129`, có icon `add`. Hai nút làm cùng một việc, nằm cùng một kit, mà khác màu.

Catalog cũng xác nhận cách dùng: trong mục `#c-button`, `type="light"` luôn đi với `primary`/`info` (`<sd-button type="light" color="primary" prefixIcon="file_download" title="Xuất Excel">`), còn `color="secondary"` chỉ xuất hiện cùng `type="outline"`. Không có cặp `light` + `secondary` ở đâu.

Đã sửa cả hai trang về đúng nút của `sd-table[addable]`. Đo lại sau khi sửa: nền `rgb(245,238,230)`, chữ `rgb(174,113,41)`, có icon — khớp từng pixel với nút addable.

**2. `add-side-drawer.html` — nút "Bỏ qua" phạm Rule 17.** Rà cùng lượt thì thấy trang này dùng `<sd-button title="Bỏ qua" type="link" color="secondary">` ở **2 chỗ markup + 2 chỗ đoạn code mẫu**. Rule 17 của `AGENTS.md` nói thẳng: *"`link color="secondary"` thì chữ quá mờ nhìn như bị disable, nên luôn là `type="link" color="primary"`"*. Pattern `page-header.js` đã làm đúng từ trước (`type="link" color="primary"` cho "Bỏ qua"), riêng trang này lệch. Sửa cả 4 chỗ — **kể cả đoạn code mẫu**, vì BA/Dev chép ra là mang theo lỗi.

**3. Hai đoạn code mẫu trong docs cũng phạm Rule 17** — `sd-overlay.md` (footer của `sd-side-drawer`) và `sd-interactive.md` (bảng ví dụ `sd-button`) đều in `<sd-button title="Bỏ qua" type="link" color="secondary">`. Sửa cả hai.

**Quan trọng — phần CÒN LẠI không phải lỗi, không sửa:** `type="light" color="secondary"` xuất hiện ở ~20 chỗ khác (nút icon hành động trên dòng bảng, nút kích hoạt demo ở trang preview, `sd-components.js:11343`) và đó là **kiểu nút phụ "trầm" có chủ ý của kit** — bảng back-office dày đặc mà tô nâu hết thì rối. Rule 17 chỉ quản **cụm CTA trong hộp thoại**, không quản nút icon trên dòng. Tương tự, `type="link" color="secondary"` cho nút "Copy" của khung tài liệu (`.ds-guide-copy-btn`) là chrome của trang preview, không phải UI sản phẩm. **Đã rà hết và cố ý để nguyên** — ghi ra đây để lần sau không ai "dọn" nhầm.

**Bài học:** quy ước màu nút được kiểm ở tầng component (`sd-table` dựng nút đúng) nhưng **không ai kiểm ở tầng trang pattern viết tay**. Hai chỗ lệch này nằm im qua mọi vòng rà soát trước vì các vòng đó chỉ so kit với catalog, không so **kit với chính kit**.

**Files chạm:** `design-system/preview/patterns/edit-page.html` · `add-page.html` · `add-side-drawer.html`.

---

### Fixed — **RÀ SOÁT TOÀN BỘ theo catalog `@sd-angular/core` 19.0.10** (2026-10-12)

Quét lại cả kit bằng script so **từng selector** của catalog với CSS + JS của kit (không dùng cách gộp "tail-compound" của đợt trước — cách đó đẻ ra hàng trăm diff ảo). Kết quả: 1 khác biệt LỚN về hình dạng + 5 khác biệt về giá trị + 238 class của catalog chưa có mặt trong kit. Dưới đây là những cái đã sửa; phần không sửa đã ghi lý do vào `_memory/known-gaps.md`.

**1. `sd-datetime` — dựng lại POPUP theo đúng catalog (khác biệt lớn nhất còn lại).**

Catalog `#c-datetime` mở popup là **một panel dọc** `sd-datetime-picker` rộng **320px**:

    .sd-datetime-picker
      .picker-calendar      ← lịch
      .picker-divider       ← kẻ 1px, thụt lề 16px
      .picker-time          ← sd-time-spinner: [▲ HH ▼] : [▲ MM ▼]
      .picker-footer        ← "Bây giờ" | "Bỏ qua" · "Xác nhận"

Kit đang dựng popup **hai cột có tab** (cột trái tóm tắt năm/ngày/giờ cỡ lớn, cột phải có tab Ngày/Giờ và **mặt đồng hồ tròn** để chọn giờ). Đó là hình dạng của `@sdcorejs/angular` 22.2.12 — mốc chuẩn CŨ, trước quyết định 2026-10-10. Nay đổi về catalog:

- Bỏ `.form-field-datetime-left` (năm / ngày / giờ cỡ lớn), bỏ `.form-field-datetime-tabs`, bỏ toàn bộ `_renderClock()` và mặt đồng hồ `.form-field-timepicker-*`, bỏ ba state `_activeTab` / `_clockMode` / `_activeSeg`.
- Thêm `_spinnerHtml()` dựng `sd-time-spinner` **nguyên văn markup catalog**: mỗi `.unit` là `button.step[data-step=1]` + `input.value[maxlength=2][data-unit]` + `button.step[data-step=-1]`, `aria-label` tiếng Việt ("Tăng giờ" / "Giảm phút"…), ngăn cách bằng `<span class="sep">:</span>`. Bốn SVG (▲ ▼ đồng hồ ✓) chép đúng `points` của catalog.
- Hành vi: ▲▼ cộng/trừ 1 **quay vòng** (23→00, 59→00); gõ tay vào ô rồi Enter/blur thì **kẹp về biên** (gõ 99 phút → 59); phím ↑↓ trong ô cũng chạy. Chọn ngày xong **không nhảy sang chọn giờ** nữa (flow Material cũ) — đúng catalog, lịch và giờ nằm cùng một panel.
- Nút footer đổi từ `sd-button` sang `button.btn.btn-ghost` / `.btn-text` / `.btn-primary` đúng catalog, kèm bộ `.btn*` chép nguyên văn **giới hạn trong `sd-datetime`** để không đụng `.btn` toàn cục của kit.
- Giữ `.form-field-datetime-popup` làm lớp **định vị** (catalog bung bằng CDK overlay — lệch đã ghi từ trước, giống `sd-select`), nhưng gỡ hết nền/viền/bóng của nó, trả vai trò tạo hình cho `sd-datetime-picker` đúng catalog.
- Giữ lịch tự dựng của kit (`.form-field-datepicker-*`) thay cho DOM `mat-calendar` catalog dán sẵn — cùng lý do đã ghi cho `sd-form-render` / `sd-query-builder`. Nhãn "Bỏ qua" giữ thay "Hủy" của catalog theo Rule 16.
- `animation: sd-picker-enter` **không** dựng: chính catalog ghi trong phần "Lược bỏ".

**2. `sd-tab-group` — trả bốn biến về đúng literal của catalog (màu hiện ra KHÔNG đổi).** Catalog khai `var(--sd-color-primary, #1565c0)` / `var(--sd-color-primary-light, #e8f0ff)`, mà hai biến đó **không hề được khai ở đâu trong catalog** — nên nhìn qua thì tưởng tab của catalog màu xanh. **Kiểm tới cùng thì không phải**: mọi thẻ `<sd-tab-group>` trong catalog đều mang `style="--sd-tab-indicator-color: var(--sd-primary); --sd-tab-badge-bg: var(--sd-primary-light); …"` do input `color` ghi ra lúc chạy, và style inline thắng rule. Màu thật vẫn là **nâu `--sd-primary`** — đúng cái `SdTabGroup` của kit đang ghi inline, tức **kết quả hiển thị đã khớp catalog từ trước**. Thay đổi lần này chỉ là trả **giá trị mặc định của rule** (khi không có style inline) về đúng literal catalog, và ghi lại đây là ca **"khai mà không ăn" thứ sáu** để lần sau không ai thấy `#1565c0` trong CSS rồi tưởng kit tô tab xanh.

> Bài học: bẫy `--sd-color-*` chỉ kết luận được sau khi **tìm cả style inline trong markup**, không chỉ grep CSS. Với `sd-splitter` thì không có style inline nên literal `#b0bec5`/`#1976d2` đúng là màu thật; với `sd-tab-group` thì có.

**3. Bộ tiện ích màu — dựng đủ 69 class.** Kit mới có 9 class `.text-*` và **không có `!important`**; catalog có đủ `bg-` / `border-` / `text-` × (primary secondary info success warning error) × (thường / `-light` / `-dark`) + `black100..500` + `black` / `dark` / `light` / `white`, và class nào cũng `!important`. Thiếu `!important` thì tiện ích **thua** rule của component — tức là "khai mà không ăn" theo chiều ngược lại. `border-*` đổi `border-color` (không phải `border`), đúng catalog. Thêm luôn 11 tiện ích khác catalog có mà kit thiếu: `.border-top` `.border-bottom` `.text-center` `.align-middle` `.justify-content-end` `.m-0` `.mb-8` `.mb-16` `.py-12` `.px-0` `.px-3` `.T24M`.

**4. `.T10R` line-height 14px → 12px.** Catalog chỉ khai class này **một lần** (`#c-badge .T10R{…line-height:12px}`) và đó là giá trị duy nhất có thật; 14px của kit lấy từ Figma 2026-05-11. `.T10M` chỉnh theo cặp (catalog không khai).

**5. `sd-splitter` host `display:block` → `flex`.** Catalog: `sd-splitter{display:flex;width:100%;height:100%;overflow:hidden;box-sizing:border-box}`. Kit để `block` nên `.sd-splitter` bên trong phải tự kéo `width/height:100%`. Giữ `min-height:0` vì kit cho lồng splitter trong splitter.

**6. `sd-radio` — thêm class `c-radio-group-column` của catalog** khi `display="column"` (kit vốn chỉ có `c-column` tên riêng), kèm rule chép nguyên văn. Catalog **không** có class tương ứng cho hàng ngang nên chiều `row` giữ nguyên.

**7. `sd-modal-resizable` — nút thu nhỏ nay BẬT-TẮT và đổi `c-min` ↔ `c-max`.** Catalog: `minBtn.addEventListener('click', () => setMin(!p.classList.contains('c-minium')))`, trong đó `setMin` làm `toggle('c-min', !on)` / `toggle('c-max', on)` và đổi title "Thu nhỏ" ↔ "Phóng to". Kit **luôn** gọi `minimize()` nên thu nhỏ rồi **không bung lại được bằng chính nút đó**, và vì class phát cứng là `c-min` nên rule `.c-action--white.c-max{margin-top:-12px}` không bao giờ ăn. Sửa cả hai: thêm `restore()`, nút bật-tắt, và `_syncMinBtn()` đổi class/title tại chỗ (không `_build()` lại để khỏi vẽ lại nội dung slot). Đây là ca "khai mà không ăn" mà **lỗi nằm ở kit**, không phải ở catalog — chính script catalog có đổi class.

**Ba lỗi tự bắt được trong lúc test (không lọt ra ngoài):**

1. `_renderPopup()` cố ý bỏ qua ô đang focus để không mất caret, nên gõ "99" rồi Enter thì draft đã kẹp về 59 mà ô vẫn hiện "99". Sửa: ghi thẳng giá trị đã kẹp vào `inp.value` trong `_commitUnit()`.
2. Cùng nguyên nhân: bấm ▲ khi con trỏ đang nằm trong ô thì draft đổi mà số trên màn hình đứng yên. Sửa tương tự trong `_stepUnit()`.
3. Suýt kết luận sai về màu `sd-tab-group` (xem mục 2) — bẫy `--sd-color-*` chỉ khép lại sau khi tìm cả **style inline** trong markup, không chỉ grep CSS.

**Files chạm:** `design-system/sd-components/sd-components.js` (`SdDatetime` viết lại popup, `SdRadio`, `SdModalResizable`) · `design-system/core/styles/sd-tokens.css` (khối `sd-datetime-picker` mới ở cuối file, bộ tiện ích màu, `.T10R`, `sd-tab-group`, `sd-splitter`, `.c-radio-group-column`) · `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md` · `reviews/ds-mirror/CORE-CATALOG-GAP.md` · `_memory/known-gaps.md` · `_memory/lessons.md` · `design-system/components/sd-components.md`.

---


## v2.11.0 — 2026-09-19

### New — Mirror 13 component từ Portal chuẩn

**Nguồn:** Rà một mạch toàn bộ Portal template (https://sdcorejs.github.io/portal-template/) sang nhóm Component, đối chiếu từng thẻ sd-* với hành vi và tên class thật của thư viện.

**Vấn đề:** Kit mới dừng ở 18 thẻ sd-*; các màn hình phổ biến của back-office (modal, switch, tab, chip, stepper, anchor, splitter, data state, query bar, preview ảnh/PDF) chưa có bản mirror nên prototype phải viết HTML thuần không đúng DS.

**Giải pháp:** Thêm 13 component mirror từ Portal: `sd-modal`, `sd-switch`, `sd-tab-group` + `sd-tab`, `sd-chip`, `sd-stepper` + `sd-step`, `sd-anchor` + `sd-anchor-item`, `sd-splitter` + `sd-splitter-panel`, `sd-chip-calendar`, `sd-data-state`, `sd-query-bar`, `sd-preview-image`, `sd-preview-pdf`. Mỗi component có trang preview 3 tab, mục nav, card ở trang index và tài liệu trong `design-system/components/`.

Giới hạn đã biết: `sd-preview-pdf` không dùng pdf.js nên các thao tác sâu (tìm chữ, thumbnail từng trang, zoom từng trang, xoay, in) để disabled kèm tooltip.

### New — 3 service toàn cục

**Nguồn:** Portal nhóm Service có notify/confirm/loading dùng chung toàn app (`/service/notify`, `/service/confirm`, `/service/loading`).

**Vấn đề:** Prototype cần đổ payload qua popup xác nhận, toast thông báo và màn che loading đúng chuẩn DS - trước đây phải viết tay từng cái.

**Giải pháp:** Thêm `SdNotifyService`, `SdConfirmService`, `SdLoadingService` (window global) trong `sd-components.js`, dựng trên các sd-* có sẵn, method và ngữ nghĩa mirror theo Portal.

### Fix — `.T18M` đổi font-weight từ 600 về 500

**Vấn đề:** Kiểu chữ `.T18M` dùng font-weight 600 trong khi Portal dùng 500, làm tiêu đề và giá trị in đậm hơn chuẩn.

**Giải pháp:** Đổi `.T18M` về `font-weight: 500` cho khớp Portal.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — 13 component + 3 service mới.
- `design-system/core/styles/sd-tokens.css` — style cho toàn bộ component/service mới + fix `.T18M`.
- `design-system/components/*.md` — tài liệu từng component/service mới.
- `design-system/preview/index.html`, `shared-nav.js`, `design-system/preview/components/*.html` — trang preview 3 tab cho từng component.

### Fix — Nút huỷ trong hộp thoại đổi sang dạng link

**Nguồn:** Quyết định của Builder (PD) sau khi so 3 phương án trên trình duyệt (outline, light xám nhạt, light nâu nhạt) - không phương án nào đạt, nút bỏ qua / thoát / quay lại phải là dạng link, không nền, không viền. Sau khi chốt dạng link, PD so 2 phương án màu chữ (secondary xám, primary nâu brand) và chốt `color="primary"`.

**Vấn đề:** Nút "Bỏ qua" / "Thoát" / "Quay lại" trong hộp thoại và popover đang dùng `type="light"` / `type="outline"` (nền xám nhạt hoặc có viền), không đúng chuẩn DS mà PD chốt. Portal dùng nền xám nhạt; OMEU chọn dạng link nên đây là quyết định có chủ đích, không phải lệch cần sửa.

**Giải pháp:** Đổi nút huỷ trong hộp thoại / popover sang `type="link"`, màu chữ `color="primary"` (nâu brand OMEU) ở `sd-components.js` (SdQueryBar popover + SdConfirmService), modal demo và tài liệu. Không đổi nút hành động chính, không đổi nút ngoài hộp thoại, không đổi layout footer.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — popover-cancel của SdQueryBar + noBtn của SdConfirmService.
- `design-system/preview/components/modal.html` — footer các modal demo + đoạn code mẫu tab Dev.
- `design-system/components/sd-overlay.md`, `design-system/components/sd-service.md` — ghi chú quyết định PD.

### New — Chuẩn chọn type cho sd-button và hạn chế outline

**Nguồn:** Quyết định của PD về hai quy tắc thiết kế cho `sd-button`: cụm nút trong hộp thoại phân cấp ba bậc thị giác cùng `color="primary"`, và hạn chế tối đa `type="outline"` trong giao diện enterprise portal.

**Vấn đề:** Chưa có chuẩn chọn type theo vai trò nút; nút thoát trong hộp thoại dùng `light`/`outline` bị nổi ngang hàng các nút CTA, còn `type="link"` màu secondary thì chữ quá mờ nhìn như nút bị vô hiệu hoá. Trong `design-system/` có 38 chỗ dùng `type="outline"`, đa số là nút hành động phụ hoặc nút thoát không cần viền.

**Giải pháp:** Ghi hai rule 17-18 vào `AGENTS.md` và tiểu mục "Chọn type theo vai trò nút" trong tài liệu `sd-button`. Dọn outline trong `design-system/`: nút thoát/quay lại đổi sang `type="link" color="primary"`, hành động phụ đổi sang `type="light"` giữ nguyên color, giữ lại khối minh hoạ type outline của preview button và bảng di trú CSS trong `sd-interactive.md` kèm ghi chú outline là kiểu ít dùng nhất.

**Files chạm:**
- `AGENTS.md`, `design-system/components/sd-interactive.md`, `design-system/components/sd-overlay.md`, `design-system/sd-components/sd-components.js`, `design-system/preview/patterns/add-side-drawer.html`, `design-system/preview/components/*.html`.

---

## v2.10.0 — 2026-07-31

### New — `sd-table` column type `"menu"`: row action menu (icon 3 chấm + dropdown)

**Nguồn:** Yêu cầu bổ sung cột thao tác nhiều hành động (Xem chi tiết, Chỉnh sửa, Phê duyệt, Từ chối, In) trên 2 trang preview Browse.

**Vấn đề:** `sd-table` mới chỉ có `type: "action"` cho 1 hành động/dòng (icon button đơn). Không có cách nào hiển thị nhiều hành động/dòng mà không chiếm nhiều cột riêng lẻ.

**Giải pháp:**
- Thêm column type `"menu"` vào `sd-table` (`sd-components.js`): render icon `more_vert`, click xổ dropdown gồm các item `{icon, label, href}`. Dropdown tự định vị bằng `position: fixed` (tính bằng `getBoundingClientRect`) để thoát khỏi `.c-table` (có `overflow:auto`, sẽ clip dropdown nếu dùng `position:absolute`). Tự đóng khi click ra ngoài hoặc scroll table.
- CSS mới: `.c-table-menu-btn`, `.c-table-menu-dropdown`, `.c-table-menu-item` (`sd-tokens.css`).
- Doc: thêm `menu` vào bảng Column types + ví dụ trong `sd-data.md`, thêm rule vào `generate-skeletons.md` (Quy tắc Browse #5).

### Fix — `sd-table` type `"number"`: dấu tách hàng nghìn sai convention (dùng dấu phẩy thay vì dấu chấm)

**Vấn đề:** `_formatCell()` case `"number"` dùng dấu phẩy (`,`) tách hàng nghìn và dấu chấm (`.`) tách thập phân (US convention) — không đồng bộ với `fmtNum()` ở phần paginator (đã dùng dấu chấm tách hàng nghìn, VN convention).

**Giải pháp:** Đổi `_formatCell()` case `"number"` sang dùng dấu chấm (`.`) tách hàng nghìn, dấu phẩy (`,`) tách thập phân — đồng bộ toàn bộ `sd-table`. Ảnh hưởng mọi cột `type: "number"` ở tất cả trang đang dùng `sd-table`.

### New — Preview page "Browse — Outgrid filter" (`browse-page-outgrid.html`)

**Nguồn:** Làm rõ quy tắc filter-bar chỉ dùng khi BA/PO yêu cầu tường minh (không tự thêm mặc định).

**Giải pháp:**
- Trang `browse-page.html` (Browse mặc định): bỏ filter-bar (outgrid filter), chỉ còn ingrid filter (inline column filter có sẵn của `sd-table`). Thêm hướng dẫn ingrid vs outgrid vào tab BA/PO và Dev.
- Trang mới `browse-page-outgrid.html`: variant Browse có filter-bar + `hide-inline-filter`, kèm hướng dẫn "chỉ dùng khi được yêu cầu tường minh". Thêm vào sidebar nav (`shared-nav.js`).
- Cập nhật terminology "ingrid filter" / "outgrid filter" trong `generate-components.md`, `generate-skeletons.md`, `sd-data.md`, và root `CLAUDE.md`.

### Change — Browse page templates: thứ tự cột + định dạng dữ liệu mẫu

- Cột `Trạng thái` chuyển lên vị trí 2 (ngay sau `Mã`).
- Cột `Mã` đổi sang `type: "link"` (hyperlink toàn bộ dòng).
- Cột `Người tạo` đổi data mẫu sang dạng email (text thường, không hyperlink).
- Thêm cột `menu` (row action menu) ngay sau cột `selectable`.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — column type `menu`, fix number format.
- `design-system/core/styles/sd-tokens.css` — CSS `.c-table-menu-*`.
- `design-system/components/sd-data.md`, `ai-instructions/generate-skeletons.md`, `ai-instructions/generate-components.md` — doc + rules.
- `design-system/preview/patterns/browse-page.html`, `browse-page-outgrid.html` (mới), `design-system/preview/shared-nav.js`.

---

## v2.9.0 — 2026-07-04

### New — `.detail-cards-row-1`: giữ 1/3 độ rộng card cho hàng chỉ còn 1 sd-section

**Nguồn:** BA review `quan-ly-khoan-phai-thu/xem-chi-tiet.html` — "Sd-section Thông tin đợt thu cũng chỉ được có width bằng với các sd-section khác, kéo 2 sd-section ở dòng dưới lên đặt cạnh nó."

**Vấn đề:** Sau khi chuyển "Thông tin đợt thu" sang list style (v2.8.0), box này vẫn đứng riêng 1 hàng full-width — không đồng nhất độ rộng với 6 box còn lại (đều là card 1/3 hàng trong `.detail-cards-row`). Khi kéo nó vào chung hàng với 2 card khác, hàng cũ chỉ còn lại 1 card — nhưng `.detail-cards-row > sd-section { flex: 1 }` sẽ tự kéo giãn card đơn lẻ đó lấp đầy 100% hàng, phá vỡ tính nhất quán độ rộng card giữa các hàng.

**Giải pháp:**
- Thêm class `.detail-cards-row-1` — `max-width: calc((100% - 2 * var(--space-4)) / 3)`, dùng cho hàng chỉ có 1 sd-section, giữ đúng công thức độ rộng 1/3 như hàng 3-card (trừ 2 khoảng gap).
- Áp dụng cho `quan-ly-khoan-phai-thu/xem-chi-tiet.html`: hàng 2 giờ gồm [Thông tin đợt thu, Thông tin tài chính, Thời gian & Trạng thái nhắc nợ]; hàng 3 chỉ còn "Hướng dẫn thanh toán" dùng `detail-cards-row detail-cards-row-1`. Toàn trang không còn box full-width nào.

**Files chạm:**
- `design-system/core/styles/page-patterns.css` — thêm `.detail-cards-row-1`.
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html`, `memory.md`, `memory.html`.

---

## v2.8.0 — 2026-07-04

### New — Variant G cho sd-layout: full-width section chia nhóm dùng sd-section-item (list style)

**Nguồn:** BA review `quan-ly-khoan-phai-thu/xem-chi-tiet.html` — "Box Thông tin đợt thu nhìn đang rất xấu. Lại khác cấu trúc trình bày thông tin so với các box khác." Sau khi đối chiếu Figma node 53617:33707 (screenshot + metadata), xác nhận cấu trúc 2-component (LCell/dd-dt) là chủ ý thiết kế, nhưng BA kết luận "Thiết kế trên Figma chưa phải là thiết kế tối ưu" và chọn phương án khác: list style `sd-section-item` gộp chung 1 section (không tách 2 card).

**Vấn đề:**
1. Box "Thông tin đợt thu" dùng Variant F (`form-grid` + `sd-input viewed`, label-trên/value-dưới, lưới 4 cột) trong khi 6 box còn lại trên trang dùng `sd-section-item` (label-trái/value-phải, list dọc) — 2 kiểu trình bày khác nhau trên cùng 1 trang, dù đúng theo Figma nhưng BA đánh giá là chưa tối ưu về mặt thẩm mỹ/nhất quán.
2. Đối chiếu Figma metadata phát hiện thêm 1 bug độc lập: field "Mục đích thu"/"Tên phương án tiến độ" trong code dùng `col-span-3` (kéo giãn lấp đầy hàng), trong khi Figma gốc để mỗi field đúng 1 cột (337px), cho value tự xuống dòng, cột dư để trống — bug này tự động biến mất khi chuyển sang Variant G vì không còn khái niệm cột.

**Giải pháp:**
- Thêm **Variant G** vào `sd-layout.md`: full-width section chia nhóm con bằng 1 dòng tiêu đề `.section-item-group-title` (class mới trong `page-patterns.css`), nội dung là `sd-section-item` full-width thay vì `form-grid`. Không cần divider/border-top riêng cho tiêu đề nhóm — border-bottom sẵn có của `sd-section-item` cuối nhóm trước đã đủ làm ranh giới.
- Giữ nguyên **Variant F** (form-grid) cho các use-case khác cần hiển thị nén nhiều field ngắn/hàng — 2 variant song song, chọn theo nhu cầu cụ thể.
- Áp dụng Variant G cho `quan-ly-khoan-phai-thu/xem-chi-tiet.html`: bỏ hoàn toàn `form-grid-4`/`form-field-group`/`sd-input viewed`/`.detail-section-group` khỏi box "Thông tin đợt thu", đổi `sd-section` sang `noPaddingBody` + 8 `sd-section-item`.

**Files chạm:**
- `design-system/core/styles/page-patterns.css` — thêm `.section-item-group-title`.
- `design-system/components/sd-layout.md` — Variant G mới, cập nhật bảng "Khi nào dùng variant nào".
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html`, `memory.md`, `memory.html`.

---

## v2.7.0 — 2026-07-04

### Fix — Read page-header: action buttons render unconditionally, không có cách ẩn nút Lịch sử

**Nguồn:** BA review `quan-ly-khoan-phai-thu/xem-chi-tiet.html` — "Sao lại có nút Gửi nhắc nợ & nút Lịch sử trên header vậy?" → quyết định bỏ cả 2, header chỉ giữ title + badge.

**Vấn đề:** Variant `read` (và `read-approval`) của pattern `page-header.js` render `.page-header-actions` — gồm nút icon "Lịch sử thay đổi" và nút primary action — **unconditionally**, không có `{{#if}}` guard nào (khác với variant `browse` đã bọc đúng `{{#if primary-action}}` từ đầu). Hậu quả: (1) nếu trang không set `data-primary-action`, vẫn render ra 1 nút fill rỗng (title=""); (2) không có cách nào để 1 trang Read tắt nút "Lịch sử thay đổi" nếu trang đó không có nhu cầu — 2 nút này thực chất là default template, không phải nghiệp vụ, dễ khiến trang có action không được yêu cầu tường minh.

**Giải pháp:**
- Bọc nút primary trong `{{#if primary-action}}...{{/if}}` ở cả variant `read` và `read-approval`, giống cách `browse` đã làm — không set `data-primary-action` thì không render nút nào, không còn nút rỗng.
- Thêm attribute mới `data-show-history` (default `"true"` trong `defaults`, giữ nguyên hành vi hiện tại của mọi trang Read khác) — set `data-show-history="false"` khi trang không cần nút "Lịch sử thay đổi".
- Áp dụng cho `quan-ly-khoan-phai-thu/xem-chi-tiet.html`: gỡ hết `data-primary-action`/`data-primary-icon`/`data-primary-href`/`data-secondary-action`/`data-secondary-href`, thêm `data-show-history="false"` — header giờ chỉ còn title + record-id + badge.

**Files chạm:**
- `design-system/patterns/page-header.js` — variant `read`/`read-approval` bọc `{{#if primary-action}}`, thêm `{{#if show-history}}`, thêm default `show-history: 'true'`.
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html`, `memory.md`, `memory.html`.

---

## v2.4.0 — 2026-07-04

### Fix — Read page: bỏ icon trên title sd-section, thêm pattern `.detail-section-group`

**Nguồn:** [MAG Sales Platform | Design System](https://www.figma.com/design/ZoMxT636uSRCchdZ9GUILs/%F0%9F%A7%AC-MAG-Sales-Platform-%7C-Design-System?node-id=62938-1961) — node "sd-section detail" (anatomy).

**Vấn đề:** Skeleton Read (`generate-skeletons.md`) và các trang Read đã build (VD `quan-ly-khoan-phai-thu/xem-chi-tiet.html`) đang: (1) dùng `icon` trên title của `sd-section` — không đúng với anatomy component detail trong Figma DS chính thức (chỉ có "Section title" text đậm, không icon); (2) dùng `.form-sub-group` (pattern label trái 160px của Add/Edit) để chia nhóm con trong section full-width của Read page — sai ngữ cảnh, vì Read page cần title nhóm con dạng text đậm full-width theo đúng Figma, không phải layout 2 cột kiểu form.

**Giải pháp:**
- Thêm class mới `.detail-section-group` + `.detail-section-group-title` trong `page-patterns.css` — dùng khi 1 section full-width trong Read page cần chia nhiều nhóm field con: title là text đậm full-width, có divider giữa các nhóm, theo đúng "Section title" trong Figma.
- Cập nhật `generate-skeletons.md` (Read skeleton + Quy tắc Read #4, #5): bỏ hết `icon="..."` khỏi ví dụ `sd-section`, thêm ví dụ dùng `.detail-section-group` thay `.form-sub-group`.
- Cập nhật `design-system/components/sd-layout.md`: thêm cảnh báo "Read page không dùng icon trên title", đổi Variant C (bỏ icon), thêm Variant F (Grouped full-width — `.detail-section-group`).
- Cập nhật `generate-components.md`: sửa ví dụ tra nhanh `sd-section` (bỏ icon, trỏ tới quy tắc Read).
- Áp dụng lại cho `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html` — bỏ icon ở 7 sd-section, đổi section "Thông tin đợt thu" từ `.form-sub-group` sang `.detail-section-group`.

**Lưu ý:** Rule này chỉ áp dụng cho **Read page**. Add/Edit vẫn dùng `icon` trên `sd-section` như trước (VD Variant D, E trong `sd-layout.md`).

**Files chạm:**
- `design-system/core/styles/page-patterns.css` — thêm `.detail-section-group`, `.detail-section-group-title`.
- `ai-instructions/generate-skeletons.md` — Read skeleton + Quy tắc Read.
- `ai-instructions/generate-components.md` — bảng tra nhanh sd-section.
- `design-system/components/sd-layout.md` — Variant C, Variant F mới, mapping CSS cũ.
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html`, `memory.md`, `memory.html`.

---

## v2.6.0 — 2026-07-04

### Fix — sd-inform thay custom HTML alert + font-size sai của detail-section-group-title

**Nguồn:** [MAG - Sales Platform](https://www.figma.com/design/XVRR5O2NPLXvO63q0R75fu/MAG---Sales-Platform?node-id=53617-33707) — node 53617:33707 (bản redesign chính thức của trang Chi tiết khoản phải thu, xác nhận cấu trúc 3-card/full-width/3-card đã đúng).

**Vấn đề 1 — Alert dùng custom HTML thay vì component:** Trang `quan-ly-khoan-phai-thu/xem-chi-tiet.html` dùng `<div class="alert alert-warning">` viết tay cho banner quá hạn, dù DS đã có sẵn component `<sd-inform>` (đăng ký trong `sd-components.js`, có preview `design-system/preview/components/inform.html`) — nhưng **chưa được document** ở `ai-instructions/` hay `design-system/components/*.md`, và `generate-skeletons.md` (rule "Khoảng cách" của Add skeleton) còn ví dụ `<div class="alert alert-warning mb-4">` → chính là nguồn gây nhầm.

**Vấn đề 2 — Font-size sai:** `.detail-section-group-title` (title "Đợt thu"/"Điều khoản thanh toán") dùng `font-size: var(--text-sm)`. Token `--text-sm` trong `tokens.css` thực chất là **12px** (dành cho table cell/metadata, comment ghi rõ), không phải 14px như tên gợi ý — sai với Figma "Section title" (Body/T14M = 14px/medium/lineHeight 20, khớp class `.T14M` có sẵn trong `sd-tokens.css`).

**Giải pháp:**
- Đổi banner sang `<sd-inform type="warning" icon title="...">...</sd-inform>`.
- Sửa `.detail-section-group-title`: `font-size: 14px; font-weight: var(--font-medium); line-height: 20px;` (khớp `.T14M`), bỏ `var(--text-sm)` và `var(--font-semibold)`.
- **Document `sd-inform`** lần đầu vào `design-system/components/sd-interactive.md` (attributes, type→icon mapping, mapping CSS cũ `.alert.alert-*` → `sd-inform type=...`).
- Thêm `sd-inform` vào bảng tra nhanh + bảng "lỗi phổ biến" trong `generate-components.md`.
- Sửa ví dụ trong `generate-skeletons.md` (rule Add #9/#10) từ `<div class="alert...">` sang `<sd-inform>`.

**Files chạm:**
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html`, `memory.md`, `memory.html`.
- `design-system/core/styles/page-patterns.css` (`.detail-section-group-title`).
- `design-system/components/sd-interactive.md` (mới: section sd-inform).
- `ai-instructions/generate-components.md`, `ai-instructions/generate-skeletons.md`.

---

## v2.5.0 — 2026-07-04

### Component mới — QA tooltip (`field` attribute) cho sd-input, sd-section-item, page-header

**Vấn đề:** Khi build trang từ data dictionary (nhiều field kỹ thuật dạng `Customer_code`, `Total_Payable_Amount`...), BA/Dev không có cách nào tra nhanh field nào map vào label nào trên UI mà không phải mở lại file CSV/Excel — dễ nhầm khi review (VD: không rõ `Billing_Doc_No` và `Billing_Ref_Doc_No` hiển thị ở đâu trên trang).

**Giải pháp:** Thêm attribute `field` cho `sd-input` và `sd-section-item` — khi có, hover vào label sẽ hiện **native browser tooltip** (`title` attribute chuẩn HTML, không phải component tooltip riêng) hiện tên field kỹ thuật. Hoàn toàn không có icon/badge/dấu hiệu nào trên UI — chỉ xuất hiện khi hover, đúng mục đích QA/kiểm tra, không phải business requirement. Tương tự thêm `data-record-id-field` cho pattern `page-header` (áp dụng cho record-id ở header, VD `#DN-2026060512` → hover hiện `Billing_Doc_No`).

**Files chạm:**
- `design-system/sd-components/sd-components.js` — `SdInput._render()` và `SdSectionItem._render()` đọc attribute `field`, gắn `title` vào phần tử label (không ảnh hưởng phần value).
- `design-system/patterns/page-header.js` — thêm `title="{{record-id-field}}"` vào span `.record-id` (3 variant: read, read-approval, edit), thêm default `record-id-field: ''`.
- `design-system/components/sd-form.md`, `design-system/components/sd-layout.md` — thêm dòng attribute `field` + ví dụ.
- `ai-instructions/generate-components.md` — thêm hàng tra nhanh + quy tắc "khi BA cung cấp data dictionary, luôn thêm `field=`".
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html` — áp dụng `field=`/`data-record-id-field` cho toàn bộ 45 field (44 field trên body + `Billing_Doc_No` ở record-id header).

**Lưu ý kỹ thuật:** Ban đầu định dùng `{{#if record-id-field}}...{{/if}}` lồng trong `{{#if record-id}}...{{/if}}` (variant `edit`) nhưng regex xử lý conditional trong `pattern-loader.js` không hỗ trợ nested `{{#if}}` (non-greedy match sẽ bắt nhầm `{{/if}}` gần nhất) → đổi sang `title="{{record-id-field}}"` không điều kiện (render `title=""` vô hại khi rỗng).

---

## v2.4.2 — 2026-07-04

### Fix — Row 2 field (1 ngắn + 1 dài): field dài phải bắt đầu ở cột 2, không nhảy sang cột 3

**Vấn đề:** Trong `.detail-section-group`, khi 1 row chỉ có 2 field và chia đều `col-span-2` + `col-span-2`, field thứ 2 buộc phải bắt đầu ở grid track thứ 3 (nửa sau của 4 cột) — nhìn như bị "nhảy cột" so với field ở row trên. Xảy ra ở cả 2 sub-group của `quan-ly-khoan-phai-thu/xem-chi-tiet.html` ("Phân loại khoản thu"/"Mục đích thu" và "Mã điều khoản thanh toán"/"Tên phương án tiến độ").

**Giải pháp:** Đổi `col-span-2`+`col-span-2` → `col-span-1`+`col-span-3` cho field 1 ngắn + field 2 dài — field 2 bắt đầu ngay ở cột 2 (liền sau field 1) và vẫn lấp đầy đủ 4 cột. Cập nhật quy tắc + ví dụ minh hoạ (❌/✅) vào `sd-layout.md`, `generate-skeletons.md`, và code sample + Do/Dont trong `design-system/preview/patterns/read-page.html`.

**Files chạm:**
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html`, `memory.md`, `memory.html`.
- `design-system/components/sd-layout.md`, `ai-instructions/generate-skeletons.md`.
- `design-system/preview/patterns/read-page.html`.

---

## v2.4.1 — 2026-07-04

### Fix — Detail Section Group: field phải cùng độ rộng trong 1 row + preview demo

**Vấn đề:** v2.4.0 thêm `.detail-section-group` nhưng ví dụ áp dụng (AR page) trộn field `col-span-1` và `col-span-2` trong cùng 1 row (VD: 2 field ngắn + 1 field dài) — tổng vẫn đủ 4 cột nhưng độ rộng cột không đồng nhất, nhìn lệch/xấu so với Figma (mọi cột trong 1 row luôn cùng độ rộng). Preview DS (`read-page.html`) cũng chưa có demo minh hoạ pattern mới, và DEMO 3/4 vẫn còn `icon` trên title (sót lại từ trước v2.4.0).

**Giải pháp:**
- Sắp lại field trong `quan-ly-khoan-phai-thu/xem-chi-tiet.html` nhóm "Đợt thu": row 1 = 4 field `col-span-1` (đều nhau), row 2 = 2 field `col-span-2` (đều nhau) — không còn trộn độ rộng trong 1 row.
- Thêm quy tắc vào `sd-layout.md` Variant F + `generate-skeletons.md`: "mỗi row nên đồng nhất độ rộng cột — không trộn span-1 và span-2 cùng 1 row".
- Thêm DEMO 2 mới trong `design-system/preview/patterns/read-page.html`: `sd-section` (không icon) + 3 `.detail-section-group` mẫu, thay cho DEMO cũ dùng `.detail-section`/`.detail-info-grid` (pattern legacy, tiền-Web Component). Bỏ `icon="list"`/`icon="history"` còn sót ở DEMO 3/4. Thêm code guide "Detail Section Group" ở tab Dev + pattern Do/Dont ở tab BA/PO.

**Files chạm:**
- `prototypes/quan-ly-khoan-phai-thu/xem-chi-tiet.html`, `memory.md`, `memory.html`.
- `design-system/preview/patterns/read-page.html`.
- `design-system/components/sd-layout.md`, `ai-instructions/generate-skeletons.md` (bổ sung quy tắc đồng nhất độ rộng cột).

---

## v2.3.0 — 2026-07-04

### Component mới — sd-checkbox & sd-radio

**Nguồn:** [OMEU Design System (Official)](https://www.figma.com/design/yvKkrmyucvtlJbEYdc1dr2/%E2%9C%85-OMEU-%7C-Design-System--Official-?node-id=21-637) — node "Checkbox & Radio".

**Vấn đề:** DS chưa có component chuẩn cho Checkbox/Radio — CLAUDE.md liệt kê 2 component này như ví dụ "HTML thuần" (chưa có sd-*), dẫn đến mỗi trang tự viết raw `<input type="checkbox">`/`<input type="radio">` không đồng nhất về màu, size, state.

**Giải pháp:** Thêm 2 Web Component mới theo đúng pattern `sd-*` hiện có (mirror `sd-button`):

- **`<sd-checkbox>`** — attributes: `label`, `helperText`, `checked`, `indeterminate`, `disabled`, `error`, `name`, `value`. Dispatch `sd-change` với `{ checked, value }`.
- **`<sd-radio>`** — attributes: `label`, `helperText`, `checked`, `disabled`, `error`, `name` (bắt buộc trùng nhau trong 1 group), `value`. Dispatch `sd-change` với `{ checked, value }`.
- Màu brand khi checked/selected = `var(--sd-primary)` (#AE7129, mh-brown/500) — theo đúng Design Tokens table trong Figma, không dùng màu placeholder (#1875EB) ở phần Variants & States illustrative board.
- **Chỉ 1 cỡ duy nhất** (không có attribute `size`) — box 16px, hit-area 24px, đúng token `checkbox/size/md` và `checkbox/hit-area/md`. Kích thước box/hit-area/icon/dot **cố định, không đổi giữa các state** (default/hover/checked/disabled/error) — chỉ màu thay đổi, tránh reflow/dịch chuyển vị trí khi click.
- States đầy đủ: default, hover, focus (keyboard), checked/selected, indeterminate (chỉ checkbox), disabled, disabled+checked, error.
- **Fix (2026-07-04):** loại bỏ re-render DOM không cần thiết khi user click — trước đó mỗi lần chọn 1 radio trong group sẽ re-render toàn bộ các radio còn lại (do `removeAttribute('checked')` trigger `attributeChangedCallback`), có thể gây giật hình. Nay dùng cờ nội bộ `_userToggle` để việc click chỉ cập nhật màu qua CSS `:checked`/`:indeterminate`, không thay DOM.

**Files chạm:**
- `design-system/sd-components/sd-components.js` — thêm class `SdCheckbox`, `SdRadio`.
- `design-system/core/styles/sd-tokens.css` — thêm CSS cho `sd-checkbox`/`sd-radio` (ngay sau block `sd-button`).
- `design-system/preview/components/checkbox.html`, `radio.html` — preview mới, 3 tab (Preview / BA-PO / Dev), đủ variants + states + group demo (bao gồm demo indeterminate cha/con cho checkbox).
- `design-system/preview/shared-nav.js` — thêm "Checkbox", "Radio" vào nhóm Interactive (sau Button, trước Badge).
- `design-system/preview/index.html` — thêm 2 card sd-checkbox/sd-radio vào lưới "sd-* Components".
- `design-system/components/sd-interactive.md` — thêm section `sd-checkbox`, `sd-radio` (docs copy từ preview).
- `ai-instructions/generate-components.md` — thêm sd-checkbox/sd-radio vào bảng tra nhanh và bảng "lỗi phổ biến".
- `CLAUDE.md` — bỏ "Checkbox, Radio" khỏi ví dụ "HTML thuần" trong bảng Patterns vs Components (nay đã có sd-*).

---

## v2.2.0 — 2026-05-28

### Pattern mới — Add (Side-sheet)

**Vấn đề:** BREAD chỉ có Add full-page. Form tạo mới đơn giản / vừa không có pattern chuẩn — AI hay BA dễ nhúng drawer thẳng vào `danh-sach.html`, dẫn đến duplicate markup và phải sửa 2 chỗ khi có thay đổi.

**Giải pháp:** Thêm pattern Add Side-sheet với 2 variants:

- **Form đơn giản (560px)** — ≤ 3 sections, 1–2 fields/hàng. Demo: tạo mới cấu hình hệ thống.
- **Form phức tạp (760px)** — 4–6 sections, đến 4 fields/hàng. Demo: tạo mới hợp đồng đặt cọc (bất động sản, khách hàng, giá trị, đợt thanh toán).

**Files chạm:**
- `design-system/preview/patterns/add-side-drawer.html` — preview page mới, 3 tab (Preview / BA-PO / Dev). Tab BA-PO có bảng so sánh Simple vs. Complex; tab Dev có 2 code snippet và bảng lưu ý.
- `design-system/preview/shared-nav.js` — thêm "Add — Side-sheet" vào nhóm BREAD.
- `ai-instructions/generate-skeletons.md` — thêm section "Add Side Drawer" với skeleton HTML đầy đủ và 9 quy tắc.
- `CLAUDE.md` — thêm hàng "Add (Side Drawer)" vào bảng BREAD; thêm **Rule 18**: cancel button chỉ dùng "Bỏ qua" / "Thoát" / "Quay lại", cấm "Hủy", "Huỷ", "Đóng", "Cancel".

---

### Fix DS Core — sd-side-drawer & sd-section

**`sd-tokens.css`:**
- **Background fix:** Thêm rule `sd-side-drawer .sd-side-drawer-content { background: var(--surface-page) }` — trước đó content area không có background, hiện xuyên thấu `--surface-page` (#EBECED) đúng với DS.
- **Overflow fix:** `sd-section .c-section-body` đổi từ `overflow: hidden` → `overflow: visible` để dropdown bên trong section không bị clip. Chỉ giữ `overflow: hidden` trên `.c-section-body.c-collapsed` (cần thiết cho collapse animation).

**`design-system/preview/components/side-drawer.html`:**
- Body padding: `style="padding:24px"` → `class="p-4"` / `class="p-6"` (dùng utility class, không inline style).
- Footer div: thêm `class="flex gap-2 items-center"` — bắt buộc để buttons nằm ngang.
- Cancel button: "Đóng" `type="outline"` → "Bỏ qua" `type="link"`.

**`design-system/components/sd-overlay.md`:**
- Cập nhật canonical code example với body padding class, footer div class, và cancel button type/label đúng chuẩn.

---

## v2.1.0 — 2026-05-11

### Rà soát & sync Design Tokens từ Figma DS Official

Source: `yvKkrmyucvtlJbEYdc1dr2` — synced 2026-05-11 với `get_variable_defs`.

**`tokens.css` — Color changes:**
- **Fix bug:** `--icon-default` trước đó trỏ sai (`--color-neutral-800` = #757575). Đã sửa thành `--color-neutral-850` = **#646464** đúng với Figma `color/icon/default`.
- **Thêm** `--color-neutral-850: #646464` vào neutral scale (giữa 800 và 900).
- **Fix:** `--surface-disabled` từ `--color-neutral-150` (#F2F2F2) → `--color-neutral-300` (**#E6E6E6**) theo Figma `fill-neutral/on-disable`.
- **Thêm** `--surface-page-alt: var(--color-neutral-0)` — `color/bg/base/page-alt` (#FFFFFF).
- **Thêm** `--border-focus-light: var(--color-primary-50)` — `color/border/primary/light-default`.
- **Thêm** `--color-brand-navy: #1E1464` — `color/Brand` (VIN/navy brand).
- **Thêm** `--chart-grey: #C9CBDF` — `Chart/Grey` dùng cho axis labels và grid lines.

**`tokens.css` — Typography:**
- **Thêm** line-height pixel vars cho heading scale: `--leading-body` (20px), `--leading-lg` (24px), `--leading-h5/h4` (28px), `--leading-h3` (32px), `--leading-h2` (40px), `--leading-h1` (56px).

**`sd-tokens.css` — Typography:**
- **Thêm** heading utility classes `.H1`–`.H6` (Roboto Medium, line-heights từ Figma DS).

---

## v1.9.0 — 2026-05-11

### Thêm mới — `sd-scorecard` (KPI tile)

**Vấn đề:** Dashboard / KPI panel ở đầu trang Browse chưa có component chuẩn — BA phải dùng `sd-section` hoặc bịa raw HTML, dẫn đến visual không khớp Figma DS và mất khả năng tương tác (click filter).

**Giải pháp:** Thêm `sd-scorecard` Web Component mirror Figma DS spec.

- **2 types:** `default` (300×80) cho dashboard chính, `compact` (160×60) cho sidebar / filter group.
- **5 meaning colors** quyết định màu + icon mặc định của tile bên trái:
  - `success` → `trending_up`, color-success-600 / -50
  - `warning` → `warning_amber`, color-warning-600 / -50
  - `danger` → `trending_down`, color-error-600 / -50
  - `info` → `insights`, color-info-600 / -50
  - `neutral` → `remove`, color-neutral-800 / -100
- **3 states:**
  - Default — border 1px `--border-primary`, bg surface.
  - Hover — border `--border-strong`, bg `--surface-hover`. Filter button mờ → rõ.
  - Active — border 1px `--color-primary-500`. Filter button thành tile 24×24 nền primary, icon outline trắng, border-radius 4px.
- **Override icon** bằng attribute `icon` (Material Icons Outlined name).
- **`interactive="false"`** tắt hover/click, ẩn filter button — dùng khi chỉ hiển thị KPI tĩnh.
- **Events:**
  - `sd-scorecard-click` (detail `{ active }`) — dùng để toggle filter group.
  - `sd-scorecard-filter-click` (detail `{ active }`) — click vào filter icon góc trên phải.

**Files chạm:**
- `design-system/core/styles/components.css` — thêm `.sd-scorecard*` class system.
- `design-system/sd-components/sd-components.js` — thêm class `SdScorecard` + register `customElements.define('sd-scorecard', ...)`.
- `design-system/preview/components/scorecard.html` — preview page mới, 3 tab (Preview / Hướng dẫn BA-PO / Hướng dẫn Dev).
- `design-system/preview/shared-nav.js` — thêm entry `Scorecard` vào group **Data**.
- `design-system/components/sd-data.md` — thêm section `sd-scorecard` (attributes, types, meaning map, states, examples, filter-group recipe, events, quy tắc).
- `design-system/components/sd-components.md` — index update (Data row + quick lookup).

---

## v1.8.0 — 2026-04-17

### Feature — Memory Viewer Page cho mỗi feature

**Vấn đề:** `memory.md` của mỗi feature chứa state + BREAD matrix + history + decisions, nhưng BA chỉ có thể đọc qua code editor. Không có cách xem nhanh ngay trong browser cùng lúc với các trang BREAD đã generate.

**Giải pháp:**

- **Trang `memory.html` mới** cho mỗi feature — viewer render `memory.md` theo DS styling (h1/h2/table/code/blockquote dùng token, không hardcode màu/size).
- **Embed + render runtime** — nội dung memory.md được embed trong thẻ `<script type="text/markdown" id="memory-md-source">`, parse bởi `marked.js` từ CDN. Chạy được với `file://` protocol (BA mở trực tiếp không cần HTTP server). Fallback `<pre>` hiển thị raw MD nếu CDN không load được.
- **CSS mới** — `design-system/core/styles/memory-doc.css` scoped styles cho `.memory-doc` wrapper. Dùng toàn bộ DS tokens (`--text-*`, `--space-*`, `--color-*`, `--border-*`).
- **Sidebar** — mỗi feature group trong `prototypes/shared-nav.js` có item cuối là `{ label: 'Memory', file: '{slug}/memory.html' }`.
- **Workflow update** — `ai-instructions/generate.md`: thêm Section "Skeleton Memory Page", step 5 trong Build Workflow, quy tắc sync memory.md ↔ memory.html khi "kết thúc phiên".
- **Backfill** — 3 feature có `memory.md` hiện tại (`dot-mo-ban`, `de-xuat-mua-hang`, `quan-ly-bo-lenh`) đã có memory.html.

**Lưu ý:** memory.html là viewer, KHÔNG liệt kê trong bảng BREAD Matrix của memory.md. Single source of truth là memory.md; memory.html là mirror được sync mỗi lần memory.md đổi.

---

## v1.7.0 — 2026-04-17

### Feature — Lean Feature Memory + Structured Intake Protocol

**Vấn đề:** Workflow cũ (`requirements.md` passive log) có 4 gap:
- Không có "hot state" để AI biết đang ở đâu khi BA gõ "tiếp tục"
- Không có intake protocol — AI đoán mò khi BA thiếu thông tin
- Không log assumption để BA review
- Không có cơ chế cảnh báo khi yêu cầu mới mâu thuẫn decision cũ

**Giải pháp:**

- **`requirements.md` → `memory.md`** — 1 file self-contained làm single source of
  truth cho mỗi feature, chứa 7 sections: Hot state, Overview, Data Model,
  BREAD Matrix, Assumptions, Decisions, History
- **3 Intake Modes** trong `generate.md`:
  - **Mode A** (BA có PRD/BRD đủ) → extract + build thẳng, one-shot
  - **Mode B** (BA mô tả informal) → hỏi 5 câu blocker → propose BREAD Matrix →
    BA approve → build. Fields thiếu → log vào Assumptions (`unverified`)
  - **Mode C** ("tiếp tục") → đọc `memory.md` → tóm tắt Status + Next → chờ BA confirm
- **Session Commands** trong `CLAUDE.md`:
  - **"tiếp tục"** / **"tiếp tục {slug}"** — resume feature
  - **"kết thúc phiên"** — update `memory.md` (Hot + History + BREAD status + Assumptions)
- **Scope Drift Alert** — AI dừng hỏi BA khi yêu cầu mới mâu thuẫn với `Out of
  scope` hoặc `Decisions` cũ
- **Assumption Expiry** — đầu phiên Mode C, nếu có assumption `unverified` > 2
  phiên → nhắc BA review trước khi build tiếp
- **PRD/BRD mapping** — generate.md có bảng mapping fields từ PRD/BRD (công ty)
  sang memory.md fields. Ưu tiên BRD vì có "Ngoài phạm vi" + "Open question" —
  2 trường quý giá mà PRD thiếu
- **Delta types trong History** — `[NEW]` / `[CHANGE]` / `[FIX]` để phân loại
  từng entry, giúp trace back lịch sử feature

**Migration:** 3 feature hiện có đã migrate:
- `prototypes/quan-ly-bo-lenh/` — `requirements.md` → `memory.md` (current format)
- `prototypes/de-xuat-mua-hang/` — `requirements.md` → `memory.md` (current format)
- `prototypes/dot-mo-ban/` — `requirements.md` → `memory.md` (raw PRD format)

**Self-contained:** Prototype-Kit giờ hoàn toàn độc lập — không còn dependency
vào memory/instruction ngoài folder. BA có thể ship-and-run trên máy họ.

### Fix — `build.md` bỏ "Tiếp tục không?"

Lệnh "tiếp tục" giờ chỉ dùng cho Features (Mode C). Phase 3 của build workflow
đổi từ "Hỏi 'Tiếp tục không?'" thành "Báo PD item đã xong" — tránh namespace
collision với Features.

---

## v1.6.0 — 2026-04-16

### Feature — `detail-cards-row`: 3 sd-section equal-height pattern

**Vấn đề:** Equal-height cho custom elements (Web Components) không thể dùng
CSS `align-items: stretch` vì browser không propagate height vào shadow/light DOM
của custom elements.

**Giải pháp:**
- **`shell.js`** — `equalizeDetailCards()`: JS đo chiều cao tất cả expanded
  `sd-section` trong `.detail-cards-row`, set `height: {maxH}px` cho tất cả.
  Collapsed sections được pin về `header.height` (~49px) bằng JS — không phụ
  thuộc vào CSS transition hoàn thành.
- **`page-patterns.css`** — `detail-cards-row`: chuyển từ `grid` sang `flex` +
  `align-items: flex-start` (để collapsed sections không bị stretch); thêm compact
  item padding override (7px thay vì 10px → giảm ~24px tổng card height); fix
  `detail-cards-row-2` stale `grid-template-columns`
- **`sd-components.js`** — `SdSection`, `SdSectionItem`, `SdSideDrawer`: thay
  `requestAnimationFrame` → `setTimeout(0)`. rAF không fire trong headless/background
  browser contexts; setTimeout(0) hoạt động ở mọi môi trường (browser + headless preview)

**Hành vi:**
- Tất cả sd-section trong row: chiều cao bằng nhau
- Collapse 1 card: card đó shrink về header; 2 card còn lại equalize với nhau
- Collapse tất cả: chỉ hiện 3 title headers

### Fix — `generate.md` + `detail.md` + `read-page.html` preview

- **Column span rule** — Thêm quy tắc vào guide: mặc định 1 cột, chỉ span khi
  data dài (tên, địa chỉ); không span date, enum, số
- **Edit page-header** — Bổ sung `data-record-id`, `data-badge`, `data-badge-status`
  vào Edit skeleton (bắt buộc như Read)
- **3-Column Info Cards** — Tách thành pattern riêng trong `generate.md` +
  `detail.md`: điều kiện dùng (đúng 3 card, số row chênh lệch ≤ 3); luôn dùng
  `sd-section noPaddingBody collapsable`
- **Xóa `div.detail-card`** — Remove toàn bộ CSS + docs; thay bằng `sd-section`
- **`read-page.html`** — Rewrite fix lỗi HTML structure, badge status, sd-table
  column type; thêm Pattern guide section "3-Column Info Cards"
- **`prototypes/de-xuat-mua-hang/`** — `xem-chi-tiet.html` dùng `detail-cards-row`
  đúng chuẩn; `tao-moi.html` + `chinh-sua.html` bỏ col-span-2 trên date field;
  `chinh-sua.html` bổ sung record-id/badge vào page-header

---

## v1.5.0 — 2026-04-16

### Feature — Usage Guide trên mọi Preview Page

- **Tất cả 23 preview pages** (17 components + 6 patterns) được bổ sung 2
  section cuối:
  - **Hướng dẫn BA / PO** — DO/DON'T boxes (green/red top-border accent, white
    bg), PRD example quote
  - **Hướng dẫn Dev** — Code block với copy button (`sd-button`), Attributes
    table, Events table (nếu có)
- **CSS** — thêm `.ds-guide-*` class system vào `components.css` (layout,
  DO/DON'T, PRD quote, code block, table)
- **`shell.js`** — copy button handler dùng `sd-button` `setAttribute` để
  trigger re-render trạng thái copied
- **`ai-instructions/build.md`** — cập nhật template chuẩn + quy tắc điền nội
  dung + checklist

### Fix — `sd-input-number` thousand separator (Vietnamese convention)

- `_formatNumber`: dùng `.` phân nghìn, `,` thập phân (`1500000` → `1.500.000`,
  `1500.5` → `1.500,5`)
- `_render`: hiển thị giá trị đã format ngay từ đầu; thêm `data-raw-value` trên
  `<input>`
- `_bind`: thêm real-time formatting khi user gõ (precision=0 → integer;
  precision>0 → decimal với comma)
- `sd-change` event emit `detail.value` là JavaScript number (không phải string)
- `design-system/components/input-number.md` — cập nhật docs ghi rõ quy ước OMEU

### Polish — Preview page improvements

- **avatar.html + side-drawer.html**: bỏ section "HTML Usage" thừa (nội dung đã
  có trong Dev guide)

---

## v1.4.0 — 2026-04-14

### Fix — SD Migration Bugs & Enhancements

#### Bugs fixed (8/8 từ SD_MIGRATION_TODO.md)

1. **Secondary button mapping** — `type="fill" color="secondary"` →
   `type="light" color="primary"` trong pattern-loader.js (3 chỗ) +
   page-header.js (1 chỗ)
2. **sd-section collapse transition** — thay `display:none` bằng CSS class
   `.c-collapsed` với `max-height + opacity + padding` transition (0.25s)
3. **sd-table pagination** — rewrite footer thành 3-zone layout: left actions /
   center page-info (select + divider + count) / right 4 nav buttons (first,
   prev, next, last)
4. **sd-table header** — bg → `--surface-secondary` (#F9F9F9), gộp 2 `<tr>`
   thành 1 row với `.c-has-filter` (DS Type B), filter size="xs" trong `<th>`
5. **Floating label** — label resting state nằm tại vị trí placeholder, animate
   lên khi focus/có value. Thêm `mode="default"` (label phía trên) cho sd-input,
   sd-select, sd-textarea
6. **Required mark** — đã đúng từ trước (`var(--sd-error)`)
7. **Navigation legacy indicator** — thêm suffix "HTML" (grey) cho Password,
   OTP, Unit, Tag Chip trong shared-nav.js
8. **Pattern pages → sd-table** — table.html, browse-page.html, read-page.html
   đã chuyển sang `<sd-table>`

#### Enhancements khác

- **sd-input-number focus loss** — fix mất focus khi gõ (skip re-render khi
  value thay đổi từ user input). Áp dụng cho sd-input, sd-input-number,
  sd-textarea
- **sd-date/sd-datetime label overlap** — thêm `sd-has-value` class để label
  float đúng khi có dữ liệu
- **Filter-bar dropdown clipping** — thêm `sd-select` vào `:has()` selector của
  `.filter-bar` và `.filter-bar-body` để `overflow: visible`
- **Click area mismatch** — thêm global click delegation: click anywhere trên
  sd-* form component → focus inner input
- **sd-textarea label position** — label resting state nằm top-left trong field
  (không ở giữa như input)
- **Mono font cleanup** — bỏ inline `font-family:var(--font-family-mono)` trong
  xem-chi-tiet.html prototype

#### Rules cập nhật (CLAUDE.md)

- Rule 3: Mono font chỉ cho dữ liệu dạng code — không dùng cho ID, mã, số tiền,
  datetime
- Rule 11: Cấm hardcode font-family, font-size, color, margin, padding inline

---

## v1.3.0 — 2026-04-14

### Thay doi — Preview Pages Migration sang sd-*

#### sd-tokens.css — Map ve DS tokens

- Tat ca 25 color tokens chuyen tu hardcoded HEX sang `var(--color-*)`
  references
- Primary color gio la MH Brown (`--color-primary-500`) thay vi blue cu
- Dimensional tokens giu nguyen (da match)

#### Preview pages — Tach mega page + tao trang rieng

- **Xoa** `sd-components.html` mega page
- **Tao moi** 4 trang: badge.html, textarea.html, section.html, upload-file.html
- **Thay the** 7 trang cu sang sd-*: button, input, select, date, datetime,
  input-number, table
- **Danh dau** 4 trang chua co sd-* (password, otp, tag-chip, unit) voi warning
  banner

#### sd-section — Fix visual + interaction

- Them `border-bottom` giua header va body (match voi `.card-header`)
- Header clickable khi `collapsable` (ca vung header, khong chi chevron button)
- Them `margin-bottom: 16px` spacing giua cac sections

#### Card → sd-section migration

- 15 trang preview chuyen tu `div.card` sang `<sd-section>`
- `index.html` navigation cards giu nguyen `<a class="card">`

#### Pattern loaders — Render sd-* components

- **page-header.js** — buttons → sd-button, badges → sd-badge
- **filter-bar.js** — search button → sd-button
- **pattern-loader.js** — read-approval actions, bulk actions, footer actions →
  sd-button/sd-badge

#### Pattern preview pages

- 6 trang pattern (page-header, table, browse, read, edit, add) them
  sd-tokens.css + sd-components.js
- browse-page: filter bar inputs → sd-input/sd-select, table badges → sd-badge,
  action buttons → sd-button
- read-page: 3 info cards → sd-section + sd-section-item, badge → sd-badge
- table.html: filter inputs → sd-input/sd-select, badges → sd-badge

#### Navigation + Hub

- **shared-nav.js** — them Components group (Button, Badge, Section, Table,
  Upload File), them Textarea vao Form group, xoa sd-* Components mega link
- **index.html** — hub page chia 3 section: Patterns, sd-* Components, Form
  Components. Components chua co sd-* hien opacity mo

#### Migration TODO

- Tao `SD_MIGRATION_TODO.md` — tracking 8 bugs/mismatches + 4 components chua co
  sd-* + pattern page gaps

---

## v1.3.0 — 2026-04-15

### Thêm mới — sd-side-drawer + sd-avatar

- **sd-side-drawer** — drawer trượt từ phải: open/close API, 4 slots
  (header-left, header-right, footer, body), backdrop, loading state, CSS
  animation (slide-in + fade-in)
- **sd-avatar** — avatar circle: image mode (src) hoặc initials mode
  (auto-generate từ name, hash-based background color)
- **sd-tokens.css** — thêm styles cho sd-side-drawer (backdrop, panel, header,
  footer, loading spinner) + sd-avatar
- **sd-components.md** — thêm docs cho sd-avatar (#13) + sd-side-drawer (#14)
- **SD_COMPONENTS_REFERENCE.md** — tick Phase Plan (Phase 1-3 ✅)

### Ghi chú

- Tổng: __14 sd-_ Web Components_* (thêm 2 từ v1.2.0)
- sd-page + sd-layout chưa implement (giữ page-header pattern + sidebar pattern
  hiện tại)

---

## v1.2.0 — 2026-04-13

### Thêm mới — sd-components.md + Component Docs Update

- **sd-components.md** — comprehensive reference cho 14 sd-* Web Components:
  attributes, examples, mapping từ CSS classes cũ, viewed mode tổng hợp
- **Deprecation notes** — thêm migration notice vào 7 component docs cũ (button,
  form, badge, table, detail, select, input)

---

## v1.1.0 — 2026-04-13

### Thay đổi — Generate Guide rewrite for sd-*

- **ai-instructions/generate.md** — toàn bộ guide viết lại cho sd-* workflow:
  - Bảng tra nhanh sd-* components (12 components + attributes)
  - 4 skeleton mới: Browse (sd-table + sd-select filter), Add (sd-section +
    sd-input), Edit (pre-filled + disabled), Read (sd-section-item + sd-table)
  - CSS/JS loading updated (sd-tokens.css + sd-components.js)
  - Conventions updated: sd-badge cho status, sd-button cho actions

---

## v1.0.0 — 2026-04-13

### Thêm mới — Prototype Migration to sd-* (Phase 4)

- **4 trang prototype** migrated sang sd-* Web Components:
  - **Browse** (danh-sach.html): filter bar dùng sd-input + sd-select, data
    table dùng sd-table (15 rows, 10 columns)
  - **Add** (tao-moi.html): form sections dùng sd-section, form fields dùng
    sd-input/sd-select/sd-input-number, upload dùng sd-upload-file
  - **Edit** (chinh-sua.html): pre-filled sd-input/sd-select values, disabled
    fields, sd-section-item for system info
  - **Read** (xem-chi-tiet.html): 3 info cards dùng sd-section +
    sd-section-item, data tables dùng sd-table, badges dùng sd-badge

### Thay đổi

- **sd-tokens.css** — thêm `.form-page-wrapper > sd-section` grid-column rule
- Tất cả prototype pages thêm `sd-tokens.css` stylesheet + `sd-components.js`
  script

### Ghi chú

- Patterns giữ nguyên: page-header, sidebar, filter-bar (layout containers)
- Layout CSS giữ nguyên: form-page-wrapper, form-grid-4, form-sub-group,
  detail-page-wrapper, detail-cards-row
- Dev có thể đọc prototype HTML và gần như copy-paste sd-* tags sang Angular
  template

---

## v0.9.0 — 2026-04-13

### Thêm mới — sd-table (Phase 3)

- **sd-table** — config-driven data table Web Component
  - Columns via JSON: `string`, `number`, `date`, `datetime`, `boolean`,
    `values` types
  - Auto-render: thead (sortable headers) + inline filters (auto per column
    type) + tbody + pagination footer
  - Cell formatting: number thousand-separator, date dd/MM/yyyy, datetime with
    time span, boolean as sd-badge, values lookup
  - Selectable rows: checkbox column + select-all + row highlight
  - Paginator: "Đang hiển thị 1-5 / 48" + page size select + prev/next
  - Footer actions: config/reload/export buttons (conditional)
- **sd-tokens.css** — thêm sd-table styles (c-container, c-table, c-th, c-td,
  c-row, c-paginator, c-selected)

### Thay đổi

- **sd-components.js** — thêm sd-table (tổng 12 components)
- **Preview page** — thêm sd-table showcase với 7 columns × 5 rows, đầy đủ
  column types

---

## v0.8.0 — 2026-04-13

### Thêm mới — sd-* Web Components Phase 2

- **sd-textarea** — multi-line input với rows, required, disabled + viewed mode
- **sd-date** — date field với calendar icon, auto-format YYYY/MM/DD →
  dd/MM/yyyy + viewed mode
- **sd-datetime** — datetime field với event icon, auto-format + viewed mode
- **sd-input-number** — numeric input với precision, min, max +
  thousand-separator formatted viewed mode
- **sd-section** — collapsable card với icon, title, subTitle, collapse toggle
  animation
- **sd-section-item** — label-value pairs bên trong sd-section (cho Read pages)
- **sd-upload-file** — file upload area với label, maxSize, max hints + disabled
  state

### Thay đổi

- **sd-components.js** — gộp thêm 7 components mới (tổng 11)
- **sd-tokens.css** — thêm textarea field, date suffix icon styles
- **Preview page** — showcase tất cả 11 components
- **preview/index.html** — cập nhật card description (11 components)

### Kỹ thuật

- sd-section + sd-section-item dùng `requestAnimationFrame` để defer render —
  đảm bảo child elements được parse trước khi wrap
- sd-section collapse toggle cập nhật trực tiếp DOM thay vì full re-render — giữ
  nguyên children

---

## v0.7.0 — 2026-04-13

### Thêm mới — sd-* Web Components Bridge (Phase 1)

- **sd-button** — `design-system/sd-components/sd-button.js`: type
  (fill/light/outline/link) × color (6) × size (sm/md/lg) +
  prefixIcon/suffixIcon + disabled/loading states
- **sd-badge** — `design-system/sd-components/sd-badge.js`: type
  (tag/round/icon) × color (6) + icon variant với title/description
- **sd-input** — `design-system/sd-components/sd-input.js`: floating label,
  placeholder, helperText, required, disabled, sizes + viewed mode (read-only
  display)
- **sd-select** — `design-system/sd-components/sd-select.js`: dropdown với items
  (JSON), item selection, required, disabled, sizes + viewed mode
- **sd-tokens.css** — `design-system/core/styles/sd-tokens.css`: mapping layer
  DS tokens → sd-* tokens + typography utilities (T10R...T20M) + color/display
  utilities
- **sd-components.js** — `design-system/sd-components/sd-components.js`: ES
  module entry point import tất cả components
- **Preview page** — `design-system/preview/components/sd-components.html`:
  showcase tất cả 4 components với đầy đủ variants, states, sizes, và HTML usage
  reference

### Thay đổi

- **shell/template.html** — thêm `sd-tokens.css` stylesheet + `sd-components.js`
  (type=module) script
- **preview/index.html** — thêm "sd-* Components" card vào section mới
- **preview/shared-nav.js** — thêm "sd-* Components" menu item vào sidebar

### Kiến trúc

- **No Shadow DOM** — components render vào light DOM, dùng CSS classes
- **Attribute-driven** — mirror API từ `@sd-angular/core` (cùng attribute names)
- **Single file bundle** — `sd-components.js` chứa tất cả components (IIFE,
  không dùng ES modules)
- **Tương thích file://** — BA mở HTML trực tiếp trong browser, không cần server
- Dev có thể gần như copy-paste `<sd-button>`, `<sd-input>`, `<sd-select>`,
  `<sd-badge>` sang Angular template

### Ghi chú

- Phase 1 gồm 4 components cơ bản nhất: Button, Badge, Input, Select
- Phase 2 sẽ thêm: sd-section, sd-table, sd-textarea, sd-date, sd-datetime,
  sd-input-number
- Viewed mode dùng chung pattern: `T14R text-black400` (label) + `T14M` (value)
  — khớp với `sd-view` trong Angular

---

## v0.6.0 — 2026-04-12

### Thêm mới — Browse Page Layout (M1)

- **Browse Page Preview** — `design-system/preview/patterns/browse-page.html`
  với filter-bar (6 fields) + data-table (11 columns, 10 rows, pagination, bulk
  actions)
- **Generate guide** — thêm "Cấu trúc trang Danh sách (Browse)" vào
  `ai-instructions/generate.md` với skeleton, quy tắc, và cell type examples

### Thay đổi

- **shared-nav.js** (preview) — tái cấu trúc navigation: Patterns → Page Header,
  Table; BREAD (nested) → Browse, Read, Edit, Add, Delete (disabled); hỗ trợ
  nested groups + disabled items
- **Preview Hub** — thêm Browse Page card vào patterns section
- **ROADMAP.md** — tick Browse Page Preview + Generate guide trong M1 Phase 4

### Sửa lỗi

- **Filter bar dropdown z-index** — dropdown trong filter-bar bị table sticky
  header đè lên; fix: thêm
  `position: relative; z-index: calc(var(--z-sticky) + 1)` vào `.filter-bar`
- **Disabled menu item** — thêm `.menu-item.disabled` style vào `layout.css`

### Ghi chú

- Browse page dùng 2 patterns có sẵn: `filter-bar` + `data-table` — không cần
  CSS hay pattern mới
- Data mẫu gồm đầy đủ cell types: cell-link, col-numeric, user-cell, badge (4
  variants), text-secondary (datetime)

---

## v0.5.0 — 2026-04-12

### Thêm mới — Edit Page Layout (M3)

- **Edit Page Preview** — `design-system/preview/patterns/edit-page.html` với
  pre-filled fields
- **Generate guide** — thêm "Cấu trúc trang Edit" vào
  `ai-instructions/generate.md` với skeleton, bảng so sánh Edit vs Add, và quy
  tắc riêng

### Thay đổi

- **shared-nav.js** (preview) — thêm "BREAD: EDIT" vào sidebar menu
- **Preview Hub** — thêm Edit Page card vào patterns section
- **ROADMAP.md** — chi tiết hoá M3 Edit milestone
- **page-patterns.css** — loại bỏ `.field-changed`, `.unsaved-banner` (không có
  trong DS)
- **form.md** — loại bỏ Edit Page Extras section

### Ghi chú

- Trang Edit reuse toàn bộ form layout từ M2 (Add) — không có CSS mới

---

## v0.4.0 — 2026-04-12

### Thêm mới — Read Page Layout (M4)

- **Detail Card** — collapsible card cho info cards row, equal height khi mở, tự
  co khi collapse
- **Detail Cards Row** — grid 3 cột (hoặc 2 cột với `.detail-cards-row-2`),
  auto-switch `align-items` khi có card collapsed
- **Info List** — vertical label:value pairs (120px label + 1fr value), border
  dividers full-width
- **Detail Section** — full-width collapsible section với header + chevron
- **Detail Info Grid** — 4 cột (hoặc 2 cột với `.detail-info-grid-2`) cho
  label:value items trong section
- **Detail Table** — read-only table + `.detail-table-wrapper` (border + radius)
- **Tabbed Data Table** — `data-pattern="data-table"` bên trong
  `.detail-section-body.flush`, tabs + filter columns + pagination flush
  edge-to-edge
- **Preview page** — `design-system/preview/patterns/read-page.html` với 3
  cards + info section + tabbed data table

### Thay đổi

- **shell.js** — mở rộng collapse toggle hỗ trợ `.detail-card-header` và
  `.detail-section-header`
- **page-patterns.css** — thêm detail-page-wrapper, detail-cards-row,
  detail-card, info-list, detail-section, detail-info-grid, detail-table, flush
  modifier
- **pattern-loader.js** — `read-approval` buttons hỗ trợ `icon:label` format
  (VD: `data-actions="edit:Chỉnh sửa"`); pagination format số có dấu chấm ngàn
- **Icons** — chuyển toàn bộ DS sang `material-icons-outlined` (CLAUDE.md rule
  #4 cập nhật)
- **table-footer-center** — `margin-left: auto` để căn phải khi không có
  footer-actions
- **shared-nav.js** — thêm "BREAD: ADD" và "BREAD: READ" vào preview sidebar
- **Preview Hub** — thêm Add Page + Read Page cards

---

## v0.3.0 — 2026-04-12

### Thêm mới — Add Page Layout (M2)

- **Form Card** — collapsible card container cho trang Tạo mới / Chỉnh sửa,
  collapse transition mượt
- **Form Page Wrapper** — grid 12 cột, form cards centered tại cột 2–11 (10/12
  width)
- **Form Sub-group** — layout 2 cột: label trái (160px) + content phải
- **Form Grid 4-column** — `.form-grid-4` + `.col-span-2`/`3`/`4`, row gap 24px
- **Inline Editable Table** — table trong form với add/remove rows, min 1 row,
  dynamic value column
  - `.inline-table-wrapper` bọc table + footer, outer border rounded
  - Column classes: `.col-param`, `.col-op`, `.col-val`, `.col-action`
  - JS: thêm/xóa dòng, disable × khi 1 row, `inline-table:row-added` custom
    event
- **Checkbox & Radio** — `.form-check` + `.form-check-group` horizontal layout
- **Preview page** — `design-system/preview/patterns/add-page.html` với full
  interactivity
- **Generate guide** — cập nhật `ai-instructions/generate.md` với Add page
  skeleton + quy tắc

### Thay đổi

- **shell.js** — thêm form-card collapse toggle, inline-table add/remove/init,
  `initDropdownsInRow()` helper
- **page-patterns.css** — thêm form-card, form-grid-4, form-sub-group,
  inline-table, form-page-wrapper styles
- **Dropdown không bị clip** — loại bỏ `overflow: hidden` khỏi form-card,
  form-card-body (khi expanded), inline-table-wrapper
- **Inline-table no floating labels** — CSS rule
  `.inline-table .form-field-label { display: none }`
- **shared-nav.js** — thêm "Add Page" vào preview sidebar menu

---

## v0.2.0 — 2026-04-12

### Thêm mới

- **Pattern System** — cơ chế `data-pattern` cho phép PD kiểm soát HTML
  structure, BA chỉ cung cấp nội dung
  - `page-header`: 4 variants theo BREAD (browse, read, read-approval, edit)
  - `filter-bar`: thanh lọc dữ liệu — BA cung cấp filter fields qua slot
  - `data-table`: bảng dữ liệu — tự thêm checkbox, seq #, footer, pagination,
    bulk-bar
  - `sidebar`: sidebar template chung — shared giữa preview và prototypes
- **Preview Hub** tại `design-system/preview/index.html`
- **Pattern Preview** riêng cho từng pattern: Page Header, Table

### Thay đổi

- **Tổ chức lại cấu trúc folder**
  - Gộp tất cả DS files vào `design-system/` (core, patterns, components,
    preview, shell)
  - Root chỉ còn `design-system/` + `prototypes/` + config files
  - Preview tách thành `patterns/` và `components/` subfolders
- **Sidebar dùng pattern chung** — không còn duplicate HTML giữa preview và
  prototypes
- **Interactive behaviors** (checkbox, bulk-bar, filter toggle) chuyển vào
  `pattern-loader.js` — prototype pages không cần inline script

### Lưu ý khi update

- Thay toàn bộ folder `design-system/` và file `CLAUDE.md`
- Folder `prototypes/` **KHÔNG thay đổi** — prototypes hiện có tự update nhờ
  pattern system

---

## v0.1.0 — 2026-04-11

### Thêm mới

- Boilerplate ban đầu: CSS framework (tokens, layout, components, utilities,
  page-patterns)
- Shell template với sidebar auto-inject
- Component docs cho Button, Table, Form, Badge, Card, Detail, Modal, Feedback,
  Navigation, Page Header
- Component preview pages
- BREAD page type framework
- Sample prototype: Quản lý Sản phẩm — Danh sách

### Cấu trúc

- `core/` — CSS + JS framework
- `_components/` — Component reference docs
- `_preview/` — Component preview pages
- `_shell/` — Page template
- `prototypes/` — Generated prototype pages
