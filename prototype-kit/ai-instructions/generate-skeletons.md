# Generate — Skeletons HTML

*Sub-file của `generate.md`. Đọc khi cần: copy skeleton cho từng loại trang BREAD.*

> **Rule UI dùng chung:** khi hướng dẫn trong file này khác [`rule-chung.md`](../rule-chung.md), theo rule-chung (danh sách chỗ đã bị thay: `AGENTS.md` mục „Rule UI dùng chung“). Đọc rule-chung trước và kiểm checklist §10 sau mỗi lần sửa UI.

---

## Skeleton — Browse (Danh sách)

```html
<div data-pattern="page-header" data-variant="browse"
     data-title="Danh sách [Record Type]"
     data-primary-action="Tạo mới [Record]"
     data-primary-icon="add"
     data-primary-href="tao-moi.html"></div>

<div class="content-zone">

  <sd-table
    selectable
    paginated
    pageSize="20"
    pageSizes="10,20,50,100"
    total="156"
    reload-visible
    export-visible
    columns='[
      {"field":"code","title":"Mã","type":"link","option":{"href":"xem-chi-tiet.html"}},
      {"field":"name","title":"Tên","type":"string"},
      {"field":"category","title":"Danh mục","type":"string"},
      {"field":"price","title":"Giá","type":"number","align":"right","option":{"precision":0}},
      {"field":"status","title":"Trạng thái","type":"status","option":{"items":[
        {"id":"pending","name":"Nháp"},
        {"id":"active","name":"Hoạt động"},
        {"id":"denied","name":"Ngừng"}
      ]}},
      {"field":"createdAt","title":"Ngày tạo","type":"datetime"}
    ]'
    data='[
      {"code":"REC-001","name":"Record 1","category":"Loại A","price":50000,"status":"active","createdAt":"2026/04/01 09:00"},
      {"code":"REC-002","name":"Record 2","category":"Loại B","price":75000,"status":"denied","createdAt":"2026/04/05 14:30"}
    ]'
  ></sd-table>

</div>
```

### Quy tắc Browse

1. **Mặc định: dùng inline column filter ("ingrid filter")** — sd-table tự render ô filter trong header. **Không thêm `hide-inline-filter`** trừ khi đã dùng filter-bar. **KHÔNG tự thêm filter-bar ("outgrid filter")** trừ khi Builder/PO yêu cầu tường minh bằng tên ("filter-bar", "outgrid filter", "thanh lọc riêng ngoài bảng") — xem `browse-page-outgrid.html` cho variant đó và `generate-components.md` → filter-bar.
2. **Cột mã/ID luôn dùng `type: "link"`** trỏ về trang Read — entry point duy nhất vào chi tiết.
3. Column types hợp lệ: `string`, `number`, `date`, `datetime`, `boolean`, `status`, `link`, `action`, `menu`
4. 10–15 rows data mẫu phù hợp cho prototype
5. **Cột row-action menu (nhiều hành động >1)**: dùng `type: "menu"` — `title` để trống, đặt ngay sau cột `selectable`. Chỉ 1 hành động → dùng `type: "action"`. Xem `sd-data.md` → sd-table → `menu` type.
5. `reload-visible` + `export-visible` cho footer actions
6. Filter-bar: **Mặc định KHÔNG dùng** — chỉ thêm khi Builder yêu cầu tường minh, cần full-text search, hoặc filter phức tạp. Khi dùng → bắt buộc thêm `hide-inline-filter` vào sd-table.

---

## Skeleton — Add (Tạo mới)

```html
<div data-pattern="page-header" data-variant="edit"
     data-title="Tạo mới [Record Type]"
     data-primary-action="Lưu"></div>

<div class="content-zone">
  <div class="form-page-wrapper">

    <!-- Section 1 -->
    <sd-section title="Thông tin chung" collapsible>

      <div class="form-sub-group">
        <div class="form-sub-group-label">Nhóm field</div>
        <div class="form-sub-group-content">
          <div class="form-grid-4">

            <div class="form-field-group col-span-2">
              <sd-input label="Tên" placeholder="Nhập tên..." required></sd-input>
            </div>

            <div class="form-field-group">
              <sd-select label="Loại" placeholder="Chọn..." required
                items='[{"id":"a","name":"Loại A"},{"id":"b","name":"Loại B"}]'
              ></sd-select>
            </div>

            <div class="form-field-group">
              <sd-input-number label="Số lượng" placeholder="0" required></sd-input-number>
            </div>

          </div>
        </div>
      </div>

    </sd-section>

    <!-- Section 2 — Upload -->
    <sd-section title="Tài liệu đính kèm" collapsible>
      <div class="form-sub-group">
        <div class="form-sub-group-label">Tải lên</div>
        <div class="form-sub-group-content">
          <sd-upload-file label="File đính kèm" maxSize="10" max="5"></sd-upload-file>
        </div>
      </div>
    </sd-section>

  </div>
</div>
```

### Quy tắc Add

1. **`form-page-wrapper`** bọc tất cả sd-section — centered 10/12 width
2. **Mỗi nhóm thông tin** = 1 `<sd-section title="..." collapsible>`
3. **Trong section**, nhóm con = `.form-sub-group` gồm label (trái) + content (phải).
   ⚠️ **`.form-sub-group` là grid `160px 1fr`** — BẮT BUỘC phải có đủ 2 con:
   - `.form-sub-group-label` (cột 160px)
   - `.form-sub-group-content` (cột 1fr, chứa form-grid)
   **Nếu section không cần label trái**, dùng thẳng `.form-grid-4` / `.form-grid-2` bên trong `<sd-section>` — KHÔNG bọc trong `.form-sub-group`. Bọc thiếu label sẽ khiến grid bị ép vào 160px, fields chồng lên nhau.
4. **Grid 4 cột** — `.form-grid-4`, span với `.col-span-2`/`.col-span-3`/`.col-span-4`
5. **Grid 2 cột** — `.form-grid-2` khi chỉ cần 2 cột (thường trong sub-section)
6. Fields: sd-input, sd-select, sd-input-number (đơn vị → `suffix`), sd-textarea, sd-date, sd-datetime
7. Checkbox / radio / công tắc: `sd-checkbox`, `sd-radio` (nhóm: `items` + `value`), `sd-switch` — **không** dùng `.form-check` / `<input type="checkbox|radio">` thuần (đổi 2026-10-14). Bảng nhập nhiều dòng: `sd-table addable` + cột `raw` (xem `preview/patterns/table.html`), không tự dựng `<table class="inline-table">`
8. **Column span:** Mặc định 1 cột. Span nhiều cột khi: dữ liệu dài (tên, địa chỉ, tiêu đề) hoặc field quan trọng nhất. Không span cho: ngày/giờ, số, trạng thái, dropdown ngắn, mã ID.
9. **Khoảng cách:** Alert/banner đặt ngoài `form-page-wrapper` phải có `mb-16` hoặc `mb-24` (thang px của sd-core — 16px / 24px).
10. **Alert/banner luôn dùng `<sd-inform>`** — KHÔNG viết HTML thuần (`<div class="alert alert-...">`, hay `div` tô `background:var(--color-*-50)` + viền + icon tự xếp). Kể cả dải báo trạng thái (bị từ chối, chỉ đọc, đồng bộ…), thông báo chỉ một câu (chỉ `description`), dải ẩn/hiện bằng JS. Xem `generate-components.md` → sd-inform.

```html
<!-- Đúng: sd-inform có mb-16 -->
<sd-inform color="warning" title="Tiêu đề cảnh báo" description="Nội dung chi tiết..." class="mb-16"></sd-inform>
<div class="form-page-wrapper">...</div>
```

---

## Skeleton — Add Side Drawer (Tạo mới dạng Drawer)

**Khi nào dùng:** Form tạo mới đơn giản (≤ 5 sections, không có repeatable line items, không cần trang riêng). Drawer trượt từ phải, background page list vẫn hiển thị phía sau.

```html
<!-- Page header của list page (hiện phía sau drawer) -->
<div data-pattern="page-header" data-variant="browse"
     data-title="[Tên danh sách]"
     data-primary-action="Tạo mới"
     data-primary-icon="add"></div>

<div class="content-zone">
  <!-- Nội dung list page (table, v.v.) -->
</div>

<!-- ─── Side Drawer: Tạo mới — đặt ngoài app-shell ──────── -->
<sd-side-drawer id="drawerTaoMoi" title="Tạo mới [Record Type]" width="560px">

  <!-- Footer: `sdFooter` như catalog (KHÔNG slot="footer" — bí danh cũ). [sdFooter] không tự căn → tự khai d-flex + justify-content-end -->
  <div sdFooter class="d-flex align-items-center justify-content-end gap-8">
    <sd-button title="Bỏ qua" type="link" color="secondary"
      onclick="document.getElementById('drawerTaoMoi').close()"></sd-button>
    <sd-button title="Lưu" type="fill" color="primary" prefixIcon="save"></sd-button>
  </div>

  <!-- Body: bọc trong p-16 (16px) để có padding với cạnh drawer -->
  <div class="p-16">

    <!-- Section 1 -->
    <sd-section title="[Tên nhóm]">
      <div class="form-grid-4">
        <div class="form-field-group col-span-4">
          <sd-input label="[Tên field]" placeholder="..." required
            helperText="..."></sd-input>
        </div>
        <div class="form-field-group col-span-2">
          <sd-select label="[Tên field]" placeholder="Chọn..." required
            items='[{"id":"a","name":"Loại A"},{"id":"b","name":"Loại B"}]'></sd-select>
        </div>
        <div class="form-field-group col-span-2">
          <sd-input-number label="[Tên field]" placeholder="0" required></sd-input-number>
        </div>
      </div>
    </sd-section>

    <!-- Section N — Textarea (nếu cần mô tả dài) -->
    <sd-section title="[Diễn giải]">
      <div class="form-grid-4">
        <div class="form-field-group col-span-4">
          <sd-textarea label="[Tên field]" placeholder="..." rows="4" required
            helperText="Tối đa 255 ký tự."></sd-textarea>
        </div>
      </div>
    </sd-section>

  </div>

</sd-side-drawer>

<!-- Trigger: nút mở drawer, hoặc wire vào data-primary-action của page-header -->
<script>
  document.addEventListener('DOMContentLoaded', function () {
    // Wire page-header primary button → open drawer
    document.addEventListener('page-header:primary', function () {
      document.getElementById('drawerTaoMoi').open();
    });
    // Auto-open khi xem standalone (dev/preview)
    setTimeout(function () {
      document.getElementById('drawerTaoMoi').open();
    }, 200);
  });
</script>
```

### Quy tắc Add Side Drawer

1. **`sd-side-drawer` đặt ngoài `.app-shell`** — tránh z-index bị clip bởi sidebar
2. **`width="560px"` mặc định** — dùng `480px` nếu form ít fields, `640px` nếu cần rộng hơn
3. **Body bọc trong `<div class="p-16">`** — không để sd-section chạm thẳng vào cạnh drawer
4. **Footer slot: `class="flex gap-8 align-items-center"`** — bắt buộc để buttons nằm ngang
5. **Không dùng `form-sub-group`** trong drawer — dùng thẳng `form-grid-4` + `form-field-group`
6. **Conditional input toggle** (radio chọn loại → field khác nhau): đặt cả 2 options trong **cùng 1 `form-field-group`**, toggle div con bằng `display:none` để tránh layout shift
7. **Sections read-only** (thông tin định danh, audit): dùng `noPaddingBody` + `sd-section-item`
8. **Section audit** (Thông tin hệ thống): dùng `collapsible` để mặc định thu gọn
9. **Cancel label:** chỉ dùng "Bỏ qua" (drawer), "Quay lại" (sau wizard step), không dùng "Hủy"/"Đóng"

**Preview:** `design-system/preview/patterns/add-side-drawer.html`

---

## Pattern — Repeatable Cards (Dòng lệnh / Line Items)

**Khi nào dùng:** Form có N items đồng nhất có thể thêm/xóa/nhân bản, mỗi item có trạng thái và actions riêng. Ví dụ: lệnh chuyển tiền, dòng hợp đồng, batch payment items.

```html
<!-- Section title với count -->
<div style="grid-column: 2/12; padding: var(--space-5) 0 var(--space-3);">
  <h2 style="font-size:16px; font-weight:600; margin:0;">Danh sách giao dịch (2)</h2>
</div>

<!-- Card #1 -->
<sd-section title="1. Tên giao dịch"
            subTitle="H2H · 5.000.000.000 VND · CF: CF_OUT_001"
            collapsible>
  <div class="d-flex align-items-center gap-8" sdHeaderRight>
    <sd-badge color="secondary" icon="edit_note" fontSet="material-icons-outlined" title="Nháp"></sd-badge>
    <div class="c-header-divider"></div>
    <sd-button type="light" color="primary" size="sm" prefixIcon="content_copy" title="Nhân bản"></sd-button>
    <sd-button type="light" color="primary" size="sm" prefixIcon="delete_outline" title="Xóa"></sd-button>
    <div class="c-header-divider"></div>
    <sd-button type="light" color="primary" size="sm" prefixIcon="save" title="Lưu nháp"></sd-button>
  </div>

  <div class="form-grid-4"><!-- form fields --></div>

  <!-- 2 sub-sections đối xứng (nếu cần) -->
  <div class="form-sections-2col" style="margin-top: var(--space-6);">
    <sd-section title="Bên chuyển">
      <div class="form-grid-2"><!-- fields --></div>
    </sd-section>
    <sd-section title="Bên nhận">
      <div class="form-grid-2"><!-- fields --></div>
    </sd-section>
  </div>
</sd-section>

<!-- Card #2 — collapsed -->
<sd-section title="2. ..." subTitle="..." collapsible collapsed>
  <div class="d-flex align-items-center gap-8" sdHeaderRight>...</div>
</sd-section>

<!-- Footer: thêm item mới -->
<div style="grid-column: 2/12; padding: var(--space-4) 0; border-top: 1px solid var(--border-secondary);">
  <sd-button type="light" color="primary" prefixIcon="add" title="Thêm giao dịch"></sd-button>
</div>
```

**Quy tắc Repeatable Cards:**
- Số thứ tự ghi ngay đầu `title` ("1. …", "2. …") — `avatar` đã gỡ 2026-10-12 vì catalog `@sd-angular/core` không có
- `subTitle` = summary 1 dòng (loại · số tiền · mã), giúp user scan khi collapsed
- `sdHeaderRight` (`<div class="d-flex align-items-center gap-8" sdHeaderRight>`) = badge trạng thái + action buttons, phân nhóm bằng `.c-header-divider`
- `form-sections-2col` chỉ dùng khi có 2 nhóm dữ liệu đối xứng (sender/receiver)

**Preview:** `design-system/preview/patterns/add-page.html` → section "Repeatable Transaction Cards"

---

## Skeleton — Edit (Chỉnh sửa)

Giống Add nhưng fields có `value` sẵn. **Header Edit bắt buộc hiển thị mã và trạng thái của đối tượng đang chỉnh sửa.**

```html
<div data-pattern="page-header" data-variant="edit"
     data-title="Chỉnh sửa [Record Type]"
     data-record-id="#REC-001"
     data-badge="[Tên trạng thái]" data-badge-status="[status-key]"
     data-primary-action="Lưu thay đổi"></div>

<div class="content-zone">
  <div class="form-page-wrapper">

    <sd-section title="Thông tin chung" collapsible>
      <div class="form-sub-group">
        <div class="form-sub-group-label">Nhóm field</div>
        <div class="form-sub-group-content">
          <div class="form-grid-4">

            <div class="form-field-group">
              <sd-input label="Mã" value="REC-001" disabled required></sd-input>
            </div>

            <div class="form-field-group col-span-2">
              <sd-input label="Tên" value="Record 1" required></sd-input>
            </div>

            <div class="form-field-group">
              <sd-select label="Loại" value="a" required
                items='[{"id":"a","name":"Loại A"},{"id":"b","name":"Loại B"}]'
              ></sd-select>
            </div>

          </div>
        </div>
      </div>
    </sd-section>

    <!-- System info (read-only) -->
    <sd-section title="Thông tin hệ thống" collapsible noPaddingBody>
      <sd-section-item label="Người tạo">admin@company.com</sd-section-item>
      <sd-section-item label="Ngày tạo">01/04/2026 09:00</sd-section-item>
    </sd-section>

  </div>
</div>
```

### Khác biệt Edit vs Add

| | Add | Edit |
|---|---|---|
| Title | "Tạo mới [Record]" | "Chỉnh sửa [Record]" |
| `data-record-id` | Không có | **Bắt buộc** — mã đối tượng |
| `data-badge` / `data-badge-status` | Không có | **Bắt buộc** — trạng thái hiện tại |
| Fields | Rỗng / placeholder | Có `value` sẵn |
| Readonly fields | Không có | `disabled` cho ID fields |
| System info | Không có | sd-section-item cho metadata |
| Primary action | "Lưu" | "Lưu thay đổi" |

---

## Skeleton — Read (Xem chi tiết)

```html
<div data-pattern="page-header" data-variant="read"
     data-title="Chi tiết [Record Type]"
     data-record-id="#REC-001"
     data-badge="Hoạt động" data-badge-status="active"
     data-primary-action="Chỉnh sửa"
     data-primary-href="chinh-sua.html"></div>

<div class="content-zone">
  <div class="detail-page-wrapper">

    <!-- Top: 3-Column Info Cards — chỉ dùng khi đúng 3 card + số rows gần nhau (±3) -->
    <div class="detail-cards-row">

      <sd-section title="Thông tin chung" noPaddingBody collapsible>
        <sd-section-item label="Mã">REC-001</sd-section-item>
        <sd-section-item label="Tên">Record 1</sd-section-item>
        <sd-section-item label="Trạng thái">
          <sd-badge color="success" icon="play_circle" title="Hoạt động"></sd-badge>
        </sd-section-item>
      </sd-section>

      <sd-section title="Thông tin số" noPaddingBody collapsible>
        <sd-section-item label="Số lượng">1,250</sd-section-item>
        <sd-section-item label="Đơn giá">50,000 VNĐ</sd-section-item>
      </sd-section>

      <sd-section title="Hệ thống" noPaddingBody collapsible>
        <sd-section-item label="Người tạo">admin@company.com</sd-section-item>
        <sd-section-item label="Ngày tạo">01/04/2026 09:00</sd-section-item>
      </sd-section>

    </div>

    <!-- Full-width section với nhiều field không chia đều 3 cột → dùng form-grid,
         chia nhóm con bằng .detail-section-group (KHÔNG dùng .form-sub-group — pattern
         đó chỉ cho Add/Edit, có label trái 160px). Theo Figma: MAG Sales Platform |
         Design System, node 62938:1961. -->
    <sd-section title="Chi tiết">
      <div class="detail-section-group">
        <div class="detail-section-group-title">Tên nhóm con</div>
        <div class="form-grid-4">
          <div class="form-field-group">
            <sd-input label="Hạng mục" value="Hạng mục 1" disabled viewed></sd-input>
          </div>
          <div class="form-field-group">
            <sd-input label="Số lượng" value="10" disabled viewed></sd-input>
          </div>
          <div class="form-field-group">
            <sd-input label="Đơn giá" value="50.000 VNĐ" disabled viewed></sd-input>
          </div>
        </div>
      </div>
    </sd-section>

    <!-- Section chứa table: bảng TỰ có khung viền + bo 8px và cách mép thân 16px (Builder 2026-10-14),
         có hay không noPaddingBody đều vậy. Table đặt thẳng trong content-zone (trang danh sách) thì không khung. -->
    <sd-section title="Danh sách hạng mục" collapsible noPaddingBody>
      <sd-table
        hide-inline-filter
        columns='[
          {"field":"item","title":"Hạng mục","type":"string"},
          {"field":"qty","title":"Số lượng","type":"number","align":"right"},
          {"field":"price","title":"Đơn giá","type":"number","align":"right","option":{"precision":0}}
        ]'
        data='[
          {"item":"Hạng mục 1","qty":10,"price":50000},
          {"item":"Hạng mục 2","qty":5,"price":75000}
        ]'
      ></sd-table>
    </sd-section>

    <!-- Lịch sử thay đổi -->
    <sd-section title="Lịch sử thay đổi" collapsible noPaddingBody>
      <sd-table
        hide-inline-filter
        paginated pageSize="10" total="8"
        columns='[
          {"field":"time","title":"Thời gian","type":"datetime"},
          {"field":"user","title":"Người thực hiện","type":"string"},
          {"field":"action","title":"Hành động","type":"string"},
          {"field":"detail","title":"Nội dung","type":"string"}
        ]'
        data='[...]'
      ></sd-table>
    </sd-section>

  </div>
</div>
```

### Quy tắc Read

1. `detail-page-wrapper` bọc toàn bộ — flex column, gap 16px
2. **`detail-cards-row` (3-Column Info Cards)** — chỉ dùng khi: đúng 3 card VÀ số rows chênh lệch ≤ 3. Nếu không đủ → dùng sd-section full-width xếp dọc.
3. Full-width section bên dưới — `sd-section` với `collapsible`
4. **KHÔNG dùng `icon` trên title của `sd-section`** (bất kể là card trong `detail-cards-row` hay section full-width) — quy tắc này áp dụng cho mọi loại trang, không riêng Read. Theo Figma: MAG Sales Platform | Design System, node 62938:1961 (sd-section detail không có icon trên title). Ngoại lệ duy nhất: numbered card header dùng `avatar`, không phải `icon`.
5. **Section full-width cần chia nhóm con** (nhiều field không chia đều 3 cột cho `detail-cards-row`) → dùng `.detail-section-group` + `.detail-section-group-title` (text đậm full-width) bọc `form-grid-4`. **KHÔNG dùng `.form-sub-group`** trong Read page — pattern đó có cột label trái 160px, chỉ đúng cho Add/Edit form. **Mỗi row phải đồng nhất độ rộng cột** — không trộn `col-span-1` và `col-span-2` trong cùng 1 row; sắp field ngắn thành row riêng (toàn `col-span-1`), field dài thành row riêng (toàn `col-span-2`/`col-span-4`). **Row chỉ có 2 field (1 ngắn + 1 dài)** → dùng `col-span-1` (ngắn) + `col-span-3` (dài), KHÔNG chia đều `col-span-2`+`col-span-2` — vì field dài sẽ bị đẩy sang track thứ 3 thay vì bắt đầu ngay ở cột 2.
6. Table dùng `hide-inline-filter` (read-only data)
7. Badge trạng thái inline trong `sd-section-item`: `sd-badge` + `color` / `icon` tra bảng STATUS_MAP (`generate-components.md`) — không có `type="status"`

---

## Skeleton — Memory Page (Viewer `memory.md`)

**Mỗi feature bắt buộc có đúng 1 trang `memory.html`** — viewer read-only cho Builder xem `memory.md` trong browser, không cần code editor.

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Memory — [Tên feature]</title>

  <link rel="stylesheet" href="../../design-system/core/styles/tokens.css">
  <link rel="stylesheet" href="../../design-system/core/styles/layout.css">
  <link rel="stylesheet" href="../../design-system/core/styles/components.css">
  <link rel="stylesheet" href="../../design-system/core/styles/utilities.css">
  <link rel="stylesheet" href="../../design-system/core/styles/page-patterns.css">
  <link rel="stylesheet" href="../../design-system/core/styles/sd-tokens.css">
  <link rel="stylesheet" href="../../design-system/core/styles/memory-doc.css">
</head>
<body class="memory-page">

<div class="app-shell">
  <aside class="sidebar" id="sidebar"></aside>
  <div class="main-area">

    <div data-pattern="page-header" data-variant="read"
         data-title="Memory — [Tên feature]"
         data-record-id="#[feature-slug]"
         data-badge="[Status]" data-badge-status="[status-key]"></div>

    <!-- Mỗi mục ## của memory.md thành một sd-section riêng: sd-section dùng
         max-height 2000px cho hiệu ứng gập, nội dung dài hơn sẽ tràn ra ngoài khung. -->
    <div class="content-zone" id="memory-sections"></div>

  </div>
</div>

<!-- Raw markdown source — sync với memory.md khi cập nhật -->
<script type="text/markdown" id="memory-md-source">
[... COPY NGUYÊN VĂN NỘI DUNG memory.md VÀO ĐÂY ...]
</script>

<script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"></script>
<script>
  (function () {
    var srcEl = document.getElementById('memory-md-source');
    var zone = document.getElementById('memory-sections');
    if (!srcEl || !zone) return;
    var src = srcEl.textContent || '';
    var hasMarked = window.marked && typeof window.marked.parse === 'function';

    // Bỏ dòng H1 đầu file: page-header đã hiển thị tên feature rồi.
    // Phải trim trước - textContent của thẻ script bắt đầu bằng ký tự xuống dòng
    // ngay sau dấu ">", nên neo ^ không khớp vào dấu # nếu không trim.
    src = src.replace(/^\s+/, '').replace(/^#[^\n]*\r?\n/, '');

    // Cắt theo heading cấp 2, giữ lại chính dòng ## làm tiêu đề section.
    var parts = src.split(/^(?=##[^#])/m).filter(function (p) { return p.trim(); });

    parts.forEach(function (part) {
      var m = part.match(/^##[ \t]*([^\n]*)/);
      var title = m ? m[1].trim() : 'Nội dung';
      var body = part.replace(/^##[^\n]*\r?\n/, '');

      var doc = document.createElement('div');
      doc.className = 'memory-doc';
      if (hasMarked) {
        doc.innerHTML = window.marked.parse(body);
      } else {
        var pre = document.createElement('pre');
        pre.className = 'memory-doc-fallback';
        pre.textContent = body;
        doc.appendChild(pre);
      }

      var sec = document.createElement('sd-section');
      sec.setAttribute('title', title);
      sec.setAttribute('noPaddingBody', '');
      sec.setAttribute('collapsible', '');
      // Gắn nội dung TRƯỚC khi đưa section vào DOM: sd-section render trong
      // setTimeout(0) và chỉ giữ những child đã có mặt lúc đó.
      sec.appendChild(doc);
      zone.appendChild(sec);
    });
  })();
</script>

<script src="../../design-system/sd-components/sd-components.js"></script>
<script src="../../design-system/patterns/page-header.js"></script>
<script src="../../design-system/core/js/pattern-loader.js"></script>
<script src="../../design-system/core/js/shell.js"></script>
<script src="../../design-system/patterns/sidebar.js"></script>
<script src="../shared-nav.js"></script>

</body>
</html>
```

### Quy tắc Memory Page

1. **Page-header variant `read`** — title `Memory — [Tên feature]`, record-id `#[feature-slug]`. Badge lấy từ trường `Status` trong Hot: `done` → success, `in-progress` → inprogress, `paused` → warning.
2. **`<body class="memory-page">`** — bắt buộc để ẩn action buttons của page-header.
3. **Không set `data-primary-action`** trên page-header của memory.html.
4. **Nội dung MD phải nguyên văn** — copy như đang nằm trong memory.md, không paraphrase.
5. **Cảnh báo `</script>`:** Nếu memory.md có chuỗi `</script>`, escape thành `<\/script>`.
6. **Không thêm memory.html vào bảng BREAD Matrix** — là viewer, không phải trang nghiệp vụ.

---

## BREAD Navigation — Liên kết giữa các trang

Mỗi khi tạo hoặc cập nhật trang, áp dụng bảng liên kết sau:

| Từ trang | Điểm kết nối | Đến trang | Cách implement |
|---|---|---|---|
| **Browse** | Cột mã/ID | Read | `type: "link"`, `option.href: "xem-chi-tiet.html"` |
| **Browse** | Nút primary | Add | `data-primary-href="tao-moi.html"` trên page-header |
| **Add** | Nút Bỏ qua | Browse | Tự động — pattern inject `onclick="history.back()"` |
| **Edit** | Nút Bỏ qua | Browse | Tự động — pattern inject `onclick="history.back()"` |
| **Read** | Nút primary | Edit | `data-primary-href="chinh-sua.html"` trên page-header |

> `data-primary-href` trên Browse và Read **phải khai báo tường minh** — pattern không tự inject.

---

## Sidebar Navigation

**Nguyên tắc: Thêm trang = thêm menu. Có menu = có sidebar.**

1. Mỗi trang tạo ra phải được thêm vào `prototypes/shared-nav.js`
2. Mỗi trang phải include sidebar — `sidebar.js` + `shared-nav.js` đúng thứ tự
3. Item cuối cùng trong mỗi feature group phải là `{ label: '#Memory', file: '{slug}/memory.html' }` — dấu `#` để Builder nhận ra đây là trang viewer. **Chỉ thêm khi feature đã có cả `memory.md` và `memory.html` thật.**

---

## Tham khảo nhanh

| Cần xem | File |
|---------|------|
| sd-* component preview | `design-system/preview/components/sd-components.html` |
| sd-* full API reference | `design-system/components/sd-components.md` (index → 5 group files) |
| Browse mẫu | `prototypes/quan-ly-san-pham/danh-sach.html` |
| Add mẫu | `prototypes/quan-ly-san-pham/tao-moi.html` |
| Edit mẫu | `prototypes/quan-ly-san-pham/chinh-sua.html` |
| Read mẫu | `prototypes/quan-ly-san-pham/xem-chi-tiet.html` |
| sd-* API reference | `design-system/components/sd-components.md` → 5 group files |
| memory.md mẫu | `prototypes/quan-ly-bo-lenh/memory.md` |
