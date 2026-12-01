# Bảng tra theo component — HTML kit ↔ Angular `@sd-angular/core` 19.0.10

> **TỰ SINH** (2026-10-14) từ khai báo `ɵcmp` trong `.d.ts` của gói 19.0.10 và từ `sd-components.js`
> của kit (`observedAttributes` + thuộc tính đọc + `CustomEvent`). Đừng sửa tay — sửa script
> `reviews/ds-mirror/html-to-angular/gen.py` rồi chạy lại. Quy tắc chung và các ca đặc biệt: `html-to-angular.md`.

**Cách đọc:** cột "Angular" là cú pháp viết trong template. `[(model)]` = `value` của kit. Sự kiện: Angular nhận
`$event` = **giá trị trơn** (thư viện `emit(value)`), kit nhận `e.detail.value` (checkbox/radio của kit: `e.detail.checked`).

## `sd-anchor`

Nguồn thư viện: `components/anchor/src/components/anchor/anchor.component.d.ts` (`SdAnchor`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `color` | `color="giá trị"` (một trong tập cho phép) hoặc `[color]="biến"` | |
| `ellipsis` | `ellipsis` (trơn) hoặc `[ellipsis]="bool"` | |
| `hideNav` | `hideNav` (trơn) hoặc `[hideNav]="bool"` | |
| `overScroll` | `overScroll` (trơn) hoặc `[overScroll]="bool"` | |
| `sidebarWidth` | `sidebarWidth="chữ"` | |

## `sd-anchor-item`

Nguồn thư viện: `components/anchor/src/components/anchor-item/anchor-item.component.d.ts` (`SdAnchorItem`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `icon` | `icon="chữ"` | |
| `key` | `key="chữ"` | |
| `title` | `title="chữ"` | |

## `sd-autocomplete`

Nguồn thư viện: `forms/autocomplete/src/autocomplete.component.d.ts` (`SdAutocomplete`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `clearable` | `clearable` (trơn) hoặc `[clearable]="bool"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `disabledField` | `disabledField="chữ"` | |
| `displayField` | `displayField="chữ"` | |
| `helperText` | `helperText="chữ"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `inlineError` | `inlineError="chữ"` | |
| `items` | `[items]="biến"` | |
| `label` | `label="chữ"` | |
| `limit` | `[limit]="biến"` | |
| `name` | `name="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `valueField` | `valueField="chữ"` | |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| sự kiện `sd-selection` | `(sdSelection)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `cacheChecksum` · `hyperlink` · `addable` · `validator` · `appearance` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` · `(sdAdd)` | |
| *(vùng chiếu nội dung)* | `[sdLabel]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-autoid-inspector`

Nguồn thư viện: `components/autoid-inspector/src/autoid-inspector.component.d.ts` (`SdAutoidInspector`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `config` | `config="giá trị"` (một trong tập cho phép) hoặc `[config]="biến"` | |
| `enabled` | `enabled` (trơn) hoặc `[enabled]="bool"` | |

## `sd-avatar`

Nguồn thư viện: `components/avatar/src/avatar.component.d.ts` (`SdAvatar`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `name` | — | Kit-only |
| `size` | `size="…"` (chuỗi) hoặc `[size]="biến"` | |
| `src` | `src="…"` (chuỗi) hoặc `[src]="biến"` | |

## `sd-badge`

Nguồn thư viện: `components/badge/src/badge.component.d.ts` (`SdBadge`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `color` | `color="giá trị"` (một trong tập cho phép) hoặc `[color]="biến"` | |
| `description` | `description="chữ"` | |
| `error` | `error` (trơn) hoặc `[error]="bool"` | |
| `fontSet` | `fontSet="giá trị"` (một trong tập cho phép) hoặc `[fontSet]="biến"` | |
| `icon` | `icon="chữ"` | |
| `info` | `info` (trơn) hoặc `[info]="bool"` | |
| `primary` | `primary` (trơn) hoặc `[primary]="bool"` | |
| `secondary` | `secondary` (trơn) hoặc `[secondary]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `success` | `success` (trơn) hoặc `[success]="bool"` | |
| `title` | `[title]="biến"` | |
| `tooltip` | `tooltip="chữ"` | |
| `type` | `type="giá trị"` (một trong tập cho phép) hoặc `[type]="biến"` | |
| `warning` | `warning` (trơn) hoặc `[warning]="bool"` | |
| *(output thư viện, kit không phát)* | `(click)` | |

## `sd-bar-chart`

Nguồn thư viện: `components/chart/src/bar-chart.component.d.ts` (`SdBarChartComponent`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `options` | `[options]="biến"` | |
| *(thư viện có, kit chưa mirror)* | `plugins` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-button`

Nguồn thư viện: `components/button/src/button.component.d.ts` (`SdButton`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `block` | `block` (trơn) hoặc `[block]="bool"` | |
| `color` | `color="giá trị"` (một trong tập cho phép) hoặc `[color]="biến"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `fontSet` | `fontSet="giá trị"` (một trong tập cho phép) hoặc `[fontSet]="biến"` | |
| `htmlType` | `htmlType="giá trị"` (một trong tập cho phép) hoặc `[htmlType]="biến"` | |
| `loading` | `loading` (trơn) hoặc `[loading]="bool"` | |
| `prefixIcon` | `prefixIcon="chữ"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `suffixIcon` | `suffixIcon="chữ"` | |
| `title` | `title="chữ"` | |
| `tooltip` | `tooltip="chữ"` | |
| `type` | `type="giá trị"` (một trong tập cho phép) hoặc `[type]="biến"` | |
| `width` | `width="chữ"` | |
| *(output thư viện, kit không phát)* | `(click)` | |

## `sd-checkbox`

Nguồn thư viện: `forms/checkbox/src/checkbox.component.d.ts` (`SdCheckbox`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `checked` | — | Không có input riêng — trạng thái chọn là `[(model)]` |
| `color` | `color="…"` (chuỗi) hoặc `[color]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `inlineError` | `inlineError="…"` (chuỗi) hoặc `[inlineError]="biến"` | |
| `label` | `label="…"` (chuỗi) hoặc `[label]="biến"` | |
| `name` | `name="…"` (chuỗi) hoặc `[name]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="…"` (chuỗi) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-chip`

Nguồn thư viện: `forms/chip/src/chip.component.d.ts` (`SdChip`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `addable` | `addable` (trơn) hoặc `[addable]="bool"` | |
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `label` | `label="chữ"` | |
| `max` | `max="10"` hoặc `[max]="số"` | |
| `min` | `min="10"` hoặc `[min]="số"` | |
| `name` | `name="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `removable` | `removable` (trơn) hoặc `[removable]="bool"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `appearance` · `floatLabel` · `form` · `hyperlink` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-chip-calendar`

Nguồn thư viện: `forms/chip-calendar/src/chip-calendar.component.d.ts` (`SdChipCalendar`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `label` | `label="chữ"` | |
| `max` | `max="10"` hoặc `[max]="số"` | |
| `min` | `min="10"` hoặc `[min]="số"` | |
| `name` | `name="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `removable` | `removable` (trơn) hoặc `[removable]="bool"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `appearance` · `floatLabel` · `form` · `hyperlink` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-ckeditor-styles`

Nguồn thư viện: `components/ckeditor-styles/src/ckeditor-styles.component.d.ts` (`SdCKEditorStyles`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|

## `sd-code-editor`

Nguồn thư viện: `components/code-editor/src/code-editor.component.d.ts` (`SdCodeEditor`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `language` | `language="giá trị"` (một trong tập cho phép) hoặc `[language]="biến"` | |
| `maxHeight` | `maxHeight="chữ"` | |
| `model` | `[(model)]="biến"` | |
| `viewed` | `viewed` (trơn) hoặc `[viewed]="bool"` | |
| sự kiện `sd-change` | `(modelChange)="fn($event)"` | |

## `sd-date`

Nguồn thư viện: `forms/date/src/date.component.d.ts` (`SdDate`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `helperText` | `helperText="chữ"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `inlineError` | `inlineError="chữ"` | |
| `label` | `label="chữ"` | |
| `max` | `[max]="biến"` | |
| `maxDate` | `[maxDate]="biến"` | |
| `min` | `[min]="biến"` | |
| `minDate` | `[minDate]="biến"` | |
| `name` | `name="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| sự kiện `sd-focus` | `(sdFocus)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `clearable` · `hyperlink` · `appearance` · `floatLabel` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |
| *(vùng chiếu nội dung)* | `[sdLabel]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-date-range`

Nguồn thư viện: `forms/date-range/src/date-range.component.d.ts` (`SdDateRange`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `from` | — | Kit trải phẳng — thư viện là `[(model)]` = `{from,to}` |
| `helperText` | `helperText="chữ"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `inlineerror` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `label` | `label="chữ"` | |
| `max` | `[max]="biến"` | |
| `min` | `[min]="biến"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `to` | — | Như `from` |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `name` · `form` · `clearable` · `appearance` · `floatLabel` · `model` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-datetime`

Nguồn thư viện: `forms/datetime/src/datetime.component.d.ts` (`SdDatetime`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `inlineError` | `inlineError="chữ"` | |
| `label` | `label="chữ"` | |
| `max` | `[max]="biến"` | |
| `maxDate` | `[maxDate]="biến"` | |
| `min` | `[min]="biến"` | |
| `minDate` | `[minDate]="biến"` | |
| `name` | `name="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `showSeconds` | `showSeconds` (trơn) hoặc `[showSeconds]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| sự kiện `sd-focus` | `(sdFocus)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `helperText` · `clearable` · `hyperlink` · `appearance` · `floatLabel` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |
| *(vùng chiếu nội dung)* | `[sdLabel]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-document-builder`

Nguồn thư viện: `components/document-builder/src/document-builder.component.d.ts` (`SdDocumentBuilder`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoid` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| sự kiện `sd-orientation-change` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-ready` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-change` | `(contentChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `option` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-doughnut-chart`

Nguồn thư viện: `components/chart/src/doughnut-chart.component.d.ts` (`SdDoughnutChartComponent`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `options` | `[options]="biến"` | |
| *(thư viện có, kit chưa mirror)* | `plugins` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-editor`

Nguồn thư viện: `components/editor/src/editor.component.d.ts` (`SdEditor`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `height` | `height="…"` (chuỗi) hoặc `[height]="biến"` | |
| `helperText` | `helperText="…"` (chuỗi) hoặc `[helperText]="biến"` | |
| `hideInlineError` | `hideInlineError="…"` (chuỗi) hoặc `[hideInlineError]="biến"` | |
| `inlineError` | `inlineError="…"` (chuỗi) hoặc `[inlineError]="biến"` | |
| `key` | `key="…"` (chuỗi) hoặc `[key]="biến"` | |
| `label` | `label="…"` (chuỗi) hoặc `[label]="biến"` | |
| `maxHeight` | `maxHeight="…"` (chuỗi) hoặc `[maxHeight]="biến"` | |
| `maxlength` | `maxlength="…"` (chuỗi) hoặc `[maxlength]="biến"` | |
| `placeholder` | `placeholder="…"` (chuỗi) hoặc `[placeholder]="biến"` | |
| `readonly` | `readonly="…"` (chuỗi) hoặc `[readonly]="biến"` | |
| `required` | `required="…"` (chuỗi) hoặc `[required]="biến"` | |
| sự kiện `sd-focus` | `(sdFocus)="fn($event)"` | |
| sự kiện `sd-blur` | `(sdBlur)="fn($event)"` | |
| sự kiện `sd-ready` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `option` · `validator` · `form` · `name` · `model` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-form-builder`

Nguồn thư viện: `components/form-generic/src/components/form-builder/form-builder.component.d.ts` (`SdFormBuilder`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoid` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| sự kiện `sd-form-generic-change` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| *(thư viện có, kit chưa mirror)* | `formGeneric` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-form-render`

Nguồn thư viện: `components/form-generic/src/components/form-render/form-render.component.d.ts` (`SdFormRender`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `viewed` | `viewed="…"` (chuỗi) hoặc `[viewed]="biến"` | |
| sự kiện `sd-form-change` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-form-add-row` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| *(thư viện có, kit chưa mirror)* | `form` · `configuration` · `defaultEntity` · `entity` · `properties` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-header-footer-builder`

Nguồn thư viện: `components/document-builder/src/components/header-footer-builder/header-footer-builder.component.d.ts` (`SdHeaderFooterBuilder`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoid` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| sự kiện `sd-change` | `(modelChange)="fn($event)"` | |
| sự kiện `sd-ready` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| *(thư viện có, kit chưa mirror)* | `model` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-history`

Nguồn thư viện: `components/history/src/history.component.d.ts` (`SdHistoryItem`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoid` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `items` | `[items]="biến"` | |

## `sd-import-excel`

Nguồn thư viện: `components/import-excel/src/import-excel.component.d.ts` (`SdImportExcel`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoid` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| *(thư viện có, kit chưa mirror)* | `option` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(sdClosed)` | |

## `sd-inform`

Nguồn thư viện: `components/inform/src/inform.component.d.ts` (`SdInform`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `actionLabel` | `actionLabel="chữ"` | |
| `autoId` | `autoId="chữ"` | |
| `closable` | `closable` (trơn) hoặc `[closable]="bool"` | |
| `color` | `color="giá trị"` (một trong tập cho phép) hoặc `[color]="biến"` | |
| `cta` | — | Kit-only |
| `description` | `description="chữ"` | |
| `dismissible` | — | Tên cũ (bí danh) — thư viện là `closable` |
| `error` | `error` (trơn) hoặc `[error]="bool"` | |
| `fontSet` | `fontSet="giá trị"` (một trong tập cho phép) hoặc `[fontSet]="biến"` | |
| `hideIcon` | `hideIcon` (trơn) hoặc `[hideIcon]="bool"` | |
| `icon` | `icon="chữ"` | |
| `info` | `info` (trơn) hoặc `[info]="bool"` | |
| `lineClamp` | `[lineClamp]="biến"` | |
| `primary` | `primary` (trơn) hoặc `[primary]="bool"` | |
| `secondary` | `secondary` (trơn) hoặc `[secondary]="bool"` | |
| `success` | `success` (trơn) hoặc `[success]="bool"` | |
| `title` | `title="chữ"` | |
| `type` | — | Tên cũ của kit (bí danh) — thư viện là `color` |
| `warning` | `warning` (trơn) hoặc `[warning]="bool"` | |
| sự kiện `sd-closed` | `(sdClosed)="fn($event)"` | |
| sự kiện `sd-inform-dismiss` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-action` | `(sdAction)="fn($event)"` | |
| *(vùng chiếu nội dung)* | `[sdInformAction]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-inline-text`

Nguồn thư viện: `forms/inline-text/src/inline-text.component.d.ts` (`SdInlineText`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autofocus` | `autofocus="…"` (chuỗi) hoặc `[autofocus]="biến"` | |
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `chrome` | `chrome="…"` (chuỗi) hoặc `[chrome]="biến"` | |
| `clearable` | `clearable="…"` (chuỗi) hoặc `[clearable]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `minSize` | `minSize="…"` (chuỗi) hoặc `[minSize]="biến"` | |
| `placeholder` | `placeholder="…"` (chuỗi) hoặc `[placeholder]="biến"` | |
| `state` | `state="…"` (chuỗi) hoặc `[state]="biến"` | |
| `value` | `value="…"` (chuỗi) hoặc `[value]="biến"` | |
| sự kiện `sd-focus` | `(sdFocus)="fn($event)"` | |
| sự kiện `sd-blur` | `(sdBlur)="fn($event)"` | |
| sự kiện `sd-change` | `(valueChange)="fn($event)"` | |
| sự kiện `sd-keyup-enter` | `(keyupEnter)="fn($event)"` | |
| sự kiện `sd-keydown-escape` | `(keydownEscape)="fn($event)"` | |
| sự kiện `sd-cleared` | `(cleared)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `control` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(sdKeydown)` · `(sdPaste)` · `(sdCompositionStart)` · `(sdCompositionEnd)` | |

## `sd-input`

Nguồn thư viện: `forms/input/src/input.component.d.ts` (`SdInput`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `helperText` | `helperText="chữ"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `inlineError` | `inlineError="chữ"` | |
| `label` | `label="chữ"` | |
| `maxlength` | `maxlength="10"` hoặc `[maxlength]="số"` | |
| `minlength` | `minlength="10"` hoặc `[minlength]="số"` | |
| `name` | `name="chữ"` | |
| `pattern` | `pattern="chữ"` | |
| `patternErrorMessage` | `patternErrorMessage="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `readonly` | `readonly` (trơn) hoặc `[readonly]="bool"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `suffix` | — | Không có input — Angular: `<ng-template sdSuffixDef>VNĐ</ng-template>` bên trong thẻ (directive `[sdSuffixDef]`) |
| `suffixicon` | — | Không có input trong 19.0.10 |
| `type` | `[type]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| sự kiện `sd-keyup-enter` | `(keyupEnter)="fn($event)"` | |
| sự kiện `sd-focus` | `(sdFocus)="fn($event)"` | |
| sự kiện `sd-blur` | `(sdBlur)="fn($event)"` | |
| sự kiện `sd-cleared` | `(cleared)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `appearance` · `floatLabel` · `form` · `blurOnEnter` · `validator` · `hyperlink` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` · `(sdFocusForceBlur)` | |
| *(vùng chiếu nội dung)* | `[sdLabel]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-input-color`

Nguồn thư viện: `forms/input-color/src/input-color.component.d.ts` (`SdInputColor`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `helperText` | `helperText="…"` (chuỗi) hoặc `[helperText]="biến"` | |
| `label` | `label="…"` (chuỗi) hoặc `[label]="biến"` | |
| `name` | `name="…"` (chuỗi) hoặc `[name]="biến"` | |
| `placeholder` | `placeholder="…"` (chuỗi) hoặc `[placeholder]="biến"` | |
| `readonly` | `readonly="…"` (chuỗi) hoặc `[readonly]="biến"` | |
| `required` | `required="…"` (chuỗi) hoặc `[required]="biến"` | |
| `size` | `size="…"` (chuỗi) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="…"` (chuỗi) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `appearance` · `form` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-input-number`

Nguồn thư viện: `forms/input-number/src/input-number.component.d.ts` (`SdInputNumber`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `blurOnEnter` | `blurOnEnter` (trơn) hoặc `[blurOnEnter]="bool"` | |
| `clearable` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `focusforceblur` | — | Không có input — thư viện có output `(sdFocusForceBlur)` |
| `format` | `format="giá trị"` (một trong tập cho phép) hoặc `[format]="biến"` | |
| `helperText` | `helperText="chữ"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `inlineError` | `inlineError="chữ"` | |
| `label` | `label="chữ"` | |
| `max` | `max="10"` hoặc `[max]="số"` | |
| `min` | `min="10"` hoặc `[min]="số"` | |
| `name` | `name="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `precision` | `[precision]="biến"` | |
| `readonly` | `readonly` (trơn) hoặc `[readonly]="bool"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `suffix` | — | Không có input — Angular: `<ng-template sdSuffixDef>VNĐ</ng-template>` bên trong thẻ (directive `[sdSuffixDef]`) |
| `suffixicon` | — | Không có input trong 19.0.10 |
| `type` | `type="giá trị"` (một trong tập cho phép) hoặc `[type]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| sự kiện `sd-blur` | `(sdBlur)="fn($event)"` | |
| sự kiện `sd-keyup-enter` | `(keyupEnter)="fn($event)"` | |
| sự kiện `sd-focus` | `(sdFocus)="fn($event)"` | |
| sự kiện `sd-focus-force-blur` | `(sdFocusForceBlur)="fn($event)"` | |
| sự kiện `sd-cleared` | `(cleared)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `validator` · `hyperlink` · `appearance` · `floatLabel` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |
| *(vùng chiếu nội dung)* | `[sdLabel]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-label`

Nguồn thư viện: `forms/label/src/label.component.d.ts` (`SdLabel`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoid` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `description` | `description="…"` (chuỗi) hoặc `[description]="biến"` | |
| `helperText` | `helperText="…"` (chuỗi) hoặc `[helperText]="biến"` | |
| `label` | `label="…"` (chuỗi) hoặc `[label]="biến"` | |
| `required` | `required="…"` (chuỗi) hoặc `[required]="biến"` | |

## `sd-line-chart`

Nguồn thư viện: `components/chart/src/line-chart.component.d.ts` (`SdLineChartComponent`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `options` | `[options]="biến"` | |
| *(thư viện có, kit chưa mirror)* | `plugins` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-mini-editor`

Nguồn thư viện: `components/mini-editor/src/mini-editor.component.d.ts` (`SdMiniEditor`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `disabled` | `disabled="giá trị"` (một trong tập cho phép) hoặc `[disabled]="biến"` | |
| `maxheight` | — | Thư viện: `[option]="{ maxHeight }"` |
| `placeholder` | — | Thư viện: `[option]="{ placeholder }"` (SdMiniEditorOption) |
| `value` | `value="giá trị"` (một trong tập cho phép) hoặc `[value]="biến"` | |
| sự kiện `sd-focus` | `(focus)="fn($event)"` | |
| sự kiện `sd-blur` | `(blur)="fn($event)"` | |
| sự kiện `sd-ready` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-change` | `(valueChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `option` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(contentChange)` | |

## `sd-modal`

Nguồn thư viện: `components/modal/src/modal.component.d.ts` (`SdModal`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `color` | `color="giá trị"` (một trong tập cho phép) hoặc `[color]="biến"` | |
| `disableBackdropClose` | `disableBackdropClose` (trơn) hoặc `[disableBackdropClose]="bool"` | |
| `height` | `height="chữ"` | |
| `hideClose` | `hideClose` (trơn) hoặc `[hideClose]="bool"` | |
| `lazyLoadContent` | `lazyLoadContent` (trơn) hoặc `[lazyLoadContent]="bool"` | |
| `modalClass` | `[modalClass]="biến"` | |
| `title` | `title="chữ"` | |
| `view` | `view="giá trị"` (một trong tập cho phép) hoặc `[view]="biến"` | |
| `width` | `width="chữ"` | |
| sự kiện `sd-closed` | `(sdClosed)="fn($event)"` | |
| *(vùng chiếu nội dung)* | `[sdHeaderLeft]` · `[sdHeaderRight]` · `[sdHeader]` · `*` · `[sdFooterLeft]` · `[sdFooterRight]` · `[sdFooter]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-modal-resizable`

Nguồn thư viện: `components/modal-resizable/src/modal-resizable.component.d.ts` (`SdModalResizable`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `editable` | `editable="…"` (chuỗi) hoặc `[editable]="biến"` | |
| `width` | `width="…"` (chuỗi) hoặc `[width]="biến"` | |
| sự kiện `sd-open` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-close` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-editing-changed` | `(editingChanged)="fn($event)"` | |
| *(vùng chiếu nội dung)* | `[sdTitle]` · `[sdBody]` · `[sdFooter]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-operator`

Nguồn thư viện: `components/operator/src/operator.component.d.ts` (`SdOperator`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `operators` | `[operators]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| sự kiện `sd-change` | `(modelChange)="fn($event)"` | |

## `sd-org-chart`

Nguồn thư viện: `components/org-chart/src/org-chart.component.d.ts` (`SdOrgChart`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `collapsible` | `collapsible="…"` (chuỗi) hoặc `[collapsible]="biến"` | |
| `items` | `items="…"` (chuỗi) hoặc `[items]="biến"` | |
| sự kiện `sd-toggle` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| *(thư viện có, kit chưa mirror)* | `option` · `itemTemplate` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-pie-chart`

Nguồn thư viện: `components/chart/src/pie-chart.component.d.ts` (`SdPieChartComponent`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `options` | `[options]="biến"` | |
| *(thư viện có, kit chưa mirror)* | `plugins` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-preview-image`

Nguồn thư viện: `components/preview/src/preview-image/preview-image.component.d.ts` (`SdPreviewImage`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `downloadable` | `downloadable="…"` (chuỗi) hoặc `[downloadable]="biến"` | |
| `items` | `items="…"` (chuỗi) hoặc `[items]="biến"` | |
| `loop` | `loop="…"` (chuỗi) hoặc `[loop]="biến"` | |
| `showToolbar` | `showToolbar="…"` (chuỗi) hoặc `[showToolbar]="biến"` | |
| `src` | — | Thư viện: `[items]` (mảng ảnh) |
| `startIndex` | `startIndex="…"` (chuỗi) hoặc `[startIndex]="biến"` | |
| `theme` | `theme="…"` (chuỗi) hoặc `[theme]="biến"` | |
| `thumbnailPosition` | `thumbnailPosition="…"` (chuỗi) hoặc `[thumbnailPosition]="biến"` | |
| `title` | `title="…"` (chuỗi) hoặc `[title]="biến"` | |
| `zoomable` | `zoomable="…"` (chuỗi) hoặc `[zoomable]="biến"` | |
| *(output thư viện, kit không phát)* | `(close)` · `(activeIndexChange)` · `(download)` · `(imageError)` | |

## `sd-preview-pdf`

Nguồn thư viện: `components/preview/src/preview-pdf/preview-pdf.component.d.ts` (`SdPreviewPdf`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `downloadable` | `downloadable="…"` (chuỗi) hoặc `[downloadable]="biến"` | |
| `httpHeaders` | `httpHeaders="…"` (chuỗi) hoặc `[httpHeaders]="biến"` | |
| `initialZoom` | `initialZoom="…"` (chuỗi) hoặc `[initialZoom]="biến"` | |
| `password` | `password="…"` (chuỗi) hoặc `[password]="biến"` | |
| `scrollMode` | `scrollMode="…"` (chuỗi) hoặc `[scrollMode]="biến"` | |
| `showToolbar` | `showToolbar="…"` (chuỗi) hoặc `[showToolbar]="biến"` | |
| `sidebar` | `sidebar="…"` (chuỗi) hoặc `[sidebar]="biến"` | |
| `sidebarOpen` | `sidebarOpen="…"` (chuỗi) hoặc `[sidebarOpen]="biến"` | |
| `source` | `source="…"` (chuỗi) hoặc `[source]="biến"` | |
| `src` | — | Thư viện: `source` |
| `startPage` | `startPage="…"` (chuỗi) hoặc `[startPage]="biến"` | |
| `theme` | `theme="…"` (chuỗi) hoặc `[theme]="biến"` | |
| `title` | `title="…"` (chuỗi) hoặc `[title]="biến"` | |
| *(output thư viện, kit không phát)* | `(close)` · `(loaded)` · `(pageChange)` · `(zoomChange)` · `(download)` · `(loadError)` · `(searchChange)` | |

## `sd-query-bar`

Nguồn thư viện: `components/query-bar/src/query-bar.component.d.ts` (`SdQueryBar`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `density` | `density="…"` (chuỗi) hoặc `[density]="biến"` | |
| `fields` | `fields="…"` (chuỗi) hoặc `[fields]="biến"` | |
| `filters` | `filters="…"` (chuỗi) hoặc `[filters]="biến"` | |
| `logic` | `logic="…"` (chuỗi) hoặc `[logic]="biến"` | |
| `mode` | `mode="…"` (chuỗi) hoặc `[mode]="biến"` | |
| `option` | `option="…"` (chuỗi) hoặc `[option]="biến"` | |
| `savedFiltersKey` | `savedFiltersKey="…"` (chuỗi) hoặc `[savedFiltersKey]="biến"` | |
| `search` | `search="…"` (chuỗi) hoặc `[search]="biến"` | |
| `showClearAll` | `showClearAll="…"` (chuỗi) hoặc `[showClearAll]="biến"` | |
| `showLogicToggle` | `showLogicToggle="…"` (chuỗi) hoặc `[showLogicToggle]="biến"` | |
| `showOperatorOnChip` | `showOperatorOnChip="…"` (chuỗi) hoặc `[showOperatorOnChip]="biến"` | |
| `showSavedFilters` | `showSavedFilters="…"` (chuỗi) hoặc `[showSavedFilters]="biến"` | |
| `showSearch` | `showSearch="…"` (chuỗi) hoặc `[showSearch]="biến"` | |
| sự kiện `sd-query-change` | `(queryChange)="fn($event)"` | |
| sự kiện `sd-logic-change` | `(logicChange)="fn($event)"` | |
| sự kiện `sd-apply` | `(apply)="fn($event)"` | |
| sự kiện `sd-search-change` | `(searchChange)="fn($event)"` | |
| sự kiện `sd-filters-change` | `(filtersChange)="fn($event)"` | |

## `sd-query-builder`

Nguồn thư viện: `components/query-builder/src/query-builder.component.d.ts` (`SdQueryBuilder`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `comparisonMode` | `comparisonMode="…"` (chuỗi) hoặc `[comparisonMode]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `fields` | `fields="…"` (chuỗi) hoặc `[fields]="biến"` | |
| `mode` | `mode="…"` (chuỗi) hoặc `[mode]="biến"` | |
| sự kiện `sd-change` | `(valueChange)="fn($event)"` | |
| sự kiện `sd-logic-change` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| *(thư viện có, kit chưa mirror)* | `option` · `value` · `filters` · `rootLogic` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(filtersChange)` · `(rootLogicChange)` | |

## `sd-quick-action`

Nguồn thư viện: `components/quick-action/src/quick-action.component.d.ts` (`SdQuickAction`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `opened` | `opened="…"` (chuỗi) hoặc `[opened]="biến"` | |
| *(vùng chiếu nội dung)* | `[sdMessage]` · `[sdAction]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-radio`

Nguồn thư viện: `forms/radio/src/radio.component.d.ts` (`SdRadio`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `checked` | — | Không có input riêng — trạng thái chọn là `[(model)]` |
| `color` | `color="…"` (chuỗi) hoặc `[color]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `display` | `display="…"` (chuỗi) hoặc `[display]="biến"` | |
| `displayField` | `displayField="…"` (chuỗi) hoặc `[displayField]="biến"` | |
| `error` | — | Thư viện: `inlineError="…"` |
| `helpertext` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `inlineError` | `inlineError="…"` (chuỗi) hoặc `[inlineError]="biến"` | |
| `items` | `items="…"` (chuỗi) hoặc `[items]="biến"` | |
| `label` | `label="…"` (chuỗi) hoặc `[label]="biến"` | |
| `name` | `name="…"` (chuỗi) hoặc `[name]="biến"` | |
| `placeholder` | `placeholder="…"` (chuỗi) hoặc `[placeholder]="biến"` | |
| `required` | `required="…"` (chuỗi) hoặc `[required]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `valueField` | `valueField="…"` (chuỗi) hoặc `[valueField]="biến"` | |
| `viewed` | `viewed="…"` (chuỗi) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `hyperlink` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` · `(sdSelection)` | |

## `sd-section`

Nguồn thư viện: `components/section/src/section.component.d.ts` (`SdSection`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `collapsable` | `collapsable` (trơn) hoặc `[collapsable]="bool"` | |
| `collapsed` | `[(collapsed)]="biến"` | |
| `collapsible` | `collapsible` (trơn) hoặc `[collapsible]="bool"` | |
| `hideHeader` | `hideHeader` (trơn) hoặc `[hideHeader]="bool"` | |
| `icon` | `icon="chữ"` | |
| `iconColor` | `iconColor="giá trị"` (một trong tập cho phép) hoặc `[iconColor]="biến"` | |
| `noPaddingBody` | `noPaddingBody` (trơn) hoặc `[noPaddingBody]="bool"` | |
| `subTitle` | `subTitle="chữ"` | |
| `title` | `title="chữ"` | |
| sự kiện `sd-collapsed-change` | `(collapsedChange)="fn($event)"` | |
| *(vùng chiếu nội dung)* | `[sdHeaderLeft]` · `[sdHeaderRight]` · `*` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-section-item`

Nguồn thư viện: `components/section/src/section-item/section-item.component.d.ts` (`SdSectionItem`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `label` | `label="chữ"` | |
| `labelWidth` | `labelWidth="chữ"` | |

## `sd-select`

Nguồn thư viện: `forms/select/src/select.component.d.ts` (`SdSelect`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="chữ"` | |
| `cacheChecksum` | `[cacheChecksum]="biến"` | |
| `clearable` | `clearable` (trơn) hoặc `[clearable]="bool"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `disabledField` | `[disabledField]="biến"` | |
| `displayField` | `[displayField]="biến"` | |
| `helperText` | `helperText="chữ"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `hidereaderror` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `inlineError` | `inlineError="chữ"` | |
| `items` | `[items]="biến"` | |
| `label` | `label="chữ"` | |
| `limit` | `[limit]="biến"` | |
| `minWidthPanel` | `[minWidthPanel]="biến"` | |
| `multiple` | `multiple` (trơn) hoặc `[multiple]="bool"` | |
| `name` | `name="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `showselectall` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `valueField` | `[valueField]="biến"` | |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `hyperlink` · `validator` · `appearance` · `floatLabel` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` · `(sdSelection)` | |
| *(vùng chiếu nội dung)* | `[sdLabel]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-side-drawer`

Nguồn thư viện: `components/side-drawer/src/side-drawer.component.d.ts` (`SdSideDrawer`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `disableBackdropClose` | `disableBackdropClose` (trơn) hoặc `[disableBackdropClose]="bool"` | |
| `drawerClass` | `[drawerClass]="biến"` | |
| `hideClose` | `hideClose` (trơn) hoặc `[hideClose]="bool"` | |
| `title` | `title="chữ"` | |
| `width` | `width="chữ"` | |
| sự kiện `sd-closed` | `(sdClosed)="fn($event)"` | |
| *(vùng chiếu nội dung)* | `[sdHeaderLeft]` · `[sdHeaderRight]` · `*` · `[sdFooter]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-splitter`

Nguồn thư viện: `components/splitter/src/splitter.component.d.ts` (`SdSplitterComponent`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `keyboardStep` | `keyboardStep="10"` hoặc `[keyboardStep]="số"` | |
| `option` | `[option]="biến"` | |
| `orientation` | `orientation="giá trị"` (một trong tập cho phép) hoặc `[orientation]="biến"` | |
| `snapThreshold` | `snapThreshold="10"` hoặc `[snapThreshold]="số"` | |
| `storageKey` | `storageKey="chữ"` | |
| sự kiện `sd-resize-end` | `(resizeEnd)="fn($event)"` | |
| sự kiện `sd-collapsed-change` | `(collapsedChange)="fn($event)"` | |
| sự kiện `sd-layout-change` | `(layoutChange)="fn($event)"` | |
| *(vùng chiếu nội dung)* | `sd-splitter-panel` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-splitter-panel`

Nguồn thư viện: `components/splitter/src/splitter-panel/splitter-panel.component.d.ts` (`SdSplitterPanelComponent`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `collapsed` | `[(collapsed)]="biến"` | |
| `collapsible` | `collapsible` (trơn) hoặc `[collapsible]="bool"` | |
| `maxSize` | `maxSize="10"` hoặc `[maxSize]="số"` | |
| `minSize` | `minSize="10"` hoặc `[minSize]="số"` | |
| `panelId` | `panelId="chữ"` | |
| `resizable` | `resizable` (trơn) hoặc `[resizable]="bool"` | |
| `size` | `size="10"` hoặc `[size]="số"` | |
| `unit` | `unit="giá trị"` (một trong tập cho phép) hoặc `[unit]="biến"` | |
| *(output thư viện, kit không phát)* | `(collapsedChange)` | |

## `sd-step`

Nguồn thư viện: `components/stepper/src/step.component.d.ts` (`SdStep`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `completed` | — | Không có input — trạng thái bước do `[stepControl]` (form hợp lệ) / `state` quyết định |
| `editable` | `editable` (trơn) hoặc `[editable]="bool"` | |
| `errorMessage` | `errorMessage="chữ"` | |
| `icon` | `icon="chữ"` | |
| `invalid` | — | Không có input — dùng `[stepControl]` / `state` / `errorMessage` |
| `label` | `label="chữ"` | |
| `optional` | `optional` (trơn) hoặc `[optional]="bool"` | |
| `state` | `state="chữ"` | |
| *(thư viện có, kit chưa mirror)* | `stepControl` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(selectChange)` | |

## `sd-stepper`

Nguồn thư viện: `components/stepper/src/stepper.component.d.ts` (`SdStepper`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `animationDuration` | `animationDuration="chữ"` | |
| `autoId` | `autoId="chữ"` | |
| `color` | `color="giá trị"` (một trong tập cho phép) hoặc `[color]="biến"` | |
| `disableRipple` | `disableRipple` (trơn) hoặc `[disableRipple]="bool"` | |
| `headerPosition` | `headerPosition="giá trị"` (một trong tập cho phép) hoặc `[headerPosition]="biến"` | |
| `labelPosition` | `labelPosition="giá trị"` (một trong tập cho phép) hoặc `[labelPosition]="biến"` | |
| `linear` | `linear` (trơn) hoặc `[linear]="bool"` | |
| `orientation` | `orientation="giá trị"` (một trong tập cho phép) hoặc `[orientation]="biến"` | |
| `selectedIndex` | `[(selectedIndex)]="biến"` | |
| sự kiện `sd-selection-change` | `(selectionChange)="fn($event)"` | |
| sự kiện `sd-step-change` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-select-change` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| *(output thư viện, kit không phát)* | `(selectedIndexChange)` | |

## `sd-switch`

Nguồn thư viện: `forms/switch/src/switch.component.d.ts` (`SdSwitch`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoId` | `autoId="…"` (chuỗi) hoặc `[autoId]="biến"` | |
| `checked` | — | Không có input riêng — trạng thái chọn là `[(model)]` |
| `color` | `color="…"` (chuỗi) hoặc `[color]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `hideInlineError` | `hideInlineError="…"` (chuỗi) hoặc `[hideInlineError]="biến"` | |
| `label` | `label="…"` (chuỗi) hoặc `[label]="biến"` | |
| `name` | `name="…"` (chuỗi) hoặc `[name]="biến"` | |
| `required` | `required="…"` (chuỗi) hoặc `[required]="biến"` | |
| `viewed` | `viewed="…"` (chuỗi) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `model` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-tab`

Nguồn thư viện: `components/tab/src/tab.component.d.ts` (`SdTab`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `badge` | `[badge]="biến"` | |
| `closable` | `closable` (trơn) hoặc `[closable]="bool"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `icon` | `icon="chữ"` | |
| `label` | `label="chữ"` | |
| *(output thư viện, kit không phát)* | `(close)` | |

## `sd-tab-group`

Nguồn thư viện: `components/tab/src/tab-group.component.d.ts` (`SdTabGroup`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `alignTabs` | `alignTabs="giá trị"` (một trong tập cho phép) hoặc `[alignTabs]="biến"` | |
| `animationDuration` | `animationDuration="chữ"` | |
| `color` | `color="giá trị"` (một trong tập cho phép) hoặc `[color]="biến"` | |
| `dynamicHeight` | `dynamicHeight` (trơn) hoặc `[dynamicHeight]="bool"` | |
| `headerPosition` | `headerPosition="giá trị"` (một trong tập cho phép) hoặc `[headerPosition]="biến"` | |
| `selectedIndex` | `[(selectedIndex)]="biến"` | |
| `stretchTabs` | `stretchTabs` (trơn) hoặc `[stretchTabs]="bool"` | |
| `variant` | `variant="giá trị"` (một trong tập cho phép) hoặc `[variant]="biến"` | |
| sự kiện `sd-tab-change` | `(selectedIndexChange)="fn($event)"` | |
| sự kiện `sd-tab-close` | `(tabClosed)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `disableRipple` · `autoId` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-table`

Nguồn thư viện: `components/table/src/table.component.d.ts` (`SdTable`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `addable` | — | Kit-only — thư viện không có bảng thêm dòng; xem html-to-angular.md §4 |
| `addlabel` | — | Kit-only (đi cùng `addable`) |
| `autoId` | `autoId="chữ"` | |
| `columns` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `configvisible` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `exportvisible` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `hideinlinefilter` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `noindex` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `option` | `[option]="biến"` | |
| `pagesize` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `pagesizes` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `paginated` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `reloadvisible` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `selectable` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| `total` | — | Tổng giả của prototype — chế độ server trả `{ items, total }` |
| `tree` | — | Trải phẳng `[option]` (Rule 18 ngoại lệ 2) — xem mục sd-table của html-to-angular.md |
| sự kiện `sd-table-add-row` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-table-command` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| sự kiện `sd-table-menu-click` | — | Kit-only hoặc chưa đối chiếu được — tra `sd-components.js` |
| *(vùng chiếu nội dung)* | `[sdTableTop]` | Đặt thuộc tính trên phần tử con, vd `<div sdHeaderRight>` |

## `sd-textarea`

Nguồn thư viện: `forms/textarea/src/textarea.component.d.ts` (`SdTextarea`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoHeight` | `autoHeight` (trơn) hoặc `[autoHeight]="bool"` | |
| `autoId` | `autoId="chữ"` | |
| `disabled` | `disabled` (trơn) hoặc `[disabled]="bool"` | |
| `helperText` | `helperText="chữ"` | |
| `hideInlineError` | `hideInlineError` (trơn) hoặc `[hideInlineError]="bool"` | |
| `inlineError` | `inlineError="chữ"` | |
| `label` | `label="chữ"` | |
| `maxlength` | `maxlength="10"` hoặc `[maxlength]="số"` | |
| `name` | `name="chữ"` | |
| `pattern` | `pattern="chữ"` | |
| `placeholder` | `placeholder="chữ"` | |
| `required` | `required` (trơn) hoặc `[required]="bool"` | |
| `rows` | `[rows]="biến"` | |
| `size` | `size="giá trị"` (một trong tập cho phép) hoặc `[size]="biến"` | |
| `value` | `[(model)]="…"` | Giá trị hai chiều |
| `viewed` | `viewed="giá trị"` (một trong tập cho phép) hoặc `[viewed]="biến"` | |
| sự kiện `sd-change` | `(sdChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `form` · `validator` · `appearance` · `floatLabel` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(modelChange)` | |

## `sd-tree`

Nguồn thư viện: `components/tree/src/tree.component.d.ts` (`SdTree`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `items` | `items="…"` (chuỗi) hoặc `[items]="biến"` | |
| sự kiện `sd-expand-change` | `(expandChange)="fn($event)"` | |
| sự kiện `sd-select-change` | `(selectChange)="fn($event)"` | |
| sự kiện `sd-selected-items-change` | `(selectedItemsChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `autoId` · `option` · `tree` · `selectedItems` · `commands` · `selectable` · `selector` · `itemTemplate` | Dev dùng được trong Angular; prototype không thể hiện |
| *(output thư viện, kit không phát)* | `(collapseChange)` | |

## `sd-upload-file`

Nguồn thư viện: `components/upload-file/src/upload-file.component.d.ts` (`SdUploadFile`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `align` | `align="…"` (chuỗi) hoặc `[align]="biến"` | |
| `args` | `args="…"` (chuỗi) hoặc `[args]="biến"` | |
| `description` | `description="…"` (chuỗi) hoặc `[description]="biến"` | |
| `disabled` | `disabled="…"` (chuỗi) hoặc `[disabled]="biến"` | |
| `extensions` | `extensions="…"` (chuỗi) hoặc `[extensions]="biến"` | |
| `helperText` | `helperText="…"` (chuỗi) hoặc `[helperText]="biến"` | |
| `key` | `key="…"` (chuỗi) hoặc `[key]="biến"` | |
| `label` | `label="…"` (chuỗi) hoặc `[label]="biến"` | |
| `max` | `max="…"` (chuỗi) hoặc `[max]="biến"` | |
| `maxOfImage` | `maxOfImage="…"` (chuỗi) hoặc `[maxOfImage]="biến"` | |
| `maxSize` | `maxSize="…"` (chuỗi) hoặc `[maxSize]="biến"` | |
| `name` | `name="…"` (chuỗi) hoặc `[name]="biến"` | |
| `previewHeight` | `previewHeight="…"` (chuỗi) hoặc `[previewHeight]="biến"` | |
| `previewWidth` | `previewWidth="…"` (chuỗi) hoặc `[previewWidth]="biến"` | |
| `required` | `required="…"` (chuỗi) hoặc `[required]="biến"` | |
| `scaleToPixel` | `scaleToPixel="…"` (chuỗi) hoặc `[scaleToPixel]="biến"` | |
| `type` | `type="…"` (chuỗi) hoặc `[type]="biến"` | |
| sự kiện `loaded` | `(loaded)="fn($event)"` | |
| sự kiện `filesChanged` | `(filesChanged)="fn($event)"` | |
| sự kiện `sd-change` | `(modelChange)="fn($event)"` | |
| *(thư viện có, kit chưa mirror)* | `autoId` · `upload` · `details` · `download` · `imageValidator` · `maxWidth` · `maxHeight` · `form` · `model` | Dev dùng được trong Angular; prototype không thể hiện |

## `sd-view`

Nguồn thư viện: `components/view/src/view.component.d.ts` (`SdView`)

| Kit (HTML) | Angular | Ghi chú |
|---|---|---|
| `autoid` | — | Kit-only — 19.0.10 không có input này; trong Angular bỏ đi (cần tính năng thì hỏi PD) |
| `display` | `display="chữ"` | |
| `hyperlink` | `hyperlink="chữ"` | |
| `label` | `label="chữ"` | |
| `value` | `[value]="biến"` | |
| *(thư viện có, kit chưa mirror)* | `labelTemplate` · `valueTemplate` · `selectedItems` | Dev dùng được trong Angular; prototype không thể hiện |

## Thẻ kit KHÔNG có trong thư viện 19.0.10

`bpm-filter-scorecard` · `bpm-kpi-card` · `sd-data-state`

> Dev phải dựng riêng theo `_dev-spec.md` của feature (Rule 0b nhóm B) — không có component Angular tương ứng.

