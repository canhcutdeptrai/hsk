# Generate — Memory & Scope Drift

*Sub-file của `generate.md`. Đọc khi cần: tạo/cập nhật `memory.md`, xử lý scope drift.*

---

## Template `memory.md`

**Vị trí:** `prototypes/{feature-slug}/memory.md` — mỗi feature có **đúng 1 file** này.

```markdown
# [Tên Feature] — {feature-slug}

## 🔥 Hot
- **Status:** in-progress | paused | done
- **Last session:** 2026-04-17
- **Next:**
  - [Item 1 — ngắn gọn, actionable]
  - [Item 2]

## Overview
- **Goal:** [1-2 câu mô tả mục tiêu kinh doanh/vận hành]
- **Actors:** [Role 1 (mô tả ngắn), Role 2, ...]
- **In scope:** [Những gì thuộc phạm vi — có thể liệt kê bullets]
- **Out of scope:** [Những gì KHÔNG build — quan trọng để tránh scope creep]
- **PRD/BRD link:** [URL hoặc "Không có"]

## Data Model
| Entity | Fields (key) | Notes |
|---|---|---|
| Sản phẩm | code, name, category, price, status | Status enum: pending, active, denied |

## BREAD Matrix
| # | Trang | File | Type | Purpose | Status |
|---|---|---|---|---|---|
| 1 | Danh sách sản phẩm | danh-sach.html | Browse | DS staff xem + lọc | ✅ Done |
| 2 | Chi tiết sản phẩm | xem-chi-tiet.html | Read | Xem full info + lịch sử | 🟡 Doing |
| 3 | Tạo mới sản phẩm | tao-moi.html | Add | Nhập sản phẩm mới | ⬜ Todo |

## Assumptions (AI đoán — Builder review)
| # | Giả định | Trạng thái | Ghi chú |
|---|---|---|---|
| A1 | Trường "Giá" là số nguyên VND | unverified | Nếu sai báo tôi để đổi type |
| A2 | Role duyệt chỉ 1 cấp | confirmed 2026-04-15 | Builder đã confirm |

## Decisions
- **2026-04-15** — Dùng workflow duyệt 1 cấp vì không có yêu cầu multi-level trong PRD
- **2026-04-16** — Bỏ export Excel vì out of scope

## History

### 2026-04-17 10:30 — [CHANGE] Thêm trạng thái "Đã huỷ" vào Status enum
> Nguyên văn yêu cầu Builder:
> "thêm trạng thái huỷ cho sản phẩm, hiển thị badge xám"

**Action:** Thêm `cancelled` vào enum ở Browse + Read. Update Data Model.
**Files changed:** danh-sach.html, xem-chi-tiet.html, memory.md

### 2026-04-16 14:00 — [NEW] Khởi tạo feature
> Nguyên văn yêu cầu Builder:
> "Tạo giao diện quản lý sản phẩm... (full prompt)"

**Action:** Propose BREAD matrix (3 trang đầu) → Builder approve → build.
**Files changed:** danh-sach.html, xem-chi-tiet.html, tao-moi.html, memory.md
```

### Delta types (ở History)

| Type | Ý nghĩa |
|---|---|
| `[NEW]` | Scope mới được thêm vào feature |
| `[CHANGE]` | Thay đổi decision cũ, hoặc sửa structure có chủ ý |
| `[FIX]` | Sửa lỗi AI đã làm sai (không phải do Builder đổi ý) |

### Ghi chú khi viết memory.md

- **Ghi nguyên văn yêu cầu Builder** trong History (không paraphrase) — để trace back chính xác
- **Assumptions** không trùng với **Decisions**: assumption là AI đoán chưa Builder confirm; decision là đã có quyết định rõ ràng
- **Hot.Next** rỗng (hoặc "—") khi `Status = done`
- **Timezone** trong timestamps: dùng giờ local của Builder, format `YYYY-MM-DD HH:MM`
- **memory.html là mirror**: mỗi lần memory.md đổi (kể cả khi "kết thúc phiên"), AI phải copy nguyên văn nội dung vào block `<script type="text/markdown" id="memory-md-source">` trong memory.html

---

## Scope Drift Alert

Mỗi lần Builder gửi yêu cầu mới (ngoài Mode A khởi tạo), AI check:

- ❌ Có match với `Out of scope`? → STOP, hỏi Builder.
- ❌ Có mâu thuẫn `Decisions` cũ? → STOP, hỏi Builder.

**Format câu hỏi:**

```
⚠️ Yêu cầu này có vẻ mâu thuẫn với:
- Decision ngày 2026-04-15: "Bỏ export Excel vì out of scope"

Anh/chị muốn:
(a) Giữ decision cũ — hủy yêu cầu mới
(b) Thay đổi decision — tôi sẽ update memory + thực hiện
(c) Tôi hiểu sai — anh làm rõ giúp
```

Ghi outcome vào `Decisions` với lý do thay đổi (nếu option b).
