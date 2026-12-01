# Nâng prototype cũ — đổi markup tự dựng sang component Core

Dùng khi mở một prototype dựng bằng kit cũ (trước 2026-10-13) hoặc do AI tự viết HTML thay cho component. Builder 2026-10-14:
*„giờ tôi cần tất cả các component phải đổi được vì tôi cần đưa bộ prototype kit này cho những người khác dùng nữa“* —
chọn *„Đổi hết, kể cả bảng/modal“* và *„Đổi sang tên Core“*.

## 1. Chạy công cụ trước, sửa tay sau

```
node ai-instructions/tools/migrate-prototype.mjs <thư mục prototype>/ --dry        # xem trước
node ai-instructions/tools/migrate-prototype.mjs <thư mục prototype>/              # nâng cả trang (kit cũ)
node ai-instructions/tools/migrate-prototype.mjs <thư mục>/ --components           # CHỈ đổi component — chạy được cả trang mới
node ai-instructions/tools/migrate-prototype.mjs <thư mục>/ --redo                 # nâng LẠI từ bản gốc trong _pre-migrate/
```

- **Đã nâng bằng bản công cụ trước 2026-10-15 (v4)?** Chạy lại là được nâng tiếp. Thấy dòng `! N id của bản gốc không còn …` thì bản cũ đã đổi
  nhầm phần JS dùng tới (thường là bảng JS đổ dòng → cột / dòng biến mất): trang **chưa sửa tay** sau khi nâng → chạy `--redo`; đã sửa tay → mở
  `_pre-migrate/<trang>.html` lấy lại khối đó.
- Trang kit cũ **chưa nâng** tự hiện hộp cảnh báo góc phải dưới nhắc chạy công cụ — đừng đánh giá giao diện khi hộp đó còn hiện.

- Bản gốc chép vào `_pre-migrate/` (bản đã nâng lần trước vào `_pre-migrate/v1..v3/`, chạy `--components` vào `_pre-migrate/inform/`).
- Mỗi dòng `✓` liệt kê số component đã đổi; mỗi dòng `!` là một chỗ **công cụ không chắc nên chưa đổi** — sửa tay theo bảng
  ở mục 3, rồi chạy lại công cụ (chạy lại không đổi lần hai).
- Công cụ không bao giờ trả về trang có JS hỏng cú pháp: đổi trong chuỗi JS làm hỏng thì nó bỏ phần đó, chỉ đổi HTML tĩnh, và báo `!`.

## 2. Công cụ tự đổi những gì

| Markup cũ | Thành (Core) | Ghi chú |
|---|---|---|
| `<button class="btn btn-primary">` (+ `btn-secondary` / `tertiary` / `danger` / `ghost*` / `outline*`, bootstrap `btn-*`), `<a class="btn">`, `<button>` trần | `<sd-button type color size title prefixIcon suffixIcon>` | Icon `<span class="material-icons*">` đầu / cuối → prefixIcon / suffixIcon; chữ → `title`; `title` cũ (tooltip trình duyệt) → `tooltip`; `type="submit"` → `htmlType`. **Nút có lớp CSS của trang** (hàng cây, thẻ chọn, ô thả tệp…) là widget riêng → giữ, báo |
| `<span class="badge badge-X">` | `<sd-badge type="round" color>` | Là TRẠNG THÁI vòng đời → đổi tay sang kiểu icon theo STATUS_MAP |
| `<input type="text\|search\|email\|password\|tel\|url">` (+ `<label for>` / `<label>` bọc) | `<sd-input label placeholder value required…>` | `<label>` gộp vào thuộc tính `label` (dấu `*` → `required`); `list=` + `<datalist>` → `<sd-autocomplete items>` |
| `<input type="number">` / `date` / `datetime-local` | `<sd-input-number>` / `<sd-date>` / `<sd-datetime>` | |
| `<select>` + `<option>` tĩnh | `<sd-select items='[{"id","name"}]' value placeholder>` | option `value=""` disabled / hidden → `placeholder` |
| `<select>` có option dựng bằng JS, hoặc JS dùng `.options` / `.selectedIndex` / `.add()` | giữ `<select data-legacy-upgrade>` | legacy-shim vẽ `<sd-select>` Core thay hình; select gốc ẩn, vẫn là nơi JS cũ đọc / ghi |
| `<textarea>` | `<sd-textarea rows value>` | |
| `<input type="checkbox">` (+ `<label>`) · `role="switch"` | `<sd-checkbox label checked>` · `<sd-switch>` | |
| `<input type="radio">` | `<sd-radio name value label checked>` | |
| `<button class="toggle">` (kit cũ) | `<sd-switch data-legacy-toggle>` | lớp `active` ↔ `checked` |
| `div` tô `background:var(--color-X-50|100)` + viền / icon · `div.alert.alert-X` · `div` mang lớp của trang tô nền đó (tên lớp kiểu alert / banner / notice / warning / reject / reason / hint / note…, có icon hoặc viền) | `<sd-inform color title description>` | Thân là chữ thuần như Core; lớp tô hộp của trang không gắn lên sd-inform. JS ghi chữ vào hộp / dùng lớp đó làm móc → chỉ báo |
| `<table>` **thật sự tĩnh**: có `<thead>` một hàng, có sẵn dòng, không id / lớp JS dùng / ô nhập / nút / onclick bên trong | `<sd-table columns data hide-inline-filter>` bọc trong `<div>` | Ô có HTML → cột `type: raw`. Lớp trang có luật nhắm vào ô (`.x td`) không gắn lên sd-table. Bảng JS đổ dòng (`<tbody id>` rỗng) → giữ, báo |
| Modal tự dựng (`.modal-overlay > .modal` / `role="dialog"` / lớp `*-overlay` bọc một hộp) | `<sd-modal id title width lazyLoadContent="false">` + `[sdHeaderLeft]` (tiêu đề có id / phụ đề) + `[sdFooter]` | Nút X cũ bỏ (component có X) — onclick của nó chạy khi đóng |
| Drawer tự dựng (`.drawer`, `.side-panel`, `.offcanvas`…) | `<sd-side-drawer id width>` | như trên |
| Thanh tab `.tabs > .tab` / `role="tablist"` + khối nội dung (theo id / `data-tab` / `href="#…"` / onclick `showTab('x')`) | `<sd-tab-group selectedIndex><sd-tab label id>…</sd-tab>` | onclick cũ của nút tab chạy khi chọn tab |
| `.card` / `.form-card` / `.detail-section` (header + title + body) | `<sd-section title icon [collapsible]>` | nút trên đầu card → `[sdHeaderRight]` |
| `.detail-info-item` / `.info-item` (label + value) | `<sd-section-item label>` | |
| Header viết tay `.page-header` (`.page-title`, `.record-id`, `.page-subtitle`, `.back-link`, `.page-header-actions`) | khung header của `sd-page` (như pattern page-header) | Trang mới: `data-pattern="page-header"` |
| `sd-badge type="status" status` dựng bằng JS · `<sd-scorecard>` | giữ — kit vẽ bằng badge icon STATUS_MAP / `bpm-filter-scorecard` · `bpm-kpi-card` | Bí danh cho trang cũ; trang mới viết thẳng API catalog |
| `<select>` / ô nhập bị ẩn (`display:none`, `[hidden]`, `d-none`…) | giữ nguyên | Chỗ JS cũ giữ trạng thái — hình thật là widget khác |
| Mọi `<sd-table>` của trang cũ | thêm `data-legacy-dom` | Chế độ trang cũ: cột "#", không `tr.c-detail-row`, không cắt trang phía client, giữ ô trang tự sửa — để CSS `nth-child` / JS `cells[n]` / `tbody tr` thứ i của trang cũ đúng ô, đúng dòng. Hình ô / chân bảng vẫn theo catalog |
| `<sd-button type="primary\|secondary\|…">` (type lạ) | `type="light"` | Kit cũ vẽ type lạ như light; thư viện không vẽ nút |
| `div.alert.alert-X` dựng bằng JS | giữ — lớp `.alert` nay vẽ y hình `sd-inform` | Trang mới viết `<sd-inform>` |
| Nội dung `<pre>` / `<code>` / `sd-mini-editor` / `sd-editor` / `sd-code-editor` / `sd-document-builder` / `[contenteditable]` | không đụng | Chữ / mã mẫu giữ nguyên văn |
| Tên cũ của kit: `sd-inform type=` · `dismissible` · `cta` · sự kiện `sd-inform-dismiss` · `sd-section collapsable` · `sd-button type="text"` · `slot="header-right\|left\|footer"` | `color` (+ `hideIcon` nếu kiểu cũ không icon) · `closable` · `actionLabel` · `sd-closed` · `collapsible` · `type="link"` · `sdHeaderRight` / `sdHeaderLeft` / `sdFooter` (+ lớp căn phải) | Hình không đổi |

**JS cũ vẫn chạy** — `core/js/legacy-shim.js` (chỉ trang đã nâng nạp) nối:
`onchange` / `addEventListener('change')` của sd-select / sd-date… · `el.disabled = …` / `el.focus()` trên sd-* · mở / đóng
modal, drawer bằng `style.display` / `classList.add('open'|'show'|'active')` / `hidden` · lớp `active` của toggle · onclick của nút
tab · `<select>` dựng bằng JS. `this.value`, `this.checked`, `event.target.value`, `oninput`, `onkeyup` chạy thẳng (component có
ô nhập thật bên trong). `onfocus` / `onblur` được đổi thành `onfocusin` / `onfocusout` (sự kiện focus không nổi lên host).

## 3. Phần báo `!` — đổi tay thế nào

| Dòng `!` | Làm gì |
|---|---|
| ô chọn / ô nhập — JS dùng `.innerHTML`, `.select()`, `.files`… | Viết lại đoạn JS theo API component: `el.value`, `el.setAttribute('items', JSON.stringify([...]))`, sự kiện `sd-change` (`e.detail.value`) |
| bảng `<table>` dựng bằng JS / JS đọc ghi bảng / dòng có onclick / rowspan | `<sd-table columns='[…]'>` + `el.setAttribute('data', JSON.stringify(rows))` (thuộc tính `data` được theo dõi — gán lại là vẽ lại); hành động dòng → `commands` / cột `type: menu` (sự kiện `sd-table-command` / `sd-table-menu-click`) — xem `design-system/components/sd-data.md` |
| modal / drawer dựng bằng JS | `<sd-modal>` / `<sd-side-drawer>` đặt sẵn trong HTML, JS gọi `el.open()` / `el.close()`, nghe `sd-closed` |
| nút là WIDGET riêng của trang | Thực chất là nút bấm thường → `<sd-button>`; là hàng cây / thẻ chọn / ô thả tệp (Rule 0b nhóm B) → giữ, nhưng nút BÊN TRONG widget phải là sd-button |
| thanh tab chưa đổi được | `<sd-tab-group><sd-tab label="…">nội dung</sd-tab>…</sd-tab-group>`; bỏ JS bật / tắt tab cũ, nghe `sd-tab-change` (`e.detail.index`) nếu cần |
| phân trang tự dựng | Bỏ; `<sd-table paginated pageSize="20">` |
| toast | `SdNotifyService` (xem `design-system/components/sd-overlay.md`) |
| mã riêng của trang dùng DOM bên trong component cũ (`.sd-dropdown-item`, `input.sd-input`, `.sd-form-field`, `.c-checkbox-input`, `th.c-has-filter`, `.c-paginator-center`) — công cụ không báo được | Viết lại theo API: `sd-select multiple` (thay bộ chọn nhiều tự dựng), `el.value` / sự kiện `sd-change`, lọc + phân trang có sẵn của `sd-table` |
| menu thả xuống | Cột command / menu của sd-table; catalog 19.0.10 không có menu của nút |
| avatar / chấm trạng thái / khối trống | `<sd-avatar name src>` · `<sd-badge color icon title>` theo STATUS_MAP · ảnh trống của kit (Rule 12) |
| thanh bước | `<sd-stepper>` |
| `<input type="file">` | `<sd-upload-file>` |
| `sd-badge type="tag"`, sd-button-item, sd-scorecard, thuộc tính đã gỡ… | Theo gợi ý ngay trên dòng `!` |

## 4. Chuyển sang Angular

Thuộc tính `data-legacy-*` (`-change`, `-modal`, `-onclose`, `-toggle`, `-title`, `-onselect`, `-panel`, `-ctl`, `-upgrade`, `-minw`, `-dom`) và
`data-legacy-reset` chỉ là móc cho legacy-shim / legacy-reset của prototype — **bỏ hết** khi dịch. `<select data-legacy-upgrade>` →
`<sd-select [items]="…" [(model)]="…">`. Mở / đóng modal → `SdModal` theo `html-to-angular.md`.
