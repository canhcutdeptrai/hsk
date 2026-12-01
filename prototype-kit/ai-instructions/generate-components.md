# Generate — Components, Patterns & Conventions

*Sub-file của `generate.md`. Đọc khi cần: chọn component, dùng pattern, load CSS/JS, tra STATUS_MAP.*

> **Rule UI dùng chung:** khi hướng dẫn trong file này khác [`rule-chung.md`](../rule-chung.md), theo rule-chung (danh sách chỗ đã bị thay: `AGENTS.md` mục „Rule UI dùng chung“). Đọc rule-chung trước và kiểm checklist §10 sau mỗi lần sửa UI.

---

## ⚠️ Quy tắc số 1 — Check DS trước khi viết bất kỳ HTML nào

**Mỗi khi cần render một UI element (nút, badge, input, dropdown, bảng, section card, ...), thực hiện theo thứ tự:**

1. **Check bảng sd-* bên dưới trước** — xem DS đã có component chưa
2. Nếu DS **có sẵn** `sd-*` → **bắt buộc dùng `sd-*`**, KHÔNG dùng raw HTML/CSS class
3. Nếu DS **chưa có** → được phép dùng HTML thuần — ghi comment `<!-- DS chưa có: [lý do] -->`

> Quy tắc này áp dụng cho MỌI thay đổi — tạo mới, thêm field, sửa layout, update section. Không phân biệt Mode A/B/C hay loại BREAD page.

**Lỗi phổ biến nhất cần tránh:**

| ❌ Sai — HTML thuần | ✅ Đúng — sd-* |
|---|---|
| `<button class="btn btn-sm btn-primary">Lưu</button>` | `<sd-button type="fill" color="primary" size="sm" title="Lưu"></sd-button>` |
| `<span class="badge badge-warning">Chờ duyệt</span>` | `<sd-badge color="info" icon="access_time" fontSet="material-icons-outlined" title="Chờ duyệt"></sd-badge>` (trạng thái `waiting` của bảng tra STATUS_MAP) |
| `<input class="form-control" placeholder="Nhập...">` | `<sd-input label="Tên" placeholder="Nhập..."></sd-input>` |
| `<select class="form-select">...</select>` | `<sd-select label="Loại" items='[...]'></sd-select>` |
| `<input type="checkbox"> Đồng ý` | `<sd-checkbox label="Đồng ý điều khoản"></sd-checkbox>` |
| `<input type="radio" name="x">` | `<sd-radio name="x" value="..." label="..."></sd-radio>` |
| `<textarea class="form-control">` | `<sd-textarea label="Ghi chú" rows="4"></sd-textarea>` |
| `<div class="alert alert-warning">...</div>` | `<sd-inform color="warning" title="..." description="..."></sd-inform>` |
| `<div class="rounded-8 flex gap-12" style="background:var(--color-warning-50); border:1px solid var(--color-warning-200)">` + `<span class="material-icons-outlined">` + tiêu đề / mô tả tô màu — **khối thông báo tự dựng, lỗi hay gặp nhất** (icon viền, chữ thân màu cam, viền nhạt, đệm lệch — khác hẳn Core) | `<sd-inform color="warning" title="..." description="..." class="mb-16"></sd-inform>` — Core tự vẽ: viền + nền màu chủ đề, icon ĐẶC 20px, tiêu đề 14px/600 **màu chữ thường** (#212121 — kit lệch catalog có chủ ý, catalog tô tiêu đề màu chủ đề), thân 14px màu chữ thường, đệm 12px 16px. Thân là chữ thuần (`description`) — không `<strong>` / `<br>` (thư viện không nhận HTML trong thân). Đổi chữ bằng JS: `el.setAttribute('description', …)`; ẩn/hiện: `el.style.display`. Icon khác mặc định: `icon="lock"`. Nút trong dải: `<div sdInformAction>…</div>` |

---

## sd-* Components — Bảng tra nhanh

| Cần gì | sd-* Component | Ví dụ |
|--------|---------------|-------|
| Nút bấm | `<sd-button>` | `<sd-button type="fill" color="primary" title="Lưu"></sd-button>` |
| Checkbox (đa lựa chọn) | `<sd-checkbox>` | `<sd-checkbox label="Đồng ý điều khoản" checked></sd-checkbox>` |
| Radio (chọn 1 trong nhiều) | `<sd-radio>` | `<sd-radio name="payment" value="card" label="Thẻ tín dụng" checked></sd-radio>` |
| Trạng thái (lifecycle) | `<sd-badge>` (type mặc định `icon`) + `color` / `icon` tra STATUS_MAP | `<sd-badge color="success" icon="thumb_up" fontSet="material-icons-outlined" title="Đã duyệt"></sd-badge>` |
| Tag/label phân loại (không phải trạng thái — nguồn, cấp, vai trò, số đếm) | `<sd-badge type="round">` | `<sd-badge type="round" color="info" title="SAP HCM"></sd-badge>` |
| Input text | `<sd-input>` | `<sd-input label="Họ tên" placeholder="Nhập..." required></sd-input>` |
| Dropdown chọn | `<sd-select>` | `<sd-select label="Loại" items='[{"id":"1","name":"A"}]'></sd-select>` |
| Số | `<sd-input-number>` | `<sd-input-number label="Giá" value="50000"></sd-input-number>` |
| Textarea | `<sd-textarea>` | `<sd-textarea label="Ghi chú" rows="4"></sd-textarea>` |
| Ngày | `<sd-date>` | `<sd-date label="Ngày tạo" value="2026/04/13"></sd-date>` |
| Khoảng ngày (từ – đến) | `<sd-date-range>` | `<sd-date-range label="Kỳ báo cáo" from="2026/10/05" to="2026/10/20"></sd-date-range>` |
| Chọn có gợi ý / danh sách dài | `<sd-autocomplete>` | `<sd-autocomplete label="Ngân hàng" valueField="code" displayField="name" items='[...]'></sd-autocomplete>` |
| Nhãn trường rời (ngoài sd-input/sd-select) | `<sd-label>` | `<sd-label label="Hạn mức" required description="Không vượt hạn mức còn lại"></sd-label>` |
| Cặp nhãn–giá trị chỉ đọc (màn Read) | `<sd-view>` | `<sd-view label="Mã hồ sơ" display="FUND-2026-Q4-018"></sd-view>` |
| Ô nhập không viền, nằm trong câu | `<sd-inline-text>` | `<sd-inline-text chrome="seamless" placeholder="số tiền"></sd-inline-text>` |
| Ngày giờ | `<sd-datetime>` | `<sd-datetime label="Cập nhật" value="2026/04/13 14:30"></sd-datetime>` |
| Section card | `<sd-section>` | `<sd-section title="Thông tin" collapsible>...</sd-section>` — **KHÔNG dùng `icon` trên title** (mọi loại trang: Add/Edit/Read), trừ numbered card header dùng `avatar` (xem `generate-skeletons.md` → Quy tắc Read #4) |
| Card lặp (numbered) | `<sd-section collapsible>` + số trong `title` | `<sd-section title="1. Masterise → Coteccons" subTitle="..." collapsible>` — `avatar` đã gỡ 2026-10-12 (catalog không có)
| Label-value (Read page) | `<sd-section-item>` | `<sd-section-item label="Tên">Nguyễn Văn A</sd-section-item>` |
| Upload file | `<sd-upload-file>` | `<sd-upload-file label="Ảnh" maxSize="5" max="3"></sd-upload-file>` |
| Nhập dữ liệu từ Excel (modal xem trước) | `<sd-import-excel>` | `el.option = { columns: [...] }; el.open()` |
| Dựng bộ lọc nhiều điều kiện AND/OR lồng nhau | `<sd-query-builder>` | `el.fields = [...]; el.value = { logic:'AND', filters:[...] }` |
| Chọn toán tử so sánh cho bộ lọc | `<sd-operator>` | `<sd-operator model="EQUAL" operators='["EQUAL","BETWEEN"]'></sd-operator>` |
| Panel nổi góc phải dưới (cửa sổ soạn thư) | `<sd-modal-resizable>` | `<sd-modal-resizable width="480px"><span sdTitle>…</span><div sdBody>…</div></sd-modal-resizable>` |
| Sơ đồ tổ chức / phân cấp phòng ban | `<sd-org-chart>` | `el.items = [{ id, title, description, image, color, expanded, children }]` |
| Biểu đồ cột / đường / tròn / vành khuyên | `<sd-bar-chart>` · `<sd-line-chart>` · `<sd-pie-chart>` · `<sd-doughnut-chart>` | `el.data = { labels, datasets: [{ label, data }] }` (+ `el.options`) — Chart.js 4.5.1 thật, màu mặc định plugin Colors; > 15 nhãn cột/đường tự cuộn ngang. **Không** tự vẽ biểu đồ bằng div/SVG |
| Thẻ KPI dashboard (Trung tâm công việc) | `<bpm-kpi-card>` | `<bpm-kpi-card key="overdue" icon="schedule" label="Quá hạn" value="3"></bpm-kpi-card>` |
| Thẻ đếm bấm để lọc nhanh | `<bpm-filter-scorecard>` | `<bpm-filter-scorecard key="overdue" label="Quá hạn" value="3" active></bpm-filter-scorecard>` |
| Lịch sử thao tác (màn Read) | `<sd-history>` | `el.items = [{ title, status:{title,color,icon}, date, actor, source, description }]` |
| Chọn mã màu HEX | `<sd-input-color>` | `<sd-input-color label="Màu nhãn" value="#006BFF"></sd-input-color>` |
| Cây phân cấp (đơn vị, thư mục, phân quyền) | `<sd-tree>` | `el.option = { items: units, selector: { visible: true } }` |
| Thanh thao tác hàng loạt nổi ở đáy | `<sd-quick-action>` | `<sd-quick-action opened><div sdMessage>…</div><div sdAction>…</div></sd-quick-action>` |
| Bảng dữ liệu | `<sd-table>` | Xem `generate-skeletons.md` |
| Field read-only | `viewed` attribute | `<sd-input label="Tên" value="ABC" viewed></sd-input>` |
| Alert/banner | `<sd-inform>` | `<sd-inform color="warning" title="Quá hạn" description="Nội dung..."></sd-inform>` — **KHÔNG dùng `<div class="alert...">`** (xem `sd-interactive.md` → sd-inform) |
| Soạn thảo rich-text gắn form (label, bắt buộc, đếm ký tự) | `<sd-editor>` | `<sd-editor label="Nội dung" required maxlength="500"></sd-editor>` |
| Soạn văn bản khổ A4 (tờ trình, hợp đồng) có biến và bình luận | `<sd-document-builder>` | `<sd-document-builder style="display:block;width:100%;height:640px">…</sd-document-builder>` — CKEditor 5 thật; biến qua `getVariablePluginAPI().bindValue(id, value)`, xuất Word `exportDocx({fileName, header, footer})` |
| Thiết kế form bằng giao diện (palette + canvas + thuộc tính) | `<sd-form-builder>` | `el.formGeneric = { components:[{ id:'c1', type:'textfield', key:'soHD', label:'Số HĐ', layout:{columns:'6'}, validate:{required:true} }], variables:[], validations:[] }` — vùng chứa phải có chiều cao (VD 760px); đọc lại bằng `el.getForm()` / sự kiện `sd-form-generic-change` |
| Form động dựng từ cấu hình JSON | `<sd-form-render>` | `el.configuration = { components:[{ id:'c1', type:'textfield', key:'soHD', label:'Số HĐ', layout:{columns:6}, validate:{required:true} }] }; el.entity = {...}` — schema thư viện, xem `sd-components.md` |
| Ô bình luận có định dạng (đậm/nghiêng/danh sách/mention @) | `<sd-mini-editor>` | `el.option = { placeholder: '…', enableMention: true }` |
| Khung xem/sửa code có tô màu cú pháp | `<sd-code-editor>` | `<sd-code-editor language="json" viewed></sd-code-editor>` + `el.model = {...}` |
| Soát `data-autoid` cả trang (công cụ dev/QA) | `<sd-autoid-inspector>` | `<sd-autoid-inspector></sd-autoid-inspector>` — đặt NGOÀI `.app-shell`, chỉ bật khi cần soát; xem `sd-components.md` |

> **Ô nhập trong thanh lọc / ô tìm kiếm / hàng công cụ → khai `hideInlineError`.** Từ 2026-10-13 mọi ô nhập `sd-*` in DOM `mat-form-field` y hệt catalog, luôn chừa **20px vạch dưới** cho hint/lỗi. Trong form đó là đúng; trong hàng công cụ nó làm lệch hàng. Kit đã tự bật cho `thead`, `column-filter`, `.filter-row`, `.filter-bar`, `external-filter` và `data-pattern="filter-bar"` — ngoài các chỗ đó thì tự khai. **Không bọc `sd-*` trong `<div class="sd-form-field">`** và không viết CSS chọc vào `.sd-form-field`/`.sd-input` bên trong `sd-*` (không còn) — xem `design-system/components/sd-form.md` mục "DOM Material dùng chung".

> **Khi Builder cung cấp data dictionary/PRD có tên field kỹ thuật** (VD `Customer_code`, `Total_Payable_Amount`): không còn gắn `field` lên `sd-input`/`sd-section-item` — thuộc tính này đã gỡ (2026-10-12, catalog `@sd-angular/core` không có). Header dùng `data-record-id-field="{tên field}"` trên `page-header` cho field hiển thị ở record-id.

**Full API reference** (attributes đầy đủ, tất cả variants):

| Group file | Components |
|-----------|-----------|
| `design-system/components/sd-interactive.md` | sd-button, sd-checkbox, sd-radio, sd-badge + STATUS_MAP, sd-inform |
| `design-system/components/sd-form.md` | sd-label, sd-view, sd-input-color, sd-input, sd-select, sd-autocomplete, sd-textarea, sd-date, sd-date-range, sd-datetime, sd-input-number, sd-inline-text, sd-upload-file |
| `design-system/components/sd-layout.md` | sd-section (5 variants), sd-section-item |
| `design-system/components/sd-data.md` | sd-tree, sd-history, sd-org-chart, sd-bar-chart · sd-line-chart · sd-pie-chart · sd-doughnut-chart, sd-operator, sd-query-builder, sd-import-excel, sd-table (column types, filter rules) |
| `design-system/components/sd-overlay.md` | sd-side-drawer, sd-avatar, sd-quick-action, sd-modal-resizable |
| `design-system/components/sd-components.md` | Directive (`sdHref`, `sdHoverCopy`, `sdScroll`, `sdDesktop`/`sdMobile`), bpm-kpi-card, bpm-filter-scorecard, sd-autoid-inspector, sd-code-editor, sd-editor, sd-mini-editor, sd-ckeditor-styles, sd-form-render, sd-form-builder, sd-document-builder, sd-header-footer-builder |

**Preview page:** `design-system/preview/components/sd-components.html`

---

## sd-button — type mapping

| type | Dùng khi |
|------|---------|
| `fill` | Primary CTA (Lưu, Tạo mới, Thực thi) |
| `outline` | Secondary action (Tạm dừng) — hạn chế tối đa (Rule 19), ghi comment lý do |
| `light` | Tertiary action trong section header / card; hành động ngang hàng nhau |
| `link` | Thoát (Bỏ qua / Thoát / Quay lại — luôn `color="primary"`, Rule 17) · table footer actions (Tải lại, Xuất) |

```html
<!-- Primary CTA -->
<sd-button type="fill" color="primary" size="sm" title="Lưu"></sd-button>

<!-- Secondary — outline chỉ khi không còn lựa chọn khác (Rule 19) -->
<sd-button type="light" color="primary" size="sm" prefixIcon="pause_circle" title="Tạm dừng"></sd-button>

<!-- Thoát (Rule 16 + 17) -->
<sd-button type="link" color="primary" size="sm" title="Bỏ qua"></sd-button>

<!-- Nút chỉ-icon: prefixIcon + tooltip (+ aria-label, Rule 9) -->
<sd-button type="light" color="error" size="sm" prefixIcon="delete" tooltip="Xoá" aria-label="Xoá"></sd-button>
```

> **Rules:**
> - Chữ trên nút luôn qua `title` — thư viện không có ng-content, chữ viết trong thẻ **không hiện**
> - `type` chỉ `fill` / `light` / `outline` / `link`, viết thường — giá trị khác (`ghost`, `primary`, `Fill`…) thì **nút biến mất** như thư viện
> - Nút chỉ-icon dùng `prefixIcon` (chỉ `suffixIcon` thì thư viện vẽ hai icon)
> - Không có `color="black"`, không có menu `sd-button-item` — 19.0.10 không có (Rule 18)
> - Actions ngang nhau → tất cả `type="light"`, không dùng `fill` cho tất cả
> - Tối đa 3 text buttons trong Action Zone — buttons thứ 4+ vào dropdown overflow

---

## Thẻ số liệu / thẻ lọc phía trên bảng

Dùng **thẻ của catalog**, không viết HTML tay (Rule 0):

- Bấm thẻ để lọc nhanh bảng → `bpm-filter-scorecard` (tối đa MỘT thẻ active, trang cha giữ).
- Chỉ hiển thị số liệu, không bấm → `bpm-kpi-card`.

```html
<div class="d-flex flex-wrap gap-16 mb-16">
  <bpm-filter-scorecard key="soon" label="Gần đến hạn" value="7"></bpm-filter-scorecard>
  <bpm-filter-scorecard key="overdue" label="Quá hạn" value="3" active></bpm-filter-scorecard>
  <bpm-filter-scorecard key="done" label="Đã xử lý" value="125"></bpm-filter-scorecard>
</div>
```

Mẫu viết tay cũ "KPI stat chip" (`.kpi-card` + `.kpi-card-header/-label/-value`) **đã bỏ khỏi
hướng dẫn 2026-10-12** — catalog không có. CSS cũ vẫn giữ để trang đã sinh từ trước không vỡ;
**không dùng cho trang mới**. Ví dụ đầy đủ: `design-system/preview/components/work-center.html`.

---

## Patterns — Dùng cho page structure

Patterns dùng cho cấu trúc trang — KHÔNG thay bằng sd-*:

| Pattern | Dùng cho |
|---------|---------|
| `data-pattern="page-header"` | Header mọi trang (BREAD variants) |
| `data-pattern="filter-bar"` | "Outgrid filter" — filter bar **có header "Bộ lọc"** (nút "Tìm kiếm" đã gỡ 2026-10-12 — catalog không có). **Chỉ dùng khi Builder/PO yêu cầu tường minh**, không phải mặc định (xem mục "filter-bar" bên dưới) |
| `data-pattern="sidebar"` | Sidebar (auto-inject) |
| ~~`.snackbar-batch`~~ | **Đã gỡ 2026-10-12** — thanh thao tác hàng loạt nay là của chính sd-table (`option.selector.actions`, xem bên dưới) |

### page-header — 4 variants (+ `add` = `edit`)

> **Từ 2026-10-14 header theo Core** (Builder: *„đồng bộ theo core như file tôi đã gửi, cùng với link phần sd-page“*):
> khung là đúng DOM header của `sd-page` (@sd-angular/core 19.0.10 `modules/layout` — `div.c-page-header.bg-white >
> div.p-16.d-flex…`, tiêu đề `T20M`, mô tả `T14R text-secondary mt-4`), nội dung theo pattern **Page Header** của
> portal-template (`src/modules/pattern/features/header`, `docs/pattern.md`):
> - **read / read-approval / edit** có nút **← Quay lại** (`sd-button type="link" prefixIcon="arrow_back" tooltip`) ở đầu;
>   mã bản ghi `T20M text-primary` cạnh tiêu đề; badge trạng thái `sd-badge` kiểu `icon` (2026-10-14 — portal vẽ `round`, kit đổi theo quyết định Builder: trạng thái lifecycle toàn kit là kiểu icon).
> - Nút chính `fill primary` ngoài cùng phải; "Chỉnh sửa" tự có icon `edit`, "Lưu" icon `save` (khai `data-primary-icon` thì theo đó).
> - read-approval: Từ chối → `light warning` · Duyệt / Phê duyệt → `light success` · Chỉnh sửa → `fill primary` (dời ra cuối) · nhãn khác → `light secondary`.
> - **Giữ tác vụ kit** (portal không có — Builder: *„giữ tác vụ“*): "Lịch sử thay đổi" (`light secondary`, chỉ icon + tooltip), "Bỏ qua" (`link primary`), "Lưu nháp" (`light primary`).
> - `data-page-tabs` nằm **dưới** khung header và là **`sd-tab-group`** (`stretchTabs="false"`) như portal. Nghe đổi tab bằng
>   `sd-tab-change` (`e.detail.index`) trên `.page-tab-zone sd-tab-group`; lớp móc cũ `.page-tab-zone .tab` / `.tab.active` vẫn chạy.
> - Nền vùng trang (`.main-area`) = nền `sd-page` `#f9f9f9`.
> - Code Angular tương ứng để dev viết lại: `design-system/preview/patterns/page-header.html` → tab "Hướng dẫn Dev".
> - Lớp móc giữ nguyên cho JS trang: `.page-header` (vỏ), `.page-header-content`, `.page-title`, `.record-id`, `.page-subtitle`,
>   `.page-header-actions`, `.page-tab-zone .tab`. Vùng phải có `d-flex` (!important) — muốn ẩn thì `d-none` / `display:none !important`,
>   không dùng `style.display`. Nút có icon thì `textContent` gồm cả tên icon ("saveLưu") — so nhãn bằng `btn._title`.

```html
<!-- Browse -->
<div data-pattern="page-header" data-variant="browse"
     data-title="Danh sách sản phẩm"
     data-primary-action="Tạo sản phẩm mới"
     data-primary-icon="add"
     data-primary-href="tao-moi.html"></div>

<!-- Read -->
<div data-pattern="page-header" data-variant="read"
     data-title="Chi tiết sản phẩm"
     data-record-id="#SP-00123"
     data-badge="Đang bán" data-badge-status="active"
     data-primary-action="Chỉnh sửa"
     data-primary-href="chinh-sua.html"></div>

<!-- Add -->
<div data-pattern="page-header" data-variant="edit"
     data-title="Tạo mới sản phẩm"
     data-primary-action="Lưu"></div>

<!-- Edit — bắt buộc có record-id + badge trạng thái hiện tại -->
<div data-pattern="page-header" data-variant="edit"
     data-title="Chỉnh sửa sản phẩm"
     data-record-id="#SP-00123"
     data-badge="Đang bán" data-badge-status="active"
     data-primary-action="Lưu thay đổi"></div>

<!-- Tạo NHIỀU BƯỚC (trang có sd-stepper) — vẫn là add, KHÔNG tự viết header -->
<div data-pattern="page-header" data-variant="add"
     data-title="Lập Treasury request"
     data-back-href="danh-sach.html"
     data-cancel-label="Thoát"
     data-primary-action="Tiếp tục"
     data-primary-suffix-icon="arrow_forward"></div>
```

> **Header KHÔNG BAO GIỜ viết tay** (Rule 10) — kể cả khi biến thể "có vẻ không vừa". Chỉ có 5 biến thể: `browse` · `read` ·
> `read-approval` · `edit` · `add`. Trang tạo / sửa nhiều bước dùng `add` / `edit` + `data-cancel-label` (chỉ **Bỏ qua** · **Thoát** ·
> **Quay lại** — Rule 16) + `data-primary-suffix-icon` (icon đuôi nút chính). Nút "Quay lại bước trước" / "Tiếp tục" giữa các bước thì
> đặt trong thân bước của `sd-stepper`, không đặt thêm vào header. Markup tay kiểu cũ (`div.page-header > h1.page-title +
> .page-header-actions`) từng làm header vỡ (tiêu đề h1 40px, nút rơi xuống dòng, mất nền trắng) — nay layout.css có lưới an toàn
> vẽ lại theo hình `sd-page`, nhưng đó chỉ là chỗ đỡ cho trang cũ. Biến thể gõ sai (`wizard`, `stepper`, `create`…) được
> pattern-loader quy về `add` / `read` / `browse` kèm cảnh báo trên console.

### filter-bar — "outgrid filter" — 2 variants

> ⚠️ **Không phải mặc định cho Browse page.** Người dùng thường gọi 2 kiểu filter là: **"ingrid filter"** = ô filter dưới tiêu đề mỗi cột (mặc định, sd-table tự render — xem `sd-data.md`), và **"outgrid filter"** = filter-bar riêng phía trên bảng (2 variants dưới đây). **Mặc định luôn dùng ingrid filter. Chỉ thêm outgrid filter/filter-bar khi Builder/PO yêu cầu tường minh** bằng tên ("filter-bar", "outgrid filter", "thanh lọc riêng ngoài bảng") — không tự suy luận thêm chỉ vì bảng nhiều cột hoặc filter phức tạp. Xem preview `design-system/preview/patterns/browse-page-outgrid.html`.

**Variant A (có header "Bộ lọc"):** dùng `data-pattern="filter-bar"`. Ô lọc viết như
`externalFilters` của catalog: tên ô (`title`) là **nhãn nổi** — lúc trống nằm trong ô, bấm vào / có giá trị
thì nổi lên viền như ô form thường (2026-10-23, theo mã nguồn thư viện `[label]="item.title"`). Viết
`placeholder="…"` (hoặc `label`) bằng tên ô, không `size` — pattern tự đặt `label` = `placeholder` = tên ô,
bỏ `size`, thêm `hideInlineError`.

```html
<div data-pattern="filter-bar" data-id="filter-main" data-for="hoSoTable">
  <sd-input placeholder="Mã hồ sơ" data-field="code"></sd-input>
  <sd-select placeholder="Trạng thái" data-field="status" items='[...]'></sd-select>
  <sd-date-range placeholder="Ngày tạo" data-field="createdAt"></sd-date-range>
</div>
<sd-table id="hoSoTable" hide-inline-filter columns='[...]' data='[...]'></sd-table>
```

**Bộ lọc LỌC THẬT bảng (2026-10-15)** — kit tự nối, trang KHÔNG viết JS lọc (Rule 21):
- **Bắt buộc khai `data-field`** trên mỗi ô = field của cột / dữ liệu (↔ `externalFilters[].field`). Kiểu lọc theo thẻ
  (↔ `type`): `sd-input` string (chứa) · `sd-input-number` number (bằng) · `sd-select` values (bằng; `multiple` → một
  trong các mục) · `sd-date` / `sd-datetime` (cùng ngày) · `sd-date-range` daterange · `sd-checkbox` boolean.
  `data-operator="EQUAL|GREATER_OR_EQUAL|LESS_OR_EQUAL"` (↔ `defaultOperator`) khi cần.
- `data-for="<id bảng>"` trên khung; bỏ trống = `sd-table` đầu tiên phía sau khung.
- Nhịp như thư viện: ô chọn / ngày lọc ngay khi đổi; ô chữ / số lọc khi **nhấn Enter**; nút đặt lại (đầu khung) xoá mọi
  ô + lọc theo cột (luôn hiện thường, không khoá xám); nút bánh răng mở menu **Thiết lập** bật / tắt từng ô (ô `required` không tắt
  được, nhớ theo phiên). Lọc ngoài AND với lọc theo cột; về trang 1; hết dòng → ảnh "Không có kết quả phù hợp".
- Ô tìm chung nhiều cột: `data-field="keyword"` (field không có trong cột / dữ liệu → tìm trên mọi cột).
- **Luật nghiệp vụ riêng** (vd "Thời hạn: Quá hạn" tính từ hạn xử lý): thêm trường tính sẵn vào từng dòng `data`
  (vd `"dueGroup":"overdue"`) rồi `data-field="dueGroup"` — đúng cách backend lọc khi lên Angular. Không viết hàm lọc trong trang.
- Bảng chế độ server (`option.items` là hàm): kit không lọc tại chỗ — giá trị đi vào `items(filter)` ở `filter.rawExternalFilter`.
- Trang cũ không có `data-field`: kit suy từ nhãn ô trùng tiêu đề cột (nhãn "Tìm kiếm" → tìm mọi cột); ô không suy được
  được báo trong `prototypes/_migrate-report.md` và console.

**Variant B (inline, không header):** KHÔNG dùng `data-pattern` — viết trực tiếp CSS classes:

```html
<div class="filter-bar mb-12">
  <div class="filter-bar-body">
    <div class="filter-bar-grid">
      <sd-date size="sm" label="Thời gian tạo"></sd-date>
      <sd-select size="sm" label="Vendor gửi" items='[...]'></sd-select>
    </div>
  </div>
</div>
```

> **Khi nào dùng filter-bar (outgrid filter):** Chỉ thêm khi Builder/PO yêu cầu tường minh bằng tên. **Không tự thêm** chỉ vì cần full-text search gộp nhiều field hoặc filter phức tạp (date range, multi-select) — nếu không có yêu cầu rõ, vẫn dùng ingrid filter (inline column filter của sd-table).
>
> Khi dùng filter-bar, **bắt buộc thêm `hide-inline-filter`** vào sd-table.

> **Tìm nhanh (`option.filter.quickSearch`), Dòng tổng (`columns[].aggregate`) và Nhóm dòng (`option.group`) của sd-table** (theo Core
> UI 22.2.14, 2026-10-30): cũng **chỉ thêm khi Builder/PO yêu cầu tường minh** ("tìm nhanh", "ô tìm kiếm trên bảng", "dòng tổng",
> "tổng cuối bảng", "nhóm theo…", "tổng con"…) — không tự thêm. Nhóm dòng luôn khai `group.template` (nhãn mặc định là JSON). Khai thuần HTML được (attribute `option` JSON + `"aggregate"` trên cột), mẫu ở `preview/patterns/table.html` và
> `sd-data.md` mục „Tìm nhanh“ / „Dòng tổng“. Không viết JS lọc / cộng tổng riêng (Rule 10, 21).

### Thao tác hàng loạt — `selector.actions` của sd-table

Thanh `selector-action` (bọc `sd-quick-action`) là của chính sd-table — **không tự dựng thanh**: snackbar nổi giữa đáy màn hình
(ô số + " dữ liệu được chọn " + nút + ❌), hiện khi có dòng được chọn. 2 nút đầu hiện thẳng, từ nút thứ 3 vào "Thêm"; nhóm thao tác
`{ variant: 'group', title, children }` = nút mở menu con. Tìm nhanh / dòng tổng của bảng: `sd-data.md` mục „Tìm nhanh“, „Dòng tổng“.
Khai `selectable` (hoặc `selector.visible`) và danh sách nút qua property `option`:

```js
document.getElementById('main-table').option = {
  selector: { visible: true, actions: [
    { title: 'Phê duyệt', icon: 'check_circle', color: 'primary', click: function (rows) { openDrawer(/* … */); } },
    { title: 'Xóa', icon: 'delete', color: 'error', click: function (rows) { /* … */ } }
  ] }
};
```

> Cột `#` (STT) đã gỡ theo catalog — không cần `no-index`.
>
> **Tài liệu đầy đủ:** `design-system/components/sd-data.md` → mục `selector`.

---

## Cấu trúc mỗi trang

```
div.app-shell
├── aside.sidebar#sidebar      ← Injected tự động bởi shared-nav.js
└── div.main-area
    ├── data-pattern="page-header"  ← BREAD variant
    └── div.content-zone            ← NỘI DUNG TRANG — compose ở đây
```

**OMEU không có topbar, không có breadcrumb.** Chỉ có: sidebar → page-header → content-zone.

---

## CSS — 6 files, đúng thứ tự

```html
<link rel="stylesheet" href="../../design-system/core/styles/tokens.css">
<link rel="stylesheet" href="../../design-system/core/styles/layout.css">
<link rel="stylesheet" href="../../design-system/core/styles/components.css">
<link rel="stylesheet" href="../../design-system/core/styles/utilities.css">
<link rel="stylesheet" href="../../design-system/core/styles/page-patterns.css">
<link rel="stylesheet" href="../../design-system/core/styles/sd-tokens.css">
```

## JS — Scripts bắt buộc ở cuối `<body>`

```html
<script src="../../design-system/sd-components/sd-components.js"></script>
<script src="../../design-system/patterns/page-header.js"></script>
<script src="../../design-system/patterns/filter-bar.js"></script>  <!-- CHỈ khi trang có dùng outgrid filter (filter-bar) — không phải mặc định cho mọi trang Browse -->
<script src="../../design-system/core/js/pattern-loader.js"></script>
<script src="../../design-system/core/js/shell.js"></script>
<script src="../../design-system/patterns/sidebar.js"></script>
<script src="../shared-nav.js"></script>
```

`sd-components.js` phải load **trước** pattern-loader — sd-* elements phải register trước khi patterns render.

---

## Conventions — STATUS_MAP (bảng tra trạng thái → color + icon)

`sd-badge` chỉ có API của catalog (`type: icon | round | tag`, `color`, `icon`, `fontSet`, `title`…).
**`type="status"` / `status="…"` KHÔNG còn** (gỡ 2026-10-13 — thư viện 19.0.10 không có; Builder chọn
"giống catalog nhất"). Trạng thái lifecycle viết bằng **`type="icon"` (mặc định) + `color` + `icon`**
lấy từ bảng tra dưới đây — để mọi trang cùng màu / icon. KHÔNG dùng `type="tag"` cho trạng thái.

```html
<sd-badge color="[color]" icon="[icon]" [fontSet="material-icons-outlined"] title="Tên hiển thị"></sd-badge>
<!-- vd waiting: --> <sd-badge color="info" icon="access_time" fontSet="material-icons-outlined" title="Chờ duyệt"></sd-badge>
```

HTML dựng bằng JS thì gọi `sdStatusBadge('waiting', 'Chờ duyệt')` (trả về đúng thẻ trên).

| Semantic | Trạng thái | `color` | `icon` | `fontSet` | Mô tả |
|---|---|---|---|---|---|
| New (xanh) | `unknown` | `info` | `help_outline` | outlined | Chưa rõ trạng thái |
| New (xanh) | `new` | `info` | `circle` | — | Đối tượng mới tạo |
| Processing (xanh) | `pending` | `info` | `pending` | outlined | Chưa bắt đầu — **dùng cho Nháp/Draft** |
| Processing (xanh) | `waiting` | `info` | `access_time` | outlined | Đã gửi, đang chờ xét duyệt — **dùng cho Chờ duyệt** |
| Processing (xanh) | `inprogress` | `info` | `timelapse` | outlined | Đang thực hiện |
| Success (xanh lá) | `checked` | `success` | `task_alt` | outlined | Đã kiểm tra |
| Success (xanh lá) | `active` | `success` | `play_circle` | — | Đang hoạt động bình thường |
| Success (xanh lá) | `success` | `success` | `check_circle` | — | Đã hoàn tất thành công |
| Warning (cam) | `paused` | `warning` | `pause_circle` | — | Đang tạm dừng |
| Warning (cam) | `warning` | `warning` | `warning` | — | Có vấn đề, cần theo dõi — **dùng cho Cần bổ sung** |
| Error (đỏ) | `blocked` | `error` | `block` | outlined | Bị chặn, không thể tiếp tục |
| Error (đỏ) | `error` | `error` | `error` | — | Có vấn đề, cần can thiệp |
| End (xám) | `cancelled` | `secondary` | `cancel` | — | Đã huỷ theo chủ ý |
| End (xám) | `deactivated` | `secondary` | `remove_circle` | — | Không còn hoạt động (bị tắt) |
| End (xám) | `removed` | `secondary` | `remove_circle_outline` | outlined | Đã bị loại bỏ |
| Extend | `approved` | `success` | `thumb_up` | outlined | Đã được duyệt |
| Extend | `denied` | `error` | `thumb_down` | outlined | Đã bị từ chối |

"outlined" = khai `fontSet="material-icons-outlined"`; "—" = bỏ trống (mặc định `material-icons`, đặc).
Không có màu `neutral` — xám là `secondary`.

> ⚠️ **Lỗi hay gặp:**
> - `pending` = Nháp/Draft — **không phải** Chờ duyệt. Dùng `waiting` cho Chờ duyệt.
> - `deactivated` ≠ Nháp — dùng `pending` cho Nháp/Draft.
> - `cancelled` ≠ Từ chối — dùng `denied` cho trường hợp bị từ chối.

**sd-table column type="status"** (cột tiện ích của kit — tự tra bảng trên rồi vẽ badge theo API catalog):
```json
{
  "field": "status", "title": "Trạng thái", "type": "status",
  "option": {
    "items": [
      {"id": "pending",  "name": "Nháp"},
      {"id": "waiting",  "name": "Chờ duyệt"},
      {"id": "approved", "name": "Đã duyệt"},
      {"id": "denied",   "name": "Từ chối"}
    ]
  }
}
```
> `id` = trạng thái của bảng tra (quyết định màu + icon), `name` = label hiển thị.
> **KHÔNG dùng `type: "values"`** cho cột lifecycle status.
> Pattern page-header: `data-badge-status="waiting"` + `data-badge="Chờ duyệt"` — cũng tự tra bảng này.

---

## Conventions — Icons

**TUYỆT ĐỐI không dùng inline SVG.** Chỉ dùng Material Icons Outlined:

```html
<span class="material-icons-outlined mi-md">icon_name</span>
```

| Class | Size | Dùng cho |
|-------|------|----------|
| `mi-xs` | 12px | Close button |
| `mi-sm` | 14px | Table footer |
| `mi-md` | 16px | Button icons, chevrons |
| `mi-lg` | 20px | Toast/Alert |
| `mi-xl` | 24px | Sidebar rail |

**Font — KHÔNG thêm `<link>` nào trong `<head>`** (2026-11-18). Toàn bộ font tự host và nạp qua `tokens.css`:
Geist / Geist Mono (chữ, theme components.build) từ `vendor/geist-fonts/` qua `theme.css`; Material Icons / Icons Outlined /
Symbols Outlined từ `vendor/sd-fonts/`. Trang chạy offline, không gọi fonts.googleapis.com.

---

## Material Symbols Outlined (font mới hơn Material Icons)

Khi Builder/PO yêu cầu icon từ **Material Symbols** (ví dụ: `ifl`, `conversion_path`, v.v.) mà không có trong Material Icons Outlined: font **Material Symbols Outlined** đã tự host trong `vendor/sd-fonts/` và nạp sẵn qua `tokens.css` — không cần thêm `<link>`.

Dùng class `material-symbols-outlined` + size class `msi-*`:

```html
<span class="material-symbols-outlined msi-md">ifl</span>
<span class="material-symbols-outlined msi-lg">conversion_path</span>
```

| Class | Size |
|-------|------|
| `msi-sm` | 14px |
| `msi-md` | 18px |
| `msi-lg` | 20px |
| `msi-xl` | 24px |

> **Ưu tiên:** Dùng Material Icons Outlined (`material-icons-outlined`) khi icon có sẵn. Chỉ dùng Material Symbols khi icon không tồn tại trong MI Outlined.

---

## sd-input-action — Input với icon action bên trong field

Dùng khi cần icon button bên trong input (trailing action): generate ngẫu nhiên, clear, copy, v.v.

**PD confirmed — có trong DS từ 2026-06-01.**

```html
<div class="sd-input-action">
  <sd-input id="myInput" label="Mã biến" value="VAR_AUTO_1234" required
    helperText="Tự sinh. Có thể sửa."></sd-input>
  <sd-button class="sd-input-action-icon" type="link" color="secondary" size="sm"
    prefixIcon="ifl" fontSet="material-symbols-outlined"
    onclick="myAction()" aria-label="Tạo mã mới ngẫu nhiên"></sd-button>
</div>
```

**Quy tắc:**
- Wrapper `.sd-input-action` phải bọc trực tiếp `sd-input` (không lồng qua div trung gian).
- Nút là `sd-button` (icon-only, `type="link" color="secondary" size="sm"`) — **không** `<button>` thuần (đổi 2026-10-14, Rule 0b). Lớp `.sd-input-action-icon` khoá khung 24×24 trong hàng suffix.
- `aria-label` bắt buộc trên nút (icon-only).
- Khi cần font Material Symbols, thêm `<link>` font vào `<head>` (xem section trên).
- Không dùng thêm wrapper `form-field-group` bên ngoài — `.sd-input-action` tự xử lý positioning.

**Thêm vào `form-field-group` trong form:**
```html
<div class="form-field-group col-span-2">
  <div class="sd-input-action">
    <sd-input label="Mã biến" ...></sd-input>
    <sd-button class="sd-input-action-icon" type="link" color="secondary" size="sm"
      prefixIcon="ifl" fontSet="material-symbols-outlined" aria-label="..." onclick="..."></sd-button>
  </div>
</div>
```
