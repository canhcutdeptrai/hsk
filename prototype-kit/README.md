# OMEU Prototype Kit `v2.11.0`

> Toolkit giúp AI (Claude) generate HTML prototype tuân thủ OMEU Design System —
> không cần build tool, không cần code, không cần local server.

---

## Toolkit này là gì?

OMEU Prototype Kit là một bộ công cụ thiết kế sẵn để AI có thể tạo ra các trang
prototype HTML chất lượng cao, đúng chuẩn OMEU Design System, chỉ từ mô tả bằng
ngôn ngữ thông thường (Prompt, BRD, PRD,...)

Bộ kit gồm 3 phần chính:

- **design-system** — CSS framework, sd-\* Web Components, component patterns, và
  tài liệu hướng dẫn mà AI đọc để generate đúng
- **prototypes** — thư mục chứa các trang HTML do AI tạo ra
- **ai-instructions** — hướng dẫn nội bộ mà AI đọc khi thực thi (người dùng không cần mở)

Hai đối tượng sử dụng toolkit, với vai trò khác nhau:

| Người dùng | Làm gì                             | Thư mục          |
| ---------- | ---------------------------------- | ---------------- |
| **BA**     | Tạo prototype từ mô tả / PRD       | `prototypes/`    |
| **PD**     | Xây dựng và cập nhật Design System | `design-system/` |

---

## BREAD — Khung phân loại trang

Toolkit dùng framework **BREAD** thay cho CRUD truyền thống để phân loại trang
trong back-office. Mỗi chữ cái tương ứng một loại trang:

| Chữ cái | Loại trang | Tương đương CRUD | Mô tả                            |
| ------- | ---------- | ---------------- | -------------------------------- |
| **B**   | Browse     | (Không có)       | Danh sách, tìm kiếm, lọc dữ liệu |
| **R**   | Read       | Read             | Xem chi tiết một bản ghi         |
| **E**   | Edit       | Update           | Chỉnh sửa bản ghi hiện có        |
| **A**   | Add        | Create           | Tạo mới bản ghi                  |
| **D**   | Delete     | Delete           | Xóa bản ghi                      |

Khi mô tả module, dùng 5 chữ cái BREAD để nói nhanh cần những trang nào. Chữ cái
nào không cần thì thay bằng dấu `_`:

- **BREAD** — đầy đủ 5 trang
- **BREA_** — 4 trang, không có Delete (phổ biến nhất)
- **B_EAD** — không có trang Read (xem chi tiết)
- **B___D** — chỉ có Browse, Delete

---

## Dành cho BA

### Bắt đầu như thế nào

Mở Claude, chọn thư mục `Prototype-Kit` làm workspace, rồi mô tả trang cần tạo
bằng ngôn ngữ thông thường. Claude sẽ đọc hướng dẫn nội bộ và generate file HTML
trực tiếp vào thư mục `prototypes/`.

Mở file HTML bằng bất kỳ trình duyệt nào — không cần cài thêm gì.

### Xem prototype

Mở file HTML trong `prototypes/` trực tiếp bằng trình duyệt. Sidebar và
navigation hoạt động đầy đủ — không cần server.

### Làm việc với AI như thế nào

**Bắt đầu bằng prompt mô tả đầy đủ yêu cầu.** AI sẽ generate toàn bộ các trang
trong một lần. Không cần hỏi từng bước — càng nhiều thông tin, prototype càng
sát nghiệp vụ.

Để AI generate đúng, một prompt tốt cần đủ các thông tin sau — mục có dấu `*`
là bắt buộc, còn lại nên có:

| # | Thông tin              | Ghi chú                                              |
| - | ---------------------- | ---------------------------------------------------- |
| 1 | **Module & trang** `*` | Tên module + ký hiệu BREAD (VD: BREA\_)              |
| 2 | **Mô tả tính năng** `*`| 2–3 câu nói rõ mục đích và đối tượng sử dụng        |
| 3 | **User stories** `*`   | Dạng "Là [vai trò], tôi muốn... để..."              |
| 4 | **Acceptance criteria**`*` | Điều kiện cụ thể để prototype được coi là đúng  |
| 5 | **Data dictionary** `*`| Bảng field: tên, kiểu, bắt buộc, có ở form/bảng/filter không |
| 6 | **Status & workflow**  | Các trạng thái + luồng chuyển đổi + màu badge        |
| 7 | **Role & permission**  | Ai được làm gì                                       |
| 8 | **Business rules**     | Rule conditional: hiện/ẩn/validate theo điều kiện    |
| 9 | **Definition of Done** | Checklist để AI biết khi nào prototype là "đủ"       |

**Sau khi prototype được tạo**, bạn có thể yêu cầu chỉnh sửa từng phần:

- _"Thêm cột Thương hiệu vào bảng danh sách"_
- _"Trang tạo mới cần thêm section upload ảnh"_
- _"Đổi badge 'Nháp' sang màu xám"_

**Khi muốn gửi prototype cho Designer hoặc Dev**, nói:
`"export prototype module [tên]"` — AI sẽ đóng gói thành 1 file HTML duy nhất,
mở offline được, không cần bất kỳ file nào kèm theo.

---

### Ví dụ prompt mẫu — Module 4 trang BREA

```
Module: Quản lý Đề xuất Mua hàng
Trang: BREA_ (Danh sách · Tạo mới · Chỉnh sửa · Xem chi tiết)

---

MÔ TẢ TÍNH NĂNG
Nhân viên tạo đề xuất mua hàng nội bộ và gửi cấp trên phê duyệt.
Mỗi đề xuất chứa danh sách mặt hàng; tổng giá trị xác định luồng duyệt.

USER STORIES
- Là nhân viên, tôi muốn tạo đề xuất mua hàng để gửi cấp trên phê duyệt.
- Là quản lý, tôi muốn xem và phê duyệt/từ chối đề xuất để kiểm soát chi phí.

ACCEPTANCE CRITERIA
- Nhân viên chỉ thấy đề xuất của mình; quản lý thấy tất cả trong phòng ban.
- Đề xuất chỉ chỉnh sửa được khi status = Nháp hoặc Cần bổ sung.
- Nút "Gửi duyệt" chỉ active khi đủ field bắt buộc và có ít nhất 1 mặt hàng.

STATUS & WORKFLOW
Nháp → Chờ duyệt → Đã duyệt
                  → Từ chối (kèm lý do bắt buộc)
                  → Cần bổ sung → Chờ duyệt (vòng lại)

Badge: Nháp=xám · Chờ duyệt=xanh · Đã duyệt=xanh lá · Từ chối=đỏ · Cần bổ sung=cam

ROLE & PERMISSION
| Hành động            | Nhân viên               | Quản lý |
|----------------------|-------------------------|---------|
| Tạo mới              | ✓                       | ✓       |
| Sửa / Xóa           | Chỉ của mình, khi Nháp  | ✗       |
| Gửi duyệt            | ✓                       | ✗       |
| Phê duyệt / Từ chối  | ✗                       | ✓       |
| Yêu cầu bổ sung      | ✗                       | ✓       |

DATA DICTIONARY
| Tên hiển thị  | Field        | Type     | Bắt buộc | Ở form    | Ở bảng | Filter |
|---------------|--------------|----------|----------|-----------|--------|--------|
| Mã đề xuất    | code         | VARCHAR  | Auto     | Read-only | ✓      | ✓      |
| Tiêu đề       | title        | VARCHAR  | ✓        | ✓         | ✓      | ✓      |
| Phòng ban     | department   | ENUM     | ✓        | ✓         | ✓      | ✓      |
| Mục đích      | purpose      | TEXTAREA | ✓        | ✓         | ✗      | ✗      |
| Ngày cần      | need_by_date | DATE     | ✓        | ✓         | ✓      | ✗      |
| Tổng giá trị  | total_amount | NUMBER   | Auto     | Read-only | ✓      | ✗      |
| Trạng thái    | status       | ENUM     | Auto     | ✗         | ✓      | ✓      |
| Người tạo     | created_by   | VARCHAR  | Auto     | ✗         | ✓      | ✗      |
| Ngày tạo      | created_at   | DATETIME | Auto     | ✗         | ✓      | ✗      |

ENUM: department = Kỹ thuật / Marketing / Vận hành / Tài chính / Nhân sự

BẢNG MẶT HÀNG (inline trong form Tạo mới & Chỉnh sửa, read-only trong Xem chi tiết)
| Cột          | Type    | Bắt buộc | Ghi chú                         |
|--------------|---------|----------|---------------------------------|
| Tên mặt hàng | VARCHAR | ✓        |                                 |
| Số lượng     | NUMBER  | ✓        | Nguyên dương                    |
| Đơn vị       | ENUM    | ✓        | Cái / Hộp / Kg / Lít / Bộ      |
| Đơn giá      | NUMBER  | ✓        | VND, min = 0                    |
| Thành tiền   | NUMBER  | Auto     | = Số lượng × Đơn giá, read-only |
| Ghi chú      | VARCHAR | ✗        |                                 |

BUSINESS RULES
- Tổng giá trị > 50.000.000 VND → hiện warning banner "Cần phê duyệt Giám đốc".
- Xóa chỉ được khi status = Nháp.
- Từ chối và Yêu cầu bổ sung → modal confirm, bắt buộc nhập lý do.

DEFINITION OF DONE
- 4 trang prototype, navigation liên kết đầy đủ.
- Badge và action button đúng theo status và role.
- Trang Xem chi tiết có section lịch sử phê duyệt (timeline hoặc bảng).
- 12 dòng mock data, mix đủ 5 status, ít nhất 2 phòng ban, giá trị số thực tế.
```

---

## Dành cho PD

### Quy trình làm việc

**Component của kit theo đúng Core UI Catalog về API và hành vi** (`@sd-angular/core` 19.0.10 — bản lưu trong
`reference/core-ui-catalog/`), không đối chiếu Figma. **Giao diện (màu, font, bo góc, bóng) theo theme
[components.build](https://github.com/vercel/components.build)** từ 2026-11-18: font Geist, màu chính xanh `#006bff`,
nền trung tính kiểu shadcn/ui. Muốn đổi giao diện cả kit thì chỉ sửa một file:
`design-system/core/styles/theme.css`. Khi cần thêm / sửa component, style hay pattern,
PD mở Claude trên dự án này và mô tả thay đổi: component thì nêu tên mục trong catalog, pattern / bố cục
trang thì kèm ảnh chụp hoặc mô tả. AI sẽ implement thay đổi vào đúng file trong `design-system/`.

### Thêm hoặc sửa component/pattern

Ví dụ các yêu cầu PD có thể đưa cho AI:

- _"Đồng bộ `sd-chip` theo mục Chip của catalog — đủ các biến thể catalog có"_
- _"Nút trong hộp thoại đang lệch catalog `#c-button`, sửa cho giống"_
- _"Tạo pattern mới: detail-section, dùng cho trang Read. Đây là screenshot
  layout"_

PD làm việc với AI qua 3 phase bắt buộc:

**Phase 1 — Build:** Nêu mục catalog (component) hoặc ảnh / mô tả (pattern) → AI implement vào CSS/JS → AI
tạo preview page → PD xem và feedback → lặp cho đến khi đúng.

**Phase 2 — Docs:** Sau khi PD xác nhận preview OK → AI copy HTML từ preview vào
docs markdown. Không bao giờ viết docs trước khi preview ổn định.

**Phase 3 — Close:** Tick roadmap, cập nhật changelog, báo cáo kết quả.

AI sẽ theo thứ tự từng item trong `ROADMAP.md` — chỉ làm 1 item tại 1 thời điểm,
không nhảy milestone.

### Quy tắc khi build

- Mọi màu, spacing, border-radius đều lấy từ CSS variables (`theme.css` → `tokens.css` / `sd-tokens.css`) —
  không hardcode; giá trị màu mới chỉ thêm vào `theme.css`
- Không xóa class hiện có — chỉ thêm, không break backward compatibility với các
  trang đã generate
- Preview là nguồn sự thật duy nhất (SSOT) — khi có conflict giữa preview, docs,
  CSS thì preview thắng

### Release toolkit cho BA

Khi có version mới, PD gửi toàn bộ thư mục `Prototype-Kit` cho BA. BA chỉ cần
giữ lại thư mục `prototypes/` của mình, còn lại thay hết bằng bản PD gửi (xem
phần "Cập nhật toolkit" bên dưới).

---

## Cài đặt & cấu hình

### Yêu cầu

- [Claude](https://claude.ai/download) — Claude Desktop (Cowork mode), Claude
  Code CLI, hoặc IDE extension (VS Code, JetBrains)
- Trình duyệt web (Chrome, Firefox, Edge — không cần kết nối internet để xem
  prototype)
- **Node.js** — cần khi export (đóng gói prototype thành 1 file HTML) và khi nâng
  prototype dựng bằng kit cũ (`ai-instructions/tools/migrate-prototype.mjs`)

### Thiết lập

1. Nhận thư mục `Prototype-Kit` từ PD
   - **PD / người sửa kit:** kit có sẵn `reference/core-ui-catalog/` (Core UI Catalog — mốc chuẩn để AI đối chiếu
     component). Nếu thiếu (người gửi đã bỏ cho nhẹ): lấy `core-ui-catalog-19.0.10.zip`, giải nén (nhấp đúp file zip) → được thư mục `core-ui-catalog` → kéo cả thư mục đó vào thư mục
     `reference` có sẵn trong kit. Đúng chỗ khi có file `Prototype-Kit/reference/core-ui-catalog/index.html`
     (không lồng thêm cấp, vd `reference/core-ui-catalog/core-ui-catalog/` là sai). AI đọc catalog từ đây, không dùng
     link nên không lo hết hạn. BA chỉ tạo prototype thì không cần.
2. Mở Claude (Desktop, CLI, hoặc IDE extension)
3. Chọn thư mục `Prototype-Kit` làm workspace
4. Bắt đầu chat và mô tả yêu cầu

---

## Cập nhật toolkit — và áp kit vào prototype có sẵn

Dùng khi nhận version mới của kit, hoặc khi đưa kit này cho người khác áp vào prototype họ đã dựng bằng kit cũ.
Kit từ 2026-10-13 đổi nền theo **Core UI catalog** (`@sd-angular/core` 19.0.10): thang khoảng cách, reset, DOM bên trong
component. Trang dựng bằng kit cũ **phải chạy công cụ nâng** — mở thẳng bằng kit mới sẽ lệch khoảng cách, mất cột bảng, lệch
dòng, hộp thông báo lệch Core.

**Bước 1 — thay file kit, giữ prototype.** Sao lưu cả thư mục trước.

```
Giữ lại:    prototypes/                  ← prototype của bạn
            _memory/session-handoff.md   ← (nếu có)

Thay hết:   design-system/   ai-instructions/   .claude/skills/
            AGENTS.md   CLAUDE.md   CHANGELOG.md   README.md
            _memory/lessons.md   _memory/known-gaps.md
```

**Bước 2 — chạy công cụ nâng một lần cho cả thư mục.** Cách dễ nhất: mở thư mục kit bằng AI (Claude, Codex…) và dán:

> Nâng cấp toàn bộ prototype theo kit mới

AI sẽ chạy công cụ cho **mọi feature** trong `prototypes/` rồi tóm tắt báo cáo (hộp vàng ở góc phải dưới trang chưa nâng cấp cũng
gợi ý câu này). Chỉ muốn một feature: nhờ AI chạy cho `prototypes/<vai>/<feature>/`. Tự chạy trong terminal (cần Node.js, không cần cài thêm gì):

```
node ai-instructions/tools/migrate-prototype.mjs prototypes/ --dry    # xem trước, chưa ghi
node ai-instructions/tools/migrate-prototype.mjs prototypes/          # nâng — quét MỌI thư mục con
```

- Bản gốc từng trang được chép vào `_pre-migrate/` cạnh trang. Chạy lại không sao — trang đã nâng không bị đổi lần hai.
- Prototype **đã nâng bằng bản công cụ cũ** (trước 2026-10-15) và **chưa sửa tay** sau đó → chạy thêm `--redo` để nâng lại từ bản gốc
  bằng công cụ mới: `node ai-instructions/tools/migrate-prototype.mjs prototypes/ --redo`.
- Trang **xuất ra 1 file** (export) không phụ thuộc kit — công cụ tự bỏ qua.

**Bước 3 — đọc `prototypes/_migrate-report.md`.** Mỗi dòng là chỗ công cụ không tự sửa vì không chắc, kèm cách sửa:

- *Từng trang*: markup tự dựng chưa đổi được (bảng JS đổ dòng, modal dựng bằng JS…).
- *Mã dùng chung bám vào DOM bên trong component kit cũ*: file `.js` / `.css` của prototype querySelector / CSS vào phần BÊN TRONG
  `sd-*` cũ (`.sd-dropdown-item`, `input.sd-input`, `.sd-form-field`, ô lọc / chân bảng cũ…). Giao diện không vỡ, nhưng bộ lọc / phân
  trang / chọn nhiều tự viết đó thôi chạy — viết lại theo API công khai của component. Có thể nhờ AI: *"sửa các mục trong
  prototypes/_migrate-report.md"*.

**Bước 4 — mở trang kiểm tra.** Trang nào công cụ còn phải đổi (dựng bằng kit cũ chưa nâng, hoặc nâng bằng bản công cụ cũ) sẽ hiện
**hộp vàng ở góc phải dưới** nhắc chạy công cụ — với mọi prototype đặt vào kit, kể cả trang chỉ nạp CSS. Hết hộp vàng = đã nâng hết.

Để lần cập nhật sau không phải sửa lại: **JS / CSS của prototype chỉ dùng thuộc tính, sự kiện, method công khai của `sd-*`**
(AGENTS Rule 21) — không bám vào DOM bên trong component, không đếm ô bảng theo vị trí.

---

## Cấu trúc thư mục

```
Prototype-Kit/
├── README.md                    ← File này
├── CLAUDE.md                    ← Hướng dẫn nội bộ cho AI (routing + rules)
├── CHANGELOG.md                 ← Lịch sử cập nhật từng version
├── ROADMAP.md                   ← Kế hoạch phát triển Design System
├── EXAMPLE.md                   ← Ví dụ prompt mẫu đầy đủ
├── server.js                    ← Local server (chạy bằng npm start)
├── package.json
│
├── ai-instructions/             ← Hướng dẫn nội bộ cho AI (không cần đọc)
│   ├── generate.md              ← AI đọc khi tạo prototype
│   ├── build.md                 ← AI đọc khi thêm/sửa component & pattern
│   └── export.md                ← AI đọc khi đóng gói prototype
│
├── design-system/               ← PD domain — không sửa trực tiếp
│   ├── core/                    ← CSS framework + JS runtime + assets
│   ├── sd-components/           ← sd-* Web Components bridge (sd-components.js)
│   ├── patterns/                ← Pattern definitions (page-header, filter-bar, sidebar; data-table đã ngừng dùng)
│   ├── components/              ← Component docs mà AI đọc khi generate
│   ├── preview/                 ← 23 preview pages (17 components + 6 patterns), mỗi trang có
│   │                              Usage Guide cho BA/PO (DO/DON'T) và Dev (code + attributes)
│   └── shell/                   ← template.html — base cho mọi trang
│
└── prototypes/                  ← BA output — AI generate vào đây
    ├── index.html               ← Trang chủ, liệt kê tất cả features
    ├── shared-nav.js            ← Navigation chung cho tất cả trang
    └── {feature-slug}/          ← Mỗi module/feature là 1 folder
        ├── memory.md            ← AI tự tạo: state + spec + history của feature
        ├── danh-sach.html
        ├── tao-moi.html
        ├── chinh-sua.html
        └── xem-chi-tiet.html
```

> **Về `memory.md`:** file này do AI tự tạo và cập nhật để nhớ context của feature
> (mục tiêu, data model, BREAD matrix, assumption, lịch sử yêu cầu). BA không cần
> viết tay — chỉ gõ **"tiếp tục"** để AI đọc và tóm tắt khi muốn làm tiếp,
> hoặc **"kết thúc phiên"** để AI update file trước khi đóng phiên.
