# Năng lực 2 — Mở rộng boilerplate

*Dành cho DS team: PD yêu cầu tạo/chỉnh sửa component hoặc pattern, AI implement, PD verify, rồi mới viết docs.*

> **Component đối chiếu DUY NHẤT với Core UI Catalog** (`reference/core-ui-catalog/`, `@sd-angular/core` 19.0.10 — xem AGENTS.md),
> không theo Figma (Builder 2026-10-30). Ảnh chụp / mô tả của PD chỉ dùng cho **bố cục trang và pattern** mà catalog không có.

## SSOT Hierarchy

```
Pattern definitions (design-system/patterns/*.js)
    ↓ preview dùng data-pattern để render
Preview HTML (design-system/preview/) → nguồn sự thật duy nhất cho visual
    ↓ docs phải khớp preview
Component Docs (design-system/components/*.md) → AI đọc để generate pages
    ↑ CSS phải hỗ trợ mọi class trong preview
CSS (design-system/core/styles/components.css) → class definitions
```

**Preview là SSOT.** Khi có conflict giữa preview, docs, và CSS → preview thắng. Docs KHÔNG ĐƯỢC mô tả feature chưa có trong preview.

## Workflow — 3 phase, KHÔNG được bỏ qua phase nào

### Phase 1 — Build (AI + PD trao đổi cho đến khi đúng)

PD nêu component / pattern cần làm (component: AI tra mục `#c-<id>` của catalog; pattern / bố cục: kèm ảnh hoặc mô tả) → AI implement:

1. **Đọc `ROADMAP.md`** → xác định milestone đang làm, tìm `[ ]` chưa tick đầu tiên theo thứ tự Phase
2. **Làm 1 item tại 1 thời điểm** — không nhảy item, không nhảy milestone
3. **Xác định loại: Pattern hay Component?**
   - Pattern (composite): cập nhật `design-system/patterns/{name}.js` + preview tại `design-system/preview/patterns/`
   - Component (atomic): cập nhật CSS `design-system/core/styles/components.css` + preview tại `design-system/preview/components/`
4. **Tạo/cập nhật Preview** — phải chạy được, hiển thị đúng
5. **Cập nhật Shared Nav** — nếu tạo item MỚI: thêm entry vào `design-system/preview/shared-nav.js`
6. **Báo PD xem preview** — nói rõ: *"Mời anh/chị mở preview để kiểm tra. Khi nào xác nhận đúng, mình sẽ chuyển sang viết docs."*

> **Vòng lặp:** PD feedback → AI sửa → PD xem lại → … cho đến khi PD xác nhận OK.
> Trong phase này AI **KHÔNG viết docs** — preview chưa ổn định, viết docs sẽ bị outdated.

### Phase 2 — Docs (chỉ bắt đầu SAU KHI PD xác nhận preview OK)

7. **Cập nhật docs** `design-system/components/{component}.md` — **copy HTML từ preview đã được PD duyệt**, KHÔNG tự viết
8. **Verify consistency:**
   - Mọi HTML example trong docs phải **copy chính xác từ preview** — không sáng tác
   - Mọi class trong docs phải **tồn tại trong CSS** — grep kiểm tra
   - Mọi variant/state trong docs phải **có mặt trong preview** — không mô tả feature chưa implement
   - Feature chưa implement → bỏ qua, KHÔNG thêm vào docs

### Phase 3 — Close

9. **Tick `[x]` trong `ROADMAP.md`**, cập nhật `CHANGELOG.md`, báo cáo kết quả
10. **Báo PD item đã xong** — chờ PD chỉ định item kế tiếp, không tự chuyển
11. **Không tự chuyển milestone** — chỉ chuyển khi đạt Definition of Done ghi trong `ROADMAP.md`

## Checklist hoàn thành (tất cả phải tick)

```
[ ] Pattern/CSS cập nhật — patterns/*.js hoặc components.css
[ ] Preview cập nhật — design-system/preview/ hiển thị đủ variants + states
[ ] Shared Nav cập nhật — (nếu item mới) entry trong shared-nav.js
[ ] PD đã xác nhận preview OK
[ ] Docs cập nhật — design-system/components/{name}.md khớp preview
[ ] Roadmap tick — ROADMAP.md đánh [x]
[ ] Changelog — CHANGELOG.md ghi nhận thay đổi
```

> ⚠️ **AI phải nhắc PD viết docs** nếu PD xác nhận preview OK nhưng chưa yêu cầu viết docs. Câu gợi ý: *"Preview đã được duyệt. Mình viết docs cho component này luôn nhé?"*

## Ràng buộc khi build

- **Mọi value phải từ token** — màu, spacing, border-radius đều lấy từ CSS variables trong `tokens.css`, không hardcode
- **Không xóa class hiện có** — chỉ thêm, không break backward compatibility với pages đã generate
- **Component doc phải có:** bảng classes + HTML example — **lấy từ preview, không tự viết**

## Quy tắc viết docs (`design-system/components/{component}.md`)

> **Nguyên tắc vàng: Docs = hướng dẫn sử dụng cho những gì PREVIEW đang hiển thị. Không hơn, không kém.**

- **Copy HTML example từ preview** — mở preview, lấy HTML block, paste vào docs. Không viết HTML mới.
- **Chỉ document class có trong preview** — nếu class tồn tại trong CSS nhưng preview chưa dùng → không đưa vào docs.
- **Chỉ document state có trong preview** — nếu preview chỉ có 4 states → docs chỉ có 4 states.
- **Feature chưa implement** → bỏ qua, không ghi vào docs.

## Quy tắc file preview

Mỗi component/pattern **bắt buộc** có 1 file preview tương ứng. File này là **nguồn sự thật duy nhất**.

**Patterns** → `design-system/preview/patterns/{tên}.html`
**Components** → `design-system/preview/components/{tên}.html`

**Cấu trúc bắt buộc:** Dùng đúng shell (sidebar + page-header + content-zone).

**Nội dung bắt buộc — preview phải thể hiện ĐỦ:**
- **Tất cả variants** của component/pattern
- **Tất cả states**: default, hover, active/selected, disabled, error, loading (nếu có)
- **Tất cả sub-components** liên quan
- **Interactive behavior**: nếu có JS interaction thì preview phải chạy được

**Label mỗi variant** bằng mô tả ngắn dạng `<p class="fs-12 text-black400 mb-12">`.

**Không được:** tạo trang chỉ có 1 trạng thái / 1 variant — preview thiếu sót = tài liệu sai.

---

## Usage Guide — Bắt buộc ở cuối MỌI preview page

Mỗi preview page **phải có 2 section cuối** theo đúng thứ tự: Builder Guide → Dev Guide.
Đây là tài liệu inline cho người đọc preview trực tiếp trên browser.

### Template chuẩn

> **Quan trọng:** `<pre class="ds-guide-code">` phải dùng `&lt;` / `&gt;` để escape HTML tags bên trong.

```html
<!-- ── Usage Guide: Builder / PO ───────────────────────── -->
<sd-section title="Hướng dẫn Builder / PO">
  <div class="ds-guide">

    <!-- DO / DON'T: luôn dùng ds-guide-do-dont, KHÔNG tách thành 2 ds-guide-col riêng -->
    <div class="ds-guide-do-dont">

      <div class="ds-guide-do">
        <div class="ds-guide-box-header">
          <span class="material-icons-outlined mi-16">check_circle</span>
          Dùng khi
        </div>
        <ul class="ds-guide-list">
          <li>...</li>
          <li>...</li>
        </ul>
      </div>

      <div class="ds-guide-dont">
        <div class="ds-guide-box-header">
          <span class="material-icons-outlined mi-16">cancel</span>
          Không dùng khi
        </div>
        <ul class="ds-guide-list">
          <li>...</li>
          <li>...</li>
        </ul>
      </div>

    </div>

    <div class="ds-guide-col ds-guide-col--full">
      <p class="ds-guide-label">Cách mô tả trong PRD / giao cho AI</p>
      <div class="ds-guide-prd">
        <p>"[Câu mô tả mẫu đủ để AI generate đúng — thể hiện intent rõ ràng]"</p>
      </div>
    </div>

  </div>
</sd-section>

<!-- ── Usage Guide: Dev ────────────────────────────── -->
<sd-section title="Hướng dẫn Dev">
  <div class="ds-guide">

    <div class="ds-guide-col ds-guide-col--full">
      <p class="ds-guide-label">Cú pháp</p>
      <div class="ds-guide-code-wrap">
        <div class="ds-guide-code-bar">
          <span class="ds-guide-code-lang">HTML</span>
          <sd-button class="ds-guide-copy-btn" type="link" color="secondary" size="sm" title="Copy" prefixIcon="content_copy"></sd-button>
        </div>
        <pre class="ds-guide-code">&lt;!-- HTML tối thiểu chạy được -- escape tags với &amp;lt; / &amp;gt; --&gt;</pre>
      </div>
    </div>

    <div class="ds-guide-col ds-guide-col--full">
      <p class="ds-guide-label">Attributes</p>
      <table class="ds-guide-table">
        <thead>
          <tr><th>Attribute</th><th>Giá trị</th><th>Mặc định</th><th>Mô tả</th></tr>
        </thead>
        <tbody>
          <tr><td>attr-name</td><td>typeA | typeB</td><td>typeA</td><td>Mô tả ngắn</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Chỉ thêm block Events nếu component có custom event, BỎ QUA nếu không có -->
    <div class="ds-guide-col ds-guide-col--full">
      <p class="ds-guide-label">Events</p>
      <table class="ds-guide-table">
        <thead>
          <tr><th>Event</th><th>detail</th><th>Khi nào fire</th></tr>
        </thead>
        <tbody>
          <tr><td>event-name</td><td>{ value: ... }</td><td>Mô tả trigger</td></tr>
        </tbody>
      </table>
    </div>

  </div>
</sd-section>
```

### Quy tắc điền nội dung

| Block | Nội dung |
|-------|----------|
| **Dùng khi** | 2–4 bullets — use case thực tế trong OMEU back-office |
| **Không dùng khi** | 2–3 bullets — anti-pattern, lỗi hay gặp, alternatives |
| **Cách mô tả trong PRD / giao cho AI** | 1–2 câu mẫu đủ context để AI generate đúng — viết như Builder đang brief |
| **Cú pháp** | HTML tối thiểu chạy được, copy-paste được ngay |
| **Attributes** | Chỉ list attribute **đang dùng trong preview** — không document attribute chưa implement |
| **Events** | Chỉ thêm block này nếu component có custom event — bỏ qua nếu không có |

### Checklist bổ sung vào checklist hoàn thành

```
[ ] Builder Guide section — cuối preview, đúng template
[ ] Dev Guide section — cuối preview, đúng template
```
