# Dịch prototype HTML của kit → Angular `@sd-angular/core` 19.0.10

> **Dùng khi nào:** dev (hoặc AI của dev) code màn thật từ một prototype của kit.
> **Đọc cùng:**
> - `ai-instructions/html-to-angular-api.md` — bảng tra **từng component** (tự sinh từ `.d.ts` của thư viện, đã kiểm từng input/output).
> - `prototypes/<feature>/_dev-spec.md` — phần **riêng của màn**: khối tự viết, dữ liệu, quy tắc nghiệp vụ.
>
> Viết 2026-10-14 (Builder: *„tiếp tục mục (5) Bảng dịch cú pháp“*). Mọi tên input/output/kiểu dưới đây đã đối chiếu với
> khai báo `ɵcmp` trong `.d.ts` của gói `@sd-angular/core` **19.0.10**. Chỗ nào chưa đối chiếu được thì ghi rõ "chưa xác minh".

## 0. Phiên bản

Kit mirror **19.0.10**. Dự án dùng bản khác thì tên input có thể khác — sinh lại bảng tra với gói đó (mục 9), đừng đoán.
Riêng `sd-stepper` kit theo 22.3.1 (ngoại lệ đã ghi trong known-gaps); bảng tra vẫn so với 19.0.10 — sự kiện chỉ có ở bản kit hiện "Kit-only".
Riêng **`sd-table`** kit theo **`@sdcorejs/angular` 22.2.14** từ 2026-10-30 (Builder: bảng theo Core UI 22.2.14 — known-gaps mục
„sd-table — theo @sdcorejs/angular 22.2.14“). Prototype dùng `option.filter.quickSearch`, `column.aggregate`, `option.aggregate`
→ dịch sang `SdTableOption` của `@sdcorejs/angular/components/table` 22.2.14 (cùng tên khoá); dự án còn ở 19.0.10 thì ba khoá đó
**không có** — báo PD, đừng tự dựng lại.

## 1. Một màn prototype gồm ba phần — mỗi phần dịch bằng một nguồn

| Phần trong file HTML | Dịch bằng | Kết quả |
|---|---|---|
| Thẻ `sd-*` + `data-pattern="page-header"` | **File này + bảng tra** | Đúng component, đúng tên input / output |
| Khối tự viết (CSS trong `<style>`, `style=""`, lớp riêng của trang) | `_dev-spec.md` phần A | Dựng theo số đo + token, không chép CSS trần |
| Dữ liệu mẫu, JS demo (`addEventListener`, lọc mảng, ẩn/hiện) | `_dev-spec.md` phần B | Biến, API, validator, luật nghiệp vụ |

**JS demo của prototype KHÔNG chép sang Angular.** Nó thao tác DOM trực tiếp (`el.value = …`, `querySelector`, đổi lớp) và dùng
dữ liệu cứng. Chỉ đọc nó để hiểu hành vi, rồi viết lại bằng state của component.

## 2. Quy tắc chung

### 2.1 Thẻ và import

- Tên thẻ giữ nguyên (`<sd-input>`, `<sd-table>`…). Component là standalone, import từ entry point của gói, ví dụ
  `@sd-angular/core/forms/input`, `@sd-angular/core/forms/select`, `@sd-angular/core/components/button`,
  `@sd-angular/core/components/table`, `@sd-angular/core/modules/layout` (`SdPageComponent`). Đường dẫn file khai báo của từng
  component ghi ở dòng "Nguồn thư viện" trong bảng tra.

### 2.2 Thuộc tính

| Trong kit (HTML) | Trong Angular | Ví dụ |
|---|---|---|
| Chuỗi cố định | giữ nguyên | `label="Tên khách hàng"` |
| Cờ boolean viết trơn | giữ nguyên (input có `booleanAttribute`) hoặc `[x]="bool"` | `required` · `[disabled]="isLocked"` |
| Số | `x="10"` khi input có `numberAttribute`, còn lại `[x]="10"` | bảng tra ghi rõ từng input |
| JSON trong attribute | **biến** trong component | `items='[{"id":1,"name":"A"}]'` → `[items]="statusItems"` |
| `value` | **`[(model)]`** | `value="A"` → `[(model)]="form.code"` |
| `checked` (checkbox / switch) | **`[(model)]`** | — |
| Tên viết gạch nối | tên camelCase của thư viện | `hide-inline-error` → `hideInlineError` |

**Trang đã qua `migrate-prototype.mjs`** (có `<!-- kit-migrated … -->`): mọi thuộc tính `data-legacy-*` và `data-legacy-reset` chỉ là
móc cho `legacy-shim.js` / `legacy-reset.css` của prototype → **bỏ**; `<select data-legacy-upgrade>` → `<sd-select [items] [(model)]>`;
modal mở bằng `style.display` / lớp `open` → `SdModal` mở bằng code. `sd-table data-legacy-dom` → bảng thường (catalog không có cột "#"; logic trang cũ đếm ô theo vị trí phải viết lại theo `columns` / `transform`). Xem `ai-instructions/migrate-components.md` mục 4.

**Bí danh tên cũ** kit còn nhận nhưng Angular **không** nhận (Rule 18 ngoại lệ 3): `sd-inform type` → `color` ·
`dismissible` → `closable` · `sd-badge type="status" status="k"` → `[color]` + `[icon]` tra STATUS_MAP (bảng ở `generate-components.md`) ·
`<sd-scorecard>` → `bpm-filter-scorecard` (bấm lọc) / `bpm-kpi-card` (`interactive="false"`), `unit` ghép vào `value`. Gặp tên cũ thì dịch sang tên catalog. (`sd-section collapsable` thư viện 19.0.10 vẫn nhận song song
`collapsible` — viết `collapsible`.)

### 2.3 Sự kiện

Kit phát `CustomEvent` có `e.detail`; Angular nhận `$event` là **giá trị trơn** (thư viện gọi `emit(value)`).

| Kit (JS demo) | Angular |
|---|---|
| `el.addEventListener('sd-change', e => … e.detail.value)` | `(sdChange)="onChange($event)"` — `$event` = giá trị |
| `sd-focus` · `sd-blur` | `(sdFocus)` · `(sdBlur)` |
| `sd-keyup-enter` · `sd-cleared` | `(keyupEnter)` · `(cleared)` |
| `sd-selection` (select / autocomplete) | `(sdSelection)` |
| `sd-closed` (modal, side-drawer, inform) · `sd-action` (inform) | `(sdClosed)` · `(sdAction)` |
| `sd-tab-change` (`e.detail.index`) | `[(selectedIndex)]="tab"` hoặc `(selectedIndexChange)="…"` |
| `sd-tab-close` | `(tabClosed)` |
| `sd-collapsed-change` (section, splitter) | `(collapsedChange)` / `[(collapsed)]` |
| `click` trên `sd-button` | `(click)` |

Checkbox / radio của kit phát `e.detail.checked`; Angular dùng `[(model)]` + `(sdChange)` (giá trị). Sự kiện còn lại: bảng tra.

### 2.4 Vùng chiếu nội dung (slot)

Kit dùng **thuộc tính đánh dấu trên phần tử con**, Angular y hệt: `<div sdHeaderLeft>` / `<div sdHeaderRight>` (sd-section,
sd-modal, sd-side-drawer); chân: `sdFooterLeft` / `sdFooterRight` / `sdFooter` ở **sd-modal**, chỉ `sdFooter` ở **sd-side-drawer**
19.0.10 (portal-template 22.3.1 có `sdFooterLeft/Right` cho drawer — bản 19.0.10 không có); `sd-page` dùng `headerLeft` / `headerRight`.
Danh sách vùng chiếu của từng component: bảng tra, dòng *(vùng chiếu nội dung)*.

Chữ / icon cuối ô nhập (`suffix="VNĐ"` của kit) → `<ng-template sdSuffixDef>VNĐ</ng-template>` bên trong thẻ (directive
`[sdSuffixDef]` — `forms/directives`).

## 3. Form và kiểm tra dữ liệu

| Kit | Angular 19.0.10 | Ghi chú |
|---|---|---|
| `required` | `required` | dấu * + lỗi "bắt buộc" của thư viện |
| `pattern="…"` + `patternErrorMessage="…"` | y hệt (sd-input) | |
| `minlength` / `maxlength` | y hệt (sd-input) | |
| `min` / `max` | y hệt (sd-input-number, sd-date-range…) | |
| `inlineError="…"` | `inlineError="…"` hoặc `[inlineError]="msg"` | lỗi do trang tự tính |
| `hideInlineError` | y hệt | |
| — (kit không thể hiện) | **`[form]="form"` + `name="field"`** | thư viện tự `form.addControl(name, control)` — dùng khi màn có nhiều ô và nút Lưu kiểm cả form |
| — | `[validator]="fn"` | kiểu `SdCustomValidator = (value) => string \| Promise<string>` (trả chuỗi lỗi, rỗng = hợp lệ) |

Luật **nhiều ô** (Đến ngày ≥ Từ ngày, mã không trùng — gọi API, khoá nút Lưu…) prototype chỉ thể hiện bằng JS demo hoặc không
thể hiện. Lấy từ `_dev-spec.md` phần B, viết bằng `validator` / code component.

## 4. `sd-table` — thuộc tính phẳng của kit → `[option]` của thư viện

Thư viện chỉ có **hai input**: `[option]` (`SdTableOption`) và `autoId`, cùng vùng chiếu `[sdTableTop]`. Kit trải phẳng option
thành attribute vì HTML không truyền được object (Rule 18 ngoại lệ 2). Dịch ngược:

| Kit (attribute) | `SdTableOption` (19.0.10) | Ghi chú |
|---|---|---|
| `columns='[…]'` | `columns: SdTableColumn[]` | bắt buộc |
| `data='[…]'` hoặc `el.option.items = [...]` | `type: 'local'`, `items: () => rows` | **thư viện nhận HÀM**, không nhận mảng |
| `option.items = (filter, paging) => …` + `total` | `type: 'server'`, `items: (filterRequest, pagingReq) => Promise<{ items, total }>` | `total` khai trên thẻ = tổng giả của prototype, bỏ |
| `paginated` + `pageSize` + `pageSizes="10,20"` | `paginate: { pageSize: 10, pages: [10, 20] }` | còn `showFirstLastButtons`, `hidePageSize`, `hidden` |
| `selectable` | `selector: { visible: true }` | `onSelect`, `onSelectAll`, `actions`, `single`, `disabled`, `defaultSelected` |
| `el.option.selector.actions` | `selector.actions: SdTableAction[]` | `{ title, icon, color, click(selectedItems) }` |
| `el.option.commands` | `commands: SdTableCommand[]` | `{ title, icon, color, click(row), hidden, disabled }` hoặc `{ children: [...] }` |
| `reload-visible` | `reload: { visible: true }` | `onReload` |
| `export-visible` | `export: { visible: 'ALL' }` | `'ALL' \| 'EXCEL' \| 'CSV'` |
| `config-visible` | `config: { visible: true }` | |
| `hide-inline-filter` | `filter: { hideInlineFilter: true }` | |
| `option.filter.quickSearch` (Tìm nhanh) | **22.2.14** `filter.quickSearch: { containFields, equalFields, placeholder, filters: [{ field, title, type: 'values', option, required, default }] }` | 19.0.10 không có (§0). Server: thư viện truyền `filterRequest.quickSearch`, `SdConvertToPagingReq` dựng điều kiện |
| `columns[].aggregate` + `option.aggregate` (Dòng tổng) | **22.2.14** `columns[].aggregate: 'SUM' \| 'AVERAGE' \| 'COUNT' \| 'MIN' \| 'MAX' \| fn`, `aggregate: { scope: 'page' \| 'filtered', group: true, tree: { items, subtotal } }` | 19.0.10 không có (§0). Ô rỗng: kit `---`, thư viện `--` |
| `option.group` (Nhóm dòng) | **22.2.14** `group: { fields, collapsible, defaultCollapsed }` | kit `group.template(ctx)` → `<ng-template sdGroupDef let-values="values" let-items="items">…</ng-template>` trong `<sd-table>` |
| `option.export` (menu Excel / CSV) | **22.2.14** `export: { visible: 'ALL' \| 'EXCEL' \| 'CSV', fileName, columns, mapping, items, maxItemsPerRequest }` hoặc `{ type: 'custom', onExport }` | `export-visible` ≙ `visible: 'ALL'`. Không có `.xlsx` trong `fileName` → thư viện tải tệp không đuôi |
| `selector.actions[]` nhóm | **22.2.14** `{ variant: 'group', title, icon, children: SdTableAction[] }` | hành động thường nên ghi `variant: 'normal'` (kit bỏ qua được, thư viện cần) |
| `data-pattern="filter-bar"` (ô lọc ngoài bảng) | `filter: { externalFilters: [{ field, title, type, required?, defaultOperator? }] }` | `type`: string · date · datetime · daterange · number · values · lazy-values · boolean · custom. Mỗi ô: `data-field` → `field`, `placeholder` → `title`, thẻ → `type` (`sd-input` string · `sd-input-number` number · `sd-select` values, `multiple` → `option.selection: 'MULTIPLE'` · `sd-date` date · `sd-datetime` datetime · `sd-date-range` daterange · `sd-checkbox` boolean), `data-operator` → `defaultOperator`. **Prototype lọc tại chỗ; thư viện thì KHÔNG lọc bảng `local` theo externalFilters** — dùng `items: (filter, paging) => api(SdConvertToPagingReq(filter, { columns, externalFilters }))` để backend lọc. `data-field="keyword"` (tìm mọi cột) và trường tính sẵn cho luật riêng → backend tự xử lý field đó |
| `tree='{…}'` | `tree: { loadType: 'static', childrenKey, maxDepth, defaultExpanded, indentSize }` | |
| `filterRequired` | — | kit-only (ảnh "chọn bộ lọc để bắt đầu") — chưa xác minh tương đương |
| `addable` + `add-label` + sự kiện `sd-table-add-row` | — | **thư viện không có** — dựng nút `sd-button` + thêm phần tử vào mảng rồi `reload` |

**Kiểu cột** (`columns[].type`): thư viện có `string · number · boolean · date · datetime · time · values · lazy-values ·
children`. Kiểu riêng của kit:

| Kit | Angular |
|---|---|
| `status` (badge theo STATUS_MAP) | `type: 'string'` (hoặc `'values'`) + `useBadge: (value, row) => ({ type: 'icon', color, icon, title })` — **phải ghi `type: 'icon'`**: thư viện mặc định `badge.type ?? 'round'`; `color` / `icon` lấy đúng STATUS_MAP như prototype (sửa 2026-10-14 — bản trước ghi nhầm `round`, kit vẽ cột này kiểu icon) |
| `link` | `click: (value, row) => …` hoặc template ô (dòng dưới) |
| `raw` (HTML / sd-* trong ô) | `<ng-template sdTableCellDef="field" let-row="item">…</ng-template>` trong `<sd-table>`, hoặc `htmlTemplate: (value, row) => string` |
| `action` (1 nút) · `menu` (nhiều hành động) + `sd-table-command` / `sd-table-menu-click` | `commands: [...]` · `commands: [{ icon, children: [...] }]` — `click(row)` là callback, không có sự kiện DOM |

Cột `number`: kit hiện 2 số lẻ như catalog và nhận `option.precision` (kit-only — `SdTableColumnNumber` 19.0.10 không có
`option`); trong Angular định dạng số nguyên / tiền bằng `transform: (v) => …`.

Ô trống: prototype hiện `---` (quy ước kit, Builder 2026-10-30) — thư viện để trống. Muốn giống prototype: mỗi cột hiển thị
khai `transform: (v) => (v ?? '') === '' ? '---' : …` (hoặc một hàm dùng chung cho mọi cột của dự án).

```html
<!-- Kit -->
<sd-table paginated pageSize="20" pageSizes="20,50,100" selectable reload-visible
          columns='[{"field":"code","title":"Mã","type":"link"},{"field":"status","title":"Trạng thái","type":"status"}]'></sd-table>
```
```ts
// Angular
option: SdTableOption<Row> = {
  type: 'server',
  items: (filterReq, pagingReq) => this.api.search(filterReq, pagingReq),   // → Promise<{ items, total }>
  columns: [
    { field: 'code', title: 'Mã', type: 'string', click: (v, row) => this.open(row) },
    { field: 'status', title: 'Trạng thái', type: 'string', useBadge: v => this.statusBadge(v) },   // → { type: 'icon', color, icon, title } theo STATUS_MAP
  ],
  paginate: { pageSize: 20, pages: [20, 50, 100] },
  selector: { visible: true },
  reload: { visible: true },
};
```
```html
<sd-table [option]="option" />
```

## 5. Khung trang — `data-pattern="page-header"` → `<sd-page>`

Pattern dựng đúng DOM header của `sd-page`. Code Angular từng biến thể (browse / read / read-approval / edit, tab trang
`sd-tab-group`): `design-system/preview/patterns/page-header.html` → tab "Hướng dẫn Dev". Tóm tắt:

| Kit | Angular |
|---|---|
| `data-title` · `data-subtitle` | `<sd-page title="…" description="…">` (browse) — trang chi tiết / sửa dựng tiêu đề trong `headerLeft` |
| ← Quay lại (read / edit) | `<sd-button prefixIcon="arrow_back" tooltip="Quay lại" type="link" (click)="back()" />` trong `headerLeft` |
| `data-record-id` · `data-badge` + `data-badge-status` | `<span class="T20M text-primary">#…</span>` · `<sd-badge [color] [icon] [fontSet] [title]>` (kiểu `icon` mặc định — không vẽ `round` như portal, 2026-10-14) |
| `data-primary-action` (+ icon) · tác vụ phụ · `data-actions` | các `sd-button` trong `<div headerRight class="d-flex align-items-center flex-wrap gap-8 justify-content-end">` |
| `data-cancel-label` (Bỏ qua / Thoát / Quay lại) · `data-primary-suffix-icon` | `<sd-button type="link" color="primary" title="Thoát" />` · nút chính `suffixIcon="arrow_forward"` trong `headerRight` |
| `data-page-tabs` | `<div class="bg-white"><sd-tab-group [stretchTabs]="false" [(selectedIndex)]="tab">…</sd-tab-group></div>` ngay sau header |
| `.content-zone` | nội dung mặc định của `<sd-page>` |

## 6. Không có component Angular tương ứng

`bpm-kpi-card`, `bpm-filter-scorecard`, `sd-data-state` (thẻ của kit), bảng `addable`, và mọi **khối tự viết** trong trang →
dựng riêng theo `_dev-spec.md` phần A. Các thuộc tính "Kit-only" trong bảng tra (vd `sd-select showSelectAll`) → bỏ khi dịch,
cần tính năng thì hỏi PD.

## 7. Chỗ dễ sai

- `sd-button` gỡ `title` khỏi thẻ host trong kit — trong Angular vẫn viết `title="…"` bình thường.
- `text-secondary` của sd-core là màu **gần đen** (#212121); chữ phụ xám là `text-black400` (AGENTS Rule 15).
- Lớp tiện ích sd-core là **px** (`mb-12` = 12px) và `!important` — giữ nguyên lớp khi chép layout.
- `option.items` của bảng local là **hàm** `() => rows`.
- JS demo của trang đôi khi đọc **DOM bên trong** `sd-*` (vd `[data-sel-row].mat-mdc-checkbox-checked`, `tr.c-row`,
  `.cdk-overlay-pane.sd-table-pane`) — đó là móc của prototype, **không chép sang Angular**: đọc dòng đang chọn qua
  `selector.onSelect` / `onSelectAll`, lệnh qua `commands[].click(row)`, giá trị ô qua `[(model)]` / `(sdChange)`.
- Phần kit vẽ thay thư viện vì catalog không chụp — trong Angular **thư viện tự vẽ**, hình có thể khác prototype một chút:
  menu "Thao tác khác" của dòng `sd-table` (thư viện dùng `mat-menu`), nút huỷ trong lịch `sd-datetime` (prototype ghi
  "Bỏ qua" theo Rule 16, thư viện tự ghi "Hủy"). Không dựng lại cho giống prototype — báo PD nếu cần đổi.

## 8. Checklist cho AI của dev

1. Đọc `_dev-spec.md` của feature trước — biết phần nào là tự viết, dữ liệu lấy từ đâu.
2. Dịch từng thẻ `sd-*` theo mục 2 + bảng tra; không tự thêm input không có trong bảng tra.
3. `sd-table` dịch theo mục 4; header theo mục 5.
4. Bỏ JS demo; viết state / API / validator theo `_dev-spec.md` phần B. Dòng "giả định — PD xác nhận" chưa được xác nhận thì hỏi.
5. Khối tự viết theo `_dev-spec.md` phần A: số đo + token, lớp tiện ích sd-core.

## 9. Sinh lại bảng tra

Script nằm ở `reviews/ds-mirror/html-to-angular/` — cần Python 3, gói thư viện đã giải nén, và cho `kit.mjs`: Node + `npm i playwright`
(đặt `CHROME_PATH` nếu dùng Chromium có sẵn). `kit.mjs` mở một trang preview để đọc `observedAttributes` thật của từng thẻ:

```bash
python3 reviews/ds-mirror/html-to-angular/lib.py <thư-mục-gói-@sd-angular/core> reviews/ds-mirror/html-to-angular/lib-api.json
node    reviews/ds-mirror/html-to-angular/kit.mjs .                                # → kit-api.json (đọc sd-components.js)
python3 reviews/ds-mirror/html-to-angular/gen.py reviews/ds-mirror/html-to-angular/lib-api.json \
        reviews/ds-mirror/html-to-angular/kit-api.json ai-instructions/html-to-angular-api.md
```
