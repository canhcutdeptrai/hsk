# Năng lực 1 — Generate trang mới

*Dành cho Builder/PO: mô tả yêu cầu, AI generate file HTML dùng sd-* Web Components.*

## Sub-files — Đọc theo nhu cầu

| Cần gì | File |
|--------|------|
| Template memory.md + Scope Drift Alert | `generate-memory.md` |
| Components, patterns, CSS/JS, STATUS_MAP | `generate-components.md` |
| Skeleton HTML cho Browse/Add/Edit/Read/Memory | `generate-skeletons.md` |

---

## Flow tổng quan

```
Builder input
   ↓
[Detect Mode A/B/C]
   ↓
Mode A (có PRD/BRD đủ)   → Extract → Build → Tạo memory.md + memory.html
Mode B (mô tả informal)  → Hỏi 5 blocker → BREAD Matrix approval → Build → Tạo memory.md + memory.html
Mode C (làm tiếp feature cũ) → Đọc tài liệu trạng thái của feature → Tóm tắt → Builder confirm → Build tiếp
   ↓
[Trong khi làm: Scope drift alert nếu phát hiện mâu thuẫn]
   ↓
Builder: "kết thúc phiên"
   ↓
Update memory.md (Hot / History / BREAD status / Assumptions / Decisions)
Sync memory.html (copy nội dung memory.md vào block <script type="text/markdown">)
```

**Quy tắc bắt buộc:** Mọi feature prototype LUÔN có đúng 1 trang `memory.html` viewer, đi kèm `memory.md`. Viewer này xuất hiện làm item cuối trong sidebar group của feature.

---

## 1. Intake — Phát hiện mode

### Mode A — Builder cung cấp PRD/BRD đủ thông tin

**Trigger:** Builder paste nội dung PRD hoặc BRD với đủ các fields quan trọng (tên module + BREAD + user stories + data dictionary + role/permission).

**Workflow:**

1. **Extract** các fields từ PRD/BRD theo mapping:

   | memory.md field | Từ PRD | Từ BRD |
   |---|---|---|
   | Goal | Mục tiêu kinh doanh + Tổng quan | Business Goal |
   | Actors | Personas | Stakeholders |
   | In scope | Functional Requirements | Phạm vi |
   | **Out of scope** | (PRD không có — để trống) | **Ngoài phạm vi** ✨ |
   | Data Model | Data Dictionary | Yêu cầu chi tiết |
   | User stories | FR table | Yêu cầu nghiệp vụ |
   | Constraints | Non-Functional | Hạn chế & giả định |
   | **Open questions** | (PRD không có) | **Open question section** ✨ |

   > **Ưu tiên BRD** nếu Builder cung cấp cả hai — BRD có **Ngoài phạm vi** + **Open question** là 2 trường quý mà PRD thiếu.

2. Nếu Builder chỉ đưa **link** mà AI không truy cập được → hỏi Builder paste nội dung vào chat.

3. **Build HTML thẳng** — không cần BREAD Matrix approval.

4. **Tạo `memory.md`** theo template (xem `generate-memory.md`), fill tất cả sections từ PRD/BRD.

5. **Log assumption** cho những field không cover rõ ràng, đánh dấu `unverified`.

### Mode B — Builder mô tả informal, thiếu thông tin

**Trigger:** Mô tả ngắn như *"tạo giao diện quản lý khách hàng"* — thiếu data dictionary, user stories, hoặc role.

**Workflow:**

1. **Hỏi 5 câu blocker** (tối đa — đừng hỏi nhiều hơn):

   ```
   Để tôi generate đúng, cần làm rõ 5 điểm:

   1. **Data entity chính** — record type là gì? (VD: sản phẩm, đơn hàng)
   2. **User chính** — ai dùng module này? (role)
   3. **BREAD cần build** — cần trang nào? (B=Browse, R=Read, E=Edit, A=Add, D=Delete)
   4. **Workflow duyệt** — có flow approve/reject/maker-checker không?
   5. **Out of scope** — có gì KHÔNG muốn tôi build?

   Anh/chị trả lời được bao nhiêu cứ trả lời, còn lại tôi sẽ tự đoán và ghi rõ assumption.
   ```

2. **Field Builder không trả lời** → AI infer dựa trên context, log vào **Assumptions** với trạng thái `unverified`.

3. **Output BREAD Matrix proposal** (KHÔNG build ngay):

   ```
   Dựa trên mô tả, tôi đề xuất build các trang sau:

   | # | Trang | File | Type | Purpose |
   |---|---|---|---|---|
   | 1 | Danh sách khách hàng | danh-sach.html | Browse | Nhân viên xem + lọc |
   | 2 | Chi tiết khách hàng | xem-chi-tiet.html | Read | Xem thông tin + lịch sử |
   | 3 | Tạo mới khách hàng | tao-moi.html | Add | Nhập thông tin mới |

   Assumptions tôi đã đoán:
   - A1: Data entity "khách hàng" có ~10 fields cơ bản (tên, SĐT, email, địa chỉ, ...)
   - A2: Không có workflow approve

   Confirm để tôi build, hoặc điều chỉnh giúp.
   ```

4. Builder approve → AI build HTML + tạo `memory.md`.

### Mode C — Làm tiếp feature cũ

**Trigger:** Builder nói muốn làm tiếp một feature đã có, ví dụ "làm tiếp feature X", "quay lại cẩm nang phân quyền".

Khác với **tách phiên**: tách phiên là bàn giao trong ngày giữa hai phiên, trạng thái nằm ở `_memory/session-handoff.md` và do skill `session-handoff` lo. Mode C là mở lại một feature sau nhiều ngày, trạng thái nằm trong tài liệu của chính feature đó.

**Workflow:**

1. **Xác định feature:**
   - Builder chỉ định slug → đọc `prototypes/{slug}/memory.md`.
   - Không chỉ định → liệt kê các feature đang dang dở, hỏi Builder.
   - **Không thấy `memory.md`** → feature này chưa tuân thủ quy ước kit. Đọc tạm các tài liệu đang có trong thư mục feature để nắm trạng thái, nhưng **báo Builder** là thiếu và đề nghị dựng `memory.md` + `memory.html` từ những tài liệu đó. Đừng im lặng bỏ qua — thiếu hai file này thì lệnh "kết thúc phiên" không có chỗ ghi, và phiên sau mất đường tra lịch sử.

1b. **Feature dựng bằng kit CŨ (trước 2026-10-13)** — mở bằng kit hiện tại sẽ vỡ: chữ / danh sách dãn ra (reboot sd-core),
   khoảng cách co lại (`mb-3` nay là 3px, không còn 12px), nút trong `sd-section` mất khỏi header (`slot="header-right"` đã gỡ),
   badge trạng thái mất màu, nút có chữ trong thẻ không hiện chữ. Dấu hiệu: trang **không có** `<!-- kit-migrated … -->` và
   dùng lớp `mb-2` / `gap-3` / `p-4`…, `type="status"`, `slot="header-right"`. Cách nâng — chạy công cụ, KHÔNG sửa tay từng trang:

   ```
   node ai-instructions/tools/migrate-prototype.mjs prototypes/{slug}/ --dry   # xem trước, chưa ghi
   node ai-instructions/tools/migrate-prototype.mjs prototypes/{slug}/         # ghi; bản gốc ở prototypes/{slug}/_pre-migrate/
   ```

   Công cụ tự đổi phần chắc chắn (khoảng cách, reset cũ qua `legacy-reset.css`, badge trạng thái, `slot` → `sdHeaderRight`,
   nhãn sd-button, `href` của sd-button, số lẻ cột số) và **in dòng `!`** cho phần cần người quyết (thẻ / thuộc tính đã gỡ,
   header viết tay, `type="tag"`…). Đưa danh sách `!` cho Builder, sửa theo gợi ý trên từng dòng rồi mới build tiếp.
   Công cụ còn gỡ lớp "chết" (lớp kit cũ không có, nay sd-core có nghĩa px — in danh sách), sửa va chạm `!important` giữa tiện ích sd-core
   với inline style / CSS của trang, và bật `hideInlineError` cho ô sd-* trong `<td>`. Form giữ 20px dưới mỗi ô như Core.
   Trang đã có dấu `kit-migrated` bản mới nhất (v5) thì công cụ bỏ qua — chạy lại không sao; trang mang dấu cũ hơn được nâng tiếp các bước mới.
   Dòng `! N id của bản gốc không còn …` (trang nâng bằng bản công cụ trước 2026-10-15) → trang chưa sửa tay thì chạy lại với `--redo`
   (nâng lại từ `_pre-migrate/`). Trang kit cũ chưa nâng tự hiện hộp cảnh báo góc phải dưới — thấy hộp đó là phải chạy công cụ.
   Hộp gợi ý Builder dán vào AI câu *"Nâng cấp toàn bộ prototype theo kit mới"* — gặp câu
   đó thì chạy công cụ cho `prototypes/` (mọi feature), đọc `prototypes/_migrate-report.md`, tóm tắt cho Builder (AGENTS mục Session Commands).
   Trang MỚI dựng **không** nạp `legacy-reset.css`. Riêng `--inform` (chỉ đổi khối thông báo tự dựng → `<sd-inform>`) chạy được cả trên trang mới.
   Công cụ còn đổi MỌI markup tự dựng sang component Core (nút, badge, ô nhập, select, checkbox, radio, switch, bảng, modal, drawer,
   tab, card, header…) + tên cũ của kit → tên Core; `--components` chỉ làm phần này (an toàn cả trên trang mới). Bảng đổi và cách
   xử lý dòng `!`: **`ai-instructions/migrate-components.md`** — đọc trước khi sửa tay phần còn lại.

2. **Tóm tắt cho Builder:**

   ```
   Feature: [Tên] ({slug})
   Status: in-progress
   Last session: 2026-04-15
   Done: danh-sach.html (Browse), xem-chi-tiet.html (Read)
   Next:
     - tao-moi.html (Add)
     - chinh-sua.html (Edit)
   Unverified assumptions: 2 (A1, A3 — xem mục Assumptions)

   Tiếp tục với "Next", hay muốn đổi hướng?
   ```

3. **Assumption expiry check** — nếu có assumption `unverified` từ > 2 phiên trước, nhắc Builder review trước khi build tiếp.

4. Builder confirm → AI thực thi như Mode A/B tùy input kế tiếp.

---

## 2. Session Commands

### "Kết thúc phiên"

**Trigger:** Builder gõ "kết thúc phiên", "xong phiên", "đóng phiên", hoặc tương tự.

**Workflow:**

1. **Xác định feature(s) chạm trong phiên:**
   - 1 feature → proceed.
   - Nhiều feature → hỏi: *"Phiên này chạm 2 feature (X, Y). Kết thúc cho feature nào? hoặc cả hai?"*
   - Không chạm feature nào → báo: *"Phiên này không có feature nào cần đóng."*

2. **Update `memory.md`** cho feature được chọn:

   | Section | Update |
   |---|---|
   | **Hot** | `Status` (in-progress/paused/done), `Last session` = hôm nay, `Next` = 1-3 items |
   | **History** | Append entry mới với delta type + title + user verbatim + action + files changed |
   | **BREAD Matrix** | Refresh cột Status cho các trang chạm trong phiên |
   | **Assumptions** | Update trạng thái `confirmed YYYY-MM-DD` / `rejected` nếu Builder đã phản hồi |
   | **Decisions** | Append quyết định mới (nếu có) |

3. **Sync `memory.html`** — copy nguyên văn nội dung `memory.md` vào `<script type="text/markdown" id="memory-md-source">`.

3a. **Rà `rule-chung.md`** — các trang chạm trong phiên đã kiểm checklist §10; Rule ID + kết quả có trong `memory.md`.

3b. **Rà `_dev-spec.md`** của feature — các trang đã chạm trong phiên phải khớp spec (AGENTS Rule 20, `ai-instructions/dev-spec.md`).

4. **Report:** tóm tắt cho Builder những gì đã update.

### "Tách phiên"

Dùng skill `session-handoff` — quy trình đầy đủ nằm ở đó, kể cả cách xử lý khi Builder đã dặn không commit.

---

## 3. Build Workflow — Các bước kỹ thuật

Sau khi xong intake (Mode A/B/C) và có đủ context:

1. **Xác định feature slug** — dùng `kebab-case` (VD: `quan-ly-san-pham`). Hỏi Builder nếu chưa rõ.
2. **Tạo/kiểm tra feature folder:** `prototypes/{feature-slug}/`
3. **Đọc lại `rule-chung.md` từ đĩa** (AGENTS mục „Rule UI dùng chung“) — xác định Rule ID liên quan tới các trang sắp dựng / sửa;
   rule-chung thắng skeleton / hướng dẫn cũ khi khác nhau.
3b. **Đọc `generate-components.md`** — áp dụng quy tắc DS component trước khi viết bất kỳ HTML nào
4. **Tạo/cập nhật `memory.md`** — xem template trong `generate-memory.md`
5. **Copy skeleton** từ `generate-skeletons.md` tương ứng với loại trang BREAD, compose nội dung vào `<div class="content-zone">`
6. **Tạo/cập nhật `memory.html`** — dùng skeleton Memory Page trong `generate-skeletons.md`
7. **Cập nhật `prototypes/shared-nav.js`** — thêm menu cho từng trang; item cuối feature group là `{ label: '#Memory', file: '{slug}/memory.html' }`
8. **Cập nhật `prototypes/index.html`** — thêm/cập nhật feature card
9. **Cập nhật BREAD Matrix** trong `memory.md` với trạng thái mới
10. **Kiểm theo `rule-chung.md` §10** — mở bản render (ảnh chụp, số đo thật) ở các mode / trạng thái bị ảnh hưởng, đối chiếu từng
    Rule ID liên quan; ghi Rule ID đã kiểm + kết quả + phần chưa kiểm vào `memory.md`. Không suy từ mã.
10b. **Validate:** không custom CSS, không class ngoài DS, mọi màu từ token, mọi component từ sd-*
    — tự kiểm markup: chạy `node ai-instructions/tools/migrate-prototype.mjs --components --dry prototypes/{slug}/` — có dòng `✓` / `!`
    nghĩa là trang còn markup tự dựng thay cho component (nút, ô nhập, bảng, modal, dải thông báo…) → sửa theo `migrate-components.md`
11. **Cập nhật `_dev-spec.md`** (AGENTS Rule 20) — chạy `node ai-instructions/tools/spec-scan.mjs prototypes/{slug}/{trang}.html`,
    điền / sửa mục của trang theo mẫu `ai-instructions/dev-spec.md`; chưa có nguồn thì ghi "giả định — PD xác nhận"
