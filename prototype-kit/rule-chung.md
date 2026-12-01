---
version: v3
sprint: 3
phase: design
created: 2026-10-23
updated: 2026-11-02 17:00
---

# Rule UI dùng chung — Core UI Kit

## 1. Quy tắc thiết kế dùng chung

Đây là bộ quy tắc UI dùng chung cho **các dự án sử dụng Core UI Kit**, áp dụng khi thiết kế, chỉnh sửa, triển khai hoặc rà soát UI. Phạm vi gồm trang Danh sách, Tạo mới/Thêm mới, Chi tiết, Chỉnh sửa, luồng theo bước, tab, section, bảng, popup và drawer của các module có các thành phần đó; không giới hạn ở nghiệp vụ Treasury.

**Nguồn gốc và giá trị áp dụng:** bộ rule được hình thành trong dự án `fins-treasury` từ yêu cầu người dùng ngày 2026-10-23 và các bổ sung 2026-10-24, 2026-10-30, 2026-11-02. Các tên Treasury request, Phương án tín dụng (PATD), Hợp đồng tín dụng (HĐTD), Phí/Thuế và Tài sản đảm bảo trong file chỉ là **ví dụ nghiệp vụ hoặc ghi chú riêng của dự án nguồn**, không phải danh sách module bắt buộc của dự án sử dụng bộ rule. **File không trỏ tới prototype, trang hay mã nguồn cụ thể nào**, để dùng được ở các repo không có các thiết kế đó; mẫu đối chiếu được mô tả theo loại `REF-*` ở §2. Frontmatter version/sprint ghi ngữ cảnh tài liệu nguồn, không ấn định sprint của dự án tiếp nhận.

### 1.1. Cách đọc và áp dụng ở dự án khác

- **Rule UI bắt buộc:** các yêu cầu có Rule ID và phạm vi tương ứng vẫn giữ nguyên, gồm bố cục, số phần nội dung, trạng thái field, button, spacing/padding, validation và hành vi tương tác. Không bỏ hoặc đổi số đo chỉ vì dự án đích có tên/nghiệp vụ khác. Rule dành cho wizard/tài liệu/lịch sử áp dụng khi tính năng đó tồn tại; không tự thêm tính năng để đủ bộ rule.
- **Nghiệp vụ của dự án đích:** tên đối tượng, field, dữ liệu, quyền, số bước, vòng đời trạng thái và điều kiện chuyển trạng thái lấy từ yêu cầu của dự án đó. Ví dụ, `[đối tượng]` có thể là yêu cầu, đơn hàng hoặc cấu hình; không sao chép tên Treasury request hay logic tín dụng vào màn hình khác. “Tạo mới” và “Thêm mới” cùng chỉ mode tạo bản ghi; chọn chữ phù hợp ngữ cảnh cho nhãn header/CTA theo `HDR-ADD` / `HDR-LIST`.
- **Mẫu triển khai:** tra mã `REF-*` tại §2 để biết loại mẫu cần đối chiếu (component/layout/tương tác) trong dự án đích. Đây là mã loại mẫu, khác với Rule ID như `HDR-LAYOUT` hoặc `CTA-STEP`. Module có step phải đối chiếu `REF-WIZARD` theo `STEP-PATTERN-REUSE`; ví dụ tín dụng của dự án nguồn không giới hạn phạm vi rule vào tín dụng.
- **Ghi chú riêng nghiệp vụ/bundle:** nội dung ghi “riêng”, “ví dụ nghiệp vụ”, “tại dự án nguồn” hoặc nêu rõ một module chỉ áp dụng trong phạm vi được nêu. Chẳng hạn `COPY-BORROWER` không đổi thuật ngữ pháp nhân của mọi dự án; toolbar “Tính lịch” của HĐTD không tự xuất hiện ở mọi bảng. Ví dụ API, class, helper và tên bundle phải đối chiếu bản Core thực tế, không coi là API chung của mọi phiên bản.
- **Thứ tự đối chiếu:** yêu cầu rõ ràng mới nhất trong đúng phạm vi → rule hiện hành trong file này → mẫu triển khai. Core UI Kit là nguồn component/API/token để thực hiện rule; mã mẫu cũ không được lấn át rule mới. Khi yêu cầu dự án mâu thuẫn rule mà chưa có chỉ đạo rõ ràng, nêu đúng điểm khác và làm rõ trước khi đổi hành vi; không âm thầm chọn một nguồn.

### 1.2. Thuật ngữ và vai trò

| Thuật ngữ trong rule/mẫu | Cách hiểu khi áp dụng |
|---|---|
| Hồ sơ / bản ghi / đối tượng | Đơn vị dữ liệu đang được tạo, xem hoặc sửa trong module; không mặc định là hồ sơ tài chính. |
| Maker | Người tạo lập/cập nhật dữ liệu, nếu dự án có vai trò này. |
| Checker | Người kiểm tra/xác nhận dữ liệu, nếu luồng có bước kiểm tra. |
| Approver | Người phê duyệt, nếu luồng có bước phê duyệt; không tự thêm một cấp duyệt. |
| Quản trị dữ liệu chủ | Người quản lý danh mục/cấu hình, theo quyền của dự án. |
| Step lớn / bước con / tab | Step lớn phản ánh workflow xử lý; bước con phục vụ nhập liệu trong một chặng; tab phục vụ xem nhóm nội dung. Không đồng nhất ba khái niệm này hoặc mở khoá workflow khi chỉ chuyển tab. |
| Memory / bằng chứng | Ghi chú hoặc báo cáo kiểm chứng của module tại dự án đích; không bắt buộc có cùng tên thư mục như dự án nguồn. |

Ánh xạ theo **chức năng và quyền thực tế**, không theo tên role. Dự án có thể dùng tên khác hoặc không có một số vai trò trên; bộ rule không tạo tài khoản, cấp quyền hay quy trình nghiệp vụ.

### 1.3. Nguồn tham chiếu khi áp dụng

File không chứa link tới prototype hay mã nguồn của một dự án cụ thể. Mỗi dự án áp dụng tự xác định mẫu thực tế của mình cho từng mã `REF-*` ở §2; vị trí `docs/design/prototype-kit/` hay tên bundle (`loans-kit`, `catalog-kit`) nhắc trong file là cách tổ chức của dự án nguồn, không phải đường dẫn bắt buộc.

Khi dùng ở một dự án, xác định trong tài liệu/memory áp dụng: **vị trí file rule**, **Core bundle/phiên bản đang dùng**, **ánh xạ từng `REF-*` sang màn hình/mã nguồn đã code của dự án** và **ánh xạ vai trò/phạm vi tính năng liên quan**. Đối chiếu danh sách phụ thuộc Core ở §12 trước khi áp dụng. Nếu dự án chưa có mẫu cho một mã, dựng theo rule và Core UI Kit; màn đầu tiên đạt rule trở thành mẫu cho mã đó và được ghi lại để các lần sau tái dùng. Không coi việc thiếu mẫu là lý do bỏ rule, không tự đoán API; phần cần nguồn chưa xác định được phải ghi rõ và làm rõ trước khi triển khai phụ thuộc vào nó.

**Nguồn component và mẫu mặc định:** `REF-CORE` cung cấp API/token; `REF-FORM` cho form thường; `REF-WIZARD` / `REF-WIZARD-SHARED` cho luồng theo bước. Các loại mẫu layout, tài liệu, lịch sử và cố định cột ở §2 bổ trợ trong đúng phạm vi. Popup dùng component Core; wording lấy theo đối tượng/tác vụ của dự án đích, không sao chép nguyên tên nghiệp vụ trong mẫu.

### 1.4. Quy trình đối chiếu và danh mục rule

**Bắt buộc kiểm rule trước và sau mỗi lần sửa UI:** áp dụng cả feedback nhỏ, trong cùng phiên và cùng phase; không dùng việc đã đọc ở lượt trước để bỏ qua bản hiện tại.

1. **Trước khi sửa:** đọc lại `rule-chung.md` từ đĩa; xác định Rule ID và mode/role/trạng thái bị ảnh hưởng, rồi đối chiếu trang và CSS/JS mẫu được chỉ định. Memory và mẫu cũ không thay thế rule hiện hành.
2. **Khi sửa:** áp dụng rule ở component/bộ dựng dùng chung trong phạm vi thay đổi; kiểm cả nhánh khởi tạo và cập nhật động. Không chỉ vá riêng ảnh, một mode hoặc một chỗ gọi. Ví dụ `SECTION-SINGLE` phải đúng sau đổi quy trình/dựng lại bước; `FIELD-MODE` phải đúng ở mọi field của bước đang sửa.
3. **Trước khi báo hoàn tất:** đối chiếu bản render với checklist §10 cho các rule liên quan, ở mode/role và trạng thái bị ảnh hưởng; kiểm thao tác thực tế, không suy từ mã hoặc từ việc đã ghi rule. Ghi ngắn Rule ID, màn/trạng thái đã kiểm và kết quả vào memory/bằng chứng hiện có khi phù hợp; báo đúng phần đã kiểm, nêu phần chưa kiểm chứng. Sửa sai lệch trong phạm vi công việc trước khi kết luận đã đồng nhất.

| Component | Quy tắc | Tài liệu |
|---|---|---|
| `DS-COMP-036` — Page header | Title và nhóm button theo Danh sách / Thêm mới / Chi tiết / Chỉnh sửa; description và Back mặc định ẩn, chỉ hiện khi người dùng yêu cầu; CTA Danh sách ở ngoài cùng bên phải, không có Xuất/Export; Chi tiết/Chỉnh sửa có title → mã bản ghi (nếu có) → badge bên trái, Thoát text đầu nhóm action và button chính cuối nhóm bên phải, padding/gap theo Core. | §3, `HDR-LAYOUT` / `HDR-SPACING` / `HDR-LIST` / `HDR-ADD` / `HDR-READ` / `HDR-EDIT` / `HDR-DESCRIPTION` / `HDR-BACK`. |
| `DS-COMP-037` — Form và layout | Danh sách là trang cha của menu, body gồm Scorecard/KPI card (tuỳ chọn) → External filter → Table độc lập; tái dùng đầy đủ mẫu đã code cho luồng tương tự, riêng luồng có step theo `REF-WIZARD`; badge trạng thái dùng mapping Core; form tài liệu theo `REF-DOCUMENT`; trạng thái field, spacing/padding; section duy nhất luôn mở, icon trước title section mặc định ẩn; icon disabled không có nền xám; bước con cuộn ngang, icon filled. | §4, `NAV-LIST-PARENT` / `LIST-BODY` / `PATTERN-REUSE` / `STEP-PATTERN-REUSE` / `STATUS-CORE` / `DOCUMENT-ADD` / `DOCUMENT-FLOW` / `FIELD-MODE` / `SELECT-REAL-OPTIONS` / `LAYOUT-CORE` / `SECTION-HEADER-ICON` / `SECTION-SINGLE` / `ICON-DISABLED` / `NAV-SUBSTEP` / `NAV-SUBSTEP-ICON`. |
| `DS-COMP-038` — CTA và thay đổi chưa lưu | CTA theo dirty state; ngoại lệ trang theo bước; confirm khi thoát có thay đổi chỉ có Kiểm tra lại (chính) và Thoát & hủy thay đổi (text button); nút Lưu có icon bên trái, ngoại trừ popup dùng chữ không icon. | §5, `CTA-DIRTY` / `CTA-STEP` / `NAV-UNSAVED` / `BTN-SAVE-ICON`; §7 `POPUP-UNSAVED-BUTTONS`. |
| `DS-COMP-039` — Notify / Inform | Nội dung ngắn, mô tả tác vụ hoặc vấn đề chính và hướng xử lý chung; Inform nghiệp vụ ở đúng hồ sơ, ngay dưới header Chi tiết/Chỉnh sửa. | §6, `COPY-NOTIFY` / `COPY-INFORM` / `INFORM-RECORD`. |
| `DS-COMP-040` — Popup | Component/layout/footer theo Core, nội dung theo đối tượng và tác vụ của dự án; popup Xoá/Huỷ mang tính destructive có textarea Lý do bắt buộc ngay dưới description, popup thoát/huỷ thay đổi chưa lưu thì không; nội dung cách nhóm nút dưới 24px theo token. | §7, `POPUP-CORE` / `POPUP-REASON-REQUIRED` / `POPUP-UNSAVED-BUTTONS` / `POPUP-FOOTER-GAP`. |
| `DS-COMP-041` — Drawer Lịch sử | Timeline sự kiện mới nhất ở trên cùng, mỗi thay đổi ghi giá trị trước → sau; empty state theo `REF-EMPTY`; luôn có dữ liệu demo. | §8, `HISTORY-CORE` / `HISTORY-EMPTY` / `HISTORY-DEMO`. |
| `DS-COMP-035` — External filter | `EF-HEADER`: header có reset → setting → arrow; `EF-READ-COLLAPSED`: Chi tiết mặc định thu gọn bộ lọc; `EF-MULTI`: select dạng multi-select checkbox, không có option “Tất cả”; `EF-REAL-OPTIONS`: chỉ có lựa chọn thật, không “Chưa có giá trị”; `EF-OPTIONS`: dropdown trên 10 giá trị có search; `EF-GRID` / `EF-ROWS`: 4 hoặc 6 field/hàng, mặc định tối đa 2 hàng, thêm hàng qua Thiết lập bộ lọc. | [Quy tắc External filter](#9-external-filter) — áp dụng cho các dự án dùng bộ rule, theo phạm vi ở §1. |
| `DS-COMP-042` — Table | Danh sách chỉ có một table độc lập, ưu tiên tách menu hoặc gộp bảng, cực kỳ hạn chế tab; bảng trong section của trang con dùng inset 16px theo khung chứa; nhóm Công việc cùng pattern giữ border theo `REF-LAYOUT`; cột Mã là link chữ regular màu xanh vào Chi tiết; mọi mã trong table luôn chữ regular 400; khi cần fix cột, tái dùng `REF-FREEZE`; luôn có pagination sát nội dung và đủ ba button Tải lại / Export / Thiết lập khi có dữ liệu; bảng nhập liệu Tạo mới/Chỉnh sửa mặc định có một dòng trống và CTA Thêm dòng. | §11, `TABLE-LIST-SINGLE` / `TABLE-ROLE-ORDER` / `TABLE-SECTION-INSET` / `TABLE-CODE-LINK` / `TABLE-CODE-REGULAR` / `TABLE-FREEZE` / `TABLE-PAGINATION` / `TABLE-FOOTER` / `TABLE-EDIT-ROW`. |

Mỗi lần có quy tắc chung mới, bổ sung trực tiếp vào tài liệu này để duy trì một nơi tổng hợp duy nhất; giữ nguyên các Rule ID hiện có khi chỉnh nội dung.

## 2. Loại mẫu tham chiếu và cách sử dụng

**Danh mục loại mẫu `REF-*`:** mỗi mã là một **loại pattern**, không gắn với module, file hay đường dẫn cụ thể. Cột “Ánh xạ trong dự án” mô tả thứ cần tìm trong repo đang áp dụng; cột “Nội dung lấy làm chuẩn” chỉ rõ cơ chế UI được tái dùng. Đối chiếu đúng mode; ghi ánh xạ đã chọn vào memory/tài liệu của module.

| Mẫu | Ánh xạ trong dự án | Nội dung lấy làm chuẩn |
|---|---|---|
| `REF-WIZARD` — luồng theo bước | Màn Tạo mới / Chỉnh sửa / Chi tiết theo bước đã code của dự án, kèm navigation và controller bước. | Mẫu chuẩn theo `STEP-PATTERN-REUSE`: step lớn/bước con theo mode, số bước theo nhánh, hàng bước cuộn ngang, tab Chi tiết, section/field/table, checkpoint và dirty state, validation, lưu/chuyển bước/Trình duyệt, khôi phục, bảo vệ điều hướng, lỗi và quay về đúng ngữ cảnh. |
| `REF-WIZARD-SHARED` — workflow dùng chung | Helper/CSS workflow dùng chung giữa các luồng theo bước. | Tái dùng helper dựng workflow và tab Chi tiết, Core stepper, wrapper và token spacing/padding; state/caption, tab tách khỏi thẻ, sticky và responsive. Rule mới thắng sai khác CSS/markup cũ. |
| `REF-LAYOUT` — layout trang/section | Trang form/section đã code đạt rule. | Shell, header, section/nhóm field, form grid, bảng trong section, bảng nhập liệu có “Thêm dòng”, khung nhóm công việc, khoảng cách và drawer; popup dùng Core theo §7. |
| `REF-MODE` — trạng thái trang | Cơ chế mode Thêm mới / Chi tiết / Chỉnh sửa của dự án. | Phân biệt mode, CTA theo bước, dữ liệu đã lưu/chưa lưu, bảo vệ điều hướng, vùng Inform đầu `.content-zone`. |
| `REF-DOCUMENT` — trang con Tài liệu | Trang con Thêm mới / Chi tiết / Chỉnh sửa tài liệu và controller bảng Tài liệu. | Trang con riêng, header Thoát/Lưu; một section Thông tin chung; Loại tài liệu và Đính kèm cùng hàng; nút chọn tệp trong suffix field, giữ ngữ cảnh về bước Tài liệu; popup xoá chứng từ. |
| `REF-SCROLL` — cuộn ngang bước con | Hàng bước con/tab có mũi tên cuộn. | Hàng một dòng, mũi tên trái/phải khi tràn, trạng thái đầu/cuối và tự cuộn tới mục đang active. Giữ quyền và hành vi chọn bước của luồng đích. |
| `REF-HISTORY` — timeline hồ sơ | Drawer Lịch sử thay đổi của hồ sơ. | Drawer toàn hồ sơ, pill filter và timeline; nội dung không tự đổi theo tab đang mở. |
| `REF-FORM` — form thường theo mode | Form Thêm mới / Chi tiết / Chỉnh sửa không theo bước (ví dụ danh mục). | Một renderer field dùng chung cho các mode, đúng presentation theo mode; so dữ liệu hiện tại với bản ban đầu để bật/tắt Lưu; chặn Thoát khi có thay đổi. |
| `REF-CATALOG-HISTORY` — timeline trong form thường | Lịch sử của bản ghi danh mục/form thường. | Timeline cho danh mục: nhóm thao tác, actor/thời gian, giá trị trước/sau và quản lý focus. |
| `REF-EMPTY` — trạng thái rỗng | Trạng thái rỗng của lịch sử/bảng đã code. | `sd-data-state state="empty"`, minh họa/spacing Core; title theo `HISTORY-EMPTY`. |
| `REF-FREEZE` — table cố định cột | Helper cố định cột dùng chung của dự án. | Đo offset theo độ rộng thật, đồng bộ header/cell và giữ cố định sau render lại. |
| `REF-CORE` — Core UI Kit | Core bundle và tài liệu component mà trang đang nạp. | Component API, token và cấu trúc form/overlay. Tra đúng bundle mà trang đang dùng. |

**Chọn mẫu:** ưu tiên màn hình cùng loại trong chính dự án đã đạt rule hiện hành. Mẫu nào còn lệch rule thì rule thắng mã mẫu; không sao chép title/style/copy cũ trái quy tắc mới chỉ vì mẫu đang có.

## 3. Header theo loại trang

<!-- ID: DS-COMP-036 -->
### Component: Page header

| Rule ID | Loại trang | Title | Button bắt buộc và cách hiển thị |
|---|---|---|---|
| `HDR-LIST` | Danh sách | **“Danh sách …”** theo đối tượng của menu; trang quản lý danh mục được dùng **“Danh mục …”** (BA 2026-11-02). | CTA tạo bản ghi dùng động từ **“Thêm mới”** hoặc **“Tạo mới”** tuỳ ngữ cảnh nghiệp vụ, có thể kèm tên đối tượng (ví dụ “Thêm mới”, “Tạo yêu cầu mới”, “Tạo hợp đồng”), dùng thống nhất trong cùng module (BA 2026-11-02), và nằm **ngoài cùng bên phải** header; các action khác nếu có nằm bên trái CTA. Dùng Primary fill của Core, mở trang con Tạo mới theo `NAV-LIST-PARENT`. **Không có button Xuất/Export trên header**, vì đã có hành động này ở footer table theo `TABLE-FOOTER`. Hiển thị/enable CTA theo quyền và điều kiện nghiệp vụ; không tự thêm quyền tạo cho role chỉ xem. |
| `HDR-ADD` | Thêm mới | Bắt đầu bằng **“Thêm mới …”** hoặc **“Tạo mới …”** tuỳ ngữ cảnh, thống nhất với CTA ở Danh sách; ví dụ “Thêm mới yêu cầu”, “Tạo mới hợp đồng”. | Luôn có **Thoát** và **CTA chính**. Nhãn CTA theo tác vụ/bước, như “Lưu”, “Tiếp tục”, “Trình duyệt”; CTA thông thường dùng Primary fill theo Core. **Không có nút “Lưu nháp” riêng trên header Thêm mới**; trang theo bước dùng **Thoát → Tiếp tục/Trình duyệt**. |
| `HDR-READ` | Chi tiết | **“Chi tiết …”**. | **Thoát → icon Lịch sử → Chỉnh sửa**, nhóm title/badge và action theo `HDR-LAYOUT`, **mặc định không có nút Back theo `HDR-BACK`**, **Thoát là text button** (`type="link" color="primary"`); icon Lịch sử và Chỉnh sửa dùng **Primary light** (`type="light" color="primary"`). Lịch sử dùng icon `history`, có tooltip/accessible label “Lịch sử thay đổi”. Hành động Chỉnh sửa vẫn theo quyền và trạng thái của bản ghi. |
| `HDR-EDIT` | Chỉnh sửa | **“Chỉnh sửa …”**. | Có **Thoát** dạng text button và CTA **“Lưu”**, nhóm title/badge và action theo `HDR-LAYOUT`, **mặc định không có nút Back theo `HDR-BACK`**; icon **`save` bên trái** (`prefixIcon="save"`). Form thông thường dùng CTA Primary fill của Core; trang theo bước dùng `CTA-STEP` và `REF-WIZARD`. |

**`HDR-LAYOUT` — bố cục header Chi tiết và Chỉnh sửa (BA 2026-11-02):** áp dụng mọi module/role, gồm form thường và trang theo bước. Header có **hai nhóm trái/phải**, căn giữa theo chiều dọc và phân bố hai đầu theo layout Core:

- **Nhóm trái:** thứ tự **tiêu đề trang → mã bản ghi (nếu có) → badge trạng thái** (BA 2026-11-02, sửa lại thứ tự cũ). **Tiêu đề nằm ngoài cùng bên trái**; khi đối tượng có mã bản ghi, **mã đặt ngay sau tiêu đề**; **badge trạng thái đứng sau cùng** của nhóm trái, dùng `sd-badge` và mapping theo `STATUS-CORE`. Không có mã thì badge đứng ngay sau tiêu đề. Không chuyển badge hoặc mã sang nhóm button. Không tự sinh trạng thái cho đối tượng chưa có trạng thái nghiệp vụ.
- **Nhóm button nằm bên phải header:** thứ tự từ trái sang phải là **Thoát → Lịch sử (nếu có) → các action bổ sung theo quyền/ngữ cảnh → button chính**. **Thoát luôn là button đầu tiên của nhóm và là text button** Core `type="link" color="primary"`; **button chính luôn là button cuối cùng, ngoài cùng bên phải**. Khi không có Lịch sử/action phụ, không giữ slot trống. Thứ tự DOM và thứ tự focus phải khớp thứ tự hiển thị, không chỉ đảo bằng CSS.
- **Loại button theo tác vụ:** giữ `HDR-READ` / `HDR-EDIT` / `CTA-STEP` và quyền của module. Ví dụ Chi tiết thông thường là **Thoát → Lịch sử → Chỉnh sửa** (Chỉnh sửa Primary light); Chỉnh sửa form thường là **Thoát → Lịch sử nếu có → Lưu** (Primary fill, icon `save`); Chỉnh sửa theo bước có thể là **Thoát → Lịch sử → Lưu → Tiếp tục/Trình duyệt** khi luồng có các action này. “Button chính” ở đây xác định vị trí/tác vụ chính, không tự đổi mọi CTA thành fill hoặc tạo thêm hành động chỉ để đủ bố cục.
- Description và Back vẫn theo `HDR-DESCRIPTION` / `HDR-BACK`; mặc định không tạo dòng/ô trống dành cho chúng. Ở màn hẹp hoặc title dài, dùng khả năng co/xuống dòng của layout Core, giữ thứ tự hai nhóm và thứ tự button, không chồng title/badge/action hoặc gây cuộn ngang toàn trang.

**`HDR-SPACING` — loại UI, padding và spacing của header:** đối chiếu pattern Core của `REF-FORM` và header theo mode của `REF-MODE`; tái dùng cấu trúc, không tự vẽ header với bộ CSS riêng.

| Thành phần | Chuẩn từ mã đã code và cách áp dụng |
|---|---|
| Khung header | Pattern `page-header` dựng `.c-page-header.bg-white` → hàng `.p-16.d-flex.align-items-center.w-full.justify-content-between`; **padding 16px cả bốn phía**, một lớp sở hữu padding. Giữ nền/bóng theo Core, không thêm card hoặc wrapper padding thứ hai. |
| Tiêu đề | Utility **`T20M`: 20px, weight 500, line-height 28px** theo Core; không dùng style heading mặc định của trình duyệt làm tăng chiều cao. |
| Title, mã và badge | Nhóm trái căn giữa, **gap 8px** (`gap-8` hoặc token tương đương của đúng bundle); dùng kiểu badge icon + text theo `STATUS-CORE`, không tự dựng chip khác. |
| Nhóm button | Core `sd-button` **size `sm`** theo mẫu; nhóm căn phải/căn giữa, **gap 8px** (`gap-8`; `--space-2` trong bundle mẫu). Không cộng thêm margin từng nút gây khoảng cách đôi; giữ icon, tooltip và trạng thái disabled/loading của Core. |
| Chiều cao và responsive | Chiều cao theo nội dung Core và padding, không ép một chiều cao riêng hoặc reserve description đã ẩn. Kiểm title dài, badge, action xuất hiện/ẩn theo quyền, disabled/loading, đổi mode/bước, dựng lại header, reload và resize. |

Nguồn: pattern page-header, CSS Page Header và utility `p-16` / `gap-8` / `T20M` của Core bundle trang đang nạp; mode theo `REF-MODE`. **Sai khác mẫu cần xử lý khi áp dụng:** template còn tự thêm Back hoặc có style action cũ; chỉ lấy cấu trúc/spacing hợp lệ, bố cục và button theo rule mới. Không coi việc đọc mã là bằng chứng UI đã được kiểm render; khi sửa màn cụ thể phải đo/kiểm theo §10.

**`HDR-DESCRIPTION` — description của page header (BA 2026-10-30):** mặc định **không hiển thị dòng description/subtitle dưới tiêu đề**. Chỉ thêm khi người dùng yêu cầu rõ ràng mô tả trên header của màn hình hoặc phạm vi tương ứng. Áp dụng cho Danh sách, Thêm mới, Chi tiết, Chỉnh sửa và trang theo bước ở mọi module/role.

- Không tự thêm mô tả từ ngữ cảnh, mục đích màn hình, ghi chú dữ liệu demo hoặc chỉ vì mẫu/Core hỗ trợ description.
- Khi chưa có yêu cầu, bỏ cấu hình `data-subtitle`/`description` tương ứng; không render dòng rỗng hoặc giữ margin/padding dành riêng cho description. Khi có yêu cầu, dùng slot/API mô tả hiện có của Core, theo đúng phạm vi người dùng chỉ định.
- Kiểm cả lần mở đầu, đổi mode/tab/bước, dựng lại header và reload: chỉ hiện description tại các màn được yêu cầu; header còn lại không có khoảng trắng của dòng mô tả.

**Vị trí Lịch sử:** ở trang Chi tiết hoặc Chỉnh sửa có hỗ trợ lịch sử, icon Lịch sử luôn nằm **ngay bên phải Thoát**, trước Lưu, Tiếp tục/Trình duyệt hoặc các action khác; không đặt ngoài cùng bên phải.

**`HDR-BACK` — nút Back/Quay lại trên mọi header (BA 2026-10-30):** mặc định **không hiển thị**, kể cả icon mũi tên bên trái title. Chỉ hiện khi người dùng yêu cầu rõ ràng cho màn hình hoặc phạm vi tương ứng. Áp dụng Danh sách, Thêm mới, Chi tiết, Chỉnh sửa và trang theo bước ở mọi module/role. Nếu pattern Core tự thêm nút này, cấu hình để không render và không giữ khoảng trống dành cho nút. Khi được yêu cầu, dùng button/API Core và đích điều hướng đúng ngữ cảnh; giữ nút **Thoát** theo loại trang và confirm theo `NAV-UNSAVED`. Kiểm khi mở, đổi mode/tab/bước, dựng lại header và reload. Quy tắc này không áp cho nút Quay lại trong popup hoặc mũi tên cuộn của sub-step.

Giữ mã bản ghi và badge trạng thái khi đối tượng có các thông tin này; vị trí theo `HDR-LAYOUT`, presentation theo `STATUS-CORE` và mẫu Core. Các hành động nghiệp vụ bổ sung phải có yêu cầu của module; không suy ra quyền hoặc thêm thao tác chỉ từ bộ rule UI.

## 4. Fields, section và layout

<!-- ID: DS-COMP-037 -->
### Component: Form và layout

**`NAV-LIST-PARENT` — điều hướng cha–con trong cùng menu (BA 2026-10-30):** **Danh sách là trang cha và là điểm vào của menu**. Tạo mới/Thêm mới, Chi tiết và Chỉnh sửa là các trang con; không tạo menu riêng cho các trang con ngang hàng với Danh sách.

- Bấm menu mở Danh sách. Từ Danh sách, CTA `HDR-LIST` mở Tạo mới; link Mã hoặc thao tác dòng mở Chi tiết/Chỉnh sửa của đúng bản ghi. Từ Chi tiết có thể mở Chỉnh sửa theo quyền đã có.
- Khi ở trang con, sidebar vẫn active menu cha; breadcrumb nếu có phản ánh cấp Danh sách → trang con theo Core. Tài liệu lồng trong hồ sơ giữ cha gần nhất theo `DOCUMENT-FLOW`.
- Thoát/lưu xong quay về đúng trang cha hoặc ngữ cảnh gọi theo luồng module; giữ bộ lọc, sort và trang dữ liệu theo cơ chế đã có. Áp dụng `NAV-UNSAVED` khi rời trang có thay đổi; CTA Tiếp tục/Trình duyệt trong wizard vẫn theo luồng nghiệp vụ.
- Kiểm menu, active state và đường đi Danh sách → Tạo mới/Chi tiết/Chỉnh sửa → quay về ở từng role có quyền, gồm reload trang con. Quy tắc tổ chức điều hướng không tự thay đổi phân quyền hoặc thêm cơ chế chặn URL trực tiếp.

**`LIST-BODY` — cấu trúc body trang Danh sách (BA 2026-10-30):** body gồm **tối đa ba phần theo thứ tự Scorecard/KPI card → External filter → Table**, không thêm phần nội dung thứ tư. **Scorecard/KPI card là tuỳ chọn**: chỉ có khi module yêu cầu chỉ số; có thì đặt trước External filter, không có thì body bắt đầu bằng External filter. Nhóm nhiều KPI card được tính là một phần; chỉ số/dữ liệu theo yêu cầu module.

- **Table là component độc lập**, không đặt trong `sd-section` hoặc section/card có header riêng, không lồng trong Scorecard hay External filter. Wrapper kỹ thuật phục vụ layout/scroll của Core không tạo thêm phần nội dung hoặc lớp card/padding.
- Cả ba phần dùng đúng component, token, spacing và API của Core UI Kit đang nạp. External filter theo §9; số table theo `TABLE-LIST-SINGLE`; pagination/footer theo `TABLE-PAGINATION` / `TABLE-FOOTER`.
- Toolbar, pagination/footer và trạng thái Loading/Empty/Error thuộc Table, không tách thành phần thứ tư. Không thêm section giới thiệu, ghi chú demo, bảng phụ hoặc banner tổng hợp hồ sơ vào body Danh sách; thông báo bản ghi theo `INFORM-RECORD`.
- Ngoại lệ tab của `TABLE-LIST-SINGLE` chỉ chia nội dung trong phần Table, không tạo phần ngang cấp thứ tư hoặc bọc table trong section. Kiểm cấu trúc khi có dữ liệu, rỗng, đang tải, lỗi, lọc, chuyển tab và resize.

**`COPY-BORROWER` — ngoại lệ thuật ngữ riêng Hợp đồng tín dụng và Phương án tín dụng tại dự án nguồn:** dùng **“Công ty vay”** thay cho **“Pháp nhân”** ở Danh sách, Tạo mới, Chi tiết, Chỉnh sửa và các vùng UI liên quan của mọi role có màn hình tương ứng. Áp dụng cho label/placeholder, cột bảng, bộ lọc và Thiết lập, nhóm nội dung, tiêu chí/nút phân bổ, thông báo validation và nhãn trường trong Lịch sử; giữ phần bổ nghĩa cần thiết như “Công ty vay đứng tên” hoặc “Công ty vay / Bên được cấp”. Không đổi khóa/ID lưu (ví dụ `pn`, `party`, `fields['Pháp nhân']`), giá trị người dùng đã nhập, tên công ty hoặc lịch sử gốc chỉ để đổi wording. Hồ sơ cũ và bản nháp phải tiếp tục đọc/lưu theo cùng logic; nhãn cũ trong lịch sử được đổi khi hiển thị. Phạm vi thuật ngữ này là hai module trên, không tự sửa các danh mục hay module khác.

**`PATTERN-REUSE` — bắt buộc đối chiếu luồng tương tự đã code:** trước khi tạo/sửa UI, tìm và đọc trang, CSS/JS được liên kết của mẫu tương ứng; luồng có step ưu tiên `REF-WIZARD` theo `STEP-PATTERN-REUSE`, các pattern khác dùng nguồn ở §2. Tái dùng **cả loại màn hình, điều hướng, header/action, bố cục field/section, trạng thái và spacing**, không chỉ tên class hay component. Không tự đổi trang con thành popup/drawer hoặc thay cấu trúc đính kèm khi mẫu đã có, trừ khi người dùng yêu cầu khác. Đối chiếu kết quả render ở đúng mode/role trước khi hoàn tất; ghi nguồn mẫu vào memory của module để các lần sau dùng lại mà không cần người dùng nhắc.

**`STEP-PATTERN-REUSE` — mẫu chuẩn cho module/tính năng có step thực hiện (BA 2026-11-02):** khi tạo, sửa hoặc rà soát luồng có step/wizard, **bắt buộc đối chiếu mẫu luồng theo bước đã code của dự án (`REF-WIZARD`)** để đồng bộ **UI component, spacing, padding và logic tương tác**, không chỉ hình thức stepper. Áp dụng mọi module/role có luồng tương ứng, ở Tạo mới, Chi tiết, Chỉnh sửa và xử lý hồ sơ theo bước.

| Phạm vi | Cách áp dụng bắt buộc |
|---|---|
| Đọc nguồn | Đọc trang và CSS/JS liên kết của mẫu ở mode liên quan trước khi dựng; xác định phần tương đồng và cơ chế sẽ tái dùng. Nguồn cụ thể ở §2, cách truy cập/ánh xạ ở §1.3; không chỉ lấy ảnh hoặc markup tĩnh rồi tự viết lại hành vi. |
| Component và cấu trúc | Tái dùng Core UI Kit đúng bundle, helper workflow dùng chung (`REF-WIZARD-SHARED`) và pattern navigation phù hợp: phân biệt **step lớn của workflow** với **bước con nhập liệu/tab nội dung**. Tạo mới/Chỉnh sửa giữ trạng thái bước nhập liệu; Chi tiết dùng tab nội dung tách khỏi thẻ workflow theo mẫu. Header, field, section, bảng, popup và drawer vẫn theo các Rule ID tương ứng; không dựng hệ component riêng cho mỗi module. |
| Spacing và padding | Lấy wrapper, token, khoảng cách step, header/content, section/nhóm field và table từ phần tương ứng của mẫu. Áp dụng `HDR-SPACING`, `LAYOUT-CORE`, `SECTION-HEADER-ICON`, `SECTION-SINGLE`, `NAV-WORKFLOW-SPACING`, `NAV-SUBSTEP` và `TABLE-SECTION-INSET`; chỉ một lớp sở hữu spacing/padding. Hàng bước dài dùng cơ chế cuộn của `REF-SCROLL`, không dùng `flex-wrap: wrap` làm trái `NAV-SUBSTEP`. |
| Logic bước và CTA | Đối chiếu controller bước của `REF-WIZARD`: chọn/chuyển bước, bước được phép truy cập, visited/completed, validation, lưu/checkpoint, dirty/revert, khôi phục dữ liệu và xử lý lỗi lưu. `Tiếp tục`/`Trình duyệt` theo `CTA-STEP`; chỉ đánh dấu hoàn tất khi dữ liệu đạt điều kiện, không mở khoá hoặc chuyển tiếp thành công nếu lưu thất bại. Lưu nháp không đồng nghĩa bước đã hoàn tất. Mũi tên cuộn không đổi bước; handler và bàn phím cùng tuân điều kiện truy cập. |
| Trình duyệt và quay lại | Kiểm toàn hồ sơ trước khi trình theo `SUBMIT-REQUIRED`, gồm dữ liệu và tài liệu bắt buộc của nhánh đang chọn; chỉ chuyển trạng thái sau xác nhận và ghi nhận thành công. Rời luồng có thay đổi theo `NAV-UNSAVED` / `POPUP-UNSAVED-BUTTONS`; phân biệt rời luồng với chuyển bước nội bộ. Mở trang con Tài liệu rồi quay về phải giữ đúng hồ sơ/mode/bước và dữ liệu cha theo `DOCUMENT-FLOW`. |
| Phạm vi nghiệp vụ | Đồng bộ **cơ chế thực hiện**, còn tên/số bước, field, điều kiện bắt buộc, dữ liệu, quyền, trạng thái và người xử lý theo yêu cầu của module đích. Không tự thêm cấp duyệt hoặc sao chép số bước/logic nghiệp vụ của mẫu. Rule chung/yêu cầu mới luôn được ưu tiên so với mã mẫu cũ. |
| Kiểm chứng | Kiểm ở mode/role bị ảnh hưởng: chưa nhập, nhập thiếu/đủ, lưu/chuyển bước, quay lại, sửa về ban đầu, bước bị khoá, lỗi lưu, reload, trang con và resize. Kiểm cả render lẫn thao tác; ghi nguồn, cơ chế tái dùng, sai khác nghiệp vụ và kết quả vào memory/bằng chứng của module. Không chỉ đồng bộ happy path hoặc báo đạt vì đã dùng cùng tên component. |

**`STATUS-CORE` — UI trạng thái phải theo Core và mẫu đã code:** áp dụng mọi module/role, tại Danh sách, Thêm mới, Chỉnh sửa, Chi tiết, header, bảng, tab/step, popup và drawer có hiển thị trạng thái nghiệp vụ.

- **Đọc mẫu trước khi dựng:** đối chiếu cách ánh xạ trạng thái ở `REF-MODE` / `REF-WIZARD` và mapping/API của **đúng bundle Core mà trang đang nạp**. Nhãn nghiệp vụ và mã lưu của module được ánh xạ sang token UI có sẵn; lấy icon/màu từ helper như `sdStatusBadgeAttrs` / `STATUS_MAP` hoặc API tương đương đã được xác minh. Không tự chọn lại icon/màu cho từng trạng thái, sao chép bảng icon/màu vào module hoặc thêm CSS/markup riêng để mô phỏng badge Core.
- **Giữ đúng presentation:** badge trạng thái dùng **icon + text** qua component/API Core theo mẫu tương ứng; icon, font filled/outlined, màu theo token, cỡ chữ/icon, nền và spacing theo Core tại vị trí đó. Nhãn giống nhau chưa đủ để kết luận UI đã khớp. **Bản nháp dùng token `new` — icon `circle`, màu `info` — như mapping của mẫu nguồn; không dùng `draft` / `edit_note` chỉ vì mã nghiệp vụ là draft.** Chờ kiểm tra dùng token `waiting` theo mẫu; các trạng thái khác đối chiếu ý nghĩa và mapping đã có, không suy diễn từ tên mã.
**Riêng nghiệp vụ tại dự án nguồn:** trong Hợp đồng tín dụng và Phương án tín dụng, nhãn trạng thái hiển thị thống nhất là **Bản nháp**; **Nháp** chỉ được giữ làm giá trị tương thích khi đọc dữ liệu cũ. Đổi nhãn khi hiển thị, gồm bảng/bộ lọc/header/form và Lịch sử; không đổi mã lưu, token badge hoặc ghi lại lịch sử cũ.

- **Tách nhãn nghiệp vụ khỏi kiểu hiển thị:** dùng tên trạng thái theo yêu cầu/Product của module, giữ đúng trạng thái thật, quyền và điều kiện chuyển bước. Sửa UI không được tự đổi mã lưu, cập nhật hồ sơ hoặc tạo trạng thái nghiệp vụ mới để khớp một icon. Cùng trạng thái nghiệp vụ trên cùng hồ sơ phải đồng bộ token UI giữa Danh sách, header Chi tiết/Chỉnh sửa và các role; khác biệt theo ngữ cảnh phải có yêu cầu rõ ràng.
- **Không sao chép sai khác của legacy:** khi mẫu cũ dùng bundle/palette khác, dùng token/component của Core hiện hành mà trang đích đang nạp; không hardcode RGB, đổi theme hoặc vá Core chỉ để bắt chước màu của bundle legacy. Ghi rõ khác biệt nguồn trong bằng chứng, không báo khớp tuyệt đối khi chưa đối chiếu. Nếu chưa có mapping phù hợp và ý nghĩa trạng thái còn mơ hồ, làm rõ yêu cầu thay vì tự tạo kiểu mới.
- **Kiểm render trước khi báo hoàn tất:** đối chiếu UI thực tế với mẫu cho **từng trạng thái trong phạm vi sửa**, ở các mode/role và vị trí bị ảnh hưởng; kiểm glyph/font, màu, icon + text và spacing, cả sau dựng lại, đổi trạng thái, lọc/sort/phân trang hoặc reload khi có các thao tác đó. Chuẩn bị fixture riêng cho trạng thái chưa xuất hiện trong dữ liệu mẫu, không ghi trạng thái giả vào hồ sơ thật. Ghi nguồn mẫu, trạng thái đã kiểm và kết quả vào memory/bằng chứng hiện có; nêu rõ phần chưa kiểm chứng. Không chỉ kiểm nhãn, số badge hoặc logic chuyển trạng thái rồi kết luận đã đồng nhất.

Nguồn đối chiếu: mapping trạng thái của mẫu `REF-MODE` / `REF-WIZARD` và `sd-badge` / `STATUS_MAP` (hoặc API tương đương) của Core bundle trang đang nạp. Các nguồn này hướng dẫn cách dùng; khi áp dụng vẫn phải kiểm đúng bundle của trang đích.

**`DOCUMENT-ADD` — Thêm mới từ bước Tài liệu:** áp dụng cho module có bước/quản lý Tài liệu theo pattern này; dùng trang con Tài liệu trong `REF-DOCUMENT` làm mẫu UI/tương tác. Không tự thêm bước Tài liệu cho module chưa có yêu cầu.

| Thành phần | Hành vi / bố cục bắt buộc |
|---|---|
| Điểm mở | Nút Thêm mới ở header bảng Tài liệu mở **trang con riêng**, không phải popup/drawer và không có stepper của hồ sơ cha. |
| Header | Title **Thêm mới tài liệu**, Thoát dạng text/link và Lưu dạng Primary fill có icon `save` bên trái; áp dụng `HDR-ADD`, `CTA-DIRTY`. |
| Nội dung | `content-zone` → `form-page-wrapper` → một section **Thông tin chung**, luôn mở theo `SECTION-SINGLE`. Cách dựng ở `REF-DOCUMENT`: `noPaddingBody` và một wrapper `px-16 pt-12 pb-16`; không cộng padding nhiều lớp. |
| Field | **Loại tài liệu** và **Đính kèm** đều bắt buộc, cùng một hàng, mỗi field chiếm nửa lưới 4 cột. Đính kèm là input có placeholder “Chọn file hoặc dán đường dẫn”, bọc `.sd-input-action`; icon `attach_file` nằm **trong suffix của field** qua `.sd-input-action-icon` (Core `sd-button type="link" color="secondary" size="sm"`), không đặt nút Primary light rời ngoài ô. Không tách thêm field đường dẫn và section/dropzone upload bên dưới. |
| Điều hướng / dữ liệu | Thoát hoặc lưu xong trở lại đúng hồ sơ, mode và bước Tài liệu. Giữ dữ liệu hồ sơ đang nhập, không mở khóa bước hoặc tự trình duyệt. Lưu tài liệu và lưu hồ sơ theo cơ chế của module; lỗi lưu phải giữ form và báo đúng kết quả. |
| Trạng thái | Lưu ban đầu disabled, đổi giá trị mới enable; kiểm tra bắt buộc và tệp/đường dẫn; hủy chọn tệp không mất dữ liệu cũ. Thoát/sidebar khi có thay đổi dùng `NAV-UNSAVED`. Không cấp thao tác thêm cho role/mode chỉ xem. |
| Kiểm tra | So với mẫu ở cả trang mở từ Thêm mới và Chỉnh sửa; kiểm tra chưa nhập, nhập/chọn tệp, đường dẫn, lỗi lưu, Thoát/hủy và quay lại; không tràn ngang khi viewport hẹp. |

**`DOCUMENT-FLOW` — toàn bộ luồng của các trang có step Tài liệu:** áp dụng cùng `DOCUMENT-ADD`, `FIELD-MODE`, `CTA-DIRTY`, `NAV-UNSAVED`, `SECTION-SINGLE` và các rule table, tham chiếu luồng quản lý tài liệu `REF-DOCUMENT`. Đối chiếu cả trang lẫn logic; không chỉ dựng bảng hoặc làm riêng trang Thêm mới.

| Thành phần | Quy tắc áp dụng |
|---|---|
| Các màn hình | Có **trang con riêng** Thêm mới, Chi tiết và Chỉnh sửa, không thay bằng popup/drawer. Không có stepper của hồ sơ cha; một section Thông tin chung luôn mở. Sidebar giữ active module cha. |
| Thêm mới / Chỉnh sửa | Loại tài liệu và Đính kèm bắt buộc, cùng hàng. Cùng cấu trúc input + suffix icon của `DOCUMENT-ADD` cho chọn/thay tệp hoặc dán đường dẫn; không thêm field đường dẫn hay dropzone riêng. Lưu có icon `save`, disabled khi chưa thay đổi, trở về disabled khi hoàn nguyên dữ liệu. |
| Chi tiết | Header có Thoát dạng text, mã chứng từ và badge tình trạng; Chỉnh sửa Primary light khi được phép. Toàn bộ field là **view**, gồm Loại tài liệu, Đính kèm, Được tải bởi, Thời gian tải lên. Không để select/editor/field disabled hoặc nút chọn tệp trong field view. |
| Mở và quay lại | Menu dòng mở Xem chi tiết / Chỉnh sửa. Lưu hoặc Thoát quay lại đúng hồ sơ, mode và bước Tài liệu. Chuyển trang con, reload và quay lại giữ các thay đổi đang nhập của hồ sơ cha theo cơ chế của module; không tự trình duyệt hoặc mở khóa bước. |
| Thao tác Xóa | Tài liệu **người dùng thêm** có Xóa trong menu dòng; xác nhận trước khi xóa cả dòng. **Ví dụ wording cho đối tượng chứng từ:** “Xác nhận xoá chứng từ”, “Bạn có chắc chắn muốn xoá chứng từ này?”, Quay lại → Xác nhận; với đối tượng khác, thay tên đối tượng theo yêu cầu dự án. **Giao diện bắt buộc dùng `sd-modal` của Core UI Kit** và slot/API công khai; header/body/footer, overlay, kích thước, spacing, focus và hành vi đóng theo Core. Không sao chép khung legacy `.modal-overlay`/`.modal-sm` 400px, không tự dựng CSS/z-index/focus thay component. Quay lại/Đóng/Escape giữ nguyên dữ liệu; chỉ Xác nhận với lý do hợp lệ theo `POPUP-REASON-REQUIRED` mới xóa cả dòng. Không xóa tài liệu mẫu/bắt buộc bằng lối này; Chi tiết / role chỉ xem không có thêm/sửa/xóa. Handler cũng kiểm quyền và loại dòng; kiểm popup phủ trên header/cột sticky. |
| File và URL trong bảng | File có icon `attach_file`, URL có `open_in_new`; bấm file tải tệp, bấm URL mở tab mới. Dòng chưa có đính kèm hiển thị trống theo mẫu, không có link giả. File mẫu chưa có bytes phải thông báo đúng trạng thái mô phỏng; không tạo nội dung giả. Mã chứng từ dùng hyperlink regular vào Chi tiết theo rule cột Mã hiện hành. |
| Tình trạng và metadata | Có đính kèm → Đã đủ, thiếu → Cần bổ sung, badge icon + text. Khi thay tệp/URL, cập nhật người tải và thời gian; chỉnh sửa giữ mã, cờ tài liệu mẫu/người dùng và liên kết công việc. |
| Lưu / lỗi / thoát | Giữ dữ liệu khi validation, đọc tệp hoặc storage lỗi; không thông báo thành công khi chưa ghi được. Rời trang nhập/sửa có thay đổi dùng confirm. Quyền chỉnh sửa, lưu hồ sơ và lịch sử tiếp tục theo luồng module; không sửa tài liệu qua hồ sơ chỉ xem hoặc ghi đè phiên đã thay đổi. |
| Bảng và kiểm tra | Table giữ section/padding theo mẫu, pagination sát nội dung, footer đứng yên khi cuộn ngang. Kiểm CRUD thật, hủy/xác nhận xóa, chuyển trang/reload, dirty/revert, lỗi lưu, tài liệu mẫu/người dùng và đúng mode/role; xem ảnh render ở màn hẹp trước khi hoàn tất. |

Nguồn đối chiếu: các trang con Tài liệu và controller bảng Tài liệu của mẫu `REF-DOCUMENT`. Giữ yêu cầu mới của rule chung khi copy/field mode trong mẫu còn khác.

**`FIELD-MODE` — trạng thái field:**

| Loại trang | Field được nhập/sửa | Field chỉ xem, tự tính, lấy từ nguồn hoặc bị khóa |
|---|---|---|
| Thêm mới | Field nhập liệu của Core, enable theo điều kiện nghiệp vụ. | **Field disabled**, vẫn có khung field. Không dùng `viewed` / `sd-view` hoặc cặp nhãn–giá trị rời cho field trong form. |
| Chi tiết | Hiển thị bằng **field view** của Core: `viewed` hoặc `sd-view`, gồm cả field tự tính/ngày. | Field view; không để editor/datepicker bị disable thay cho chế độ xem. |
| Chỉnh sửa | Field enable để sửa phần được phép. | **Field disabled**, có khung field; không dùng field view. |

Ví dụ: mã bản ghi, giá trị lấy từ nguồn và ngày tự tính ở Thêm mới/Chỉnh sửa phải là field disabled. Ở Chi tiết, cùng thông tin dùng field view. Trong Core, `viewed` có thể quyết định presentation trước `disabled`; không ghép `viewed disabled` để mô phỏng field khóa trong form nhập/sửa. Nếu form có metadata Người tạo/Ngày tạo thì cũng áp dụng quy tắc mode này. Quy tắc field không biến bảng, badge hay timeline thành ô nhập liệu.

Ở Chi tiết, áp dụng `FIELD-MODE` cho **tất cả field ở mọi tab/sub-step**, gồm select liên kết, field phụ thuộc và field tự tính (ví dụ đối tượng liên kết, mục đích hoặc đơn vị phụ trách). Bộ dựng field dùng chung phải ưu tiên mode xem; không giữ cờ riêng khiến một field vẫn thành editor/disabled. Kiểm cả hình thức render và hành vi: không có ô nhập/select khả dụng, không đổi dữ liệu khi xem; Thêm mới/Chỉnh sửa vẫn giữ editor và field disabled theo bảng trên.

**`SELECT-REAL-OPTIONS` — select chỉ chứa lựa chọn có giá trị thật:** không đưa option giả như “-- Không …”, “— Không gắn”, “-- Chọn …”, chuỗi gạch ngang hoặc item có ID rỗng vào danh sách chọn của form, kể cả field trong bảng nhập liệu/popup và khi dựng lại theo field phụ thuộc. Trạng thái chưa chọn dùng value rỗng và placeholder của Core; không tự chọn bản ghi thay thế khi bỏ option giả. Giữ lựa chọn nghiệp vụ có nghĩa thực như Có/Không, Không phân bổ, Hạn mức không quay vòng; không xoá chỉ vì nhãn chứa chữ “không”. Áp dụng cùng `EF-REAL-OPTIONS` cho external filter; giữ nguyên dữ liệu bản ghi và nội dung lịch sử đã lưu.

**`LAYOUT-CORE` — layout, spacing và padding:** dùng cấu trúc Core minh hoạ ở `REF-LAYOUT`: `sd-section` → `.form-sub-group` (khi có nhãn nhóm) → `.form-sub-group-content` → `.form-grid-*` → `.form-field-group`. Chọn số cột/span theo nội dung của mẫu tương ứng, không bắt mọi section có cùng số cột.

| Vị trí | Chuẩn lấy từ mẫu đã code |
|---|---|
| Header và content | Header Chi tiết/Chỉnh sửa theo `HDR-LAYOUT` / `HDR-SPACING`; giữ alignment, padding và khoảng cách action của Core. Form thường đối chiếu `REF-FORM`; trang theo bước đối chiếu `REF-WIZARD`. |
| Section | Icon trước title mặc định ẩn theo `SECTION-HEADER-ICON`; giữ padding body, header và khoảng cách giữa các section của mẫu tương ứng; dùng token/utility hiện có. Không bọc thêm card/padding làm tăng khoảng cách hai lần. |
| Lưới field | Khoảng cách giữa các ô field liền kề là **24px cả ngang và dọc**, theo token `var(--space-6)` của bundle đang dùng. `.form-grid-2` / `.form-grid-4` dùng token này cho cả row gap và column gap; không cộng thêm khoảng trắng từ wrapper, margin hoặc reserve lỗi/hint rỗng. Phần `padding-top` 4px bên trong host field của Core (chừa chỗ cho nhãn nổi) thuộc component, không tính vào khoảng cách này. |
| Nhóm con | `.form-sub-group` có cột nhãn **160px**, gap `var(--space-4)`; giữa các nhóm kế tiếp có margin/padding `var(--space-5)` và divider theo Core. Khi không có nhãn nhóm, đặt form grid trực tiếp trong section. |
| Nhãn nổi, lỗi và hint | Nhãn nổi phải hiển thị đầy đủ, không cắt hoặc chồng nội dung. Khi không có lỗi/hint, không giữ vùng reserve rỗng làm tăng spacing 24px. Khi có lỗi/hint thật, giữ đầy đủ nội dung và vùng hiển thị theo Core; khi hết nội dung, bỏ phần reserve rỗng để trở lại spacing chuẩn. |
| Popup / drawer | Kế thừa cấu trúc và spacing ở §7–8. Không vẽ lại nội dung bên trong component Core hoặc hardcode CSS để che sai lệch bố cục. |

**Cách áp dụng và đo `LAYOUT-CORE` — spacing field (BA 2026-10-30):** áp dụng cho lưới field của form trong Thêm mới, Chỉnh sửa, Chi tiết, tab/bước, popup và drawer của mọi module/role.

- Chỉ một lớp layout sở hữu khoảng cách 24px. Đối chiếu padding/margin của wrapper, host field và vùng lỗi/hint để không cộng dồn; dùng cấu hình/utility Core hoặc pattern đã có. Không giảm grid gap hay dùng margin âm để bù khoảng trắng thừa.
- Khi không có lỗi/hint thật, đo **giữa các ô field của lưới** (host field / `.form-field-group`), cả ngang và dọc; với field view, đo giữa các khối field đang render. Viền khung field có thể thấp hơn mép ô 4px vì Core chừa chỗ cho nhãn nổi, nên đo từ viền khung sang viền khung theo chiều dọc ra 28px là đúng token, không phải lỗi; không sửa CSS nội bộ của Core để bù (cập nhật 2026-11-02). Chỉ kiểm `gap: 24px` trong CSS là chưa đủ: vẫn đo bản render để phát hiện wrapper, margin hoặc reserve rỗng cộng thêm. Nếu token của bundle đang dùng chưa quy đổi thành 24px, ghi nhận sai lệch và đối chiếu bundle trước khi áp dụng.
- Không để wrapper, margin hoặc reserve lỗi/hint rỗng cộng thêm vào khoảng cách 24px giữa các ô (ví dụ thành 44px/48px). Giữ nhãn nổi và lỗi thật; không dùng ẩn lỗi hoặc cắt nội dung để đạt số đo.
- Kiểm field trống/có giá trị, enabled/disabled/view, sau validation và sửa hết lỗi, đổi tab/bước, dựng lại form, reload và resize. Với lỗi/hint thật, vùng nội dung có thể tăng theo Core; khi hết lỗi/hint phải trở lại khoảng cách chuẩn. Ghi số đo thực tế, mode và nguồn mẫu vào bằng chứng của phần đang sửa.

Khi thay layout, kiểm cả trạng thái có/không giá trị, field disabled/view, label dài, lỗi/hint và section thu gọn. `REF-FORM` minh họa việc dùng `formGroup` và cùng renderer theo mode, không phải mẫu để sao chép số lượng field hay logic nghiệp vụ sang module khác.

**`SECTION-HEADER-ICON` — icon bên trái tiêu đề section (BA 2026-11-02):** mọi header section **mặc định không hiện icon trước tiêu đề**. Chỉ thêm khi người dùng yêu cầu rõ ràng cho section hoặc phạm vi tương ứng; không tự suy icon từ nội dung hay sao chép icon của mẫu cũ. Áp dụng mọi module/role, loại trang và section trong tab/bước/popup/drawer. **Ngoại lệ (BA 2026-11-02): header External filter giữ icon `filter_alt` trước tiêu đề “Bộ lọc”** như pattern filter-bar của Core; không thêm icon khác.

- Với `sd-section`, mặc định không truyền thuộc tính `icon` và không chèn icon trang trí qua slot/renderer riêng. Không render icon rỗng hoặc giữ khoảng trống, margin dành cho icon; title bắt đầu ở mép nội dung trái của header.
- **Padding theo Core đã code:** header `px-16 py-8` (**16px ngang, 8px dọc**), tiêu đề `T16M` (**16px, weight 500, line-height 24px**), body mặc định `p-16`; `noPaddingBody` tiếp tục theo mẫu và `LAYOUT-CORE` / `TABLE-SECTION-INSET`. Bỏ icon không làm đổi padding header/body, không tự thêm chiều cao tối thiểu hoặc padding để bù icon đã bỏ. Khi được yêu cầu hiện icon, dùng API `icon`/`iconColor` của Core; mẫu dùng icon 24px và `mr-8`, chỉ một lớp tạo khoảng cách 8px tới title.
- Quy tắc này chỉ điều khiển **icon minh hoạ đứng trước tiêu đề**; giữ icon chức năng bên phải, gồm reset/setting/arrow của `EF-HEADER`. Mũi tên thu gọn vẫn theo `SECTION-SINGLE`, không tự ẩn chức năng của nhóm nhiều section.
- Áp dụng cả renderer động; kiểm lần mở đầu, đổi tab/bước/mode, dựng lại và reload. Khi không yêu cầu icon, không có icon hoặc khoảng trống trước title; khi có yêu cầu, chỉ section đúng phạm vi mới hiện.

Nguồn: `SdSection`, CSS `c-section-header` và utility `px-16` / `py-8` / `T16M` của Core bundle trang đang nạp. `SdSection` chỉ dựng icon khi được truyền; dùng đúng API và bundle trang đích, không sửa CSS nội bộ để che icon.

**`SECTION-SINGLE` — trang chỉ có một section:** nếu trang chỉ có **một section nội dung**, section luôn mở và **không hiện icon mũi tên thu gọn/mở rộng**. Với trang có tab hoặc sub-step, xét số section trong tab/bước đang hiển thị. Áp dụng cho mọi module/role và mode Thêm mới, Chi tiết, Chỉnh sửa. Cấu hình section không cho thu gọn bằng API Core của bundle đang dùng; không chỉ ẩn icon bằng CSS nhưng vẫn để header thu gọn nội dung.

Đếm section nội dung trong đúng tab/bước, **không cộng section bọc stepper/thanh điều hướng hoặc nội dung của tab khác**. Renderer tạo section động phải áp dụng quy tắc trước khi Core khởi tạo, gồm sau chọn quy trình, đổi dữ liệu hoặc dựng lại bước; không phụ thuộc việc từng chỗ gọi nhớ truyền cờ không thu gọn. Kiểm DOM và bấm header thật: không có `collapsable`/`collapsible`/`collapsed`, không có `.c-collapse-toggle`, nội dung vẫn mở. Mũi tên của accordion công việc bên trong giữ chức năng riêng. Khi có nhiều section, giữ cách thu gọn theo mẫu đang áp dụng. Mẫu xử lý renderer: bộ dựng panel/section của `REF-WIZARD`.

**`ICON-DISABLED` — icon không khả dụng:** icon/button chỉ có icon khi disabled **không có nền xám, ô vuông, chip, viền hoặc shadow được thêm bên ngoài**. Giữ nền trong suốt và màu/trạng thái disabled của Core; vẫn khóa thao tác và giữ nhãn truy cập. Áp dụng toàn dự án, mọi module/role, gồm mũi tên trái/phải của sub-step, icon toolbar và các vùng UI khác. Kiểm cả hover/focus và khi đổi trạng thái enable/disable; không áp nền disabled chung của CTA có chữ sang nút chỉ có icon. Đồng bộ ở bản Core dùng chung và các bundle thực sự đang được dự án dùng; `loans-kit` / `catalog-kit` là tên bundle tại dự án nguồn, không bắt buộc tạo ở dự án khác.

**`NAV-WORKFLOW` — step lớn:** dùng component `sd-stepper` / `sd-step` của Core UI Kit, tái dùng wrapper workflow của `REF-WIZARD-SHARED` theo `STEP-PATTERN-REUSE` và `NAV-WORKFLOW-SPACING`; bộ dựng workflow của `REF-WIZARD-SHARED` là nguồn đối chiếu cách dùng component Core. Giữ nguyên hình tròn, đường nối, typography, màu và khoảng cách của component; không tự dựng `.tr-step-dot` hoặc CSS thay hình thức stepper. Cập nhật trạng thái qua API công khai (`selectedIndex`, `completed`, `icon`). Số chặng và người xử lý lấy theo module đích; ví dụ mẫu tại dự án nguồn có hai hoặc ba chặng, không ấn định số bước cho dự án khác. Step lớn phản ánh workflow, không thay đổi theo tab nội dung và không cho bấm để bỏ qua luồng xử lý. Tên người/vai trò dùng dữ liệu của dự án đích; dữ liệu demo phải được nhận diện là minh hoạ. Chi tiết chỉ có hàng người xử lý khi mẫu đối chiếu hoặc yêu cầu module có nhóm này; không tự thêm nhóm PIC/tên/vai trò dưới stepper. **Ghi chú riêng tại dự án nguồn:** Chi tiết Hợp đồng tín dụng chỉ có step lớn, không có nhóm PIC bổ sung (BA 2026-10-27). Áp dụng cho Thêm mới, Chi tiết, Chỉnh sửa và các role được hỗ trợ.

**`NAV-WORKFLOW-SPACING` — khoảng cách step lớn:** áp dụng mọi UI có stepper workflow, mọi module/role và mode Thêm mới, Chi tiết, Chỉnh sửa. Các step giữ mật độ gần nhau theo **`REF-WIZARD-SHARED`**; khung stepper **căn giữa và có độ rộng phù hợp số bước**, không giãn các bước để lấp toàn bộ chiều ngang trang hoặc dùng khung ba bước cho hai bước khiến đường nối quá dài.

- Mẫu dùng chung hiện tại: **2 bước** dùng khung `calc(var(--space-24) * 5)` = **480px**; **3 bước** dùng `calc(var(--space-24) * 8)` = **768px**. Cả hai có `max-width: 100%` để co theo vùng chứa. Với số bước khác, đối chiếu mật độ mẫu và chọn khung bằng token phù hợp.
- Chỉ điều chỉnh **wrapper layout của trang** theo số bước; giữ nguyên component Core, hình tròn, đường nối, label và trạng thái theo `NAV-WORKFLOW`. Khi có tên/vai trò người xử lý theo yêu cầu của luồng, căn theo tâm step tương ứng; không tự thêm hàng này vào Chi tiết.
- Kiểm render ở các mode/role được hỗ trợ và khi resize: khoảng cách không bị giãn xa, nhãn/caption không chồng nhau; caption giữ căn đúng khi xuống dòng. Giữ logic và số chặng của từng module.

Nguồn áp dụng: wrapper CSS và bộ dựng workflow của `REF-WIZARD-SHARED`, navigation của `REF-WIZARD`.

**`NAV-SUBSTEP` — hàng bước con:** áp dụng cho trang theo bước ở các mode Thêm mới, Chi tiết và Chỉnh sửa; tái dùng navigation `REF-WIZARD` theo `STEP-PATTERN-REUSE`, cơ chế cuộn ngang theo `REF-SCROLL`.

| Trạng thái / thao tác | Hành vi bắt buộc |
|---|---|
| Hàng bước con | Luôn giữ **một dòng**, không xuống dòng. Khi dài hơn vùng hiển thị, cuộn ngang bên trong hàng; không làm toàn trang tràn ngang. |
| Nội dung tràn | Hiện hai button Core **mũi tên trái/phải** ở hai đầu, giữ khung cuộn ở giữa; ẩn scrollbar theo `REF-SCROLL`. |
| Đầu / cuối hàng | Disable mũi tên trái khi ở đầu, mũi tên phải khi ở cuối. |
| Đủ chỗ / resize | Ẩn cả hai mũi tên khi hàng vừa chỗ; hiện lại khi viewport hoặc nội dung thay đổi làm hàng tràn. |
| Đổi bước / resize | Tự cuộn để bước đang active nằm trong vùng nhìn thấy. |
| Bấm mũi tên | Chỉ cuộn để xem các bước trước/sau; không tự chọn bước, lưu dữ liệu hoặc mở khóa bước chưa được phép truy cập. Giữ logic lưu bước và điều kiện chuyển bước của luồng. |
| Bàn phím / trợ năng | Button có nhãn truy cập rõ nghĩa như “Xem các bước trước” / “Xem các bước sau”; giữ điều hướng bàn phím và trạng thái khóa của stepper Core. |

**Bố cục Chi tiết theo bước — mẫu `REF-WIZARD-SHARED` / `REF-SCROLL`:** thẻ trắng chứa step lớn; các tab nội dung tách khỏi thẻ, căn trái trên nền trang. Chỉ giữ hàng người xử lý khi luồng có yêu cầu; không tự thêm nhóm PIC dưới stepper. Ghi chú riêng tại dự án nguồn: Chi tiết Hợp đồng tín dụng không có nhóm PIC/tên/vai trò bổ sung. Tab Chi tiết dùng pattern tab button của mẫu dùng chung, tên nội dung không có số thứ tự hoặc icon tiến độ; active có underline màu primary đầy đủ. Không đổi header nội bộ của `sd-stepper` thành tab bằng CSS vì stylesheet component có thể ghi đè màu chữ/underline. Step lớn trong thẻ vẫn theo `NAV-WORKFLOW` của Kit. Khi cuộn trang, hàng tab ghim sát đầu vùng content và hiện nền trắng tràn chiều ngang, khi chưa ghim giữ nền trong suốt. Khi luồng có hàng người xử lý, hiển thị tên trên, vai trò/chức danh dưới, icon trạng thái filled và tooltip; tràn ngang thì cuộn bằng mũi tên. Số chặng/người, quyền và trạng thái lấy theo module, không sao chép thêm cấp duyệt chỉ để giống mẫu. Thêm mới/Chỉnh sửa giữ mẫu theo bước đang áp dụng. Nguồn: trang Chi tiết của `REF-WIZARD`, bộ dựng tab Chi tiết của `REF-WIZARD-SHARED` và navigation/CSS của `REF-SCROLL`.

**`NAV-SUBSTEP-ICON` — icon trong bước con:** **bắt buộc dùng icon filled (đặc) cho mọi UI có sub-step**, đồng bộ `REF-WIZARD` và `REF-SCROLL`. Áp dụng toàn dự án, mọi module/role, trang hoặc vùng UI có bước con (gồm tab, section, popup, drawer), ở các mode Thêm mới, Chi tiết, Chỉnh sửa và xử lý công việc có hỗ trợ. Giữ trạng thái, màu và điều kiện hiển thị theo luồng hiện có.

| Trạng thái bước con | Icon theo mẫu đã code |
|---|---|
| Hoàn tất | `check_circle` dạng filled, font `material-icons`. |
| Đang xử lý / lưu nháp | `access_time_filled` dạng filled; mẫu hiện dùng glyph này trong font `material-icons-outlined`. |
| Từ chối | `cancel` dạng filled, font `material-icons`. |

Renderer phải chọn đúng bộ font theo icon/trạng thái, kể cả sau chuyển bước, lưu, mở Chi tiết/Chỉnh sửa hoặc reload. Cụ thể, `check_circle` và `cancel` dùng `material-icons`; không gán chung `material-icons-outlined` cho mọi icon của sub-step.

Kiểm tra **hình dạng glyph thực tế**, không chỉ tên class font: `access_time_filled` vẫn là icon đặc dù được nạp từ bộ Outlined trong mẫu. Không thay bằng glyph viền hoặc tự thêm icon cho bước mà luồng hiện tại chưa hiển thị icon. Nguồn đối chiếu: renderer icon bước con của `REF-WIZARD` / `REF-SCROLL`.

## 5. CTA và thay đổi chưa lưu

<!-- ID: DS-COMP-038 -->
### Component: CTA và bảo vệ điều hướng

**`BTN-SAVE-ICON` — icon nút Lưu theo vị trí:** áp dụng mọi module/role. Ở header, nội dung trang, bảng và drawer, các nút thực hiện lưu như **Lưu**, **Lưu nháp**, **Lưu & thoát**, **Lưu & chuyển bước** dùng API Core `prefixIcon="save"`; giữ icon cả khi nút disabled hoặc được dựng/cập nhật động. **Ngoại lệ popup (BA 2026-10-27): các nút Lưu/Lưu nháp và biến thể lưu trong popup chỉ có chữ, không có icon bên trái; không chuyển icon sang bên phải.** Áp dụng cả popup chuyển bước, thông tin chưa hoàn tất và form popup (popup thoát có thay đổi không có nút lưu theo `POPUP-UNSAVED-BUTTONS`). Giữ label, style, trạng thái và hành vi lưu theo ngữ cảnh; không thêm icon `save` cho nút hủy thay đổi, Tiếp tục hoặc Trình duyệt. Kiểm bản render ở đúng vị trí, kể cả popup mở lại hoặc dựng động.

| Rule ID | Điều kiện | Hành vi bắt buộc |
|---|---|---|
| `CTA-DIRTY` | Trang Thêm mới/Chỉnh sửa **thông thường**, chưa khác dữ liệu ban đầu/default đã nạp | CTA disabled ngay khi khởi tạo. Focus, mở dropdown, mở Lịch sử hoặc xem dữ liệu không làm CTA enable. |
| `CTA-DIRTY` | Có thay đổi dữ liệu thực sự | Cho phép enable CTA khi các điều kiện hợp lệ của form được đáp ứng. Nếu sửa lại đúng bản ban đầu thì CTA disabled trở lại. Giữ validation và trạng thái đang lưu của module. |
| `CTA-STEP` | Trang dạng step/wizard | **Không áp quy tắc “chưa sửa thì disable CTA” máy móc cho CTA điều hướng/hoàn tất bước**. Theo `STEP-PATTERN-REUSE`, đối chiếu mẫu `REF-WIZARD`: CTA, quyền chuyển bước và hoàn tất dựa trên trạng thái của bước/luồng. Header **Thêm mới không có nút Lưu nháp riêng**. Giữ cơ chế lưu nháp khi Tiếp tục/chuyển bước và trong popup chuyển bước theo luồng; popup thoát luồng khi có thay đổi theo `POPUP-UNSAVED-BUTTONS`; nút **Lưu** của **Chỉnh sửa** theo dirty/save của mẫu wizard tương ứng. **Nút “Trình duyệt” chỉ có chữ, không có prefix/suffix icon**, theo mẫu `REF-WIZARD`; khi trở lại “Tiếp tục” khôi phục mũi tên của mẫu. **Bước cuối của luồng có hành động trình duyệt giữ nhãn “Trình duyệt” kể cả còn bước chưa hoàn tất** (mẫu nguồn đặt bước Tài liệu cuối); khi bấm phải kiểm bước và chứng từ theo contract của module, thiếu thì hiện popup liệt kê bước cần bổ sung, đủ thì mở popup xác nhận chuyển sang bước xử lý tiếp theo. Chưa xác nhận hoặc kiểm tra không đạt thì không trình hồ sơ. |
| `NAV-UNSAVED` | Form Thêm mới/Chỉnh sửa có thay đổi chưa lưu và người dùng bấm Thoát | Mở popup confirm theo §7 `POPUP-UNSAVED-BUTTONS` trước khi rời trang: chỉ “Kiểm tra lại” (button chính) và “Thoát & hủy thay đổi” (text button). Chọn kiểm tra lại giữ nguyên dữ liệu; chọn thoát mới bỏ thay đổi chưa lưu và rời đúng đích. |
| `NAV-UNSAVED` | Chưa có thay đổi hoặc đã lưu thành công | Thoát theo điều hướng bình thường; không hiện confirm thay đổi chưa lưu. Với step, kiểm dữ liệu chưa lưu của toàn luồng theo guard của mẫu wizard, không chỉ tab đang mở. |

Mẫu form thường (`REF-FORM`): so sánh dữ liệu hiện tại với bản ban đầu để bật/tắt Lưu và chặn điều hướng khi có thay đổi. Mẫu step: `REF-WIZARD` theo `STEP-PATTERN-REUSE`. Dirty state phải phản ánh thay đổi dữ liệu nghiệp vụ, không phải mọi sự kiện giao diện.

**`SUBMIT-REQUIRED` — dữ liệu bắt buộc trước khi bàn giao:** áp dụng luồng có bước bàn giao/xác nhận/phê duyệt. Người tạo lập (Maker theo §1.2) chỉ được Trình duyệt khi toàn bộ field bắt buộc theo loại đối tượng/nhánh nghiệp vụ đang chọn, dữ liệu bảng bắt buộc, quy trình và tài liệu bắt buộc đã hợp lệ. Kiểm lại toàn hồ sơ tại giao diện và lệnh lưu/chuyển trạng thái; không chỉ dựa vào dấu hoàn tất bước, nút disabled hoặc kiểm tra riêng bước cuối. Thiếu thì giữ trạng thái đang soạn thảo (Nháp trong mẫu nguồn), hiện popup hướng dẫn bổ sung theo `CTA-STEP`, giữ dữ liệu đã nhập và không phát Notify thành công. Người kiểm tra/phê duyệt (Checker/Approver theo §1.2) chỉ nhận hồ sơ đầy đủ; lệnh Nhận việc/Xác nhận/Phê duyệt cũng phải chống bỏ qua validation và phiên bản cũ. Dữ liệu demo ở các chặng xử lý phải đầy đủ như hồ sơ tạo lập hợp lệ. Không tự hạ hồ sơ đã trình duyệt về Nháp hoặc phát sinh Inform “hồ sơ cũ chưa đủ thông tin” khi mở trang. Chuẩn hoá các bản demo cũ được nhận diện để hồ sơ ở bước kiểm tra/phê duyệt đầy đủ như một lần trình hợp lệ; giữ dữ liệu thực và các quyết định của người dùng. Dữ liệu bất hợp lệ bị chặn tại lệnh trình/nhận/xác nhận/phê duyệt, không đổi trạng thái chỉ vì đọc, không tự điền dữ liệu tài chính cho hồ sơ không phải demo và không cho duyệt vượt. Chuyển đổi schema cũ chỉ dùng dữ liệu có thể xác định chắc chắn (ví dụ nghiệp vụ tiền tệ riêng tại dự án nguồn: VND có tỷ giá 1), không suy tỷ giá ngoại tệ hoặc phục hồi field người dùng chủ động xoá. Không hồi tố đổi trạng thái hồ sơ đã hoàn tất nghiệp vụ chỉ vì thay schema UI. Inform cần sửa chỉ dành cho người có quyền sửa/cần xử lý (Maker trong mẫu nguồn) tại vị trí `INFORM-RECORD`.

## 6. Notify và Inform

<!-- ID: DS-COMP-039 -->
### Component: Notify / Inform

- **`COPY-NOTIFY`:** **bắt buộc hiện Notify thành công của Core sau mỗi thao tác nghiệp vụ do người dùng thực hiện đã hoàn tất thành công**, như thêm/lưu/lưu nháp, trình duyệt, nhận việc, xác nhận/kích hoạt, trả về hoặc xoá. Bỏ Inform báo thành công **không đồng nghĩa bỏ Notify sau thao tác**. Mô tả ngắn **tác vụ chính** và loại thông tin; không liệt kê từng item, từng trường, mã/tên bản ghi hoặc toàn bộ dữ liệu vừa xử lý. Chỉ báo sau khi thao tác đã ghi nhận thành công đầy đủ; lỗi validation/ghi dữ liệu/hoàn tác thì không được báo thành công. Không báo khi chỉ mở form, mở popup, xem/chuyển tab, điều hướng hoặc bỏ qua thao tác. Khi thao tác thành công dẫn tới chuyển trang/reload, giữ thông báo và hiện **một lần tại trang đích** theo cơ chế mẫu; tải lại tiếp, mở hồ sơ đã hoàn tất hoặc vào Chi tiết trực tiếp không phát lại. Không dựng Inform cố định để thay Notify.
- **`COPY-INFORM`:** chỉ hiện Inform khi có vấn đề **cần người dùng đang xem thực hiện hành động**; nêu ngắn vấn đề và hướng xử lý theo dạng **“Bạn cần … để …”**. Không hiện Inform chỉ để nhắc trạng thái, báo đã thành công/đã có hiệu lực/đã đồng bộ hoặc đang chờ người khác xử lý; dùng badge trạng thái, lịch sử hoặc Notify ngay sau tác vụ tương ứng. Không đưa danh sách item, danh sách trường hay toàn bộ lỗi nghiệp vụ vào Inform. Lỗi tại field vẫn đặt cạnh field theo Core; lịch sử thay đổi vẫn có dữ liệu chi tiết theo §8.

**`INFORM-RECORD` — thông báo nghiệp vụ của bản ghi:** chỉ giữ Inform cần hành động theo `COPY-INFORM`, như lý do trả về cần sửa, hạn mức bị chặn/cắt giảm cần xử lý, sắp hết hiệu lực cần tái cấp. Hiện trong **trang Chi tiết và Chỉnh sửa của chính hồ sơ liên quan**, theo quyền và việc người đang xem cần làm. Không gom thông báo của nhiều bản ghi lên trang Danh sách hoặc bảng quản lý tổng hợp. **Mọi Inform cấp trang chỉ dùng một vùng duy nhất ở đầu `.content-zone`, ngay dưới header, trước stepper, tab và section nội dung**, như cách đặt Inform của `REF-MODE`; không có bản sao ở giữa tab, trong section hay cuối trang. Áp dụng cùng vị trí cho Inform lỗi/thiếu thông tin của trang Thêm mới và Chỉnh sửa. Giữ padding vùng nội dung và khoảng cách bằng token/utility Core, không đặt ngoài vùng padding. Dùng `sd-inform` qua API công khai; không sao chép markup alert legacy. Bộ dựng dùng chung phải đặt mọi nhánh thông báo vào vùng này, không phụ thuộc từng chỗ gọi nhớ vị trí. Lọc đúng định danh bản ghi/đối tượng liên kết, role và trạng thái hiện tại; bản ghi khác không được nhận nhầm thông báo. Giữ đúng sau đổi dữ liệu, chuyển tab, mở Chi tiết/Chỉnh sửa và reload; gỡ khi điều kiện cảnh báo hết hoặc người đang xem không có việc cần xử lý. Quy tắc này không thay Notify sau tác vụ, lỗi cạnh field hoặc popup kiểm tra/xác nhận.

Các câu có `[đối tượng]` là mẫu biên tập: thay bằng tên đối tượng thực tế trước khi hiển thị, không render nguyên placeholder. Nhãn button và câu validation đã quy định cụ thể vẫn giữ theo rule.

| Ngữ cảnh | Mẫu nội dung |
|---|---|
| Lưu thành công | “Thông tin [đối tượng] đã được lưu.” |
| Thêm mới thành công | “Thông tin [đối tượng] đã được thêm mới.” |
| Chưa lưu được | “Chưa thể lưu thông tin. Bạn cần kiểm tra lại thông tin để tiếp tục.” |
| Thiếu thông tin để tiếp tục | “Bạn cần hoàn tất thông tin bắt buộc để tiếp tục.” |
| Thông tin đang được sử dụng | “Thông tin đang được sử dụng. Bạn chỉ có thể cập nhật các nội dung được phép.” |

Giữ severity, icon, vị trí và hành vi đóng của component Core phù hợp với kết quả. Khi chuyển trang sau thành công, Notify xuất hiện tại đích theo cơ chế mẫu, không phát lại khi reload. Nếu code mẫu cũ còn câu liệt kê hoặc chứa mã bản ghi, copy mới theo mục này.

## 7. Popup

<!-- ID: DS-COMP-040 -->
### Component: Popup

**`POPUP-CORE`:** giao diện popup bắt buộc dùng component Core UI Kit (`sd-modal`) qua API/slot công khai. Header, body, footer, padding, gap, kích thước, overlay, icon đóng và hành vi focus/đóng theo Core. Nội dung/wording lấy theo tác vụ và đối tượng của dự án đích; các popup trong mẫu nguồn chỉ minh hoạ cấu trúc thông tin và tương tác. Không sao chép khung popup HTML/CSS legacy của mẫu thay cho component Core. Nội dung gồm tiêu đề tác vụ, mô tả ngắn đúng ngữ cảnh và các lựa chọn có kết quả rõ ràng. Dùng slot/API công khai của component; đối chiếu cả kết quả render khi pattern mặc định chưa đáp ứng bộ rule.

**`POPUP-REASON-REQUIRED` — Lý do bắt buộc cho popup Xoá/Huỷ (BA 2026-11-02):** áp dụng **tất cả popup Xoá hoặc Huỷ mang tính destructive** — thao tác làm mất hoặc đóng dữ liệu/hồ sơ đã ghi nhận — ở mọi module/role, như xoá hồ sơ/dòng/tài liệu, huỷ hồ sơ/tác vụ và yêu cầu huỷ. **Ngay dưới description của popup phải có field “Lý do” dạng textarea và bắt buộc người dùng nhập** trước khi thực hiện hành động.

- **Không áp cho popup thoát/chuyển bước có thay đổi chưa lưu (BA 2026-11-02):** popup “Thay đổi chưa được lưu” (button theo `POPUP-UNSAVED-BUTTONS`) và popup chuyển bước chỉ hỏi người dùng có giữ phần đang nhập hay không, không xoá/huỷ dữ liệu đã ghi nhận, nên **không có field Lý do** và không chặn nhánh thoát vì thiếu lý do. Giữ nội dung/tương tác theo `NAV-UNSAVED` và bảng popup dưới đây.
- Dùng textarea của đúng Core UI Kit đang nạp, qua API công khai; label **“Lý do”**, dấu bắt buộc theo Core, placeholder **“Nhập lý do”**. Không thay bằng input một dòng hoặc đưa field xuống footer; spacing theo Core và `POPUP-FOOTER-GAP`.
- Giá trị rỗng hoặc chỉ có khoảng trắng/xuống dòng là không hợp lệ. Kiểm khi rời field và trước khi xác nhận; hiện lỗi inline **“Vui lòng nhập lý do.”**. Chặn hành động Xoá/Huỷ khi chưa hợp lệ, kể cả xác nhận bằng bàn phím hoặc gọi handler; không chỉ dựa vào trạng thái button. Không tự điền lý do mẫu để vượt validation.
- Chỉ hành động thực sự Xoá/Huỷ mới yêu cầu lý do. **Quay lại, Kiểm tra lại, Đóng, Escape hoặc nút Huỷ chỉ dùng để đóng/bỏ qua popup** vẫn hoạt động khi field trống và không thực hiện hành động Xoá/Huỷ. Trong popup nhiều lựa chọn, nhánh lưu/tiếp tục không huỷ dữ liệu giữ validation riêng của luồng.
- Khi validation hoặc thực thi lỗi, giữ popup và lý do đã nhập để người dùng sửa/thử lại; không báo thành công. Mở popup cho thao tác/bản ghi khác không mang theo lý do cũ. Kiểm field trống, chỉ khoảng trắng, nội dung hợp lệ, lỗi thực thi, đóng/mở lại và popup dựng động.

**`POPUP-UNSAVED-BUTTONS` — popup hỏi lưu khi rời trang có thay đổi chưa lưu (BA 2026-11-02):** áp dụng mọi module/role khi người dùng rời trang hoặc luồng (Thoát, sidebar, breadcrumb, mở trang khác) mà còn thay đổi chưa lưu, gồm form thường, Thêm mới/Chỉnh sửa theo bước và trang con Tài liệu. Footer **chỉ có đúng 2 button**:

- **“Kiểm tra lại”** — **button chính** (Primary fill), đặt ngoài cùng bên phải; đóng popup, giữ nguyên dữ liệu đang nhập.
- **“Thoát & hủy thay đổi”** — **text button** (Primary link), đứng trước “Kiểm tra lại”; bỏ thay đổi chưa lưu và điều hướng đúng đích.
- Không có “Lưu & thoát”, “Lưu nháp”, “Thoát không lưu”, “Quay lại” hay button thứ ba; không đảo vai trò chính/phụ giữa hai button. Đóng/Escape xử lý như “Kiểm tra lại”. Không có field Lý do (ngoại lệ của `POPUP-REASON-REQUIRED`).
- Popup khi chuyển bước bên trong luồng (Tiếp tục/chọn bước khác) không thuộc rule này; giữ hành vi chuyển bước/lưu theo `CTA-STEP` và mẫu wizard tương ứng ở §2.

**`POPUP-FOOTER-GAP` — nội dung cách nút phía dưới 24px:** áp dụng mọi popup, mọi module/role. Khoảng cách dọc thực tế từ đáy khối nội dung cuối cùng đang hiển thị đến mép trên nhóm button footer là **24px theo spacing token**, không sát hơn hoặc cộng padding/margin nhiều lớp làm lớn hơn. Với bundle `sd-modal` của mẫu nguồn, footer Core đã có padding trên **8px**; thêm utility Core **`pt-16`** vào wrapper của slot `sdFooterRight`/`sdFooterLeft` tương ứng để đạt **8 + 16 = 24px**. Không thêm tiếp `mb-24` vào body khiến tổng thành 32px; bỏ margin dưới dư thừa của phần tử nội dung cuối khi cần (ví dụ đoạn văn `m-0`). Với bundle/cấu trúc khác, đo phần khoảng cách Core đã có và bù bằng token/utility tương ứng, không giả định 24px chỉ từ tên class. Giữ Core component và slot công khai; không sửa CSS/DOM nội bộ hoặc thêm spacer rỗng. Kiểm popup một đoạn, nhiều dòng/danh sách, form và trạng thái lỗi; đo khi popup đã render xong, gồm viewport hẹp. Khoảng cách giữa các button vẫn theo quy tắc riêng của footer.

| Popup | Title / nội dung | Tương tác |
|---|---|---|
| Thoát có thay đổi chưa lưu — form thường | **“Thay đổi chưa được lưu”**. “Bạn có thay đổi chưa lưu. Bạn có muốn thoát và hủy các thay đổi này?”. **Không có field Lý do** — popup chỉ hỏi lưu hay không, không thuộc `POPUP-REASON-REQUIRED`. | Theo `POPUP-UNSAVED-BUTTONS`: chỉ **“Thoát & hủy thay đổi”** (text button) → **“Kiểm tra lại”** (button chính, ngoài cùng bên phải). Kiểm tra lại/đóng popup giữ dữ liệu; chỉ lựa chọn thoát mới bỏ thay đổi và điều hướng. |
| Chuyển bước trong luồng nhiều bước | Dùng popup và nội dung theo ngữ cảnh chuyển bước của module, đối chiếu `CTA-STEP` và hai mẫu wizard; chỉ có lựa chọn lưu nháp nếu luồng đã hỗ trợ. **Không có field Lý do** (không thuộc `POPUP-REASON-REQUIRED`). | Giữ hành vi lưu bước và quay lại của mẫu wizard phù hợp, với dữ liệu của module đích. **Thoát/rời luồng** khi có thay đổi dùng popup “Thay đổi chưa được lưu” theo `POPUP-UNSAVED-BUTTONS` (không có Lưu & thoát). |
| Xoá tài liệu/chứng từ | **“Xác nhận xoá chứng từ”**. “Bạn có chắc chắn muốn xoá chứng từ này?” — ví dụ wording cho chứng từ; ngay dưới description có textarea **Lý do** bắt buộc theo `POPUP-REASON-REQUIRED`. | Giao diện `sd-modal` Core UI Kit, dùng slot footer công khai; **Quay lại** Primary link → **Xác nhận** Primary fill. Kích thước theo API Core (`sm` cho popup xác nhận này), không lấy khung 400px/markup legacy. Quay lại/Đóng/Escape không xoá; chỉ Xác nhận với lý do hợp lệ mới xoá cả dòng theo quyền. |
| Xác nhận hành động nghiệp vụ khác | Title nêu tác vụ; body nêu tác động chính và quyết định cần xác nhận theo contract của module. | Button phản ánh đúng thao tác; đóng/bỏ qua không thực thi hành động. |

Kích thước theo API của component Core và ngữ cảnh popup; ví dụ popup thoát có thay đổi chưa lưu ở mẫu nguồn dùng **480px**, không suy ra mọi popup cùng kích thước. Các label thao tác cụ thể ở đây và nút **“Đóng”** của drawer theo Core được dùng đúng ngữ cảnh; không ép mọi nút trở lại thành một nhãn hủy chung.

## 8. Drawer Lịch sử

<!-- ID: DS-COMP-041 -->
### Component: Drawer Lịch sử thay đổi

**`HISTORY-CORE`:** dùng `sd-side-drawer` và layout timeline của **`REF-HISTORY`**, đối chiếu cách áp dụng trong form thường ở `REF-CATALOG-HISTORY`.

| Thành phần | Quy tắc |
|---|---|
| Mở drawer | Từ icon `history` trên header; label **“Lịch sử thay đổi”**. Nội dung là lịch sử của hồ sơ/bản ghi đang mở, không tự giới hạn theo tab nội dung bên dưới. |
| Khung / spacing | Mẫu dùng drawer **800px**; body nền theo mẫu với padding **16px**, content trong suốt để giữ một lớp nền. Giữ header/footer của Core và khả năng sử dụng trên viewport nhỏ. |
| Bộ lọc | Pill tabs theo mẫu, bắt đầu bằng **“Tất cả”**; các nhóm còn lại theo dữ liệu của module. Giữ active state, sticky khi cuộn, khoảng cách với timeline và thao tác bàn phím của mẫu. |
| Timeline | Timeline dọc gồm chấm + đường nối, mỗi sự kiện là một card; **sự kiện mới nhất ở trên cùng**. Tên class tuỳ dự án (mẫu nguồn dùng `.history-timeline` / `.history-step` / `.history-step-body`, không thuộc Core — xem §12); không thay bằng bảng lịch sử hoặc danh sách văn bản tự vẽ. Mẫu timeline padding **16px**, gap **12px**; card padding **12px 8px 12px 16px**, gap **8px**. |
| Nội dung mỗi sự kiện | Người thực hiện; ngày/giờ; chip tên hành động kèm icon; nội dung thay đổi. Khi có dữ liệu thay đổi, từng trường có nhãn và **giá trị trước → giá trị sau** theo formatter chung, giữ đầy đủ dấu/số và trường rỗng theo Core. |
| Không có dữ liệu | Theo `HISTORY-EMPTY`: component và nội dung theo `REF-EMPTY`. |
| Đóng / focus | Dùng X hoặc nút footer nhãn **“Đóng”** (BA 2026-11-02) theo cơ chế đóng của Core; giữ focus trong drawer khi mở và trả focus về nút Lịch sử khi đóng theo `REF-CATALOG-HISTORY`. Xem/lọc/đóng drawer không làm form có thay đổi chưa lưu. |

**`HISTORY-EMPTY` — trạng thái rỗng:** tái dùng `sd-data-state state="empty"` như `REF-EMPTY`, giữ minh họa, căn chỉnh và spacing của Core; ẩn timeline khi không có sự kiện hiển thị.

- Toàn bộ lịch sử rỗng: title **“Chưa có lịch sử thay đổi”**.
- Có lịch sử nhưng nhóm đang lọc rỗng: title **“Chưa có thay đổi trong hạng mục này”**; giữ bộ lọc để chuyển nhóm.
- Message theo ngữ cảnh: **“Các thao tác được ghi nhận của [đối tượng] sẽ hiển thị tại đây.”** Không tự thay bằng dòng text hoặc icon tự vẽ.

**`HISTORY-DEMO` — dữ liệu minh họa bắt buộc:** khi tạo hoặc chỉnh sửa prototype có drawer Lịch sử, **luôn chuẩn bị dữ liệu demo có sẵn**, mở drawer mặc định xem được timeline mà không cần thực hiện thao tác trước.

- Demo đủ các nhóm/tab và loại thao tác mà module hỗ trợ; mỗi sự kiện có người thực hiện, ngày/giờ, chip hành động kèm icon và nội dung phù hợp.
- Các sự kiện chỉnh sửa phải minh họa từng trường **giá trị A → giá trị B**, dùng formatter chung với giá trị cũ màu cam, giá trị mới màu xanh lá theo mẫu. Không chỉ ghi “đã cập nhật”.
- Ghi rõ **“Dữ liệu minh họa”**; dùng fixture/mock riêng, không trộn sự kiện giả vào lịch sử thực đã lưu hoặc làm thay đổi trạng thái nghiệp vụ.
- Chuẩn bị riêng trường hợp toàn bộ rỗng và nhóm lọc rỗng để kiểm `HISTORY-EMPTY`; các trường hợp này không thay thế dữ liệu mặc định dùng để demo.

Rule câu thông báo ngắn ở §6 áp dụng cho Notify/Inform; dữ liệu chi tiết trước/sau của lịch sử vẫn được giữ để người dùng kiểm tra thay đổi.

## 9. External filter

<!-- ID: DS-COMP-035 -->
### Component: External filter

#### 9.1. Phạm vi áp dụng

Áp dụng cho mọi section **external filter / outgrid filter / filter-bar** được thiết kế hoặc chỉnh sửa trong dự án sử dụng bộ rule, ở tất cả module và vai trò có bộ lọc tương ứng; gồm bộ lọc trên trang, trong tab, modal và drawer.

Nguồn: yêu cầu người dùng ngày 2026-10-23 và bổ sung ngày 2026-10-24 về số field/hàng, giới hạn hàng mặc định, thiết lập hiển thị và ngưỡng hỗ trợ search trong dropdown. Đây là quy tắc external filter dùng chung cho các dự án áp dụng bộ rule; hướng dẫn cũ cho phép external filter không có header được thay thế bởi tài liệu này. Trang Danh sách có External filter theo `LIST-BODY`; ở các loại trang khác, việc có external filter theo yêu cầu của trang đó.

#### 9.2. Quy tắc bắt buộc

| Rule ID | Nội dung | Dấu hiệu kiểm tra |
|---|---|---|
| `EF-HEADER` | Header section luôn có đủ **3 icon thao tác**, theo thứ tự **reset → setting → arrow**. Reset đặt lại điều kiện lọc; setting mở thiết lập bộ lọc; arrow thu gọn/mở rộng phần field. | Cả ba icon vẫn có trên header khi section thu gọn, chưa có điều kiện lọc hoặc bảng không có kết quả. Nút chỉ có icon phải có nhãn truy cập tương ứng: “Đặt lại bộ lọc”, “Thiết lập bộ lọc”, “Thu gọn bộ lọc” / “Mở rộng bộ lọc”. |
| `EF-READ-COLLAPSED` | Khi mở **trang Chi tiết**, mọi external filter có sẵn đều **thu gọn mặc định**, gồm bộ lọc trong tab/step ở tất cả role. Chỉ thu gọn phần field, giữ header và ba icon; người dùng mở rộng để lọc bình thường. Không tự thu gọn lại khi lọc, đổi tab/step hoặc render bảng trong cùng lần mở trang. | Vừa vào Chi tiết/reload: body bộ lọc ẩn, arrow mở rộng và nhãn “Mở rộng bộ lọc”. Mở rộng/thu gọn cập nhật icon, nhãn và `aria-expanded`; giữ giá trị lọc/kết quả. Danh sách, Tạo mới và Chỉnh sửa giữ trạng thái mặc định của màn. |
| `EF-MULTI` | **Mọi field select trong external filter đều là multi-select có checkbox** cho từng giá trị và **không có option “Tất cả”**. | Người dùng chọn được nhiều giá trị trong cùng dropdown; từng giá trị thể hiện rõ trạng thái chọn/bỏ chọn bằng checkbox. Không hiển thị option “Tất cả” ở bất kỳ vị trí nào, với mọi số lượng giá trị và cả khi search. |
| `EF-REAL-OPTIONS` | **Không hiển thị option dữ liệu thiếu trong external filter**: bỏ “Chưa có giá trị”, ID/nhãn rỗng, `--` / `---` / `—` và các lựa chọn giả “-- Không …” / “-- Chọn …”. Chưa chọn bộ lọc nghĩa là không giới hạn điều kiện; không thêm option thay thế. | Kiểm danh sách, tab/step, Tạo mới/Chỉnh sửa/Chi tiết ở mọi role; mở dropdown và search không thấy mục thiếu. Dữ liệu thiếu vẫn nằm trong bảng khi không lọc; lọc/reset không sửa bản ghi. |
| `EF-OPTIONS` | Khi dropdown có **hơn 10 giá trị**, phải có **ô search trong dropdown**. | Với từ 11 giá trị trở lên, mở dropdown thấy ô search; tìm kiếm thu hẹp danh sách lựa chọn. |
| `EF-GRID` | Bộ lọc có **tối đa 4 field** dùng lưới **4 field/hàng**; bộ lọc có **hơn 4 field** dùng lưới **6 field/hàng**. | Đếm tổng số field mà bộ lọc của trang hỗ trợ, gồm cả field đang ẩn trong Thiết lập bộ lọc; không đếm option trong dropdown. Hàng cuối có thể chưa đủ field, vẫn giữ lưới tương ứng. |
| `EF-ROWS` | **Mặc định hiển thị tối đa 2 hàng**. Field vượt sức chứa mặc định được người dùng bật thêm trong **Thiết lập bộ lọc**; chỉ khi số field được bật vượt sức chứa 2 hàng thì mới thêm hàng. | Với lưới 6 cột, mặc định không quá 12 field. Khi người dùng bật field thứ 13 thì xuất hiện hàng thứ 3; tiếp tục thêm hàng theo số field được bật. Không tự hiển thị toàn bộ field hoặc thêm hàng thứ 3 ở cấu hình mặc định. |

**Ví dụ bố trí:** bộ lọc có 4 field → 1 hàng theo lưới 4 cột; có 5 field → 1 hàng theo lưới 6 cột; có 7–12 field → tối đa 2 hàng theo lưới 6 cột. Bộ lọc hỗ trợ 13 field trở lên vẫn mặc định tối đa 12 field/2 hàng; người dùng vào **Thiết lập bộ lọc** để bật các field còn lại. Bật thêm field còn vừa 2 hàng thì không tạo hàng mới; vượt 12 field đang bật mới thêm hàng thứ 3, vượt 18 mới thêm hàng thứ 4. Giới hạn 2 hàng là giới hạn **mặc định**, không phải giới hạn cứng sau khi người dùng thiết lập.

Nhóm ba icon thao tác nằm bên phải header. Icon `filter_alt` trước tiêu đề “Bộ lọc” (ngoại lệ của `SECTION-HEADER-ICON`) không tính vào nhóm này. Popup setting giữ danh sách checkbox **một cột** theo yêu cầu đã chốt trước đó.

#### 9.3. Cách tính ngưỡng dropdown

`N` là tổng số option giá trị nghiệp vụ hợp lệ của **chính dropdown đó**, sau khi loại option thiếu theo `EF-REAL-OPTIONS`. Đếm trước khi áp dụng từ khóa search trong dropdown; không dùng số dòng của bảng hoặc số giá trị đã chọn để tính ngưỡng.

| Số giá trị (`N`) | Multi-select checkbox | Search trong dropdown |
|---|---|---|
| 0–10, gồm đúng 10 | Bắt buộc với các giá trị hiện có | Không bắt buộc bởi ngưỡng này |
| Từ 11 trở lên | Bắt buộc | Bắt buộc |

Nếu dropdown từ 11 giá trị trở lên được search còn 10 kết quả hoặc ít hơn, vẫn giữ search. Các dropdown ít giá trị đang có search được tiếp tục sử dụng.

#### 9.4. Checklist khi thiết kế và rà soát

- [ ] `EF-HEADER`: header có đủ reset, setting, arrow ở cả trạng thái mở và thu gọn; mỗi icon thực hiện đúng thao tác của mình.
- [ ] `EF-READ-COLLAPSED`: Chi tiết ở mọi role thu gọn external filter khi vào/reload; mở rộng/lọc/reset/thiết lập vẫn hoạt động, đổi tab/step không ghi đè trạng thái người dùng.
- [ ] `EF-MULTI`: mọi select của external filter cho phép chọn nhiều bằng checkbox và không có option “Tất cả”, kể cả dropdown ít giá trị hoặc đang search.
- [ ] `EF-REAL-OPTIONS`: mọi dropdown external filter không có “Chưa có giá trị”, item rỗng/gạch ngang hoặc lựa chọn giả; kiểm sau dựng lại/reload, giữ dữ liệu bảng và lọc/reset đúng.
- [ ] `EF-OPTIONS`: kiểm tra riêng hai mốc **10** và **11** giá trị; từ 11 có search trong dropdown.
- [ ] Search làm thay đổi kết quả option, giữ các lựa chọn đã có; khi không khớp giá trị nào vẫn có thể sửa/xóa từ khóa.
- [ ] `EF-GRID`: kiểm mốc 4/5 field; tối đa 4 field dùng lưới 4 cột, từ 5 field dùng lưới 6 cột; không nhầm số field với số option.
- [ ] `EF-ROWS`: mặc định tối đa 2 hàng; kiểm mốc 12/13 field đang bật ở lưới 6 cột. Chỉ sau khi người dùng bật thêm field vượt 2 hàng trong Thiết lập bộ lọc mới xuất hiện hàng tiếp theo.
- [ ] Popup setting dùng một cột checkbox.

Hướng dẫn AI và tài liệu pattern filter-bar của dự án (nếu có) nên trỏ về quy tắc này.

## 10. Checklist khi tạo hoặc sửa thiết kế

- [ ] Đã xác định phạm vi UI, vai trò và dữ liệu của dự án đích theo §1; đã ánh xạ các loại mẫu `REF-*` sang màn hình/mã nguồn thực tế của dự án (hoặc ghi rõ loại nào chưa có mẫu). Không sao chép tên module/vòng đời/thuật ngữ hoặc ngoại lệ nghiệp vụ của dự án nguồn sang module không tương ứng; rule bắt buộc và số đo UI vẫn được giữ.

- [ ] `STEP-PATTERN-REUSE`: luồng có step đã đối chiếu `REF-WIZARD` ở mode liên quan, tái dùng component/helper, spacing/padding và cơ chế bước/CTA/checkpoint/validation/dirty/guard; giữ nghiệp vụ riêng. Kiểm chưa nhập, thiếu/đủ, bước khoá, lỗi lưu, sửa/revert, reload, trang con và resize; ghi nguồn, lựa chọn mẫu và kết quả, không chỉ kiểm happy path.
- [ ] `HDR-LAYOUT`: Chi tiết/Chỉnh sửa có thứ tự nhóm trái title → mã bản ghi (nếu có) → badge. Nhóm action bên phải có Thoát text đầu tiên, Lịch sử ngay sau Thoát nếu có, action phụ ở giữa và button chính cuối cùng; thứ tự DOM/focus khớp hiển thị, không có slot trống khi ẩn action. Kiểm mode/role, title dài, chuyển bước và resize.
- [ ] `HDR-SPACING`: đúng Core bundle; header padding 16px một lớp, title T20M, title/badge và button gap 8px, button size sm; không cộng margin/padding đôi hoặc giữ khoảng trắng description/Back. Đối chiếu/đo bản render cả disabled/loading, dựng lại và reload; không suy từ mã rồi báo UI đã đúng.
- [ ] `SECTION-HEADER-ICON`: mọi header section mặc định không có icon trước title hoặc khoảng trống của icon, chỉ hiện khi người dùng yêu cầu đúng phạm vi; riêng header External filter giữ icon `filter_alt`. Header px-16 py-8, title T16M, body/spacing theo Core; giữ icon chức năng EF-HEADER và thu gọn theo SECTION-SINGLE. Kiểm section dựng động, tab/bước/mode và reload.
- [ ] `HDR-BACK`: mọi header mặc định không có Back/Quay lại hoặc khoảng trống dành cho nút; chỉ hiện tại màn/phạm vi người dùng yêu cầu, dùng Core và bảo vệ thay đổi chưa lưu. Kiểm cả sau đổi mode/tab/bước, dựng lại và reload.
- [ ] `HDR-LIST`: CTA tạo bản ghi (“Thêm mới” / “Tạo mới”, tuỳ ngữ cảnh, thống nhất trong module) nằm ngoài cùng bên phải theo quyền; header không có Xuất/Export, hành động xuất nằm trong footer table.
- [ ] `NAV-LIST-PARENT`: menu mở Danh sách; Tạo mới/Chi tiết/Chỉnh sửa mở từ luồng Danh sách, không có menu con ngang hàng với cha; sidebar active đúng menu cha, Thoát/lưu quay về đúng ngữ cảnh.
- [ ] `LIST-BODY`: body Danh sách chỉ có Scorecard/KPI card (tuỳ chọn) → External filter → Table; table độc lập, không trong section/card; không có phần thứ tư, kể cả khi rỗng/loading/lỗi hoặc chuyển tab.
- [ ] `TABLE-LIST-SINGLE`: một table mỗi Danh sách; khác ý nghĩa thì tách menu, cùng ý nghĩa thì gộp; chỉ chia tab khi hai cách trên không đáp ứng, có lý do và chỉ hiển thị một table theo tab. Giữ các hành vi Core/đã code, gồm fixed cột khi scroll ngang.
- [ ] `BTN-SAVE-ICON`: Lưu/Lưu nháp/Lưu & thoát/Lưu & chuyển bước trong popup chỉ có chữ, không có icon trái/phải; ngoài popup có icon `save` bên trái. Kiểm trạng thái disabled và sau khi dựng lại nội dung.
- [ ] Đọc bộ rule này, phần chi tiết liên quan và mã nguồn mẫu `REF-*` đúng loại UI/phạm vi đang áp dụng; dùng đúng Core bundle của trang.
- [ ] `PATTERN-REUSE`: đối chiếu toàn bộ luồng tương tự đã code, gồm loại màn hình, điều hướng, header, fields/section, trạng thái và spacing; không tự thay trang con bằng popup/drawer; ghi nguồn cụ thể vào memory module.
- [ ] `STATUS-CORE`: badge dùng mapping/helper và API của đúng Core bundle, icon + text theo mẫu; Nháp là circle/info qua token new. Không có bảng icon/màu hoặc CSS tự dựng. Đã đối chiếu render từng trạng thái trong phạm vi sửa, ở các mode/role/vị trí và sau cập nhật động; ghi nguồn/kết quả và phần chưa kiểm vào memory/bằng chứng, không chỉ kiểm nhãn hoặc logic.
- [ ] `DOCUMENT-ADD` / `DOCUMENT-FLOW`: đủ trang con Thêm mới/Chi tiết/Chỉnh sửa; Đính kèm có icon trong suffix, field view đúng mode; menu có Xóa cho tài liệu người dùng thêm và confirm hủy/xác nhận. Kiểm CRUD, dirty/revert, file/URL, lỗi lưu, quyền, reload và quay lại đúng hồ sơ/mode/bước, giữ dữ liệu cha.
- [ ] Header có đúng prefix title, nhãn/style/icon button theo mode; Chi tiết có Thoát dạng text button, Lịch sử/Chỉnh sửa dạng Primary light theo `HDR-READ`; Lịch sử nằm ngay sau Thoát ở Chi tiết/Chỉnh sửa; Back/Quay lại trên mọi header theo `HDR-BACK`.
- [ ] `HDR-DESCRIPTION`: mặc định không có dòng description/subtitle hoặc khoảng trắng dành riêng dưới tiêu đề; chỉ các màn được người dùng yêu cầu mới có mô tả. Kiểm khi mở, đổi mode/tab/bước, dựng lại header và reload.
- [ ] `HDR-ADD`: header Thêm mới không có nút Lưu nháp riêng; trang theo bước có Thoát và Tiếp tục/Trình duyệt. Nút Lưu của Chỉnh sửa và cơ chế lưu nháp trong luồng/popup vẫn theo đúng ngữ cảnh.
- [ ] `NAV-WORKFLOW`: step lớn là component Core, wrapper theo `REF-WIZARD-SHARED`; đối chiếu bản render, trạng thái và chuyển trả về bước trước; không dùng chấm/đường nối tự dựng từ mẫu legacy.
- [ ] `NAV-WORKFLOW-SPACING`: khung căn giữa theo số bước, mật độ theo `REF-WIZARD-SHARED`; mẫu 2 bước 480px, 3 bước 768px theo token, tối đa 100% vùng chứa. Kiểm các mode/role và resize, caption căn theo tâm step, không giãn quá xa hoặc chồng nhãn.
- [ ] `NAV-SUBSTEP`: bước con giữ một dòng; mũi tên hiện khi tràn, ẩn khi vừa chỗ, disabled đúng đầu/cuối; bước active luôn nhìn thấy khi đổi bước/resize; cuộn không mở khóa bước hoặc làm thay đổi dữ liệu.
- [ ] `NAV-SUBSTEP-ICON`: mọi UI có sub-step dùng icon filled, đồng bộ `REF-SCROLL` / `REF-WIZARD`; kiểm glyph/font thực tế ở các trạng thái có icon, khi khởi tạo, chuyển bước, lưu, mở Chi tiết/Chỉnh sửa và reload; gồm ngoại lệ font của `access_time_filled`.
- [ ] `ICON-DISABLED`: icon disabled không có nền xám/ô/viền/shadow ngoài; mũi tên sub-step ở đầu/cuối giữ nền trong suốt và không bấm được; kiểm hover/focus và chuyển enable/disable.
- [ ] Thêm mới/Chỉnh sửa chỉ có field enable hoặc disabled; Chi tiết có field view, gồm cả field tự tính.
- [ ] `LAYOUT-CORE`: đo khoảng cách giữa các ô field của lưới đúng 24px ngang/dọc theo token ở trạng thái không có lỗi/hint (padding 4px chừa nhãn nổi bên trong host field Core không tính); không cộng wrapper/margin/reserve rỗng. Kiểm trống/có giá trị, enabled/disabled/view, validation rồi sửa hết lỗi, đổi tab/bước, dựng lại/reload/resize. Nhãn nổi và lỗi/hint thật vẫn đầy đủ; hết lỗi/hint trở lại spacing chuẩn.
- [ ] `SECTION-SINGLE`: đếm đúng section nội dung trong trang/tab/bước, bỏ vùng stepper và tab khác; section duy nhất luôn mở, không có mũi tên/cờ thu gọn và bấm header không ẩn nội dung. Kiểm lại sau đổi quy trình/dữ liệu/dựng lại bước; accordion con và nhóm nhiều section vẫn hoạt động theo mẫu.
- [ ] Form thường kiểm các trạng thái: chưa sửa, có sửa, sửa về ban đầu, không hợp lệ, đang lưu và đã lưu. Trang theo bước kiểm theo `CTA-STEP`.
- [ ] Thoát khi có thay đổi hiện confirm; kiểm tra lại giữ dữ liệu; xác nhận thoát đi đúng đích.
- [ ] `POPUP-UNSAVED-BUTTONS`: popup thoát có thay đổi chỉ có 2 button — “Kiểm tra lại” Primary fill (ngoài cùng phải) và “Thoát & hủy thay đổi” Primary link; không có Lưu & thoát/Lưu nháp/Thoát không lưu/button thứ ba. Kiểm form thường, luồng theo bước và trang con Tài liệu.
- [ ] Notify/Inform chỉ nói tác vụ hoặc vấn đề chính, có hướng xử lý chung khi cần và không liệt kê item.
- [ ] `COPY-NOTIFY`: mỗi thao tác nghiệp vụ thành công có đúng một Notify Core sau khi ghi nhận thành công; nhánh lỗi/hủy/xem/điều hướng không báo thành công. Chuyển trang/reload vẫn thấy tại đích, tải lại hoặc mở lại hồ sơ không phát lại; không thay bằng Inform cố định.
- [ ] `COPY-INFORM` / `INFORM-RECORD`: chỉ hiện khi người đang xem cần hành động; không có banner chỉ báo thành công/hiệu lực/đã đồng bộ/chờ người khác. Mọi Inform cấp trang nằm trong một vùng ngay dưới header, trước stepper/tab, không có bản sao trong nội dung; nghiệp vụ ở đúng Chi tiết/Chỉnh sửa, không gom lên Danh sách. Kiểm bản ghi/role, các mode, chuyển tab, đổi dữ liệu, reload và gỡ khi điều kiện không còn.
- [ ] Popup dùng component Core với wording theo đối tượng/tác vụ của dự án đích; drawer Lịch sử theo `REF-HISTORY` / `REF-CATALOG-HISTORY`; lịch sử đúng bản ghi, có actor/thời gian/hành động/chi tiết trước–sau khi có dữ liệu.
- [ ] `POPUP-REASON-REQUIRED`: mọi popup Xoá/Huỷ mang tính destructive có textarea Core **Lý do** bắt buộc ngay dưới description; popup thoát/chuyển bước có thay đổi chưa lưu (`POPUP-UNSAVED-BUTTONS`) **không** có Lý do. Trống/chỉ khoảng trắng bị chặn, lỗi inline “Vui lòng nhập lý do.”; có nội dung hợp lệ mới thực hiện. Kiểm xác nhận bằng bàn phím/handler, lỗi giữ nội dung, đóng/mở lại không dùng nhầm lý do; Quay lại/Kiểm tra lại/Đóng/Escape không bị buộc nhập.
- [ ] `POPUP-FOOTER-GAP`: đo khoảng cách nội dung cuối → nhóm button footer đúng 24px theo token, gồm padding Core; không có margin/padding cộng đôi. Kiểm đoạn ngắn, danh sách/form/lỗi và màn hẹp; dùng slot công khai.
- [ ] `HISTORY-EMPTY`: toàn bộ rỗng và nhóm lọc rỗng dùng đúng `sd-data-state`/title/spacing của `REF-EMPTY`; không hiện timeline rỗng.
- [ ] `HISTORY-DEMO`: mở drawer mặc định có dữ liệu minh họa, đủ nhóm/loại thao tác và thay đổi A → B; fixture rỗng riêng, không ghi sự kiện giả vào lịch sử thực.
- [ ] `SELECT-REAL-OPTIONS`: mở dropdown form, bảng nhập và popup; chỉ có giá trị thật, không có dòng giả “-- Không …”/“-- Chọn …” hoặc ID rỗng; kiểm cả sau dựng lại và reload.
- [ ] External filter đạt `EF-HEADER`, `EF-READ-COLLAPSED`, `EF-MULTI`, `EF-REAL-OPTIONS`, `EF-OPTIONS`, `EF-GRID`, `EF-ROWS`; dropdown không có option “Tất cả”; kiểm mốc 10/11 giá trị dropdown, 4/5 field của bộ lọc và 12/13 field đang bật; mặc định tối đa 2 hàng, thêm hàng qua Thiết lập bộ lọc.
- [ ] `TABLE-ROLE-ORDER`: danh sách hồ sơ ưu tiên đúng trạng thái theo role khi chưa sort cột; xoá sort trở lại thứ tự mặc định. Kiểm nhóm đồng hạng, thời gian cập nhật thực, dòng không có trạng thái riêng, filter/reset/pagination/refresh/reload; không ghi lại hồ sơ vì thay thứ tự hiển thị.
- [ ] `TABLE-CODE-LINK`: giá trị cột Mã là chữ regular màu xanh và liên kết mở đúng trang Chi tiết của dòng; giữ đúng sau lọc/sort/phân trang.
- [ ] `TABLE-CODE-REGULAR`: mọi mã trong table (cột Mã link, mã ở cột khác, dòng con tree, cell template) có computed `font-weight` = 400; độ đậm sai thì sửa ở stylesheet dùng chung, không vá từng trang.
- [ ] `TABLE-SECTION-INSET`: đo từ mép section tới khung bảng đúng 16px mỗi bên, theo token `--space-4` và `REF-LAYOUT`; riêng nhóm Công việc cùng pattern có khung border, đo thêm inset bên trong khung nhóm. Không cộng padding wrapper với margin tự có của Core. Kiểm bảng nhập/chỉ xem, nhóm con/accordion, mọi mode/role bị ảnh hưởng, sau đổi tab/dựng lại/resize; bảng không bị giữ trong cột nội dung sau nhãn nhóm.
- [ ] Bảng có yêu cầu cố định cột đạt `TABLE-FREEZE`: dùng lại `REF-FREEZE`, đúng cột và vùng scroll; header/cell còn đồng bộ sau lọc, sort, phân trang, reload và resize.
- [ ] `TABLE-PAGINATION`: mọi bảng có pagination Core, kể cả ít dòng hoặc nằm trong tab/section/popup/drawer; số lượng và điều hướng đúng sau lọc/đổi trang, cây giữ nhánh con cùng cha.
- [ ] `TABLE-FOOTER`: khi bảng có dữ liệu luôn đủ Tải lại → Export → Thiết lập, kể cả một dòng/một trang; Export tải tệp đúng phạm vi. Kiểm sau lọc/sort/đổi số dòng/trang/tải lại/dựng lại và từ rỗng về có dữ liệu. Footer sát nội dung, không ép giãn khoảng trắng; kiểm cả tab, popup/drawer và các viewport.
- [ ] `TABLE-EDIT-ROW`: bảng nhập trực tiếp trong section Tạo mới/Chỉnh sửa có ít nhất một dòng field trống khi chưa có dữ liệu hoặc xoá dòng cuối; CTA là “Thêm dòng”; không tự lưu dòng trống hoặc đánh dấu dirty chỉ vì khởi tạo.

## 11. Table: cột Mã và cố định cột khi scroll

<!-- ID: DS-COMP-042 -->
### Component: Table

**`TABLE-LIST-SINGLE` — mỗi trang Danh sách chỉ có một table (BA 2026-10-30):** không đặt nhiều table cùng hiển thị trên một trang Danh sách. Nếu đang có nhiều table, xử lý theo thứ tự sau:

1. **Tách thành các menu riêng** nếu các table có ý nghĩa nghiệp vụ khác nhau; mỗi menu có Danh sách cha và các trang con theo `NAV-LIST-PARENT`.
2. **Gộp vào một table** nếu các table cùng hướng đến một ý nghĩa; giữ đủ dữ liệu và thao tác cần thiết, dùng khả năng lọc/nhóm của Core phù hợp.
3. **Chia tab cực kỳ hạn chế**, chỉ khi hai cách trên không đáp ứng và khác biệt chưa đủ để tách menu. Ghi rõ lý do; dùng tab Core trong phần Table của `LIST-BODY`, mỗi tab một table và chỉ hiển thị table của tab đang chọn, không xếp nhiều table trong cùng tab.

Table Danh sách luôn độc lập theo `LIST-BODY`; `TABLE-SECTION-INSET` chỉ áp dụng bảng trong section ở Thêm mới/Chi tiết/Chỉnh sửa. Tái dùng phần đã code và đúng Core UI Kit, gồm link Mã, sort/filter, pagination/footer và cố định cột khi cuộn ngang theo `TABLE-FREEZE`; không viết lại cơ chế hoặc làm mất hành vi đã có khi gộp/tách/chuyển tab. Kiểm lại sau lọc, sort, phân trang, chuyển tab, reload và resize.

**`TABLE-ROLE-ORDER` — thứ tự mặc định của danh sách theo vai trò:** với danh sách có workflow, ưu tiên bản ghi theo việc người đang xem cần làm, ánh xạ vai trò và vòng đời theo §1.2. Người tạo lập ưu tiên hồ sơ đang soạn thảo/cần sửa; người kiểm tra ưu tiên hồ sơ chờ mình kiểm tra; người phê duyệt ưu tiên hồ sơ đến lượt mình xử lý, sau đó hồ sơ chờ duyệt để theo dõi, rồi trạng thái còn lại. Trong mẫu nguồn, các nhóm này lần lượt là Maker/Nháp (gồm bị trả về), Checker/Chờ kiểm tra và Approver/chờ duyệt; tham chiếu cách sắp ưu tiên của mẫu danh sách có workflow trong dự án. Danh sách không có workflow giữ thứ tự mặc định theo yêu cầu của module, không tự tạo trạng thái hay ưu tiên của mẫu tín dụng. Dùng trạng thái/điều kiện thật của từng dòng, không đổi dữ liệu hay cấp quyền để tạo thứ tự. Dòng con trải phẳng chưa có trạng thái riêng không tự kế thừa ưu tiên của cha.

- Đây là thứ tự khi chưa chọn sort cột. Sort tăng/giảm qua header Core áp dụng theo cột người dùng chọn; xoá sort trở về thứ tự ưu tiên theo role. Giữ đúng sau filter/reset, pagination, refresh và tải lại trang; link và cột fixed vẫn gắn đúng bản ghi.
- Giữ thứ tự trong từng nhóm theo yêu cầu module. **Ghi chú riêng mẫu PATD/HĐTD tại dự án nguồn:** nhóm Maker giữ thứ tự nội bộ ổn định; Checker dùng lần cập nhật nghiệp vụ mới nhất trước, bằng nhau thì giữ thứ tự cũ. Không tự áp ngày hiệu lực/ngày hết hạn thay ngày cập nhật; không lấy thời gian của sự kiện demo Lịch sử để đẩy hồ sơ lên đầu.
- Sort trên bản sao dữ liệu hiển thị, không ghi lại bản ghi, trạng thái hoặc lịch sử chỉ vì mở/lọc/sort danh sách. Phạm vi role theo quyền đã có của module; rule không tạo thêm luồng Approver.

**`TABLE-SECTION-INSET` — bảng nằm trong section:** áp dụng cho mọi module/role ở Thêm mới, Chỉnh sửa và Chi tiết, gồm bảng trong tab, bước và accordion. Đối chiếu `REF-LAYOUT`: **khung bảng cách mép section 16px mỗi bên**, bằng token `var(--space-4)`; chỉ có **một lớp** tạo khoảng cách này cho bảng đặt trực tiếp trong section. Nhóm Công việc có khung riêng theo mẫu được quy định bên dưới.

- Với section có padding body mặc định 16px, bảng/wrapper bên trong không cộng thêm padding hoặc margin ngang. Không tự bọc thêm card/padding ngoài cấu trúc đã có của mẫu.
- **Nhóm công việc theo quy trình cùng pattern `REF-LAYOUT` giữ khung border** (tên nhóm tại dự án nguồn: “Thứ tự công việc thuộc quy trình”): viền 1px `--border-primary`, bo góc `--radius-md`, cách vùng chọn quy trình bằng `--space-4`, padding trong khung 16px theo `--space-4`; tiêu đề phía trên, divider và danh sách accordion bên dưới. Áp dụng mọi mode/role có màn hình này. Đây là khung nhóm được yêu cầu, không phải wrapper thừa: không bỏ border/padding chỉ để ép bảng bên trong cách mép section 16px. Bảng trong nhóm cách mép trong khung 16px, không cộng thêm margin bảng; với body section 16px và border 1px thì tổng inset từ section tới bảng là 33px. Giữ một lớp spacing cuối nhóm theo mẫu đang dùng, tránh cộng thêm padding-bottom lặp.
- Với `noPaddingBody`, chọn một nơi sở hữu spacing: bảng đặt trực tiếp dùng margin có sẵn của Core; bảng nằm trong wrapper đã có padding 16px thì bỏ margin bảng bằng utility Core `m-0`. Ghi chú riêng `loans-kit` tại dự án nguồn: selector Core áp margin 16px cho cả bảng lồng sâu dưới body `noPaddingBody`; không giả định chỉ bảng con trực tiếp mới nhận margin. Không sửa toàn cục Core hoặc dùng margin âm để bù việc cộng đôi.
- Nhóm chứa bảng dùng bố cục tiêu đề ở trên, bảng bên dưới trải hết bề ngang nội dung section. Không giữ bảng trong cột sau nhãn 160px của `.form-sub-group`; không đổi lưới của các nhóm chỉ có field.
- Giữ border, padding cell, thanh công cụ, footer/pagination và cuộn ngang theo Core. Bảng và footer cùng bề ngang; không cộng thêm khoảng trắng dưới bảng vì margin bảng và padding wrapper cùng tồn tại.
- Đo **khung bảng**, không đo vị trí chữ trong cell. Kiểm dữ liệu/rỗng, nhập/chỉ xem, đổi tab/step, mở accordion, dựng lại và viewport hẹp; đối chiếu cả hai mép với section trước khi báo hoàn tất. Ghi nguồn mẫu và kết quả vào memory của module. Không coi việc đã thêm rule là bằng chứng UI đã đúng.

**`TABLE-EDIT-ROW` — bảng nhập liệu trong section Tạo mới / Chỉnh sửa:** khi bảng cho thêm và nhập trực tiếp trên dòng, nếu chưa có dữ liệu thì mặc định hiển thị **một dòng với các field trống**, không để body rỗng hoặc thay bằng empty state. Áp dụng cả sau khôi phục bản nháp không có dòng và sau khi xoá dòng cuối; các bảng nhập liệu trong `REF-LAYOUT` minh hoạ pattern này.

- CTA thêm dòng dùng wording **“Thêm dòng”**, icon `add` và button Core theo pattern của `REF-LAYOUT`; không dùng “Thêm mới” cho thao tác chèn dòng trực tiếp. **Ngoại lệ riêng toolbar Phân bổ HĐTD tại dự án nguồn: “Tính lịch” (icon `calendar_month`) nằm ngay bên trái “Thêm dòng”, theo cập nhật BA 28/10.** Dòng mới để trống ô nhập/chọn; không tự chọn option đầu hoặc mồi số 0. Metadata hệ thống vẫn theo nghiệp vụ đã có.
- Khởi tạo dòng trống không tự đánh dấu thay đổi, tạo bản ghi nghiệp vụ, ghi lịch sử hay thông báo thành công. Chỉ giữ dữ liệu thực sự đã nhập khi lưu; dòng có nhập một phần tiếp tục chịu validation của module.
- Dữ liệu đã có phải giữ nguyên khi mở, đổi tab/step, reload và lưu. Phân trang/footer vẫn theo `TABLE-PAGINATION` / `TABLE-FOOTER` và phản ánh dòng đang hiển thị.
- Bảng Chi tiết/chỉ xem, bảng kết quả tính toán hoặc danh sách chọn từ nguồn không tự sinh dòng nhập. CTA mở trang con như **Thêm mới tài liệu** tiếp tục theo `DOCUMENT-ADD` / `DOCUMENT-FLOW`, không thay bằng dòng inline trống.

**`TABLE-CODE-LINK` — áp dụng cho mọi bảng có cột Mã:** giá trị trong cột **Mã luôn là text regular, màu xanh và là liên kết dẫn vào trang Chi tiết của chính bản ghi đó**. Quy tắc này áp dụng cả khi bảng không có yêu cầu cố định cột.

- Áp dụng cả cột mang tên số định danh nghiệp vụ như **Số hợp đồng / Mã hạn mức** và các cấp trong bảng tree; không chỉ gắn link cho một dòng mẫu hoặc một cấp.
- Dùng kiểu cột `type: 'link'` của Core và ánh xạ đúng bản ghi/đích Chi tiết. Không dùng text chỉ tô màu xanh nhưng không có hành vi điều hướng; sau lọc, sort hoặc phân trang vẫn phải mở đúng dòng được bấm.
- Giữ **font regular** (`var(--font-regular, 400)`) theo `TABLE-CODE-REGULAR`, không dùng medium/bold hoặc font mono cho mã. Dùng màu xanh của link bảng trong Core (`.c-table-link`, màu `var(--sd-info)` trong Core), không đổi sang màu primary của button.
- Nguồn mẫu: cột Mã dạng link trong bảng Danh sách đã code của dự án; màu link lấy từ token Core (`sd-tokens.css` của bundle đang dùng).

**`TABLE-CODE-REGULAR` — mã trong table luôn là chữ regular (BA 2026-11-02):** mọi giá trị **mã / số định danh** hiển thị trong table dùng **font-weight regular 400** (`var(--font-regular, 400)`), cùng cỡ chữ với ô dữ liệu thường. Áp dụng cột Mã dạng link theo `TABLE-CODE-LINK`, mã nằm ở cột khác (mã dòng lệnh, mã chứng từ, mã tham chiếu…), mã ở dòng con của bảng tree, mã trong cell dựng bằng template, và bảng trong trang/tab/section/popup/drawer. Không dùng medium (500) / bold, không dùng font mono.

- Nếu bundle Core đang nạp vẽ link bảng hoặc mã đậm hơn 400, sửa **một lần ở stylesheet dùng chung** (luật của link bảng), không vá từng trang. Không thêm `<b>` / `<strong>` / utility đậm vào cell, không viết CSS vào DOM bên trong component để chữa riêng một bảng.
- Chỉ độ đậm thuộc rule này; màu, hover và hành vi điều hướng giữ theo `TABLE-CODE-LINK`.
- Kiểm bằng **computed style** của phần tử chứa chữ mã (link hoặc text trong cell) = `400`, không kết luận bằng mắt trên ảnh chụp. Kiểm cả sau lọc, sort, phân trang, mở/đóng cây và dựng lại bảng.

**`TABLE-FREEZE`:** khi có yêu cầu fix/freeze cột lúc cuộn ngang, **dùng lại cơ chế đã code của `REF-FREEZE`**. Chọn các cột cần cố định theo yêu cầu của bảng; không tự áp cố định cột cho mọi bảng hoặc sao chép cứng tên/số cột của danh mục mẫu.

- Tái dùng helper cố định cột dùng chung và cấu trúc/class của mẫu `REF-FREEZE`; không viết một cơ chế sticky/offset riêng cho mỗi trang.
- Khi tái dùng, truyền đúng table, vùng scroll thực tế và các field cần cố định của bảng đích; bật theo dõi render lại khi bảng dựng lại dòng.
- Header và cell của cùng cột phải cố định đồng bộ. Offset trái đo theo độ rộng thật và cộng dồn như helper, không hardcode số pixel dựa trên riêng một viewport; giữ nền, trạng thái chọn dòng và viền phân cách theo mẫu.
- Sau lọc, sort, phân trang, reload hoặc resize, cơ chế cố định vẫn đúng. Với bảng thay vùng scroll khi render lại, dùng cách resolver/refresh đã có của helper thay vì gắn lặp listener.
- Khi rà soát, cuộn ngang tại đầu, giữa, cuối: các cột cố định không lệch/chồng lên nhau; phần còn lại cuộn bình thường; header/body và divider khớp nhau.

**`TABLE-PAGINATION` — luôn có phân trang:** mọi bảng dùng pagination của Core, kể cả bảng ít dòng và bảng trong tab/section/popup/drawer. Không bỏ pagination vì dữ liệu demo chỉ có một trang.

- Cấu hình trên đúng API của bundle đang dùng: `paginated` / `pageSize` / `pageSizes` hoặc `paginate` của option; không tự dựng một footer phân trang giả. Giữ page size đã có của màn; màn mới mặc định 10 dòng, **bộ lựa chọn số dòng theo mặc định của Core bundle đang nạp** (BA 2026-11-02), không tự đặt bộ khác nếu không có yêu cầu riêng.
- Hiển thị phạm vi bản ghi, tổng số, chọn số dòng/trang và điều hướng theo Core; kiểm hoạt động khi lọc, đổi số dòng, đổi trang và reload. Lọc lại đưa về trang hợp lệ; tổng số phản ánh tập dữ liệu đang lọc.
- Bảng tree phân trang theo nhánh gốc, giữ con cùng cha, khóa bản ghi và STT theo cấu trúc cây; không cắt riêng con sang trang khác. Tổng số/phạm vi theo đơn vị nhánh gốc của pagination.
- Nhóm thao tác cạnh pagination tuân theo `TABLE-FOOTER`. Trạng thái không có dữ liệu theo Core; không tự thêm vùng trắng để giữ chiều cao.

**`TABLE-FOOTER` — vị trí footer và chiều cao bảng:** áp dụng toàn bộ prototype, mọi role và các bảng trong trang/tab/section/popup/drawer. Footer của Core nằm ngay sau vùng nội dung bảng hoặc empty state. Không ép giãn bảng hay chèn khoảng trắng để đẩy footer xuống đáy màn hình; đây không phải yêu cầu của Core UI Kit.

- **Khi bảng có dữ liệu, footer luôn hiển thị đủ ba button theo thứ tự Tải lại → Export → Thiết lập** (BA 2026-10-30), kể cả chỉ có một dòng hoặc một trang. Áp dụng mọi bảng trong phạm vi trên; không tự ẩn Export hoặc một trong ba button vì là minh hoạ, bảng ít dòng hay chưa có yêu cầu riêng về xuất dữ liệu.
- Dùng cấu hình/API công khai của đúng bundle Core để bật đủ ba thao tác; ví dụ trong bundle mẫu dùng `sd-table.option`, đặt `reload.visible`, `export.visible`, `config.visible` thành `true`. Giữ style/icon/nhãn và nhóm footer của Core; không tự dựng nhóm button thay thế. Hành động Export phải có xử lý tải tệp, theo phạm vi dữ liệu đã quy định cho màn.
- Kiểm đủ ba button khi mở bảng có dữ liệu, sau lọc còn kết quả, sort, đổi số dòng/trang, tải lại và dựng lại bảng. Khi kết quả hiển thị rỗng, dùng trạng thái empty của Core; khi có dữ liệu trở lại, cả ba button phải xuất hiện lại.
- Bảng ít dòng lấy chiều cao theo nội dung. Không dùng `flex-grow: 1`, chiều cao tối thiểu theo viewport hoặc spacer để lấp phần trang còn trống giữa dữ liệu và footer.
- Khi dữ liệu dài hơn vùng hiển thị, cho phép vùng dữ liệu co lại và cuộn; footer vẫn ở ngoài vùng cuộn dữ liệu, giữ cấu trúc/action/phân trang của Core.
- Khi lọc, đổi số lượng/trang, mở/đóng cây hoặc resize, chiều cao cập nhật theo nội dung; không giữ khoảng trống của trạng thái trước. Empty state giữ minh họa và spacing của component, không thêm vùng trắng bên dưới.
- Sửa ở layout dùng chung và đồng bộ các bản Core/bundle thực sự đang được dự án dùng; tại dự án nguồn là `design-system/core/styles/layout.css`, `loans-kit` và `catalog-kit`; tránh CSS vá riêng từng màn hoặc thay cấu trúc component Core.

## 12. Phụ thuộc Core

Bộ rule viết trên **Core UI Kit** (`@sd-angular/core` 19.0.10; bản HTML/Web Component của Prototype Kit mô phỏng cùng bộ component). **Hình ảnh** (màu, font, bo góc, bóng, focus) của Prototype Kit theo theme **components.build** từ 2026-11-18 — nguồn giá trị duy nhất `design-system/core/styles/theme.css`; rule nào nói "màu primary / xanh / token" thì đọc theo token của theme đó, không theo bảng màu `portal-fins` cũ. Trước khi áp dụng ở một repo, kiểm repo đó có đủ các mục dưới đây; mục nào thiếu hoặc khác tên thì ghi vào tài liệu áp dụng (§1.3) cùng cách thay thế, không tự bỏ rule liên quan.

### 12.1. Component và API mà rule dùng

| Component | API / thuộc tính được rule nhắc tới | Rule liên quan |
|---|---|---|
| `sd-button` | `type` (`fill` / `light` / `link`), `color="primary"`, `size="sm"`, `prefixIcon` (vd `save`), tooltip, disabled/loading | `HDR-*`, `BTN-SAVE-ICON`, `POPUP-*` |
| `sd-badge` | token trạng thái của Core (vd `new` = `circle`/info, `waiting`), icon + text; helper ánh xạ trạng thái (`sdStatusBadgeAttrs` / `STATUS_MAP` hoặc tương đương) | `STATUS-CORE`, `HDR-LAYOUT` |
| `sd-section` | `noPaddingBody`, `icon` / `iconColor`, thuộc tính cho/không cho thu gọn | `SECTION-*`, `LAYOUT-CORE`, `TABLE-SECTION-INSET` |
| `sd-input`, `sd-select`, `sd-textarea`, `sd-date…` | `viewed` (field view), `disabled`, `multiple` + checkbox, search trong dropdown, nhãn nổi, lỗi inline | `FIELD-MODE`, `SELECT-REAL-OPTIONS`, `EF-*`, `POPUP-REASON-REQUIRED` |
| `sd-table` | `option`: `paginate` (`pageSize`, `pages`), `reload` / `export` / `config` `.visible`; cột `type: 'link'` | `TABLE-*` |
| `sd-modal` | `title`, `width` (vd `sm`), slot footer công khai (`sdFooterRight` / `sdFooterLeft`), đóng bằng X/Escape | `POPUP-*`, `NAV-UNSAVED` |
| `sd-side-drawer` | độ rộng (mẫu 800px), header/body/footer, đóng và trả focus | `HISTORY-CORE` |
| `sd-stepper` / `sd-step` | `selectedIndex`, `completed`, `icon` | `NAV-WORKFLOW*` |
| `sd-data-state` | `state="empty"`, `title`, `message` | `HISTORY-EMPTY`, `REF-EMPTY` |
| `sd-inform`, Notify / Confirm service | severity, vị trí, đóng; Notify sau tác vụ | `COPY-*`, `INFORM-RECORD` |
| Page header, External filter | pattern header trang (`sd-page` / page-header) và filter-bar của Core | `HDR-*`, `EF-*` |

### 12.2. Token, utility và bố cục

- **Utility:** `p-16`, `px-16`, `py-8`, `pt-16`, `gap-8`, `m-0`, `T20M` (20/500/28), `T16M` (16/500/24). Thang khoảng cách là pixel.
- **Token:** `--space-4` (16px), `--space-5`, `--space-6` (24px), `--space-24` (dùng cho khung stepper 480/768px), `--radius-md`, `--border-primary`, `--sd-info` (màu link bảng).
- **Bố cục trang** (tên của Prototype Kit): `.content-zone`, `.form-page-wrapper`, `.form-grid-2` / `.form-grid-4`, `.form-sub-group` / `.form-sub-group-content`, `.form-field-group`, `.c-page-header`, `.c-table-link`. Repo khác tên class thì ánh xạ sang cấu trúc tương đương và giữ đúng số đo.

### 12.3. Không có trong Core — dự án phải tự có hoặc tự dựng

| Thứ rule cần | Ghi chú |
|---|---|
| Timeline Lịch sử (chấm + đường nối + card) | Dựng một lần theo số đo `HISTORY-CORE`, dùng chung cho mọi module; trở thành mẫu `REF-HISTORY` / `REF-CATALOG-HISTORY`. |
| Helper cố định cột | Theo `TABLE-FREEZE`; trở thành mẫu `REF-FREEZE`. |
| Wrapper workflow + tab Chi tiết, hàng bước con cuộn ngang | Theo `NAV-WORKFLOW*`, `NAV-SUBSTEP`; trở thành `REF-WIZARD-SHARED` / `REF-SCROLL`. |
| Bảo vệ thay đổi chưa lưu, so dirty với bản ban đầu | Theo `CTA-DIRTY`, `NAV-UNSAVED`; trở thành `REF-FORM` / `REF-MODE`. |

### 12.4. Số đo phụ thuộc bản Core — đo lại khi đổi phiên bản

| Số đo trong rule | Giả định của bản Core hiện tại |
|---|---|
| `POPUP-FOOTER-GAP` = 24px | Footer `sd-modal` sẵn có padding trên 8px, cộng `pt-16`. |
| `LAYOUT-CORE` = 24px | Lưới dùng `--space-6`; host field có `padding-top` 4px chừa nhãn nổi (không tính). |
| `NAV-WORKFLOW-SPACING` 480 / 768px | `--space-24` = 96px. |
| `TABLE-PAGINATION` bộ số dòng | Mặc định Core của Prototype Kit hiện là 5 / 10 / 25. |
| `TABLE-CODE-REGULAR` = 400 | Prototype Kit hiện đặt link bảng `.c-table-link` `font-weight: 500` (kit tự thêm — catalog Core 19.0.10 không định kiểu riêng cho link bảng); phải đưa về 400 ở stylesheet dùng chung. |
| `HDR-SPACING`, `SECTION-HEADER-ICON` | Padding/typography lấy từ utility ở §12.2. |

### 12.5. Repo Angular dùng trực tiếp `@sd-angular/core`

Tên component và input giữ nguyên (`[option]`, `prefixIcon`, `noPaddingBody`, `viewed`…), chỉ đổi cú pháp binding. Pattern HTML của Prototype Kit (`data-pattern="page-header"` / `filter-bar`, `.content-zone`) ánh xạ sang `sd-page` và bố cục tương đương của ứng dụng. Số đo và hành vi trong rule vẫn phải đạt trên bản render; đối chiếu input/output với tài liệu đúng phiên bản thư viện, không đoán API.

<!-- Stable ID convention for this rule book:
     Keep existing DS-COMP anchors and Rule IDs stable when revising their content.
     REF-* names identify reference sources, not new component or business-requirement IDs.
     For projects using PRISM, new SCREEN/DS-COMP items use atomic issuance:
       python .prism/core/tools/get_next_id.py --type {SCREEN|DS-COMP}
     Put each issued anchor on its own line: &lt;!-- ID: X-NNN --&gt;.
     Strict format: [A-Z]+(?:-[A-Z]+)*-\d{3,}.
     Other projects retain the existing IDs and use their own ID-issuance mechanism;
     importing this UI rule book alone does not require installing PRISM. -->
