# Lỗ hổng đã biết — chưa sửa

> **Vì sao có file này.** 2026-10-10, bản mirror `sd-badge` làm icon biến mất
> trên mọi trang. Nguyên nhân là kit không có rule nền cho
> `.material-icons-outlined` — thứ tôi đã **phát hiện vài lượt trước đó khi làm
> `sd-inform`, báo miệng trong chat rồi đi tiếp**. Phát hiện chỉ sống trong khung
> chat thì coi như không tồn tại, và lượt sau có người dẫm đúng vào nó.
>
> **Quy tắc:** phát hiện cái gì mà không sửa ngay thì ghi một dòng vào đây —
> ngày, file, triệu chứng, vì sao hoãn. **Đọc file này trước khi mirror
> component tiếp theo**, và xoá dòng nào đã xử lý xong.

## Đang treo

| Ngày ghi | Chỗ | Triệu chứng | Vì sao hoãn |
|---|---|---|---|
| 2026-11-18 | **Theme components.build — LỆCH CATALOG CÓ CHỦ Ý về hình ảnh** (`theme.css`, khối "LỚP HÌNH KHỐI" cuối `sd-tokens.css`) | Màu / font / bo góc / bóng / focus của mọi `sd-*` không còn giống catalog 19.0.10: primary xanh #006bff (catalog nâu #ae7129), Geist (catalog Roboto), control bo 8px (catalog 4px), card rounded-xl viền 1px, badge rounded-md (catalog viên thuốc 20px), ô nhập Material đổi viền khi rê / focus (`--ring`) / lỗi (`--destructive`) — catalog ghim xám mọi trạng thái (dòng 2026-10-11 bên dưới nay chỉ còn là lịch sử). Kích thước, khoảng cách, DOM, API vẫn theo catalog | Builder 2026-11-18 chọn components.build làm mốc hình ảnh — không sửa ngược. **Chưa kiểm bản render** (ảnh chụp + số đo) vì `sd-components.js` trong máy là con trỏ Git LFS chưa tải (cần `git lfs pull`) — phải kiểm trước khi coi là xong, nhất là: tương phản chữ trên nền `--sd-*-light`, viền notch khi nhãn nổi. **Đã kiểm 2026-11-18** (sau `git lfs pull`): ảnh chụp preview button / input / badge / select / checkbox / switch / tab-group / stepper / section / inform / chart / modal / side-drawer / table / tree / Read / Add / hub — đồng nhất theme. Nút `color="secondary"` đổi #000 → `var(--sd-secondary)` (#171717, 7 rule). **Còn lệch:** `sd-*-chart` vẫn dùng bảng màu mặc định (plugin Colors) của Chart.js — thư viện không đọc `--chart-*`; trang muốn đồng màu theme thì truyền `backgroundColor` / `borderColor` từ token trong `data.datasets` |
| 2026-10-13 | ~~Popup lịch / gợi ý trong khung bị cắt~~ **ĐÃ SỬA 2026-10-14** (popup ra overlay — mục `Popup nổi` bên dưới): `sd-date-range` (ô lọc cột ngày của `sd-table` — lịch 296px tràn mép phải, bị khung bảng cắt), `sd-date`, `sd-datetime`, `sd-chip-calendar`, `sd-autocomplete` | Popup vẫn là con `position:absolute` của host → bị `overflow` của khung chứa (bảng, `sd-section`, khay, modal) cắt. `sd-select` đã chuyển panel ra overlay ở `<body>` (mục bên dưới) | Builder chỉ nêu ô select; mỗi popup có luồng sự kiện riêng — làm cùng cách trong một đợt riêng |
| 2026-10-13 | **[ĐÃ THAY THẾ 2026-10-13 — xem mục "Style chung — THEO CORE UI" bên dưới]** **Style chung** (tiện ích + reboot + token Figma) | Rà soát toàn cục so với `sd-core.scss` 19.0.10: token `--sd-*` 25/25 khớp, lớp màu 81/81 khớp; nhưng thang spacing kit (Tailwind ×4px) **cùng tên khác nghĩa** với sd-core (px) ở 20 lớp / 732 chỗ dùng, kit thiếu ~4.300 lớp sd-core, reboot khác (margin 0, link, form control), token `--color-*` OMEU lệch màu trạng thái catalog, bóng Tailwind thay vì `mat-elevation`. Báo cáo: `reviews/ds-mirror/GLOBAL-STYLES-AUDIT-2026-10-13.md` | Đụng mọi trang — CHỜ BUILDER chọn hướng |
| 2026-10-11 | `sd-table` — đường kẻ dòng | Catalog `#c-table` **bỏ hẳn** `border-bottom` của ô trong dòng dữ liệu (`tr.c-row td { border-bottom-width: 0 }`), phân tách dòng chỉ bằng nền hover và nền dòng đang chọn. Kit đã làm theo. **Builder nên xem lại:** bảng back-office dày đặc mất đường kẻ ngang thì dò theo hàng khó hơn, mà Data Density là một trong các nguyên tắc thiết kế của OMEU | Đã mirror đúng catalog theo yêu cầu "mọi thứ giống catalog". Muốn trả lại đường kẻ thì bỏ rule `sd-table tr.c-row .c-td { border-bottom-width: 0 }` trong `sd-tokens.css` — một dòng |
| 2026-10-11 | `sd-button` `color="secondary"` | Catalog cho `secondary` màu **#000 đen tuyền**, trùng hệt `black`; kit trước đây dùng `--sd-secondary` (#212121). Kéo theo: nút `fill secondary` nay **đen tuyền**, và nút `secondary` lúc `disabled` **vẫn giữ nền/chữ đen** (chuỗi `!important` của catalog thắng rule disabled). **Builder nên xem lại:** nút đen tuyền khá nặng trong giao diện back-office, và `secondary` disabled nhìn không giống đang bị khoá | Đã mirror đúng catalog theo yêu cầu "mọi thứ giống catalog". Muốn trả lại: đổi `#000` thành `var(--sd-secondary)` ở bốn rule `.c-{fill,light,outline,link}.mat-secondary` trong `sd-tokens.css` |
| 2026-10-11 | Ô nhập — viền khi hover / focus / lỗi | Catalog ghim màu viền ô nhập ở **mọi trạng thái** bằng `!important` (`.mat-mdc-notch-piece.mdc-notched-outline__leading{border-color:var(--sd-black200)!important}`), nên hover không đổi màu, focus chỉ **dày lên 2px** chứ không chuyển nâu, và **ô lỗi vẫn giữ viền xám** — chỉ `hideInlineError` mới cho viền đỏ. Kit đã làm theo. **Builder nên xem lại:** bản cũ của kit (hover xám đậm, focus nâu + quầng, lỗi viền đỏ) dễ thấy hơn nhiều khi điền form dài | Đã mirror đúng catalog theo yêu cầu "mọi thứ giống catalog". Từ 2026-10-13 mọi `sd-*` dùng DOM Material: luật nằm ở các khối `catalog #c-…` (`.mat-mdc-notch-piece… {border-color:var(--sd-black200)!important}`) trong `sd-tokens.css` — muốn trả lại thì sửa ở đó. Ba rule `.sd-form-field:hover` / `:focus-within` / `.sd-error` nay chỉ còn áp cho markup viết tay |
| 2026-10-11 | **[ĐÃ THAY THẾ 2026-10-14 — xem mục "sd-stepper — theo @sdcorejs/angular 22.3.1"]** `sd-stepper` — nhãn bước đang làm | Catalog **có** rule tô nhãn bước đang làm màu brand + 600, nhưng rule `.mat-step-label-active` đứng trước lại nhiều class hơn nên luôn thắng → nhãn bước đang làm KHÔNG khác các bước khác. Kit chép lại đúng tương quan điểm đó. **Builder nên xem lại:** bước đang làm giờ chỉ phân biệt bằng vòng tròn (số, nền đặc), nhãn thì giống hệt bước khác | Đây là hành vi THẬT của catalog (nhiều khả năng là lỗi thứ tự rule của thư viện). Muốn trả lại: nâng điểm rule `sd-stepper .sd-stepper__label--selected` |
| 2026-10-14 | Kit có, `.d.ts` 19.0.10 không có (phát hiện khi sinh `html-to-angular-api.md`) | `sd-select showSelectAll` / `hideReadError` · `sd-input-number clearable` · `sd-radio helperText` · `sd-date-range inlineError` · `autoId` trên `sd-label` / `sd-view` / `sd-history` / `sd-import-excel` / `sd-form-builder` / `sd-document-builder` / `sd-header-footer-builder` · `sd-table addable` / `filterRequired` / cột number `option.precision`. Ngược lại `.d.ts` CÓ mà kit đã gỡ theo bảng API catalog: `sd-tab-group disableRipple` / `autoId`; `sd-side-drawer` 19.0.10 chỉ có `[sdFooter]` (không `sdFooterLeft/Right`) | Rule 18 đo theo **bảng API catalog**, còn `.d.ts` là mã thật — hai nguồn lệch nhau. Chờ Builder chọn nguồn khi rà Rule 18. Bảng dịch đã ghi "Kit-only — bỏ khi dịch" |
| 2026-10-15 | **`sd-inform` — màu tiêu đề (LỆCH CATALOG CÓ CHỦ Ý)** | Catalog: tiêu đề màu của loại (`.c-X .c-inform-title{color:var(--sd-X)}`). Kit: tiêu đề `--sd-black500` (#212121) như chữ thân; viền / nền / icon vẫn theo loại. Áp cả `.alert.alert-X` | Builder 2026-10-15: *„update lại theo màu của text. Chấp nhận khác core“* — không sửa ngược |
| 2026-10-15 | Hộp nhắc "trang kit cũ chưa nâng" — giới hạn | (1) Trang chỉ nạp CSS: hộp vẽ bằng CSS (`components.css` cuối tệp) — không có nút đóng (bấm xuyên qua), chữ xuống dòng cố định 480px, chỉ nhận dấu link Google Fonts Roboto; trang chỉ nạp CSS mà đã nâng bằng công cụ bản cũ (vN < 5) thì CSS không đọc được số → không nhắc. (2) Dấu `slot="header-right"` / `type="status"` do tệp **JS ngoài** của trang dựng ra: hộp thấy trong DOM nhưng công cụ chỉ quét tệp HTML → công cụ bỏ qua trang ("không thấy dấu hiệu") mà hộp vẫn hiện — chạy `migrate-prototype.mjs <trang> --force`. Chưa gặp trên 304 trang thử. | Giữ: CSS không làm hơn được; quét JS ngoài thì công cụ dễ nâng nhầm trang mới. |
| 2026-10-30 | **`sd-table` — ô trống hiện `---` (LỆCH CORE CÓ CHỦ Ý)** | Thư viện vẽ ô rỗng khi giá trị trống. Kit hiện `---` khi nội dung ô vẽ ra rỗng; bỏ qua cột `raw` và cột không tiêu đề. Angular: `transform` trả `---` (`html-to-angular.md`) | Builder 2026-10-30: *„Với table: khi những cell nào không có dữ liệu thì để dạng 3 gạch ngang "---"“* |
| 2026-10-15 | **Bộ lọc ngoài lọc tại chỗ (LỆCH CORE CÓ CHỦ Ý)** + phần chưa làm | Thư viện chỉ gửi `externalFilter` vào `items(filter)` ở chế độ server; bảng `local` KHÔNG lọc theo nó (`filterLocalItems` chỉ dùng `rawColumnFilter`). Kit lọc tại chỗ theo đúng toán tử `SdConvertToPagingReq` để prototype tĩnh chạy được (sd-components.js mục "Bộ lọc ngoài → sd-table"). Chỉ prototype có: field không có trong cột / dữ liệu → tìm mọi cột; values khớp theo tên khi mã của ô khác dữ liệu (trang cũ); trang cũ không `data-field` → suy từ nhãn trùng tiêu đề cột, ô chọn không mục nào khớp dữ liệu → bỏ qua. **Menu "Thiết lập" (bánh răng) LÀM 2026-10-23**: bật / tắt từng ô, ô `required` không tắt được, nhớ theo phiên — khác thư viện: ô trong pattern mặc định HIỆN hết (thư viện chỉ hiện `defaultShowing`), tắt ô đang có giá trị thì xoá giá trị. **Nút đặt lại không khoá xám khi chưa lọc** (thư viện `[disabled]="!_filtered"`) — Builder 2026-10-23: *„Phần reset bộ lọc mặc định không có background xám -> hiện icon bình thường“*. **Chưa làm:** `defaultShowing`, `manualFilter` (nút Tìm kiếm), `lazy-values` / `custom`, dựng khung từ `option.filter.externalFilters`. Ô chữ lọc khi Enter như thư viện (không lọc theo từng ký tự). | Builder 2026-10-15: *„select field trong External filter thì các giá trị trong table phía dưới apply theo“* → đưa vào kit chung. Dev: `html-to-angular.md` dòng filter-bar. |
| 2026-10-15 | **`sd-table[data-legacy-dom]` — chế độ trang cũ** | Có cột "#" (catalog không có), không có `tr.c-detail-row`, không cắt trang phía client, giữ ô trang tự sửa khi vẽ lại. Chỉ trang cũ (công cụ gắn). Trang muốn về đúng Core: bỏ CSS / JS đếm ô theo vị trí (`nth-child`, `cells[n]`, `tbody tr` thứ i) rồi gỡ thuộc tính | Rule 18 ngoại lệ 3; gỡ khi không còn prototype cũ |
| 2026-10-15 | **Mã riêng của prototype dựa vào DOM bên trong component kit cũ** (design-test: `multi-filter.js`, `table-filter.js`, `treasury-request.js`, `tr-table-bulk.js`, `theo-doi.html`, chân bảng tự điều khiển) | Selector `.sd-dropdown-item`, `input.sd-input`, `.sd-form-field`, `.c-checkbox-input`, `th.c-has-filter .c-th-filter`, `.c-paginator-center .T12M` không còn (DOM nay là Material của catalog) → bộ lọc chọn nhiều / lọc trên tiêu đề / phân trang tự viết không chạy (hình không vỡ) | Kit không giả lập DOM cũ được mà vẫn theo Core (296 luật CSS của design-test nhắm vào chính các lớp đó — giả lập là vẽ lại hình cũ). Công cụ báo đúng file + dòng vào `prototypes/_migrate-report.md`; người dựng trang viết lại theo API (`sd-select multiple`, `sd-change`, lọc / phân trang có sẵn của sd-table). Rule 21 chặn lỗi mới cùng loại |
| 2026-10-15 | **Áp kit vào prototype cũ — còn khác kit 12/10 (bài so 193 trang)** | Không mất chữ do công cụ nữa. Còn khác, CÓ CHỦ Ý theo Core: cột `#` của sd-table · `helperText` → icon (i) · dòng phân trang / "Export" / "Thiết lập" · nút quay lại chỉ icon · `sd-section avatar` (báo `!`). Còn để nguyên (báo `!`, không chắc → không đổi): bảng JS đổ dòng (vẫn `<table>` — Rule 10 muốn `sd-table`), hộp thông báo JS ghi chữ / có id-nút bên trong / dựng bằng JS, markup trong chuỗi JS dùng làm nội dung `sd-code-editor`. Chưa có trang thật của Builder (Treasury, Danh sách bộ lệnh) để chạy bài so — hai lỗi Builder chụp được dựng lại trên trang mẫu `ai2` | Chờ Builder gửi thư mục prototype thật |
| 2026-10-15 | **Bí danh kit cũ còn giữ trong `sd-components.js`** | `sd-badge type="status"` · `<sd-scorecard>` (vẽ bằng bpm-*) · nhắc "trang kit cũ chưa nâng" | Rule 18 ngoại lệ 3; trang mới không dùng — gỡ khi không còn prototype cũ |
| 2026-10-14 | **`migrate-prototype.mjs` v4 — đổi component tự dựng** | Chưa tự đổi (chỉ báo `!`, cách sửa ở `ai-instructions/migrate-components.md`): bảng dựng bằng JS / JS đọc ghi bảng / dòng có onclick / rowspan; modal dựng bằng JS; nút có lớp CSS của trang (widget riêng — đúng Rule 0b); tab dựng bằng JS hoặc nội dung không liền sau thanh tab; phân trang, toast, menu thả xuống, avatar, chấm trạng thái, khối trống, thanh bước, `input type=file` tự dựng. `<select>` dựng bằng JS đổi LÚC CHẠY (select gốc ẩn làm nguồn) — markup nguồn vẫn là `<select data-legacy-upgrade>`. Các bảng tài liệu API trong `design-system/preview/**` cũng là `<table>` tĩnh (`--components --dry` liệt kê) — là trang tài liệu của kit, không phải prototype, để nguyên. Bản đóng băng `tra-cuu-cam-nang` không đổi | Mỗi chỗ cần hiểu JS của trang; tự đổi dễ làm hỏng hành vi mà không báo lỗi |
| 2026-10-14 | **`sd-modal` overlay z-index** | Kit đặt 1250 (CDK: 1000) để hộp mở từ khay drawer (1200) nằm trên khay; overlay dùng chung ở body 1300 | Kit để overlay trong host thay vì một container chung như CDK |
| 2026-10-14 | **Dải thông báo → `sd-inform`** | Thân `sd-inform` là chữ thuần như Core — các dải cũ có `<strong>` / `<br>` trong thân nay mất đậm / xuống dòng (`lich-su-sync`, `sua-position`, `tao-position`, `sua/tao-workitem`). Còn tự dựng có chủ ý: khối trống "Chưa cấu hình ApprovalTier" của `quan-ly-cam-nang` (căn giữa + nút — trạng thái trống, không phải dải báo); bản đóng băng `tra-cuu-cam-nang` không sửa | Core không nhận HTML trong thân; muốn nhấn mạnh thì tách tiêu đề (`title`) |
| 2026-10-14 | **Trang dựng bằng kit cũ** — sau `migrate-prototype.mjs` (v2) | Khoảng cách của thẻ do trang viết khớp bản cũ (đo computed style trên 96 trang + trang mẫu; chỗ còn lệch là của component theo Core: đệm trên ô có nhãn trong bộ lọc, `sd-table` lề 16px trong trang read cũ, khung `div.sd-form-field` viết tay). Chưa bắt được: lớp ghép trong chuỗi JS không gần chữ `class`/`cls`, JS đặt `el.style.X` lúc chạy lên phần tử mang tiện ích !important (trừ `d-flex` + display none), luật CSS trang có selector ghép đè tiện ích (chỉ báo `!`). Công cụ chỉ đổi cách viết, KHÔNG đổi component: phần còn lệch so với bản 2026-10-12 là kích thước theo Core (ô nhập + khoảng 20px dưới mỗi ô, textarea cao hơn, header có nút quay lại, mất `avatar` số thứ tự của sd-section, bảng không còn cột `#` tự đánh số, bộ lọc `filter-bar` không còn nút Tìm kiếm của kit cũ). Chưa tự sửa (chỉ báo `!`): sd-button-item / sd-scorecard (đã gỡ, phải dựng lại), `slot="footer"` (đổi sang `sdFooter` thì mất căn phải sẵn — phải thêm lớp), `color="black"`, thuộc tính đã gỡ của sd-input / sd-checkbox / sd-date…, lớp site-tab*. `legacy-reset.css` không có catalog tương ứng — lớp tương thích (Rule 18 ngoại lệ 3), chỉ trang đã nâng nạp | Mỗi chỗ cần người quyết cách thay; tự đổi thì sai hình hoặc mất chức năng |
| 2026-10-14 | **Đối chiếu tổng kit ↔ catalog** — `reviews/ds-mirror/DOI-CHIEU-TONG-2026-10-14.md` | Khớp hẳn: button, badge, avatar, radio, anchor, history, org-chart, preview-image, inform, tooltip, tab-group, kpi-card, filter-scorecard. **Lệch cấu trúc thật:** ~~`sd-checkbox` / `sd-switch`~~ (**ĐÃ SỬA 2026-10-14** — DOM Material, 13/13 + 13/13 khớp), ~~`sd-tree` (ô chọn / nút lệnh / spinner)~~ (**ĐÃ SỬA 2026-10-14**), ~~khối popup ẩn trong thẻ của select / autocomplete / date / date-range / datetime / chip-calendar~~ (**ĐÃ SỬA 2026-10-14** — ra overlay), ~~`sd-upload-file` thiếu `<preview>`~~ (**ĐÃ SỬA**), ~~`sd-chip` viewed~~ (ghép nhầm mẫu — trang preview thiếu mẫu "Đang nhập thêm", đã thêm), ~~`sd-query-builder`~~ (**ĐÃ SỬA** mũi tên select + mẫu menu "+" mở; dòng dưới ô là bản dựng giản lược của catalog — xem dòng `data-ff`). Lệch nhỏ: `sd-label` cao 22 thay 20px, dòng lỗi form-generic, lớp `<table>` của sd-table. Chưa so được: modal / drawer / confirm (overlay), stepper, splitter, chart, import-excel | **Đã sửa 4 nhóm 2026-10-14** (checkbox/switch · popup overlay · tree/upload/chip/qb · lệch nhỏ): khớp hẳn 146 → 232 / 360 mẫu ghép được. Phần còn lại đã phân loại ở mục "Cập nhật sau vòng sửa" cuối báo cáo |
| 2026-10-14 | **Popup nổi** (`sd-date` / `sd-date-range` / `sd-datetime` / `sd-chip-calendar` / `sd-autocomplete`, + `sd-select` khi đóng) — sau khi ra overlay | Thẻ host nay trùng catalog (chỉ có ô; `position` static). Còn khác: (1) ~~ruột lịch là bộ `.form-field-datepicker-*` tự dựng~~ **ĐÃ SỬA 2026-10-14** — nay `mat-datepicker-content > mat-calendar` (`table.mat-calendar-table`) / `sd-datetime-picker` / `mat-mdc-menu-panel` như catalog, so pane 4/4 mục trùng 100% số nút (185 · 185 · 212 · 186); (2) pane là `cdk-overlay-pane sd-float-pane sd-<tên>-pane` (catalog: `mat-datepicker-popup` / `mat-mdc-autocomplete-panel`…); (3) `sd-select` / `sd-autocomplete` còn lớp trạng thái `sd-open` trên host khi mở (catalog không có); (4) mẫu "đang mở" của trang preview nay nổi theo màn hình (trước nằm trong khung demo) | (1) xong. (2) pane nay mang lớp của catalog (`mat-datepicker-popup` · `sd-datetime-overlay-panel`) kèm lớp kit `sd-float-pane sd-<tên>-pane` (JS / CSS tìm theo); (3) còn — lớp trạng thái kit, không có hình |
| 2026-10-14 | **Lịch `mat-calendar`** (`sd-date` / `sd-date-range` / `sd-datetime` / `sd-chip-calendar`) — sau khi dựng lại | Còn khác catalog: (1) nút kỳ `[OCT 2026 ▾]` không mở bảng năm / tháng (catalog tĩnh cũng chỉ có `mat-month-view`); (2) nút huỷ của `sd-datetime` là "Bỏ qua" (catalog "Hủy" — Rule 16); (3) ô giờ của `sd-datetime` mở ra với giờ hiện tại (bản chụp catalog: `00`) — dữ liệu, không phải DOM; (4) không có ripple / focus-indicator động, không điều hướng bàn phím trong lưới ngày (Material có ← → ↑ ↓ / PageUp). `shell.js` (markup `.form-field-datepicker-wrapper` viết tay) và luật `.form-field-datepicker*` của `components.css` **giữ nguyên** — không phải `sd-*` | (1)(4) catalog không có căn cứ; (2) Rule 16; (3) không đổi |
| 2026-10-14 | **page-header: `data-cancel-label` · `data-primary-suffix-icon` + lưới an toàn cho header viết tay** | Hai thuộc tính của PATTERN kit (không phải `sd-*`) để trang tạo nhiều bước khỏi tự viết header; portal-template không có trang mẫu nhiều bước. Lưới CSS cho `.page-header` không có `.c-page-header` chỉ để đỡ trang sinh trước / AI viết sai — không phải cách được phép (Rule 10) | Builder báo header vỡ khi gen prototype (2026-10-14) |
| 2026-10-14 | **Badge trạng thái lifecycle = kiểu `icon` toàn kit** (Builder: *„đồng bộ lại dạng UI dạng icon“*, PD duyệt bảng tra) | Lệch CÓ CHỦ Ý so với hai nguồn mẫu: (1) **page-header** — portal-template vẽ `statusBadge(status, 'round')`, kit vẽ kiểu icon (Builder: *„Page-header: đổi theo“*); (2) **`useBadge` của bảng** — thư viện mặc định `badge.type ?? 'round'` và ví dụ `#c-table` của catalog là `round`; kit / prototype ghi rõ `type: 'icon'` (Angular phải ghi giống). Không đổi: cột `boolean` (thư viện cố định `round`), nhãn phân loại (nguồn, cấp, vai trò, có / không, số đếm) vẫn `round`, ví dụ `#c-table` trên trang preview giữ `round` như catalog. **Icon trong ô bảng luôn bộ đặc**: template ô của thư viện không truyền `fontSet` → kit bỏ `fontSet` ở cột `status` / `useBadge` cho giống (pending, access_time, task_alt… trong bảng ra bản đặc, ngoài bảng vẫn viền) | Quyết định Builder 2026-10-14. STATUS_MAP thêm `draft` · `upcoming` (info) · `expired` (secondary) · `unpublished` · `partial` — PD duyệt |
| 2026-10-14 | **Catalog tự dựng khung ô bằng JS ở `#c-form-generic` / `#c-query-builder` / `#c-form-builder`** (`mat-form-field[data-ff]`, `js/components/form-generic.js`) | Ở ba mục đó dòng dưới ô là `subscript-wrapper` RỖNG hoặc `mat-error.mat-mdc-form-field-bare-error`; ở mục của từng component (`#c-input`, `#c-select`…) là `hint-wrapper` / `error-wrapper` như Material thật. Bộ so tự động báo "lệch cấu trúc" ở ba mục kia | **Kit theo mục của component** (= Material thật) — KHÔNG sửa theo bản dựng giản lược. Đối chiếu ba mục kia bỏ qua phần dòng dưới ô |
| 2026-10-14 | `sd-select` — `div.mat-mdc-select-arrow` | Catalog có thẻ này (rỗng, ẩn bằng `sd-select .mat-mdc-select-arrow{display:none!important}`) ở 24 mẫu (#c-query-builder · #c-form-generic · #c-form-builder · #c-table), riêng mục #c-select bản chụp bỏ (7 mẫu) | **ĐÃ QUYẾT 2026-10-14** (Builder: *„Cần bạn quyết“*): vẽ thẻ **theo ngữ cảnh** như chính catalog — có khi `sd-select` nằm trong `sd-table` / `sd-query-builder` / `sd-form-render` / `sd-form-builder`, không có ở chỗ khác (mục #c-select). Cả hai phía khớp; thẻ vẫn ẩn nên không đổi hình |
| 2026-10-14 | Biểu tượng gợi ý của `sd-label` (`info_outline`) | Catalog không thống nhất: mục #c-label có lớp `mat-mdc-tooltip-trigger`, các mục #c-input / #c-upload-file / #c-editor không | Kit giữ lớp đó (directive `matTooltip` thật luôn gắn) |
| 2026-10-14 | ~~**`sd-table` — DOM bên trong chưa theo mat-table**~~ **ĐÃ SỬA 2026-10-14** (Builder: *„Cần bạn quyết -> tiếp tục làm cả 3 mục“*) | Dòng / ô nay là DOM mat-table của catalog (`mat-mdc-header-row` · `mat-mdc-header-cell … mat-column-<khoá> px-8 py-8` · `mat-mdc-table-sticky` + inline style dính · ô chọn `mat-checkbox` thuần · nút lệnh `mat-icon-button` · `desktop-cell.px-8` · `c-detail-row > mat-column-sdSubInformation` · `tfoot` · `mat-paginator`), CSS mirror `table.css`. Đối chiếu: dòng / ô / chân bảng trùng style 100% ở 3 mẫu. **Còn khác** (mục `sd-table` — sau khi dựng lại DOM mat-table, bên dưới) | — |
| 2026-10-14 | Lệch còn lại của báo cáo đối chiếu là **của trang preview, không phải component** | `sd-label` cao 22 (ô lưới của trang kéo giãn; component không có CSS) · `sd-inline-text` `flex` (ô flex của trang) và mẫu "đang focus" của catalog kit chưa có · độ cao thân `sd-tab-group` (nội dung demo) · bề ngang ô 316 vs 280 (khung demo) · trạng thái "đang focus" (`c-focused` / `mat-focused`) của vài mẫu input / input-number / datetime / date-range · lớp demo `ui-demo__row`, `uf-i-*` của catalog | Không sửa component. Muốn bộ so ra 0 lệch thì dựng lại mẫu preview theo đúng khung `.stage` của catalog |
| 2026-10-14 | Lớp móc kit giữ lại dù catalog không có | `sd-section > .c-section-wrap` (prototype `tao-workitem` / `sua-workitem` tìm theo nó) · `sd-quick-action{display:contents}` · `aria-label` trên nút icon (Rule 9) · `data-path` / `data-logic` của `sd-query-builder`, `data-qb-*` của `sd-query-bar` (JS của component tìm theo) | Ngoại lệ có lý do (Rule 18) |
| 2026-10-14 | `sd-tab-group` — sau khi đổi sang DOM Material | Còn khác catalog: (1) thẻ `<sd-tab>` vẫn nằm trong `.mat-mdc-tab-body-content` (display: contents) — HTML không có ng-template, JS trang tìm / gỡ `sd-tab`; (2) thân tab chưa chọn ẩn hẳn nội dung (Angular lazy — thân rỗng; bản chụp tĩnh của catalog có nội dung nhưng `visibility:hidden`); (3) không có ripple / hiệu ứng trượt gạch chân; (4) kit thêm viền `:focus-visible` (Rule 9). Catalog vẽ `pills` / `segmented` vẫn có lớp `mat-mdc-tab-group-stretch-tabs` dù mẫu khai `[stretchTabs]="false"` — kit theo mã thư viện (`[mat-stretch-tabs]="stretchTabs()"` → false thì gỡ lớp); hình không đổi vì theme ép `flex-grow:0` | (1)(2) bắt buộc để JS các trang chạy; (3) catalog tĩnh cũng không có |
| 2026-10-14 | ~~`page-header` — tab trang~~ **ĐÃ SỬA 2026-10-14** (nay `sd-tab-group`, cầu tương thích `phBindPageTabs` giữ lớp móc `.tab`) | ~~`data-page-tabs` vẫn là `.page-tab-zone .tabs button.tab` của kit, không phải `sd-tab-group` như portal (chỉ dời xuống dưới khung header) | Bản đóng băng `tra-cuu-cam-nang.html` (không được sửa), `tra-cuu-cam-nang-v2.html` và ~45 trang preview gắn JS thẳng vào DOM này — đổi sang `sd-tab-group` là phải viết lại JS các trang đó~~ |
| 2026-10-14 | ~~`page-header` — `data-site-tabs`~~ **ĐÃ GỠ 2026-10-14** (Builder: *„không hiện trong kit và các prototype“*) | Tab kiểu trình duyệt — Core / portal-template không có. Chỉ trang demo `preview/patterns/page-header.html` dùng | — |
| 2026-10-14 | ~~Nền trang~~ **ĐÃ SỬA 2026-10-14** (Builder: *„đổi theo core“*) | `.main-area` nay `#f9f9f9` như `sd-page`. Body vẫn `--surface-page` #EBECED nhưng bị `.main-area` che hết | — |
| 2026-10-14 | `page-header` — biến thể "Tác vụ có gom nhóm" của portal | Gom ≥ 2 tác vụ phụ vào nút ⋮ cần `sd-button-item` — chỉ có ở 22.3.1, 19.0.10 và catalog không có | Ngoại lệ phiên bản phải hỏi Builder. Rule 14 (tối đa 3 nút chữ) vẫn do người dựng trang tự giữ |
| 2026-10-14 | `page-header` — khác portal nhỏ | (1) Mã bản ghi là `span` đứng CẠNH tiêu đề (portal để trong cùng thẻ tiêu đề) — `sua-cam-nang.html` gán `textContent` cho `.page-title`, để chung thì mất mã. (2) Mô tả dùng `text-secondary` của sd-core = `--sd-secondary` (#212121, gần đen) đúng template `sd-page` 19.0.10 — **Builder nên xem lại**: trước là 12px xám, nay 14px gần đen. (3) Phần thân `.c-page-wrapper > .c-page-content` của `sd-page` không dựng — kit vẫn dùng `.content-zone` (nền `#f9f9f9` của sd-page đã đặt lên `.main-area`) | (1)(3) để không vỡ JS / bố cục các trang; (2) là đúng Core theo yêu cầu |
| 2026-10-08 | ~~`sd-table` — paginator~~ **ĐÃ SỬA 2026-10-14** (nay `mat-form-field` + `mat-select`, panel ở overlay — xem CHANGELOG) | ~~Ô chọn số dòng/trang là `<select>` thuần, Core dùng paginator có panel riêng. Sửa ở cấp DS là mọi bảng hết lệch cùng lúc~~ | Còn khác: panel dùng `mat-option` mặc định Material (48px / 16px) vì catalog không chụp paginator đang mở; viền `:focus-visible` là kit thêm (Rule 9) |
| 2026-10-08 | ~~`prototypes/**`~~ **ĐÃ SỬA 2026-10-14** (đợt HTML-CLEANUP) | ~~Còn khoảng 60 `<select>` thuần chưa đổi sang `sd-select`~~ — nay chỉ còn trong chú thích / chuỗi tài liệu | — |
| 2026-09 | `filter-bar` | Không tự nối vào `sd-table`, phải viết tay JS ở từng trang | Có chủ ý cho tới khi chốt API |
| 2026-09 | ~~Pagination~~ **ĐÃ SỬA 2026-10-14** (TABLE-PAGINATION) | ~~Còn là trang trí, chưa phân trang thật~~ | — |
| 2026-10-10 | Token màu | **[2026-10-14: đã thêm `--sd-{primary…error}-contrast: #ffffff` vào `:root` vì stepper 22.3.1 đọc chúng — giá trị = theme mặc định của thư viện; vấn đề tương phản của `warning` vẫn còn]** Thiếu bộ `--sd-*-contrast` (màu chữ hợp lệ trên nền từng màu). Hệ quả thấy được: chip `warning` của `sd-stepper` dùng chữ trắng trên nền vàng ≈ **2.4:1**, dưới ngưỡng WCAG AA 4.5:1 | Chạm vào bảng token gốc, ảnh hưởng mọi component dùng màu — cần một đợt riêng và phải đối chiếu lại giá trị thật của theme `portal-fins` |
| 2026-10-11 | Catalog | **12 mục catalog kit chưa dựng** — nhóm A (dựng được đầy đủ) đã đóng hết; còn B/C/D. Dòng cũ ghi "25 mục" là của lượt trước, giữ nguyên phần diễn giải bên dưới để hiểu lịch sử: **25 mục catalog kit chưa dựng** (2026-10-11 đã dựng **7**: `sd-label`, `sd-view`, `sd-inline-text`, `sd-autocomplete`, `sd-date-range`, `sd-tree`, `sd-quick-action` — **hết nhóm "đáng làm trước cho back-office"**). Trước đó là **32 mục** (rà soát lại cả 63 mục: kit dựng 27, thêm 4 mục catalog xếp là directive/service mà kit có tương đương). Nhóm đáng làm trước đã xong hết; 25 mục còn lại là soạn thảo/chart/dựng form động/hạ tầng | Là việc dựng mới, không phải vá lệch — chờ Builder xếp thứ tự ưu tiên. Danh sách đầy đủ theo nhóm ở `reviews/ds-mirror/CORE-CATALOG-GAP.md` (mục cập nhật 2026-10-11) |

## Dọn HTML thuần 2026-10-14 — năng lực DS còn thiếu (Worker báo, Orchestrator xác minh)

Builder: *„Ok làm đầy đủ đi“* (chuyển `<button>/<select>/<table>` sang sd-*). Các chỗ prototype phải GIỮ hoặc chịu lệch vì DS thiếu:

| Thiếu | Hệ quả ở prototype | Gợi ý |
|---|---|---|
| ~~Phân trang `sd-table` chỉ hiển thị tĩnh~~ **ĐÃ SỬA 2026-10-14** (Builder: *„Sửa đi“*) | Nay cắt dòng thật (client) / gọi `items` với `page` thật (server). Còn tĩnh khi `total` khai lớn hơn số dòng có sẵn (tổng giả) và ở bảng cây | Bảng cây chưa phân trang theo root — `sd-data.md` mục tree còn ghi "tính trên root rows" là mô tả hướng dẫn, chưa có trong code |
| ~~`option.items` dạng MẢNG không được đọc~~ **ĐÃ SỬA 2026-10-14** | Đọc như attribute `data` (attribute vẫn thắng) | — |
| Ô lọc cột chỉ chọn MỘT giá trị | Lọc nhiều lựa chọn cũ (trang trí) thành chọn một | Catalog không ghi chọn nhiều — giữ |
| Cột `link` một `href` chung | Link riêng từng dòng phải dùng cột `raw` | — |
| Không có `rowClass` | Mất nền vàng dòng Manual, mờ dòng ngừng áp dụng | — |
| Ô `raw` nhiều dòng không có đệm dọc | Chữ chạm đường kẻ (Builder 2026-10-14 chọn giữ như catalog) | — |
| `sd-tab` không có thuộc tính ẩn | Trang gỡ hẳn `sd-tab` khi cần ẩn tab | — |
| `sd-tree` không có badge / đếm trên node, không kéo-thả | 3 cây tự vẽ giữ HTML thuần | — |
| `sd-select` không có `optgroup` | Mất tiêu đề nhóm "Giá trị tài chính" | — |
| `sd-switch` không chuyển `aria-label` xuống `role=switch`; nhãn `sd-checkbox` `max-content` không xuống dòng | a11y / bố cục | Lỗi nhỏ của component |
| Chưa có danh sách chọn nhiều / chip lọc bấm được | Dòng chọn người, chip cẩm nang (v2) giữ HTML | — |
| Tiêu đề cột `sd-table` chỉ nhận chữ (không `*` đỏ) | `*` thành đen | — |

**Giữ HTML thuần có chủ đích** (comment `Giữ HTML thuần (2026-10-14)` tại chỗ): mục menu `.sd-dropdown-item` (lớp DS),
`<input type=file>` ẩn do `sd-button` mở, 2 bảng kết quả tra cứu v2, 8 bảng tài liệu `CHANGELOG.html`, 3 hộp thoại overlay
(chưa là `sd-modal`), thẻ `<table>` nội dung mẫu của `[sdScroll]` (`directives.html`) và nội dung CKEditor (`document-builder.html`).
CSS cũ `.form-field-otp*` / `.form-field-unit*` / `.inline-table*` / `.form-check*` còn trong `components.css` + `shell.js` cho
trang cũ; trang mới không dùng.

## Ô nhập — `size` chỉ `sm` / `md` (2026-10-14)

Thư viện: kiểu `Size = 'sm' | 'md' | 'lg'` nhưng template mọi ô nhập (`input`, `select`, `textarea`, `date`, `datetime`,
`date-range`, `input-number`, `autocomplete`, `chip`, `chip-calendar`) chỉ gắn `[class.sd-md]` / `[class.sd-sm]`, và
`form.scss` chỉ có `.sd-md` / `.sd-sm` → `lg` là cỡ không ai thiết kế. Kit: `lg` / `xs` = bí danh của `md` (Rule 18-3),
preview + docs chỉ giới thiệu `sm` / `md`. Token `--sd-input-height-lg/-xs` và `.sd-form-field.sd-lg/.sd-xs` là phần cũ
của kit: không `sd-*` nào sinh ra nữa, chỉ còn markup `.sd-form-field` viết tay trong vài trang prototype cũ — giữ nguyên. (`sd-switch` và `sd-button` thì CÓ cỡ `lg` thật — không thuộc mục này.)

## `filter-bar` — icon header màu nhạt (2026-10-14, QUYẾT ĐỊNH CỦA BUILDER)

Builder: *„Trừ fields thì các icon trong external filter (icon filter, icon reset filter, icon setting, icon arrow
up/down) để màu nhẹ hơn“*.

| Chỗ | Catalog `external-filter` | Kit |
|---|---|---|
| `filter_alt` | `text-secondary` #212121 | `text-black400` #757575 |
| Nút đặt lại / thiết lập (`sd-button link secondary`) | #000 | #757575 — đè màu trong `.filter-bar-actions` (components.css), nút vẫn là `sd-button` |
| Mũi tên thu / mở | `--sd-secondary` #212121 | `--sd-black400` #757575 |
| Chữ "Bộ lọc", ô lọc | — | giữ nguyên |

## `sd-table` — theo @sdcorejs/angular 22.2.14 (2026-10-30, QUYẾT ĐỊNH CỦA BUILDER)

Builder: *„Cập nhật các table trong Kit theo Core UI này: https://sdcorejs.github.io/sdcorejs-angular/2.14/v/22.2.14/components/table/examples“*;
hỏi lại phạm vi → **„Chỉ sd-table“** (sd-table + phần của nó: tiêu đề / ô lọc / chân bảng / thanh chọn dòng / trạng thái rỗng),
thêm **„Tìm nhanh (quick search), Dòng tổng (aggregate)“**; không làm data-state, mobile. Trang tài liệu là SPA (tải về chỉ có
`<head>`) và repo không mở được → đối chiếu bằng mã gói npm `@sdcorejs/angular@22.2.14` (`npm pack`; template + CSS của
`sdcorejs-angular-components-table.mjs`, chữ vi của `sdcorejs-angular-i18n.mjs`). Chưa dựng lại trang demo trong app Angular 22
như đợt stepper — chỗ nào chỉ đọc mã mà chưa so DOM chạy thật thì ghi "đọc mã".

| Chỗ | Thư viện 22.2.14 | Kit | Vì sao |
|---|---|---|---|
| Ô lọc / nút / dropdown trong bảng | `sd-input` / `sd-select` / `sd-button` 22.2.14 | component của kit (catalog 19.0.10) | Phạm vi chỉ sd-table — component con giữ mốc chung |
| ~~Nút "Export"~~ **ĐÃ LÀM 2026-10-30** | menu `sd-button-item` Excel / CSV | nút `sd-button` của kit + menu overlay của bảng (`.sd-table-pane .c-table-menu-item`) "Export Excel" · "Export CSV"; xuất thật file | `sd-button-item` không có ở 19.0.10 — dựng menu trong sd-table |
| Export — tên file Excel | không khai `fileName` → `file_xxxx` **không đuôi** (`BrowserUtilities.downloadBlob`) | thêm `.xlsx` khi tên chưa có đuôi (mặc định "Export.xlsx") | Lệch có chủ ý: tệp mở được ngay khi demo |
| Export — chữ trên nút / menu | vi: "Xuất dữ liệu" · "Xuất excel" · "Xuất CSV" | "Export" (giữ như catalog 19.0.10) · "Export Excel" · "Export CSV" (bản en) | Không đổi nhãn nút đang có; menu cùng ngôn ngữ với nút |
| Export — Excel ghi bằng | `SdExcelService` 22.2.14 (số nguyên `numFmt '0'`) | `sdExcel.export` của kit (bản 19.0.10, `numFmt '#'` — ô 0 hiện trống trong Excel) | Service dùng chung với sd-import-excel, ngoài phạm vi bảng |
| Export — sheet phụ, % tiến độ, `batch` | `export.sheets`, nút "Đang xuất…%", gửi song song | chưa mirror (nút quay `loading`) | Prototype |
| Kiểu cột riêng của kit khi Export | — | `action` / `menu` / `raw` bị bỏ; `status` / `link` → chữ hiển thị | Kiểu cột không có trong thư viện |
| Chữ nút chân bảng, "Tải lại" khoá khi rỗng | `type="text"`, không khoá | giữ như kit (link secondary sm, khoá khi rỗng) | Nút thuộc sd-button; trạng thái khoá giữ theo catalog |
| Tóm tắt "Đang hiển thị: 1-N/N" | hiện cả khi không cấu hình `paginate` (chỉ ẩn khi `paginate.hidden`) | chỉ bảng có phân trang (`paginated` / `option.paginate`) | Bảng kit không khai phân trang ≙ `paginate.hidden` — tránh thêm chân bảng vào mọi bảng chi tiết của trang cũ |
| **Thanh chọn dòng — vị trí + hình** (QUYẾT ĐỊNH CỦA BUILDER 2026-10-30: *„Phần tick checkbox thì hiện snackbar như cũ chứ không hiện dòng ở dưới table“* → *„Trả lại hẳn bản cũ“*) | `selector-action` TRONG bảng (giữa dòng và chân bảng), `sd-quick-action contained`, ✓ "Đã chọn N", nút ✕ "Xóa lựa chọn"; chỉ hiện khi có `actions` | snackbar NỔI giữa đáy màn hình kiểu catalog 19.0.10: ô số `.c-bg-length` + " dữ liệu được chọn ", nút light sm (mặc định primary), ❌ outline secondary; hiện cả khi không có `actions`. Giữ trong khung cũ: `selector.message` (thay chữ " dữ liệu được chọn "), "Thêm" từ hành động thứ 3, hành động nhóm | Builder chọn — đừng đổi lại theo 22.2.14 |
| ~~Thanh chọn dòng — hành động nhóm~~ **ĐÃ LÀM 2026-10-30** | `variant: 'group'` + `children` (menu con, `sd-button-item-divider`) | nút mở menu overlay của bảng; trong "Thêm": `.sd-action-divider` + `.sd-action-heading` + hành động con | Không có `sd-button-item` ở 19.0.10 — dựng menu trong sd-table |
| Thanh chọn dòng — lọc hành động theo dòng | chỉ hiện hành động mà MỌI dòng đã chọn cho phép (`meta.selector.actions`) | hiện mọi hành động | Chưa mirror |
| Thanh chọn dòng — "Thêm" | `sd-button` + `sd-button-item` | `sd-button` + bảng chọn overlay của menu dòng (`.sd-table-pane .c-table-menu-item`) | Không có `sd-button-item` ở 19.0.10 |
| Tìm nhanh | `hidden` / `disabled` / `default` nhận signal, dropdown `items` dạng hàm / Observable, slot `sdQuickSearchRight`, cache, mobile | chỉ giá trị tĩnh, `items` mảng; không slot phải | Prototype tĩnh |
| ~~Tìm nhanh — bảng cây~~ **ĐÃ LÀM 2026-10-30** | lọc nhánh theo `treeSearchPredicate` (`subtreeMatches`), node có con khớp tự mở | y vậy; tự mở một lần mỗi khi giá trị tìm đổi; chân bảng đếm node gốc còn lại | Bảng cây của kit (attribute `tree`) khác DOM cây 22.2.14 (cột mở / đóng riêng, không có cột STT phân cấp) — giữ như cũ |
| Tooltip "↵" | `matTooltip` | `title` | Kit không dựng matTooltip cho phần tử trần |
| Dòng tổng — ô không tính được | `--` (`EMPTY_STR` của `@sdcorejs/utils`) | `---` | Quy ước ô trống của Builder 2026-10-30 |
| ~~Dòng tổng — nhóm / cây~~ **ĐÃ LÀM 2026-10-30** | `aggregate.group`, `aggregate.tree { items, subtotal }` (SdAggregateRowsPipe) | y vậy: `tr.sd-aggregate-row` sau mỗi nhóm / nhánh đang mở | — |
| Dòng tổng — template / mobile / cây lười | `templateRef`, `sd-mobile-aggregate`, lazy tree (`isComplete`) | chưa mirror | Phạm vi Builder chốt |
| Nhóm dòng — nhãn | `<ng-template sdGroupDef>`; mặc định JSON giá trị | mặc định JSON như thư viện; kit nhận hàm `group.template(ctx) → HTML` | Rule 18 ngoại lệ 2 — template không truyền được qua HTML |
| Nhóm dòng — nút thu / mở | `sd-button type="text" width="32px"` | `sd-button type="text"` của kit, không có `width` (19.0.10 không có input này) | Rule 18 |
| Nhóm dòng — mobile, `selector.single`, kéo thả dòng | có | chưa mirror | Ngoài phạm vi |
| Bảng rỗng có dòng tổng | dòng tổng vẫn vẽ (giá trị rỗng) | y vậy | Hành vi thật (đọc mã) |
| Token `--sd-border` / `--sd-surface-muted` / `--sd-text-secondary` | theme mặc định 22.2.14 | biến cục bộ `--sd-table-*` trên `sd-table` (#c4c6d0 / #e7e8ed / #44474f) | Theme portal-fins của kit không có các token này — không đụng token chung |
| ~~`contained` của `sd-quick-action`~~ **ĐÃ GỠ 2026-10-30** | input 22.2.14 | gỡ cùng lúc trả thanh chọn dòng về snackbar — `sd-quick-action` lại đúng bản 19.0.10 | Rule 18: không còn chỗ nào dùng |
| Mũi tên ‹ › phân trang | svg `.mat-mdc-paginator-icon` 20px | glyph `mat-icon` 20px | Rule 4 (đã ghi từ 19.0.10) |

## `sd-stepper` — theo @sdcorejs/angular 22.3.1 (2026-10-14, QUYẾT ĐỊNH CỦA BUILDER)

Builder: *„Cập nhật phần Stepper theo Core UI này https://sdcorejs.github.io/sdcorejs-angular/3.1/v/22.3.1/components/stepper/examples“*
→ mốc chuẩn của **riêng** stepper đổi từ catalog `@sd-angular/core` 19.0.10 sang gói npm `@sdcorejs/angular` 22.3.1 +
`@angular/material` 22.1.5. Trang tài liệu là SPA nên đối chiếu bằng cách dựng lại thật trang demo
(`showcase/…/stepper-demo.component.*`, nhánh `release/angular-3.1`) trong một app Angular 22 rồi so từng node với
kit qua 8 kịch bản thao tác — **0 khác biệt** ngoài các dòng dưới. Mọi dòng stepper cũ (catalog 19.0.10) trong file này
đã đánh dấu `[ĐÃ THAY THẾ 2026-10-14]`.

| Chỗ | Thư viện 22.3.1 | Kit | Vì sao |
|---|---|---|---|
| `stepControl` | Input nhận `FormGroup`; completed = đã ghé && `valid` | boolean `invalid` trên `sd-step` (≙ `stepControl.invalid`) | Rule 18-2: object không truyền được qua HTML |
| `completed` / `state="completed"` | không có | ép bước "đã xong" | Rule 18-3: bí danh cũ, trang đã tạo đang dùng |
| Nội dung bước | dựng lần đầu khi bước được chọn (lazy `matStepContent`) | dựng sẵn, khung chưa chọn vẫn ẩn → `.mat-vertical-content` của bước dọc chưa ghé cao bằng nội dung (thư viện: rỗng 24px) | Nội dung là HTML trang viết sẵn; chuyển node để giữ listener |
| Thẻ `<sd-step>` | không còn trong DOM (chỉ là template) | nằm lại trong host, `display:none` | Trang còn đọc/ghi attribute |
| Ripple header | `MatRipple` chạy hiệu ứng | khối `.mat-step-header-ripple` có, không chạy hiệu ứng | Không mirror MatRipple |
| Token `--mat-sys-*` | biến của `mat.theme` (azure) trên `html` | thay bằng giá trị thật ngay trong rule | Không để biến hệ thống Material tràn vào nội dung khác của kit |
| `--sd-border` / `--sd-disabled-*` | theme mặc định 22.3.1 (`#c4c6d0`…) | dùng làm fallback (theme portal-fins của kit chưa có) | Thiếu token |
| Bảng màu | theme mặc định 22.3.1 (`#005cbb`…) | bảng `--sd-*` của kit (portal-fins) | Màu thương hiệu là của kit; harness so sánh tiêm bảng kit vào trang thật |
| `state="error"` / `errorMessage` | nhận nhưng không vẽ gì (không bật `showError`) | y vậy | Hành vi thật — trang tài liệu ghi "hiện X đỏ" nhưng chính nó cũng không hiện |
| Nút trong ví dụ | sd-button 22.3.1 (dạng pill) | `sd-button` của kit | Nút là nội dung trang, không thuộc stepper |

## `sd-table` trong `sd-section` — khung riêng (2026-10-14, QUYẾT ĐỊNH CỦA BUILDER)

Builder: *„table khi đặt ở ngoài (như trang danh sách) thì bình thường, còn nếu table đặt trong section thì để padding
với table giống ảnh“* (ảnh = `.inline-table-wrapper` của add-page). `sd-section .c-section-body sd-table`: viền 1px
`--sd-black200`, bo 8px (host đã `overflow:auto` nên bo cắt luôn nền hàng tiêu đề), `.c-paginator` kẻ trên 1px; thân
`noPaddingBody` thì bảng `margin:16px`. Thân đó `display:flow-root` (không thì lề dưới gộp lọt ra ngoài thẻ — bảng dính đáy). Dòng có
ô nhập: `td` căn đầu để nút × thẳng hàng khung ô, ~~đệm trên 8px + vạch lỗi 20px dưới~~ **[ĐÃ THAY THẾ 2026-10-14 lượt 2]**
đệm **trên = dưới = 8px** và vạch lỗi trong ô bảng theo kiểu `subscriptSizing="dynamic"` của Material (không chừa chỗ khi
không lỗi; có lỗi thì dòng cao thêm) — Builder: *„padding top và bottom của row đang khác nhau → đồng bộ lại 1 số đo“*.
Catalog (luôn chừa 20px) chỉ có bảng chữ, nên đây vẫn là quyết định riêng của Builder. **Lệch catalog có chủ ý** — catalog không có ví dụ bảng trong section, và
2026-10-12 Builder đã gỡ khung thẻ của `.c-container` cho bảng đứng riêng (vẫn giữ nguyên như thế ngoài section).

## `sd-select` — panel nổi trong overlay ở `<body>` (2026-10-13, Builder: *„dropdown của các ô select … bị che, khắc phục lại“*)

- Trước: panel `.sd-dropdown-menu` là con `position:absolute` của host → trong ô lọc hàng tiêu đề `sd-table`
  (`th` sticky `overflow:hidden` + khung `.c-table` cuộn) panel bị CẮT, các dòng bảng đè lên; mở ở sát đáy màn
  hình thì rơi khỏi khung nhìn.
- Nay như `mat-select`: `body > .cdk-overlay-container > .cdk-overlay-pane.sd-select-pane > .mat-mdc-select-panel`.
  Panel vẫn vẽ trong host rồi `_syncOverlay()` chuyển ra pane (morph giữ node → không mất focus ô tìm, không nhảy vị trí
  cuộn); toạ độ neo vào `.mat-mdc-text-field-wrapper` (khe 4px), đặt lại khi cuộn / đổi cỡ; dưới thiếu chỗ thì lật lên
  (`.mat-mdc-select-panel-above`, bo 4px trên). Sự kiện trong pane chuyển về handler của host. Ô bị khung cuộn chứa nó
  che hẳn thì pane `visibility:hidden` (như CDK `isOriginClipped`).
- `body > .cdk-overlay-container` nâng `z-index` 100 → 1300 (trên khay `sd-side-drawer` 1200) — trước đó menu
  query-bar / table / select mở trong khay đều bị khay che.
- `minWidthPanel` theo `updatePanelWidth()` thư viện: `viewed="inline"` mặc định 200px; ô lọc `sd-table` luôn
  `minWidthPanel="200px"` (đúng template `sd-angular-core-components-table.mjs`).
- CSS panel viết `:is(sd-select, :where(.sd-select-pane)) …` — độ ưu tiên giữ nguyên như cũ.
- Kiểm: hành vi chọn đơn / đa / bỏ chọn / đổi ô / bấm ngoài / × / phím / Esc / ô tìm (focus + lọc) trùng 100% bản cũ;
  76 ô select trên 96 trang mở ra đều thấy trọn panel; query-bar trùng bản cũ; trong khay chọn được, khay không đóng.

## Style chung — THEO CORE UI 2026-10-13 (Builder: spacing *„Theo Core UI, giữ hình“* · shell *„Theo Core UI hết“*)

Báo cáo + bảng kết quả: `reviews/ds-mirror/GLOBAL-STYLES-AUDIT-2026-10-13.md` (mục ĐÃ XỬ LÝ). Còn lại, đều CÓ CHỦ Ý:

| Chỗ | Khác sd-core / catalog thế nào | Vì sao giữ |
|---|---|---|
| Bí danh `flex` · `inline-flex` · `flex-col` · `hidden` | Không `!important` (sd-core `d-flex`/`d-none` có) | Prototype bật/tắt bằng `classList.toggle('hidden')` / `style.display`; `d-none` đứng TRƯỚC `d-flex` trong sd-core nên `d-flex d-none` vẫn hiện. Rule 18-3 |
| Bí danh `text-sm/xs` · `font-medium` · `items-center` · `rounded-lg` · `text-muted` · `relative` · `border-b` · `truncate` · `text-mono` · `text-tabular` | Không có trong sd-core | Markup cũ. Tám bí danh có bản sd-core tương đương đã đổi hết trong kit (698 chỗ); `truncate` / `text-mono` / `text-tabular` không có bản tương đương nên vẫn dùng. Rule 18-3 |
| `.grid` + `.grid-cols-N` / `.col-span-N` (class đơn) | sd-core chỉ có bản ghép `.grid-container.grid-cols-N`, `.grid-container .col-span-N` | Gỡ là vỡ lưới form (đã thử: 3 cột → 1 cột). Trang mới dùng `grid-container` |
| Bên trong component: `<button>`/`<input>` kế thừa Roboto 14px/1.5 | Catalog không nạp đủ reboot (chỉ `.sd-scope button{font-family:inherit}`) → nút 13.33px/normal | Portal thật nạp reboot; toạ độ không đổi trừ ô tìm `sd-query-bar` 224 → 220px, nút copy `sd-code-editor` +3.5px |
| Nhãn checkbox / radio / form-field / `.form-check` | reboot cho `label` lề dưới 8px | Đặt `margin-bottom:0` ngay tại rule component để giữ đúng số đo catalog (host checkbox 28px) |
| Bù trừ cũ cho reset `*{padding:0}` trong `sd-tokens.css` (≈ dòng 5471, 5535, 6154, 6276, 7925, 7976, 8467) | Nay trùng giá trị UA / reboot | Vô hại; ghi chú trong đó là lịch sử |
| `--color-*` bậc trung gian (100–400, 800, 900; neutral 50/100/200/500/600/700/850), `--chart-*` | sd-core không có | Thư viện không có bậc tương ứng — giữ giá trị Figma OMEU |
| `--text-primary` #212121 · nền khung `--surface-page` #EBECED | body sd-core `#212529` trên `#fff` | Token của khung portal / Figma; body đã theo sd-core |
| `--shadow-inner` / `--shadow-focus*` | sd-core không có | Vòng focus của kit (Rule 9) |
| 26 lớp no-op đã gỡ trong prototype (`p-3 rounded-8` hộp thông báo, `w-8 h-8 rounded-full` số tầng) | Hộp vẫn sát chữ như trước | "Giữ hình". **Builder nên xem:** muốn hộp có đệm thì thêm `p-12` |
| 415 phần tử trang có thêm `mb-0` / `pl-0` / `p-0` | reboot sẽ cho `p` 16px, `ul` thụt 40px, `button` đệm UA | "Giữ hình" — trang mới cứ để reboot, cần sát thì khai |
| `filter-bar` dựng lưới bằng CSS grid | Catalog dùng `.row` / `.col-lg-3…` — nay sd-core có sẵn trong kit | Chưa đổi (đợt riêng cho pattern) |

## Icon trong component — ĐÃ ĐỔI THEO CATALOG 2026-10-13 (cả kit)

Mọi dòng "Rule 4 — kit dùng `material-icons-outlined`, catalog `mat-icon.material-icons`" ghi ở các mục
component bên dưới (trước 2026-10-13) **đã xử lý**: icon trong component nay là `<mat-icon>` đặc/viền
đúng catalog (CHANGELOG "Icon trong mọi component"). Chỉ còn:

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Icon nằm trong nút~~ **ĐÃ ĐỔI 2026-10-13** | `mat-icon.c-zoom` / `mat-icon.c-close` của upload tự bấm được | như catalog: `mat-icon` mang lớp, không bọc nút; thêm `role="button"` `tabindex="0"` `aria-label` (Rule 9, không đổi hình) | Builder: *"những phần icon theo Catalog luôn nhé"*. Các nút × của ô nhập vẫn là `button.sd-clear-btn` — đúng catalog |
| ~~`sd-button` trong mục khác~~ **ĐÃ ĐỔI 2026-10-13** | `#c-button` / `#c-tree` / `#c-import-excel` / `#c-upload-file` / `#c-section`: viền; `#c-table` / `#c-modal` / `#c-side-drawer` / `#c-quick-action` / `#c-form-generic`: ĐẶC với cùng markup | **theo vật chứa, y như catalog** — bộ quan sát `sdIconContextFix()` đổi font khi nút không khai `fontSet` | Builder: *"icon theo Catalog luôn"*. Hệ quả: nút có icon trong bảng / modal / drawer / thanh thao tác của prototype nay icon đặc |
| ~~Biến thể lớp của cùng một icon giữa các mục~~ **ĐÃ ĐỔI 2026-10-13** | trong `#c-table`: `mat-icon … mat-ligature-font`; trong `#c-form-generic`: rút gọn `mat-icon …` | theo vật chứa (cùng bộ quan sát) | Như trên |
| Icon chỉ kit có | lịch (‹ ›), cuộn tab, phân trang bảng: catalog vẽ bằng SVG | glyph font | Rule 4 (không inline SVG) — đã ghi từ trước. (Mũi tên **sắp xếp** bảng nay theo catalog — `background-image` CSS, 2026-10-14) |
| Không có mẫu catalog | toast, hover-copy, toolbar editor (SVG của CKEditor), data-state | giữ như cũ | Catalog không dựng icon ở các mục này. (`.msi` của form-builder: 2026-10-13 theo catalog — font Material Symbols, xem mục `sd-form-builder`) |
| `fit_screen` | font đặc của catalog thiếu glyph — demo cũng vỡ | cùng font, cùng vỡ khi offline | Font Google trực tuyến có glyph này |

## `sd-table` — 5 chỗ CHỜ BUILDER QUYẾT, chốt từ đợt rà soát 2026-10-12

Đo trực tiếp bằng trình duyệt, kit đặt song song catalog. Năm chỗ dưới đây **cố ý
chưa sửa** vì mỗi chỗ đều đổi hình thức nhìn thấy được của mọi trang Browse, hoặc
đổi cấu trúc DOM — không thuộc loại "sửa một giá trị".

| # | Chỗ | Catalog `#c-table` | Kit đang làm | Hệ quả nếu đổi theo catalog |
|---|---|---|---|---|
| ~~1~~ | ~~**Cỡ ô lọc trong header**~~ **ĐÃ XỬ LÝ 2026-10-12** | `sd-sm`, khung **36px** | Trước: `xs` 24px → nay `sm` + luật riêng `sd-table .c-th-filter .sd-form-field { min-height: 36px }` | Builder yêu cầu "update Kit cho sát với Core UI" nên đã mirror. Header bảng nay **92px, khớp hệt catalog**. Lưu ý: **không** đẩy 36px lên token `--sd-input-height-sm` dùng chung — cỡ `sd-sm` ở `#c-query-bar` và `#c-date` của catalog đo ra đúng **32px**, 36px là luật riêng của `#c-table` |
| ~~2~~ | ~~**Khung thẻ của `.c-container`**~~ **ĐÃ XỬ LÝ 2026-10-12** | Rule catalog chỉ có 5 khai báo: `position` · `min-height` · `display` · `flex-direction` · `flex` | Đã gỡ `background` / `border-radius` / `box-shadow` / `overflow:hidden`; gỡ luôn `overflow-x` của `.c-table`; bù lại `.mat-mdc-table { background-color: #fff }` đúng `--mat-table-background-color` của catalog | Builder chốt: *"Làm đúng theo Core UI"*. **Hệ quả cần biết:** trên trang mà `sd-table` giãn cao hơn nội dung (các trang Browse), khoảng trống giữa dòng cuối và thanh phân trang nay là **nền trang**, không còn trắng — vì catalog giao việc tô nền cho trang chứ không cho component (trang catalog dùng khung demo `.cat-table-box{background:#fff}`). Muốn trắng thì bọc bảng trong `<sd-section>`, đúng vai mà `.cat-table-box` đóng |
| ~~3~~ | ~~**Cột số thứ tự `#`**~~ **ĐÃ GỠ 2026-10-12** | Không có | Đã gỡ theo „mọi thứ tuân theo Core UI“; `no-index` còn nhận nhưng không tác dụng | Bảng nào đang dùng đều mất cột `#` — đúng catalog |
| ~~4~~ **[2026-10-30: đổi sang thanh trong bảng 22.2.14 rồi TRẢ LẠI snackbar cùng ngày theo Builder — dòng này lại đúng; xem mục „sd-table — theo @sdcorejs/angular 22.2.14“]** | ~~**Thanh thao tác hàng loạt**~~ **ĐÃ DỰNG 2026-10-12** | `selector-action` bọc `sd-quick-action` | sd-table tự vẽ thanh (khối số + „ dữ liệu được chọn “ + `selector.actions` + ❌), trùng toạ độ catalog | Pattern `snackbar-batch` đã gỡ khỏi 3 trang pattern và tài liệu |
| ~~5~~ | ~~**Phân trang**~~ **ĐÃ DỰNG 2026-10-12** | `mat-paginator` | Cấu trúc `mat-mdc-paginator` („Đang hiển thị“ · ô 84px · „1-5/37“ · ‹ ›), trùng toạ độ | ~~Ô số dòng là `<select>` thật (không phải mat-select): danh sách xổ là của trình duyệt~~ **ĐÃ SỬA 2026-10-14**: `mat-select` + panel overlay như catalog |

## `SdLoadingService` — lệch có chủ ý, rà soát 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Số đo đặt bằng gì | Style INLINE do service sinh | Lớp CSS `div.sd-loading` / `.sd-loading-spinner` cùng giá trị | Rule 11 của `AGENTS.md`. `getComputedStyle` khớp từng thuộc tính |
| id của lớp phủ | `L8d556b9b-f6dd-…` — một uuid | `L` + uuid sinh MỘT LẦN mỗi lần nạp trang | Giá trị catalog in ra là uuid tạo lúc dựng service; kit sinh theo cùng khuôn. Vẫn đúng ghi chú *"mọi lớp phủ dùng chung một id cố định"* |
| Lớp phủ thứ hai của catalog mang id `…-body` | Hai ô demo trên CÙNG một trang catalog | Kit KHÔNG thêm hậu tố | Hậu tố là do trang catalog tránh trùng id giữa hai ô demo tĩnh; ghi chú catalog nói rõ mọi lớp phủ cùng một id |
| `start({ target, duration })` | Không có | Vẫn nhận | Bí danh tương thích ngược (ngoại lệ 3 của Rule 18). Không ghi trong tài liệu |
| `start()` phủ `body` | `absolute` 100% × 100% | Giữ đúng như vậy | **Hệ quả thật của thư viện, không phải lỗi kit:** lớp phủ chỉ phủ khung đầu tiên của trang; trang dài cuộn xuống thì phần dưới không bị phủ. Bản trước của kit dùng `fixed` nên phủ cả viewport |

## Khung form — 20px dưới mỗi ô: ĐÃ ĐỔI THEO CATALOG 2026-10-13

Builder: *„Đồng bộ tiếp phần còn khác với catalog“* → *„Cả hai nhóm, mọi ô nhập“*. Mọi ô nhập
nay chừa đúng 20px `mat-mdc-form-field-subscript-wrapper` như catalog (host `sd-input` 67.5px).
Mục "CHỜ BUILDER QUYẾT" cũ và mục "`mode` của `sd-select`" (đã gỡ cùng đợt) đã đóng — xem mục
**Ô nhập — DOM Material cho MỌI ô** bên dưới.

## Lịch dùng chung — ĐÃ ĐỔI THEO CATALOG 2026-10-12

Builder chốt *"Đổi theo catalog để khớp sát nhất"* cho cả hai chỗ từng treo ở đây
(locale + bố cục thanh tiêu đề). Áp cho `sd-date` · `sd-datetime` ·
`sd-chip-calendar` · `sd-date-range`. Chi tiết: CHANGELOG v2.12.0.

**Đừng "sửa lại" về tiếng Việt.** Lịch tiếng Anh, tuần bắt đầu Chủ nhật là
**CÓ CHỦ Ý** — Builder đã thấy ghi chú của catalog (*"portal không cấu hình
locale"*) và vẫn chọn khớp catalog. Muốn đổi lại thì sửa ở MỘT chỗ: bốn hằng
`SD_CAL_*` và hàm `sdCalLeadHtml` đầu `sd-components.js` (đổi `getDay()` sang
`(getDay() + 6) % 7` cho tuần bắt đầu Thứ hai).

Còn mở:

| Chỗ | Catalog | Kit | Vì sao chưa làm |
|---|---|---|---|
| Bấm nút kỳ `[OCT 2026 ▾]` | Catalog cũng **đứng yên** — chỉ có `mat-month-view` (8 chỗ), 0 `mat-year-view`, 0 `mat-multi-year-view`, không JS nào dựng hai view đó | Nút có, đúng hình, **không mở gì** | Không có markup/CSS thì dựng là đoán. Trên Angular thật, nút này mở lưới 24 năm → lưới 12 tháng → về lịch ngày. Nếu Builder muốn: dựng được, nhưng là lệch "theo hướng nhiều hơn" catalog — cùng loại với menu toán tử của `sd-query-builder` |
| `shell.js` — nhánh `.form-field-datepicker-wrapper` | — | Vẫn dựng lịch kiểu cũ (tiếng Việt, ‹ tiêu đề ›, tuần bắt đầu Thứ hai) | Là nhánh cho markup lịch viết tay **trước khi có `sd-date`**. Đã grep: **0 trang HTML** nào dùng. Để nguyên; nếu sau này có trang dùng thì nó sẽ lệch — lúc đó gỡ hẳn nhánh này, đừng vá |
| Thứ tự chip của `sd-chip-calendar` | Giữ đúng thứ tự người dùng bấm | Kit tự sắp xếp tăng dần | Lệch có chủ ý từ trước (ghi ở `sd-form.md`), không đụng tới đợt này |

## `external-filter` (pattern `filter-bar`) — rà soát 2026-10-12

Builder: *"Vẫn chưa khớp với Core UI — ví dụ phần External filter"*. Đúng: vòng
trước chỉ so riêng thẻ `sd-table`, bỏ qua các thành phần khác trong mục `#c-table`.
Tám chỗ đã sửa (xem CHANGELOG). Phần còn lại ghi ở đây.

| Chỗ | Catalog | Kit | Trạng thái |
|---|---|---|---|
| Nút "Tìm kiếm" trong thân bộ lọc | **Không có** — catalog không có nút áp dụng nào, bộ lọc ăn ngay khi đổi | Kit từng có `sd-button fill primary sm` cuối thân | **ĐÃ GỠ** theo Rule 18. Muốn trả lại: thêm lại một dòng trong `patterns/filter-bar.js` |
| Vỏ ngoài là `<sd-section>` thật | `external-filter > sd-section > .rounded-8.bg-white.c-shadow-section` | Kit dùng thẳng lớp `.c-shadow-section` trên `div.filter-bar-shell`, không lồng thẻ `sd-section` | **Lệch có chủ ý.** `sd-section` của kit là component SỐNG, tự vẽ lại `innerHTML` nên không làm vỏ thụ động được — lớp con sẽ bị xoá. Cùng kiểu lệch đã ghi cho `sd-select` trong `sd-query-bar`. Hình thức giống hệt vì dùng chung đúng lớp đó |
| Lưới ô lọc | Hệ `.row` / `.col-lg-3.col-md-3.col-sm-6.px-8` của Bootstrap | CSS grid + `@media` theo đúng breakpoint 576 / 768, `gap:16px` + `padding:0 8px` | **Lệch có chủ ý** về cách dựng — kit không nạp Bootstrap. **Sửa lần 2:** bản lần 1 ghi "khe 16px khớp" nhưng quên lề ngoài 8px của `.px-8` → ô đầu lệch 8px, ô nào cũng rộng hơn 4px. Nay đo ra trùng toạ độ từng ô |
| Chevron đóng/mở | `mat-icon` **trần**, cả header là vùng bấm | Kit bọc trong `<button>` có `aria-label` | **Lệch có chủ ý** — Rule 9 của `AGENTS.md` (điều hướng bàn phím). Cỡ 24px và màu thì theo catalog |

### Rà soát lần 2 (cùng ngày) — những chỗ catalog TỰ MÂU THUẪN, kit không chép

Builder: *"phần external filter đang chưa khớp với core UI"*. Đo cùng bốn ô
(Mã hồ sơ / Ngân hàng / Trạng thái / Kỳ kế hoạch) ở bề ngang 1242px, font thật
của catalog: sau khi sửa, toạ độ chữ, icon, nút, chevron trùng tới từng điểm ảnh.
Còn lại bốn chỗ khác — cả bốn là **lỗi dựng trang demo của catalog**, không phải
giá trị của thư viện:

| Chỗ | Catalog | Kit | Vì sao không chép |
|---|---|---|---|
| Ô `sd-input` đầu hàng cao **46px**, ba ô `sd-select` cạnh nó 43.5px | `table.css` có `#c-table .mdc-text-field__input{height:28px}` — luật viết cho ô lọc THEO CỘT, rò sang external filter | 43.5px cả hàng | Chép thì hàng ô lọc lệch nhau 2.5px. `#c-input` cùng cỡ `sd-md` ra 43.5px. Builder muốn chép y nguyên thì thêm `.filter-bar-grid sd-input .sd-form-field{min-height:46px}` |
| Nền vỏ + nền ô trong suốt (thấy màu xám #f8f9fa của khung demo) | `.bg-white` **không được khai** trong `table.css` (có ở `#c-section`, `#c-form-generic`: `#fff`) | `#fff` | Markup của thư viện ghi `bg-white` — ý là nền trắng; khung demo thiếu luật |
| Màu chữ kế thừa (`T16M` "Bộ lọc", chevron) | `rgb(33,37,41)` — màu `body` Bootstrap của trang catalog | `rgb(33,33,33)` | Là màu `body` của TRANG, không phải của component; đổi là đổi toàn kit |
| Icon `cleaning_services` / `settings` / `expand_less` | `material-icons` (filled) | `material-icons-outlined` | Rule 4 của `AGENTS.md`. Cùng vị trí, cùng cỡ; riêng `settings` nhìn rỗng ruột hơn |
| Icon nút đầu trong header ("xoá bộ lọc") | `cleaning_services` (cây chổi) | **`restart_alt`** (mũi tên vòng), `aria-label="Đặt lại bộ lọc"` | **QUYẾT ĐỊNH CỦA BUILDER 2026-10-12** — *"đổi icon trên external filter thành icon reset"*. Lệch catalog CÓ CHỦ Ý, đừng sửa ngược. Cỡ 16px, vị trí, màu, kiểu nút giữ đúng catalog |

## `sd-tree` — rà soát `#c-tree` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Icon dòng (`folder` · `folder_open` · `description` · `account_balance` · `inventory_2`) và mũi tên~~ **ĐÃ ĐỔI 2026-10-12** | `mat-icon.material-icons` (ĐẶC) | `<mat-icon>` đặc, đủ lớp như catalog (cả ⋮ và icon menu lệnh: `<mat-icon>` outlined) | Builder: *"Chỗ khác catalog thì làm giống catalog đi"* — ngoại lệ Rule 4 trong AGENTS.md |
| ~~Checkbox~~ **ĐÃ SỬA 2026-10-14** | `mat-checkbox` thuần (MDC), scale .85, indigo `#3f51b5` | nay `mat-checkbox` thuần, DOM + CSS của mục `#c-tree` | Còn: `input` ẩn (opacity 0) của ô nhận font reboot của kit (Roboto 14px) thay vì mặc định trình duyệt — không nhìn thấy |
| ~~Menu lệnh~~ **ĐÃ SỬA 2026-10-14** | overlay CDK `.mat-mdc-menu-panel.sd-tree__command-menu`; nút ⋮ `mat-icon-button` + `<mat-menu>` | nay đúng DOM đó, bảng lệnh ở `body > .cdk-overlay-container > .cdk-overlay-pane.sd-tree-pane`; toạ độ giữ như cũ (đáy dòng − 8px, sát phải dòng), lật lên khi thiếu chỗ | — |
| Nút ⋮ | không `aria-label` | `aria-label="Lệnh"` | Rule 9 |
| Nút ❌ thanh thao tác | không tooltip, không `aria-label` | không tooltip; `aria-label="Bỏ chọn"` | Rule 9 |
| **[ĐÃ THEO CATALOG 2026-10-13 — markup `mat-spinner` nguyên văn, xem mục `sd-button — DOM theo mục catalog`]** Spinner lazy | `mat-progress-spinner` SVG | vòng CSS 16px | Đã ghi từ trước |
| `[selectable]` · `[itemTemplate]` · `tree.defaultExpanded` | có tên trong API | không dựng | Đã ghi từ trước |

Đã gỡ (Rule 18): `autoId`, `expand()`, `collapse()`, `clearSelection()`, `selectedIds`, tooltip „Bỏ chọn“.
Đã thêm theo bảng API catalog: setter `selectedItems`, `tree`.

## `sd-input-number` — ĐỒNG BỘ DOM Material 2026-10-13 (Builder: *„Đồng bộ giống Catalog đi“*)

Builder chọn: Query Bar + **sd-input-number** đổi sang DOM `mat-form-field` y hệt catalog (từ
2026-10-13 mọi ô nhập khác cũng đã đổi — mục **Ô nhập — DOM Material cho MỌI ô**). Đo 13 mẫu `#c-input-number` (mặc định ·
có giá trị · thập phân · hậu tố đang focus ×2 · bắt buộc · min · max · disabled · readonly ·
hideInlineError · viewed · viewed='inline'): **tên lớp từng thẻ trùng hệt cả THỨ TỰ** (bỏ nhóm
`ng-*`), toạ độ / màu / viền / chữ của mọi thẻ trùng — 13/13 ✓ ở bộ so cũ `numc`.

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| `ng-dirty` ở hai mẫu lỗi min/max | `ng-dirty` (người chụp đã gõ) | `ng-pristine` khi giá trị đến từ `value` | Đúng ngữ nghĩa Angular: chỉ gõ tay mới "dirty". Gõ xong kit cũng ra `ng-dirty` |
| `placeholder` trên thẻ `<sd-inline-text>` (viewed='inline') | không có | có | Thuộc tính HTML truyền vào web component (ngoại lệ 1); ô `<input>` bên trong trùng |
| `id` của label / input / mat-error | `c-input-number-l2`… (catalog tự đặt) | `mat-mdc-form-field-label-N` / `mat-input-N` / `mat-mdc-error-N` | Tên Angular Material thật; catalog đổi tên theo mục |
| `aria-hidden="true"` trên khung và ô nhập | có | có | Chép đúng catalog. Lưu ý: trình đọc màn hình bỏ qua ô — y như thư viện |
| Gợi ý `helperText` | `matTooltip` (catalog `#c-input` in `title`) | `title` trên `info_outline` | Như `sd-input` |
| Icon lỗi `hideInlineError` | `matTooltip` | `data-sd-tooltip` của kit | Kit không có matTooltip |
| `size="lg"` | không có | quy về `sd-md` | Bí danh tương thích ngược; preview đổi sang mẫu sm |
| Token `--mat-sys-body-*`, `--mat-sys-on-surface*` | khai ở `html` (material-tokens.css) | khai trong phạm vi `sd-input-number` | Không đụng ô nhập khác của kit |
| Nền ô | trong suốt (lấy nền trang) | trong suốt | Trước đây kit tô trắng `.sd-form-field`. Ô lọc trong bảng vẫn trắng (`#c-table column-filter … {background-color:#fff}`) |

Đã đổi kèm: ô lọc số của `sd-table` nay `hideInlineError` (catalog: ô lọc `sd-sm.hide-inline-error`,
không subscript) và ô nhập cao 28px như `#c-table` → đầu bảng vẫn 92px; `sd-query-bar` inline
(token số BETWEEN) làm phẳng khung Material. Nhãn nổi đo lại bằng `ResizeObserver` (font tải xong,
ô hết bị ẩn) — trước khi có layout thì đo tạm bằng canvas.

## Ô nhập — DOM Material cho MỌI ô, 2026-10-13 (Builder: *„Cả hai nhóm, mọi ô nhập“*)

`sd-input` · `sd-textarea` · `sd-select` · `sd-autocomplete` · `sd-date` · `sd-datetime` ·
`sd-date-range` · `sd-chip` · `sd-chip-calendar` (+ `sd-input-number` từ trước, `sd-input-color`
bọc `sd-input`) in đúng cây `mat-form-field` của catalog; CSS chép nguyên thứ tự từng mục.
Đo bằng `fcmp` (chuỗi lớp từng thẻ theo thứ tự + toạ độ / màu / chữ của mọi thẻ, kể cả trạng thái
focus / lỗi đã chạm): c-select 0 · c-textarea 0 · c-chip-calendar 0 · c-autocomplete 1 · c-chip 1 ·
c-input-number 2 · c-input 4 · c-datetime 7 · c-input-color 7 · c-date 10 · c-date-range 11 lệch —
TẤT CẢ là các dòng có chủ ý dưới đây.

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Bảng chọn / lịch (`sd-select`, `sd-autocomplete`, `sd-date`, `sd-datetime`, `sd-date-range`, `sd-chip-calendar`) | overlay CDK ở `body` (`mat-select-panel`, `mat-datepicker-content`, `mat-menu`) | vẫn là khối của kit nằm TRONG host, neo sát mép dưới khung (`top` trừ `--sd-field-sub` = 20px vạch dưới; `hideInlineError` thì 0) | Chuyển sang overlay là một đợt riêng (như đã làm cho `sd-query-bar`). **Đề xuất cho vòng sau** |
| `role="button"` + `tabindex` + `aria-label` trên icon `today` / lịch-đồng-hồ / `cancel` của `sd-date`, `sd-datetime`, `sd-date-range` | không có | có | Rule 9 — để bấm Tab tới được. Đây là toàn bộ phần lệch của c-date / c-datetime / c-date-range |
| `aria-label="Xóa"` trên nút xoá chip (`mat-mdc-chip-remove`) | không có | có | Rule 9. `tabindex="-1"` như catalog; xoá bằng bàn phím: Backspace ở ô trống → focus chip cuối → Backspace/Delete (như MatChipInput) |
| Nút × hiện khi đang focus (c-input / c-input-number) | mẫu catalog chụp lúc ô đang focus nhưng không có × | có × khi có giá trị | Hành vi `clearable` của kit; chỉ khác ở ảnh chụp tĩnh |
| Giá trị đang gõ dở trong mẫu catalog (`Viet` ở #c-autocomplete, `HĐTD-2026/02` ở #c-chip) | có | trang thử không gõ | Chỉ là dữ liệu mẫu — đây là phần lệch 1 của c-autocomplete / c-chip |
| Thuộc tính trên `<sd-input>` bên trong `sd-input-color` | host Angular không có thuộc tính | có `placeholder` / `required` / `disabled` | Thuộc tính HTML truyền vào web component (ngoại lệ 1) — phần lệch 7 của c-input-color |
| Ô màu rỗng của `sd-input-color` | `style="background: transparent;"` (inline thắng nền caro của `--empty`) | y hệt — **ô trong suốt, không còn caro** | Chép đúng DOM catalog. Trước đây kit hiện caro |
| Bản chụp ô lọc trong `#c-table` (và `#c-query-builder`) | dạng rút gọn: không khung bọc, không `mat-primary`, không subscript, `mat-mdc-date-range-input`, không `<mat-date-range-picker>` | DOM đầy đủ như các mục form + `hideInlineError` | Toạ độ / màu khớp từng px (thêm luật `#c-table` cho ô chọn / ô khoảng ngày cỡ sm). Chỉ khác tên lớp của bản chụp |
| `_nghost-*` / `_ngcontent-*`, `id` nhãn / ô nhập | có (tên theo mục catalog) | không / `mat-…-N` | Như `sd-input-number` |
| Độ ưu tiên CSS | `#c-<mục> …` | `<tag> …`; luật catalog bắt đầu bằng tag → `<tag>:is(<tag>)…`; `[_nghost-*]`/`[_ngcontent-*]` → `:not(._ng)` | Giữ đúng thứ hạng tương đối giữa các luật của catalog (đã bắt được: placeholder đen của giá trị đã chọn ở `sd-autocomplete` từng thua luật placeholder chung) |
| `sd-query-bar` ô ngày trong popover | placeholder lấy từ host | như catalog | Đã gỡ bước vá cũ ép "Từ/Đến dd/MM/yyyy" (catalog không có) |
| CSS `.sd-form-field` cũ | — | vẫn giữ cho markup viết tay; ~58 luật `sd-<ô> .sd-form-field …` nay không còn khớp gì | Dọn ở một đợt riêng, không ảnh hưởng hiển thị |

**Ảnh hưởng tới `prototypes/**` (không sửa — là đầu ra của Builder):** mọi form cao thêm 20px dưới
mỗi ô (đúng catalog). Ô tìm kiếm / ô lọc tự viết ngoài các vùng lọc chuẩn (vd ô tìm trong cây của
`danh-sach-workitem`, `tra-cuu-cam-nang*`) nên khai `hideInlineError`. `sua-workitem` /
`tao-workitem` bọc `sd-date` trong `<div class="sd-form-field">` viết tay (đã sai từ trước — khung
đôi) nên nay lệch thêm. Đề xuất một lượt dọn prototype riêng.

## `sd-preview-pdf` — ĐỒNG BỘ 2026-10-13, nhúng pdf.js (Builder: *„Nhúng pdf.js vào kit“*)

Nguồn đối chiếu: catalog `#c-preview-pdf` + **mã thật của thư viện** (`npm pack @sd-angular/core@19.0.10`
→ `fesm2022/sd-angular-core-components-preview.mjs`: template, logic, mặc định; `sd-angular-core-i18n.mjs`:
chuỗi tiếng Việt). So khung (header · thanh tìm · thanh bên · toolbar · trạng thái) với 4 mẫu catalog:
**tên lớp từng thẻ trùng thứ tự, toạ độ / màu / chữ trùng** (bỏ phần trang giả của catalog); còn 1 dòng
lệch = ô tìm đang focus.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| pdf.js | `pdfjs-dist` ^4.10.38, ES module + worker module | **cùng bản 4.10.38**, đóng gói lại thành script thường (esbuild IIFE) ở `design-system/vendor/pdfjs/`; worker chạy trên luồng chính (fake worker) | Chrome chặn ES module và Worker khi mở bằng file://. Không sửa mã pdf.js. Tài liệu rất nặng sẽ làm trang khựng lúc mở |
| Trang + thumbnail | `<canvas>` (catalog vẽ trang HTML giả, zoom 68% là số minh hoạ) | `<canvas>` vẽ thật; zoom tính theo khung (vd 53%) | Catalog không nạp pdf.js |
| Đoạn trích kết quả tìm | catalog viết tay `…Điều 3. <mark>Lãi suất</mark>…` | 30 ký tự trước/sau, không dấu `…` | Đúng code thư viện (`text.slice(start-30)`) |
| `.sd-pdf-search-overlay` / `mark.sd-pdf-search-hi` | thư viện tạo bằng `document.createElement` → CSS (emulated) không áp → `<mark>` mặc định ngay dưới trang | y hệt — không có luật CSS | Catalog ghi rõ đây là hành vi app thật |
| Chữ tab Trang/Mục lục/Tìm, ô tìm, ô số trang | 14px/21px (reboot `.sd-scope input,button{font-size:inherit}` của catalog thắng luật 12–13px của component) | 14px/21px — chép đúng thứ hạng ưu tiên | Theo catalog. Trên app Angular thật (encapsulation) có thể là 12/13px |
| Toolbar khi tìm chữ | toolbar nằm trong `.sd-preview-pdf-stage` cuộn được; `scrollIntoView` kết quả kéo cả toolbar đi | y hệt | Hành vi thư viện |
| Mục lục · cuộn liên tục · in | thư viện 19.0.10 **chưa làm** ("Mục lục sẽ được bổ sung…", `scrollMode="continuous"` chỉ đổi nhãn + console.warn, `printFile()` warn) | y hệt | Không tự thêm thứ mốc chuẩn chưa có (Rule 18) |
| Esc | KHÔNG phát `close` (chỉ đóng thanh tìm) | y hệt — **bản cũ của kit phát `sd-close` khi Esc** | Trang nào dựa vào Esc để đóng modal phải tự lo (prototype hiện không có trang nào dùng) |
| Tên file khi tải xuống | `filename` (tên file / `document.pdf` với Blob / bytes), không lấy `title` | y hệt | Code thư viện |
| Host tự focus sau lần vẽ đầu | `afterNextRender → focus({preventScroll:true})` | y hệt | Hai viewer trên một trang: viewer sau cùng giữ focus |
| `detail` của sự kiện | Angular phát số trần cho `pageChange` / `zoomChange` | `{ page }` / `{ zoom }` | Giữ dạng cũ của kit (trang đang dùng không vỡ); các sự kiện khác trùng payload |
| `data-autoid` trên thẻ host | không có (thư viện chỉ gắn `data-autoId` cho nút con) | có cả hai | Quy ước kit-wide của `sd-autoid-inspector` |
| `src` | không có | bí danh của `source` | Ngoại lệ 3 Rule 18 (markup cũ) |
| Export prototype (1 file HTML) | — | trang có `sd-preview-pdf` phải nhúng thêm `vendor/pdfjs/*.js` (~1,7 MB) | Ghi ở `ai-instructions/export.md` |

## `sd-anchor` + `sd-anchor-item` — ĐỒNG BỘ THƯ VIỆN 2026-10-13 (catalog `#c-anchor` + `sd-angular-core-components-anchor.mjs` 19.0.10)

Bản trước (2026-09-24) dựng theo `@sdcorejs/angular` 22.2.12. Harness sinh từ DOM catalog (`work/angen.mjs`, 2 ví dụ, nội
dung mẫu nguyên văn): DOM 2/2 trùng nguyên văn (trừ thuộc tính cấu hình trên host — Rule 18 ngoại lệ 1), toạ độ + computed
0 lệch; cuộn tới 0 / 150 / 250 / 400 / 600 / 800px → mục active trùng catalog cả 6 lần (`work/ancat.mjs`).

| Chỗ | Thư viện 19.0.10 / kit nay | Kit trước (22.2.12 + tự thêm) |
|---|---|---|
| `hideNavOnMobile` | **không có** — `hideNav` mặc định `BrowserUtilities.isMobile()` = `/Mobi\|Android/i.test(userAgent)` | input riêng, theo bề rộng < 768px + nghe resize |
| hideNav | **không dựng** khối nav (`@if`), không chạy observer | `display: none` |
| Nav | `div.c-anchor-list > anchor-nav > div.c-anchor-list` (thẻ `anchor-nav` thật) | thiếu `anchor-nav`; nav có `role="navigation"` + `aria-label`, mục có `role="link"` / `aria-label` / `aria-current` (tự thêm) |
| Mục nav | `tabindex` · `class` · `data-autoid`; chữ `" Tiêu đề "`; icon `mat-icon notranslate c-anchor-list-item-icon material-icons …` 24px | thứ tự khác, icon thêm `mi-lg`, 20px |
| `sd-anchor-item` | nội dung bọc `<section>` | không bọc |
| `color` | không kiểm — `var(--sd-{color})` | chỉ 6 giá trị, lạ → primary |
| Active khi cuộn | section **đầu tiên trong tập "đang thấy"** của IntersectionObserver | đo hình học, đòi giao ≥ 1px |
| Host CSS | **không có** (inline) — trang tự cho `display: block; height` như catalog | `sd-anchor{display:block;height:100%}`, `sd-anchor-item{display:block}` |
| CSS nav | nguyên văn, phạm vi emulated (`sd-anchor .c-anchor-vertical > .c-anchor-list` / `anchor-nav .c-anchor-list …`) | thêm nav tự cuộn khi tràn, mục `flex: 0 0 auto`, chữ neutral-900 14px font riêng, outline-offset focus |
| Khoá mục | `Utilities.generateUuid()` (`crypto.randomUUID`) | chỉ số |

**Lưu ý — thay một quyết định cũ:** 2026-09-24 kit tự sửa chỗ thư viện bóp mục lục khi tràn (chữ xuống dòng bị xén) và
không dùng `ellipsis` ở preview. Theo chỉ đạo sau đó *„Không được khác Core UI catalog, làm giống y hệt“*, kit nay chép
đúng thư viện; preview dùng `ellipsis` như ví dụ 2 của catalog. Tiêu đề dài → bật `ellipsis` hoặc viết ngắn.

**Còn khác, có chủ ý:** `autoId="loan-detail"` của ví dụ 2 — catalog in code có `autoId` nhưng DOM chụp không có
`data-autoid` trên mục nav; kit theo thư viện (`[attr.data-autoId]="itemAutoId(section)"`) nên **có**
`data-autoid="components-anchor-loan-detail-general"`. Thuộc tính cấu hình trên host (Rule 18 ngoại lệ 1).

Kiểm hành vi (`work/anint.mjs`, 0 lỗi): active ban đầu = mục 1; cuộn đổi active; bấm → debounce 200ms rồi cuộn tới mục;
`autoId` + `key`; `hideNav` gỡ / dựng lại nav; `overScroll`; thêm item động → nav dựng lại, `title` gỡ khỏi host, nội dung
bọc `<section>`; đổi `title` qua property; `color`; giả userAgent Android → không có nav.

## `sd-avatar` — ĐỒNG BỘ THƯ VIỆN 2026-10-13 (catalog `#c-avatar` + `sd-angular-core-components-avatar.mjs` 19.0.10)

Harness sinh từ DOM catalog (`work/avgen.mjs`, 15 avatar đúng bố cục `.av-*`): innerHTML 15/15 trùng **nguyên văn**
(cả chuỗi `style="width: 32px; height: 32px; line-height: 32px; background-color: #7f8c8d;"` và chữ `" NA "` có khoảng
trắng hai bên), toạ độ + computed 0 lệch.

| Chỗ | Thư viện / kit nay | Kit trước |
|---|---|---|
| Ảnh tải lỗi | `(error)="handleError()"` → bỏ `<img>`, chữ đầu của **chính chuỗi URL**, nền băm từ URL (catalog `/` nền `#27ae60`); đổi `src` thì xoá cờ lỗi | để ảnh vỡ |
| Tách từ lấy chữ đầu | `trim().split(' ')` — theo **dấu cách** | `/\s+/` (cả tab / xuống dòng) |
| Chữ trong span | `{{ initials() }}` → `" NA "` | `"NA"` |
| Chuỗi `style` | `width: …; height: …; line-height: …; background-color: …;` (có dấu cách như catalog) | `width:…;height:…` |
| `size` | số bất kỳ (`40.5` → 40.5px, chữ 16.2px) | `parseInt` (cắt phần lẻ) |
| Host | không style (inline) — **gỡ** `display:inline-block; vertical-align:middle` + `flex-shrink:0` của `.sd-avatar` | kit tự thêm 2026-10-11 |

Gỡ host style đã đo lại MỌI chỗ dùng (preview avatar / side-drawer, sidebar mọi trang, 6 prototype): toạ độ không
đổi — các avatar đều là con của hàng flex nên host đã được "blockify". Ảnh chụp 98 trang: chỉ `avatar.html` khác (trang dựng lại).

**Còn khác, có chủ ý:** `name` (bí danh cũ, Rule 18 ngoại lệ 3 — 10 chỗ đang dùng); thuộc tính cấu hình trên host
(Rule 18 ngoại lệ 1).

## `sd-badge` — GỠ `type="status"` (2026-10-13, Builder: phương án **C** — *„giống Catalog core UI nhất“*)

Thư viện 19.0.10 chỉ có `icon | round | tag`. Kit gỡ hẳn `type="status"`, thuộc tính `status`, màu `neutral`
(cả 3 rule CSS `.c-neutral`). `type="status"` / `color="neutral"` viết bây giờ ra đúng như thư viện: nhánh cuối
của template / không lớp màu.

| Chỗ | Đổi thành |
|---|---|
| 67 thẻ HTML (`badge.html` 61, `add-page` 2, `read-page`, `section`, `tooltip`, `shell/template.html`) + 7 ví dụ trong docs md | `color` + `icon` (+ `fontSet="material-icons-outlined"` khi icon viền) theo STATUS_MAP; thiếu `title` → tên khoá viết hoa chữ đầu như cũ (`work`: `/tmp/claude-0/conv_status.py`) |
| `STATUS_MAP` | ở lại làm **bảng tra quy ước** (màu `neutral` → `secondary`); xuất `window.SD_STATUS_MAP`, `sdStatusBadgeAttrs()`, `sdStatusBadge(khoá, nhãn)` |
| Pattern page-header `data-badge-status` | pattern-loader tra bảng → `color` / `icon` / `fontSet` của `<sd-badge>` (8 prototype không phải sửa) |
| `sd-table` cột `type:"status"` (cột tiện ích của kit) | `sdStatusBadgeHtml()` — badge theo API catalog |
| `sd-table` cột `boolean` | **theo thư viện** (`TableFormatService.#createBadge`): `round` success / error, chữ `displayOnTrue \|\| 'True'` / `displayOnFalse \|\| 'False'`. Gỡ `statusOnTrue` / `statusOnFalse` (kit tự thêm, 0 chỗ dùng). Kit trước: badge icon `play_circle` / `remove_circle`, mặc định "Có" / "Không" |
| `sd-table` `useBadge` | truyền thêm `type` (mặc định `round`) + `icon` như `#createBadge` (trước chỉ color + title) |
| `color="neutral"` trong 2 prototype | `secondary` (`danh-sach-cam-nang`, `quan-ly-cam-nang` — biến `--color-neutral-*` cho icon giữ nguyên) |
| Docs | `generate-components.md` (bảng tra có cột color / icon / fontSet), `generate-skeletons.md`, `sd-interactive.md`, `sd-data.md`, `sd-layout.md`, `sd-overlay.md`, preview `badge.html` (2 tab hướng dẫn), `tooltip.html` |

Kiểm: quét 174 badge trên 99 trang — 0 badge còn `type` / `color` ngoài catalog; ảnh chụp 98 trang trước / sau
**0 trang khác** (cột boolean của `table.html` nằm dưới màn đầu — đổi sang viên thuốc như thư viện); 0 lỗi JS.

## `sd-badge` — ĐỒNG BỘ THƯ VIỆN 2026-10-13 (catalog `#c-badge` + `sd-angular-core-components-badge.mjs` 19.0.10)

Harness sinh tự động từ DOM catalog (`work/bdgen.mjs`, 32 badge đúng bố cục `.bd-row`): innerHTML 32/32 trùng
nguyên văn (`domcmp`), toạ độ + computed 0 lệch (`fcmp`); tooltip "Hạn mức khả dụng" trùng từng px (`bdtip`:
vị trí −21.2,−64 · 200×56 · #424242 · 12/16px · đệm 4px 8px · căn trái khi nhiều dòng · không bóng đổ).

| Chỗ | Thư viện / kit nay | Kit trước |
|---|---|---|
| Tooltip | `[matTooltip]` above + `matTooltipClass="sd-multiline-tooltip"` → bong bóng **kiểu Material** (`data-sd-tooltip-kind="mat"`), hiện ngay (showDelay 0) | bong bóng `sdTooltip` (#616161, ≤ 250px, đệm 6px, bóng đổ, trễ 100ms) |
| Click | `onClick`: `stopPropagation()` rồi `click.emit` — **luôn chặn nổi lên cha**. Kit: chặn ở khung trong, phát lại `click` không nổi trên host | click nổi tự nhiên lên hàng / thẻ cha |
| `size` / `color` / `fontSet` lạ | ngClass chỉ sinh lớp cho giá trị đã biết → **không lớp** | chép thẳng (`c-badge--xl`, `c-black`, lớp font lạ) |

Cùng đợt: `sd-button` `tooltip` cũng là `[matTooltip]` → nay cùng bong bóng kiểu Material, hiện ngay.

**Ảnh hưởng thấy được:** `danh-sach-cam-nang.html` — bấm đúng vào badge trạng thái trong hàng `tr[onclick]` không mở
dòng (bấm chỗ khác trong hàng vẫn mở) — đúng hành vi app thật. `sd-table` / header `sd-section` chứa badge cũng vậy.

**Còn khác, có chủ ý / chờ Builder:**

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| **[ĐÃ THAY THẾ 2026-10-13 — Builder chọn phương án C: gỡ hẳn, xem mục `sd-badge — GỠ type="status"` ở trên]** `type="status"` + `status` + `STATUS_MAP` | **không có** | có — tra icon / màu / font rồi vẽ qua đúng nhánh `icon` | 73 chỗ trong prototype + `sd-table` (cột boolean / status) đang dùng — Rule 18 ngoại lệ 3. **Docs vẫn hướng AI dùng cho trang mới** (`generate-components.md`) → CHỜ BUILDER: giữ, hay đổi docs sang `color` + `icon` của catalog |
| **[ĐÃ THAY THẾ 2026-10-13 — gỡ bí danh, mọi chỗ đổi sang `secondary`]** `color="neutral"` | không có | bí danh của `secondary` | Rule 18 ngoại lệ 3 (markup cũ) |
| Mốc `pointer` | `click.observed` | `onclick` hoặc `data-sd-clickable` | Web Component không đọc được ai đang nghe |
| `font-family` của bong bóng tooltip | `Roboto` | `Roboto, "Helvetica Neue", sans-serif` | Như dòng "Phông nút" — vẽ như nhau |
| Thuộc tính cấu hình trên host | catalog vẽ `<sd-badge>` trần | còn trên host (badge viết tay) | Rule 18 ngoại lệ 1 — như mục `sd-history` |

Kiểm hành vi (`work/bdint.mjs`, 0 lỗi): onclick + listener trên host chạy, hàng cha không nhận; `pointer`; cờ
boolean thắng `color` đúng thứ tự; giá trị lạ không lớp; `status` → icon/màu STATUS_MAP *(lượt đầu — nay gỡ)*; `neutral` → `c-secondary` *(nay gỡ)*;
`type` lạ → `d-flex`; tooltip `mat` / delay 0 / above; đổi `size` vẽ lại.

## `sd-button` — ĐỒNG BỘ THƯ VIỆN 2026-10-13 (vòng 3: phép kit → catalog + template thư viện)

Nguồn: catalog `#c-button` + `fesm2022/sd-angular-core-components-button.mjs` 19.0.10 (template + styles
nguyên văn). Harness sinh TỰ ĐỘNG từ DOM catalog (`work/btngen.mjs` → 64 nút đúng bố cục `.bt-grid` /
`.bt-row` / `.bt-box`): thứ tự lớp + thuộc tính 64/64 trùng (`btncmp`), toạ độ + computed 0 lệch
(`fcmp`, chuẩn hoá chuỗi phông — xem dòng "Phông nút" ở mục `sd-import-excel`), trạng thái nghỉ / hover 0 lệch (`btnstate`, 63 nút); focus bàn phím lệch có chủ ý (bảng dưới).

**GỠ (Rule 18 — 19.0.10 không có; là phần dựng theo gói npm 22.2.12 hồi 2026-10-10, trước khi đổi nguồn):**

| Thứ đã gỡ | Ghi chú |
|---|---|
| `sd-button-item`, `sd-button-item-divider` + popover menu (`openOnHover`, `openMenu()` / `closeMenu()`, sự kiện `sd-item-click`, `aria-haspopup`, icon `c-action-indicator`, `div.c-definitions`) | Chỉ trang preview dùng; 0 prototype. CSS `.sd-action-popover*` gỡ theo |
| `color="black"` (lớp `c-black` + 4 rule màu) | Catalog: 6 màu. `black` nay ra `mat-black` không có rule màu — như thư viện |
| Nhãn chiếu `span.c-projected-label` (nội dung viết trong thẻ) | Thư viện **không có `ng-content`** → chữ trong thẻ không hiện. 0 chỗ dùng (chỉ trang preview menu). Luôn dùng `title` |
| Sự kiện `sd-click` | 0 chỗ nghe. `(click)` = sự kiện `click` thật trên host |
| Viền focus `outline: 2px` ở `:focus-visible` | Phần thêm của kit 2026-10-11; thư viện khai `button.c-button:focus{outline:none}` |
| `cursor: pointer` lúc nghỉ | Material `.mdc-button:hover{cursor:pointer}` → computed lúc nghỉ `default` như catalog |

**Theo template thư viện (trước đây kit làm "đẹp hơn"):**

| Chỗ | Thư viện / kit nay | Kit trước |
|---|---|---|
| Chỉ `suffixIcon` (không title, không prefixIcon) | **hai** `mat-icon` (`.c-icon-suffix` + một icon không lớp) — hai nhánh `@if` cùng khớp | một icon |
| `size` lạ (vd `xl`) | không gắn lớp cỡ nào | rơi về `c-sm` |
| `type` lạ (vd `ghost`, `Fill` — so đúng chữ) | **không vẽ nút**, host rỗng (không nhánh `@if` khớp). Builder 2026-10-13: *„giống theo thư viện Core UI catalog“* | rơi về `light` (lượt đầu của vòng này) |
| `htmlType` lạ | đưa thẳng vào `type` (trình duyệt chuẩn hoá về `submit`) | rơi về `button` |
| Cỡ icon theo size | `button.c-button.c-sm mat-icon` — mọi `mat-icon` trong nút | chỉ `.c-icon-prefix/-suffix` |
| `hidden` trên thẻ | ẩn (`sd-button[hidden]{display:none}` của catalog) | vẫn hiện (host `display:inline-block` thắng) |
| Màu lớp phủ của nút disabled | `#44474e` (`--mat-sys-on-surface-variant`, vô hình vì opacity 0) | màu lớp phủ thường |

**Còn khác, có chủ ý:**

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Lớp phủ focus bàn phím / lúc bấm | 0 (trang tĩnh không có FocusMonitor / ripple) | 12% ở `:focus-visible` và `:active` | Material 19.2 THẬT có `.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before{opacity: focus 0.12}` và `:active{… pressed 0.12}` (đã grep `@angular/material@19.2.19` `button.mjs`). `:focus-visible` ≙ `cdk-keyboard-focused` |
| Thuộc tính cấu hình trên thẻ host | catalog vẽ `<sd-button>` trần | còn trên host | Web Component nhận input qua attribute (Rule 18 ngoại lệ 1) — như các vòng trước |
| `font-family` computed | `Roboto` | `Roboto, sans-serif` | Như dòng "Phông nút" đã ghi — vẽ như nhau khi có Roboto |

Kiểm hành vi (`work/btnint3.mjs`, 0 lỗi): mặc định light/secondary/sm; host không giữ `title`; throttle 300ms;
disabled / loading nghiền click (cả listener cha); `disabled="true"` trên host + nút; spinner + `ml-8`;
suffix-only 2 icon + `c-square`; nội dung trong thẻ không hiện; `text` → `c-link`; autoId / tooltip; `hidden`;
`htmlType="submit"` submit form; đổi `loading` vẽ lại; chuyển chỗ giữ title; không còn `sd-button-item`.

## `sd-button` — DOM theo mục catalog (2026-10-13, Builder: *„Làm cho khớp với catalog“*)

Đo toàn bộ 220 nút `sd-button` trong catalog: **thứ tự lớp và thuộc tính khác nhau theo mục** (catalog chụp từng mục
một). Kit nay dựng đúng dạng của mục chứa nút — `sdButtonDomFix()` trong `sd-components.js`, chạy lúc render và
khi nút được chuyển chỗ (bộ quan sát dùng chung với `sdIconContextFix`):

| Dạng | Mục catalog | Thứ tự |
|---|---|---|
| mặc định | `#c-button`, `#c-section` | `mat-flat-button` · class · type · data-* · disabled; `mdc-button {mod} {kind} mat-mdc-button-base c-button c-TYPE mat-mdc-tooltip-trigger [c-square] c-SIZE [c-disabled mat-mdc-button-disabled] [c-block] mat-COLOR` |
| A | `#c-inform`, `#c-modal`, `#c-modal-resizable`, `#c-quick-action`, `#c-side-drawer` | type · class · data-*; `c-button c-TYPE mdc-button {mod} {kind} mat-mdc-button-base mat-COLOR c-SIZE` |
| B | `#c-import-excel`, `#c-upload-file` | type · class · disabled · data-*; `c-button c-TYPE mdc-button {mod} {kind} mat-COLOR mat-mdc-button-base c-SIZE [c-square] [c-disabled …]` |
| T | `#c-table` | `mdc-button mat-mdc-button-base {kind} mat-COLOR c-button c-TYPE [c-square] c-SIZE`, **không** có `span.mat-focus-indicator` / `span.mat-mdc-button-touch-target` |
| F | `#c-form-generic` | như T, chỉ `type` · `class`, con duy nhất `span.mdc-button__label` (không lớp phủ hover — như catalog) |
| S | `#c-stepper`, `#c-tree` | `mdc-button mat-mdc-button-base c-button c-TYPE {mod} {kind} mat-COLOR c-SIZE [c-square]` |
| N | `#c-confirm` | `mdc-button mat-mdc-button-base c-button c-TYPE c-SIZE {mod} {kind} mat-COLOR mat-mdc-tooltip-trigger` |

Lấy vật chứa **ngoài cùng** (nút `sd-quick-action` trong `sd-tree` mang dạng #c-tree); B và N ưu tiên. Cùng đợt:
`font-family: Roboto` (catalog computed `Roboto` ở mọi mục, kit trước là chuỗi `--sd-font-family`);
`span.mat-focus-indicator` có hộp phủ kín nút như catalog (trước `display:none`); `span.c-projected-label` /
`div.c-definitions` chỉ dựng khi thật có nhãn chiếu / `sd-button-item` (catalog không có cả hai). **[ĐÃ THAY THẾ 2026-10-13 vòng 3 — cả hai đã gỡ hẳn, xem mục trên]**

Đo lại (dạng chuẩn hoá màu/kiểu/cỡ): `#c-button` 64 nút, `#c-inform`, `#c-modal`, `#c-modal-resizable`,
`#c-side-drawer`, `#c-table`, `#c-form-generic`, `#c-stepper`, `#c-tree`, `#c-section`, `#c-confirm` — 0 dạng lạ.
Còn lại:

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Nút **của trang demo** trong mục #c-quick-action / #c-import-excel / #c-upload-file / #c-tooltip / #c-notify / #c-loading~~ **ĐÃ THEO CATALOG 2026-10-13** | mang dạng của mục đó dù nằm ngoài component | trang preview đánh dấu vùng demo `data-catalog-section="c-…"` → nút ngoài component lấy dạng của mục đó (`SD_BTN_SECTION_FORM`); nút trong tab Hướng dẫn giữ dạng mặc định (catalog không có tab đó) | |
| ~~`loading`~~ | `mat-spinner` SVG | nay **nguyên văn** markup `mat-spinner` + khối CSS MatProgressSpinner của catalog | **ĐÃ THEO CATALOG 2026-10-13** |
| Thuộc tính cấu hình trên thẻ host (`type`, `color`, `size`…) | catalog vẽ `<sd-button>` trần | còn trên host | Web Component đọc cấu hình từ attribute (Rule 18 ngoại lệ 1) |
| ~~Nút "Bỏ qua" của `SdConfirmService`~~ **ĐÃ THEO CATALOG 2026-10-13** | thư viện: `sd-button` mặc định (light) `color=secondary`, chữ "Hủy bỏ" | `light` · `secondary`, chữ **"Bỏ qua"** | Builder chốt *"Kiểu catalog, giữ chữ Bỏ qua"* (Rule 16) |

Vòng 2 cùng ngày (Builder: *„Chỉnh những cái lệch giống Catalog“*):
- **Vòng xoay**: `sd-button` (18px), `sd-upload-file` (18px), `sd-table` (100px), `sd-tree` (`mat-progress-spinner` 16px)
  dùng **markup nguyên văn** của từng mục catalog (`SD_MAT_SPINNER`) + khối CSS "MatProgressSpinner" chép từ
  `button.css` (nét theo màu nút như catalog; `#c-tree` giữ tên keyframes `c-tree-…`). Thay 4 vòng CSS tự vẽ.
  Đây là vòng xoay của component (phạm vi Rule 4: bên trong `sd-*` theo catalog), không phải icon AI tự vẽ.
- Icon trong nút: thứ tự lớp theo mục (#c-button `mat-icon notranslate c-icon-prefix …`, A `… c-icon-prefix` cuối,
  T/F dạng rút gọn, S `c-icon-prefix mat-icon …`). Nút `outline`: lớp phủ trùm cả viền (`top/left/right/bottom:-1px`).
- Nút của trang demo + nút huỷ `SdConfirmService`: xem hai dòng gạch ở trên.
- Còn lại DUY NHẤT: thuộc tính cấu hình trên thẻ host — Web Component nhận input qua attribute (Rule 18 ngoại lệ 1).

## `sd-inform` — ĐỒNG BỘ 2026-10-13 theo catalog + mã thư viện

Nguồn đối chiếu: catalog `#c-inform` (13 mẫu) + `fesm2022/sd-angular-core-components-inform.mjs` (template,
logic, styles). So computed style + DOM chuẩn hoá: **13/13 mẫu trùng** (kích thước, toạ độ, màu, chữ, lớp,
`role`, `style="-webkit-line-clamp: 2;"`). Sửa vòng này: thứ tự lớp `<mat-icon>` (`mat-icon notranslate` đứng
trước), bỏ `data-type` tự thêm trên `.c-inform`, nút trong `[sdInformAction]` cao **32px** (luật kit ép 24px là
sai), bỏ @media mobile 44px / viền focus-visible / `min-width:0` (Rule 18), reboot `button{font-family:inherit}`
như catalog, nút đóng không còn `display:none` host, link hành động `stopPropagation`, `lineClamp` đo lại khi
đổi cỡ (ResizeObserver), `fontSet` chỉ nhận 4 bộ của thư viện.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| ~~Ruột `sd-button` trong `[sdInformAction]`~~ **ĐÃ THEO CATALOG 2026-10-13** | `button.c-button.c-light.mdc-button…` (lớp `c-*` đứng trước), không có `span.c-projected-label` / `div.c-definitions`, `font-family: Roboto` | nay y hệt — xem mục `sd-button — DOM theo mục catalog` | (trước: để vòng sd-button) |
| Host sau khi đóng | `@if (!dismissed())` — host ở lại, rỗng | y hệt (bản cũ của kit đặt `display:none`) | Trong khung `gap` thẻ rỗng vẫn chiếm một khoảng gap như app thật; muốn bỏ hẳn thì `e.target.remove()` khi `sd-closed` |
| `detail` của `sd-closed` / `sd-action` | Angular phát MouseEvent trần | `{ originalEvent }` | Giữ dạng cũ của kit |
| Host không mang thuộc tính | catalog vẽ `<sd-inform>` trần | kit giữ `color` / `description`…; `title` gỡ khỏi host (khỏi tooltip trình duyệt) | Web Component đọc cấu hình từ attribute |
| 6 cờ `primary` … `error` | bảng API catalog không liệt kê, nhưng **mã thư viện có** (input boolean, thắng `color`) | có | `audit-kit-extras` báo là thừa — không phải: theo mã thư viện |
| `type` / `dismissible` / `cta` / thân viết trong thẻ / `sd-inform-dismiss` | không có | vẫn nhận | Ngoại lệ 3 Rule 18 (38 chỗ trong kit dùng). Khai `type` thì icon theo lối cũ (chỉ hiện khi có `icon`) |

## `sd-editor` — ĐỒNG BỘ 2026-10-13, CKEditor 5 thật (nối tiếp quyết định "Nhúng CKEditor 5 vào kit")

Nguồn đối chiếu: catalog `#c-editor` (5 mẫu, `css/components/editor.css`) + mã thư viện
`sd-angular-core-components-editor.mjs` (SdEditor, editorConfig, EditorImageUploadPlugin, UploadQueue,
BatchUploadScheduler, chuẩn hoá ảnh float ↔ class, countTextLength, template + styles). Gói vendor
`ckeditor5.min.js` đóng lại (esbuild IIFE, ~1,09 MB) thêm FontSize · Alignment · Image · ImageResize · ImageUpload ·
ImageStyle · ImageToolbar · FileRepository · Plugin. So 5/5 mẫu bằng `fcmp`: toạ độ / màu / chữ của khung, toolbar,
vùng soạn thảo, bộ đếm, lỗi **trùng**; phần khác chỉ là DOM thật của CKEditor so với bản mock của catalog.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| DOM CKEditor | catalog "mock tĩnh" — icon `<svg><use href="#c-editor-ic-…">`, không có `ck-dropdown__panel`, `<li>` không có `span.ck-list-bogus-paragraph`, nút upload không có `ck-file-dialog-button` + `input.ck-hidden` | DOM thật của CKEditor 48 (icon SVG gốc của CKEditor) | Catalog tự ghi là mock; kit chạy thật |
| Trạng thái nút toolbar lúc mở | mock: "Align left" bật, Bold tắt | theo vị trí con trỏ thật (đầu văn bản nằm trong `<strong>` → Bold bật) | Hành vi CKEditor |
| Bộ đếm | `<span data-count>0</span>/500` (móc demo của catalog) | `" 0/500 "` đúng template `{{ _textLength() }}/{{ _maxLength }}` | Theo thư viện |
| Câu lỗi bắt buộc | — | "Vui lòng nhập nội dung" (`core.component.editor.required`) — **bản trước kit ghi nhầm "Vui lòng nhập thông tin"** | Theo thư viện |
| Thứ tự lỗi | — | required → maxlength → validator → inlineError, chỉ hiện khi touched (cả `inlineError`) | errorMessage + `formControl.touched` của thư viện |
| Tooltip icon lỗi (`hideInlineError`) | catalog "chỉ hiện bằng title" | `data-sd-tooltip` kiểu mat (≙ matTooltip) | Cơ chế tooltip của kit |
| Cấu hình upload | token DI `SD_EDITOR_CONFIGURATION` (`{ key?, upload }` hoặc mảng) | `window.SD_EDITOR_CONFIGURATION` — chọn theo thuộc tính `key`; `option.imageConfig.uploadFn` thắng | Không có DI. **Bản trước kit nhận `.option = { upload: {...} }` — đã bỏ** (không có trong thư viện) |
| Cảnh báo ảnh (`onWarning`) | `SdNotifyService.warning` | `window.SdNotifyService.warning` | Như các component khác |
| `[form]` · `name` | FormGroup Angular | không dựng | Không có FormGroup trong HTML tĩnh |
| `sd-label` icon gợi ý | `<mat-icon style="height: 1rem; width: 1rem; font-size: 1rem">` | **nay y hệt** (bỏ lớp `.sd-label__hint` của kit) | Theo thư viện |
| Bản export một file | — | phải inline `ckeditor5.min.js` (~1,09 MB) | Ghi ở `ai-instructions/export.md` |

## `sd-bar-chart` · `sd-line-chart` · `sd-pie-chart` · `sd-doughnut-chart` — DỰNG MỚI 2026-10-13, Chart.js thật (nối tiếp tiền lệ pdf.js / CKEditor 5 / exceljs)

Nguồn: catalog `#c-chart` + `fesm2022/sd-angular-core-components-chart.mjs` (19.0.10, 290 dòng — 4 class
giống nhau trừ `type`, không có style). Thư viện khai `chart.js ^4.5.1` → kit nhúng **Chart.js 4.5.1**
(`design-system/vendor/chartjs/chart.umd.min.js` 208 KB + `LICENSE.md` MIT), nạp lười bằng `sdChartLoad()`.
Bản UMD tự `register(...registerables)` như thư viện. Trước đây mục này nằm ở nhóm "C. không mirror nổi"
vì cần Chart.js — nay theo đúng cách các vòng pdf.js / CKEditor 5 / exceljs đã làm.

Đối chiếu bằng harness đặt đúng khung catalog (stage 1074px, padding 24, `.chart-demo-box`):
DOM + chuỗi `style` của hai lớp `div` **trùng nguyên văn**; host / div / vùng vẽ **trùng từng px** ở
4/5 ví dụ (cột, đường: 1026×530, vùng vẽ 992×496; pie, doughnut: 420×420, vùng vẽ 386×386).
Dữ liệu line / pie / doughnut / 20 nhãn catalog không in ra code → **đọc ngược từ toạ độ SVG** của catalog
(ra số nguyên tròn: Thu 182…272, Chi 160…250; pie 32/26/16/14/12; doughnut 48/23/9/4; giải ngân 12, 30, 8, 0, 45…).

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Vùng vẽ | `<canvas hidden>` + **SVG tĩnh** vẽ lại ("Không nạp Chart.js… không có tooltip/animation") | canvas Chart.js thật — tooltip, animation, bấm legend ẩn dataset | Tiền lệ: hành vi thư viện thắng mock của trang demo. Cấu trúc 2 lớp div + canvas giữ y hệt |
| **Màu pie / doughnut** | nền **alpha 0.5**, thứ tự `#36A2EB, #FF6384, #4BC0C0, #FF9F40, #9966FF` | **màu đặc**, thứ tự `#36A2EB, #FF6384, #FF9F40, #FFCD56, #4BC0C0` | Mock catalog sai: plugin Colors của Chart.js 4.5.1 (`colorizeDoughnutDataset`) tô pie/doughnut bằng `getBorderColor` (đặc), bảng `BORDER_COLORS` = xanh, đỏ, **cam, vàng, ngọc**, tím, xám. Cột / đường chỉ dùng 2 màu đầu nên trùng catalog |
| Ví dụ 20 nhãn — chiều cao | SVG 1000×**300** (host 1026×334) | 1000×**500** (host 1026×534) | Thư viện không đặt chiều cao; Chart.js `maintainAspectRatio` + `aspectRatio: 2` của bar → cao = rộng ÷ 2. Catalog tự chọn 300 cho mock. Bề ngang (min-width 1000px, cuộn) trùng |
| Vị trí legend / trục | lệch ≤ 5px (mock tự canh legend, `y` trục đầu ở 38px) | bố cục Chart.js thật | Không sửa — đây là chỗ mock vẽ lại xấp xỉ |
| API | `[data]` `[options]` `[plugins]` | property JS cùng tên; `data` / `options` nhận thêm JSON qua attribute | Rule 18 ngoại lệ 2 (HTML không truyền được object). `plugins` chỉ đọc lúc tạo — như thư viện |
| Thêm của kit | — | getter `chart` · sự kiện `sd-ready { chart }` | Chỉ đọc, không đổi hành vi: `chart` là thuộc tính public của component thư viện; `sd-ready` để trang biết Chart.js đã nạp xong (thư viện tạo đồng bộ trong `ngOnInit`, kit nạp lười nên tạo trễ) |
| Token `--chart-1…8` của kit (`tokens.css`) | — | **không** tự áp | Thư viện / catalog không đặt màu → bảng mặc định Chart.js. Muốn màu DS thì trang tự truyền `backgroundColor` / `borderColor` trong `datasets` |

Kiểm hành vi (`work/chint.mjs`, 0 lỗi console): đổi `data` giữ nguyên đối tượng Chart và gọi `update()`;
18 nhãn → `overflow-x: auto` + `min-width: 900px`, về 2 nhãn → bỏ `min-width`, `overflow-x: visible`;
đổi `options` áp ngay; gỡ thẻ → `destroy()`, gắn lại → tạo mới; chuyển chỗ cùng nhịp → giữ biểu đồ;
JSON attribute + đổi attribute; `sd-ready` bắn đúng 1 lần.

## `sd-document-builder` + `sd-header-footer-builder` — ĐỒNG BỘ 2026-10-13, CKEditor 5 thật (nối tiếp "Nhúng CKEditor 5 vào kit")

Nguồn đối chiếu: catalog `#c-document-builder` (mock tĩnh 2 mẫu, `css/components/document-builder.css`) + mã thư viện
`sd-angular-core-components-document-builder.mjs` (SdDocumentBuilder, SdHeaderFooterBuilder + 11 plugin CKEditor:
PageNumber, Heading, Variable, TableCustom, PageOrientation, ImageUpload/Base64, ImageCustom, HighlightRange,
PasteHandler, BlockSpace, CkComment). Bundle `vendor/ckeditor5/ckeditor5.min.js` đóng lại (~1,28 MB) thêm FontFamily ·
FontBackgroundColor · Heading · Table/TableToolbar/TableProperties/TableCellProperties/TableColumnResize · PageBreak ·
Subscript/Superscript · ImageCaption/ImageBlock · Indent/IndentBlock · ClipboardPipeline · ContextualBalloon · ButtonView · view
engine (`ViewUpcastWriter`, `Matcher`, `ViewDocument`, `ViewDomConverter`) · `toWidget`. Plugin của thư viện chép
**NGUYÊN VĂN** (dòng 13–58, 142–4415) vào `vendor/sd-document-builder/src/plugins.js`, chỉ đổi import → đóng esbuild IIFE
`document-builder-plugins.min.js` (~50 KB, global `SdDocumentBuilderPlugins`). So toolbar 25 + 14 mục với catalog:
**trùng thứ tự, lớp, nhãn, toạ độ** (lệch ≤ 0,7px); khác chỉ là trạng thái thật của CKEditor.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Toàn bộ editor | catalog "mock tĩnh, không nạp CKEditor… dropdown, chèn bảng/ảnh, xoay giấy không hoạt động"; icon vẽ lại gần đúng | CKEditor thật: icon gốc, mọi nút / dropdown / bảng / ảnh (base64) / xoay giấy / Tab thụt lề chạy | Theo thư viện. Bản trước kit (2026-10-11) là vỏ tĩnh dùng Material Icons |
| Bảng | catalog: viền 1px #ccc, ô không padding ("stylesheet không có style nội dung bảng") | TableCustom của thư viện chuẩn hoá: viền `1pt solid #000000`, ô `padding:0.4em`, chữ trong ô thành `<p>` | Hành vi thật của plugin (chuẩn bị cho xuất Word) |
| Khoảng cách khối | catalog `margin-bottom:4px` | BlockSpace ghi `margin-top:0;margin-bottom:6pt;line-height:1.15` vào từng đoạn / heading / bảng; `page-break-before` cho ngắt trang | Plugin thư viện — cũng có trong `getContent()` |
| Tiêu đề h1 16pt của mẫu | catalog `<h1 style="font-size:16pt…">` | h1 của thư viện mặc định 24pt; chữ có định dạng → `inherit` (HeadingPlugin). Preview viết `<h1><span style="font-size:16pt">…` để ra cùng hình | Nội dung mẫu catalog không phải đầu ra thật của editor |
| Biến | catalog `span.variable-widget` không có `data-value` | upcast của thư viện BẮT BUỘC `data-id` + `data-value` + `data-display` → nội dung mẫu thêm `data-value` | Thiếu thì CKEditor bỏ biến |
| API biến | kit cũ `insert()` / `bind(id, value, mode)` | đúng VariablePlugin: `all · scroll · bindValue · clearValue · bindValues · clearValues · clearAllValues`; thêm biến bằng kéo-thả `dataTransfer 'ck-variable'` hoặc dán `{{…}}` | Theo thư viện (bỏ API tự đặt của kit) |
| Bình luận | catalog in sẵn `span.ck-comment-marker` trong nội dung | marker của CkComment (không nằm trong `getContent()`): khôi phục bằng `setComments()` / `setPendingSelection()`; tạo mới qua nút "Bình luận" ở balloon khi bôi đen → `option.comment.onPendingComment` | Theo thư viện. Khôi phục bình luận tạo một bước Undo (nút Undo sáng) — đúng plugin |
| Bold sáng lúc mở | mock: tắt | theo vị trí con trỏ (đầu văn bản nằm trong `<strong>`) | Hành vi CKEditor — cùng tiền lệ `sd-editor` |
| `[PAGE]` / `[TOTAL]` của header/footer | catalog: `span.page-number-marker` viền đứt | PageNumberPlugin chèn qua `toView/toModel` → không có converter cho lớp đó → còn chữ `[PAGE]` + nền `#eee` (FontBackgroundColor); CSS `.page-number-marker` không ăn | Mirror kết quả thật |
| `exportWord()` | catalog in `exportWord('to-trinh.doc', header, footer)`; thư viện chỉ có `exportDocx({ fileName, header, footer })` | có cả hai — `exportWord` gọi `exportDocx`; HTML Office nguyên văn thư viện (`@page`, `mso-header/footer`, BOM) | Giữ tên catalog cho trang cũ |
| Host | `:host{display:inline-block}`; catalog đặt `.stage > sd-document-builder{display:block;width:100%}` | y hệt thư viện; trang tự đặt `style="display:block;width:100%;height:640px"` | Rule của trang demo |
| `htmlSupport` trong config | khai nhưng không nạp GeneralHtmlSupport | y hệt (không có tác dụng) | Theo thư viện |
| PasteHandler / chuẩn hoá Word, Google Docs/Sheets | bản chép mã PasteFromOffice của CKEditor trong thư viện | chép nguyên văn cùng bundle plugin | — |
| `sd-header-footer-builder.model` gán sau khi editor sẵn sàng | thư viện chỉ lưu, không `setData` lại | y hệt | Theo thư viện |
| Sự kiện | (contentChange) · (modelChange) | `sd-change { content }` (normalize + throttle 500ms) · `sd-change { model }`; thêm `sd-ready { editor }`, `sd-orientation-change` | Quy ước sự kiện kit |
| Bản export một file | — | phải inline hai bundle (~1,33 MB) | Ghi ở `ai-instructions/export.md` |

## `sd-form-builder` — ĐỒNG BỘ 2026-10-13 theo catalog `#c-form-builder` + mã thư viện

Nguồn đối chiếu: catalog `#c-form-builder` (khung tĩnh + `js/components/form-builder.js` dựng thêm nút /
tay nắm, `css/components/form-builder.css`) + mã thư viện `sd-angular-core-components-form-generic.mjs`
(SdFormBuilder template + class, FormBuilderComponents, 12 `*-control`, 13 `*-attribute`, attribute-input/
-textarea/-input-number/-switch/-select/-expression/-template/-selection/-table/-parameter, group-attribute,
expression-builder, configure-validation, ExpressionQueryPipe, GetAttributes, i18n `vi`). CSS = toàn bộ styles
của SdFormBuilder (catalog chỉ chép phần nó dùng — 0 khai báo lệch) + styles các control. So bằng `fcmp` với
cấu hình đúng mục catalog: palette, canvas, panel thuộc tính **trùng toạ độ / màu / chữ**; còn lại là các
dòng dưới đây. `domcls`: khác đúng các chỗ ghi ở đây.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Chip "Có điều kiện" của item có `disabledWhenExpression` | catalog: c1 có biểu thức "Vô hiệu khi" trong panel nhưng KHÔNG có chip | có chip (`hasConditional()` của thư viện xét cả 4 biểu thức) | Catalog tự mâu thuẫn với template; theo thư viện |
| Nút thanh nổi khi item đang ẩn / chỉ xem | catalog in cố định `visibility` "Ẩn", `edit_off` "Chỉ xem" | `fb-icon-btn warning on` + `visibility_off` "Hiện" / "Bỏ chỉ xem" | Template thư viện; catalog dựng nút bằng một bảng tĩnh |
| Tooltip | `matTooltip` | `title` | Đúng catalog |
| Ô "Gợi ý" (attribute-textarea) | catalog `rows="2"` | 5 dòng (`rows = input(5)` của sd-textarea; attribute-textarea không truyền rows) | Theo thư viện — cùng tiền lệ `#c-form-generic` |
| `.T12R` / `.T14R` trong control (upload chỉ xem, checkbox) | catalog không khai → kế thừa 13px | tiện ích kit 12px / 14px (= sd-core) | Thiếu tiện ích là của trang catalog — cùng tiền lệ |
| `attribute-template` rỗng | thư viện để thẻ rỗng khi không có mẫu | chỉ dựng khi `SD_FORM_GENERIC_CONFIGURATION.form.templates` có mẫu đúng kiểu | Catalog không in thẻ; không khác hình |
| Ruột Material của ô thuộc tính | catalog thiếu `hint-wrapper`, có `div.mat-mdc-select-arrow` ẩn | DOM của `sd-input` / `sd-select` / `sd-textarea` / `sd-input-number` đã đồng bộ | Như dòng cùng tên ở mục `sd-form-render` |
| Font `.msi` | `'Material Symbols Rounded','Material Symbols Outlined'` (catalog có file Symbols Outlined cục bộ) | cùng khai báo; kit **nạp** bản tĩnh mặc định của Google (`css2?family=Material+Symbols+Outlined`, wght 400) một lần khi builder gắn vào trang | Kit không vendor font Symbols; offline thì icon hiện thành chữ. Thay quyết định cũ 2026-10-11 (đổi sang Material Icons Outlined) — Rule 4: icon trong `sd-*` theo catalog |
| Rule CSS không `::ng-deep` của builder nhắm phần tử trong component con | `.fb-icon-picker*`, `.fb-color-swatch*`, `.fb-children-list`, `.fb-child-row*`, `.fb-add-link*` (group-attribute / attribute-table) | **không chép** → nút icon của group là nút trơn, ô màu 0×0 (vẫn bấm được bằng JS), danh sách con không định dạng | Đóng gói Emulated: ở thư viện thật các rule đó KHÔNG ăn — mirror kết quả thật (cùng loại toolbar sd-document-builder không dính). Muốn dùng được chọn màu thì phải Builder quyết sửa ngược thư viện |
| CSS trong modal (Cấu hình cột, Cấu hình xác thực) | modal là overlay ngoài host → `.fb-section`, `.fb-expr`, `.msi` của builder không ăn | như thư viện: `details` trơn, icon `.msi` hiện thành chữ; chỉ `.c-builder` (expression-builder) và `.c-close-icon` (configure-validation) có CSS | Mirror kết quả thật |
| Kéo-thả | CDK DragDrop (`cdkDropListGroup`, placeholder, hoạt ảnh sắp chỗ) | tự dựng bằng pointer events: puck `.fb-drag-preview`, `.fb-shell--dragging`, `.is-drag-target`, nguồn mang `cdk-drag-placeholder`; thả palette → chèn trước dòng dưới con trỏ; kéo dòng → đổi thứ tự; kéo item → đổi chỗ trong dòng / `xuLyKeoCheo` sang dòng khác (≤ 12 cột, quá thì cảnh báo `row-overflow`); co dãn → `changeSizeControl` nguyên công thức | Không có CDK trong kit. Thả item vào dòng khác ở thư viện thật hay bị CDK chuyển rồi `#recountTabIndex` dựng lại từ components (mất tác dụng) — kit làm theo ý đồ "kéo chéo" |
| Nút huỷ (Thiết kế group, Xem thử) | "Hủy" (`core.component.form-builder.cancel`) | "Bỏ qua" | Rule 16 |
| Gửi ở Xem thử khi form thiếu ô bắt buộc | `getValidationMessages` trả `undefined` → thư viện vẫn báo "Submit success" (ô được đánh dấu lỗi) | y hệt | Hành vi thư viện |
| Xoá điều kiện cấp 2 trong trình dựng biểu thức | thư viện gọi `remove(conditionLv1.conditions, idxLv1)` — xoá nhầm theo chỉ số cấp 1 | xoá đúng điều kiện được bấm | Lỗi hiển nhiên của thư viện; ghi lại để khỏi tưởng là lệch |
| `build-queries` / `build-variables` (điều kiện truy vấn + gán biến của Select lấy từ API) · `sd-feel-expression` | có | **không dựng** | Catalog không có mẫu; cần cả hệ lazyValues/query của FormGenericService |
| `NumberUtilities.toISO` (Number ở chế độ chỉ xem) | `@sdcorejs/utils` (không có trong gói) | `toLocaleString('en-US')` của `Date.now()` | Đoán định dạng "ISO" = dấu phẩy ngăn nghìn; chỉ là chữ mẫu trên canvas |
| API | `[formGeneric]` · `(formGenericChange)` (catalog) — class thư viện KHÔNG có output này | `.formGeneric` · sự kiện `sd-form-generic-change { formGeneric }` (gộp 200ms) · `getForm()` / `getComponents()` / `getVariables()` · `select(id)` | Theo catalog + hàm public của class. Bỏ `mode="design\|preview"` cũ của kit (không có trong thư viện) → `setMode()` |
| Cấu hình dùng chung | token `SD_FORM_GENERIC_CONFIGURATION` | `window.SD_FORM_GENERIC_CONFIGURATION.form` (`templates`, `selections`, `tables`, `htmls`, `validation.functions`) | Không có DI |
| `sd-form-render` — `validations` kiểu `function` | `form.validation.functions[].validate({ entity })` | **nay dựng** (trước chỉ có `expression`) | Cần cho "Phương thức sẵn có" của Cấu hình xác thực |
| `sd-textarea size="sm"` | sd-core gộp textarea vào rule sm (`margin-top:2px;font-size:14px`) | **nay có** (trước thiếu → chữ lệch 8px) | Toàn kit, 0 trang khác dùng sm |

## `sd-form-render` (+ `sd-radio` nhóm) — ĐỒNG BỘ 2026-10-13 theo catalog `#c-form-generic` + mã thư viện

Nguồn đối chiếu: catalog `#c-form-generic` (3 mẫu, `css/components/form-generic.css`) + mã thư viện
`sd-angular-core-components-form-generic.mjs` (SdFormRender, LibItemComponent, lib-* , WhenExpressionPipe,
ComponentViewedPipe, SdFormatComponent, EvaluateExpression) + `sd-angular-core-forms-radio.mjs`.
Kit nay nhận **đúng schema thư viện** (`layout.columns`, `validate.*`, `values [{value,label}]`, `subtype`,
`columns` của table, `properties.*WhenExpression`). Đo `fcmp` (host `display:contents` → toạ độ tính từ `.row`):
mọi ô nhập trùng toạ độ / màu / chữ với catalog; `#c-radio` 8/8 mẫu trùng (chỉ khác thuộc tính host).

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Ruột Material của ô nhập | catalog "dựng lại khung outline bằng script nhỏ" — thiếu `mat-mdc-form-field-hint-wrapper`, `<mat-datepicker>`, lớp `mat-datepicker-input`; mũi tên select là `div.mat-mdc-select-arrow` ẩn | DOM đầy đủ như từng mục `#c-input` / `#c-select` / `#c-date` (đã đồng bộ trước) | Catalog tự ghi đây là bản mô phỏng; toạ độ khớp từng px |
| Số dòng `textarea` | DOM catalog `rows="3"` | 5 dòng (mặc định `rows = input(5)` của sd-textarea; `lib-textarea` KHÔNG truyền rows) | Theo thư viện — form cao hơn catalog 48px ở mẫu 1 |
| Bộ đếm `maxlength` | đoạn mã catalog khai `maxlength: 50` nhưng DOM không có bộ đếm | sd-input hiện `14/50` khi có `validate.maxlength` (template thư viện) | Đoạn mã là "trích"; trang thử bỏ maxlength |
| `T12R` / `T14R` trong form | `form-generic.css` KHÔNG khai → mô tả upload 14px/21px, nhãn xem 21px | giữ 12px/16px, 14px/20px của sd-core | Lớp tiện ích bị bỏ sót ở CSS mục demo — cùng quyết định với `.bg-white` của `#c-table` |
| Host thẻ control (`sd-input` …) | không thuộc tính | có `label` / `name` / `value` / `required` … | Web Component nhận input qua thuộc tính (như badge viết tay) |
| `sd-has-label` trên host chế độ xem | catalog chỉ `sd-viewed` | `sd-has-label sd-viewed` | Host binding thư viện `[class.sd-has-label]="!!label()"` |
| Ngày rỗng / không hợp lệ ở chế độ xem | — | `--` (EMPTY_STR) | ComponentViewedPipe |
| Biểu tượng tệp | nhãn màu PDF/XLSX (catalog tự ghi: thay ảnh data-URI) · `245,3KB` | ảnh như `#c-upload-file` · `245,30KB` | Catalog tự ghi là bản giản lược |
| Tên tệp | màu `--sd-primary` | `--sd-primary` trong `sd-form-render` (ngoài form vẫn xanh liên kết như `#c-upload-file`) | Theo từng mục |
| Nhãn nổi | không lề dưới (thấp hơn `#c-input` 1px) | `sd-form-render … .mdc-floating-label{margin-bottom:0}` | Theo mục |
| Nút × trong ô | `font 13.33px/normal` (mặc định `<button>`) · ô bắt buộc KHÔNG có × | y hệt; **sửa chung** sd-input / sd-input-number / sd-date / sd-datetime: `required` → không có × (`showClear()` thư viện) | Trước đây kit hiện × cả ô bắt buộc |
| Biến màu `--mat-form-field-*` / `--mat-radio-*` | khai trên `#c-form-generic` | khai trên host `sd-form-render` | Theo mục |
| `input` của radio trong form | font mặc định Arial 13.33px (không có reboot) | kế thừa Roboto 14px | Ô `opacity:0`, không nhìn thấy |
| Dạng radio trong form | rút gọn: `mat-primary`, không touch-target / ripple / `mdc-form-field`, không `id`/`for` | y hệt; bấm chữ vẫn chọn được (JS) | Theo mục; thuộc tính `value` của input giữ để chạy |
| Gắn cấu hình ↔ phần tử | — | thuộc tính JS `lib-item._fgComp` (DOM không thêm thuộc tính) | — |
| Nguồn tệp của upload | token `SD_UPLOAD_FILE_CONFIGURATION` (DI) | `window.SD_UPLOAD_FILE_CONFIGURATION = { upload, details }` (một object hoặc mảng có `key`) | Không có DI trong HTML tĩnh |
| `valuesKey` | `SD_FORM_GENERIC_CONFIGURATION.form.selections` | `window.SD_FORM_GENERIC_CONFIGURATION` (values / valuesKey+getValues; chưa có lazyValues, setVariables, query) | Đủ cho prototype |
| `variables` · `setVariables` (Subject) · `hyperlink` · side-drawer table | có | chưa dựng (setVariables của kit chỉ là object truyền vào hàm điều kiện cũ) | Catalog không có ví dụ |
| Cấu hình CŨ của kit | — | vẫn nhận (`columns`, `required`, `properties.items`, hàm điều kiện) | Cho trang cũ. `sd-form-builder` từ 2026-10-13 sinh đúng schema thư viện |
| `sd-label` | div trong có `style="display: flex; align-items: center; gap: 4px"` | **nay y hệt** (trước dùng lớp `d-flex align-items-center gap-4`) | Theo catalog |
| `sd-radio` nhóm | DOM Material + `radio.css` | **nay y hệt** (trước là `.c-radio-wrap` tự dựng); nút đơn cũ không `items` giữ nguyên | Theo catalog |
| `placeholder` của sd-radio nhóm | không có | vẫn có (`.c-radio-placeholder`) | Mở rộng cũ, chờ Builder quyết |

## `sd-history` (+ DOM `sd-badge`) — ĐỒNG BỘ 2026-10-13 theo catalog + mã thư viện

Nguồn đối chiếu: catalog `#c-history` (2 mẫu, `css/components/history.css`) + mã thư viện
(`sd-angular-core-components-history.mjs` — template, styles, pipe `viewDateTime`;
`sd-angular-core-components-badge.mjs` — template + computed class; `@sdcorejs/utils` isDate / toFormat).
So 2/2 mẫu: DOM (cả badge bên trong) + computed style **trùng 100%**. Badge: 32/32 mẫu `#c-badge` trùng DOM +
computed (harness dựng lại từ DOM catalog, cùng phông catalog); `#c-table`, `#c-import-excel` trùng DOM.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Ngày rỗng | thư viện `!value` → `--` (EMPTY_STR); catalog vẽ `<span class="date"></span>` cho mục "Hệ thống" | trống | Theo catalog (mốc chuẩn) |
| Ngày không hợp lệ | `--` | `--` | Theo thư viện |
| Chuỗi đã định dạng `HH:mm dd/MM/yyyy` | `isDate` trả false → `--` | giữ nguyên | Mở rộng của kit (docs cũ hứa nhận), không trang nào bị đổi |
| Host `<sd-badge>` badge tự sinh | trống thuộc tính (input Angular không phản chiếu) | trống — cấu hình qua `data-sd-cfg`, badge đọc rồi gỡ | Theo catalog |
| Host `<sd-badge>` viết tay trên trang | trống | giữ thuộc tính (`type`, `color`, `icon`…) | Web Component nhận input qua thuộc tính; gỡ thì mất khả năng đổi thuộc tính về sau |
| Badge bấm được | `[class.pointer]`, div `aria-hidden="true"`, KHÔNG role/tabindex | y hệt (**bỏ** role=button / tabindex / aria-label / Enter-Space kit tự thêm 2026-10-10) | Theo thư viện; cần bàn phím thì trang bọc `<button>` |
| Tooltip badge | `data-tip` (móc demo catalog) | `data-sd-tooltip` (cơ chế tooltip của kit) | Cùng hình matTooltip |
| Icon badge | `.material-icons` của Google Fonts (inline-block) | `sd-badge .c-material-icon{display:inline-block}` gỡ `inline-flex` của `.material-icons` kit | Theo catalog |
| **[ĐÃ THAY THẾ 2026-10-13 — `neutral` gỡ hẳn khỏi sd-badge]** Màu `neutral` | không có | quy về `secondary` (round/tag `c-secondary`, icon `c-black400`) | Bí danh cũ của kit; icon "Ngừng bán…" chuyển xám black400 đúng thư viện |
| `text-rendering` / phông trang | catalog `auto` + Roboto đóng gói | `html{text-rendering:optimizeLegibility}` + Google Fonts | Cấp trang (layout.css), không phải component — đo badge phải dùng phông catalog |

## `sd-import-excel` — ĐỒNG BỘ 2026-10-13, exceljs thật (Builder: *„Nhúng exceljs vào kit“*)

Nguồn đối chiếu: catalog `#c-import-excel` (3 mẫu + `js/components/import-excel.js`) + mã thư viện
(`sd-angular-core-components-import-excel.mjs`, `sd-angular-core-services-excel.mjs`, `@sdcorejs/utils`
BrowserUtilities / NumberUtilities / DateUtilities, chuỗi vi trong i18n). Kit dựng lại toàn bộ theo thư viện:
đọc .xlsx thật (exceljs 4.4.0, `design-system/vendor/exceljs/`, MIT), tệp mẫu 3 dòng có tô màu như
SdExcelService, luật kiểm từng cột (required · string min/max length · number min/max · bool · values +
checkValueInArray · date/datetime/time theo format · defaultValue · hidden · transform), validateItem /
validateItems / transform / limit / sheets, mat-paginator 50 dòng, mat-menu cột `array`, "Tải về" xuất file
kèm cột Thông báo, setValidation, khoá nút sau khi accept. So DOM + computed style 3 mẫu: trùng (v1 · v2 · v3),
tooltip lỗi đa dòng, panel menu trùng. Thử với file thật 60 dòng: đọc · đếm · phân trang · lọc · xuất · accept PASS.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Nút đếm có icon? | thư viện viết `icon="cached"` — KHÔNG phải input của sd-button → không có icon; catalog vẽ y vậy | y hệt (thuộc tính `icon` còn trên thẻ như DOM catalog) — **bản cũ của kit có icon (prefixIcon)** | Theo thư viện |
| Tooltip hai nút đếm cảnh báo / lỗi | ghi ngược ("có lỗi" ↔ "có cảnh báo") | y hệt | Lỗi của mốc chuẩn, catalog tự ghi |
| Nhãn paginator | "1 – 9 of 9" (MatPaginatorIntl tiếng Anh) | y hệt | Catalog tự ghi |
| `div.ie-tpl-spinner[hidden]` | catalog giữ sẵn trong DOM (móc demo) | chỉ có khi đang tải mẫu (`@if (isDownloadTemplate)`) | Theo thư viện |
| Lãi suất "7,0" | catalog gõ tay chuỗi | số 7.0 → "7" (NumberUtilities.toVN) | Theo thư viện; ô Excel chứa chữ "7,0" thì là lỗi "không phải số" |
| Chiều cao bảng | catalog cố định 290px để chụp | 50vh như thư viện | Catalog tự ghi |
| Tooltip | `data-tip` (móc demo catalog) | `data-sd-tooltip` + `kind="mat"` (cơ chế tooltip của kit) | Cùng hình matTooltip |
| Panel menu cột `array` | catalog đặt trong khung demo | `body > .cdk-overlay-container` như CDK | Catalog tự ghi panel thật ở body |
| Tên file mẫu / file xuất | thư viện truyền tên không đuôi (`Mau_import_khoan_vay`; xuất không có tên → `file_<id>`) | y hệt — trình duyệt tự thêm `.xlsx` theo MIME | Theo thư viện |
| Phông nút / paginator | catalog `Roboto` (đóng gói phông sẵn) | `Roboto, sans-serif` | Kit nạp Roboto từ Google Fonts — mở offline không rơi về chữ có chân. Đổi ở `sd-button` (mọi nơi) |
| `sd-badge` host | thư viện không khai display → inline | `sd-import-excel sd-badge{display:inline}`; ngoài ra kit giữ inline-block | Bỏ toàn cục thì xô lệch trang validation / read-page (đã thử) |
| `setData(items)` | không có | có (prototype không cần file) | Rule 18 ngoại lệ 3 — API cũ của kit |
| Sự kiện `sd-template-download` / `sd-upload` / `sd-download` / `sd-accept`, `counts` | không có | **gỡ** (nút nay chạy thật) | Rule 18; không trang nào dùng |
| Export 1 file | — | phải inline `vendor/exceljs/exceljs.min.js` (~950 KB) | Ghi ở `ai-instructions/export.md` |

Cùng đợt (dùng chung): `sd-button` khoá có `disabled="true"` như MatButton; dạng B có `mat-mdc-tooltip-trigger`
khi nút có tooltip; tooltip kiểu `mat` đa dòng (cao > 24px) căn trái như `mdc-tooltip--multiline`; `sd-badge`
không ép phông riêng (thừa hưởng như catalog).

## `sd-mini-editor` — ĐỒNG BỘ 2026-10-13, CKEditor 5 thật (Builder: *„Nhúng CKEditor 5 vào kit“*)

Nguồn đối chiếu: catalog `#c-mini-editor` (5 mẫu) + **mã thư viện** `fesm2022/sd-angular-core-components-mini-editor.mjs`
(template, editorConfig, onReady, styles) + `SdCKEditorStyles` (CSS). Kit chạy `ckeditor5` **48.0.0** thật
(`ClassicEditor`, `licenseKey: 'GPL'`), đóng gói esbuild IIFE ở `design-system/vendor/ckeditor5/` (global
`SdCKEditor5`, ~960 KB, kèm `LICENSE.md` + `COPYING.GPL`). CSS `core/styles/sd-ckeditor-styles.css` nay là
**nguyên văn** CSS thư viện (148 KB, 1044 rule) thay cho 134 rule trích từ catalog. Đo computed style mọi
phần tử (trừ ruột SVG) với 5 mẫu catalog: **kích thước host 123.3 / 73.3 / 73.3 / 154.3 / 73.3 trùng**,
toolbar · vùng soạn thảo · đoạn · danh sách trùng; panel mention 197px, mục 195×30.7, nền chọn
`--sd-primary` trùng. Lệch còn lại đều do CKEditor thật sinh ra:

| Chỗ | Catalog (mock tĩnh) | Kit (CKEditor thật) | Vì sao |
|---|---|---|---|
| Chữ nghiêng | `<em>` | `<i>` (CKEditor 5 Italic xuất `<i>`) | Hành vi CKEditor; hình y hệt |
| Danh sách | `<li>` trần | `<li data-list-item-id>` + `<span class="ck-list-bogus-paragraph">` trong vùng soạn thảo | Hành vi CKEditor (getData() vẫn ra `<li>` trần) |
| Icon toolbar | SVG vẽ lại gần đúng | SVG gốc của CKEditor | Catalog tự ghi "Icon nút vẽ lại gần đúng" |
| Panel gợi ý mention | `.ck-balloon-panel` có mũi tên, `ul.ck-mentions` là con trực tiếp, đặt tuyệt đối trong khung | gắn vào `body > .ck-body-wrapper`, bọc `ck-balloon-rotator`, không mũi tên, cạnh con trỏ | Catalog tự ghi panel thật nằm ở `body`; cấu trúc là của CKEditor |
| Chip mention ban đầu | `span.ck-custom-mention` ngay khi mở | y hệt — kit đăng ký converter **trước** `setContent` | Thư viện đăng ký **sau** `setContent` → trên app thật nội dung ban đầu có thể còn là `span.mention`; theo catalog |
| `getMentions()` | — | nguyên văn thư viện → luôn trả `[]` (duyệt `TextProxy` nên `is('$text')` sai; `id` đọc `data-user-id` không tồn tại) | Không sửa lỗi của mốc chuẩn; dùng `onMentionSelect` để gom người được nhắc |
| `detail.event` của `sd-focus` / `sd-blur` | thư viện đọc `evt.domEvent` → luôn `undefined` | kit đưa DOM event thật (`data.domEvent`) | Payload không hiện trên giao diện; giữ có ích cho prototype |
| Thẻ `<sd-ckeditor-styles>` | template thư viện có, catalog không vẽ | không chèn vào DOM; hàm nạp `<link id="sd-ckeditor-styles">` | Theo cây DOM catalog |
| Feed mention | dạng CKEditor `{ id: '@…', text }` | nhận cả dạng cũ của kit `{ id, name }` (tự đổi) | Ngoại lệ 3 Rule 18 |
| Thuộc tính rời `placeholder` / `maxHeight` | chỉ có trong `option` | vẫn đọc | Ngoại lệ 3 Rule 18 (markup cũ); `audit-kit-extras` báo `maxheight` là do đó |
| `showMentions()` / `hideMentions()` / `.content` cũ | không có | **gỡ** 2 method; `.content` giữ làm bí danh `.value` | Rule 18 |
| Export 1 file | — | phải inline `vendor/ckeditor5/ckeditor5.min.js` + CSS (~1,1 MB) | Ghi ở `ai-instructions/export.md` |

## `sd-modal` — ĐỒNG BỘ 2026-10-13 theo catalog + mã thư viện

Nguồn: catalog `#c-modal` + `fesm2022/sd-angular-core-components-modal.mjs` (template, `#resolveWidth`, cấu hình
MatDialog / MatBottomSheet) + `BrowserUtilities.isMobile` của `@sdcorejs/utils`. So 5 ví dụ catalog: **DOM
overlay trùng (bỏ móc demo), tên lớp từng thẻ trùng thứ tự; đặt cùng khung với catalog thì toạ độ / màu / chữ
trùng hết**. Còn lại: thuộc tính cấu hình trên thẻ `sd-button` (cách kit nhận input) và `60vw` thay `60%`.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Chỗ đặt overlay | thư viện: `body > .cdk-overlay-container` dùng chung; catalog: container trong khung demo | `.cdk-overlay-container` riêng **trong thẻ host** (`display:contents`, container `position:fixed` + z-index chung của kit) | Giữ sự kiện nổi qua `sd-modal` và `modal.querySelector()` của trang / SdConfirmService / sd-import-excel. Hệ quả: modal đặt trong vùng `display:none` (tab ẩn) hoặc trong khung có `transform` sẽ không hiện / bị neo theo khung — như bản cũ của kit |
| Hộp thoại hẹp hơn `width` trong catalog | `width="400px"` → mặt hộp 352px: luật khung demo `.vp .cdk-overlay-pane{max-width:calc(100% - 16px)!important}` + `max-width:inherit` của 3 tầng Material bóp mỗi tầng 16px | đúng `width` khai (400px) như app thật | Luật đó là của khung demo; đặt luật ấy vào harness thì kit trùng catalog từng px |
| `vw` của `width` | catalog quy ra `%` của khung (ghi rõ) | `vw` (thư viện) | |
| Móc demo `data-title` / `data-close` / `data-backdrop` / `data-ov` | có trong `#c-modal`, KHÔNG có trong `#c-import-excel` / `#c-upload-file` / thư viện | không có | Catalog tự mâu thuẫn → theo thư viện |
| Không có `title` | thư viện bỏ cả header (cả nút X) | y hệt — **bản cũ luôn vẽ header** | `SdConfirmService` nay mặc định title "Xác nhận" như `core.confirm.title` của thư viện |
| Footer | luôn vẽ `.d-flex.align-items-center.p-8` (kể cả rỗng) | y hệt — bản cũ bỏ footer khi không có slot | |
| `[sdHeader]` / `[sdFooter]` | thư viện có (nối sau sdHeaderRight / sdFooterRight); catalog `#c-import-excel` dùng `[sdFooter]`; API của `#c-modal` không liệt kê | có — nghĩa đúng thư viện | Không phải nghĩa cũ bị Builder gỡ 2026-10-12. `sd-import-excel` của kit đổi footer theo template thư viện (nút Tải lên `sdFooterLeft` màu info) |
| Esc | đóng khi `disableBackdropClose="false"`, chặn khi true (disableClose) | y hệt — bản cũ không bắt Esc | Chỉ modal trên cùng |
| Focus | autoFocus `first-tabbable` (dialog) / `dialog` (sheet), bẫy Tab, trả focus | y hệt (bẫy Tab dựng tay, không có `cdk-focus-trap-anchor`) | |
| `isMobile` | UA `/Mobi\|Android/` → bottom sheet khi không khai `view`; width trả thô | y hệt — **bản cũ: màn ≤768px thì `100%`** | |
| Bottom sheet `-large` | Material đổi lớp theo breakpoint | luôn `-large` | Catalog chỉ chụp `-large` (giữ quyết định 2026-10-12) |
| Animation mở / đóng, ripple, `id` của container / pane, `aria-labelledby` | Material có | không | Catalog ghi rõ không dựng; DOM catalog không có id |

## `sd-modal-resizable` — ĐỒNG BỘ 2026-10-13 theo catalog + mã thư viện

Nguồn: catalog `#c-modal-resizable` + `fesm2022/sd-angular-core-components-modal-resizable.mjs`
(template, logic `#arrangePanels`, styles). So 4 ví dụ catalog (5 panel): **DOM panel trùng, tên lớp /
toạ độ / màu / chữ trùng, `style="width…; right…"` và `data-width` trùng từng ký tự.** Còn lại chỉ là
thuộc tính cấu hình của thẻ `sd-button` (`type="link"`… — cách kit nhận input) và style inline của lớp
phủ loading (kit dùng lớp CSS cùng giá trị — xem mục SdLoadingService).

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| `position` của panel | thư viện `fixed`; catalog `absolute` trong khung demo (ghi rõ) | `fixed` | Theo thư viện như catalog chỉ dẫn |
| `id="I<uuid>"` trên panel | thư viện có (để `SdLoadingService.start('#id')`); catalog không vẽ | không có; loading gọi thẳng bằng phần tử | Theo DOM catalog |
| `data-act` trên nút / `sd-button` của ví dụ | catalog có (móc của script demo), thư viện không | có trên 3 nút thanh tiêu đề (`min`/`max`/`full`/`close`) | Theo DOM catalog; kit dùng để bắt sự kiện |
| `maximize()` | **bung lại từ thu nhỏ** (thư viện) | y hệt — **bản cũ của kit: `maximize()` = toàn màn hình** | Trang nào gọi `maximize()` để phóng toàn màn hình phải đổi sang `toggleMaximum()` (preview là trang duy nhất từng dùng) |
| Nút toàn màn hình khi đang toàn màn hình | `fullscreen_exit` + "Thoát toàn màn hình" | y hệt — bản cũ: `close_fullscreen` + "Toàn màn hình" | |
| Nội dung khi đóng | `@if (isOpened())` gỡ header / body / footer; sau 100ms `width:0;right:0` + `c-closed` | y hệt — bản cũ giữ nguyên nội dung, chỉ ẩn | |
| Đóng khi đang toàn màn hình | `isMaximum` không reset → mở lại vẫn toàn màn hình | y hệt | Hành vi thư viện |
| Xếp panel | trễ 200ms, duyệt MỌI `.modal-resizable` theo thứ tự DOM (cả panel toàn màn hình vẫn cộng bề rộng) | y hệt — bản cũ chỉ xếp panel đang mở, tức thì | |
| Footer khi không có `[sdFooter]` | vẫn vẽ `.modal-resizable__footer` rỗng (viền trên + 10px) | y hệt — bản cũ bỏ footer | |
| Lớp loading | `modal-resizable--loading` + lớp phủ SdLoadingService | y hệt — bản cũ: lớp `c-loading` không có hình | |
| `aria-label` trên nút | không có (chỉ `title`) | bỏ — bản cũ có | |
| `.modal-resizable__title > *` (ellipsis cho con) | thư viện có, catalog KHÔNG chép | không có | Theo catalog (span inline — luật không có tác dụng) |
| Event mở / đóng | không có output | `sd-open` / `sd-close` | Giữ của kit cho trang dùng addEventListener |

## `sd-operator` — ĐỒNG BỘ 2026-10-13 theo catalog + mã thư viện

Nguồn: catalog `#c-operator` + `fesm2022/sd-angular-core-components-operator.mjs` + bảng `OPERATORS`
của `@sdcorejs/utils` 1.1.4 (`npm pack`; 17 SVG trùng từng ký tự với kit) + `VI_MESSAGES`
`core.operator.*`. So 8 nút + 2 menu mở của catalog: **DOM trùng 100%, tên lớp / toạ độ / màu / chữ 0
lệch** (menu đo trong pane). `sd-query-bar` (fcmp 6 thanh) giữ nguyên như trước; `sd-query-builder`
DOM nút trùng catalog.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| DOM nút theo chỗ đặt | catalog **tự mâu thuẫn**: `#c-operator` vẽ đúng thư viện (3 lớp `c-op-trigger mat-mdc-menu-trigger mat-mdc-tooltip-trigger` + `aria-haspopup` + `aria-expanded` + `<mat-menu>`, tooltip matTooltip); `#c-query-bar` vẽ `button.c-op-trigger[title]` trần; `#c-query-builder` vẽ 3 lớp + `aria-haspopup` + `title` + `data-op`, không `aria-expanded` / `<mat-menu>` | vẽ theo **đúng mục catalog chứa nó** (`_variant()`: trong `sd-query-builder` / trong `sd-query-bar` hoặc pane popover của nó / còn lại) | "Không được khác catalog" — mỗi mục giữ 0 lệch. Trên app thật cả ba là cùng DOM thư viện |
| Tooltip | `matTooltip` (catalog vẽ sẵn một tooltip tĩnh trong khung hẹp 28px nên chữ "Bằng" xuống 2 dòng, 40×40) | node tooltip chung kiểu `mat` (`data-sd-tooltip-kind="mat"`, trễ 0) — 45×24, một dòng, cách nút 8px, cùng màu / chữ / bo góc | Khung hẹp là của trang demo; overlay CDK thật không bị bó. Thêm 4 thuộc tính `data-sd-tooltip*` trên nút |
| `[operators]` mặc định | `input([])` → menu rỗng | `[]` — **bản cũ của kit mặc định đủ 17 mã** | Trang nào bỏ trống `operators` nay ra menu rỗng (sd-query-bar / sd-query-builder luôn truyền) |
| `autoId` | `[attr.data-autoId]` trên nút, nguyên giá trị | y hệt — **bản cũ gắn `operator-{autoId}` lên host** | Test E2E bám vào |
| `data-value` trên dòng menu, `data-model` trên host | catalog có (thư viện không) | có | Theo DOM catalog |
| Lớp focus của dòng | FocusKeyManager: mở bằng chuột → `cdk-mouse-focused` (không tô); bàn phím / `open()` → `cdk-keyboard-focused` / `cdk-program-focused` (tô `rgba(0,0,0,.12)`) | bàn phím / program y hệt; mở bằng chuột focus mục đầu nhưng không gắn lớp | Ảnh chụp catalog không có lớp nào trên dòng |
| Gõ chữ để nhảy (typeahead), `aria-controls`, id panel | có trong mat-menu | không | Catalog không vẽ; ít dùng |
| Esc khi menu nằm trong popover sd-query-bar | menu lồng: chỉ đóng menu | y hệt (chặn sự kiện để popover không commit) | |

## `sd-org-chart` — ĐỒNG BỘ 2026-10-13 theo catalog + mã thư viện

Nguồn: catalog `#c-org-chart` + `fesm2022/sd-angular-core-components-org-chart.mjs` (template, logic,
styles — styles thư viện trùng 1:1 bundle CSS của catalog). So 3 ví dụ catalog: **DOM trùng 100%,
tên lớp / toạ độ / màu / chữ 0 lệch, 48 đường nối `:before`/`:after` 0 lệch.** Trước đợt này lệch
duy nhất là font nút thu gọn (Arial 13.33px của UA thay vì Roboto 14px) — thiếu luật reboot
`sd-org-chart button{font…:inherit}` của catalog.

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Nhánh đang thu gọn | thư viện **gỡ hẳn** `ul.sd-org-chart__children`; catalog giữ lại kèm `hidden` (ghi chú catalog nói rõ) | giữ `<ul … hidden>` | Theo DOM catalog; nhìn như nhau |
| `[itemTemplate]` / `sdOrgChartItemDef` | `TemplateRef` của Angular | property `itemTemplate = function (ctx) → HTML`, `ctx` y hệt; `data-sd-org-toggle` thay cho gọi `ctx.toggle()` | Web Component không có ng-template; cùng quy ước `selectedTemplate` của sd-select |
| `option.collapsible = false` nhưng input `collapsible` vẫn true | thư viện vẫn VẼ nút (template xét `collapsible()` input) nhưng bấm không làm gì, mọi nhánh mở | y hệt | Hành vi thư viện |
| Trạng thái mở / đóng khi gán items mới | giữ (signal `#expandedState` không reset) | y hệt — **bản cũ của kit xoá trạng thái** | |
| `option.onToggle` | `({ item, expanded })` | y hệt — **bản cũ gọi `(id, expanded)`** | |
| autoId | tiền tố `components-org-chart-`, `option.autoId` thắng `autoId`; `data-autoid` cho node / image / title / description / toggle | y hệt — **bản cũ dùng tiền tố `org-chart-`, không gắn cho thẻ con** | Test E2E bám vào |
| `aria-label` nút | "Collapse children" / "Expand children" (tiếng Anh, không qua i18n) | y hệt | Nguyên văn thư viện |
| Event `sd-toggle` | không có (thư viện chỉ có callback) | có, `{ item, id, expanded }` | Kebab event kit thêm cho trang dùng addEventListener |
| `toggle(id)` · `isExpanded(id)` | `toggle(item, event)` / `isExpanded(item)` | nhận cả item lẫn id | Tiện gọi từ trang |

## `sd-preview-image` — ĐỒNG BỘ 2026-10-13 theo catalog + mã thư viện

Nguồn đối chiếu: catalog `#c-preview-image` + **mã thật của thư viện** (`fesm2022/sd-angular-core-components-preview.mjs`
dòng 13–660: template, logic, mặc định; chuỗi VI `core.component.preview-image.*`). So 4 ví dụ catalog
(mặc định dark · light + thumbnail phải · rỗng · lỗi tải ảnh): **DOM (bỏ `src` ảnh) trùng 100%, tên lớp
từng thẻ trùng thứ tự, toạ độ / màu / chữ trùng — 0 dòng lệch.**

| Chỗ | Catalog / thư viện | Kit | Vì sao |
|---|---|---|---|
| Toolbar khi ảnh đang xem bị lỗi | thư viện VẪN vẽ (chỉ xét `stage === 'ready'`); catalog KHÔNG vẽ | **không vẽ** | Theo catalog |
| Dung lượng ở header khi ảnh lỗi | thư viện `size: 0` (ẩn dòng phụ); catalog hiện `844.0 KB` | hiện `size` khai sẵn | Theo catalog. Kiểu item catalog ghi `{ url, name, size?, caption? }`; thư viện bỏ `size` của object |
| `id="sd-preview-thumb-N"` trên thumbnail | thư viện có (trùng id khi nhiều viewer / trang); catalog thay bằng `data-i="N"` | `data-i="N"` | Theo DOM catalog; cuộn tới thumbnail tìm theo `data-i` |
| `fetch` URL ảnh | `fetch` → blob → `size` thật; hỏng → bản ghi lỗi | y hệt + **bước dự phòng**: `fetch` hỏng thì thử `<img>`; hiện được thì dùng URL gốc (không có dung lượng) | Trang mở bằng `file://` bị Chrome chặn `fetch` ảnh cục bộ — không có bước này mọi ảnh demo đều "Không tải được ảnh" |
| Esc | thư viện không bắt Esc | y hệt — **bản cũ của kit phát `sd-close` khi Esc** | Trang nào dựa vào Esc để đóng modal phải tự lo; `requestClose()` là cách phát `sd-close` |
| Zoom | bước 0.1 (25%–400%), lăn ×1.1/×0.9, nhấp đúp 200% ↔ vừa khung | y hệt — **bản cũ: bước 25%** | |
| `zoomable="false"` | chỉ ẩn cụm − % +; nút "Vừa khung" (không có `title`) và vạch ngăn trước "Tải xuống" luôn còn | y hệt — bản cũ ẩn cả "Vừa khung" | |
| Nút toàn màn hình | nhãn luôn "Toàn màn hình", chỉ đổi icon `fullscreen_exit` | y hệt — bản cũ đổi nhãn "Thoát toàn màn hình" | |
| `dots` | chấm và toolbar cùng `bottom:24px`, toolbar vẽ sau nên **đè lên chấm** | y hệt | Hành vi thư viện; trang preview tắt toolbar ở ví dụ `dots` |
| aria-label của chấm | "Ảnh tiếp theo" trên MỌI chấm | y hệt | Nguyên văn template thư viện |
| `title` | chỉ hiện khi KHÔNG có ảnh (header `--simple`) | y hệt — bản cũ hiện cả khi có ảnh | |
| Trạng thái "Đang tải ảnh..." | stage `loading` lúc đang `fetch` | y hệt | |
| Host tự focus sau lần vẽ đầu | `afterNextRender → focus({ preventScroll: true })` | y hệt | Nhiều viewer / trang: viewer sau cùng giữ focus |
| `detail` của `sd-active-index-change` | Angular phát số trần | `{ activeIndex }` | Giữ dạng cũ của kit |
| Setter `activeIndex` | không có (chỉ `startIndex`) | có — kẹp biên, không phát sự kiện | Tiện ích cũ của kit (2026-10-08), giữ để không vỡ trang |
| `src` | không có | bí danh một URL | Ngoại lệ 3 Rule 18 |
| `data-autoid` trên host | không có | có | Quy ước kit-wide của `sd-autoid-inspector` |

## `sd-query-bar` — rà soát `#c-query-bar` 2026-10-13

Đo 6 thanh của catalog (popover mặc định · chip popover mở · field picker mở · inline · comfortable +
showOperatorOnChip + OR · bộ lọc đã lưu) **và 3 popup** (`.c-chip-popover` number BETWEEN,
`.c-field-picker-menu`, `.c-saved-filters-menu`): **mọi khối trùng toạ độ, màu, viền, cỡ / trọng số /
line-height chữ** (6 thanh: 0 lệch / 336 mục; 3 popup: 0 lệch / 132 mục). Cây DOM (tag + class +
`disabled`/`title`/`size`/`role`) trùng hệt, trừ các chỗ dưới.

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Vị trí 3 popup~~ **ĐÃ SỬA 2026-10-13 (lượt 2)** | Overlay CDK trong `cdk-overlay-container` | Kit nay dựng `body > div.cdk-overlay-container > div.cdk-overlay-pane > .mat-mdc-menu-panel` — panel nằm NGOÀI thẻ host như catalog; pane mang thêm `data-sd-overlay="query-bar"` làm móc CSS | Rule 18 ngoại lệ 1 (thuộc tính HTML). Mọi rule của thanh viết `:is(sd-query-bar, :where(.cdk-overlay-pane[data-sd-overlay="query-bar"]))` — giữ nguyên độ ưu tiên cũ |
| ~~`sd-input-number` trong popover BETWEEN~~ **ĐÃ SỬA 2026-10-13 (lượt 2)** | `mat-form-field` đầy đủ | Kit nay in đúng DOM Material — xem mục `sd-input-number` đồng bộ 2026-10-13. Còn khác: catalog bản popover có lớp `mat-form-field-animations-enabled`, KHÔNG có lớp `ng-*` và KHÔNG có `subscript-wrapper`; bản `#c-input-number` thì ngược lại (có `ng-*`, có subscript, không animations) | Hai mục catalog chụp DOM khác nhau; kit theo mục gốc `#c-input-number`. Nút × trong popover cỡ chữ 13.33px (UA) ở catalog, 16px ở kit (reboot của `#c-input-number`) — icon 16px cố định nên không đổi hình |
| Thân popover của string / values / boolean / date / lazy-values, toán tử NULL | catalog CHỈ vẽ popover cho number BETWEEN | kit tự dựng: `sd-input`, danh sách `sd-checkbox`, `sd-radio`, `sd-date` / `sd-datetime`, ô tìm + danh sách (lazy) | Không có hình để đối chiếu; dùng component kit sẵn có. Header (icon · tên · `sd-operator`) dùng chung đúng mẫu catalog |
| `disabled` trên thẻ `sd-operator` | Angular truyền input, thẻ host không mang attribute | host mang `disabled` | Cách kit nhận input của Web Component (Rule 18 ngoại lệ 1 — thuộc tính HTML). Nút bên trong `c-op-trigger[disabled]` giống hệt |
| `aria-label` tiếng Việt ("Gỡ bộ lọc …", "Chỉnh bộ lọc …") | `aria-label="Remove filter"` / không có | tiếng Việt | Rule 9 |
| Ô nhập seamless khi gõ | — | thêm `data-qb-*` | móc sự kiện của kit; không đổi hình |

Đã sửa vòng này: khung tìm 220 → **224px** (ô nhập dùng font UA Arial + đệm `1px 2px` như catalog — kit
có reset `*{padding:0}` nên trả lại đệm UA); mọi `<button>` trong thanh lấy lại đệm UA `1px 6px` (× của
chip seamless/token co 13px); chip **inactive không có nút xoá**; toán tử trên chip (`showOperatorOnChip`)
và toán tử cố định của chip boolean là `sd-operator` **disabled**; chip inline: `size` = `max(2, độ dài)`,
số định dạng vi-VN; chip values bọc `sd-select.sd-bare.sd-viewed` thật (bỏ lệch cũ); chip đang dựng không
tính vào "Xóa tất cả (N)"; `sd-operator` chỉ có `.c-op-menu` trong DOM khi đang mở; token
`--mat-sys-label-large-*` cho chữ menu (14px / 20px / 500); `aria-expanded` trên chip / nút "+" đang mở;
ripple `.mat-mdc-menu-ripple` trong mỗi dòng menu; khoá localStorage `sd-query-bar:savedFilters:<key>`
(đọc + chuyển khoá cũ); chọn bộ lọc đã lưu → `sd-apply`; lưu xong menu đóng. **Lỗi thật đã sửa:** bấm
chip không mở được popover (render lại làm `e.target` rời cây → bộ bắt "bấm ra ngoài" đóng ngay); Esc
không commit số đang gõ dở; đổi toán tử rời BETWEEN để lại data `{from,to}`. Bỏ `data-popover-open` trên
host (catalog không có).

## `sd-query-builder` — rà soát `#c-query-builder` 2026-10-13

Đo 7 query-builder của 4 mẫu catalog (nhóm lồng · so với trường + menu "+" mở · rỗng / điều kiện
mới · view có giá trị / view rỗng / disabled): **mọi khối `qb-*`, ô chọn, ô nhập, toán tử, nút, đường
nhánh trùng toạ độ, màu, viền, cỡ chữ**. Chụp so từng mẫu: chỉ khác khử răng cưa của chữ.

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Chữ giá trị của ô chọn thường / ô số | `div.sd-trigger-text` (chữ) / `input` | `input.sd-trigger-text` readonly | Cách dựng chung của `sd-select` kit (đã ghi). Cùng toạ độ, cùng chữ |
| Chọn nhiều ở ô đã chọn có mẫu | — | `selectedTemplate` chỉ áp cho chọn ĐƠN | Mọi ô có mẫu trong catalog đều chọn đơn |
| Icon "Ngày cụ thể" (`event`) | catalog chỉ in "Tương đối" (`history`) | `event` | Lựa chọn của kit — cùng họ icon ngày của catalog |
| Panel của ô chọn trường | catalog không mở panel | panel chỉ hiện nhãn (chưa có icon) | `sdItemDef` chưa mirror; catalog không có hình panel để đối chiếu |

Đã sửa vòng này: nút dùng font trang + đệm `1px 6px` của `.qb-btn` (catalog reboot); ô chọn rộng
đúng `min-width` (170 / 140 / 132 / 160 / 110px, chữ dài cắt "…") thay vì 224px; ô có icon cao 36px;
`sd-operator` là `inline` (catalog không khai `display`) → cao 30px trong hàng; `disabled` không còn
truyền xuống ô chọn/ô nhập (catalog chỉ khoá nút, × của ô chọn `disabled`); dữ liệu preview đúng
catalog (VCB/BIDV, "Đã phê duyệt", "Chờ giải ngân"). Gỡ (Rule 18): `addRule` / `addGroup` / `removeAt`.

## `sd-quick-action` — rà soát `#c-quick-action` 2026-10-13

Trùng toạ độ cả hai mẫu, không sửa component. Chỉ còn hai chỗ đã ghi ở nơi khác: `position:fixed`
(xem bảng "lệch có chủ ý" bên dưới — catalog tự ghi chú) và icon `check` đặc trong demo catalog so với
`#c-button` viền (xem mục "Icon trong component"). Thuộc tính `data-qa` trên thanh của catalog là móc
JS của trang demo (nút bật/tắt), không phải của component — kit không chép.

## `sd-section` — rà soát `#c-section` 2026-10-12

Builder (cùng ngày): *"Không được khác Core UI catalog, làm giống y hệt"*, rồi *"Chỗ khác catalog thì
làm giống catalog đi"*. Lượt 2 + 3 đã xoá mọi chỗ lệch: margin trên component, chữ giá trị mặc định 500,
chevron outlined và thẻ `<span>` (nay `<mat-icon>` đủ lớp/thuộc tính như catalog), role/tabindex bàn
phím, lớp `.c-section-collapsed`, `avatar`, bí danh `slot="header-right"` / `slot="header-left"`. Đo 5 mẫu:
toạ độ, màu, lớp CSS, style nội tuyến, thẻ + lớp + font của từng icon trùng hết. Chỉ còn — đều không đổi hình:

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Lớp móc thêm | — | `c-section-wrap` · `c-section-header` · `c-section-header-left/right/text` · `c-section-body` · `c-collapsable` · `c-collapse-toggle` · `c-item-label/value` | Đứng **cạnh** đủ lớp của catalog; CSS pattern, `shell.js` và prototype bám vào |
| Khoảng 16px giữa các section trên trang | component không có margin; trang demo xếp bằng `gap` | component không có margin; bố cục trang kit (`page-patterns.css`) cho 16px | Bố cục trang, không phải component. Chụp so 97 trang: không trang nào xê dịch |
| `collapsable` | còn nhận, deprecated | còn nhận | Đúng catalog |
| Bấm nút trong `[sdHeaderRight]` | không ghi | không làm gập section | Catalog không nói — giữ như kit |

Đã gỡ (Rule 18): `field` của `sd-section-item`, `avatar`, bí danh slot. Prototype `cam-nang-phan-quyen`
đã sửa theo (5 trang). Đã thêm theo `[(collapsed)]`: `el.collapsed`, sự kiện `sd-collapsed-change`.
Hệ quả thấy được: giá trị `sd-section-item` chữ trần nay **không đậm** (kế thừa trang) — muốn đậm thì
bọc `span.T14M`; bàn phím không còn Tab tới header để gập/mở.

## `sd-side-drawer` — rà soát `#c-side-drawer` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Thẻ host | `.sd-side-drawer` CHÍNH là tấm trượt | host `<sd-side-drawer>` là lớp phủ fixed; tấm trượt là `div.sd-side-drawer` (thêm lớp cũ `sd-side-drawer-panel`) | Web Component cần một host; DOM bên trong theo catalog, toạ độ trùng |
| Icon × | `mat-icon.material-icons` | `material-icons-outlined` | Rule 4 (glyph giống hệt) |
| `aria-label` nút × | "Close" | "Đóng" | Rule 9 — tiếng Việt |
| Bí danh `slot="header-left/right"`, `slot="footer"` | không có | vẫn nhận; `slot="footer"` được căn phải sẵn | Ngoại lệ 3 — 3 trang prototype đang dùng |
| `.mb-4` / `.mb-12` trong `.side-drawer-body-custom` | 4px / 12px | thu hẹp phạm vi vào lớp đó | Thang `--space-*` của kit: `.mb-4` toàn cục = 16px |

## `sd-stepper` — đo lại `#c-stepper` 2026-10-12 (font catalog) **[ĐÃ THAY THẾ 2026-10-14 — xem mục "sd-stepper — theo @sdcorejs/angular 22.3.1"]**

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Icon `create` / `done` trong vòng tròn, icon cạnh nhãn~~ **ĐÃ ĐỔI 2026-10-12** | `mat-icon.material-icons` (đặc) | `<mat-icon>` đặc, đủ lớp như catalog | Builder: *"Chỗ khác catalog thì làm giống catalog đi"* — ngoại lệ Rule 4 |
| `.mat-step-optional` | khối con TRONG `.mat-step-label` (rộng bằng nhãn) | khối anh em của nhãn trong `.sd-stepper__step-text` | Chữ cùng chỗ/cỡ/màu; chỉ khác bề ngang hộp |
| Cấu trúc DOM | `mat-step-header` / `.mat-step-icon` / `.mat-stepper-horizontal-line` | `.sd-stepper__step` / `.sd-stepper__circle` / `.sd-stepper__connector` | Đã ghi; toạ độ trùng |
| `stepControl` | FormGroup | `state="completed"` | Đã ghi |

Đã gỡ (Rule 18): `autoId`, method `goTo()`. Đã đổi theo catalog: chữ "Optional", `state="error"` không hiển thị, bấm cả header để chuyển.

## `sd-tab-group` — đo lại `#c-tab` 2026-10-12 (lượt 2, font catalog)

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Viên `pills` đang chọn khi rê chuột | nền chuyển sang `--sd-tab-badge-bg` (nhạt), chữ vẫn trắng, phủ đen 12% — do luật hover (4 lớp) thắng luật active (3 lớp) trong CSS thật | Kit chép đúng kết quả | Độ tương phản chữ trắng trên nền nhạt kém — **đáng Builder xem lại**, nhưng là hành vi thật của Core |
| Icon tab (`info`, `attach_file`, `description`…) và × | `mat-icon.material-icons` (đặc) | `material-icons-outlined` | Rule 4 |
| Gạch chân | `border-top` của `.mdc-tab-indicator__content` | `div.sd-tab-indicator` | Đã ghi; nay đo lại sau khi webfont tải xong → trùng |

## `sd-table` — rà soát `#c-table` 2026-10-12 (đợt dựng lại)

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Lệnh trên dòng hiện mấy nút | `[view, edit, more(children)]` → đúng 2 nút: `visibility` + `more_vert` „Thao tác khác“ | Quy tắc suy từ DOM đó: lệnh đầu (type normal) là nút, còn lại (kể cả con của `children`) vào menu | Catalog chỉ có một ví dụ; nếu bản thật có quy tắc khác (vd tối đa N nút) thì sửa `_commandList` |
| Menu „Thao tác khác“ | catalog ghi „panel select/menu … không dựng“ | Giữ HÌNH `.c-table-menu-dropdown` cũ của kit; từ 2026-10-14 nó chỉ có khi mở, dựng ở overlay `.cdk-overlay-pane.sd-table-pane` (đóng thì ô lệnh chỉ còn nút như catalog) | Catalog im lặng về hình menu |
| ~~Mũi tên sắp xếp~~ **ĐÃ ĐỔI 2026-10-14** **[ĐÃ THAY THẾ 2026-10-30 — sd-table theo 22.2.14, xem mục „sd-table — theo @sdcorejs/angular 22.2.14“]** | `background-image` SVG #7A7A7A 16px | nay chép nguyên luật catalog (`.mat-sort-header[aria-sort=…]`), bỏ glyph `span.c-sort-ind` | Rule 4 (phạm vi): icon bên trong `sd-*` theo đúng catalog |
| Cột canh phải **[ĐÃ THAY THẾ 2026-10-30 — sd-table theo 22.2.14, xem mục „sd-table — theo @sdcorejs/angular 22.2.14“]** | `div.c-header-title.justify-content-end.text-right` — KHÔNG có `.mat-sort-header` → không mũi tên dù `sortable` | Kit theo đúng DOM: không vẽ mũi tên; bấm vẫn sắp xếp (container có `tabindex=0` như catalog) | Chép nguyên DOM catalog |
| Icon lệnh / nút chân bảng / ‹ › | `material-icons` (đặc) / SVG | `material-icons-outlined` | Rule 4 |
| Giờ trong cột datetime | `span.text-black400` — nhưng bundle `#c-table` KHÔNG khai `.text-black400` nên catalog vẽ chữ đen | Kit tô xám theo nghĩa lớp của sd-core | Theo DOM class, không theo thiếu sót của bundle demo |
| Phân trang khi bảng rỗng | DOM gắn `d-none`, bundle không khai `.d-none` → vẫn hiện | Kit ẩn | Như trên |
| Nút chân bảng khi rỗng | „Tải lại“ khoá, „Export“ bị gỡ | Kit làm y vậy | Chép nguyên kết quả catalog (lạ nhưng đúng DOM) |
| **[ĐÃ THEO CATALOG 2026-10-13 — markup `mat-spinner` nguyên văn, xem mục `sd-button — DOM theo mục catalog`]** Spinner 100px | `mat-spinner` SVG | vòng CSS 100px nét 10px primary | Kit không có MDC |
| Chế độ server | `items(filter, paging)` | Kit gọi với `filter` = ô lọc + `orderBy`/`orderDirection`, `paging` = `{page:1,pageSize}` — chưa đổi trang thật | Chuyển trang ‹ › chưa dựng (catalog demo cũng tĩnh) |
| Số mặc định | „kiểu number mặc định hiện 2 số lẻ“ | Đổi mặc định sang 2 số lẻ; đã thêm `option.precision: 0` cho 27 cột số đếm/tiền có sẵn (kể cả 2 trang prototype cam-nang-phan-quyen) để giữ hình cũ | Theo catalog, không làm vỡ trang đang có |
| Cột `type: action / menu / raw / link / status / boolean`, `addable` | không có trong catalog | Giữ | Đang dùng ở nhiều trang; catalog dùng `commands` / `useBadge` |

## `sd-upload-file` — rà soát `#c-upload-file` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Nút xoá / phóng to / ô „+N“ | `mat-icon` (nút xoá là `mat-icon-button`); ô „+N“ là `div` | `button` / `div[role=button][tabindex=0]` bọc icon | Rule 9 — bấm được bằng bàn phím; số đo trùng catalog |
| Ô tải lên | `aria-hidden="true"`, không nhận focus | `role="button" tabindex="0"` + `aria-label` | Rule 9 (đã có từ trước) |
| Icon close · info_outline | `material-icons` (đặc) | `material-icons-outlined` | Rule 4 — hai glyph này giống hệt nhau ở hai bộ |
| **[ĐÃ THEO CATALOG 2026-10-13 — markup `mat-spinner` nguyên văn, xem mục `sd-button — DOM theo mục catalog`]** Spinner đang tải | `mat-spinner` SVG, vòng cung co giãn | vòng CSS 18px viền 2px primary, hở một góc (giống `sd-button .c-spinner`) | Kit không có MDC; khung, vị trí, màu, nét trùng |
| Modal „Xem ảnh“ | `cdk-overlay`, demo cố định gallery 360px | `sd-modal` 60vw, gallery 60vh như bản gốc | Catalog ghi „chiều cao gốc 60vh được cố định 360px“ |
| Ảnh lỗi / đang tải trong modal | catalog không minh hoạ | hiện như tài liệu (icon file + tên + „Tải file“) | Catalog im lặng — chọn đường hiển thị sẵn có, không vẽ thêm |
| `scaleToPixel` · kéo-thả · `upload()` / `details` thật | catalog ghi „không chạy“ | nhận thuộc tính, không nén ảnh; adapter cục bộ | Giữ như trước |
| Màu chữ tên tệp trong modal | `#212529` của khung demo | `#212121` | Lệch màu thân trang đã ghi |
| `name` · `form` | có | `name` nhận; `form` không có tác dụng | Ngoại lệ 1 / Reactive Forms (đã ghi) |

Đã gỡ (Rule 18, catalog không có): `autoId`, `maxWidth`, `maxHeight`, `imageValidator`, `getFiles()`;
CSS `.sd-upload-desc`, `.text-secondary` riêng, khối mobile 44px, `.c-uploading`, `.c-drag-placeholder`, `.c-img-eror`.

## `sd-view` — rà soát `#c-view` 2026-10-12 (khớp, không sửa)

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| `labelTemplate` · `valueTemplate` · `#sdLabel` · `#sdValue` · `selectedItems` | template Angular + context | con mang `[sdLabel]` / `[sdValue]` (hoặc nội dung bất kỳ) thay dòng tương ứng | Ngoại lệ 2 — HTML không truyền được template; `selectedItems` chỉ là context của template nên không có tương đương |
| `hyperlink` | link nội bộ đi qua Router, link http mở tab mới (theo mô tả; DOM chụp không có `target`) | `href` thường; link http có `target="_blank" rel="noopener"` | Prototype tĩnh không có Router; hành vi tab mới theo đúng mô tả catalog |
| `autoId` | không có trong API | có | Nhóm `autoId` gỡ ở lượt dọn chung |
| Host | demo đặt trong lưới → bị blockify thành `block` | không khai display | Không có luật CSS nào của component; đặt trong lưới / flex thì ra như nhau |

## `sd-autocomplete` — rà soát `#c-autocomplete` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| `[addable]` · `(sdAdd)` | có trong API, **không có ví dụ** | không dựng | Chỉ có tên — catalog không ghi trông ra sao (cùng nguyên tắc „catalog im lặng thì không tự thêm“) |
| `sdItemDef` · `sdViewDef` · `[form]` | có | không dựng | Template / Reactive Forms (đã ghi từ trước) |
| Panel | nằm trong `cdk-overlay-container` ở `body` | con của host, định vị tuyệt đối | Đã ghi từ trước; toạ độ trùng |
| Dòng bị khoá | `opacity:.38` trên chữ | `opacity:.38` trên cả dòng | Dòng không có nền → nhìn như nhau |
| `inlineError` · `autoId` · `name` | không có trong API | có | `inlineError` / `autoId` gỡ ở lượt dọn chung; `name` ngoại lệ 1 |
| Trạng thái loading (`mat-spinner`) | catalog ghi „không dựng“ | không có | — |

## `sd-checkbox` — rà soát `#c-checkbox` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Host | không có luật host (đo ra `block` vì demo nằm trong ô flex) | `inline-block` | Trong ô flex hai bên như nhau; host inline thì `mb-*` đặt trên sd-checkbox mất tác dụng; đổi sang block thì các checkbox xếp cạnh nhau trong prototype (`.mp-row-content`…) sẽ xuống dòng |
| Ô "chọn một phần" (indeterminate) | `mat-checkbox` thuần, màu indigo #3f51b5 | không có trên `sd-checkbox` (đã gỡ) | Rule 18. `sd-table` tự dựng ô chọn tất cả. Nếu Builder cần ô tri-state rời thì phải chốt dựng gì |
| ~~Dòng lỗi~~ **ĐÃ SỬA 2026-10-14** | `mat-error` có khoảng trắng hai đầu | nay đúng `mat-error` của catalog | Đổi sang DOM Material — đo lại trùng từng nút |
| `[form]` | có | không dựng | Cơ chế Reactive Forms |
| `sd-change` | `(sdChange)` | `{ checked, value }` | `value` là attribute HTML của ô |
| DOM (2026-10-14) | `mat-checkbox` Material | **nay đúng `mat-checkbox`** (DOM + 67 luật CSS nguyên văn) — 13/13 mẫu khớp cấu trúc + style | Builder: *„Checkbox và switch, vì dùng ở rất nhiều trang“* |
| `data-disabled` / `data-empty` / `data-value` | template thư viện CÓ (trên `mat-checkbox`); bản chụp catalog KHÔNG có | **không vẽ** (trước: vẽ trên `input` — sai chỗ) | Theo catalog. `data-autoid` vẫn có (trên `mat-checkbox`, như thư viện) khi khai `autoId`. Builder cần các data-* này cho kiểm thử tự động thì nói — thêm lại đúng chỗ |
| ~~Ô chọn trong `sd-table`~~ **ĐÃ SỬA 2026-10-14** | `mat-checkbox` thuần (`c-selection px-8 mat-primary`) | nay đúng như vậy (móc `data-sel-row` / `data-sel-all`, `aria-label` Rule 9) | — |

## `sd-chip` — rà soát `#c-chip` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Icon × trên chip~~ **ĐÃ ĐỔI 2026-10-12** | `mat-icon.material-icons` `cancel` (đặc) | `material-icons` đặc như catalog | Builder chốt dùng icon filled — ngoại lệ Rule 4 ghi trong AGENTS.md |
| `[(model)]` | mảng | attribute `value` nối bằng dấu phẩy + property mảng | Ngoại lệ 2 |
| Ô nhập ở hàng chip (disabled) | cao 32px (giãn theo hàng) | 24px | Ô trong suốt, không thấy được |
| Cỡ sm / lg | catalog không có ví dụ | giữ đệm dọc cũ; chiều ngang theo md | Không có số đo |
| `autoId` · `name` | không có trong API | có | `autoId` chờ Builder; `name` ngoại lệ 1 |
| Nút × khi disabled ở `sd-chip-calendar` | catalog `#c-chip-calendar` **không ghi** ẩn nút × khi disabled (không có ví dụ, không có luật CSS nào) | giữ nguyên — vẫn hiện × | **Builder chốt 2026-10-12: “mọi thứ tuân theo Core UI”** — catalog không ghi thì kit không tự thêm hành vi, không suy từ `sd-chip`. Đóng câu hỏi |

## `sd-chip-calendar` — rà soát `#c-chip-calendar` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Icon × trên chip~~ **ĐÃ ĐỔI 2026-10-12** | `mat-icon.material-icons` `cancel` (đặc) | `material-icons` đặc như catalog | Builder chốt dùng icon filled — ngoại lệ Rule 4 ghi trong AGENTS.md |
| Cỡ sm / lg | catalog không có ví dụ | giữ đệm dọc cũ (3 / 7px); chiều ngang theo md | Không có số đo để mirror |
| `[(model)]` | mảng `['2026/10/05', …]` | attribute `value` nối bằng dấu phẩy + property `.value` mảng | Ngoại lệ 2 — HTML không truyền được mảng |
| Bề ngang ô nhập khi khung rỗng | 380px (danh sách không giãn quá 100%) | 388px | Ô nhập trong suốt — không thấy được |
| `autoId` · `name` | không có trong API | có | `autoId` chờ Builder; `name` ngoại lệ 1 |
| Vị trí icon lỗi `hideInlineError` | catalog không có ví dụ | căn giữa khung | Không có số đo |

## `sd-date` — rà soát `#c-date` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Icon `today` / `close` / `error` | `mat-icon.material-icons` (đặc) | `material-icons-outlined`; `today` là `span[role=button][tabindex=0]` | Rule 4 + Rule 9 — không đổi hình |
| Tooltip icon lỗi | catalog ghi "Lược bỏ: tooltip icon lỗi" | kit có tooltip (`data-sd-tooltip`) | Ghi chú catalog nói thư viện thật có tooltip, chỉ trang demo không dựng |
| `helperText` | có trong API, không có ví dụ | dòng chữ dưới khung | Câu hỏi chung đang chờ Builder |
| `inlineError` | có trong API | có | — |
| `autoId` · `name` | không có trong API | có | `autoId` chờ Builder; `name` là ngoại lệ 1 |
| `appearance` · `floatLabel` · `[form]` | có trong API | không dựng | Chỉ có tên, không ví dụ (đã ghi từ trước) |
| `sd-date-suffix-btn` / `sd-date-clear-btn` | — | **đã gỡ** | Không còn component nào dùng sau khi sd-date / sd-datetime / sd-input-number đổi markup |

## `sd-date-range` — rà soát `#c-date-range` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Icon `cancel` / `today` | `mat-icon.material-icons` (đặc) — `cancel` là vòng tròn đặc | `material-icons-outlined` trong `<button>` | Rule 4 + Rule 9 (bấm Tab tới được) |
| Giá trị | `[(model)]` = `{ from, to }` | thuộc tính `from` / `to` + property `model` | Rule 18, ngoại lệ 2 — HTML không truyền được object |
| `helperText` | có trong API, không có ví dụ | dòng chữ dưới khung | Cùng câu hỏi đang chờ Builder ("helperText ở các ô form khác") |
| `inlineError` · `autoId` | không có trong API `#c-date-range` | có | Nhóm "chờ Builder quyết" |
| Màu chữ trong ô | kế thừa `#212529` của khung demo | `#212121` | Lệch đã ghi: màu thân trang của catalog, không phải của component |
| Lịch mở khi ô có dòng lỗi | overlay bám mép khung | `top:100%` của host → nằm dưới dòng lỗi | Kit không có overlay CDK; đã đổi khe 4px → 0 cho trường hợp thường |

## `sd-datetime` — rà soát `#c-datetime` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Nút huỷ trong popup | "Hủy" | "Bỏ qua" | Rule 16 |
| Icon đuôi | `span` không vào được bằng Tab | `span[role=button][tabindex=0]` + Enter/Space | Rule 9 — bản trước kit là `<button>`; không đổi hình |
| ~~Lịch~~ **ĐÃ SỬA 2026-10-14** | `mat-calendar` dán sẵn DOM | nay cũng DOM `mat-calendar` (sinh bằng `sdMatCalendarHtml`) | — |
| Mở popup khi focus ô chữ | catalog chỉ chụp trạng thái đang mở, không nói cách mở | chỉ mở bằng icon đuôi (hoặc `open()`) | Không có căn cứ để đoán |
| `autoId` · `name` | không có trong API catalog | có | `autoId` chung nhóm "chờ Builder quyết"; `name` là ngoại lệ 1 |
| `sd-date` (anh em) | — | vẫn dùng `sd-date-clear-btn` + `sd-date-suffix-btn` cũ | Ngoài phạm vi đợt này — tới vòng `#c-date` thì đo và đổi |

## `sd-input` — rà soát `#c-input` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Hậu tố | `<ng-template sdSuffixDef>` | `suffixIcon` / `suffix` | Rule 18, ngoại lệ 2 — HTML tĩnh không truyền được template |
| Icon gợi ý / icon hậu tố / icon lỗi / × | `<mat-icon class="material-icons">` (đặc) | `material-icons-outlined` | Rule 4. `info_outline`, `close` hai bộ giống hệt; `account_balance`, `error` khác nét |
| Tooltip của icon gợi ý | bản chụp chỉ có `title`; ghi chú catalog: *"nội dung ở tooltip khi hover; tooltip không dựng ở đây"* | kiểu `matTooltip` (`data-sd-tooltip-kind="mat"`) | Cùng kiểu với icon gợi ý của `sd-label`. Nếu thư viện thật dùng `sdTooltip` thì đổi một thuộc tính |
| Bộ đếm `maxlength` | dưới khung 4px (vùng subscript 20px) | đè vào góc dưới phải TRONG khung | Hệ quả của mục "chừa 20px" đang chờ Builder quyết; theo chiều ngang thì khớp |
| `appearance` · `sdViewDef` · `[form]` | có trong API | không dựng | `appearance` chỉ có tên; `sdViewDef` là template |
| `autoId` · `inlineError` | không có trong API catalog | có | Cùng nhóm "chờ Builder quyết" (sd-select / sd-radio / sd-input-number). `sd-input-color` đang dùng `inlineError` để báo mã màu sai |
| `helperText` ở các ô form KHÁC | catalog chỉ minh hoạ ở `#c-input` (+ `sd-label`): icon trong nhãn | `sd-select`, `sd-date`, `sd-datetime`, `sd-textarea`, `sd-autocomplete` (riêng `sd-input-number` ĐÃ đổi sang icon trong nhãn 2026-10-13)… vẫn in dòng chữ dưới ô | Các mục đó catalog chỉ liệt kê tên `helperText`, không có ví dụ. **`sd-input-number` vừa rà xong mà sót** — nhiều khả năng cùng cơ chế với sd-input; chờ Builder xác nhận rồi đổi cả nhóm một lượt |
| `focusForceBlur` của `sd-input-number` | không có | còn | Ngoài phạm vi đợt này — gỡ ở lượt rà lại sd-input-number |

## `sd-input-number` — rà soát `#c-input-number` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Hậu tố | `<ng-template sdSuffixDef>` (nội dung tuỳ ý) | thuộc tính `suffix` (chữ) / `suffixIcon` (icon) | Rule 18, ngoại lệ 2: HTML tĩnh không truyền được template. Kết quả dựng ra cùng markup `T14R text-black400` |
| `placeholder` của ô ĐANG có giá trị | bản chụp DOM ghi `placeholder` = nhãn | giữ `placeholder` đã khai | Không nhìn thấy được (có giá trị thì placeholder không hiện); ô trống thì hai bên trùng nhau. Không chép |
| ~~Icon × của `viewed="inline"`~~ **ĐÃ THEO CATALOG** | `<mat-icon class="material-icons">` | `<mat-icon class="material-icons">` (đợt icon 2026-10-13) | — |
| ~~Ô `<input>` bên trong~~ **ĐÃ SỬA 2026-10-13** | cao 24px, line-height 24px | nay 24px — DOM + CSS Material của catalog | — |
| `autoId` · `inlineError` | không có trong API catalog | có | Cùng nhóm "chờ Builder quyết" với sd-select / sd-radio |
| `suffixIcon` | không có (icon thì đặt trong template `sdSuffixDef`) | có | Trải phẳng template (ngoại lệ 2) như `suffix`; chưa trang nào dùng. Muốn gỡ thì báo |
| `clearable` | không có — nút × luôn có | thuộc tính bị bỏ qua | Đã gỡ khả năng tắt nút (2026-10-12); markup cũ vẫn chạy |

## Hai kiểu tooltip — `sdTooltip` vs `matTooltip` (rà soát `#c-label` 2026-10-12)

Catalog có **hai** loại tooltip khác nhau: directive `[sdTooltip]` của sd-core (#616161,
250px, 12/18, căn trái, có bóng) và `matTooltip` của Angular Material (#424242, 200px,
12/16 giãn .025rem, căn giữa, không bóng). Kit trước dùng một kiểu cho tất cả. Nay node
tooltip chung có thêm `data-sd-tooltip-kind="mat"`. **Đã chuyển:** icon gợi ý của
`sd-label`. **Chưa rà:** các mục catalog còn nhắc tới matTooltip — `#c-badge`,
`#c-operator`, `#c-code-editor`, `#c-autoid-inspector` (và icon lỗi `hideInlineError`
của các ô form). Tới vòng của từng mục thì đo rồi gắn `data-sd-tooltip-kind="mat"` nếu đúng.

## `sd-radio` — rà soát `#c-radio` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Nút radio ĐƠN (không `items`) + `checked` · `error` · `helperText` | không có — sd-radio luôn là nhóm | có | Bí danh tương thích ngược (Rule 18, ngoại lệ 3): 4 prototype + sd-query-builder + SdConfirmService.withRadio. Trang mới dùng chế độ nhóm. Muốn gỡ hẳn thì phải đổi 6 chỗ đó sang `items` trước |
| `placeholder` · `inlineError` · `autoId` | không có trong API catalog | có | Cùng nhóm "chờ Builder quyết" với sd-select |
| `hyperlink` · `(sdSelection)` · `[form]` | có | không | Chưa có nhu cầu trong prototype tĩnh |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-render` (+ `sd-radio` nhóm)]** Chấm trong khi chưa chọn | `transform: scale(0)` (có hiệu ứng phóng) | `display:none` | Nhìn giống hệt; khác ở hoạt ảnh 90ms khi đổi lựa chọn |

## `sd-select` — rà soát `#c-select` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Panel nằm ở đâu | `cdk-overlay-container` cuối `body` | con của host, `position:absolute` | Đã ghi từ trước (cùng kiểu sd-tree / sd-autocomplete). Panel bị khung `overflow:hidden` cắt nếu đặt trong khung đó |
| `sdItemDef` · `sdSelectedDef` · `sdViewDef` · `sdSelectFooterAction` · `(sdSelection)` · `items` là hàm | có | không | Template/handler của Angular, không truyền được qua attribute HTML |
| `showSelectAll` · `hideReadError` · `cacheChecksum` · `inlineError` | **không có** trong API catalog | kit có | Phép 3 (kit → catalog) bắt từ trước; **chờ Builder quyết** giữ hay gỡ — chưa gỡ ở vòng này |
| Khối "panel mở sẵn" trên preview | mở sẵn VÀ ô đang focus | mở sẵn, ô không focus (nhãn ô rỗng chưa nổi) | Chỉ khác ở trang demo; bấm vào ô thì giống hệt |

## `sd-switch` — rà soát `#c-switch` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| `size` sm/lg | không có | **ĐÃ GỠ** (Rule 18) | Catalog một cỡ. Trang cũ lỡ khai `size` thì ra cỡ chuẩn, không vỡ |
| `[form]` (FormGroup) | có | không | Cơ chế Angular, không có tương đương trong HTML tĩnh |
| `checked` | `[(model)]` | `checked` + thuộc tính JS `el.model` | Lối viết HTML (đã ghi từ trước) |
| Ripple / chuyển động tay nắm | catalog ghi "lược bỏ, đổi tức thì" | kit còn transition 75ms của MDC | Catalog chỉ lược trong trang demo; mã MDC gốc có transition — giữ |
| DOM (2026-10-14) | `mat-slide-toggle` Material | **nay đúng `mat-slide-toggle`** (DOM + 109 luật CSS nguyên văn, gỡ lớp bọc `span.c-switch-wrap`) — 13/13 mẫu khớp | Builder: *„Checkbox và switch …“* |
| `<sd-label>` trong nhãn | không có thuộc tính | `<sd-label label="…" [required]>` | Web component của kit đọc nhãn từ attribute; hình / DOM bên trong trùng |
| `data-disabled/empty/value/required` | thư viện có, catalog không chụp | không vẽ (`data-autoid` giữ, trên `mat-slide-toggle`) | Như sd-checkbox |
| Nhãn rỗng | `<sd-label>` rỗng vẫn nằm trong `label.mdc-label` (đệm trái 4px) | như thư viện | — |

## Tooltip (`[sdTooltip]`) — rà soát `#c-tooltip` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Nội dung template | `[sdTooltip]="tplRef"` (TemplateRef) | `data-sd-tooltip-template="<id của <template>>"` | HTML không truyền được TemplateRef — cùng loại "trải phẳng" của Rule 18 |
| Một node dùng chung | mỗi directive mở overlay CDK riêng, "mỗi lúc chỉ một tooltip mở" | một node `#sd-tooltip` trên body, JS định vị | Cùng hành vi nhìn thấy; khối "mở sẵn" của preview dùng lớp demo `.c-sd-tooltip-panel` như catalog |
| Mở khi focus bàn phím, đóng khi Esc / cuộn / đổi cỡ cửa sổ | catalog chỉ ghi hover | kit có | Rule 9 (điều hướng bàn phím). Chưa có nguồn nói directive thật có làm hay không |
| Docs `generate-components.md`, `sd-*.md` | — | còn viết `data-sd-tooltip` | Vẫn chạy (bí danh). Đổi sang `sdTooltip` ở Phase 2 khi Builder duyệt preview |

## `SdNotifyService` — rà soát `#c-notify` 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Lớp container | `<toast-container> > div.toast-container` | `<toast-container> > div.sd-toast-container` | `.toast-container` là lớp của mẫu toast viết tay CŨ (components.css) mà `uy-quyen-noi-bo.html` còn `querySelector` tới — trùng tên thì trang đó chèn toast cũ vào container mới |
| Icon | inline SVG, 4 path ĐẶC của Material | glyph font `material-icons` cùng tên | Rule 4; hình giống hệt |
| `id` trả về | catalog có `remove(id)` nhưng không ghi id lấy từ đâu | `success/info/warning/error` trả về id | Cách duy nhất để `remove(id)` dùng được; warning/error trả id của cả lô 500 ms |
| `duration: 0` | không ghi | không tự tắt | Giữ từ bản trước của kit, preview dùng cho toast mẫu |
| `onAction` | demo catalog chỉ gọi hàm của app | gọi `onAction`, KHÔNG tự đóng | Theo đúng demo; chưa có nguồn nói thư viện thật có đóng hay không — nếu Builder thấy app thật tự đóng thì thêm `self._close(t)` |
| Docs `sd-service.md` | — | **chưa cập nhật** (còn ghi hàng chờ 3 toast, 4 s) | Phase 2 của `build.md`, chờ Builder duyệt preview |

## `sd-table` — sau khi dựng lại DOM mat-table (2026-10-14)

Đối chiếu 3 mẫu `#c-table` (bỏ cây con ô lọc): dòng / ô / ô chọn / nút lệnh / chân bảng trùng style 100%. Còn khác:

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| Lớp cột Ngân hàng | DOM chụp `mat-column-bank`, nhưng mã ví dụ của chính catalog khai `field: 'bankId'` | `mat-column-bankId` (theo mã ví dụ — Angular sinh lớp từ `field`) | Catalog tự mâu thuẫn |
| Ô lọc trong đầu cột (`column-filter`) | `sd-input` / `sd-input-number` không có `mat-primary` / `ng-*`, không có dòng `subscript`, viền `mdc-notched-outline--upgraded` | DOM `sd-input` chuẩn của kit (như mục `#c-input`) | Bản dựng giản lược của trang catalog — cùng loại dòng `data-ff` ở form-generic; không sửa |
| Icon ‹ › của phân trang | `svg.mat-mdc-paginator-icon` | `mat-icon` glyph `chevron_left/right` cùng cỡ / màu | Rule 4 |
| Nút "Tải lại" khi khoá | host `sd-button` không có lớp | host có `sd-disabled` | Lớp trạng thái chung của `sd-button` kit, không riêng bảng |
| `selector-action` **[2026-10-30: vẫn đúng — thanh chọn dòng đã trả lại snackbar 19.0.10 theo Builder]** | catalog đặt ở khung demo (ngoài `sd-table`) cho dễ chụp | trong `sd-table` (như template thư viện) | Vị trí demo |
| Giờ trong ô datetime | `span.T14R.text-black400` ra màu .87 (mục `#c-table` thiếu tiện ích `text-black400`) | `--sd-black400` (tiện ích sd-core thật) | Catalog thiếu luật |
| Viền / bo 8px quanh bảng trong `sd-section` | không có | có | Quyết định Builder 2026-10-14 (mục `sd-table` trong `sd-section`) |
| Viền focus bàn phím của nút lệnh, ô chọn, ‹ › | không (DOM chụp không có focus-indicator / ripple) | `outline` 2px `--sd-primary` khi `:focus-visible` | Rule 9 |
| Menu lệnh của dòng | không chụp | `.c-table-menu-dropdown` ở overlay khi mở | xem dòng „Menu Thao tác khác“ |

Móc JS đổi theo (trang / kịch bản cũ cần đổi selector): ô chọn `sd-checkbox[data-sel-row]` → `mat-checkbox[data-sel-row]` (đang chọn:
`.mat-mdc-checkbox-checked`); nút lệnh `.c-command-btn` → `desktop-command button[title]`; nút ⋮ → `button[data-menu-target]`;
menu `sd-table .c-table-menu-dropdown` → `body .sd-table-pane .c-table-menu-dropdown`; ô chọn / ô lệnh không còn lớp `c-td`;
chữ bảng rỗng `.c-no-data-title` → `.c-no-data-row > .T16R / .T16M`. Prototype `danh-sach-workitem.html` đã đổi theo.

## `sd-table` — lệch CÓ CHỦ Ý, bổ sung 2026-10-12

| Chỗ | Catalog | Kit | Vì sao |
|---|---|---|---|
| ~~Ô dữ liệu không có thẻ bọc trong~~ **ĐÃ ĐỔI 2026-10-12** | `td.c-td.px-0 > desktop-cell.d-block.px-8 > view > div.text-break` | Kit nay dựng đúng cấu trúc đó | Lý do cũ sai: catalog td KHÔNG có đệm dọc, kit đệm 8px làm ô 2 dòng cao 56px thay vì 40px |
| ~~`overflow:hidden; text-overflow:ellipsis` trên ô~~ **ĐÃ ÁP 2026-10-14** | `.mdc-data-table__cell` và `.mat-mdc-header-cell` đều cắt tràn | Nay chép nguyên catalog | Menu lệnh và panel ô lọc đều đã ra overlay nên không còn gì bị cắt |
| ~~Chỗ chừa cho mũi tên sắp xếp~~ **ĐÃ ĐỔI 2026-10-12** **[ĐÃ THAY THẾ 2026-10-30 — sd-table theo 22.2.14, xem mục „sd-table — theo @sdcorejs/angular 22.2.14“]** | `.mat-sort-header{padding-right:24px}` + mũi tên ở mép phải | Kit nay chừa 24px; mũi tên là `background-image` của catalog (2026-10-14 — trước là glyph 16px) | Bỏ nút sort cạnh chữ |
| ~~Cột dính khi cuộn ngang~~ **ĐÃ ĐỔI 2026-10-12** | cột chọn (left 0) và cột lệnh (left 42px) `position:sticky` | Kit dính cả hai | Bóng cột dính khi cuộn — catalog cũng ghi „không dựng“ |

## Lệch có chủ ý — KHÔNG phải lỗi, đừng "sửa cho giống"

Mỗi dòng dưới đây đã có người tra tận nguồn rồi mới quyết. Trước khi báo là
thiếu/sai, đọc lại chỗ này và phần ghi chú trong chính file CSS/JS tương ứng.

## Trạng thái hai nhóm vấn đề — chốt 2026-10-11

Builder hỏi: *"Catalog có mà kit chưa dựng gì"* và *"kit đã dựng component nhưng
bên trong có tính năng không dựng hoặc dựng khác"* — đã xong hết chưa?

**Nhóm 1 — catalog có, kit chưa dựng gì: còn 4/63 mục — NHÓM A VÀ NHÓM B ĐÃ XONG HẾT; 4 mục còn lại KHÔNG mirror nổi.** (2026-10-11 dựng thêm 13: `sd-history`, `sd-input-color`, 4 directive, `bpm-kpi-card`, `bpm-filter-scorecard`, `sd-org-chart`, `sd-operator`, `sd-modal-resizable`, `sd-import-excel`, `sd-autoid-inspector`.)
Đếm bằng script (63 section của catalog × `customElements.define()` của kit):
55 đã dựng, 4 là directive/service kit có tương đương, **4 chưa dựng**. Bảng
trong `CORE-CATALOG-GAP.md`:
A. dựng đầy đủ được — **0 còn lại, đã đóng 2026-10-11** ·
B. dựng được phần vỏ, đúng mức catalog đang có — **0 còn lại, đã đóng 2026-10-11** ·
C. cần thư viện ngoài, không mirror nổi (2: `c-chart` cần Chart.js,
`c-tab-router` cần Angular Router) · D. không có giao diện (2).
**[ĐÃ THAY THẾ 2026-10-13 — `c-chart` đã dựng bằng Chart.js 4.5.1 nhúng vào kit, xem mục
`sd-bar-chart · sd-line-chart · sd-pie-chart · sd-doughnut-chart` ở trên. Nhóm 1 còn 3/63 mục:
C = `c-tab-router` · D = `c-base`, `c-form-template-defs`.]**
Bảng đầy đủ: `reviews/ds-mirror/CORE-CATALOG-GAP.md`.

**Nhóm 2 — đã dựng nhưng bên trong thiếu/khác: XONG, trừ 2 chỗ chờ Builder.**
54 dòng trong bảng dưới đây phủ cả 34 component kit đang dựng. Phân loại:

| Loại | Số dòng | Nghĩa |
|---|---|---|
| Đã truy tận nguồn, **không dựng vì không đủ bằng chứng** | 15 | Catalog chỉ nêu tên trong bảng API, không markup / không CSS / không ví dụ; hoặc chính catalog ghi "không dựng"; hoặc không kiểm chứng được trong môi trường này (PDF viewer) |
| **Lệch CÓ CHỦ Ý**, đã ghi lý do | 37 | Khác tầng hạ tầng (CDK overlay ↔ lớp nổi của kit), hoặc theo Rule của `AGENTS.md` (icon outlined, ảnh trong `assets/`, không inline style), hoặc catalog tự mâu thuẫn giữa hai section |
| **CÒN MỞ — chờ Builder quyết** | **4** | ⬇ |

Hai chỗ còn mở, **không tự quyết được** vì cả hai đều là "làm đúng catalog thì
kết quả có vẻ sai, làm cho đúng thì lệch catalog":

1. ~~**Lịch dùng locale enUS**~~ — **ĐÃ QUYẾT 2026-10-12**: Builder chọn khớp
   catalog. Bốn component ngày tháng nay tiếng Anh, tuần bắt đầu Chủ nhật.
2. **Checkbox của `sd-tree` ra indigo `#3f51b5`** thay vì nâu `--sd-primary` —
   catalog giải thích đây là do thư viện khai nhầm nhóm biến. Kit đang mirror
   kết quả thật.
3. **`sd-modal-resizable` — chữ tiêu đề TỐI trên nền xám** dù lớp tên là
   `--white` (xem `DOI-NGUON-CATALOG-2026-10-10.md` mục 62b). Kit mirror kết quả
   thật của catalog. (2026-10-13: đối chiếu mã thư viện 19.0.10 — đúng là thư viện không
   đặt màu; icon nút là `#44474e` của token Material, tiêu đề `#212529`.)
4. **`sd-import-excel` — tooltip cảnh báo/lỗi ghi NGƯỢC nhau** trong catalog
   ("Số dòng dữ liệu có lỗi" gắn vào ô cảnh báo và ngược lại). Kit chép nguyên
   văn, có chú thích tại `SD_IMPORT_EXCEL_TEXT`.

Chừng nào Builder chưa quyết thì **đừng tự sửa bốn chỗ này**.

---

| Chỗ | Thư viện làm gì | Kit làm gì | Vì sao |
|---|---|---|---|
| `sd-inform` — TOÀN BỘ phần nhìn | ~~Theo gói npm~~ | **ĐÃ ĐỔI sang catalog — xong 2026-10-13, xem mục `sd-inform` ở trên** | Builder chốt 2026-10-10: mốc chuẩn là catalog `@sd-angular/core` 19.0.10, không phải gói npm. Xem `AGENTS.md` mục đầu và `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md`. Dòng này giữ lại để biết kit TỪNG theo gói npm và vì sao |
| `sd-select` `limit` | mặc định **50** item/lượt dựng | **0 = không giới hạn** | Prototype cần thấy đủ danh sách để Builder duyệt nội dung; cắt còn 50 làm người xem tưởng thiếu dữ liệu (2026-10-10) |
| `sd-select`/`sd-radio` `valueField`/`displayField` | mặc định **rỗng** | rỗng, nhưng dự phòng `'id'`/`'name'` khi item là OBJECT | Rỗng hoàn toàn thì 61 trang đang truyền object phải khai thêm 2 attribute mỗi chỗ. Nhánh quan trọng — **mảng chuỗi/số thuần: item chính là value và label** — nay đã mirror đúng (2026-10-10) |
| `sdReadStateChange` (`sd-select`, `sd-table`) | output báo trạng thái một lượt GỌI API | không mirror | **KHÔNG PHẢI lỗ hổng so với catalog** — rà lại 2026-10-11: chuỗi `sdReadStateChange` xuất hiện **0 lần** trong Core UI Catalog. Đây là input của gói npm `@sdcorejs/angular`, mà npm đã thôi làm mốc từ 2026-10-10. Giữ dòng này để khỏi ai lại đi tìm |
| `sdFocusForceBlur` | bật theo `EventEmitter.observed` — "có ai đang nghe output không" | bật tường minh bằng attribute/property `focusForceBlur` | DOM không hỏi được một `CustomEvent` đã có listener hay chưa. Hành vi SAU KHI bật thì giống hệt: blur rồi mới bắn (2026-10-10) |
| **[ĐÃ THAY THẾ 2026-10-14 — xem mục "sd-stepper — theo @sdcorejs/angular 22.3.1"]** `sd-stepper` đường nối | Khai biến màu đường nối active nhưng **không rule nào dùng** | Để xám ở mọi màu | Tô theo tiến độ là kit tự thêm, đã bỏ |
| `sd-badge` class `pointer` *(2026-10-13: kit cũng bỏ role/tabindex — xem mục sd-history)* | Gắn class cho badge bấm được nhưng **không khai CSS nào cho nó** | Gắn class, không đổi con trỏ | Đã grep cả bundle 22.2.12, không rule nào |
| `sd-badge` description | `--sd-text-secondary` | `--sd-black400` | Token đó là cấp theme, gói npm không ship |
| `sd-button` bo góc | SCSS **không khai** `border-radius`; thừa hưởng theme Material | `--sd-border-radius` (4px) | **Đã xác nhận 2026-10-10:** `src/theme.scss` của portal đặt `--mat-button-{filled,outlined,text}-container-shape: 4px`. Kit **khớp bản thật**, không còn là lệch |
| `sd-button` nút chỉ-icon | `.c-square{padding:0!important}` bị chính rule size (đứng sau, cũng `!important`) ghi đè | Giữ đúng thứ tự đó | Icon `flex:0 0 auto` nên vẫn nằm giữa — hình thức không khác, nhưng giá trị computed khớp bản thật |
| `sd-button` `type="link"` *(vẫn đúng 2026-10-13 — bí danh `text`, Rule 18 ngoại lệ 3)* | Catalog 19.0.10 gọi là `link`, sinh `c-link`; npm 22.2.12 gọi là `text` | Nhận **cả hai**, sinh class **`c-link`** đúng catalog; CSS giữ thêm `.c-text` trong selector | 2026-10-11 đảo chiều bí danh theo catalog. Giữ 224 call site và Rule 17/18 của AGENTS.md nguyên vẹn |
| `sd-avatar` input | Chỉ có **một** input `src`, vừa là URL vừa là tên | Nhận cả `src` lẫn `name` | `name` là tên kit dùng từ đầu, đang có ở hàng chục trang; `src` mới là tên của catalog nên là đường chính, `name` chỉ là bí danh (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — gỡ, theo thư viện; đo lại mọi chỗ dùng không đổi toạ độ, xem mục `sd-avatar` ĐỒNG BỘ]** `sd-avatar` host | Angular không khai `display` cho thẻ host | `display:inline-block; vertical-align:middle` | Không có thì avatar rơi về `inline` và tụt dòng trong các hàng flex sẵn có (2026-10-11) |
| Ô nhập cỡ `xs` / `lg` | Catalog chỉ có `sd-sm` và `sd-md` | Giữ `xs` (24px, hàng lọc trong bảng) và `lg` (nâng 44 → **52px**) | `xs` dùng cho hàng lọc dày đặc — lề 16px của catalog sẽ ăn gần hết bề ngang nên giữ 12px; `lg` phải nâng vì `md` mới đã 43.5px, để 44px thì hai cỡ trùng nhau (2026-10-11) |
| Khung viền ô nhập | Ba mảnh `mdc-notched-outline` tuyệt đối, cắt một khe cho nhãn nổi | Viền thật 1px + nền trắng sau nhãn | Nhìn như nhau; dựng lại ba mảnh tuyệt đối cho 8 component form là thay cả tầng hạ tầng. Viền 2px lúc focus dựng bằng `box-shadow: inset` để không đẩy nội dung (2026-10-11) |
| `sd-radio` focus bàn phím | Phủ vòng ripple 28px mờ 12% | Nền `rgba(0,0,0,.12)` trên `.c-radio-hit` | Cùng hình, không cần tầng ripple của Material (2026-10-11) |
| ~~`sd-stepper` `state="error"`~~ **ĐÃ ĐỔI 2026-10-12** | Catalog: portal không bật `showError` → `state="error"` / `errorMessage` không hiển thị gì | Kit nay cũng không vẽ gì (trước tô đỏ + dòng lỗi) | Theo ghi chú `#c-stepper` |
| **[ĐÃ THAY THẾ 2026-10-13 — gỡ outline, theo thư viện `:focus{outline:none}`; xem mục `sd-button — ĐỒNG BỘ THƯ VIỆN 2026-10-13`]** `sd-button` vòng focus bàn phím | Catalog chỉ báo focus bằng lớp phủ 12%, và còn `.c-button:focus{outline:none}` | Giữ lớp phủ 12% **và** thêm `outline: 2px solid primary` ở `:focus-visible` | Lớp phủ 12% trên nền đặc gần như không thấy; điều hướng bằng bàn phím cần một dấu hiệu rõ. Chỉ hiện khi dùng bàn phím nên không ảnh hưởng hình thức lúc bấm chuột (2026-10-11) |
| **[ĐÃ THEO CATALOG 2026-10-13 — markup `mat-spinner` nguyên văn, xem mục `sd-button — DOM theo mục catalog`]** `sd-button` vòng xoay `loading` | `<mat-spinner diameter="18" strokeWidth="2">` (SVG) | Vòng CSS thuần 18px, `box-sizing: border-box` | Rule 4 cấm inline SVG cho icon. `border-box` là bắt buộc: thiếu nó viền 2px cộng thêm 4px bề ngang (2026-10-11) |
| `appearance` (sd-input · sd-date · sd-datetime · sd-chip · sd-chip-calendar) | Input có thật trong khối API | **Không dựng** | Catalog chỉ liệt kê TÊN, mọi ví dụ đều là `outline` mặc định — không có bằng chứng giá trị khác trông thế nào. Dựng là đoán (2026-10-11) |
| `floatLabel` (sd-date) | Input có thật trong khối API | **Không dựng** | Như trên: chỉ có tên, không có biến thể minh hoạ (2026-10-11) |
| `hyperlink` (sd-radio) | Input có thật trong khối API | **Không dựng cho `sd-radio`** | Catalog có ví dụ `hyperlink` cho `sd-view` nhưng KHÔNG có cho `sd-radio`. **Cập nhật 2026-10-11 lượt sau:** `sd-view` đã dựng và CÓ `hyperlink` đầy đủ (link nội bộ / link http mở tab mới) — phần còn thiếu chỉ là `sd-radio`, vẫn không có ví dụ nào |
| ~~Thẻ vỏ `<sd-select class="sd-bare sd-viewed">` quanh `.sd-inline-view` (chip query-bar)~~ **ĐÃ SỬA 2026-10-13** — kit nay phát đúng `sd-select.sd-bare.sd-viewed` (nhánh `sd-bare` của SdSelect tự vẽ `.sd-inline-view`, chọn nhiều in "mục đầu +N"); ghi chú cũ giữ dưới đây | Angular dùng `sd-select` làm vỏ chiếu nội dung | Kit phát thẳng `.sd-inline-view` | `sd-select` của kit là component SỐNG, tự vẽ lại innerHTML nên không làm vỏ thụ động được — lớp con sẽ bị xoá. Cây DOM nhìn thấy được và toàn bộ CSS giống hệt; chỉ thiếu đúng thẻ vỏ không vẽ gì. Bản thân `sd-select.sd-bare` thì **đã dựng** (2026-10-11) |
| `option.filter.externalFilters` (sd-table) | Khai bộ lọc ngoài ngay trong `option` của bảng | **Kit CÓ năng lực này**, nhưng khai ở chỗ khác: pattern `filter-bar` (hoặc `sd-query-bar`) đặt phía trên bảng | Rà lại 2026-10-11 — lý do cũ ("gộp hai cơ chế đẻ ra hai nguồn sự thật") **so sai đối tượng**: nó so với hàng lọc theo cột, trong khi catalog dựng lọc ngoài thành `<external-filter>` bọc một `sd-section` tiêu đề **"Bộ lọc"** (icon `filter_alt`, cụm nút bên phải, lưới ô lọc bên trong) — **đúng y pattern `filter-bar` của kit**. Khác đúng CHỖ KHAI: catalog khai trong `option` của bảng, kit để trang tự đặt pattern. Rule 10 của AGENTS.md vốn đã bắt dùng pattern cho vùng này · **2026-10-15:** khung pattern nay LỌC THẬT bảng phía sau (mỗi ô `data-field`) — xem mục "Bộ lọc ngoài lọc tại chỗ" bên trên. Khai trong `option` của bảng vẫn chưa dựng khung |
| `option.commands` (sd-table) | Mảng lệnh theo dòng ở cấp `option` | Kit dựng bằng **cột** `type:"action"` / `type:"menu"` | Attribute JSON không mang được `click: row => …`; kit bắn `sd-table-menu-click` để trang tự nối. Khác chỗ KHAI, không khác năng lực (2026-10-11) |
| `filterRequired` (sd-table) | Catalog có khối rỗng thứ ba *"Vui lòng chọn bộ lọc để bắt đầu"* (`sd-image-filter-required`) | Dựng ảnh + câu chữ **đúng catalog**, nhưng bật bằng attribute `filterRequired` do kit đặt tên | Catalog chỉ có **nút bật/tắt trong trang demo**, bảng API KHÔNG khai tên input nào cho trạng thái này. Không đoán tên của thư viện; đặt tên riêng và ghi rõ ở đây (2026-10-11) |
| ~~`thumbnailPosition` = `top` · `left` · `dots` · `none` (sd-preview-image)~~ **ĐÃ DỰNG 2026-10-13** theo mã thư viện (`--pos-top` column-reverse · `--pos-left` row-reverse + dải dọc có tên · `dots` chấm chỉ số · `none`); ghi chú cũ giữ dưới đây | Catalog nhắc bốn tên này trong ghi chú cuối mục | **Quy hết về `bottom`** | CSS catalog chỉ có `--pos-bottom` và `--pos-right`; bốn giá trị kia không có lớp, không có ví dụ. Dựng là đoán (2026-10-11) |
| `.c-sd-tooltip-panel.pos-{top,bottom,left,right}` | Lớp ĐỊNH VỊ của Angular CDK, đặt tooltip tương đối so với phần tử kích hoạt | Kit định vị bằng JS trên một node `position:fixed` dùng chung | Node dùng chung tránh bị `overflow:hidden` của khung cha cắt mất. Bong bóng vẫn mang tên `.c-sd-tooltip-container` của catalog nên CSS viết theo catalog khớp; chỉ lớp định vị là không có (2026-10-11) |
| `sd-splitter` — `flex-direction` trên thẻ host | `sd-splitter.sd-splitter--horizontal{flex-direction:row}` | Kit để `flex-direction` trên khung bọc bên trong (`[data-orientation]`) | Thẻ host của kit là `display:block` bọc một khung flex; `flex-direction` đặt lên block không có tác dụng. Lớp `--horizontal`/`--vertical` của catalog **vẫn được gắn** lên host để CSS ngoài nhận ra hướng (2026-10-11) |
| `.sd-image-*` của sd-table | Catalog nhúng ảnh bằng `content:url("data:image/svg+xml,…")` ngay trong CSS | Kit tách ra **ba file SVG** trong `design-system/core/assets/` và đặt vào `<img src>` | Rule 12 của AGENTS.md: ảnh trạng thái rỗng lấy từ thư mục assets. Nội dung SVG trích **nguyên văn** từ catalog, chỉ đổi cách nạp (2026-10-11) |
| ~~`sidebar="search"` + `(searchChange)` (sd-preview-pdf)~~ **ĐÃ DỰNG 2026-10-13** — kit nhúng pdf.js, tìm chữ toàn văn + `sd-search-change` như thư viện | | | |
| ~~Chuyển trang · zoom · vừa trang · vừa rộng · xoay (sd-preview-pdf)~~ **ĐÃ DỰNG 2026-10-13** — chạy bằng pdf.js, kiểm bằng ảnh chụp canvas | | | |
| `[sdSelectFooterAction]` (sd-select) | Vùng hành động dưới đáy panel chọn | **Không dựng** | Toàn catalog chỉ nhắc tên **một lần**, trong bảng API; không có markup, không có CSS, không có ví dụ. Dựng là đoán (2026-10-11) |
| `.c-document-image` của `#c-form-generic` | Hộp 20×24 nền đỏ/xanh, chữ `700 7px/24px` | Giữ bản của `#c-upload-file` (ảnh SVG `content:url(...)`, 24px) | Hai section vẽ cùng tên class theo hai kiểu khác nhau; `#c-form-generic` là **trang demo Form Generic** (component kit chưa dựng), `#c-upload-file` mới là component. Kit theo component (2026-10-11) |
| ~~`httpHeaders` (sd-preview-pdf)~~ **ĐÃ DỰNG 2026-10-13** — truyền cho `pdfjsLib.getDocument` như thư viện | | | |
| Ô tìm kiếm trong panel `sd-select` — icon | Catalog dùng `<mat-icon class="material-icons">` (filled) | `<span class="material-icons-outlined">` | Rule 4 của `AGENTS.md` cấm `material-icons` filled. Số đo và màu (#dadada, 24px) thì giữ đúng catalog (2026-10-11) |
| Ô tìm kiếm `sd-select` — placeholder và lúc đóng panel | Markup catalog KHÔNG có placeholder; không có bằng chứng về việc giữ hay xoá từ khoá khi đóng | Ô để trống (chỉ có `aria-label`); **đóng panel thì xoá từ khoá** | Không đoán placeholder. Xoá từ khoá khi đóng là lựa chọn của kit để lần mở sau không còn bộ lọc ẩn (2026-10-11) |
| `showSelectAll` (sd-select) | Catalog 19.0.10 **không có** input này | Kit giữ, nhãn "Tất cả" | Tính năng riêng của kit từ trước; 2026-10-11 phát hiện chuỗi nhãn chưa bao giờ được khai nên render ra RỖNG — đã bổ sung |
| **[ĐÃ THAY THẾ 2026-10-14 — xem mục "sd-stepper — theo @sdcorejs/angular 22.3.1"]** `sd-stepper` `stepControl` | Input nhận `FormGroup` | Thay bằng `state="completed"` | Reactive Forms không mirror được sang Web Component |
| **Lịch dùng locale enUS** (`sd-date`, `sd-datetime`, `sd-chip-calendar`, `sd-date-range`) | Catalog ghi rõ cuối mục `#c-date-range`: *"Lịch dùng locale enUS (component tự provide), nên tiêu đề tháng và thứ bằng tiếng Anh như app thật"*. Markup `<th>` của **cả ba** mục lịch là `Sunday S · Monday M · …` → tuần bắt đầu **Chủ nhật** | Kit dùng tiếng Việt (`Tháng 10, 2026`) và tuần bắt đầu **Thứ hai** (`T2…CN`) ở cả bốn component | **ĐÃ QUYẾT 2026-10-12 → đổi theo catalog (en-US, tuần bắt đầu Chủ nhật).** ~~CHỜ BUILDER QUYẾT.~~ Đổi sang enUS là đổi hành vi nhìn thấy được của ba component đã dựng, cho hệ back-office mà người dùng là nhân viên vận hành người Việt. AGENTS.md: "hai nguồn mâu thuẫn mà không quyết được thì hỏi Builder". `sd-date-range` dựng mới cũng theo bản tiếng Việt để ba lịch không khác nhau (2026-10-11) |
| `[addable]` + `(sdAdd)` (sd-autocomplete) | Cho phép thêm mục mới ngay trong panel gợi ý | **Không dựng** | Catalog chỉ nêu tên trong bảng API; không markup, không CSS, không ví dụ. Dựng là đoán (2026-10-11) |
| `sdItemDef` / `sdViewDef` (sd-autocomplete) · `[form]` (sd-autocomplete, sd-date-range) | `ng-template` tuỳ biến dòng gợi ý / mặt xem; `FormGroup` của Reactive Forms | **Không dựng** | Cơ chế template + form của Angular, không mirror được sang Web Component (2026-10-11) |
| Trạng thái loading `mat-spinner` (sd-autocomplete) | Vòng xoay khi đang gọi server | **Không dựng** | Chính catalog ghi "Trạng thái loading (`mat-spinner`) không dựng" (2026-10-11) |
| `appearance` · `floatLabel` (sd-date-range) | Bảng API có khai | **Không dựng** | Giống `sd-input`/`sd-select`: toàn catalog **0 lần** xuất hiện `appearance=`, `floatLabel` chỉ có trong bảng API. Dựng là đoán (2026-10-11) |
| Hiệu ứng preview khoảng ngày khi rê chuột (sd-date-range) | `.mat-calendar-body-cell-preview` | **Không dựng** | Chính catalog ghi "Hiệu ứng kéo/preview khoảng ngày khi rê chuột không được dựng" (2026-10-11) |
| ~~`padding-top:12px` trên `mat-date-range-input` (sd-date-range)~~ **ĐÃ SỬA 2026-10-12** | `sd-date-range .sd-md mat-date-range-input{padding-top:12px}` + infix `padding-bottom:8px` → khung 44px, dòng chữ thấp hơn tâm 2px | Kit nay: khung 44 (sm 34), dòng 24px, đệm trên 4px | Lý do cũ ("12px đẩy chữ lệch xuống") đúng một nửa: chữ catalog **thật sự** thấp hơn tâm 2px. Đo lại thì kit cao hơn catalog 2.2px |
| ~~Lịch `mat-calendar` đầy đủ (sd-date-range)~~ **ĐÃ SỬA 2026-10-14** — cả 4 component dùng DOM `mat-calendar` + CSS mirror catalog | Catalog dựng bằng `mat-calendar` (`.mat-calendar-body-cell-container`, `.mat-calendar-period-button`, nút đổi năm…) | (cũ) Dùng lại `.form-field-datepicker` của kit + ba lớp khoảng `sd-range-start` / `sd-range-in` / `sd-range-end` | Kit chưa mirror `mat-calendar` cho `sd-date` / `sd-chip-calendar` từ trước; dựng riêng cho date-range sẽ làm hai lịch khác nhau trong cùng app. Màu dải giữa lấy đúng catalog (`--sd-primary` 20%) (2026-10-11) |
| `.mb-2` = 2px (sd-label) | Catalog: `.mb-2{margin-bottom:2px!important}` | Khai **thu hẹp** `sd-label .mb-2{margin-bottom:2px}` | `utilities.css` của kit đã khai `.mb-2 = var(--space-2)` = 8px và **14 trang preview** đang dùng theo nghĩa 8px. Đổi toàn cục là vỡ 14 trang (2026-10-11) |
| `<a target="_blank">` cho link http (sd-view) | DOM catalog **0 lần** có `target=` trong cả section `#c-view` | Kit thêm `target="_blank" rel="noopener"` cho link `http(s)://` | Trang catalog là bản dựng TĨNH, link không bấm được nên không có target. Phần mô tả biến thể thì ghi rõ *"link nội bộ đi qua Router, link http mở tab mới"* — kit theo câu mô tả, không theo markup tĩnh (2026-10-11) |
| **Màu checkbox của `sd-tree` là indigo `#3f51b5`** | Catalog ghi nguyên văn: *"Checkbox hiện màu accent indigo (#3f51b5) của theme M2 trong portal: `sd-tree` chỉ đặt biến cũ `--mdc-checkbox-*`, Material 20 không đọc các biến này"* | Kit **mirror kết quả thật**: checkbox trong `sd-tree` là indigo, khác `sd-checkbox` thường (nâu `--sd-primary`) | Gần như chắc chắn là **lỗi còn sót của thư viện** (khai sai tên biến). Nhưng sửa nó = cố ý lệch catalog, mà catalog đang là mốc chuẩn. **Chờ Builder quyết**: giữ indigo cho đúng catalog, hay đổi về `--sd-primary` cho đồng bộ với checkbox ở nơi khác trong kit (2026-10-11) |
| `tree.defaultExpanded: N` (sd-tree) | Mở sẵn một số nhánh khi dựng cây | **Không dựng** — kit chỉ đọc `expanded: true` trên từng item | Cách hiểu hiển nhiên "mở tới cấp N" **không khớp DOM của chính ví dụ đó**: `tc`(cấp 0) và `nv`(cấp 1) mở, nhưng `kt`(cấp 1) và `nh`(cấp 0) đóng. Ít nhất ba cách hiểu khác vừa khít một ví dụ duy nhất đó. `expanded?` thì nằm sẵn trong kiểu item mà catalog ghi rõ → dựng cái đó (2026-10-11) |
| `[selectable]` · `[itemTemplate]` / `sdTreeItemDef` (sd-tree) | Bảng API có khai | **Không dựng** | `selector.visible` mới là thứ có ví dụ cho việc chọn nhiều; `[selectable]` chỉ có tên. `itemTemplate`/`sdTreeItemDef` là `ng-template` của Angular — không mirror được sang Web Component (2026-10-11) |
| ~~Menu lệnh của `sd-tree` là overlay CDK~~ **ĐÃ SỬA 2026-10-14** | `.mat-mdc-menu-panel.sd-tree__command-menu` nằm trong `cdk-overlay-container` ở `body` | Kit dựng lớp nổi riêng là **con của dòng**, nhưng giữ đúng tên lớp và số đo bên trong (`min-height:40px`, `padding:0 12px`, `gap:6px`, icon 16px) | Cùng kiểu lệch đã ghi cho popover `sd-query-bar`: khác tầng hạ tầng, không khác hình. Hệ quả thật: menu của kit bị `overflow:hidden` của khung cha cắt nếu cây nằm trong vùng cuộn hẹp (2026-10-11) |
| **[ĐÃ THEO CATALOG 2026-10-13 — markup `mat-spinner` nguyên văn, xem mục `sd-button — DOM theo mục catalog`]** Vòng xoay lazy của `sd-tree` | `<mat-progress-spinner>` (SVG `mdc-circular-progress`) 16px | Vòng xoay CSS 16px dùng lại `.c-spinner` của `sd-button` | Rule 4 của AGENTS.md cấm inline SVG cho icon; kit đã dựng spinner bằng CSS từ `sd-button`. Cỡ và màu (`--sd-primary`) theo catalog (2026-10-11) |
| `sd-quick-action` trong trang demo `#c-quick-action` là `position:absolute` | Trang demo nhốt thanh trong khung ảnh | Kit dùng `position:fixed; bottom:90px` | **Không phải lệch**: chính catalog ghi *"Thanh dùng `position:fixed` trong app; ở đây là `absolute` trong khung"*. Giá trị thật lấy từ bản trong bundle `#c-tree` (2026-10-11) |
| `.sd-view-mode` / `.sd-view-label` / `.sd-view-value` | Catalog **không có** ba lớp này; chế độ xem chỉ là `<sd-view>` + hai `<div>` | **ĐÃ BỎ 2026-10-11** — 11 chỗ trong `sd-components.js` chuyển sang hàm chung `sdViewHtml()` | Kit từng bỏ thẻ `<sd-view>` vì hồi đó nó chưa phải component ("thẻ chết"). Dựng `sd-view` 2026-10-11 làm lý do đó hết hiệu lực. Kèm theo: bỏ `gap:2px`, bỏ `color:--sd-black500` trên giá trị, và giá trị rỗng đổi từ `—` sang `--` (EMPTY_STR) |
| Nút xoá của `sd-input` | `<button class="sd-clear-btn sd-hover">` tròn 20px, `visibility:hidden` cho tới khi khung hover/focus | **ĐÃ ĐỔI 2026-10-11** — trước là `<span class="sd-input-clear">` tuyệt đối ở mép phải, luôn hiện | Bắt được khi đọc markup `#c-input-color`. Lớp khai ở tầng dùng chung vì `sd-autocomplete` dùng đúng lớp này |
| `scrollTop()` của `[sdScroll]` | Directive không khai `exportAs`, phải lấy qua `@ViewChild(SdScrollDirective)` | Kit mở ra thành `window.sdScrollTop(el \| selector)` | Web Component không có `@ViewChild`; hàm toàn cục là đường ngắn nhất và vẫn đúng hành vi (đưa vùng về đầu) (2026-10-11) |
| Nút sao chép của `[sdHoverCopy]` | Inline SVG 14px + toàn bộ số đo bằng **inline style** trên nút do directive chèn | `<span class="material-icons-outlined">content_copy</span>` + class `.sd-hover-copy-btn` / `.sd-hover-copy-tip` | Rule 4 (không inline SVG cho icon) và Rule 11 (không hardcode style trên element) của `AGENTS.md`. Giá trị tính ra giống hệt (2026-10-11) |
| `a[sdHref]` — link nội bộ | Chặn reload, điều hướng bằng **Angular Router**, tự tách query string thành `queryParams` | Kit điều hướng thường bằng `window.location.href` | Kit là prototype tĩnh, không có Router. Link ngoài (`http(s)`) thì mở tab mới đúng catalog (2026-10-11) |
| `*sdDesktop` / `*sdMobile` — nhận dạng thiết bị | `BrowserUtilities.isMobile()` của thư viện | Kit dò `navigator.userAgent` | Không có mã nguồn của `BrowserUtilities` trong catalog; hành vi "kiểm tra MỘT LẦN lúc khởi tạo, không theo dõi resize" thì giữ đúng (2026-10-11) |
| ~~`[itemTemplate]` / `sdOrgChartItemDef` (sd-org-chart)~~ **ĐÃ DỰNG 2026-10-13** dạng property `itemTemplate = function (ctx) → HTML` (cùng `ctx` thư viện), như `selectedTemplate` của sd-select; ghi chú cũ giữ dưới đây | `ng-template` thay thẻ node | **Không dựng** | Cơ chế template của Angular, không mirror được sang Web Component (2026-10-11) |
| Quy tắc "tối đa MỘT thẻ active" (bpm-filter-scorecard) | Catalog để **trang cha** giữ (`activeCard.update(...)` trong `component.ts`) | Kit bắn `sd-filter-toggle` kèm `{key, active}` và KHÔNG tự bỏ chọn thẻ khác | Giữ đúng phân vai của catalog: component chỉ báo, trang quyết. Trang preview làm đủ vòng để minh hoạ (2026-10-11) |
| Icon lọc của `bpm-filter-scorecard` khi active | `material-icons` (đặc); thường/hover `material-icons-outlined` | **ĐÃ ĐỔI theo catalog 2026-10-12** — trước luôn rỗng | Khác `bpm-kpi-card`: ở đây đặc/rỗng là TÍN HIỆU TRẠNG THÁI của chính component (cùng ngoại lệ Rule 4 như dấu tích `sd-checkbox`), và `sd-scorecard` của kit vốn đã làm y hệt |
| **`sd-scorecard` — ĐÃ GỠ 2026-10-12** | Catalog **không có** component này | Kit từng có `sd-scorecard` theo Figma OMEU (300×80 / 160×60, 5 màu `meaning`) | **Builder quyết gỡ** theo Rule 18 ("Gỡ, dùng thẻ catalog"). Đừng dựng lại — dùng `bpm-filter-scorecard` / `bpm-kpi-card`. `uy-quyen-noi-bo.html` còn một luật CSS mồ côi `.summary-grid sd-scorecard`, vô hại |
| Icon của `bpm-kpi-card` | Catalog dùng `material-icons` (đặc) | **ĐÃ ĐỔI theo catalog 2026-10-12 — QUYẾT ĐỊNH CỦA BUILDER** (trước: outlined theo Rule 4) | Ngoại lệ Rule 4 riêng cho component này; đừng sửa ngược |
| Lớp `.kpi-card` của mẫu HTML viết tay cũ (components.css) | — | Trùng tên lớp bên trong `bpm-kpi-card`; nay khai `.kpi-card:not(bpm-kpi-card > .kpi-card)` | Giữ cho trang đã sinh; mẫu đã bỏ khỏi `generate-components.md`. Khi chắc không còn trang nào dùng thì gỡ hẳn cả khối `.kpi-card*` cũ (2026-10-12) |
| **Chữ thanh tiêu đề `sd-modal-resizable` là chữ TỐI trên nền xám** | Nút mang lớp `.c-action--white`, nhưng bundle CSS catalog **không có luật nào tô trắng** cho nó hay cho `.modal-resizable__title` | Kit mirror kết quả thật: không khai `color`, chữ thừa hưởng `#212529` trên nền header `#5d6165` | Cùng loại với màu checkbox indigo của `sd-tree`: tên lớp nói một đằng, CSS thật làm một nẻo. Đã dựng lại nguyên văn CSS catalog trong trình duyệt để đo, không đoán. **Chờ Builder quyết** giữ hay tô trắng cho dễ đọc (2026-10-11) |
| ~~Menu toán tử của `sd-operator`~~ **ĐÃ SỬA 2026-10-13** — menu nay nằm trong `.cdk-overlay-pane` của `body > .cdk-overlay-container` như overlay CDK, host bỏ `position:relative`; ghi chú cũ giữ dưới đây | Overlay CDK trong `cdk-overlay-container` ở `body` | Lớp nổi là **con** của host; thêm `position:relative` trên host | Cùng kiểu lệch đã ghi cho `sd-tree` / `sd-query-bar` / `sd-autocomplete`. Tên lớp và số đo bên trong giữ đúng catalog (2026-10-11) |
| Icon toán tử của `sd-operator` là **inline SVG** | 17 glyph riêng (hai gạch = bằng, mũi tên hai đầu = trong khoảng…) | Giữ nguyên SVG của catalog | Rule 4 của `AGENTS.md` cấm inline SVG cho **icon chọn theo tên**; đây là glyph của chính component — cùng ngoại lệ đã áp cho dấu tích `sd-checkbox` (2026-10-11) |
| ~~`editable` · `(editingChanged)` (sd-modal-resizable)~~ **ĐÃ DỰNG 2026-10-13** theo mã thư viện: `toggleEditable()` → `sd-editing-changed {editing}`; template thư viện cũng không có UI nào; ghi chú cũ giữ dưới đây | Bảng API có khai | **Không dựng** | Catalog chỉ nêu tên, không ví dụ, không markup nào mang trạng thái "đang sửa". Dựng là đoán (2026-10-11) |
| Tooltip hai nút đếm của `sd-import-excel` **ghi ngược nhau** | Catalog: nút **warning** chú thích *"Số dòng dữ liệu có lỗi"*, nút **error** chú thích *"Số dòng dữ liệu có cảnh báo"* | Kit chép **nguyên văn**, kể cả chỗ ngược | Gần như chắc chắn là nhầm trong catalog, nhưng sửa là cố ý lệch mốc chuẩn. **Chờ Builder quyết** (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-import-excel`]** Đọc FILE EXCEL thật (sd-import-excel) | Đọc `.xlsx` người dùng chọn, tách sheet, map cột | **Không dựng** — kit mở `setData(rows)` để trang nạp dữ liệu đã đọc | Cần thư viện đọc Excel; kit là prototype tĩnh, AGENTS.md không cho thêm phụ thuộc. Toàn bộ màn xem trước + luật kiểm + trạng thái dòng thì dựng đủ (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-import-excel`]** `option.sheets` · `option.transform` · `option.validateItems` · `option.limit` (sd-import-excel) | Bảng API có khai | **Không dựng** | Đều gắn với bước ĐỌC FILE vốn không dựng. `validateItem` (số ít) thì có ví dụ đầy đủ nên kit dựng (2026-10-11) |
| `.sd-table` / `.table-responsive` / `.empty-state-wrapper` của `sd-import-excel` | Catalog khai ở mức TOÀN CỤC trong section | Kit bó dưới `sd-import-excel` | `.sd-table` quá chung — kit đã có **thẻ** `<sd-table>` riêng. Để lớp cùng tên ở tầng toàn cục là mời lỗi (2026-10-11) |
| `.mr-2` = 2px · `.px-4` = 4px (sd-import-excel) | Thang utility của catalog | Khai đè **trong phạm vi** `sd-import-excel` | Kit đã có `.mr-2` = `var(--space-2)` = 8px và `.px-4` = 16px, đang dùng khắp nơi. Lặp lại đúng bẫy `.mb-2` của `sd-label` (2026-10-11) |
| Dialog **"Ngữ cảnh QC cho Robot Framework"** (sd-autoid-inspector) | Catalog có CSS `__context-backdrop` / `__context-dialog` / `__context-header` / `__context-form` / `__context-actions` + `@media(max-width:560px)` | **Không dựng**, và cũng **không chép CSS** | Chính ghi chú cuối mục catalog ghi *"dialog 'Ngữ cảnh QC cho Robot Framework' không dựng"* — có CSS mà không có markup mẫu thì dựng là đoán (2026-10-11) |
| `__success-card` · `__empty` (sd-autoid-inspector) | Có CSS trong bundle catalog | **Không dựng** | Không biến thể nào của catalog render hai khối này. Hệ quả: tab Audit lúc 0 lỗi chỉ còn ba ô thống kê, không có thẻ "mọi thứ ổn" (2026-10-11) |
| Sinh bộ test **Playwright / Robot Framework** (.zip) (sd-autoid-inspector) | Gọi host generator ở `config.host`, tải về `.zip` | Dựng **giao diện** đúng catalog; bấm vào thì hiện `__export-message.is-error` báo kit không gọi host | Cần dịch vụ ngoài; kit là prototype tĩnh chạy cả bằng `file://`. Markup + CSS vẫn nguyên văn catalog, chỉ câu chữ thông báo là của kit (2026-10-11) |
| Mặc định của `config.requireSelectors` (sd-autoid-inspector) | Catalog chỉ cho ví dụ `['sd-input','sd-select','sd-date','sd-button']`, không nêu mặc định | Không khai thì kit đòi autoid ở **mọi** thẻ `sd-*` quét được | Phải chọn một mặc định mới chạy được. Trang preview khai hẹp lại đúng kiểu ví dụ catalog (2026-10-11) |
| Bộ chip **State** của sd-autoid-inspector | Mẫu catalog cho `sd-date` **không** có chip `disabled=`, còn `sd-select`/`sd-input-number` thì có | Kit dùng MỘT bộ chung cho mọi ô nhập: `disabled` · `empty` · `required?` · `invalid?` · `error:?` | Catalog không nêu quy tắc nào sinh ra khác biệt đó; hai mẫu mâu thuẫn nhau. Quy tắc **màu** chip thì suy đúng từ mẫu, không đoán (2026-10-11) |
| `data-autoid` của kit **không nằm trên host** | Thư viện thật gắn lên host bằng `@HostBinding('attr.data-autoId')` | `sd-button` / `sd-select` / `sd-checkbox` / `sd-radio` gắn xuống phần tử BÊN TRONG; nhóm gọi `sdSyncAutoId` thì gắn lên host | Lệch có sẵn từ trước, chỉ lộ ra khi dựng `sd-autoid-inspector`. Inspector dò thêm một cấp thay vì sửa lại 4 component đang chạy — sửa là đụng mọi test đang ghim vị trí cũ. **Nếu Builder muốn thống nhất về host thì đây là việc một đợt riêng** (2026-10-11) |
| Nhóm **"Inside &lt;autoid bảng&gt;"** không có demo sống trong kit | Catalog gom các `sd-*` nằm trong một `sd-table` thành bảng riêng | Kit **có dựng**, nhưng trang preview không minh hoạ được | `sd-table` của kit vẽ ô từ `columns`/`data`, không bao giờ chứa `sd-*` lồng bên trong. Đã ghim bằng cây DOM dựng tạm trong `test-batch6.mjs` (2026-10-11) |
| "Top-level" tính theo tổ tiên **có autoid**, không phải tổ tiên `sd-*` | Catalog chạy trên trang giả lập không có thẻ bọc | Kit: tổ tiên `sd-*` gần nhất mà CHÍNH NÓ có autoid; thẻ bọc không autoid (`sd-section`) là trong suốt | Mọi trang kit đều bọc trong `sd-section`; theo đúng chữ catalog thì bảng "Top-level elements" rỗng sạch (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-mini-editor`]** Tệp `sd-ckeditor-styles.css` chỉ có **phần dùng tới** | Tệp thật ~148 KB (toàn bộ CSS CKEditor 5 + ghi đè của sd) | Kit có **134 rule** — đúng phần catalog in ra | Catalog chỉ trích phần dùng tới; phần còn lại không ở đâu để chép. Đủ cho `sd-mini-editor`; dựng `sd-editor` / `sd-document-builder` sau có thể phải bổ sung (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-mini-editor`]** Icon toolbar CKEditor (2026-10-13: `sd-editor` nay cũng là CKEditor thật) | `<svg class="ck ck-icon … ck-button__icon">` vẽ lại gần đúng | `<span class="ck ck-icon ck-reset_all-excluded ck-icon_inherit-color ck-button__icon material-icons-outlined">` | Rule 4 của `AGENTS.md`. **Giữ nguyên bộ lớp** của catalog, chỉ đổi thẻ — thiếu `ck-button__icon` là rule mờ icon lúc `ck-disabled` không khớp (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-mini-editor`]** Panel gợi ý mention (sd-mini-editor) | CKEditor gắn `.ck-body-wrapper` vào `body`, cạnh con trỏ | Panel là **con** của host, đặt tuyệt đối | Catalog cũng chỉ đặt tuyệt đối trong khung demo (`.mini-demo-balloon` — CSS của trang catalog, không phải thư viện). Cùng kiểu lệch đã ghi cho sd-operator / sd-tree / sd-autocomplete (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-mini-editor`]** `option.outputFormat: 'markdown'` (sd-mini-editor) | Bảng API có khai | Kit đổi những thẻ có tương đương một-một (`strong`/`em`/`a`/`p`/`ul`/`ol`/`li`/mention), phần còn lại giữ HTML | Catalog chỉ nêu tên tuỳ chọn, không in ra chuỗi markdown mẫu nào. Dựng đủ là đoán quy ước của thư viện (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-mini-editor`]** Nút toolbar của `sd-mini-editor` **không hoạt động** | CKEditor thật: in đậm/nghiêng/gạch chân, màu chữ, danh sách, liên kết | Kit dựng nút, không gắn lệnh | Đúng mức catalog tự ghi: *"vùng soạn thảo gõ được; nút toolbar không hoạt động"*. Dựng lệnh thật là viết lại một phần CKEditor (2026-10-11) |
| Viền vùng soạn thảo `sd-mini-editor` **trong suốt** | Component khai `border: var(--ck-focus-ring)` (= `1px solid #ccced1`) | Kit mirror kết quả thật: viền trong suốt | Rule nền `.ck.ck-editor__editable_inline{border:1px solid #0000}` (2 lớp) hơn điểm rule component (1 lớp + 1 thẻ). Tương quan điểm y hệt trong catalog nên catalog cũng không có viền — cùng loại với nhãn bước `sd-stepper` (2026-10-11) |
| Tô màu `css` / `scss` của `sd-code-editor` | PrismJS đầy đủ ngữ pháp | Kit tách ở mức selector · property · variable · number · atrule · comment | Catalog **không có ví dụ** `css`/`scss` (chỉ json/typescript/markup), chỉ có bảng màu `.token.*`. Tách sâu hơn là đoán ngữ pháp Prism (2026-10-11) |
| `sd-ckeditor-styles` không có trang preview riêng | Catalog xếp là một mục riêng | Kit giải thích trong một `sd-section` của trang `mini-editor.html` | Component không render gì — trang preview rỗng thì vô nghĩa. Vẫn có thẻ thật chạy trên trang đó để kiểm (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-editor`]** `[form]` (FormGroup) của `sd-editor` | Nối control vào FormGroup của Angular Reactive Forms | **Không dựng**; `key` thì giữ | Web Component không có FormGroup. Validate thì kit mở `[validator]`, `required`, `maxlength`, `inlineError` — đủ cho prototype (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-editor`]** Thứ tự ưu tiên câu lỗi của `sd-editor` | Catalog chỉ cho hai câu lỗi rời (required, maxlength), không nêu thứ tự | Kit: `inlineError` > `[validator]` > `required` > `maxlength` | Phải chọn một thứ tự mới chạy được. Cùng kiểu với precedence lỗi đã ghi cho `sd-input` (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-editor`]** Nút toolbar + dropdown cỡ chữ/màu chữ của `sd-editor` | CKEditor thật | Kit dựng nút, không gắn lệnh | Đúng mức catalog tự ghi: *"nút toolbar và dropdown cỡ chữ/màu chữ không hoạt động"* (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-render` (+ `sd-radio` nhóm)]** `sd-form-render` dựng **component thật**, không dán DOM Material | Catalog dán `mat-form-field` / `mdc-notched-outline` / `mat-radio-button` đã render | Kit dựng thẳng `sd-input`, `sd-select`, `sd-date`, `sd-input-number`, `sd-textarea`, `sd-radio`, `sd-upload-file` | Chính ghi chú catalog nói đó là "DOM đã render của sd-input…". Kit chạy được các component đó nên mirror đúng hơn. Khung ngoài (`.row`, `.col-*`, `lib-*`) vẫn chép nguyên văn (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-render` (+ `sd-radio` nhóm)]** Nhóm `radio` của `sd-form-render` | Catalog gói cả nhóm trong một thẻ `<sd-radio>` (Angular component của nó là group) | Kit dựng `sd-label` + hàng `sd-radio` trong `.c-radio-group-row` | `sd-radio` của kit là MỘT nút, không phải group. Không gói lại được mà không đổi API component đang chạy (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-render` (+ `sd-radio` nhóm)]** Biểu thức FEEL của `sd-form-render` | "ẩn/bắt buộc/vô hiệu theo biểu thức" (FEEL) | Kit nhận boolean HOẶC hàm `(entity, setVariables) => boolean` | Catalog **không in ra cú pháp FEEL nào**. Dựng trình thông dịch FEEL là đoán cả một ngôn ngữ (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-render` (+ `sd-radio` nhóm)]** Kiểu `break` của `sd-form-render` | Có trong danh sách kiểu của catalog | **Không dựng** | Catalog nêu tên nhưng không có ví dụ, không markup. Theo luật "không được tự đoán" (2026-10-11) |
| Kiểu `checkbox` của `sd-form-render` | Có trong builder | **Không dựng** | Chính catalog ghi "kiểu checkbox chỉ có trong builder — lib-item của form-render không render nó" (2026-10-11) |
| Side-drawer "Tạo mới/cập nhật" của `lib-table` | Mở drawer thêm/sửa dòng | **Không dựng**; nút "Thêm mới" chỉ bắn `sd-form-add-row` | Catalog ghi "side-drawer không mở". Bảng cũng là bảng tĩnh đúng như catalog (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-render` (+ `sd-radio` nhóm)]** Chế độ xem của `radio` / `upload` trong `sd-form-render` | Catalog render hai dòng `T14R`/`T14M` (radio) và `.text-secondary` + danh sách tệp (upload), **không** qua `<sd-view>` như các control khác | Kit chép đúng chỗ mâu thuẫn đó | Catalog tự mâu thuẫn với chính nó; sửa cho nhất quán là cố ý lệch mốc chuẩn. Cùng loại với tooltip ngược của `sd-import-excel` (2026-10-11) |
| `.col-1`..`.col-12` của `sd-form-render` | Catalog chỉ dùng tới `col-6` và `col-12` | Kit sinh đủ 12 mức | `layout.columns` là lưới 12 cột nên cấu hình khác hẳn sinh ra `col-3`, `col-4`… Mở rộng có chủ ý (2026-10-11) |
| ~~Ô chọn trường của `sd-query-builder` chỉ hiện NHÃN~~ **ĐÃ SỬA 2026-10-13** | Catalog hiện **icon + nhãn** (`.qb-opt` + `.qb-opt-icon` + `.qb-opt-label`) | Kit nay dựng đúng mẫu đó qua `sd-select.selectedTemplate` (≙ `sdSelectedDef`) | Xem mục `sd-query-builder` 2026-10-13 |
| Chuỗi toán tử ở `mode="view"` | Catalog in ra đúng NĂM cái: `in` · `between` · `>` · `=` · `<` | Mười hai mã còn lại kit dùng ký hiệu SQL thông dụng (`>=`, `<=`, `!=`, `not in`, `like`, `is null`…) | Phải có chữ cho mọi toán tử mới chạy được `mode="view"`. Năm cái catalog in ra thì giữ nguyên văn (2026-10-11) |
| Bảng toán tử hợp lệ theo kiểu trường (`sd-query-builder`) | Catalog không nêu | Kit suy từ đúng các toán tử catalog dùng cho từng kiểu, rồi thêm các mã cùng họ; `field.operators` ghi đè | Không có bảng thì không lọc được danh sách toán tử. Lựa chọn của kit, sửa được bằng cấu hình (2026-10-11) |
| Ô chế độ ngày của `sd-query-builder` | Catalog chỉ in "Tương đối" và đơn vị "ngày trước" | Kit thêm "Ngày cụ thể" + ba đơn vị tuần/tháng/năm trước | Một lựa chọn duy nhất thì ô select vô nghĩa. Mở rộng có chủ ý (2026-10-11) |
| `sd-query-builder` của kit **mở được** menu toán tử và panel select | Catalog ghi "menu toán tử và panel của select không mở" | Kit dùng `sd-operator` + `sd-select` chạy thật nên mở được | Lệch theo hướng **nhiều hơn** mức catalog, bằng component đã dựng từ trước. Nếu Builder muốn đúng y catalog thì thêm `disabled` — nhưng khi đó component mất hết tác dụng (2026-10-11) |
| Thanh công cụ `sd-document-builder` **không dính** (sticky) | Component khai `position: sticky` cho `.ck-editor__top` | Kit mirror kết quả thật: `position: static` | Rule nền `.ck.ck-reset_all{…position:static}` (2 lớp) hơn điểm rule component (1 lớp + 1 thẻ). Tương quan điểm y hệt trong catalog nên catalog cũng không dính — **lần thứ tư** cùng loại (nhãn `sd-stepper`, nút `.c-action--white`, viền `sd-mini-editor`) (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-builder`]** Lớp `.msi` của `sd-form-builder` | Khai font **Material Symbols Rounded** | Kit đổi sang `'Material Icons Outlined'` | Cả portal lẫn kit đều không nạp Material Symbols; chính catalog ghi "ở đây cho rơi về Symbols Outlined; trên portal thật biểu tượng có thể hiện thành chữ". Rule 4 của `AGENTS.md`. Hai tên icon chỉ có ở Symbols (`123`, `code_blocks`) có thể hiện thành chữ (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-builder`]** Kéo-thả CDK của `sd-form-builder` | Kéo component từ palette, kéo co dãn cột, kéo đổi thứ tự dòng | **Không dựng** | Cần Angular CDK DragDrop; dựng lại là viết một thư viện kéo-thả. Chính catalog ghi "kéo-thả (CDK) không hoạt động" (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-builder`]** Bốn modal của `sd-form-builder` | Xem JSON · Cấu hình biến · Cấu hình xác thực · trình dựng biểu thức FEEL | **Không dựng** — nút có, bấm không mở | Catalog ghi "Không mở các modal… chỉ hiện ô 'FEEL'". Nội dung bốn modal không có markup nào để chép (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-builder`]** Thuộc tính của control `html` (`sd-form-builder`) | Dùng CKEditor | **Không dựng** | Chính catalog ghi "thuộc tính của control html dùng CKEditor không được dựng" (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-document-builder`]** `exportWord()` của `sd-document-builder` | Xuất `.doc` kèm header/footer | Kit dựng file Word **dạng HTML** (`application/msword`) có namespace Office | Không thêm thư viện sinh .docx (AGENTS.md). Word mở được file HTML này; `[PAGE]`/`[TOTAL]` giữ nguyên dạng văn bản, không thành mso-field-code thật (2026-10-11) |
| **[ĐÃ THAY THẾ 2026-10-13 — CKEditor thật, xem mục `sd-document-builder`]** Biến `data-binding="html"` của `sd-document-builder` | Khối nét đứt nhận nội dung HTML | CSS có chép đủ, nhưng **không có demo** | Catalog chỉ in ra CSS cho trạng thái này, không có markup mẫu nào dùng nó. `bind(id, value, 'html')` của kit đặt được trạng thái đó (2026-10-11) |

## Rà soát toàn kit theo catalog `@sd-angular/core` 19.0.10 — 2026-10-12

Quét **từng selector** của catalog so với CSS + JS kit. Những gì SỬA ĐƯỢC đã sửa (xem CHANGELOG v2.12.0, mục "RÀ SOÁT TOÀN BỘ"). Bảng dưới là phần **cố ý không sửa**, kèm lý do — để lần sau không ai dựng lại rồi tưởng là phát hiện mới.

| Chỗ | Catalog | Kit | Vì sao không đổi |
|---|---|---|---|
| `.c-quick-action` và `.toast-container` dùng `position:absolute` | `absolute` | `fixed` | Catalog đặt mọi demo trong một khung `.cmp` có `position:relative` nên `absolute` neo vào khung demo. Trong trang thật thì nút hành động nhanh và toast phải neo vào **viewport** — đổi sang `absolute` là làm hỏng chức năng để khớp một chi tiết của trang trình bày. **Chờ Builder quyết** |
| ~~`sd-table` — `tr.c-first-header{height:40px}`~~ **DÒNG NÀY SAI, ĐÃ XOÁ 2026-10-12** | Catalog **KHÔNG** chia header hai hàng. `#c-table` chỉ có MỘT `<tr class="c-first-header">`, mỗi `<th>` chứa `div > (div.c-header-title + column-filter)` — đúng y cấu trúc một hàng của kit. `height:40px` là chiều cao TỐI THIỂU, hàng vẫn giãn theo nội dung (đo trên catalog: 92px) | Kit gộp tiêu đề + ô lọc vào **một** `<tr>` — **ĐÚNG** | Dòng cũ kết luận từ tên class `c-first-header` chứ không mở DOM ra xem. Cùng loại sai với ba ca đã ghi ở `lessons.md` mục "kết luận về thứ chưa mở ra xem". Hệ quả: hai vòng rà soát trước coi đây là nợ cấu trúc trong khi không có nợ nào |
| `sd-table` — `column-filter .c-inline-column .mat-mdc-text-field-wrapper{background:#fff}` | Lớp bọc ô lọc trong header | Kit không có lớp bọc tên này | Rule duy nhất của class này nhắm `.mat-mdc-text-field-wrapper` — nội thất Material, kit không có. Thêm class rỗng chỉ để "có tên" là trang trí |
| `sd-date` / `sd-datetime` — `.c-form-field-date-input` / `.c-form-field-datetime-input` | `mdc-notched-outline__notch{max-width:calc(100% - 60px)}` | Không dựng | Cắt khe nhãn của `mdc-notched-outline` — kit vẽ viền thật + nền trắng sau nhãn (lệch đã ghi từ trước). Không có khe thì không có gì để giới hạn |
| ~~`sd-textarea` — `.sd-inline-textarea`~~ **ĐÃ DỰNG 2026-10-12** | Biến thể `viewed='inline'` — catalog liệt kê trong bảng API `#c-textarea` và có ô demo riêng (*"mat-form-field bị làm phẳng, nền xám nhạt"*) | Kit nay dựng đủ sáu luật, ô vẫn sửa được | Lý do hoãn cũ (*"không rõ đây là biến thể công khai hay style riêng của trang demo"*) hết hiệu lực: bản catalog cục bộ ghi rõ trong bảng API. Bản 2.7 MB trước đó chỉ cho thấy class dùng một lần |
| ~~`sd-chip-calendar` — `.sd-chip-calendar-selected-date`~~ **DÒNG NÀY SAI, ĐÃ SỬA 2026-10-12** | Ngày đã chọn: nền `--sd-primary-light`, chữ `--sd-primary`, bo tròn 50% | **Kit nay dựng đúng như catalog** | Lý do cũ ("do script của trang catalog gắn, không phải của thư viện") là **sai**: lớp này có luật CSS thật trong `css/components/chip-calendar.css`, bó trong `#c-chip-calendar`, và nhãn biến thể của catalog cũng ghi *"ngày đã chọn tô --sd-primary-light"*. `.mat-calendar-body-selected` (nâu đặc + chữ trắng) là của `sd-date`/`sd-date-range`, KHÔNG phải của chip-calendar — hai kiểu khác nhau, không phải một |
| `sd-modal-resizable` — `.modal-resizable__icon` | Hai rule (`border:0;background:transparent;color:#212121` và `.mat-icon{float:left}`) | **2026-10-13: đã chép** (cùng toàn bộ CSS catalog), vẫn không phần tử nào mang lớp này | Class **không xuất hiện lần nào** trong markup của catalog → "khai mà không ăn", ca thứ năm. Dựng thì không có gì để nhìn thấy khác đi |
| `#c-form-generic` / `#c-form-builder` — `sd-textarea{display:block;max-width:100%}`, `sd-radio{height:100%;display:flex;flex-direction:column}`, `sd-select/sd-input/sd-date/sd-input-number{display:block;max-width:100%}` | Rule bọc trong phạm vi **mục demo** | Không mirror ra toàn cục | Đây là style **của trang trình bày** để xếp các ô vào lưới demo, không phải của component. Mirror `sd-radio{display:flex;flex-direction:column}` ra toàn cục sẽ bẻ gãy mọi nhóm radio xếp ngang trong kit |
| **[ĐÃ THAY THẾ 2026-10-13 — xem mục `sd-form-render` (+ `sd-radio` nhóm)]** `sd-form-render{display:contents}` | Có | Kit để `display:block` | Catalog gộp nó chung một rule với `lib-item`, `lib-textfield`, `lib-textarea`… — tức là đang làm **trong suốt các thẻ bọc của Angular**, không phải tuyên bố về `sd-form-render`. Kit dựng component thật (lệch đã ghi) nên host là thẻ có thật và cần hộp của chính nó |
| Tiện ích khoảng cách `.mr-2` `.mb-2` … | `margin:2px` (số pixel thẳng) | `var(--space-2)` của kit | Đã ghi từ đợt trước; đổi sẽ xê dịch mọi trang pattern đang dùng. Chờ Builder |
| `sd-select` — `.sd-select-panel`, `.sd-multiple` | Panel bung bằng CDK overlay gắn vào `body` | Kit tự dựng menu là con của host | Đã ghi từ đợt trước — khác tầng hạ tầng |
| `sd-upload-file` — thư viện ảnh (`image-gallery`, `main-image-container`, `thumbnail-*`, `next-icon`, `back-icon`) | Xem ảnh lớn + dải ảnh nhỏ + nút trái/phải | Không dựng | Catalog chỉ có CSS, **không có markup mẫu** nào dùng bộ class này. Luật "không được tự đoán" |
| ~~`sd-query-bar` — popover/menu (`c-chip-popover`, `c-pop-*`, `c-field-picker-menu`, `c-saved-filters-menu`, `c-sf-*`)~~ **ĐÃ DỰNG 2026-10-13** | `mat-menu` của CDK | Dựng đủ 3 popup theo CSS + markup catalog, trùng toạ độ — xem mục `sd-query-bar` 2026-10-13 | (trước: "Không dựng") |
| `sd-autoid-inspector` — `__context-*` | Menu ngữ cảnh | Không dựng | Đã ghi từ đợt trước |
| `sd-inform` — `inform-again` | Nút "hiện lại" của trang demo | Không dựng trong component; trang preview có nút "Hiện lại" riêng (2026-10-13) | Thuộc trang trình bày, không thuộc component |

### `sd-modal` — rà soát riêng theo `#c-modal` (2026-10-12)

Đã dựng harness so **computed style từng phần tử** giữa CSS+markup nguyên văn của catalog và `sd-modal` của kit. Sau khi sửa 6 chỗ (xem CHANGELOG), mọi số đo đều khớp. Phần dưới là chỗ **cố ý còn khác**.

| Chỗ | Catalog | Kit | Vì sao giữ |
|---|---|---|---|
| ~~Hai nút footer **dính nhau**~~ **ĐÃ THEO CATALOG 2026-10-13** — kit nay 0px; `SdConfirmService` gắn `class="ml-8"` cho nút Đồng ý như thư viện; ghi chú cũ giữ dưới đây | `<div class="ml-auto"><sd-button…><sd-button…></div>` — không gap, không margin, Angular `preserveWhitespaces:false` nên hai nút sát nhau **0px** | Kit để **8px** giữa hai nút | 0px là hai nút chạm nhau — phạm Rule 15 của `AGENTS.md` ("không để hai block chạm nhau thiếu khoảng cách"). **Chờ Builder quyết**: khớp catalog tuyệt đối (0px) hay giữ 8px cho đọc được |
| ~~`aria-label` của nút X~~ **ĐÃ THEO CATALOG 2026-10-13** (`"Close"`) | `"Close"` (tiếng Anh) | `"Đóng"` | Toàn bộ chuỗi hiển thị của kit theo VI_MESSAGES; để tiếng Anh thì trình đọc màn hình tiếng Việt đọc lạc. Lệch có lợi cho người dùng |
| ~~Kit **gộp hai tầng** của catalog làm một~~ **ĐÃ SỬA 2026-10-13** — dựng đủ cây overlay CDK + MatDialog | `.mat-mdc-dialog-surface` (nền/bo/bóng/cuộn) bọc `.sd-modal-root` (bố cục dọc) | Một thẻ `.sd-modal-root` mang cả hai vai | Tầng `surface` là của Angular Material, kit không có. Số đo tổng hợp đã đo khớp |
| ~~Bung bằng overlay riêng, không phải CDK~~ **ĐÃ SỬA 2026-10-13** (cây DOM CDK đủ tầng; còn khác chỗ đặt — xem mục sd-modal 2026-10-13) | `.cdk-overlay-container` + `.cdk-overlay-pane` gắn vào `body` | `sd-modal` là thẻ `position:fixed` tự dựng `.sd-modal-backdrop` + `.sd-modal-panel` | Khác tầng hạ tầng, cùng loại lệch đã ghi cho `sd-select` / `sd-datetime` |
| ~~Slot `sdHeader` và `sdFooter` (vùng GIỮA)~~ | Không có trong API catalog | **ĐÃ GỠ 2026-10-12** | Builder soi ra và chốt "kit phải tuân theo Core UI". Chỉ trang preview `modal.html` dùng, đã dựng lại theo đúng 5 biến thể của catalog. `sd-side-drawer` và `sd-modal-resizable` vẫn giữ `[sdFooter]` vì API của HAI component đó thật sự có |
| Bottom sheet luôn dùng dạng `-large` | Material gắn lớp `mat-bottom-sheet-container-large` theo breakpoint; dạng gốc là `min-width:100vw`, **không bo góc** | Kit luôn dùng số đo `-large` (min 512 / max calc(100vw-256px) / bo trên 4px) | Catalog **không nói breakpoint** đó là bao nhiêu, và chỉ chụp đúng dạng `-large`. Luật "không được tự đoán" |
| `height` và `color` là input **chết** | Catalog ghi: *"Ở bản 19.0.10, template không dùng `color` và `height`"* | Kit nhận attribute nhưng **không áp** | Giữ attribute để markup cũ không vỡ, y như thư viện. `color` đã bỏ từ 10-11, `height` bỏ nốt 10-12 |
| Icon nút X | `<mat-icon class="material-icons">` (filled) | `<span class="material-icons-outlined">` | Rule 4 của `AGENTS.md` — lệch toàn cục đã ghi từ lâu |

### `sd-button` — trọng số chữ: catalog TỰ MÂU THUẪN (2026-10-12)

Builder thấy chữ trong nút mỏng, yêu cầu kiểm cả xem **catalog có đúng không**. Đo bằng harness (nhúng CSS `#c-button` + khối token M3 toàn cục của catalog):

| Cỡ | Catalog khai gì | Trọng số THẬT |
|---|---|---|
| `c-sm` | `font-weight: 400` (khai rõ) | **400 Regular** |
| `c-md` | `font-weight: 400` (khai rõ) | **400 Regular** |
| `c-lg` | **không khai gì** | **500 Medium** |

Vì sao `c-lg` ra 500: tầng Material khai `font-weight: var(--mat-button-*-label-text-weight, var(--mat-sys-label-large-weight))`. Biến thứ nhất **không được khai ở đâu trong 2.7 MB catalog** (grep: 0 lần), biến thứ hai `--mat-sys-label-large-weight: 500` khai **toàn cục trên `html`** (token M3 của `@angular/material` 20.2.14, prebuilt azure-blue). Nên nền là 500; `sd-button` đè 400 cho sm/md và **quên** lg.

**Đây là mâu thuẫn của chính thư viện.** Hai lần khai rõ 400 so với một lần bỏ sót ⇒ nhiều khả năng thư viện *định* 400 cho cả ba, và `c-lg` ra 500 là lỗi sót. Nhưng catalog là mốc chuẩn, không phải ý định của thư viện.

**Quyết định của Builder (xem ảnh so ba phương án):** **mirror nguyên chỗ mâu thuẫn** — sm/md = 400, lg = 500. Không "dọn" cho nhất quán.

Cài đặt trong kit: rule nền `sd-button .c-button` khai **500** (thay cho cơ chế biến của Material), `.c-sm`/`.c-md` đè 400, `.c-lg` **cố ý không khai**. `test-batch16.mjs` (25 assertion) khoá cả ba con số lại.

> Nếu sau này Builder đổi ý muốn 500 cả ba: chỉ cần **xoá `font-weight: 400`** ở hai rule `.c-sm` và `.c-md`. Không đụng gì khác.

### `sd-tab` — rà soát riêng theo `#c-tab` (2026-10-12)

Builder yêu cầu *"Tiếp tục rà soát phần Tab và kit để update cho chính xác"*. Chạy đủ **ba phép** của `RA-SOAT-2-CHIEU.md` trên 5 biến thể catalog (line · closable · pills · segmented · `color="success"`), harness `tabcmp/` đặt song song kit ↔ catalog và so computed style, ép cùng một chuỗi font dự phòng để bề rộng không lệch do font.

**Năm chỗ ĐÃ SỬA (phép 1 — lệch giá trị):**

| # | Chỗ | Kit cũ | Catalog | Vì sao |
|---|---|---|---|---|
| 1 | `.sd-tab__button` `font-weight` | 400 | **500** | Khối token M3 trên `html` khai `--mat-sys-title-small-weight: 500`; tầng tab đọc biến đó. Nhãn tab mỏng hơn Core đúng một nấc suốt từ đầu |
| 2 | `stretchTabs` | `.sd-tab-group--stretch .sd-tab__button{flex:1 1 0}` | **không có tác dụng** | Theme `portal-fins` đè `.mat-mdc-tab{flex-grow:0!important;min-width:auto!important}` lên trên rule của Material. Đo catalog: 4 tab ra **164/140/197/150px**, không phải 4 × 225. Đã **xoá rule `flex:1 1 0`**, giữ class và `.sd-tab-track{width:100%}` cho khớp API |
| 3 | `.sd-tab-header` căn ngang | không khai | **`justify-content: flex-start`** | Portal đè `.mat-mdc-tab-label-container{justify-content:flex-start!important}` |
| 4 | Nền header biến thể `segmented` | `#f0f3f7` | **`#fff`** | Rule của component có khai `#f0f3f7` thật, nhưng portal đè `.mat-mdc-tab-header{background-color:#ffffff!important}` lên trên. Nhãn biến thể của chính catalog cũng ghi vậy. Ca **"khai mà không ăn"** thứ 8 |
| 5 | Chữ tab đang chọn khi đổi `color` | đổi theo `color` | **luôn `#AE7129`** | Catalog ghi thẳng ở nhãn biến thể: *"color="success" chỉ đổi màu gạch chân và badge; chữ tab active vẫn theo token Material (#AE7129)"*. Kit tách biến riêng `--sd-tab-active-label-text-color`; `--sd-tab-label-active-color` cũ vẫn dùng cho nền viên `pills` và chữ ô `segmented`, nên `color` còn tác dụng ở hai biến thể đó |

**Hai thứ ĐÃ GỠ (phép 3 — kit → catalog, Rule 18):**

| Gỡ gì | Bằng chứng | Mất gì không |
|---|---|---|
| `disableRipple` trên `sd-tab-group` | Không có trong bảng API `#c-tab`. Đến từ gói npm 22.2.12 (mốc chuẩn CŨ). Kit không vẽ ripple, và class `sd-tab-group--no-ripple` nó gắn ra **không có một rule CSS nào** — nhận rồi chẳng làm gì | Không |
| `beforeClose` trên `sd-tab` **+ `sd-modal` + `sd-side-drawer`**, kèm sự kiện `sd-close-error` | Chuỗi `"beforeClose"` xuất hiện **0 lần** trong cả 2,7 MB catalog — không ở bảng API nào, không ở markup, không ở ví dụ. Ba bảng API chỉ phơi `(sdClosed)` · `(close)` · `open()` · `close()` | **Không.** `sd-tab-close` vốn `cancelable: true`, `preventDefault()` trong listener là chặn đóng — đúng cái `(close)` của catalog dùng để làm. Không trang nào của kit dùng `beforeClose` ngoài chính demo của nó ở `preview/components/tab-group.html` (demo đã dựng lại bằng `preventDefault()`) |

**Lệch còn lại — CÓ CHỦ Ý, đừng "sửa cho giống":**

| Chỗ | Catalog | Kit | Vì sao giữ |
|---|---|---|---|
| ~~Cơ chế vẽ gạch chân~~ **ĐÃ SỬA 2026-10-14** (DOM Material — mỗi tab có `.mdc-tab-indicator` như catalog) | `.mdc-tab-indicator__content--underline` trong suốt, màu nằm ở `border-top: 2px solid` | Một `div.sd-tab-indicator` cao 2px tô nền đặc | Khác tầng hạ tầng (kit không có MDC). **Kết quả đo giống nhau**: dày 2px, màu primary, rộng đúng bằng tab đang chọn. Cùng loại lệch đã ghi cho `sd-select`/`sd-datetime` |
| `--sd-tab-disabled-opacity` | — | khai `.5` nhưng rule thật dùng `.4` | Biến **chết** của chính kit, không ai đọc. Giữ để markup cũ không vỡ; số thật `.4` khớp catalog |
| ~~`autoId` trên `sd-tab-group`~~ **ĐÃ GỠ 2026-10-12** | Không có trong bảng API `#c-tab`, markup không có `data-autoid` | Gỡ theo nguyên tắc gỡ `autoId` từng component trong lượt rà soát của nó | — |
