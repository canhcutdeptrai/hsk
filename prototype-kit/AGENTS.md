# Prototype Kit (dự án Học HSK) — Hướng dẫn cho AI

File này là **nguồn quy ước duy nhất** của dự án, dành cho bất kỳ AI agent nào làm việc trực tiếp với Builder trong repo này — Claude Code, Codex, hay agent khác. `CLAUDE.md` chỉ trỏ về đây, không chứa nội dung riêng.

## Về dự án

> **Builder 2026-11-18:** kit này (framework Prototype Kit, gốc là kit back-office OMEU) nay dùng để dựng **sản phẩm học tiếng Trung
> HSK** cho người Việt tự học — feature đầu tiên `prototypes/hsk1/` (15 bài giáo trình New HSK 1, lộ trình 6 tuần). Nghiệp vụ cũ
> (prototype tín dụng / danh mục, rà soát CNPQ, logo OMEU, tên "AAM Portal", avatar người dùng mẫu, nhãn build) **đã gỡ** — đừng dựng
> lại, đừng lấy ví dụ nghiệp vụ ngân hàng làm mặc định. Framework giữ nguyên: component `sd-*`, pattern, rule bên dưới và `rule-chung.md`
> vẫn áp dụng; chỗ nào rule viết cho màn back-office (BREAD, "OMEU không dùng…") thì đọc là quy ước của kit. Người dùng là **người học**,
> không phải operator: ưu tiên dễ đọc chữ Hán / phiên âm, nhịp học rõ ràng, phản hồi tức thì.

**Design Principles:** Learner First · Rõ ràng, dễ đọc · Consistency · Task-Oriented

> ## ⚠️ QUYẾT ĐỊNH CỦA BUILDER — 2026-11-18: HÌNH ẢNH THEO components.build
>
> **Lớp hình ảnh của kit (màu, font, bo góc, bóng, vòng focus) từ nay theo design system của
> [vercel/components.build](https://github.com/vercel/components.build)** — token kiểu shadcn/ui (`new-york`, nền neutral),
> màu chính xanh `oklch(57.61% 0.2508 258.23)` ≈ `#006bff`, font **Geist / Geist Mono**, `--radius` 10px. Chỉ chế độ sáng.
>
> - **Nguồn giá trị duy nhất:** [`design-system/core/styles/theme.css`](design-system/core/styles/theme.css) — khối 1 chép nguyên
>   văn `:root` của components.build, khối 2 là màu trạng thái mở rộng (success / warning / info, Tailwind v4). `tokens.css`
>   (`--color-*`, `--surface-*`, `--text-*`…) và `sd-tokens.css` (`--sd-*`) chỉ **trỏ về** theme.css. Đổi giao diện = sửa theme.css.
> - **Catalog `@sd-angular/core` 19.0.10 vẫn là mốc cho API + hành vi + DOM + số đo kích thước** của component (`sd-*` giữ nguyên
>   tên thẻ, attribute, sự kiện, chiều cao, khoảng cách — Rule 0 / 0b / 18 / 21 không đổi). Chỉ **màu, font, bo góc, bóng, focus**
>   không còn so với catalog. Gặp ghi chú cũ kiểu "catalog là #AE7129 / Roboto / 4px" thì đó là lịch sử — **đừng sửa ngược**.
> - Phần hình mà token không với tới (card rounded-xl + viền, focus ring 3px, badge rounded-md, sidebar / header viền mảnh…)
>   nằm ở khối **"THEME components.build — LỚP HÌNH KHỐI"** cuối `sd-tokens.css`.
> - Dựng component nhóm B (Rule 0b) thì theo nguyên tắc của components.build — skill
>   [`building-components`](.claude/skills/building-components/SKILL.md) (composition, `data-slot` / `data-state`, a11y, token).

**Nguồn chuẩn để đối chiếu component (API / hành vi):** **Core UI Catalog** (`@sd-angular/core` 19.0.10) — xem khung quyết định ngay bên dưới; **hình ảnh** theo khung 2026-11-18 ở trên. Portal Template (`@sdcorejs/angular`) chỉ còn dùng để tra danh sách input/output khi catalog không ghi rõ. **Không đối chiếu component với Figma** (Builder 2026-10-30: *„giờ chỉ đối chiếu component đến Core UI Catalog Angular“*) — các ghi chú "theo Figma" còn trong tài liệu cũ chỉ là nguồn gốc lịch sử của một quy tắc bố cục, không phải chỗ để tra số đo / kiểu component.

> **Catalog đọc ở đâu — bản lưu trong kit, không dùng link** (Builder 2026-10-30: *„Link artifact UI catalog cũ đang bị expired… để bộ catalog này ra một nơi riêng rồi trong Kit thì file AGENTS và tài liệu trỏ vào bản này dưới dạng link“*):
> [`reference/core-ui-catalog/index.html`](reference/core-ui-catalog/index.html) — HTML/CSS/JS tĩnh, chạy offline. **Có sẵn trong bộ kit** (từ 2026-10-30); khi
> gửi kit cho người chỉ tạo prototype có thể bỏ thư mục này, cần lại thì gửi `core-ui-catalog-19.0.10.zip` — giải nén ra thư mục
> `core-ui-catalog`, kéo vào `reference/`. Tra một component: mục `#c-<id>` trong
> `index.html` (markup + biến thể), CSS ở `reference/core-ui-catalog/css/components/<id>.css`, tương tác ở `js/components/<id>.js`;
> bảng API đã tách sẵn: `reviews/ds-mirror/catalog-api-19.0.10.json`.
> **Không thấy thư mục đó → dừng và hỏi Builder** catalog đang đặt ở đâu (hoặc xin file zip); không đoán số đo, không mở lại link
> artifact cũ (đã hết hạn — link có khoá chia sẻ `?sk=` không bền, và agent khác hãng không đọc được claude.ai). Hành vi (focus, nhãn
> nổi, menu…) không có trong ảnh tĩnh của catalog thì tra mã nguồn gói `@sd-angular/core` 19.0.10 (`_memory/lessons.md`, 2026-10-23).

> ## ⚠️ QUYẾT ĐỊNH CỦA BUILDER — 2026-10-10: ĐỔI NGUỒN CHUẨN
>
> **Mốc chuẩn của kit từ nay là `@sd-angular/core` 19.0.10, đúng như Core UI Catalog**
> Builder gửi qua artifact (link đã HẾT HẠN 2026-10-30 — bản lưu nay ở [`reference/core-ui-catalog/`](reference/core-ui-catalog/index.html), xem ô ngay trên)
>
> Điều này **đảo ngược** cảnh báo bên dưới (viết ngày 2026-09-19) và đảo ngược mọi
> ghi chú trong CHANGELOG/known-gaps trước ngày 2026-10-10 vốn lấy
> `@sdcorejs/angular` 22.2.12 làm mốc. Builder đã xem ảnh đối chiếu ba cột
> (`reviews/ds-mirror/inform-catalog-vs-npm-vs-kit.png`) và chốt: **"Tôi cần mọi thứ
> phải dùng giống catalog @sd-angular/core 19.0.10"**, phạm vi **cả bộ, một lượt**.
>
> **Đừng tự ý sửa ngược về gói npm.** Nếu thấy kit khác gói `@sdcorejs/angular`,
> đó là CÓ CHỦ Ý. Gói npm vẫn dùng được cho một việc duy nhất: tra **danh sách
> input/output** khi catalog không ghi rõ — nhưng **số đo, màu, markup thì theo
> catalog**. Chỗ nào hai nguồn mâu thuẫn mà không quyết được thì hỏi Builder, đừng
> đoán.
>
> Lịch sử của việc đổi nguồn này: `reviews/ds-mirror/DOI-NGUON-CATALOG-2026-10-10.md`.

> **Cảnh báo CŨ, nay ĐÃ BỊ THAY THẾ bởi quyết định ở trên — giữ lại để hiểu vì sao
> các ghi chú trước 2026-10-10 lại viết ngược:** trên npm còn một package tên **`@sd-angular/core`** trông rất giống nhưng **API khác** - README của nó liệt kê `SdButton` có `tooltip` và `width`, mặc định `light`/`secondary`/`sm`, trong khi portal chuẩn thì `SdButton` chỉ có 8 thuộc tính, **không có** `tooltip`/`width`, mặc định `fill`/`primary`/`md`. Lấy nhầm nguồn dẫn tới hai hậu quả đã xảy ra: báo động nhầm là mirror "lệch mặc định", và thêm vào mirror một input mà thư viện thật không có. **Không dùng npm làm căn cứ.** Và nhớ tra cả nhóm **Utility** của portal chứ không chỉ nhóm Component - tooltip nằm ở `Utility`, suýt bị kết luận nhầm là portal không có tooltip.


---

## BREAD — Page Type Framework

| Type | Khi Builder nói... | Page Header | Content chính |
|------|---------------|-------------|---------------|
| **Browse** | "danh sách", "quản lý X" | Title + CTA "Thêm mới" / "Tạo mới" | (Scorecard) → External filter → Table (pagination + Tải lại / Export / Thiết lập) — `LIST-BODY` |
| **Read** | "chi tiết", "xem thông tin" | Title + Record ID + Badge · Thoát → Lịch sử → Chỉnh sửa (`HDR-READ`) | Section field view (`sd-view` / `viewed`); Lịch sử ở drawer (`HISTORY-CORE`) |
| **Edit** | "chỉnh sửa", "cập nhật" | Title + Record ID + Badge · Thoát → (Lịch sử) → Lưu (`HDR-EDIT`) | Form cards (pre-filled) — giống Add |
| **Add** | "tạo mới", "thêm" | "Thêm mới …" / "Tạo mới …" · Thoát → Lưu / Tiếp tục / Trình duyệt (`HDR-ADD`) | Form cards (empty) |
| **Add (Side Drawer)** | "tạo mới" với form ≤ 5 sections đơn giản | Drawer title + footer buttons | sd-side-drawer — dùng khi form đủ gọn cho drawer (không cần trang riêng) |

> **Page Header theo Core (Builder 2026-10-14):** khung = header của `sd-page` (@sd-angular/core 19.0.10), nội dung =
> pattern Page Header của **portal-template** (bản mã nguồn Builder gửi, `@sdcorejs/angular` 22.3.1). Đây là **ngoại lệ có
> chủ ý** với dòng "Portal Template chỉ còn dùng để tra input/output" ở trên — catalog không có trang `sd-page` / header.
> Các tác vụ kit giữ lại dù portal không có: "Lịch sử thay đổi", nút thoát, "Lưu nháp" (Builder: *„giữ tác vụ“*) — Rule 16 giữ nguyên.
> Từ 2026-11-02 bố cục / nhãn nút header theo `rule-chung.md` (`HDR-*`): không ← Quay lại mặc định, nút thoát mặc định "Thoát" — pattern đã sửa theo.
> Chi tiết: `ai-instructions/generate-components.md` mục page-header.

> **Ngoại lệ phiên bản — component theo gói `@sdcorejs/angular` thay vì catalog 19.0.10** (chỉ những component này, mỗi cái
> do Builder chốt riêng): `sd-stepper` → 22.3.1 (2026-10-14) · **`sd-table` → 22.2.14** (2026-10-30, Builder: *„Cập nhật các table
> trong Kit theo Core UI này“* — docs 22.2.14 `components/table/examples`; gồm tiêu đề sắp xếp, chân bảng, tìm nhanh
> `option.filter.quickSearch`, dòng tổng `column.aggregate`, nhóm dòng `option.group`, menu Export). **Trừ thanh chọn dòng**: giữ
> snackbar nổi giữa đáy màn hình kiểu catalog 19.0.10 (Builder 2026-10-30: *„hiện snackbar như cũ chứ không hiện dòng ở dưới table“*).
> Component khác (kể cả `sd-select` / `sd-button` nằm trong bảng) vẫn theo catalog 19.0.10. Chi tiết + chỗ lệch: `_memory/known-gaps.md` mục của từng component.

---

## Patterns vs Components

| Loại | Ví dụ | Cách dùng | Ai kiểm soát HTML |
|------|-------|-----------|-------------------|
| **Pattern** | page-header, filter-bar, data-table, sidebar | `data-pattern="..."` + attributes/slot | PD (`design-system/patterns/*.js`) |
| **SD-Component** | sd-button, sd-badge, sd-input, sd-select, sd-table | Dùng Web Component tag trực tiếp — xem `generate-components.md` | AI — **bắt buộc dùng sd-\* khi DS có sẵn** |
| **HTML thuần** | Layout div | Chỉ dùng khi DS **chưa có** sd-* component phù hợp | AI — ghi comment lý do |

---

## 3 Năng lực — Đọc guide tương ứng trước khi làm

| Người dùng yêu cầu gì | Năng lực | Đọc guide |
|------------------------|----------|-----------|
| Tạo trang mới từ mô tả / PRD | **Generate page** | `ai-instructions/generate.md` |
| Thêm component/pattern, cập nhật CSS | **Mở rộng boilerplate** | `ai-instructions/build.md` |
| "export", "xuất", "gửi prototype", "đóng gói" | **Export prototype** | `ai-instructions/export.md` |

**Bắt buộc đọc guide trước khi thực hiện** — guide chứa workflow chi tiết, code examples, và conventions.

---

## Rule UI dùng chung — `rule-chung.md` (BẮT BUỘC mỗi lần thiết kế)

[`rule-chung.md`](rule-chung.md) là bộ **rule UI dùng chung của mọi dự án dùng Prototype Kit / Core UI Kit** (Builder 2026-11-02:
*„đây là rule chung của cả prototype-kit mỗi khi thiết kế“*, muốn *„qua các repo mới khi thiết kế cũng cần tuân thủ rule chung“*).
Mỗi rule có Rule ID ổn định (`HDR-READ`, `LIST-BODY`, `TABLE-FOOTER`…). File đi cùng kit — copy kit sang repo khác thì copy cả file này.

**Quy trình — áp dụng cho MỌI việc tạo / sửa / rà soát UI, kể cả feedback nhỏ, kể cả trong cùng phiên:**

1. **Trước khi sửa:** đọc lại `rule-chung.md` từ đĩa (không dựa vào lần đọc trước — file được bổ sung liên tục); xác định Rule ID
   và mode / role / trạng thái bị ảnh hưởng; đối chiếu mẫu `REF-*` (§2) đã có trong dự án.
2. **Khi sửa:** áp rule ở component / pattern / layout **dùng chung** khi lệch nằm ở đó (§1.4) — không vá riêng một trang.
   Thay đổi dùng chung ảnh hưởng nhiều prototype thì hỏi Builder trước.
3. **Trước khi báo xong:** kiểm **bản render** (ảnh chụp + số đo thật) theo checklist §10 cho các Rule ID liên quan; ghi Rule ID đã
   kiểm, kết quả và phần chưa kiểm vào `memory.md` của feature. Không suy từ mã.

**Thứ tự ưu tiên** (theo rule-chung §1.1): yêu cầu rõ ràng mới nhất của Builder → `rule-chung.md` → hướng dẫn / skeleton / mẫu
trong `ai-instructions/` và prototype cũ. Rule-chung **không** thay các Rule 0 / 0b / 18 / 21 ở dưới (component phải đúng catalog,
không bịa API, không bám DOM bên trong `sd-*`) — rule-chung nói *dùng gì, đặt ở đâu, hành vi ra sao*; Core / catalog nói *component
trông và chạy thế nào*. Hai nguồn mâu thuẫn mà chưa có chỉ đạo → nêu đúng điểm khác và hỏi Builder, không âm thầm chọn.

**Những chỗ hướng dẫn cũ của kit đã bị rule-chung thay** (đọc guide gặp các câu này thì theo cột phải):

| Hướng dẫn cũ | Theo rule-chung |
|---|---|
| Browse: "mặc định KHÔNG dùng filter-bar, dùng ô lọc trong bảng" (`generate-skeletons.md`, `generate-components.md`) | `LIST-BODY`: Danh sách = (Scorecard) → **External filter** → Table; `EF-*` cho bộ lọc (multi-select, ≤ 4 ô → lưới 4 cột) |
| Skeleton Browse `pageSize="20"` + `pageSizes` tự đặt; footer chỉ Tải lại / Export | `TABLE-PAGINATION`: mặc định 10 dòng, bộ số dòng của Core · `TABLE-FOOTER`: đủ Tải lại → Export → Thiết lập (`config-visible`) |
| Header có ← Quay lại; Chi tiết không có Thoát, Chỉnh sửa `fill`; nút thoát "Bỏ qua" | `HDR-BACK` / `HDR-READ` / `HDR-ADD` / `HDR-EDIT` — pattern `page-header` đã sửa 2026-11-02 |
| Skeleton Read: card `sd-section-item` + section "Lịch sử thay đổi" dạng bảng | `FIELD-MODE`: field view (`sd-view` / `viewed`) · `HISTORY-CORE`: Lịch sử ở `sd-side-drawer` 800px mở từ icon header |
| Add/Edit hiện thông tin chỉ đọc bằng `sd-section-item` | `FIELD-MODE`: field **disabled** có khung |
| `sd-section collapsible` cho mọi section | `SECTION-SINGLE`: trang chỉ một section → luôn mở, không collapsible |

**`_memory/lessons.md`** ghi những gì riêng của kit này: các bẫy đã dẫm phải (`sd-*` khoá kích thước bằng inline style, cache CSS che mất thay đổi, HTML dùng CRLF, số đo mâu thuẫn với ảnh chụp), và những ràng buộc phải thêm vào brief khi giao việc cho phiên khác. Đọc trước khi đo đạc bố cục, trước khi cố ghi đè style của một `sd-*` component, và trước khi viết brief — không thì sẽ mất vài vòng cho thứ đã có người trả giá rồi.

---

## Kiểm tra đầu phiên

**Việc đầu tiên của MỌI phiên mới, không cần Builder gõ lệnh:** chạy `grep -c "^## " _memory/session-handoff.md`.

- Ra `0` → không có bàn giao nào đang chờ. Bỏ qua, **không báo** là đã kiểm.
- Ra khác `0` → có bàn giao đang chờ. **Dùng skill `session-handoff`** và làm theo đó.

Mục này cố ý nằm ở đây chứ không nằm trong skill: skill chỉ nạp khi có trigger, mà việc kiểm đầu phiên diễn ra trước khi có trigger nào.

---

## Session Commands

Lệnh đặc biệt Builder có thể gõ trong phiên làm việc:

| Command | Ý nghĩa | Quy trình nằm ở |
|---------|---------|-----------------|
| **"điều phối"** | Nhận vai Orchestrator, Worker là phiên AI **cùng hãng** | Skill `orchestration` |
| **"điều phối chéo"** | Nhận vai Orchestrator, Worker là AI **khác hãng** (Codex...) | Skill `orchestration` |
| **"tách phiên"** | Phiên quá dài/tốn context, chuyển việc **chưa xong** sang phiên mới | Skill `session-handoff` |
| **"kết thúc phiên"** · **"xong phiên"** | Đóng phiên, việc **đã xong** — cập nhật `memory.md` của feature | `ai-instructions/generate.md` — mục Session Commands |
| **"nâng cấp toàn bộ prototype theo kit mới"** (câu hộp vàng trên trang chưa nâng cấp gợi ý; hoặc *"chạy lệnh node ai-instructions/tools/migrate-prototype.mjs …"*) | Nâng prototype dựng bằng kit cũ lên kit hiện tại. Toàn bộ: chạy `node ai-instructions/tools/migrate-prototype.mjs prototypes/` (quét mọi feature); một feature: `prototypes/<vai>/<feature>/`. Chạy `--dry` trước nếu Builder muốn xem trước. Trang đã nâng bằng công cụ trước 2026-10-15, chưa sửa tay → thêm `--redo`. Xong thì đọc `prototypes/_migrate-report.md`, tóm tắt cho Builder và hỏi có sửa các mục trong đó không | `ai-instructions/generate.md` Mode C bước 1b · `ai-instructions/migrate-components.md` |

**Đừng lẫn "tách phiên" với "kết thúc phiên":** tách phiên là việc *chưa* xong, ghi bàn giao vào `_memory/session-handoff.md` rồi phiên sau làm tiếp ngay. Kết thúc phiên là việc *đã* xong, đóng sổ vào tài liệu của feature.

Hai việc đó ghi vào hai chỗ khác nhau và **không chép qua lại**: tách phiên chỉ ghi file bàn giao, không đụng tài liệu feature. Ngược lại cũng vậy.

Builder muốn làm tiếp một feature cũ thì không cần lệnh riêng — nói tên feature là đủ, xem `ai-instructions/generate.md` Mode C.

Hai lệnh điều phối giữ vai tới hết phiên, không phải làm một lần rồi thôi.

Skill nằm ở `.claude/skills/<tên>/SKILL.md`. Claude Code tự nạp khi cần; agent khác mở thẳng file đó ra đọc.

---

## Rules — KHÔNG ĐƯỢC làm (áp dụng cho MỌI năng lực)

0. **Check DS trước khi viết bất kỳ HTML nào** — Trước khi render button, badge, input, dropdown, bảng, section... hãy tra bảng sd-* trong `generate-components.md`. Nếu DS có sẵn `sd-*` component → **bắt buộc dùng sd-***, không dùng raw HTML/CSS class. Chỉ viết HTML thuần khi DS chưa có (và ghi comment lý do).

   **0b. Component cơ bản KHÔNG BAO GIỜ được custom.** Chia ba nhóm để khỏi nhầm:

   | Nhóm | Được custom không | Gồm những gì |
   |---|---|---|
   | A. Component cơ bản DS đã có | **Không bao giờ** | button, input, select, checkbox, radio, badge, textarea, date, switch, chip |
   | B. Component phức tạp DS chưa đáp ứng | Được, nhưng phải dùng token DS | bộ dựng điều kiện, cây phân quyền, hàng lặp đính kèm |
   | C. Layout | Được, nhưng phải dùng token DS | lưới, khoảng cách, vùng chứa |

   Chỗ dễ hiểu sai nhất: **widget nhóm B được custom LAYOUT của nó, nhưng nút nằm bên trong vẫn phải là `sd-button`.** Không có chuyện "nút này nằm trong widget custom nên được custom theo". Tự dựng nút bằng HTML/CSS là **thiết kế sai**, không phải giải pháp tạm.

   Gặp trường hợp `sd-*` không diễn đạt nổi thì báo lại là **thiếu năng lực gì** để bổ sung vào DS, đừng lặng lẽ tự chế.
1. **Không viết CSS mới** — dùng class có sẵn trong DS
2. **Không dùng màu ngoài token** — mọi màu phải từ CSS variables. Giá trị màu chỉ được viết trong `theme.css`; chỗ khác dùng
   `var(--sd-*)` / `var(--color-*)` / token shadcn (`--primary`, `--muted-foreground`, `--border`…). Không viết hex mới vào CSS / HTML.
3. **Không dùng font ngoài** Geist + Geist Mono + Material Icons Outlined. (Geist / Geist Mono — font của components.build, biến thiên
   100–900, có tiếng Việt — tự host trong `design-system/vendor/geist-fonts/`, nạp qua `theme.css`; Material Icons/Symbols tự host
   trong `design-system/vendor/sd-fonts/`, nạp từ `tokens.css` — **không phụ thuộc Google Fonts**, trang không thêm `<link>` tới
   fonts.googleapis.com. Roboto / JetBrains Mono đã thôi dùng từ 2026-11-18.) **Mono font (`font-family-mono`) chỉ dùng cho dữ liệu dạng code** (JSON, API response, log...) — **không dùng cho** ID, mã, số tiền, datetime, hay bất kỳ business data nào. **Không hardcode `style="font-family:..."` trên element** — dùng CSS class
4. **Không dùng inline SVG cho icon** — luôn dùng `<span class="material-icons-outlined mi-{size}">name</span>` (KHÔNG dùng `material-icons` filled)
   - **Phạm vi:** Rule 4 áp cho icon AI tự viết trong HTML trang (prototype, pattern). **Icon bên trong component `sd-*` / `bpm-*` thì theo đúng catalog**: thẻ `<mat-icon>` với đủ lớp của catalog, đặc (`material-icons`) hay viền (`material-icons-outlined`) đúng như catalog vẽ — dựng qua `sdMatIconHtml()` / `sdMatIconEl()` trong `sd-components.js`. Builder chốt 2026-10-13: *"đổi một lượt cho cả kit → ok"* (trước đó từng chỗ: `bpm-kpi-card`, nút xoá chip, `sd-section`, `sd-tree`, `sd-stepper`). Đừng sửa ngược các icon đó về outlined. Icon của `sd-button` (khi không khai `fontSet`) còn đổi **theo vật chứa** như catalog — đặc trong `sd-table` / `sd-modal` / `sd-side-drawer` / `sd-quick-action` / `sd-form-render`, viền ở chỗ khác — do bộ quan sát `sdIconContextFix()` lo; Builder 2026-10-13: *"những phần icon theo Catalog luôn nhé"*. Vòng xoay `loading` bên trong `sd-*` cũng theo catalog: markup `mat-spinner` SVG nguyên văn (`SD_MAT_SPINNER`) — không phải icon nên không thuộc lệnh cấm SVG. Thứ tự lớp / thuộc tính của nút cũng theo mục chứa (`sdButtonDomFix()`, 2026-10-13) — đừng "dọn" cho thống nhất, xem `_memory/known-gaps.md` mục `sd-button — DOM theo mục catalog`.
5. **Không thêm breadcrumb / topbar** — OMEU không dùng
6. **Không dùng gradient, glassmorphism, decorative animations**
7. **Không skip shell** — mọi trang phải có sidebar + page-header
8. **Không viết lại shell từ đầu** — copy template, sửa nội dung
9. **Không quên `aria-label`** cho icon-only buttons
10. **Không tự viết HTML cho page-header, filter-bar** — luôn dùng `data-pattern`. Bộ lọc ngoài lọc thật bảng phía sau: mỗi ô khai `data-field` (= field cột / dữ liệu), không viết JS lọc (`generate-components.md` mục filter-bar). **Bảng luôn là `<sd-table>`** (phân trang, chọn dòng, chân bảng có sẵn) — pattern `data-table` đã ngừng dùng 2026-10-14
11. **Inline style chỉ cho**: avatar bg color, icon box bg, chart placeholder. **Không hardcode font-family, font-size, color, margin, padding** trên element — luôn dùng CSS class hoặc token
12. **Empty state** dùng SVG từ `design-system/core/assets/` — không dùng Material Icon
13. **Không dùng whitespace quá rộng** — layout phải dense và compact
14. **Tối đa 3 text buttons** trong Action Zone của Header — buttons thứ 4+ vào dropdown overflow
15. **Kiểm tra khoảng cách giữa các block** — mỗi khi thêm element vào page (alert, banner, section, table...), xem xét element trước/sau có bị dính không. Nếu có, thêm margin bằng utility class (`mb-16`, `mb-24`...). **Không để hai block chạm nhau thiếu khoảng cách.**
    - **Thang khoảng cách là PIXEL của sd-core** (từ 2026-10-13, `design-system/core/styles/utilities.css` biên dịch nguyên văn từ thư viện): `mb-12` = 12px, `gap-8` = 8px, `px-16` = 16px, `p-3` = **3px**. Dùng bội số của 4 (STYLE-GUIDE của thư viện). **KHÔNG còn thang Tailwind** — `mb-3` không phải 12px, `mb-4` không phải 16px. Tra nhanh: 4 · 8 · 12 · 16 · 24 · 32.
    - Mọi utility sd-core đều `!important` (trừ `T*`, `grid-cols-*`, `col-*`). Hệ quả: phần tử có `d-flex` / `d-block` thì **không ẩn được** bằng `style.display = 'none'` hay `[hidden]` — muốn bật/tắt bằng JS thì dùng bí danh `flex` / `hidden` của kit (không `!important`) hoặc thêm/bớt chính class `d-none`.
    - Chữ phụ màu xám: `text-black400` (= `--muted-foreground` #737373; **không phải** `text-secondary` — trong sd-core đó là `--sd-secondary` = `--secondary-foreground` #171717 gần đen). Cỡ chữ: `T12R`, `T14M`… hoặc `fs-12`; đậm: `font-weight-medium` (500) / `font-weight-bold` (600). Bo góc `rounded-8` (= `--radius-md` của theme), viền `border` / `border-bottom`, bóng `mat-elevation-z1…z8`.
    - Nền trang là **reboot của sd-core**: `p` có lề dưới 16px, `h1–h6` 8px, `ul/ol` thụt 40px + lề dưới 16px, `label` lề dưới 8px, link màu `--sd-primary`. Muốn sát thì khai `mb-0` / `m-0` / `pl-0`.
    - Trang dựng bằng kit **cũ** (trước 2026-10-13, reset `*{margin:0;padding:0}`, khoảng cách Tailwind ×4) → **không sửa tay**: chạy `node ai-instructions/tools/migrate-prototype.mjs prototypes/` (quét mọi thư mục con; một feature: `prototypes/<feature>/`), rồi xử lý `prototypes/_migrate-report.md` (xem `generate.md` Mode C bước 1b). Công cụ đổi cả markup tự dựng sang component Core (`ai-instructions/migrate-components.md`); trang nâng bằng bản công cụ trước 2026-10-15 mà còn dòng `! … id của bản gốc không còn` → chạy lại với `--redo`. Trang công cụ còn đổi (kit cũ chưa nâng, hoặc dấu `kit-migrated vN` cũ hơn `VERSION` của công cụ) tự hiện hộp nhắc ở góc phải dưới — `sd-components.js` `sdLegacyPageNotice` (trang chỉ nạp CSS: cuối `components.css`); đổi `VERSION` của công cụ thì đổi cả `SD_MIGRATE_VERSION`. Trang mới không nạp `legacy-reset.css` / `legacy-shim.js`.
16. **Cancel button label** — nút hủy/thoát chỉ được dùng đúng 1 trong 3 label: **"Bỏ qua"**, **"Thoát"**, **"Quay lại"**. **Không dùng** "Hủy", "Huỷ", "Cancel", "Đóng" hay bất kỳ biến thể nào khác.
17. **Cụm nút trong hộp thoại phân cấp ba bậc, cùng `color="primary"`** - bậc 1 hành động chính dùng `type="fill"`, bậc 2 hành động phụ trong cùng cụm CTA dùng `type="light"`, bậc 3 thoát ra không làm gì (Bỏ qua / Thoát / Quay lại) dùng `type="link"`. Nút thoát **không dùng** `light`/`outline` vì nó nổi ngang hàng các bậc trên; `link color="secondary"` thì chữ quá mờ nhìn như bị disable, nên luôn là `type="link" color="primary"`. **Ngoại lệ — nút huỷ MẶC ĐỊNH của `SdConfirmService`** theo thư viện / catalog `#c-confirm`: `light` · `secondary`, chữ vẫn "Bỏ qua" (Builder 2026-10-13: *"Kiểu catalog, giữ chữ Bỏ qua"*). Rule 17 áp cho hộp thoại AI tự dựng trên trang.
18. **KHÔNG tự thêm thứ mốc chuẩn không có.** Nếu `@sd-angular/core` 19.0.10 không có một slot / biến thể / attribute, thì **kit cũng không có**. Thấy kit đang có mà catalog không có thì mặc định là **GỠ**, không phải "ghi known-gaps rồi giữ lại".

    Lý do: thứ không có trong mốc chuẩn thì **không ai thiết kế nó** — không số đo, không ví dụ, không ai từng nhìn xem nó ra sao. `sd-modal` từng có hai slot bịa (`sdHeader` thay cả header, `sdFooter` vùng giữa); hệ quả là một footer ba cụm có nút lơ lửng giữa và một modal mất cả header chuẩn lẫn nút X. Hai thứ đó nằm im nhiều vòng rà soát, được ghi chú là "lệch theo hướng nhiều hơn, giữ lại", cho tới khi Builder mở trang lên và nói "UI nhìn như đang bị lỗi" (2026-10-12).

    Ba ngoại lệ, và phải ghi lý do ngay tại chỗ:
    - attribute HTML buộc phải có (`name`, `value`, `disabled`…);
    - trải phẳng object cấu hình mà HTML không truyền được (`[option]` của `sd-table` → `paginated`, `pagesize`…);
    - bí danh tương thích ngược cho markup cũ của kit (nhận cả tên catalog lẫn tên cũ).

    Giữ lại ngoài ba ngoại lệ đó thì **phải hỏi Builder**, không tự quyết. Và **mọi vòng rà soát phải chạy đủ ba phép** của `reviews/ds-mirror/RA-SOAT-2-CHIEU.md` — trong đó phép 3 (kit → catalog) là phép bắt được loại lỗi này.

19. **Hạn chế tối đa `type="outline"`** - viền gây tải thị giác cho giao diện back-office vốn đã dày đặc; chỉ dùng khi không còn lựa chọn nào khả dĩ và phải ghi comment lý do.

20. **Mỗi feature có `_dev-spec.md` — AI tự tạo, không chờ Builder yêu cầu** (Builder 2026-10-14). Đặc tả bàn giao dev cho phần HTML
    không diễn đạt được: **A** khối tự viết (số đo + token), **B** dữ liệu và hành vi (gắn trường, nguồn danh sách, kiểm tra,
    nút, luật nghiệp vụ). Dựng / sửa trang nào thì chạy `node ai-instructions/tools/spec-scan.mjs <trang>` và cập nhật mục của
    trang đó; "kết thúc phiên" rà lại cùng `memory.md`. Điều chưa có nguồn ghi **"giả định — PD xác nhận"**, không bịa tên API /
    trường. Mẫu + quy tắc: `ai-instructions/dev-spec.md`. Phần `sd-*` chuẩn KHÔNG chép vào spec — dev dịch bằng
    `ai-instructions/html-to-angular.md` (+ bảng tra từng component `html-to-angular-api.md`, tự sinh từ `.d.ts` 19.0.10).

21. **Không bám vào DOM BÊN TRONG `sd-*`** (2026-10-15). JS / CSS của trang chỉ dùng **thuộc tính, sự kiện, method công khai**
    của component (bảng API trong `design-system/components/*.md`). Không querySelector / viết CSS vào phần bên trong (`mat-*`, `c-*`,
    `.sd-form-field`, `input` bên trong `sd-input`, danh sách chọn của `sd-select`, ô lọc / chân phân trang của `sd-table`…), không
    đếm ô bảng theo vị trí (`td:nth-child`, `cells[n]`, `tbody tr` thứ i) — dùng `columns` (`transform` / `useBadge` / `type`), `data`,
    sự kiện `sd-table-command`. Cần thứ component không có → báo thiếu năng lực (Rule 0b), đừng vá vào ruột component.

    Lý do: DOM bên trong đổi mỗi lần kit đồng bộ theo catalog. Prototype thật `design-test` (2026-10-15) mất cột Mã, dòng lấy nhầm dữ
    liệu, bộ lọc chọn nhiều / phân trang tự viết thôi chạy — đều vì mã trang bám vào DOM bên trong của kit cũ. `migrate-prototype.mjs`
    báo các chỗ đó vào `prototypes/_migrate-report.md`.

> **Rà soát với catalog thì đọc `reviews/ds-mirror/RA-SOAT-2-CHIEU.md` trước.**
> Ở đó mô tả **ba phép** phải chạy đủ (catalog→kit theo giá trị · catalog→kit theo
> sự tồn tại · **kit→catalog**) và cách chạy
> `reviews/ds-mirror/audit-kit-extras.mjs` cùng bản chụp API catalog
> `catalog-api-19.0.10.json`. Hai lỗi lớn nhất của đợt 2026-10-12 (`sd-datetime`
> dựng popup của gói npm cũ, `sd-modal` có hai slot bịa) đều lọt vì vòng rà soát
> trước chỉ chạy **một** phép.

---

## File structure

```
Prototype-Kit/
├── AGENTS.md              ← File này — nguồn quy ước duy nhất (routing + rules)
├── CLAUDE.md              ← Chỉ 1 dòng trỏ về AGENTS.md. KHÔNG chép nội dung vào đây
├── README.md              ← Giới thiệu kit cho người đọc (không phải cho AI)
├── CHANGELOG.md           ← Lịch sử versions
├── rule-chung.md          ← Rule UI dùng chung (Rule ID) — BẮT BUỘC đọc trước / sau mỗi lần sửa UI, đi cùng kit sang repo khác
├── reference/core-ui-catalog/ ← Core UI Catalog 19.0.10 (mốc chuẩn) — có sẵn trong kit; bản rời: core-ui-catalog-19.0.10.zip → thư mục core-ui-catalog, kéo vào reference/. Không sửa
├── .claude/skills/        ← Năng lực mang đi được — độc lập project, copy sang repo khác là chạy
│   ├── orchestration/       ← Chế độ điều phối: Orchestrator giao việc, Worker thực thi
│   ├── session-handoff/     ← Tách phiên: chuyển việc dang dở sang phiên mới
│   └── building-components/ ← Nguyên tắc dựng component của components.build (Apache 2.0, NGUON.md) — dùng khi dựng component nhóm B
├── _memory/               ← Kinh nghiệm tích luỹ — đọc trước khi bắt đầu việc liên quan
│   ├── lessons.md           ← Bài học của kit: bẫy đo đạc, ràng buộc riêng khi giao việc
│   ├── known-gaps.md        ← Lỗ hổng đã phát hiện mà chưa sửa + các chỗ lệch CÓ CHỦ Ý.
│   │                          Đọc trước khi mirror component tiếp theo; phát hiện gì
│   │                          mà không sửa ngay thì ghi vào đây chứ đừng báo miệng
│   └── session-handoff.md   ← File trạng thái bàn giao — đọc đầu MỌI phiên mới (xem "Kiểm tra đầu phiên")
├── ai-instructions/                ← Hướng dẫn chi tiết từng năng lực
│   ├── generate.md          ← Năng lực 1: flow + modes + session commands + build steps
│   ├── generate-memory.md   ← Template memory.md + Scope Drift Alert
│   ├── generate-components.md ← DS rule tổng quát + sd-* + patterns + CSS/JS + STATUS_MAP
│   ├── generate-skeletons.md  ← Skeleton HTML cho Browse/Add/Edit/Read/Memory + navigation
│   ├── html-to-angular.md   ← Dịch prototype → Angular @sd-angular/core 19.0.10 (quy tắc chung, sd-table [option], sd-page)
│   ├── html-to-angular-api.md ← Bảng tra từng component kit ↔ thư viện (TỰ SINH — reviews/ds-mirror/html-to-angular/)
│   ├── dev-spec.md          ← Mẫu + quy tắc `_dev-spec.md` của feature (Rule 20)
│   ├── tools/spec-scan.mjs  ← Quét trang → nháp số liệu cho `_dev-spec.md` (Node thuần, không cần cài)
│   ├── tools/migrate-prototype.mjs ← Nâng trang dựng bằng kit cũ (trước 2026-10-13) lên kit hiện tại + báo phần phải sửa tay
│   ├── tools/lib/           ← html-lite.mjs (đọc HTML giữ nguyên văn) · components.mjs (markup tự dựng → component Core)
│   ├── migrate-components.md ← Bảng đổi markup tự dựng → component Core + cách sửa tay các dòng `!` của công cụ
│   ├── build.md             ← Năng lực 2: PD mở rộng boilerplate
│   └── export.md            ← Năng lực 3: Builder export prototype
│
├── design-system/         ← PD domain — tất cả DS files
│   ├── core/                ← CSS + JS + assets
│   │   └── styles/theme.css   ← THEME components.build — nguồn duy nhất của màu / font / bo góc / bóng (2026-11-18)
│   ├── patterns/            ← Pattern definitions (page-header, filter-bar, data-table, sidebar)
│   ├── components/          ← Component docs (button.md, form.md, table.md...)
│   ├── preview/             ← Preview pages (patterns/ + components/)
│   ├── vendor/              ← Thư viện ngoài đóng gói sẵn, chạy offline (geist-fonts/ = Geist + Geist Mono của components.build, sd-fonts/ = Material Icons/Symbols, pdfjs/ cho sd-preview-pdf, ckeditor5/ cho sd-mini-editor + sd-editor + sd-document-builder, sd-document-builder/ = plugin CKEditor nguyên văn của thư viện, exceljs/ cho sd-import-excel, chartjs/ = Chart.js 4.5.1 cho sd-bar-chart · sd-line-chart · sd-pie-chart · sd-doughnut-chart — đúng bản Core UI dùng)
│   └── shell/               ← template.html
│
└── prototypes/            ← Builder output — generated pages
    ├── index.html
    ├── shared-nav.js
    └── {feature-slug}/
        ├── memory.md          ← Feature memory: state + spec + history (source)
        ├── memory.html        ← Viewer render memory.md theo DS (auto-sync khi memory.md đổi)
        ├── _dev-spec.md       ← Đặc tả bàn giao dev: khối tự viết + dữ liệu / hành vi (Rule 20)
        ├── _dev-spec-scan.md  ← (tuỳ chọn) nháp tự quét của spec-scan cho các màn chưa rà
        └── *.html             ← Các trang BREAD
```
