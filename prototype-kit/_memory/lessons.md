# Kinh nghiệm vận hành AI trên kit này

Quy trình điều phối (Orchestrator/Worker, brief phải có gì, cách giao việc cho Codex, nghiệm thu, đặt tên phiên) nằm ở skill `orchestration` — `.claude/skills/orchestration/SKILL.md`. File này **không chép lại**, chỉ ghi những gì riêng của kit này.

## Brief cho việc trên kit này phải thêm

Ngoài những gì skill yêu cầu:

- **Cấm chạm `/design-system/`.** Gặp chỗ DS thiếu thì viết custom trong file prototype kèm comment lý do, hoặc ghi một dòng gửi PD trong changelog.
- **Cấm chạm bản đóng băng** của feature (bản khớp QC, giữ làm mốc so sánh).
- **Giữ CRLF** cho file HTML/CSS của prototype. Ghi lại bằng LF làm diff phình hàng nghìn dòng giả.
- **Đọc mục "Bẫy đã gặp"** trong `_handoff.md` của feature nếu có.
- Nhắc Worker rằng `AGENTS.md` ở root là nguồn quy ước, nhưng nó **không chứa bối cảnh phần việc đang giao** — cái đó chỉ nằm trong brief.
- **Cấm đọc, ghi, xoá `_memory/session-handoff.md`.** File đó thuộc về phiên đang đối thoại với Builder; Worker ghi vào là mất bàn giao. Ràng buộc này cố ý không nằm trong skill `orchestration` vì skill đó phải dùng được ở repo khác — nên brief của kit này phải tự mang theo.

## Kiểm công cụ nâng trang: so chữ TRÊN MÀN HÌNH theo từng component, ba bản (2026-10-15)

Đợt 2026-10-14 kiểm "0 lỗi JS, cấu trúc thẻ không lệch, kịch bản tương tác chạy" — vẫn lọt lỗi làm cột / dòng biến mất: bảng JS đổ dòng
(`<tbody id>` rỗng) bị đổi thành `sd-table` cố định. JS không lỗi (chỉ `getElementById` ra null rồi `return`), thẻ vẫn cân. Phép bắt được:
gắn `data-cid` lên mọi `sd-*` của trang gốc, mở **kit cũ · kit mới chưa nâng · kit mới đã nâng**, so tập chữ đang hiện (bỏ chữ icon) của từng
`data-cid` và cả trang. "cũ → chưa nâng" = kit tự đổi; "chưa nâng → đã nâng" = công cụ đổi — chữ mất ở bước này gần như luôn là lỗi công cụ.
Bộ trang: trang gốc + preview cũ + **mọi khối ```html trong tài liệu cũ** (thứ AI chép nhiều nhất) + trang mẫu chứa đúng ca Builder gặp.
Bài học phụ: phần tử con có id / lớp JS dùng làm móc → coi cả khối là của JS, đừng đổi; markup trong `<!-- -->` của template không phải nội dung.

## Prototype thật: so chữ chưa đủ — ghi lại SELECTOR JS của trang tìm được gì ở bản cũ / bản mới (2026-10-15)

Bài so chữ 193 trang mẫu đã sạch mà trang thật của Builder vẫn vỡ: người dựng trang viết helper riêng (`table-freeze-columns.js`,
`multi-filter.js`…) và CSS `nth-child` bám vào DOM BÊN TRONG component kit cũ. Cách bắt nhanh: bọc `querySelector(All)` / `closest` bằng
`addInitScript`, chỉ ghi lời gọi có stack từ `prototypes/`, so số phần tử tìm được bản cũ ↔ bản mới — selector "cũ có, mới không" chính
là móc gãy (ra `.sd-dropdown-item`, `input.sd-input`, `tbody tr` lệch vì `tr.c-detail-row`…). Thêm hai bẫy: (1) MutationObserver là bất
đồng bộ — khối popup kit định tách ra overlay vẫn nằm trong thẻ khi JS của trang chạy đồng bộ ngay sau khi vẽ; (2) dựng lại bản gốc
từ `_pre-migrate/` trước khi so, đừng so trên bản Builder đã nâng bằng công cụ cũ.

## Đổi markup tự động trên trang có JS: ba lưới an toàn (migrate-components 2026-10-14)

- **Kiểm cú pháp sau khi đổi**: mỗi `<script>` vốn chạy được phải còn chạy (`vm.Script`) — đổi markup trong chuỗi JS mà đoán sai dấu nháy
  là JS chết cả trang, không báo gì trên màn hình. Hỏng → đổi lại chỉ HTML tĩnh.
- **Lexer JS tối thiểu phải biết chú thích và regex literal** — bản đầu đổi cả markup nằm TRONG chú thích JS vì một `/'/g` phía trước làm lệch trạng thái chuỗi.
- **`classList.add/remove` luôn ghi lại thuộc tính** (sinh mutation dù không đổi) → MutationObserver tự kích chính nó, treo trang. Luôn kiểm `contains` trước.
- Đổi phần tử mà JS cũ còn giữ tham chiếu / gắn listener (select dựng bằng `innerHTML` rồi `addEventListener` ngay sau) → đừng THAY phần tử;
  giữ nó làm nguồn dữ liệu (ẩn) và vẽ component Core cạnh nó (proxy).
- Kiểm hành vi bằng chính JS cũ của trang (gọi `openDrawer()`, `classList.add('open')`…), không chỉ nhìn ảnh: ảnh chụp không thấy nút X không đóng được.

## AI chép prototype mẫu trong kit — mẫu lệch Core thì trang sinh ra lệch theo (inform 2026-10-14)

- Component đã khớp catalog chưa đủ: nếu prototype trong kit còn khối tự dựng cùng chức năng (dải báo bằng `div` tô `--color-*-50`), AI sinh trang mới
  chép khối đó chứ không dùng `sd-*`. Mỗi lần đồng bộ một component, quét luôn prototype của kit tìm bản tự dựng tương đương và đổi theo.
- Bảng ❌/✅ trong `generate-components.md` phải ghi **dạng sai thật sự hay gặp** (markup AI đang viết), không chỉ dạng sai kinh điển (`div.alert`).

## Đổi nền chung (reset, thang khoảng cách, gỡ API) là làm vỡ MỌI trang cũ — kèm luôn công cụ nâng (2026-10-14)

- Đổi reset / thang tiện ích / gỡ thuộc tính chỉ sửa các trang **trong kit**; trang Builder dựng ở nơi khác bằng kit cũ vỡ khi thay design-system
  mới vào. Mỗi lần đổi nền, cập nhật `ai-instructions/tools/migrate-prototype.mjs` (bảng SP, GONE, fixer) trong CÙNG bản vá.
- Kiểm tra trên **bản gốc chưa sửa** của prototype + design-system mới (`mix2/` = prototypes cũ + design-system hiện tại), không trên trang kit
  đã sửa tay — chụp ảnh so với bản cũ, chạy lỗi JS, chạy lại lần hai phải bỏ qua hết.
- Reset tương thích chỉ đặt lên **thẻ trang tự viết** (`data-legacy-reset`) và dùng `:where()` để độ ưu tiên đúng bằng `*{}` cũ — `*` thật sẽ
  phá đệm / lề bên trong `sd-*` đã theo Core.
- Phần không chắc (đổi `slot="footer"` → `sdFooter` mất căn phải, `color="black"` không có màu tương đương) thì **báo**, đừng đổi.
- **Đo computed style của từng thẻ trang viết, cũ vs mới** (gắn `data-pid` theo thứ tự thẻ cho cả hai bản → so margin/padding/gap). Một bộ
  prototype khớp chưa nói gì về prototype khác: v1 khớp cẩm nang nhưng trang AI viết kiểu khác vẫn lệch 60 chỗ. Luôn thêm một trang mẫu cố tình
  dùng các thói quen khác (lớp Tailwind không có trong kit, CSS trang đè tiện ích, inline style) vào bộ thử.
- Đổi thư viện tiện ích thì so cả **tập lớp** (lớp trước vô tác dụng nay có nghĩa) lẫn **độ ưu tiên** (`!important`), không chỉ giá trị.

## Bẫy khi đổi component sang DOM Material (sd-tab-group 2026-10-14)

- **Giữ thẻ con mà JS trang đang dùng** (`sd-tab`): trang tìm `group.querySelectorAll('sd-tab')`, gỡ `sd-tab`, đặt `data-*` lên
  nó. Dời nó vào chỗ Angular đặt nội dung (`.mat-mdc-tab-body-content`) với `display: contents` → hộp vẫn như catalog.
- **MutationObserver tự kích chính nó**: dời node của mình cũng sinh mutation (bất đồng bộ — cờ `_building` không chặn được).
  Gọi `observer.takeRecords()` ngay sau thao tác DOM của mình, và chỉ phản ứng khi node đổi là đúng loại cần theo dõi.
- **Bản chụp tĩnh của catalog ≠ mã thư viện ở vài chỗ** (vd lớp stretch vẫn còn khi mẫu khai `[stretchTabs]="false"`). Đọc
  template trong `fesm2022` để biết hành vi thật, ghi lệch vào known-gaps.

## Bẫy khi đổi DOM của pattern dùng chung (page-header 2026-10-14)

- **Giữ lớp móc cũ.** Prototype và trang preview tìm theo `.page-header-actions`, `.page-header-content`, `.page-title`,
  `.page-header .page-tab-zone .tab` (kể cả bản đóng băng không được sửa). Đổi DOM thì gắn lại đúng các lớp đó lên phần tử
  tương ứng, gỡ CSS hình của chúng, rồi chạy lại kịch bản tương tác + so hành vi tab với bản trước (`round/agents/ph-tabs.mjs`).
- **`interpolate()` của pattern-loader không hỗ trợ `{{#if}}` lồng nhau** — regex non-greedy dừng ở `{{/if}}` đầu tiên.
  Điều kiện con thì tính sẵn thành một placeholder (vd `{{primary-icon-attr}}`).
- **Lớp tiện ích sd-core là `!important`** — vùng có `d-flex` thì rule ẩn cũ `display:none` (không `!important`) mất tác dụng
  (`memory-page` hiện lại nút Lịch sử). Rà các rule ẩn vùng đó khi gắn lớp tiện ích lên DOM pattern.
- **Nút có icon thì `textContent` gồm tên icon** ("saveTạo"). So nhãn `sd-button` bằng `_title`.
- **Thay markup cũ bằng component mà không sửa được trang dùng nó** (bản đóng băng): làm cầu tương thích — gắn lớp móc cũ lên
  DOM của component, đồng bộ hai chiều trạng thái (`.active` ↔ `selectedIndex`) bằng sự kiện + MutationObserver, loại DOM mới khỏi
  CSS cũ bằng `:not(:where(...))` để không đổi độ ưu tiên. Kiểm cả đường đổi trạng thái bằng code, không chỉ bấm tay.

## Bẫy khi chép CSS catalog có scope `#c-xxx` sang kit (đợt ô số dòng/trang 2026-10-14)

- **Đổi scope phải giữ nguyên tương quan độ ưu tiên.** `#c-table X` → thay `#c-table` bằng MỘT tiền tố chung cho mọi rule
  (vd `sd-table .mat-mdc-paginator`), đừng mỗi rule một kiểu: lần đầu đổi lệch tiền tố làm ô 84px thành 230px, chữ 14px thành 16px.
  Rule mà selector bắt đầu bằng chính lớp tiền tố thì nhân đôi lớp (`.mat-mdc-paginator.mat-mdc-paginator`), cẩn thận lỗi nối
  chuỗi kiểu `.mat-mdc-paginator.mat-mdc-paginator-page-size`. Nghiệm thu bằng computed style + toạ độ từng nút, không chỉ ảnh.
- **Lớp Material dùng chung nhiều nơi** (`.mat-mdc-select-min-line` có ở cả ô lọc cột lẫn ô số dòng) — selector kiểm thử phải
  khoanh vùng cha (`.mat-mdc-paginator-page-size …`), nếu không `$eval` lấy nhầm phần tử đầu tiên.

## Bẫy khi chuyển HTML thuần sang sd-* (đợt dọn prototype 2026-10-14, 6 Worker cùng gặp)

- **`sd-button` gỡ `title` khỏi thẻ host sau khi vẽ** (nhãn nằm ở `_title`). Selector `sd-button[title="Tạo"]` không bao giờ khớp;
  chép markup bằng `outerHTML` thì nút mất chữ. Tìm nút theo chữ / id / `data-*`, đừng theo `title`.
- **`sd-button` phát lại click trên chính host** — listener `e.target.closest('button')` không bắt được; dò cả `sd-button`.
- **`sd-textarea` không đọc nội dung con** — giá trị phải là attribute `value`. `sd-section` **dời** nội dung vào khung riêng nên
  selector con trực tiếp `sd-section > …` trượt.
- **`sd-select` không có `.options` / `.selectedIndex` / `<option>`**: viết lại theo `items` + `value` + `sd-change`; đổi kiểu ô
  (số ↔ ngày ↔ danh sách) = thay hẳn thẻ sd-*, không đổi `input.type`. `sd-select` không bắn `change` — chỗ theo dõi "đã sửa" phải
  nghe `sd-change`.
- **Bảng `sd-table addable` có ô `sd-date`**: host `sd-table` `overflow:auto` → phải mở overflow cả host (không chỉ
  `.c-container`/`.c-table`) rồi bo lại góc trên hàng tiêu đề.
- **Chuẩn hoá NFD không tách "đ"** — so khớp không dấu phải thay `đ → d` riêng.
- **Song song nhiều Worker trên cùng kit**: chia theo FILE, brief chung có kịch bản kiểm (`pagecheck.mjs`), Orchestrator chạy lại
  toàn bộ kịch bản tương tác + ảnh trước/sau mọi trang sau khi gom — Worker không thấy được thay đổi của nhau.

## Ô nhập trong dòng bảng: vạch lỗi cố định làm lệch đệm (2026-10-14)

`mat-form-field` luôn chừa 20px vạch lỗi bên dưới (`.mat-mdc-form-field-bottom-align::before` cao 16px + hint/lỗi
`position:absolute`). Trong dòng bảng, chỉnh đệm `td` không bao giờ cân được trên/dưới vì 20px đó nằm trong ô. Cách
đúng là bật lại hành vi `subscriptSizing="dynamic"` của chính Material (bỏ `::before`, hint/lỗi `position:static`) và
nhớ trả `--sd-field-sub` về 0 cho các ô có popup bám mép dưới khung. Đo bằng cả dòng có lỗi lẫn không lỗi.

## Đối chiếu theo trang tài liệu SPA: dựng lại trang demo thật, đừng đoán (stepper 22.3.1, 2026-10-14)

- Trang `sdcorejs.github.io/sdcorejs-angular/<ver>/…/examples` là SPA — WebFetch chỉ ra metadata. Nguồn thật:
  `git clone` repo tài liệu (nhánh `release/angular-3.1`, demo ở `showcase/src/app/pages/components/<tên>/`) +
  `npm pack @sdcorejs/angular@<ver>`. gh API bị chặn nhưng `git clone https://…` vẫn chạy.
- Dựng một app Angular tối thiểu nạp đúng file demo (`provideAnimations`, `provideSdIcon({defaultFontSet:'material-icons-outlined'})`,
  `SD_CORE_CONFIGURATION {language:'vi'}`, `sd-core.scss`) rồi build tĩnh. Angular CLI 22 đòi Node ≥ 22.22 → tải
  `node-linux-x64` từ npm chạy thẳng, không cần nvm; TypeScript phải đúng dải CLI hỗ trợ (6.0).
- So DOM + style tính toán node-theo-node giữa trang thật và trang kit, **sau cùng một chuỗi thao tác** (bấm, gõ,
  bàn phím, chuột). Tiêm bảng màu kit vào trang thật để chỉ còn khác biệt cấu trúc.
- CSS emulated của Angular (`[_nghost-x]` / `[_ngcontent-x]`) chép sang kit bằng `:is(host, .sd-ng)` / `:not(.sd-ng)`:
  giữ đúng độ ưu tiên (0,1,0) của attribute nên thứ tự thắng/thua giữa các rule y như trang thật.
- Component chuyển nội dung trang vào khung riêng: dựng khung **một lần** cho mỗi bố cục, các lần render sau chỉ thay
  header / lớp / `inert`. Dựng lại khung mỗi lần là mất focus giữa lúc người dùng đang gõ.
- Lớp `cdk-focused cdk-{keyboard|mouse|program}-focused` và `aria-disabled` của header đổi theo NGUỒN focus và lịch sử
  chọn bước (quirk của Angular) — phải mô phỏng FocusMonitor thì mới khớp, đừng "dọn" cho gọn.

## Đối chiếu DS: tra đúng nguồn

**Nguồn chuẩn là portal `https://sdcorejs.github.io/portal-template/`, không phải npm.** Trên npm có `@sd-angular/core` trông rất giống nhưng là package khác và API khác. Lấy nhầm nguồn đã gây hai lỗi trong cùng một phiên: báo động nhầm rằng mirror "lệch mặc định", và thêm vào mirror một input mà thư viện thật không có. Quy tắc nằm ở `AGENTS.md`.

**Tra cả nhóm Utility, đừng chỉ tra nhóm Component.** Tooltip của portal nằm ở `Utility` dưới dạng directive `sdTooltip`. Rà xong 27 link trong menu Component rồi kết luận "portal không có tooltip" là sai, và suýt dẫn tới gỡ bỏ một thứ vừa làm đúng. Mất công một lần kiểm thêm rẻ hơn nhiều so với gỡ nhầm rồi dựng lại.

**Portal là SPA - deep link `/component/<tên>` trả 404 khi fetch, nội dung không nằm trong HTML.** Muốn lấy API chính xác thì không đọc trang render, mà lấy thẳng nguồn:

1. `git clone --depth 1 https://github.com/sdcorejs/portal-template` — repo public, có `src/modules/component/features/<tên>/` là trang demo đúng của portal, xem được luôn danh sách `[input]` mà demo truyền.
2. `npm pack @sdcorejs/angular@<version trong package.json của portal>` — gói có `types/*.d.ts` (đủ input/output + kiểu), và `fesm2022/*.mjs.map` **có `sourcesContent`**, tức lấy lại được nguyên văn `.component.html` và SCSS đã biên dịch của thư viện.

Đây là cách duy nhất lấy được giá trị **mặc định** và **tên class DOM** chuẩn xác. Đọc trang portal bằng mắt chỉ thấy demo, không thấy mặc định khi không truyền gì.

Lưu ý: `package.json` của portal ghi `@sdcorejs/angular` — cảnh báo "npm là nguồn sai" ở trên là nói về package **khác tên** `@sd-angular/core`. Lấy đúng tên gói thì npm là nguồn hợp lệ, thậm chí là nguồn tốt nhất.

**Thứ tự đúng khi mirror một component:** đọc portal trước, dựng sau. Phiên này làm ngược - dựng theo trí nhớ và theo README npm rồi mới đối chiếu - nên phải sửa lại tên thuộc tính, mặc định vị trí, và gỡ input thừa.

**Custom element nằm trong `<template>` thì chưa được nâng cấp.** Dò `template.content.querySelector('button')` để xem một `sd-button` có trong đó không sẽ ra rỗng, vì bên trong `<template>` chưa có DOM thật của component - chỉ có thẻ `<sd-button>` chưa chạy. Đã dẫm: kết luận nhầm là Worker bỏ sót ví dụ nút bấm, suýt đi "bổ sung" một thứ đã có và làm hỏng ví dụ đang đúng. Muốn kiểm thì dò chính tên thẻ (`sd-button`), hoặc kiểm sau khi nội dung đã được chèn vào trang.

**Ba lần trong một phiên, cùng một kiểu sai: kết luận về thứ chưa mở ra xem.** "Portal không có tooltip" (chưa xem nhóm Utility), "chế độ template thì bỏ padding" (chưa đo khung thật), "Worker bỏ sót ví dụ nút" (dò sai chỗ). Cả ba lần phép đo đều chạy đúng - cái sai là câu hỏi. Trước khi kết luận một thứ *không tồn tại*, hỏi lại: mình đã nhìn đúng chỗ nó nằm chưa?

## Đối chiếu Portal: hai bẫy đo đạc đã trả giá

**Modal của Portal đứng yên ở `transform: scale(0.8)`, mọi số rect nhỏ đi 1,25 lần.** Hiệu ứng mở không chạy hết trong khung trình duyệt điều khiển bằng script, nên modal dừng ở trạng thái thu nhỏ. `getBoundingClientRect()` trên nó cho ra 45px thay vì 56px, 26x26 thay vì 32x32, icon 16px thay vì 20px - và không có gì báo cho biết. Đã giao nguyên bộ số sai cho thợ, thợ dựng đúng theo số sai, mất một vòng sửa.

Quy tắc: **trên Portal đọc `getComputedStyle().height`, đừng đọc `getBoundingClientRect().height`.** Computed CSS không bị transform bóp. Màu, padding, border-radius, font-size, font-weight thì rect hay computed đều đúng - chỉ kích thước hình học mới sai. Dấu hiệu nhận ra: ra số lẻ kiểu 44.8, 25.6, 20.8 thay vì số tròn. Thấy vậy thì kiểm `getComputedStyle(el).transform` ngay.

**Gán `element.scrollTop` bằng script KHÔNG bắn sự kiện `scroll`.** Kiểm scroll tracking của `sd-anchor` bằng cách gán `scrollTop = 1300` rồi đọc mục active: không đổi. Suýt kết luận bản sửa không ăn. Thật ra listener chưa bao giờ nhận được sự kiện nào. Cách phát hiện rẻ: **tự gắn thêm một listener đối chứng của mình rồi đếm** - nó cũng nhận 0 sự kiện, chứng minh vấn đề nằm ở phép đo. Muốn kiểm scroll thì cuộn thật bằng thao tác chuột.

## Hai bẫy vòng đời của Web Component trên kit này

Cả hai đã gây lỗi thật, phải đưa vào brief cho mọi component mới.

**`attributeChangedCallback` chạy TRƯỚC `connectedCallback`, và `isConnected` đã là `true`.** Khi trình duyệt phân tích HTML gặp `<sd-tab-group variant="pills">`, thứ tự là upgrade → `attributeChangedCallback` cho từng observed attribute → RỒI mới `connectedCallback`. Ở bước giữa element đã nằm trong document nên guard `if (!this.isConnected) return;` KHÔNG chặn được. Hàm nào đọc thuộc tính do `_render()` tạo ra (`this._wrapper`...) mà không tự guard sẽ ném TypeError một lần mỗi instance. Giao diện vẫn chạy vì `connectedCallback` dựng lại sau đó, nên rất dễ bỏ sót - phải mở console mới thấy. Guard đúng là `if (!this._wrapper) return;` ở đầu hàm.

**Listener gỡ trong `disconnectedCallback` mà chỉ gắn trong nhánh chạy-một-lần thì mất vĩnh viễn.** `SdAnchor` gắn listener cuộn bên trong `_render()`, trong khối `if (!this._wrapper) {...}`. Element bị chuyển chỗ trong DOM → `disconnectedCallback` gỡ và null hoá → `connectedCallback` chạy lại → `_render()` thấy `_wrapper` đã có nên bỏ qua cả khối → listener không bao giờ gắn lại. Trên kit này chuyện này xảy ra THẬT chứ không phải giả định: `sd-section` và `pattern-loader` đều di chuyển node lúc dựng trang, nên cả 4 anchor trên trang preview đều hỏng trong khi anchor dựng tay thì chạy. Khuôn đúng đã có sẵn trong file - xem `_resizeBound` của `SdTabGroup`: gắn trong `connectedCallback` với guard `if (!this._xxxBound)`.

**Cách kiểm nhanh lớp lỗi thứ hai:** dựng component mới bằng tay, đọc cờ listener (ra `true`), rồi chuyển chính nó sang một `div` khác và đọc lại. Ra `false` là dính.

## Bốn cách đo đúng câu hỏi sai, đã trả giá trong một phiên

Cùng một mẫu: phép đo chạy đúng, câu hỏi sai. Hai lần đầu chỉ suýt, hai lần sau tốn thật một vòng giao việc.

**Đo rect khi phần tử đang có `transform`.** Modal của Portal đứng yên ở `scale(0.8)` nên mọi số `getBoundingClientRect()` nhỏ đi 1,25 lần mà không có gì báo. Đọc `getComputedStyle().height` thay vì rect. Dấu hiệu: ra số lẻ kiểu 44.8, 25.6, 20.8.

**Gán `scrollTop` bằng script không bắn sự kiện `scroll`.** Kiểm scroll tracking kiểu đó thì listener không bao giờ chạy, trông y hệt component hỏng. Cách phát hiện rẻ: tự gắn thêm một listener đối chứng rồi đếm - nó cũng nhận 0 sự kiện là biết lỗi nằm ở phép đo. Muốn kiểm thì cuộn thật bằng thao tác chuột.

**So kích thước giữa các instance khác nội dung.** `sd-chip-calendar` trên trang đo ra 52/92/76px, báo động lệch. Thật ra chúng chứa số chip khác nhau nên xuống dòng khác nhau; dựng ba instance RỖNG cùng nội dung thì ra đúng 28/36/44. So kích thước thì phải cùng nội dung.

**Selector khớp nhầm phần tử bọc.** `[class*="chip"]` khớp vào `.qb-chips` - cả hàng chip - chứ không phải `.qb-chip`. Báo lệch 1px và giao hẳn một vòng sửa cho thứ vốn đã đúng. Trước khi báo một con số là lệch, in ra `className` của phần tử vừa đo để chắc đang đo đúng cái mình nghĩ.

**`naturalWidth === 0` không có nghĩa là ảnh hỏng.** Ảnh có `loading="lazy"` nằm dưới màn hình thì `complete` là `false` và `naturalWidth` là 0. Suýt báo 24 ảnh vỡ. Ép cùng chuỗi `src` vào một `new Image()` rồi chờ `onload` mới biết thật giả.

## Bust cache là thói quen, không phải phản ứng khi nghi ngờ

Bài học "bust cache cả JS lẫn CSS" đã nằm trong file này từ trước, vậy mà vẫn dẫm thêm một lần nữa, và lần này tốn một vòng giao việc.

Lý do dẫm lại: chỉ bust khi *nghi* có gì chưa ăn. Nhưng lỗi nguy hiểm hơn là chiều ngược lại - **đo ra một lỗi không tồn tại** trên bản cũ, rồi giao thợ đi sửa thứ vốn đã đúng. Lúc đó không có gì gợi ý là nên nghi ngờ, vì "thấy lỗi" trông giống hệt "có lỗi".

Quy tắc: bust cache **trước mọi phép đo** diễn ra sau khi có bất kỳ thay đổi nào chạm `sd-components.js` hoặc `sd-tokens.css`, kể cả khi thay đổi đó do lượt việc khác thực hiện. Rẻ hơn một vòng giao việc rất nhiều.

**Thợ phản biện là tín hiệu đáng nghe.** Codex đọc mã, thấy số đo không tái hiện được bằng toán của mã trên đĩa, và nói thẳng thay vì lặng lẽ sửa theo. Nó đúng. Ràng buộc "bí thì dừng và báo, đừng đoán" trong brief có tác dụng thật - giữ nó trong mọi bản giao việc.

## Selector hậu duệ làm component lồng nhau đè lên nhau

`sd-splitter` lồng trong `sd-splitter` khác: thanh kéo của cái trong co về 4x4px trong khi cái ngoài bình thường. Markup hai bên y hệt - cùng thẻ, cùng class, cùng `data-orientation`, cùng `align-self: stretch`, không cái nào có inline style - mà computed style ra khác nhau.

Khi markup giống hệt mà kết quả khác nhau thì khác biệt nằm ở **ngữ cảnh cha**. Ở đây là rule viết bằng selector hậu duệ:

```css
sd-splitter[orientation="horizontal"] .sd-splitter__gutter { width: 4px; }
/*                                   ^ dấu cách: với tay xuống cả splitter lồng bên trong */
```

Splitter ngoài nằm ngang, splitter trong nằm dọc, nhưng gutter của cái trong vẫn là hậu duệ của cái ngoài nên ăn rule ngang. Sửa bằng selector con trực tiếp `>`.

Áp dụng chung: **component có thể lồng chính nó thì mọi rule phụ thuộc trạng thái/hướng phải dùng `>`**, không dùng dấu cách. Rà cả khối chứ không chỉ rule vừa gây lỗi, không thì lỗi tái phát ở biểu hiện khác.

## Bẫy đường dẫn asset trong component dùng chung

**`document.currentScript` chỉ khác `null` trong lúc script chạy ở cấp cao nhất.** Một hàm suy đường dẫn asset gọi nó lúc component render (trong `connectedCallback`) sẽ luôn nhận `null` và rơi vào nhánh dự phòng. Hậu quả đã gặp: ảnh empty state của `sd-data-state` trả 404 trên **mọi** trang, kể cả prototype, vì nhánh dự phòng trả đường dẫn tương đối so với trang đang mở.

Cách đúng: đọc `document.currentScript.src` **một lần** ở cấp cao nhất của IIFE, cất vào biến, rồi hàm dùng biến đó. File `sd-components.js` giờ có sẵn `sdScriptSrc` + `sdAssetPath()` - dùng lại, đừng tự ghép đường dẫn mới.

## Bẫy đo đạc trên kit này

**Đo thiếu một thuộc tính thì số nói ngược hẳn với ảnh.** Một mũi tên có `display: block` nhưng `visibility: hidden` — đo mỗi `display` thì kết luận "nó vẫn hiện", ảnh chụp lại cho thấy không có. Khi số và ảnh đá nhau, đo lại cả hai chứ đừng tin bên nào trước.

**Ảnh chụp ngay sau thao tác có thể là khung hình cũ.** Bấm nút mở lại panel, DOM báo đã mở đúng (`width: 560px`, mất class collapsed) nhưng ảnh vẫn là trạng thái đóng. Chụp lại sau một nhịp thì đúng.

**Phần tử đo ra 0x0 chưa chắc là lỗi.** Có thể nó đang `display: none` có chủ đích theo một rule trạng thái. Đọc rule CSS nào đang khớp trước khi kết luận hỏng.

**Nút bấm không phản hồi chưa chắc là lỗi.** Có thể có guard clause cố ý chặn. Đọc hàm xử lý trước khi báo lỗi.

**Phần tử nằm trong tab hoặc modal chưa mở thì đếm ra 0.** Không có nghĩa là bị xoá mất. Mở đúng nhánh rồi hãy đếm.

**`sd-section` chỉ chứa được nội dung cao tới 2000px.** `.c-section-body` dùng `max-height: 2000px` làm hiệu ứng gập (transition trên `max-height`), nên nội dung cao hơn sẽ **tràn ra ngoài khung trắng** trong khi DOM vẫn báo nằm trong section - kiểm bằng `contains()` không bắt được, phải so `scrollHeight` của nội dung với 2000, hoặc nhìn bằng mắt. Tài liệu dài thì chia mỗi mục một `sd-section` (xem skeleton Memory Page trong `generate-skeletons.md`). Chia rồi vẫn phải đo: một mục đơn lẻ vẫn có thể vượt 2000px.

**Component `sd-*` có thể khoá kích thước bằng inline style.** CSS của trang không đè được nếu không `!important`. Đọc class của nó trong `design-system/sd-components/sd-components.js` trước khi cố ghi đè. Nếu kích thước nằm trong inline style thì coi như DS chưa hỗ trợ.

**Bust cache cả trang, file CSS lẫn file JS.** File rời cache theo URL riêng, reload trang không đủ. Đã dẫm với JS: sửa `sd-components.js` của DS xong, đo trên trang thấy **y như chưa sửa** - suýt bắt thợ đi sửa lại thứ vốn đã đúng. Thêm tham số vào URL trang không bust được file rời; cách chắc ăn là `fetch(url, {cache:'reload'})` cho từng file rồi mới nạp lại trang. Với file JS thì càng dễ nhầm, vì CSS sai còn thấy lệch mắt, còn JS cũ chạy im ru và cho ra số đo của bản cũ.

**`.form-sub-group` của DS là lưới nhãn-trái, không phải tiêu đề xếp dọc.** Rule thật là `grid-template-columns: 160px 1fr`, nên đặt `.form-sub-group-label` làm tiêu đề cho một cột sẽ ăn mất 176px chiều ngang của cột đó. Đã dẫm: cột 400px còn 224px cho nội dung, thẻ người co lại và email vỡ vụn thành nhiều dòng - trong khi phép đo "hai cột có bằng nhau không" vẫn báo 400/400, tức **đo đúng câu hỏi sai**. Muốn nhãn nằm trên thì dùng riêng `.form-sub-group-label`, bỏ lớp bọc `.form-sub-group`.

**`sed` của macOS không hiểu `\b`.** Lệnh chạy, báo thành công, không đổi gì. Dùng `perl -pi -e` khi cần word boundary.

**Comment CSS liệt kê nhiều class bằng dấu `/` có thể tự kết thúc sớm.** Viết `.form-field-datetime*/.form-field-timepicker*/.form-field-datepicker*` trong một `/* ... */` để ý là "3 nhóm class, mỗi tên có hậu tố `*`" — nhưng `*/` đứng liền nhau lại chính là token **đóng comment** của CSS. Comment bị cắt cụt ngay giữa câu, phần tiếng Việt còn lại (dấu `:`, `.`, chữ có dấu) biến thành "CSS" vô nghĩa, và trình phân tích cú pháp hỏng luôn rule kế tiếp — ở đây là toàn bộ `.sd-date-suffix-btn`/`.sd-date-clear-btn` của `sd-datetime`, khiến icon suffix rơi về mặc định `<button>` của trình duyệt (khung viền + nền xám) dù `sd-date` bên cạnh (comment không dính lỗi) vẫn đúng. Triệu chứng dễ lừa: DOM/`matches()`/`closest()` đều báo đúng, không có lỗi console nào — phải so **`getComputedStyle` thật** giữa hai component gần giống nhau mới lộ ra khác biệt. Rà: bất kỳ dấu `*/` nào xuất hiện KHÔNG phải để đóng comment (kể cả vô tình trong text liệt kê) đều là nghi phạm. Khi liệt kê nhiều selector/class trong comment, tách rõ bằng dấu phẩy hoặc ngoặc đơn, không nối liền bằng `*/`.

**`min`/`max` (và các cặp tương tự) trong `@sdcorejs/angular` thường là validator hiển thị lỗi, không phải rào chặn thao tác — đọc `.ts` thật trước khi giả định.** Dẫm hai lần liên tiếp theo cùng một khuôn: mirror cũ của cả `sd-input-number` lẫn `sd-chip` đều tự suy luận "min/max chắc là chặn add/remove cho hợp lý" rồi cài `if (length >= max) return` — nhưng thư viện thật chỉ gắn `Validators.minLength`/`maxLength` vào `formControl`, không đụng gì tới `#add`/`#remove`. Hậu quả: mirror cũ **chặn nhầm** tương tác hợp lệ (không cho xoá dưới min, im lặng bỏ qua khi thêm quá max) thay vì để thao tác diễn ra bình thường và chỉ báo lỗi khi blur. Bài học: mọi input tưởng như "giới hạn số lượng" phải lần theo đúng cách thư viện DÙNG nó trong `.ts` (đi vào `Validators.xxx` = chỉ báo lỗi; đi vào điều kiện `if` bên trong hàm xử lý sự kiện = mới thật sự chặn), không suy luận từ tên attribute.

**Test tương tác có timer nội bộ (focus/blur/refocus theo `setTimeout`) phải đợi qua hết cả hai timer, không phải một.** `sd-chip` mirror đúng cơ chế thật: thêm/xoá chip xong tự lên lịch refocus ô nhập sau 100ms; blur ô nhập lên lịch "chốt touched" sau 150ms nhưng huỷ nếu ô nhập được focus lại trong lúc chờ. Test gõ Enter rồi `blur()` ngay (chỉ đợi 50ms) sẽ dính đúng cửa sổ đó: refocus 100ms kích hoạt SAU lệnh blur thủ công, focus lại ô nhập, huỷ luôn hiệu lực của blur — kết quả đo được là "lỗi min/max không hiện" dù logic tính lỗi (`_computeError()`) hoàn toàn đúng khi gọi trực tiếp. Đây là bug của **kịch bản test** (đợi chưa đủ), không phải bug component — nhưng dễ nhầm thành nhau, có thể tốn cả một vòng sửa oan. Khi test blur trên component có refocus nội bộ: đợi lâu hơn timer refocus dài nhất rồi mới blur, hoặc gọi thẳng hàm tính lỗi (`el._computeError()`) để tách bạch "logic sai" khỏi "timing race trong test".

## Popup/dropdown tự dựng phải tự `stopPropagation()`, đừng tin không khí trống là an toàn

`sd-chip-calendar` mở popup lịch bằng cách bấm vào field, toggle class `.open` — logic đúng 100% khi gọi trực tiếp (`el._openPopup()` từ console), nhưng bấm thật qua UI thì popup mở ra rồi **đóng lại ngay trong cùng một click**, trông y hệt "click không có tác dụng gì". Debug bằng console.log từng bước lộ ra: `_openPopup()` chạy xong, `_popupOpen()` trả `true` — nhưng ngay sau đó, khi `dispatchEvent` trả về, popup đã đóng lại.

Nguyên nhân: `shell.js` có sẵn một listener toàn cục "đóng mọi `.form-field-datepicker.open`/`.form-field-dropdown.open` khi click bất kỳ đâu trong document" (bubble phase, không kiểm tra nguồn gốc click, dùng chung cho `sd-date`/`sd-datetime`/dropdown khác). Listener đó nằm ở `document`, tức nó chạy **sau cùng** trong pha bubble — kể cả với chính cú click vừa mở popup, vì field (nơi mở popup) là hậu duệ của document nên bubble phải đi qua field trước rồi mới tới document. Field's handler mở popup xong, event tiếp tục nổi bọt lên, chạm listener toàn cục, bị đóng lại ngay — tất cả trong một lần click, không có gì lộ ra ở giữa.

`sd-date` đã né bug này từ trước bằng `e.stopPropagation()` ngay trong handler bấm nút mở lịch (`sd-date-suffix-btn`) — nhưng `sd-chip-calendar` (viết theo khuôn khác, dùng click trên cả field thay vì một nút suffix riêng) lại thiếu dòng đó.

Quy tắc: **bất kỳ handler nào tự mở/đóng một `.open` state bằng click trên field/nút của chính component đều phải `e.stopPropagation()`** trước khi toggle, nếu trong kit đã có (hoặc sau này có thêm) một listener toàn cục nào đó tự động đóng theo class name giống vậy. Không thấy lỗi console, không thấy gì đá nhau trong DOM tại thời điểm gọi hàm — chỉ lộ ra khi log state NGAY TRƯỚC và NGAY SAU khi `dispatchEvent`/click thật hoàn tất (không phải log bên trong hàm mở, vì bên trong hàm mở lúc nào cũng đúng).

## Phép đo đối chiếu phải tự sinh danh sách thuộc tính, và không được xanh giả

2026-10-10, mirror `sd-badge`: harness so kit với Core đã đo **1.584 thuộc tính
computed** và ra lệch 0, nhưng icon vẫn mất sạch trên trang thật. Hai lý do, cả
hai đều là lỗi của phép đo chứ không phải của code:

1. **Danh sách thuộc tính do tôi liệt kê tay** nên thiếu đúng cái bị hỏng
   (`font-family`). Từ nay: parse SCSS gốc của component, lấy mọi property nó
   khai ra, so đúng tập đó. Không được tự chọn so cái gì. Script mẫu ở phần
   button: đọc `styles:[…]` trong `.mjs` + CSS nền của Material, gom tên
   property, đổi sang camelCase, dump ra `props.json`.
2. **Hai cột hỏng giống hệt nhau nên hiệu số bằng 0.** Harness chạy trong môi
   trường chặn Google Fonts, cả Core lẫn kit đều mất font → xanh giả. Phép đo
   vi sai không bao giờ bắt được lỗi làm hỏng đều cả hai bên. Phải có thêm
   **phép đo tuyệt đối**: "font-family của mọi icon phải chứa chữ Material",
   không so với ai cả.

Hệ quả chung: một thuộc tính chỉ được coi là đã kiểm khi có assertion gọi tên
nó. "Đã so 1.584 thuộc tính" không có nghĩa là đã kiểm thuộc tính bạn đang lo.

## Đổi mặc định là việc khác hẳn với thêm input

Thêm input thì cộng thêm, không call site nào gãy. **Đổi mặc định thì mọi call
site đang có đổi theo trong im lặng.** Lần badge: `type` đổi mặc định thì tôi rà
25 chỗ rồi di trú, nhưng `fontSet` đổi mặc định filled → outlined thì tôi không
rà gì cả — vì nó không phải attribute người ta gõ tay nên tôi không xếp nó vào
loại "mặc định". Mặc định nội bộ cũng là mặc định.

Quy trình bắt buộc khi một bản mirror làm đổi mặc định hoặc đổi tên giá trị enum:
liệt kê call site, rồi ghi rõ chọn một trong ba — **di trú call site**, **giữ bí
danh**, hay **chấp nhận đổi hình thức**. Không có lựa chọn thứ tư là đổi im lặng.

## Hằng số trong thư viện không phải mặc định của ứng dụng

`DefaultSdIconSet = 'material-icons-outlined'` chỉ là giá trị dự phòng khi app
không cấu hình `ISdIconConfiguration.defaultFontSet`. Catalog portal-fins render
badge bằng `material-icons` filled — tức app thật có cấu hình khác. Tôi **nhìn
thấy mâu thuẫn đó và ghi nó vào CHANGELOG như một ghi chú "bản 19.0.10 lệch"**,
thay vì dừng lại coi là câu hỏi chưa trả lời.

Khi hằng số trong code và bản render thật mâu thuẫn nhau, đó là chốt chặn phải
gỡ, không phải footnote. Cùng loại: `border-radius` của `sd-button` — SCSS của
thư viện không khai gì cả, nó thừa hưởng theme Material của ứng dụng. Thuộc tính
mà thư viện không khai thì **không có đáp án trong thư viện**; phải nói rõ đó là
lựa chọn cấp theme và ghi vào `known-gaps.md`, đừng tự chọn rồi im.

## Triệu chứng đã dán nhãn "vô hại" sẽ thôi được coi là tín hiệu

Tôi nói "Google Fonts bị chặn trong sandbox nên icon ra chữ — artifact môi
trường, không phải lỗi sản phẩm" nhiều lần đến mức mọi bất thường dính tới font
đều tự động rơi vào nhóm đó. Lỗi font thật nấp ngay trong cái triệu chứng đã
được tuyên bố là lành tính.

Khi phải dán nhãn một hạn chế môi trường, viết kèm **cách phân biệt nó với lỗi
thật**. Ở đây: đọc `getComputedStyle(el).fontFamily` — cách này chạy được kể cả
khi font không tải nổi, nên nó tách bạch "CDN bị chặn" với "CSS sai". Có phép
phân biệt rồi thì mới được dán nhãn.

## Custom Elements chụp ảnh lifecycle callback tại `define()` (2026-10-10)

Vá `connectedCallback` / `attributeChangedCallback` / `observedAttributes` lên
prototype **sau khi** `customElements.define()` đã chạy là **vô tác dụng** — trình
duyệt đã giữ tham chiếu từ lúc define. Không ném lỗi, không cảnh báo, chỉ im lặng
không chạy. Vá method thường (`close()`, `_closeTab()`) thì lại được, vì chính code
của kit gọi chúng qua prototype.

→ Thêm hành vi vào lifecycle thì phải sửa **trong thân class**, trước `define()`.
→ Và: test cho một bản vá prototype phải khẳng định **kết quả** (`data-autoid` ra
đúng chuỗi gì), không được chỉ khẳng định "hàm đã được thay".

## Công cụ đo khoảng cách cũng phải được kiểm chứng (2026-10-10)

`rescan.py` chỉ đọc `observedAttributes` nên báo 4 input kiểu hàm của
`sd-upload-file` là thiếu, dù chúng đã có từ lâu dạng property accessor. Hệ quả hai
chiều: đẻ ra việc không có thật, và — nguy hơn — có thể che việc có thật ở chỗ khác
bằng cùng một lỗ hổng. Trước khi tin một con số do script mình viết ra, phải tự tay
kiểm vài mẫu ngược lại (lấy 2–3 cái script báo "thiếu" rồi mở code xem có thật
không), nhất là khi con số đó quyết định phạm vi cả một đợt làm.

## Test khẳng định KHAI BÁO thì không kiểm được gì (2026-10-10)

Sáu assertion dạng `ok('nhận startIndex', el.constructor.observedAttributes.includes('startIndex'))`
đều xanh, trong khi 5 trong 6 input đó **không có một dòng hành vi nào** — chúng
chỉ xuất hiện đúng một lần trong cả file, chính là ở `observedAttributes`.

Test như vậy lặp lại đúng giả định của code nên **không thể đỏ**: nó chỉ xác nhận
tôi đã gõ đúng chuỗi. Dấu hiệu nhận ra: assertion nhắc tới tên của chính cái mình
vừa viết (`observedAttributes`, `hasOwnProperty`, `typeof x === 'function'`,
`'abc' in obj`) thay vì nhắc tới KẾT QUẢ người dùng thấy.

→ Mỗi input phải có ít nhất một assertion mô tả được bằng câu nói thường:
"`startIndex=2` thì bộ đếm hiện 3 / 4", "`keyboardStep=40` thì bước dịch khác mặc
định". Viết được câu đó thì mới viết test.

## Dùng bảng do trình biên dịch sinh, đừng grep theo cú pháp (2026-10-10)

Để liệt kê input thật của component Angular, nguồn đúng là
`ɵɵComponentDeclaration<Class, "selector", _, {inputs}, {outputs}>` trong `.d.ts`:
đó là bảng chính trình biên dịch sinh ra, có cả `alias` (tên công khai, khác tên
thuộc tính — `autoIdInput` có alias `autoId`).

Grep theo cú pháp khai báo (`InputSignal`, `@Input()`) **bỏ sót im lặng** mọi
component viết kiểu khác: `sd-select`, `sd-table`, `sd-upload-file`,
`sd-autocomplete`, `sd-tree` không ra một dòng nào. Và "không ra dòng nào" thì
trông y hệt "component này không có input nào".

## Cờ boolean mặc định TRUE là cả một LỚP lỗi (2026-10-10)

Thư viện dùng `input(true, { transform: booleanAttribute })` khá nhiều:
`disableBackdropClose`, `lazyLoadContent`, `stretchTabs`, `showToolbar`, `loop`,
`zoomable`, `downloadable`, `sidebarOpen`, `showClearAll`, `addable`,
`hideNavOnMobile` *(input của gói npm 22.2.12 — 19.0.10 không có, đã gỡ 2026-10-13; `hideNav` của 19.0.10 mặc định = `isMobile()`)*. Nghĩa là **không khai = BẬT**, khai `="false"` = tắt.

`sdHasFlag` của kit thì ngược (có mặt = bật, vắng = tắt). Gặp một cờ sai kiểu này
thì phải đi soát CẢ NHÓM chứ đừng vá lẻ — dùng `sdFlagDefaultTrue()`.

## Người dùng chỉ vào một chỗ "làm khác" — tra nguồn trước khi sửa (2026-10-10)

Builder chỉ vào Inform trong catalog nói kit làm khác. Tôi sửa theo ngay, rồi đọc
mã nguồn thật mới thấy **kit vốn đã đúng** — chỉ là đang theo nguồn khác (gói npm
`@sdcorejs/angular`, đúng như AGENTS.md chỉ định lúc đó). Phải hoàn tác.

→ "Chỗ này làm khác X" là một **quan sát**, không phải một **chẩn đoán**. Việc đầu
tiên là xác định kit đang theo nguồn nào và nguồn đó nói gì, rồi mới kết luận là
lỗi mirror hay là khác nguồn. Nếu là khác nguồn thì đó là quyết định của Builder,
không phải việc tôi tự quyết.
→ Dựng đối chiếu **ba cột** (nguồn A / nguồn B / kit) rồi hỏi — rẻ hơn nhiều so với
sửa nhầm rồi phải lần ngược.

## Đổi bảng màu thì sửa test thành GIẢI TOKEN, đừng hardcode rgb (2026-10-10)

`test-stepper` hardcode `rgb(247, 242, 237)`. Đổi `--sd-primary-light` một phát là
đỏ, dù code không hỏng. Test về màu phải đọc token lúc chạy rồi so, như vậy nó
kiểm "component dùng ĐÚNG token" — điều thật sự cần kiểm — thay vì kiểm "token
đang có giá trị nào".

## Bộ chạy test phải phân biệt FAIL với CRASH (2026-10-10)

`runall.sh` đếm file crash thành `0 PASS / 0 FAIL` rồi cộng vào tổng. Một file lỗi
cú pháp vì thế **biến mất im lặng**, và tổng vẫn "0 FAIL" nên trông như mọi thứ
xanh. Thêm cột CRASH vào là lòi ngay 7 bộ test đã hỏng âm thầm từ đợt badge.
→ Tổng kết quả phải gồm ba số: PASS / FAIL / **CRASH**. Thiếu số thứ ba thì tổng
là con số trấn an, không phải con số đo.

## Công cụ đo sai lần thứ ba: đừng gộp @media vào rule gốc (2026-10-10)

`cssdiff.py` gộp mọi rule cùng selector, kể cả rule nằm trong `@media (max-width)`.
Giá trị mobile (touch target 44px) vì thế đè lên giá trị gốc, và script báo
`sd-upload-file` lệch hai chỗ vốn đã đúng.

Ba lượt liên tiếp công cụ đo sai theo ba kiểu khác nhau: regex không chịu được
comment · grep bỏ sót cú pháp khai báo khác · gộp `@media`. Mẫu chung: **công cụ
đo luôn im lặng khi nó sai** — nó không crash, chỉ ra một con số trông hợp lý.
→ Trước khi tin một danh sách "lệch/thiếu" do script tự sinh, lấy 2–3 mẫu mở code
kiểm ngược. Mất một phút, tránh được cả một đợt sửa nhầm.

## Một khoá so selector không đủ — cần hai (2026-10-11)

Script so CSS giữa hai nguồn phải khớp selector của hai bên viết khác lối. Dùng
một khoá nào cũng sai theo một kiểu:

- **Khoá "bỏ tiền tố scope"**: không khớp được catalog viết lồng sâu
  (`sd-table .c-container .c-table .c-no-data-row`) với kit viết phẳng
  (`sd-table .c-no-data-row`) → báo nhầm "kit không có".
- **Khoá "đoạn cuối"**: gộp `.c-badge .c-material-icon` với
  `.c-badge-icon .c-material-icon` — hai thứ khác nhau, cùng đoạn cuối → báo
  lệch giả.

→ Sinh **cả hai khoá** cho mỗi selector, khớp theo bất kỳ khoá nào cũng tính là có.
Chịu vài false negative còn hơn hai loại false positive. Đây là lần thứ tư công cụ
đo phải sửa; mỗi lần nó đều im lặng đưa ra một con số trông hợp lý.

## Thẻ lồng cùng tên làm cắt cụt khối cần đọc (2026-10-11)

Script tách mục catalog cắt từ `<section class="cmp" id="...">` tới `</section>`
**đầu tiên**. Markup của `sd-radio` lại có `<section class="c-section">` lồng bên
trong, nên khối cắt ra dừng giữa chừng, nuốt mất mốc `<pre class="code">` mà bước
sau cần → mục `c-radio` ra **rỗng**, hiện lên trang so sánh là hai cột trắng.

Không có thông báo lỗi nào. Nhìn ảnh thì tưởng "catalog không có ví dụ radio".

→ Cắt theo cặp thẻ thì phải **đếm độ sâu**, đừng tìm thẻ đóng đầu tiên. Và khi một
mục ra rỗng, nghi công cụ trước khi nghi nguồn.

## Test tự cộng thêm viền một lần nữa (2026-10-11)

Viết test neo nhãn nổi của ô nhập, tôi cộng thêm `+ 1` để "bù viền 1px" — nhưng
`getBoundingClientRect()` đã đo từ **mép ngoài**, viền nằm sẵn trong đó. Kết quả:
hai assertion đỏ trong khi code đúng, suýt đi sửa CSS cho vừa test.

Cùng họ với bài học "quan sát ≠ chẩn đoán": **khi test đỏ ngay lần chạy đầu, nghi
phép tính trong test trước đã**, nhất là mấy số bù trừ viết theo trí nhớ về hộp CSS.
Cách rẻ nhất để biết: in cả số đo thô ra nhãn assertion (đang làm) rồi đối chiếu
với số đo cột catalog — hai số bằng nhau mà test vẫn đỏ thì lỗi nằm ở phép tính.

## Đổi một token dùng chung mà cả bộ test vẫn xanh = lỗ hổng, không phải yên tâm

Chiều cao `.sd-form-field` đổi 36 → 43.5px — ảnh hưởng 8 component form và mọi
trang dùng form — mà **902 assertion không ai đỏ**. Nghĩa là không có test nào ghim
số đo khung nhập dùng chung.

→ Sau khi sửa một giá trị dùng chung, **chạy test rồi nhìn vào chỗ KHÔNG đỏ**: nếu
không file nào phản ứng thì phần đó đang không được canh. Đợt này bổ sung
`test-catalog-sweep.mjs` (29 assertion) neo đúng những số đo vừa đổi.

## Chép đúng hai rule vẫn sai, vì còn rule thứ ba (2026-10-11)

Đợt trước tôi đọc catalog thấy `.c-square{padding:0!important}` đứng **trước**
`.c-sm{padding:2px 12px!important}`, kết luận "rule size thắng → nút vuông giữ
padding của size", và còn viết hẳn lời giải thích đó vào comment CSS. Sai.
Catalog có **rule thứ ba**: `.c-sm.c-square{padding:0!important}` — bốn class,
cao điểm hơn cả hai rule kia. Đo cột catalog ra `padding: 0px`.

Suy luận thứ tự/điểm số CSS trong đầu luôn có nguy cơ bỏ sót một rule. → **Đo
giá trị computed trước, giải thích sau.** Lời giải thích nào mâu thuẫn với số đo
thì lời giải thích sai, không phải số đo.

## Khi hai !important đánh nhau, dựng lại CSS NGUYÊN VĂN mà đo (2026-10-11)

`sd-button` disabled của catalog: `[disabled]{color:#a6a6a6!important;
background:#e9e9e9!important}` đấu với `.c-fill.mat-secondary{background:#000
!important}`. Đoán bằng mắt thì ra hai đáp án khác nhau tuỳ đếm điểm thế nào.

Cách rẻ và chắc: trích **khối `<style>` nguyên văn của catalog**, dựng một trang
chỉ có CSS đó cộng đúng chuỗi class cần kiểm (`btn/cat-disabled.html`), rồi đọc
`getComputedStyle`. Bốn tổ hợp, bốn con số, hết tranh cãi — rồi mới chép sang kit
và đo lại để so. Đây cũng là cách duy nhất kiểm được những tổ hợp **catalog không
có ví dụ** (catalog không trưng nút `fill secondary disabled` nào).

## Hover của Material không đổi nền — nó PHỦ một lớp (2026-10-11)

Kit làm hover bằng `filter: brightness(.92)`, tức luôn **tối đi**. Material phủ
một lớp màu mờ 4%, và màu lớp phủ đổi theo biến: nút `fill primary` phủ **trắng**
nên **sáng lên**. Hai cơ chế cho ra hai hướng ngược nhau mà ảnh tĩnh không thấy —
phải `page.hover()` rồi đọc `getComputedStyle(el, '::before')` mới lộ.

→ Trạng thái tương tác (hover/focus/active) phải kiểm bằng **thao tác thật**, và
nên hỏi "cơ chế của thư viện là gì" trước khi dựng lại bằng cơ chế khác cho tiện.

## So CHỮ không phải so GIÁ TRỊ (2026-10-11)

Công cụ so CSS giữa catalog và kit đối chiếu **chuỗi** khai báo. Kết quả: 64 cặp
bị báo lệch thì **31 cặp chỉ khác cách viết** — `.6` với `0.6`, `#0000008a` với
`rgba(0,0,0,.54)`, `var(--sd-black200)` với `#e6e6e6`,
`1px var(--x) dashed` với `1px dashed var(--x)`.

→ Thêm hẳn một bước: đặt từng giá trị lên một phần tử thật trong trình duyệt rồi
đọc `getComputedStyle`, chỉ cặp nào giải xong **vẫn khác** mới tính là lệch
(`cat/resolve.mjs`). Nếu không có bước này thì nửa thời gian của đợt rà soát sẽ
trôi vào việc "sửa" những chỗ vốn đã đúng.

## Hai cách khoá selector lại sai thêm hai kiểu nữa (lần 7, 8 — 2026-10-11)

- **Dấu phẩy**: selector catalog giữ nguyên danh sách
  `.c-inform.c-primary .c-inform-icon, .c-inform.c-primary .c-inform-title`,
  còn phía kit đã tách sẵn. Khoá đầy đủ vì thế không bao giờ khớp, chỉ còn khoá
  đoạn cuối — mà khoá đó gộp sáu rule màu loại trừ nhau và lấy cái cuối → báo
  "kit tô đỏ cả sáu màu inform" trong khi kit hoàn toàn đúng.
- **Gộp bảng tra**: phía kit, mọi rule cùng khoá bị `.update()` chồng lên nhau,
  nên rule biến thể che mất rule gốc: `.c-clear-all` 28px bị
  `.c-density-comfortable .c-clear-all` 32px che; `.c-item` có đường kẻ bị
  `:last-child .c-item{border:none}` che.

→ Tách selector theo dấu phẩy ở **cả hai phía**, và giữ **danh sách** dict cho mỗi
khoá thay vì gộp, khớp bất kỳ phần tử nào cũng tính là có. Đây là lần thứ bảy và
thứ tám công cụ đo phải sửa; cả tám lần nó đều **không báo lỗi**, chỉ đưa ra một
con số trông hợp lý.

## "Không có ví dụ" là một kết luận hợp lệ (2026-10-11)

Catalog liệt kê `appearance`, `floatLabel`, `hyperlink` (trên sd-radio),
`httpHeaders` trong khối API nhưng **không có biến thể nào dùng tới**. Cám dỗ ở
đây là suy từ tên ra hành vi ("appearance chắc là outline/fill") rồi dựng.

→ Khi nguồn chuẩn chỉ cho cái TÊN mà không cho cái HÌNH, việc đúng là **ghi vào
known-gaps kèm lý do**, không phải dựng theo suy đoán. Builder đọc danh sách đó
rồi quyết, còn một mirror đoán bậy thì không ai biết chỗ nào thật chỗ nào bịa.

## Biến khai trên thẻ host thì đầu dò rời không giải được (2026-10-11)

`.c-area.c-view{border:1px solid var(--sd-uf-border)}` của kit bị báo lệch vì
`--sd-uf-border` khai trên `sd-upload-file`, mà đầu dò lại là một `<div>` rỗng
ngoài component. Giải ra `0px none` → trông như kit không có viền.

→ Giá trị dùng biến **phạm vi component** phải đo trên **chính component đang
render**, không đo trên phần tử rời. Đo lại: `1px solid rgb(230,230,230)`, khớp.

## Bộ lọc của công cụ đo cũng là một giả định (2026-10-11)

`cssdiff.py` có một dòng lọc tưởng vô hại: chỉ giữ selector nào chứa class
`.c-…`. Lý do ban đầu hợp lý — bỏ qua tầng Angular Material (`.mat-*`, `.mdc-*`)
mà kit không dựng lại. Nhưng Core đặt tên theo **hai lối**: `.c-button`,
`.c-inform` và `.sd-preview-thumb__badge`, `.sd-toast__bar`,
`.sd-side-drawer-content`, `.sd-maxlength-counter`. Dòng lọc đó cắt mất **toàn
bộ lối thứ hai**, im lặng.

Hậu quả: bảng báo `c-preview-image 0 lệch` trong khi kit dùng hẳn một bộ tên
khác cho cả component; `c-notify 0 lệch` trong khi toast kit có cấu trúc khác;
mục "rà soát TOÀN BỘ 63 mục catalog" của vòng trước thật ra chỉ soát được một
nửa. Mở bộ lọc ra, số mục có chênh nhảy từ 24 lên 48.

→ Khi một công cụ đo báo **0**, phải hỏi "nó có NHÌN tới chỗ đó không?" trước
khi mừng. Cách rẻ nhất: lấy một class mình biết chắc catalog có
(`grep sd-preview-thumb__badge`) và kiểm xem công cụ có nhắc tới nó không. Đây
là lần thứ **chín** công cụ đo phải sửa — và lần nào nó cũng đưa ra một con số
trông hợp lý thay vì báo lỗi.

## Sửa tên lớp thì phải grep cả kit, không chỉ sửa CSS (2026-10-11)

Dựng lại `sd-preview-image`, `sd-preview-pdf` và toast theo bộ tên của catalog
nghĩa là **xoá** `.sd-preview-image-main`, `.sd-preview-pdf-toolbar-top`,
`.sd-toast-content`… Trước khi xoá phải grep cả `*.html`, `*.js`, `*.css` xem
trang nào đang bám vào tên cũ. Lần này ra sạch (chỉ còn trong chú thích và
CHANGELOG) nên đổi được thẳng; nếu có trang bám thì phải đổi trang trước, hoặc
giữ tên cũ làm bí danh.

## Thêm attribute cho tiện là đổi nghĩa DOM của trang (2026-10-11)

Khi cho `sd-checkbox` nhận màu qua lớp `sd-c-*` của catalog, tôi đã cho nó **ghi
ngược** giá trị vào attribute `color` — lý do rất hợp lý: như vậy 20 rule CSS cũ
dạng `sd-checkbox[color="x"]` chạy nguyên, không phải sửa.

`test-checkbox.mjs` đỏ ngay: nó dùng `sd-checkbox[checked]:not([color])` để tìm
ô màu mặc định, mà giờ ô nào cũng có `color`. Không phải test sai — component đã
**thêm thứ vào DOM mà trang không viết**, và bất kỳ selector nào của trang cũng
có thể vấp phải.

→ Component chỉ được **gắn lớp** (thứ ai cũng hiểu là của component) chứ không
tự điền attribute mang nghĩa API. Muốn CSS cũ vẫn chạy thì **mở rộng selector**
(`[color="x"], .sd-c-x`), đừng đi đường tắt qua DOM.

## Lớp gắn lúc nào cũng quan trọng như lớp gì (2026-10-11)

`sd-splitter` dựng lại theo catalog: thanh chia thành thẻ `<sd-splitter-handle>`
mang lớp hướng `--horizontal` / `--vertical`. Đo ra thanh `0×0`, con trỏ `auto`.

Lý do: `_applyOrientation()` (nơi quét gắn lớp hướng) chạy **trước**
`_rebuildGutters()` (nơi tạo thanh), nên thanh vừa sinh ra không ai gắn lớp cho.
Lớp đúng, CSS đúng, thứ tự sai.

→ Gắn lớp phụ thuộc trạng thái thì đặt **ngay lúc tạo phần tử**, và nếu vẫn giữ
một hàm quét chung thì gọi nó **sau** bước dựng. Và luôn đo lại bằng trình duyệt
sau khi đổi cấu trúc: `className` in ra đúng mà `getBoundingClientRect()` ra 0
là dấu hiệu lớp tới muộn.

## Công cụ đo có ba vùng mù nữa, và đều là vùng mù CÓ CHỦ Ý (2026-10-11)

`cssdiff.py` tự tay loại ba thứ, mỗi thứ vì một lý do nghe rất hợp lý lúc viết:

| Dòng code | Lý do lúc viết | Thứ bị mất |
|---|---|---|
| `if prop.startswith('--'): continue` | "biến thì so giá trị cuối là đủ" | **Toàn bộ 108 token `--sd-*`** — tức là nền của cả hệ |
| bỏ khối `@media` ở cả hai phía | "tránh rule mobile đè giá trị gốc" | Mọi rule đáp ứng và `prefers-reduced-motion` |
| chỉ quét rule thường | (không ai nghĩ tới) | Mọi `@keyframes` |

Mở cả ba ra thì lòi ra: `--sd-stepper-completed-color` của kit mang nghĩa
**ngược hẳn** catalog (màu chữ thay vì màu nền), `--sd-tab-close-hover-color`
sai màu, và ba rule `prefers-reduced-motion` của catalog chưa bao giờ được chép.

→ Mỗi lần công cụ đo "lọc cho đỡ nhiễu" là một lần tự tạo vùng mù. Phải ghi
ngay cạnh dòng lọc **nó đang giấu cái gì**, và định kỳ chạy lại KHÔNG lọc để
xem trong đống nhiễu có gì thật.

## So kit → catalog, không chỉ catalog → kit (2026-10-11)

Mọi vòng trước chỉ hỏi "catalog có gì mà kit thiếu". Chiều ngược lại — "kit tự
đẻ ra cái gì" — chưa bao giờ hỏi. Chính vì vậy `--sd-stepper-completed-bg`,
`-active-contrast`, `-error-bg`, `-error-contrast` sống sót nhiều vòng: catalog
có **một** token cho mỗi trạng thái (là màu NỀN, ký hiệu bên trong viết cứng
`#fff`), kit đẻ thêm bốn cái và dùng lại một tên của catalog với nghĩa ngược.

Nhìn thì y hệt nhau. Chỉ lòi ra khi ai đó đặt `--sd-stepper-completed-color: red`
theo tài liệu catalog và nhận được **chữ đỏ** thay vì vòng tròn đỏ.

→ Với token thì chiều ngược rẻ và đáng làm: liệt kê token kit khai mà catalog
không có, rồi hỏi từng cái "đây là nội bộ của kit, hay là mình đang chiếm tên
của người ta?".

## Đếm ngoặc cân bằng KHÔNG chứng minh CSS đúng cấu trúc (2026-10-11)

Chèn một khối `@media` vào sau `@keyframes sd-toast-leave` bằng cách tìm dấu `}`
thứ hai — nhưng keyframes có ngoặc LỒNG, nên khối media rơi **vào trong**
keyframes. Số `{` và `}` vẫn cân bằng tuyệt đối, `node --check` không liên quan,
mắt đọc diff cũng không thấy. Chỉ lộ ra khi đo trong trình duyệt: `animation`
của toast không chịu tắt.

→ Có `cat/cssvalid.py`: đi từng ký tự, phát hiện rule lồng trong thứ không phải
`@media` / `@keyframes` / `@supports`. Chạy nó sau mỗi lần chèn CSS bằng script.

## "Prototype tĩnh không làm được" là kết luận phải kiểm, không phải phản xạ (2026-10-11)

Tôi ghi `option.items` dạng hàm của `sd-table` vào known-gaps với lý do
*"prototype tĩnh không gọi API"*. Đọc lại thì lý do đó **sai**: kit không gọi API
nào cả — nó gọi lại đúng hàm mà TRANG đưa vào, y hệt Angular. Trang gọi API hay
trả mảng cứng là việc của trang. Dựng xong chỉ mất vài chục dòng và chạy được cả
kết quả đồng bộ lẫn Promise.

Cùng vòng đó, lớp `sd-bare` bị ghi là *"không rõ bare bỏ đi những gì"* — nhưng
markup và CSS của catalog nói rõ: bỏ nhãn và khung xem tĩnh, còn lại một ô chữ
bấm được. Bằng chứng có sẵn, tôi chỉ chưa tìm kỹ.

→ Mỗi mục "không dựng" phải ghi lý do **kiểm chứng được**, và phải rà lại định
kỳ. Hai kiểu lý do hay sai: (a) quy cho một hạn chế chung của kit mà không hỏi
"hạn chế đó có thật sự chạm tới mục này không", (b) "catalog không đủ bằng
chứng" khi chưa grep hết các section.

## Không kiểm chứng được cũng là một lý do hợp lệ — và phải ghi ra (2026-10-11)

Định nối nút chuyển trang / zoom của `sd-preview-pdf` bằng PDF Open Parameters
trên iframe (`#page=`, `#zoom=`, `#view=FitH`) — cơ chế kit đã dùng cho
`startPage`. Dựng PDF 12 trang, đổi fragment, chụp màn hình: **viewer PDF của
Chromium headless không vẽ ra ảnh chụp**, vùng tài liệu đen trơn ở mọi lần chụp.

Tức là tôi có thể viết code trông rất hợp lý mà **không có cách nào biết nó chạy
hay không** trong môi trường này.

→ Dừng, và ghi vào known-gaps **cả lý do không kiểm chứng được**, không chỉ lý
do kỹ thuật. Người đọc sau cần biết "chưa làm vì chưa kiểm được ở đây" khác hẳn
"chưa làm vì không thể làm" — cái đầu mở lại được khi có trình duyệt có giao diện.

---

## `attributeChangedCallback` chạy TRƯỚC `connectedCallback` khi gán bằng `innerHTML`

2026-10-11, dựng `sd-view` và `sd-inline-text`. Cả hai cần **chụp lại nội dung
trang truyền vào** trước khi vẽ đè. Viết như bình thường:

```js
connectedCallback() { this._custom = this.innerHTML; this._render(); }
attributeChangedCallback() { if (this.isConnected) this._render(); }
```

Gán bằng `document.createElement` rồi `appendChild` thì đúng. Gán bằng
`innerHTML = '<sd-view label="..." display="...">'` thì **sai**: phần tử được
nâng cấp lúc chèn vào cây, nên khi trình duyệt đặt từng attribute thì
`isConnected` đã là `true`. Thứ tự thật là: constructor → **attributeChangedCallback
cho từng attribute** → connectedCallback. Hệ quả: `_render()` chạy trước, rồi
`connectedCallback` chụp đúng cái vừa vẽ ra → vòng sau nhân đôi cả cây.

→ Mọi component có "chụp nội dung gốc" phải **chặn attributeChangedCallback cho
tới khi đã chụp**: `if (this._snapshot === undefined) return;`. Cùng một bẫy đã
làm `sd-inline-text` tự tạo ra `.sd-inline-text__input` rồi `connectedCallback`
tưởng là markup trang tự viết và bỏ qua `_bind()` — component im lặng không chạy,
không ném lỗi nào.

## Vẽ lại cả `innerHTML` là mất focus, mất con trỏ, mất cả trạng thái popup

Biết từ trước với ô nhập (sd-input, sd-date), nhưng 2026-10-11 gặp thêm **hai
dạng mới**:

1. `sd-inline-text` **tự ghi** `setAttribute('value', …)` sau mỗi phím. Nếu
   `attributeChangedCallback` vẽ lại khi `value` đổi thì thẻ `<input>` bị thay
   mới → mất focus → `data-state` tụt về `pending` **giữa lúc đang gõ**.
   → `value` không bao giờ được vẽ lại cả cây, chỉ ghi thẳng vào ô nhập.
2. `sd-date-range` vẽ lại sau khi chọn đầu thứ nhất → thẻ popup là thẻ MỚI, mất
   lớp `open` → lịch đóng ngay, không bấm được đầu thứ hai.
   → Trạng thái mở giữ ở thuộc tính JS (`this._openState`) rồi gắn lại cuối mỗi
   `_render()`.

Rút ra: trước khi viết `this.innerHTML = …` trong một component có tương tác, hãy
liệt kê **mọi thứ sống trong DOM mà không sống trong attribute** — focus, vị trí
con trỏ, lớp `open`, cuộn trong panel — và khôi phục từng cái.

## Thay chuỗi trong file 13k dòng: luôn `assert count == 1` trước khi thay

2026-10-11, vá `sd-inline-text` bằng `s.replace(old, new)` với `old` là

```
connectedCallback() { this._render(); this._bind(); }
attributeChangedCallback(name) {
  if (!this.isConnected) return;
```

Đoạn đó có **ở hai component** (`SdRadio` và `SdInlineText`). `str.replace` của
Python thay HẾT → `SdRadio` nhận luôn logic `_adopted` của inline-text và hỏng
lặng lẽ. `node --check` vẫn xanh vì cú pháp đúng.

→ Mọi lần vá bằng script: `assert s.count(old) == 1` TRƯỚC khi thay. Nếu count
khác 1 thì nới `old` cho tới khi duy nhất, đừng dùng `replace(..., 1)` cho qua
chuyện — vị trí đầu tiên chưa chắc là vị trí mình muốn.

## Một ví dụ duy nhất thì chưa đủ để suy ra ngữ nghĩa của một input

2026-10-11, dựng `sd-tree`. Catalog viết `tree: { defaultExpanded: 2 }` và tôi
suýt dựng theo cách hiểu hiển nhiên: "mở sẵn mọi nhánh tới cấp 2". Viết xong,
chụp màn so với catalog thì lệch — và chỉ lúc đó mới đi đếm `aria-expanded`
từng dòng trong DOM catalog:

| Dòng | Cấp | mở? |
|---|---|---|
| `tc` | 0 | **có** |
| `nv` | 1 | **có** |
| `kt` | 1 | **không** |
| `nh` | 0 | **không** |

Cùng cấp mà cái mở cái đóng → cách hiểu theo cấp sai hẳn. Và sau khi loại nó
ra thì còn **ba** cách hiểu khác vừa khít đúng một ví dụ ấy, không cách nào
tách được.

→ Khi một input chỉ có MỘT ví dụ, đừng suy ngữ nghĩa từ cái tên. Hãy **đếm kết
quả thật trong DOM trước**, rồi hỏi "còn cách hiểu nào khác cũng ra đúng kết
quả này không?". Có từ hai trở lên thì không dựng — ghi known-gaps. Ở đây may
là kiểu item của catalog có sẵn `expanded?`, nên vẫn dựng được phần xác định
được và chỉ bỏ phần mơ hồ.

## Catalog ghi chú chân trang là một nguồn dữ kiện, không phải lời tán gẫu

Cùng lượt, hai chi tiết quan trọng nằm ở đoạn chữ nhỏ cuối mục chứ không nằm
trong markup hay CSS:

- `#c-tree`: *"Checkbox hiện màu accent indigo (#3f51b5)… sd-tree chỉ đặt biến
  cũ `--mdc-checkbox-*`, Material 20 không đọc các biến này"* — giải thích vì
  sao checkbox ở đây khác màu mọi checkbox khác trong kit. Không đọc đoạn này
  thì sẽ "sửa cho đúng primary" và lệch catalog mà không biết.
- `#c-quick-action`: *"Thanh dùng `position:fixed` trong app; ở đây là
  `absolute` trong khung"* — chép CSS của trang demo là ra `absolute`, sai.
  Giá trị đúng nằm ở bản trong bundle `#c-tree`.

→ Đọc hết phần chữ của mục catalog TRƯỚC khi chép CSS, và khi hai section cùng
khai một class thì xem section nào là **component**, section nào là **trang
demo**. (Bài học cũ `.c-document-image` của `#c-form-generic` là đúng kiểu này.)

## Dựng component mới làm lộ ra lỗ hổng của component CŨ

2026-10-11, dựng `sd-input-color`. Catalog ghi nó "bọc `sd-input`", nên phải đọc
kỹ markup `sd-input` trong mục `#c-input-color` — và ở đó bắt được **hai lỗ hổng
của `sd-input`**, thứ đã qua nhiều lượt rà soát mà không ai thấy:

1. Nút xoá là `<button class="sd-clear-btn sd-hover">` tròn 20px **ẩn cho tới khi
   hover/focus**, không phải `<span>` tuyệt đối luôn hiện.
2. Chế độ `viewed` bọc trong `<sd-view>`, và bên trong chỉ có hai `<div>` —
   không có `.sd-view-mode` / `.sd-view-label` / `.sd-view-value` mà kit tự nghĩ ra.

Lỗ hổng thứ hai còn có một lớp nữa: kit **cố ý** bỏ thẻ `<sd-view>` từ lâu, và
CHANGELOG ghi rõ lý do — "bỏ thẻ `<sd-view>` chết". Lý do đó **đúng vào lúc đó**
(sd-view chưa phải component, là thẻ trống), nhưng dựng `sd-view` xong thì nó
hết hiệu lực mà không ai quay lại kiểm.

→ Hai việc rút ra:
- Khi catalog nói component A "bọc" component B, **đọc luôn markup của B trong
  mục của A**. Mục của A thường render B ở trạng thái mà mục của B không có.
- Mỗi lần dựng một component mới, **grep known-gaps + CHANGELOG xem có dòng nào
  viện lý do "cái đó chưa có" không**. Lý do kiểu đó hết hạn ngay khi "cái đó"
  được dựng, và không có cơ chế nào tự nhắc.

## Hai component "cùng là cây" mà cấu trúc DOM ngược nhau

2026-10-11, dựng `sd-org-chart` ngay sau `sd-tree`. Suýt chép thẳng cách làm của
`sd-tree` (danh sách **phẳng** + biến `--sd-tree-level` để thụt lề) vì cả hai
đều "là cây".

Nhưng `sd-org-chart` vẽ đường nối bằng `:before`/`:after` của từng `<li>` —
nửa trái/nửa phải đường ngang nối các anh em, cộng một đường dọc từ cha xuống.
Mấy thứ đó **chỉ chạy khi `<ul>` lồng trong `<ul>` thật**. Dựng kiểu phẳng là
mất sạch đường nối mà CSS vẫn "hợp lệ", không có lỗi nào báo.

→ Trước khi tái dùng cấu trúc DOM của một component cho component kế tiếp, hỏi:
**CSS của nó có phụ thuộc quan hệ cha–con/anh em không?** Có `:first-child`,
`:last-child`, `:only-child`, `>` hay `:before` vẽ đường nối thì cấu trúc là
BẮT BUỘC, không phải lựa chọn.

## `transition: all` nuốt luôn `z-index` — đọc computed quá sớm là ra số lưng chừng

2026-10-11, ghim `sd-modal-resizable`. Panel có
`transition: all .3s ease-in-out` (nguyên văn catalog). Test gọi
`toggleMaximum()` rồi đọc `getComputedStyle(panel).zIndex` sau 50ms và nhận
**998** trong khi CSS khai `.modal-resizable.c-fullscreen { z-index: 999 }`.

Mất một vòng CDP `CSS.getMatchedStylesForNode` mới loại trừ được chuyện
specificity: cả hai rule đều khớp, rule `.c-fullscreen` thắng đúng như mong đợi.
Thủ phạm là `transition: all` — `z-index` **là thuộc tính animatable kiểu số
nguyên**, nên trong 300ms nó nội suy 998 → 999.

→ Khi một component có `transition: all`, mọi assertion đọc computed phải chờ
hết thời gian transition, kể cả với thuộc tính "không ai nghĩ là có animation"
(z-index, opacity đã biết, nhưng cả `visibility` cũng có bước chuyển).
Và khi computed không khớp CSS mà specificity đã đúng, nghi transition trước khi
nghi CSS.

## `display: contents` không ẩn phần nội dung còn sót lại

Cùng lượt. `sd-modal-resizable` chụp ba slot `[sdTitle]`/`[sdBody]`/`[sdFooter]`
rồi dựng panel ở `<body>`. Host để `display: contents`.

Kết quả: toàn bộ nội dung slot **vẫn hiện thẳng trên trang**, nằm sau panel —
vì `display:contents` chỉ bỏ hộp của CHÍNH phần tử đó, con của nó vẫn render
bình thường. Chỉ phát hiện khi chụp ảnh preview, không test nào đỏ.

→ Component nào "chụp nội dung rồi dựng chỗ khác" thì sau khi chụp phải **dọn
`innerHTML` của host**. Và: chụp ảnh preview là một bước kiểm thật, không phải
thủ tục — nó bắt được loại lỗi mà assertion không nhìn tới.

## `sd-modal` của kit chỉ dựng DOM khi `open()` — vẽ lại là nội dung biến mất

2026-10-11, dựng `sd-import-excel`. Component bọc một `<sd-modal>` và vẽ lại cả
cây mỗi khi dữ liệu đổi. Bấm nút lọc theo trạng thái thì **bảng biến mất**:
`_render()` tạo `<sd-modal>` MỚI chưa `open()`, mà `SdModal` giữ nội dung slot
trong JS (`_defaultNodes`) cho tới lúc mở, nên `querySelector` không thấy gì.

Hai việc phải làm, và nên làm cho MỌI component bọc `sd-modal`:

1. Ghi lại `wasOpen` trước khi vẽ lại, mở lại sau khi vẽ xong.
2. Thao tác nào chỉ đổi phần nhìn (lọc, ẩn/hiện dòng) thì **đừng vẽ lại cả cây**
   — bật/tắt `hidden` tại chỗ. Vẽ lại còn làm mất vị trí cuộn của bảng.

Đây là lần thứ ba cùng một họ bẫy trong lượt này: `sd-date-range` mất lớp `open`
của lịch, `sd-inline-text` mất focus, nay `sd-import-excel` mất cả nội dung.
Mẫu số chung: **`innerHTML = …` xoá sạch mọi trạng thái không nằm trong attribute.**

## Utility trùng tên, khác thang đo — bẫy đã dẫm lần thứ hai

`.mb-2` của `sd-label` (catalog 2px vs kit 8px) rồi đến `.mr-2` / `.px-4` của
`sd-import-excel` (catalog 2px/4px vs kit 8px/16px). Catalog dùng thang **px
theo tên** (`mr-2` = 2px), kit dùng thang **token** (`mr-2` = `--space-2` = 8px).

→ Mỗi lần chép markup catalog có class tiện ích, **tra lại giá trị trong
`utilities.css` trước khi dùng**. Trùng tên khác giá trị thì khai đè trong phạm
vi component, đừng sửa lớp toàn cục — kit đang dùng thang của nó ở khắp nơi.

## Component "quét cả trang" phải tính lại cây DOM theo kit, không theo trang mẫu catalog

Dựng `sd-autoid-inspector` (2026-10-11). Catalog chạy nó trên một **trang giả
lập** — chính catalog ghi "form phía sau là trang giả lập (không phải
sd-input/sd-select thật)". Trang đó phẳng: không có thẻ nào bọc ngoài. Chép
đúng chữ catalog ("top-level = không có tổ tiên `sd-*`") sang kit thì bảng
"Top-level elements" **rỗng sạch**, vì mọi trang kit đều bọc trong `sd-section`.

Hai chỗ phải tính lại, cả hai chỉ lộ ra khi chạy thật:

1. **Thế nào là "ngoài cùng"** — đổi sang: tổ tiên `sd-*` gần nhất mà CHÍNH NÓ
   có autoid. Thẻ bọc bố cục không autoid thì trong suốt.
2. **Lấy autoid của một thẻ** — kit để `data-autoid` ở hai chỗ khác nhau tuỳ
   component (host với nhóm `sdSyncAutoId`, phần tử bên trong với
   `sd-button`/`sd-select`/`sd-checkbox`/`sd-radio`). Phải dò xuống một cấp —
   nhưng **chỉ nhận phần tử không phải `sd-*`**, không thì `sd-section` bọc
   ngoài "mượn" luôn autoid của `sd-table` bên trong và đếm trùng một cách vô
   hình (đã dẫm: tab Audit báo 2 trùng thay vì 1).

→ Trước khi mirror bất kỳ component nào **đọc DOM của trang chủ** (inspector,
công cụ đo, trình quét), chạy nó trên một trang kit THẬT rồi đọc kết quả, đừng
chỉ so markup với catalog. Trang mẫu catalog không có thẻ bọc, kit thì có.

## Giá trị hiển thị ≠ `.value`

Cùng lượt: `sd-select` giữ **id** ở `.value` (`"vcb"`) còn chữ người dùng thấy
(`"Vietcombank"`) nằm ở ô `.sd-trigger-text`. Ô bật/tắt thì `.value` của
`<input>` ruột luôn là `"on"` dù đã tick hay chưa — phải đọc `checked`.

→ Component nào cần **trình bày lại giá trị của component khác** thì đọc theo
thứ tự: `checked` (nếu là boolean) → ô đang hiện (`.sd-trigger-text` / `input` /
`textarea`) → `.value` → attribute `value`. Đọc thẳng `.value` là ra mã nội bộ.

## Icon của kit là `<span>`, không phải thẻ riêng — ảnh hưởng cả selector lẫn test

Catalog dùng `<mat-icon>`; kit đổi sang `<span class="material-icons-outlined">`
(Rule 4 của `AGENTS.md`). Chỗ nào markup catalog có `<mat-icon>` đứng cạnh một
`<span>` chữ — ví dụ nút trong `__export-grid` — thì sang kit thành **hai
`<span>` anh em**, và `querySelector('span')` lấy trúng icon chứ không phải nhãn.

→ Rule CSS kiểu `button span { … }` của catalog nay trúng cả icon; phải kiểm lại
rule icon có thắng điểm không (ở đây `.material-icons-outlined` thắng, nên nhìn
vẫn đúng). Và trong test thì dùng `span:not(.material-icons-outlined)`.

## Comment CSS lồng nhau giết im lặng mọi rule phía sau

Dựng `sd-ckeditor-styles` (2026-10-11). Khối chú thích đầu tệp có trích một tên
khối của catalog **kèm cả cặp `/* */`**. Cặp `*/` bên trong **đóng comment sớm**,
phần còn lại của đoạn văn thành CSS rác, và trình duyệt nuốt luôn rule `:root`
ngay sau đó — 60 biến `--ck-*` biến mất sạch.

Không thứ gì báo: `node --check` không đọc CSS, đếm ngoặc `{}` vẫn cân, tệp vẫn
tải được (`link.sheet` khác null). Chỉ một assertion đọc **computed style**
(`--ck-color-base-border` phải là `#ccced1`) mới lòi ra.

→ Viết chú thích CSS thì **không trích chuỗi có `/*` hoặc `*/`** — đổi sang dấu
nháy kép. Và mỗi khối CSS mới nên có ít nhất một phép đo computed value, đừng chỉ
kiểm bằng mắt hay bằng số ngoặc.

## Chép markup mock thì chép CẢ bộ lớp, đừng chỉ chép cái "nhìn thấy"

Cùng lượt: icon toolbar của `sd-mini-editor` đổi từ `<svg class="ck ck-icon
ck-reset_all-excluded ck-icon_inherit-color ck-button__icon">` sang
`<span class="material-icons-outlined">`, và tôi chỉ giữ hai lớp "có vẻ liên
quan" là `ck` + `ck-icon`. Kết quả: trạng thái `disabled` **không làm mờ icon**,
vì rule đó khớp theo `.ck-disabled .ck-button__icon` — lớp tôi đã bỏ.

→ Đổi THẺ thì được (Rule 4 bắt dùng `material-icons-outlined`), nhưng **bộ lớp
giữ nguyên**. Lớp trong markup mock không phải trang trí, nó là chỗ bám của rule.

## Rule component thua rule nền — kiểm tương quan điểm trước khi gọi là lỗi

`sd-mini-editor .ck-editor__editable_inline{border:var(--ck-focus-ring)}` khai
viền `1px solid #ccced1`, nhưng viền thật **trong suốt**: rule nền
`.ck.ck-editor__editable_inline{border:1px solid #0000}` có 2 lớp, hơn điểm rule
component (1 lớp + 1 thẻ). Trong catalog hai rule cũng mang đúng tương quan đó,
nên catalog cũng không có viền.

→ Thấy một giá trị "khai mà không ăn", đừng vội sửa cho ăn. Tính điểm cả hai rule
**trong catalog** trước: nếu catalog cũng thua thì kit phải thua y vậy. Đây là
lần thứ ba cùng loại (nhãn `sd-stepper`, nút `.c-action--white` của
`sd-modal-resizable`, nay tới đây).

## `escAttr` nhận số là nổ — helper dùng chung thì phải ép kiểu

Dựng `sd-form-render` (2026-10-11): cấu hình JSON có `maxSize: 10`, `item.id: 1`
— số, không phải chuỗi. `escAttr` cũ viết `(s || '').replace(...)`, mà
`(10 || '')` ra **số 10**, không có `.replace` → `TypeError` làm hỏng cả lần vẽ.

Triệu chứng dễ đánh lạc hướng: trang trắng một nửa, không có FAIL nào trong test
cũ (các component khác luôn truyền chuỗi), chỉ `page.on('pageerror')` mới bắt
được.

→ Helper dùng chung cho **mọi** component thì phải nhận đúng kiểu dữ liệu thật
đi qua nó. Đã sửa `escAttr` ép về chuỗi. Và mọi test preview nên gắn
`page.on('pageerror')` rồi assert mảng rỗng — việc này đã cứu lượt này.

## Trong test, `el.querySelectorAll('a b')` KHÔNG bị giới hạn ở `el`

Cùng lượt, ba assertion báo sai oan vì tưởng `f2.querySelectorAll('sd-section .row lib-item')`
chỉ xét bên trong `f2`. Thực tế selector được khớp với **cả tài liệu**, chỉ phần
*kết quả* mới lọc theo con cháu của `f2` — nên `sd-section` khớp luôn thẻ
`<sd-section>` của TRANG preview bọc bên ngoài, và `.row` khớp hàng ngoài cùng,
ra 4 thay vì 2.

→ Trong test, selector nhiều cấp phải mở đầu bằng `:scope > …` (hoặc đo trên
phần tử lấy trực tiếp). Cùng loại bẫy với `sd-button` nuốt `title` vào `.c-title`:
**số đo sai không phải lúc nào cũng là lỗi của kit — kiểm lại phép đo trước.**

## Đặt `innerHTML` TRƯỚC khi gắn vào DOM thì custom element xoá sạch

Viết test cho `sd-query-builder` (2026-10-11): để đo rule `.qb-rel-amount{width:72px}`
tách khỏi hàng flex chật, tôi dựng một phần tử dò:

```js
var probe = document.createElement('sd-query-builder');
probe.innerHTML = '<div class="qb-rel-amount"></div>';   // ← sai
document.body.appendChild(probe);
```

`connectedCallback` chạy lúc `appendChild` và `_render()` ghi đè `innerHTML`, nên
`probe.firstElementChild` hoá ra là `.qb-container` — đo ra 1360px, và tôi suýt
kết luận "rule không ăn". Gắn vào DOM trước rồi mới đặt `innerHTML` là xong.

→ Với MỌI component tự vẽ, thứ tự là **appendChild → gán nội dung**. Cùng họ với
bẫy `attributeChangedCallback` chạy trước `connectedCallback` đã ghi ở trên: vòng
đời của Web Component không theo thứ tự mình viết code.

## "Khai mà không ăn" — lần thứ tư, và cách kiểm trong 30 giây

Dựng `sd-document-builder` (2026-10-11): component khai `position: sticky` cho
`.ck-editor__top`, đo ra `static`. Trước khi sửa, tính điểm hai rule:

| Rule | Điểm | Kết quả |
|---|---|---|
| `.ck.ck-reset_all{…position:static}` (nền) | 2 lớp | **thắng** |
| `sd-document-builder .ck-editor__top{position:sticky}` | 1 lớp + 1 thẻ | thua |

Trong catalog hai rule cũng mang đúng tương quan đó (cùng thêm một `#id` cho cả
hai), nên **catalog cũng static**. Kit mirror đúng, không "sửa cho đẹp".

Bốn lần cùng loại rồi: nhãn bước `sd-stepper` · nút `.c-action--white` của
`sd-modal-resizable` · viền vùng soạn thảo `sd-mini-editor` · thanh công cụ
`sd-document-builder`.

→ Quy trình đã thành nếp: thấy một giá trị khai mà không ăn thì **đếm lớp/thẻ
của cả hai rule TRONG CATALOG trước**. Nếu catalog cũng thua thì đó là hành vi
thật, ghi known-gaps rồi đi tiếp. Thêm một `!important` để "cho đúng ý đồ" là
cố ý lệch mốc chuẩn.

## 2026-10-12 — "Khai mà không ăn" còn một chiều NGƯỢC LẠI: thiếu `!important`

Bốn ca đã ghi trước đây đều cùng một dạng: component khai một giá trị nhưng rule
nền thắng điểm nên giá trị đó không bao giờ hiện. Đợt này gặp chiều ngược:
bộ tiện ích màu của catalog (`.text-primary`, `.bg-error`…) **class nào cũng có
`!important`**, còn kit chép lại thì bỏ. Hậu quả: viết `class="text-error"` lên
một phần tử bên trong component thì rule của component thắng, tiện ích không ăn.
Nhìn vào CSS thì thấy "có rồi", nhìn vào trang thì không đổi màu.

→ Khi chép một **tiện ích** (utility), `!important` là một phần của ngữ nghĩa,
không phải thói quen xấu cần dọn. Chép đủ hoặc đừng chép.

## 2026-10-12 — Vẽ lại mà bỏ qua ô đang focus thì phải tự ghi giá trị đã kẹp

`sd-time-spinner` của `sd-datetime`: `_renderPopup()` cố ý **không** đạp lên ô
đang focus (ghi `input.value` khi đang gõ là mất caret). Nhưng khi người dùng gõ
"99" rồi Enter, giá trị đã được kẹp về 59 trong draft mà ô vẫn hiện "99" — vì
đúng ô đó đang focus nên bị bỏ qua.

→ Hai quy tắc này chọi nhau, và chỗ nối là hàm commit: sau khi kẹp, **ghi thẳng
giá trị đã kẹp vào chính ô vừa gõ** rồi mới gọi vẽ lại. Mọi component có ô nhập
tự kẹp biên (`sd-input-number`, bộ lọc số của `sd-table`) đều dính cùng bẫy.

## 2026-10-12 — Hình dạng khác nhau là khác biệt khó thấy nhất khi rà soát

`sd-datetime` của kit đã khớp catalog ở mọi token màu, mọi cỡ chữ, mọi khoảng
cách — nên mọi vòng rà soát **theo giá trị** đều cho qua. Nó chỉ lộ ra khi so
**danh sách class**: 9 class của catalog (`sd-datetime-picker`, `sd-time-spinner`,
`picker-calendar`, `picker-divider`, `picker-time`, `picker-footer`,
`footer-actions`, `btn-text`, `c-form-field-datetime-input`) không có mặt ở đâu
trong kit, cả CSS lẫn JS. Popup của kit vẫn là hình dạng của `@sdcorejs/angular`
22.2.12 — mốc chuẩn CŨ, sót lại từ trước quyết định 2026-10-10.

→ Rà soát phải chạy **hai phép** song song: (1) so giá trị của các selector khớp
nhau, (2) liệt kê class của catalog **vắng mặt khỏi cả CSS lẫn JS** của kit.
Phép (2) mới bắt được chỗ "dựng đúng một thứ khác".

## 2026-10-12 — Bẫy `--sd-color-*`: grep CSS xong vẫn chưa đủ, phải tìm STYLE INLINE

`sd-tab-group` của catalog khai `--sd-tab-indicator-color: var(--sd-color-primary, #1565c0)`
và `--sd-color-primary` không được khai ở đâu trong 2.7 MB — đúng dấu hiệu của
bẫy đã gặp ở `sd-splitter`. Suýt kết luận "tab của catalog màu xanh #1565c0".

Nhưng **mọi thẻ `<sd-tab-group>` trong markup đều mang style inline**
`style="--sd-tab-indicator-color: var(--sd-primary); …"` do input `color` ghi ra
lúc chạy. Inline thắng rule ⇒ màu thật vẫn là **nâu `--sd-primary`**, và kit đã
đúng từ trước.

→ Quy trình đúng để kết luận một `var(--x, fallback)`: (1) grep xem `--x` có được
khai không; (2) **nếu không, tìm tiếp `style="` trên chính thẻ đó trong markup**;
(3) chỉ khi cả hai đều không có thì fallback mới là giá trị thật. Bỏ bước (2) thì
`sd-splitter` ra đúng mà `sd-tab-group` ra sai — hai ca nhìn y hệt nhau.

## 2026-10-12 — Rà soát phải có cả phép "kit so với CHÍNH KIT"

Builder chỉ vào nút "Thêm dòng" của trang pattern BREAD → Edit: nền xám, trong
khi nút cùng vai trò do `sd-table[addable]` tự dựng thì nền `--sd-primary-light`
+ chữ nâu + icon `add`. Nguyên nhân: trang pattern **viết tay** `sd-button` với
`color="secondary"`, không ai đối chiếu với nút mà component tự sinh ra.

Cùng lượt soát ra thêm `add-side-drawer.html` dùng `type="link" color="secondary"`
cho nút "Bỏ qua" — phạm thẳng Rule 17, và lỗi nằm cả trong **đoạn code mẫu** để
BA/Dev chép.

Hai chỗ này sống sót qua mọi vòng rà soát trước vì các vòng đó chỉ chạy một phép:
**kit so với catalog**. Markup viết tay trong trang pattern không có đối ứng nào
trong catalog nên không bao giờ bị so.

→ Thêm phép thứ ba vào quy trình rà soát: **gom mọi chỗ viết tay `<sd-button …>`
trong `preview/patterns/` và `prototypes/`, đối chiếu cặp `type`+`color` với
(a) nút cùng vai trò mà component tự dựng, (b) Rule 16/17/18 của `AGENTS.md`.**
Cặp `type="light" color="secondary"` và `type="link" color="secondary"` (ngoài
chrome tài liệu) là dấu hiệu sai gần như chắc chắn.

## 2026-10-12 — Giao diện có mà hành vi không có: kiểm bằng cách BẤM, không bằng cách nhìn

Ô "Tìm component" ở sidebar nằm đó từ đầu, nhìn hoàn chỉnh — có khung, có icon
kính lúp, có placeholder. Nhưng `patterns/sidebar.js` chỉ *in ra* `<input>`, không
file nào gắn sự kiện. Gõ vào thì không có gì xảy ra, và chuyện đó tồn tại qua
hàng chục vòng rà soát vì **mọi vòng đều kiểm bằng mắt hoặc bằng `getComputedStyle`**
— hai cách đó đều báo "ô search ổn".

→ Với mỗi phần tử NHẬN TƯƠNG TÁC (ô nhập, nút, tab, menu), test phải có ít nhất
một assertion **sau khi tác động**: `fill()` rồi đọc lại DOM, `click()` rồi đọc
lại trạng thái. Chỉ kiểm sự tồn tại và màu sắc là kiểm vỏ, không kiểm ruột.

Hệ quả thứ hai, cũng trong lần này: search chạy rồi vẫn gần như vô dụng vì nhãn
menu toàn tiếng Anh còn người dùng gõ tiếng Việt ("bảng", "nút", "hộp thoại").
→ Menu/danh sách cho người Việt mà nhãn là tiếng Anh thì **bắt buộc có trường từ
khoá phụ** (`data-kw`). Và khi chuẩn hoá chuỗi tiếng Việt, nhớ `đ` KHÔNG tách ra
được bằng `normalize('NFD')` — phải `.replace(/đ/g, 'd')` riêng.

## 2026-10-12 — Hai bẫy khi dựng harness đối chiếu với catalog

Rà soát `sd-modal` bằng cách nhúng CSS + markup nguyên văn của `#c-modal` cạnh
component của kit rồi so `getComputedStyle`. Dẫm đúng hai bẫy, ghi lại vì
harness nào sau này cũng sẽ gặp:

**1. Cắt nhầm `<style>` của mục KẾ TIẾP.** Mỗi mục trong catalog có `<style>`
nằm **trước** thẻ `<section>` của nó. Cắt từ `id="c-xxx"` tới `<section>` kế
tiếp là vớ phải style của mục SAU. Biểu hiện rất dễ hiểu nhầm: rule của chính
component "không ăn", nút ra khung `border: 2px outset` mặc định của trình
duyệt, tưởng kit sai. → Lấy `<style>` đứng **ngay trước** `id="c-xxx"`, hoặc
dùng bộ `.css` đã tách sẵn từng mục.

**2. Catalog render ở `transform: scale(0.8)`.** `.mat-mdc-dialog-surface` khai
`scale(.8)`, chỉ trở về `none` khi có lớp tổ tiên `.mdc-dialog--open` (Angular
gắn lúc mở). Harness tĩnh không có lớp đó → **mọi** số đo nhỏ hơn đúng 20% và
trông như lệch hết. Đáng ngờ khi mọi tỉ lệ đều là 0.8: 400→320, 64→51, 32→26.
→ Kiểm tra lớp trạng thái mà component cần trước khi kết luận lệch.

Bài học chung: trong harness, **đo thử một kích thước đã biết chắc** (ví dụ
`width` mình tự đặt) để phát hiện biến dạng toàn cục trước khi đọc phần còn lại.

## 2026-10-12 — "Mở rộng của kit" là nợ, không phải tính năng

`sd-modal` của kit có hai slot mà thư viện không có: `sdHeader` (thay cả
header) và `sdFooter` (vùng giữa footer). Em từng ghi chúng vào known-gaps là
"lệch theo hướng nhiều hơn, giữ lại" — nghe hợp lý, nhưng Builder mở trang
preview ra và nói ngay: **"trên Core không có, UI nhìn như lỗi"**. Đúng vậy:
footer ba cụm có một nút lơ lửng giữa, và modal dùng `sdHeader` thì mất cả
header chuẩn lẫn nút X.

→ Một "mở rộng" không có trong mốc chuẩn thì **không có ai thiết kế nó**: không
có số đo, không có ví dụ, không có ai kiểm nó trông ra sao. Nó chỉ sống được
nếu có người thật sự cần. Mặc định phải là **gỡ**, không phải giữ-và-ghi-chú.
Trước khi gỡ thì grep xem có trang nào dùng (ở đây: chỉ chính trang preview).

→ Và trước khi gỡ một slot tên `sdFooter`, nhớ `sd-side-drawer` và
`sd-modal-resizable` CÓ slot cùng tên thật. Tra bảng API của từng mục catalog,
đừng tìm-thay theo tên.

## 2026-10-12 — "Mốc chuẩn cũng có lỗi": phải tách SỐ ĐO khỏi Ý ĐỊNH

Builder thấy chữ nút mỏng và hỏi một câu rất đúng: *"check lại với Core xem
NGAY CẢ CORE đã làm chính xác chưa?"*

Đo ra: catalog khai `font-weight: 400` cho `.c-sm` và `.c-md` nhưng **quên khai
cho `.c-lg`**, nên `lg` rơi về nền 500 của Material. Tức **mốc chuẩn tự mâu
thuẫn với chính nó** — nút to lại đậm hơn nút nhỏ.

→ Khi mốc chuẩn mâu thuẫn, có hai câu hỏi KHÁC NHAU, đừng trộn:
  1. **Số đo thật là bao nhiêu?** — việc của em, đo bằng harness, không đoán.
  2. **Nên lấy số nào?** — việc của Builder, vì đó là quyết định thiết kế.
Em trả lời (1) bằng số, rồi trình (2) bằng **ảnh so sánh các phương án** để
Builder quyết trên cái nhìn thấy được. Không tự chọn hộ.

→ Và khi mirror một chỗ mâu thuẫn: **mirror cả CƠ CHẾ, không chỉ kết quả.**
Ở đây là đặt 500 ở rule nền `.c-button` rồi để `.c-sm`/`.c-md` đè 400, chứ không
hardcode `font-weight: 500` lên `.c-lg`. Làm đúng cơ chế thì ai đọc CSS cũng
thấy con số từ đâu ra, và đổi ý sau này chỉ là xoá hai dòng.

→ Dấu hiệu nhận ra loại lỗi này: một thuộc tính được khai **lặp lại ở n-1 biến
thể** và thiếu đúng một cái. Gặp cái thiếu thì đừng vội kết luận "mặc định",
phải lần tới tận rule nền xem nó rơi vào đâu.

## 2026-10-12 — Chụp slot bằng `outerHTML` là bom hẹn giờ; và test động KHÔNG bắt được

Builder báo `sd-quick-action` hiện **2 icon**. Hoá ra bốn component (`sd-quick-action`,
`sd-inform`, `sd-view`, `sd-modal-resizable`) đều chụp nội dung slot bằng
`outerHTML` rồi nhả lại bằng `innerHTML`.

`sd-components.js` định nghĩa `sd-button` ở gần đầu, bốn component đó ở mãi
dưới → lúc chúng nâng cấp thì `sd-button` bên trong **đã render xong**. Chuỗi
`outerHTML` chứa cả DOM đã render; nhả lại sinh một `<sd-button>` mới ôm cái nút
cũ trong bụng → `_harvest()` coi là nhãn chiếu vào → nút lồng nút, icon nhân đôi.

→ **Luật:** nội dung do trang truyền vào thì giữ **tham chiếu NODE**, không bao
giờ giữ chuỗi. Dựng khung bằng `innerHTML` rồi `appendChild` node thật. Dùng
`sdGrabSlot` / `sdGrabRest` / `sdFillSlot` đã có sẵn; đừng viết lại.
Lợi ích kèm theo: listener trang gắn vào bên trong slot vẫn sống.

→ **Và đây mới là phần đáng nhớ nhất:** lỗi **chỉ tái hiện với HTML TĨNH trong
trang**. Test dựng động (`host.innerHTML = '<sd-quick-action>…'` rồi
`appendChild`) thì lúc đó chưa có gì được nâng cấp nên chụp chuỗi vẫn sạch —
và gần như mọi test của kit đều dựng động. Lỗi này nằm im qua hàng chục vòng.

**Từ nay: component có SLOT thì phải có ít nhất một test chạy trên FIXTURE HTML
TĨNH** (ghi file tạm rồi `page.goto`), không chỉ dựng động. Thứ tự nâng cấp
custom element là một biến thật, không phải chi tiết kỹ thuật bỏ qua được.

## 2026-10-12 — `connectedCallback` của con gọi ngược cha = đệ quy, observer không cứu

Dựng lại chế độ dọc của `sd-stepper` phải **di chuyển** các `<sd-step>` xuống
dưới từng header. Mà `SdStep.connectedCallback` lại gọi ngược
`_rebuildHeader()` của stepper cha. Mỗi lần chuyển một node là một
`connectedCallback` nữa → **đệ quy đồng bộ, tràn stack, trang treo cứng** (chỉ
thấy "page.goto timeout", không có thông báo lỗi nào dễ hiểu).

Phản xạ cũ là ngắt `MutationObserver` — **không ăn thua**: callback vòng đời của
custom element KHÔNG đi qua observer, nó chạy thẳng khi node được gắn vào cây.

→ Component nào mà con có `connectedCallback` gọi ngược lên cha thì hàm vẽ lại
của cha **phải có khoá chống tái nhập**:

    if (this._rebuilding) return;
    this._rebuilding = true;
    try { … } finally { this._rebuilding = false; }

→ Cách nhận ra nhanh: trang treo + `page.goto` timeout + `RangeError: Maximum
call stack size exceeded` trong pageerror. Dựng một trang debug tối giản, bọc
hàm nghi ngờ bằng bộ đếm và chặn ở lần thứ 50 — ra ngay thủ phạm.

## 2026-10-12 — Số đo khớp hết mà hình vẫn sai: phải so CẢ TUYẾN, không chỉ từng thẻ

Vòng rà soát `sd-stepper` đầu tiên đo `labelPosition="bottom"` ra khớp hết:
đệm `8px 24px`, `box-sizing`, `align-items`, đường nối `top: 20px`, dày 1px,
đúng màu. Em báo xong. Builder gửi ảnh chụp Core và chỉ ra ngay: ở Core đường
nối **chạy liền** từ vòng tròn này sang vòng tròn kia, còn kit thì nó là một
đoạn kẻ ngắn **trôi lơ lửng ở giữa**.

Vì catalog vẽ tuyến đó bằng **ba mảnh**: nửa phải (`::after` của header trái) +
đoạn giữa (thẻ `.mat-stepper-horizontal-line`) + nửa trái (`::before` của header
phải). Kit chỉ dựng mảnh giữa. Mọi phép đo "thuộc tính của mảnh giữa" đều khớp,
vì mảnh giữa đúng thật — **hai mảnh kia không tồn tại nên không có gì để đo**.

→ Khi một đường/khung/viền chạy QUA nhiều phần tử, phải thêm một phép đo về
**toạ độ hai đầu**: mảnh này kết thúc ở đâu, mảnh kế bắt đầu ở đâu, có khít
không. So `getBoundingClientRect().left/right` của cả chuỗi, không so từng thẻ
rời.

→ Và đừng quên `::before`/`::after`: `getComputedStyle(el)` KHÔNG thấy chúng.
Phải gọi `getComputedStyle(el, '::after')` riêng. Phép "class catalog có mà kit
không có" cũng không bắt được, vì pseudo-element không phải class.

## 2026-10-12 — Input đến từ mốc chuẩn CŨ: tra bằng grep TOÀN catalog, đừng chỉ nhìn bảng API

Rà soát `#c-tab` xong phép 3 (kit → catalog) lòi ra hai input kit có mà bảng API
catalog không có: `disableRipple` và `beforeClose`. Hai cái **không cùng hạng**,
và phép phân biệt rất rẻ:

```bash
grep -c 'beforeClose' catalog.html   # → 0  : không có ở BẤT KỲ đâu → gỡ chắc tay
grep -c 'data-autoid' catalog.html   # → 17 : có khắp nơi, chỉ thiếu ở mục này
```

- `beforeClose`: **0 lần** trong cả 2,7 MB — không bảng API, không markup, không
  ví dụ, không ở `#c-modal` lẫn `#c-side-drawer`. Đây là tàn dư của gói npm
  22.2.12 (mốc chuẩn CŨ). Gỡ, cả ba component cùng lượt.
- `autoId`: **không** nằm trong bảng API `#c-tab`, nhưng có ở 15/63 mục khác và
  catalog còn có hẳn `sd-autoid-inspector` để soi móc `data-autoid`. Rất có thể
  bảng API mục đó chỉ viết tắt. **Không tự quyết — hỏi Builder** (Rule 18 cho
  phép đúng một lối thoát đó).

→ "Catalog không có" có hai nghĩa rất khác nhau: *không có ở đâu cả* và *mục này
không liệt kê*. Trước khi gỡ, grep toàn file chứ đừng chỉ đọc `<div class="cmp-api">`
của một mục.

## 2026-10-12 — Gỡ một input thì phải đi ngược lại bộ test, không chỉ bộ test mới

Gỡ `beforeClose` xong, `test-batch19.mjs` mới xanh hết ngay. Nhưng hai bộ test
**cũ** (`test-misc-core.mjs`, `test-core-defaults.mjs`) có 7 assertion khẳng định
`beforeClose` CHẠY ĐÚNG — chúng là bằng chứng cho vòng rà soát 2026-10-10, giờ
quay ra chứng minh điều ngược lại.

Cách xử lý đã dùng: **đảo chiều, đừng xoá**. Mỗi assertion giữ nguyên kịch bản
nhưng đổi kỳ vọng ("gán `.beforeClose` thì modal **vẫn đóng**"), kèm một dòng
chú thích ngay trên nói vì sao đảo. Thêm hai assertion dương cho đường chuẩn
(`preventDefault()` trên `sd-tab-close` vẫn chặn được). Như vậy bộ test vẫn gác
đúng chiều mới mà không mất dấu vết là chiều cũ từng tồn tại.

→ Mẹo tìm: `grep -ln '<tên input>' test-*.mjs` NGAY sau khi sửa mã nguồn, trước
khi chạy cả bộ. Rẻ hơn nhiều so với đọc 10 phút log của `runall.sh`.

→ Và lưu ý `close()` của `sd-modal` chỉ **gỡ class `.sd-modal-active`**, panel
vẫn nằm trong DOM. Kiểm "đã đóng chưa" bằng `querySelector('.sd-modal-panel')`
là sai — phải kiểm class trên chính thẻ `sd-modal`.

## Catalog im lặng thì kit giữ nguyên — đừng suy từ component anh em (2026-10-12)

Rà `#c-chip` thấy `sd-chip` disabled ẩn nút ×, rồi hỏi Builder có nên ẩn luôn ở
`sd-chip-calendar` không („nhiều khả năng giống sd-chip“). Builder trả lời: *„trong Core
UI catalog ghi là không rồi mà, mọi thứ tuân theo Core UI“*. Catalog `#c-chip-calendar`
không có ví dụ disabled và không có luật nào ẩn nút × — tức là **không có căn cứ để
đổi**, nên không đổi, và cũng **không cần hỏi**.

→ Quy tắc: thứ catalog của component đó không ghi thì giữ nguyên hiện trạng của kit
(hoặc gỡ, nếu là thứ kit tự thêm — Rule 18). Không lấy hành vi của component khác „cùng
họ“ để suy ra. Chỉ hỏi Builder khi chính catalog tự mâu thuẫn.


## Mã thật của catalog CÓ trên npm: `@sd-angular/core@19.0.10` (2026-10-13)

`npm pack @sd-angular/core@19.0.10` tải về đúng bản thư viện mà catalog chụp. Trong đó có
template Angular, logic, mặc định của input và chuỗi i18n tiếng Việt (`fesm2022/*.mjs`). Đối
chiếu `sd-preview-pdf`: template trùng từng thẻ với DOM catalog — tức đây là nguồn đáng tin
cho **hành vi** mà catalog (ảnh chụp tĩnh) không thể hiện được: mặc định (`sidebarOpen=true`,
`showToolbar=true`), phím tắt, cách tìm chữ, chuỗi lỗi, Esc không phát `close`…

→ Khi catalog không nói về hành vi, mở gói này đọc trước khi đoán. **Số đo, màu, markup vẫn
lấy theo catalog** (catalog có những chỗ khác app thật do cách chụp — vd reboot `.sd-scope`
làm chữ tab `sd-preview-pdf` 14px thay vì 12px; kit theo catalog và ghi known-gaps).
→ Ghi chú cũ "npm `@sd-angular/core` có API khác" ở AGENTS.md là về bản npm CŨ, trước
quyết định 2026-10-10.

## pdf.js vẽ canvas → chụp ảnh headless KIỂM ĐƯỢC (2026-10-13)

Lý do hoãn 2026-10-11 ("viewer PDF của Chromium headless không vẽ ra ảnh chụp") chỉ đúng với
viewer CÓ SẴN của trình duyệt. pdf.js vẽ lên `<canvas>` nên chụp màn hình thấy được từng trang.
Hai bẫy đã dẫm:
- pdfjs 3.11 (bản UMD cuối cùng) + Chrome mới: font nhúng bị OTS từ chối (`Non zero cmap
  subtable segment padding`) → chữ ra ô vuông. Bản 4.10.38 (đúng bản thư viện dùng) không bị.
- pdfjs 4.x chỉ có ES module; Chrome chặn module + Worker khi mở file:// → đóng gói lại bằng
  esbuild thành IIFE (`pdfjsLib` / `pdfjsWorker`) và nạp worker bằng `<script>` (fake worker).
- PDF mẫu sinh bằng reportlab bị cùng lỗi OTS; sinh bằng Chromium print-to-PDF thì sạch.

## Bỏ `#c-x` khỏi selector catalog thì PHẢI bù điểm cho rule có thẻ host (2026-10-13)

`sd-mini-editor`: catalog có `#c-mini-editor sd-mini-editor .ck-content p{margin-bottom:8px}` (1,1,2)
và reboot `#c-mini-editor .sd-scope p{margin-bottom:1rem}` (1,1,1) → rule component thắng. Chép thành
`sd-mini-editor .ck-content p` (0,1,2) cạnh reboot `sd-mini-editor:not(._ng) p` (0,1,2) → **hoà điểm,
reboot đứng sau nên thắng** → đoạn cách 16px, editor cao hơn catalog 8px.

→ Đúng quy tắc đổi selector đã dùng các vòng trước: `#c-x tag …` → `tag:is(tag) …` (thêm 1 thẻ),
`#c-x .sd-scope X` → `tag:not(._ng) X`. Đừng rút gọn `#c-x tag` thành `tag` trần.

## CKEditor thật: đóng gói `ckeditor5` bằng esbuild IIFE chạy được file:// (2026-10-13)

`ckeditor5` 48 chỉ phát hành ES module; esbuild `--bundle --format=iife --global-name=SdCKEditor5 --minify`
từ một entry `export { ClassicEditor, … } from 'ckeditor5'` ra một file ~960 KB chạy được khi mở bằng
file://. Chỉ export đúng plugin thư viện dùng (Essentials · FontColor · Paragraph · Bold · Italic ·
Underline · Link · List · Undo · Widget · Markdown · Mention). `licenseKey: 'GPL'` → phải kèm
`LICENSE.md` + `COPYING.GPL` trong `vendor/ckeditor5/`.

## Biến token catalog khai ≠ giá trị catalog vẽ ra — đo, đừng suy từ biến (2026-10-13)

`#c-inform` khai `--mat-button-filled-container-height: 24px`, kit suy ra "nút trong Inform cao 24px" và ép
`height:24px`. Đo catalog thì nút cao **32px**: biến đó chỉ được `.mat-mdc-unelevated-button{height:var(…)}`
đọc, còn `sd-button button.c-button.c-sm{height:32px}` điểm cao hơn nên thắng. Luật sai nằm im từ 2026-10-10.

→ Thấy một biến `--mat-*` / `--sd-*` trong CSS catalog, đừng chép thành số đo. Đo `getBoundingClientRect` /
computed style ở catalog rồi mới viết luật.

## `sd-modal` mặc định lazyLoadContent: giữ tham chiếu node TRƯỚC khi gắn modal (2026-10-13)

`sd-import-excel` dựng `<sd-modal>` bằng innerHTML rồi `querySelector('[data-…]')` để lấy các vùng con →
`null`: `sd-modal` (lazyLoadContent mặc định true) tháo hết nội dung khỏi cây cho tới lần mở đầu. → Dựng
trong một `div` tạm, lấy tham chiếu từ đó, rồi mới `appendChild(modal)` vào host. Node giữ nguyên, sd-modal
chỉ chuyển chỗ chúng.

## Đổi `#c-x .a b` thành `tag .a b` có thể THUA luật nền hai lớp của kit (2026-10-13)

`#c-import-excel .c-mat-menu mat-icon{vertical-align:middle}` (1,1,1) thắng mọi thứ ở catalog, nhưng bản kit
`sd-import-excel .c-mat-menu mat-icon` (0,1,2) thua luật nền `.mat-icon.material-icons{vertical-align:baseline}`
(0,2,0) → icon lệch 2.7px. → Sau khi chép CSS catalog, đo computed style; luật nào thua luật nền của kit thì
thêm một lớp có sẵn trên phần tử (`mat-icon.mat-icon`) cho đủ điểm.

## Selector trần trong CSS component dính lớp chung của kit — `.card` (2026-10-13)

`sd-history` chép CSS catalog dưới dạng `.history-item .card{…}` (bỏ tiền tố `#c-history`) → thẻ nhận luôn
`.card` của `components.css` (viền 1px #e6e6e6, `overflow:hidden`) mà catalog không có; lệch nằm im từ 2026-10-11.
→ Luôn đổi `#c-x X` thành `tag X` (không bỏ trống tiền tố), rồi soát lớp trùng tên với lớp chung của kit
(`.card`, `.title`, `.header`, `.status`…) — thuộc tính kit khai mà catalog không khai thì đặt lại trong phạm vi component.

## So computed style badge/chip co theo chữ: dùng PHÔNG CATALOG trong harness (2026-10-13)

Catalog đóng gói Roboto woff2 (`css/fonts.css`), kit lấy Google Fonts (chặn khi offline) → mọi phần tử
co theo chữ lệch 2–9px dù computed `font-family` giống hệt. → Harness nạp `catalog/css/fonts.css`
(và `text-rendering:auto` của trang catalog) trước khi kết luận lệch kích thước.

## Host `display:contents` → so toạ độ phải lấy mốc từ con đầu (2026-10-13)

`sd-form-render` của thư viện có `:host{display:contents}` → `getBoundingClientRect()` của host là 0×0 ở toạ độ
(0,0), mọi phép so "toạ độ tương đối host" lệch cả trang dù bố cục trùng. `fcmp.mjs` nay tự lấy mốc từ con đầu
khi host rộng/cao 0. Cùng lúc: kit để `display:block` từ 2026-10-11 với lý do "là thẻ thật cần hộp riêng" —
sai, chính thư viện khai `display:contents`.

## Catalog vẽ cùng một component theo DẠNG KHÁC NHAU giữa các mục — kể cả CSS (2026-10-13)

Trong `#c-form-generic`, nhãn nổi thấp hơn `#c-input` 1px (không có `label{margin-bottom:.5rem}`), nút × mang cỡ
chữ mặc định của `<button>`, tên tệp màu thương hiệu (ở `#c-upload-file` là xanh liên kết), radio là dạng rút gọn.
→ So mỗi mục bằng `csdiff.mjs <catalogSel> <kitUrl> <kitSel>` (mọi thuộc tính computed của phần tử + 2 cấp cha)
rồi viết luật PHẠM VI mục đó (`sd-form-render …`), đừng sửa luật chung của control.

## Component CKEditor: dựng khung một lần, cập nhật trạng thái TẠI CHỖ (2026-10-13)

`sd-editor` bản cũ vẽ lại cả `innerHTML` mỗi khi lỗi đổi — chạy được với khung mô phỏng, nhưng với CKEditor thật
thì vẽ lại là huỷ editor. Bản mới dựng `sd-label` / `div.sd-editor` / `ckeditor` / footer MỘT lần rồi `_sync()` chỉ đổi
lớp, bộ đếm, icon lỗi, `mat-error`. Đổi thứ CKEditor nhận lúc tạo (`placeholder`, `key` → nút upload) thì
`destroy()` rồi tạo lại, giữ nội dung qua `getData()`.

## Chép CSS thư viện: rule KHÔNG `::ng-deep` chỉ ăn template CỦA component đó (2026-10-13)

Styles của `SdFormBuilder` có cả `:host ::ng-deep .fb-section` (ăn mọi con cháu) lẫn `.fb-icon-picker` trần.
Đóng gói Emulated gắn `[_ngcontent-xxx]` của builder vào rule trần → nó KHÔNG chạm phần tử nằm trong template
của component con (`group-attribute`, `attribute-table`) và cũng không chạm modal (overlay gắn ở `<body>`).
Catalog đổi mọi rule thành `#c-x .fb-…` nên ăn hết — nhìn catalog sẽ tưởng các rule đó có tác dụng.
→ Trước khi chép, liệt kê rule trần và tra phần tử đích nằm ở template nào; nằm ở component con / overlay thì
ở bản thật nó chết — mirror kết quả thật và ghi known-gaps, đừng "cứu" cho đẹp.

## Test bấm `sd-button` liên tiếp phải cách nhau > 300ms (2026-10-13)

`sd-button` mirror `throttleTime(300, leading)` của thư viện: click trong của `<button>` bị chặn và chỉ phát lại
lên host nếu cách lần trước ≥ 300ms. Script thử bấm "Lưu" ngay sau "Thêm" thấy như handler không chạy.
→ Trong harness/thử tương tác, chờ ~350ms trước mỗi lần bấm `sd-button` (`sclick()` trong `fbint2.mjs`).

## Plugin CKEditor của thư viện: chép NGUYÊN VĂN thành bundle riêng, đừng viết lại (2026-10-13)

`sd-document-builder` kéo theo ~4.300 dòng plugin (biến, bình luận, TableCustom, chuẩn hoá dán Word…) viết bằng ESM
`class X extends Plugin` với private field. Viết lại sang JS của kit vừa lâu vừa dễ sai. Cách làm: cắt nguyên đoạn
plugin từ `fesm2022/*.mjs` (bỏ phần Angular component), thay import `'ckeditor5'` bằng module shim đọc
`window.SdCKEditor5`, shim `@sdcorejs/utils` tối thiểu, rồi esbuild IIFE (global riêng) nạp SAU bundle CKEditor.
Component của kit chỉ còn phần config + vòng đời (onReady, throttle, readOnly). Nhớ: nội dung mẫu catalog thường
không qua được upcast thật (thiếu `data-value` của biến, h1 16pt…) — chỉnh nội dung demo, đừng chỉnh plugin.

## Mock SVG của catalog không phải chuẩn màu — đối chiếu với mã nguồn thư viện ngoài (2026-10-13)

Catalog `#c-chart` vẽ lại Chart.js bằng SVG tĩnh và **ghi rõ bảng màu nó dùng** — nhưng bảng đó sai với chính
Chart.js 4.5.1: pie / doughnut thật tô màu **đặc** (`colorizeDoughnutDataset` → `getBorderColor`), thứ tự
xanh-đỏ-**cam-vàng-ngọc** chứ không phải xanh-đỏ-ngọc-cam-tím alpha 0.5. Chỉ phát hiện được khi chụp canvas thật
cạnh SVG catalog rồi `grep` mã `dist/chart.js`. Khi catalog là mock của một thư viện ngoài thì: số đo khung / DOM
lấy theo catalog, còn **phần thư viện ngoài tự vẽ** (màu, legend, trục, tỉ lệ cao) lấy theo thư viện thật và ghi
known-gaps. Số liệu ví dụ mà catalog không in ra code thì đọc ngược từ toạ độ SVG (ra số tròn là đọc đúng).

## Component đã "khớp 0 lệch" vẫn phải chạy phép kit → catalog với MÃ THƯ VIỆN đúng bản (2026-10-13)

`sd-button` đã nhiều vòng so DOM / computed với catalog ra 0 lệch, vậy mà vẫn mang cả một menu hành động
(`sd-button-item` + popover), màu `black`, nhãn chiếu và sự kiện `sd-click` — tất cả dựng theo gói npm
22.2.12 hôm 2026-10-10, **trước** khi đổi nguồn sang 19.0.10. Phép so catalog → kit không bao giờ bắt được
thứ catalog không vẽ. Cách bắt: mở `fesm2022/sd-angular-core-components-<tên>.mjs`, đối chiếu từng input /
output / nhánh template với kit, rồi `grep` mọi tag / attribute / sự kiện kit có mà file đó không có.
Cùng lượt lộ ra 2 chỗ kit "sửa đẹp" template thật (chỉ `suffixIcon` → thư viện vẽ hai icon; `size` lạ →
không lớp cỡ) — chép đúng bản thật, ghi known-gaps, rồi viết vào docs để AI sinh trang tránh dùng.
Harness nên **sinh tự động từ DOM catalog** (`work/btngen.mjs`): đọc lớp / chữ / icon của từng nút catalog
thành attribute kit, giữ nguyên khung bố cục → kích thước host so được luôn (lưới `max-content` của trang
demo làm host rộng hơn nút; harness viết tay bỏ sót chuyện đó).

## Tooltip của component: `matTooltip` hay `sdTooltip` — tra template thư viện, đừng dùng chung một kiểu (2026-10-13)

Kit có một cơ chế tooltip (`data-sd-tooltip`) với HAI dáng: bong bóng directive `sdTooltip` (#616161, ≤ 250px, bóng đổ,
trễ 100ms) và `data-sd-tooltip-kind="mat"` cho `matTooltip` của Angular Material (#424242, ≤ 200px, chữ 12/16, không
bóng, hiện ngay). Component nào trong thư viện viết `[matTooltip]` (sd-badge, sd-button, sd-operator, cột sd-table,
icon sd-label…) thì phải nối sang kind `mat` + `data-sd-tooltip-delay="0"`. `sd-badge` / `sd-button` từng dùng dáng
sdTooltip nhiều vòng mà không lộ — vì so DOM / computed lúc NGHỈ không thấy tooltip. Muốn bắt phải rê chuột cả hai
bên và đo bong bóng (`work/bdtip.mjs`).

## Đổi CSS toàn cục (2026-10-13, đợt style chung)

- **So computed style, đừng chỉ so ảnh chụp.** Đổi reset / tiện ích làm MỌI pixel đổi (màu chữ body, font) nên diff ảnh vô dụng. `reviews/ds-mirror/global-styles-audit/csdump.mjs` chụp computed của mọi phần tử trên 100 trang, `cscmp2.py` gom lệch theo (vùng: component / khung / trang) × thuộc tính hình học — lọc ra đúng chỗ vỡ trong vài giây.
- **Tiện ích chuyển sang `!important` là đảo chiều mọi cuộc đấu specificity.** `.ds-preview-label { margin: 2px … }` trước thắng `.mt-2` (không important); sau khi `mt-2` → `mt-8 !important` thì 8px thắng. Csdump bắt được; mắt thì không.
- **"Trùng tên" phải xét cả selector ghép.** sd-core có `.grid-cols-3` nhưng CHỈ dưới dạng `.grid-container.grid-cols-3` — gỡ bản class đơn của kit là lưới form 3 cột sập thành 1 cột. Kiểm selector đầy đủ trước khi coi là bản sao.
- **`d-none` đứng trước `d-flex` trong sd-core** → `class="d-flex d-none"` vẫn HIỆN. Bật/tắt bằng JS thì dùng bí danh không-important (`hidden`) hoặc thêm/bớt chính `d-flex`. `dispaudit.mjs` móc vào `style.display` / `hidden` và bấm thử 120 phần tử mỗi trang để bắt lần ẩn bị CSS chặn.
- **Chromium mới: thuộc tính CSS là thuộc tính RIÊNG của từng `CSSStyleDeclaration`**, không nằm trên prototype — muốn móc `style.display` phải `defineProperty` trên chính đối tượng `el.style`.
- **Reboot làm đổi số đo component mà catalog không thấy:** catalog chỉ có `.sd-scope button{font-family:inherit}`, không có `font: inherit` cho input/button, không có `label{margin-bottom}`. Nhãn của component thì đặt lề tại rule component (giữ số đo catalog); font kế thừa của nút / ô nhập thì để như portal thật.

## Panel nổi (2026-10-13, `sd-select`)

- **Panel là con `absolute` của host thì sớm muộn cũng bị cắt** — bởi bất kỳ tổ tiên nào có `overflow` khác `visible`
  (ô `th` sticky của bảng, khung cuộn, khay, modal). Đúng cách là cách CDK làm: đưa panel ra overlay ở `<body>`.
- **Chuyển panel ra ngoài mà vẫn giữ focus:** đừng `innerHTML` lại panel trong pane — vẽ trong host như cũ rồi
  `sdMatMorph(pane, bảnMới)` để node cũ (ô tìm đang focus, vị trí cuộn) được giữ. Gọi lại `_applyFilter()` SAU morph
  (morph xoá `style.display` của dòng đã lọc).
- **Sự kiện trong pane không nổi bọt qua host** — chuyển tay `click` / `input` / `keydown` về handler của host, và
  handler "bấm ra ngoài" phải coi pane là "bên trong".
- **Kiểm z-index của overlay chung với khay / modal.** `--z-max` của kit chỉ là 100, khay là 1200 — overlay ở body
  thấp hơn khay thì panel mở trong khay vô hình.

- **Lề của phần tử cuối lọt qua cha không đệm / không viền** (gộp lề). Thêm `margin` cho con trong một thân
  "noPadding" là phải cho thân `display:flow-root`, không thì lề dưới rơi ra ngoài thẻ.
- **Ô nhập Material chừa 20px vạch lỗi bên dưới** → trong bảng căn giữa, nút / chữ cạnh nó tụt xuống. Dòng có ô nhập
  thì căn ĐẦU ô.

## Control dạng Material (`mat-checkbox`, `mat-slide-toggle`) — 2026-10-14

- **`label[for]` tự chuyển cú bấm sang control.** Nghe `click` trên vỏ ngoài (cả nhãn lẫn nút) sẽ ra HAI sự kiện khi bấm
  nhãn — một của nhãn, một của cú bấm được chuyển. Nghe đúng trên `button` / `change` của `input`.
- **Đổi trạng thái tại chỗ, đừng vẽ lại.** Vẽ lại cả cụm khi đổi `checked` làm mất focus bàn phím (Material giữ focus).
  Đặt lại `className` của thẻ Material theo đúng thứ tự lớp catalog (`_syncState`) — `classList.toggle` làm lệch thứ tự.
- **Lớp demo trên host của trang preview** (`cb-cat-touch`) làm bộ so tự động báo "lệch cấu trúc" giả ở nút #0 — kiểm
  bằng tay mẫu đó (so từng nút bỏ qua host) trước khi kết luận.
- **Mẫu đặt thẳng trong `sd-section` (không trong ô flex) thì host inline** → chiều cao / display khác catalog dù component
  đúng. Bọc mẫu preview đúng như `.stage` của catalog (ô flex) rồi mới so.

## Đưa popup có sẵn ra overlay mà không viết lại component (2026-10-14)

- **Nâng cấp custom element: `attributeChangedCallback` chạy TRƯỚC `connectedCallback`** (và `isConnected` đã là true)
  → component vẽ lần đầu ngay trong đó. Cài móc (MutationObserver, ghi đè `addEventListener`) phải ở `constructor`,
  cài ở `connectedCallback` là trễ — popup đầu tiên không bị bắt.
- Ghi đè `querySelector(All)` / `contains` **trên riêng instance** để tìm cả trong khối đã tách: mã cũ của component
  và JS trang chạy y nguyên. Hệ quả: công cụ đo DOM phải gọi `Element.prototype.querySelectorAll.call(el, '*')`,
  không thì vẫn "thấy" popup trong host (bộ đối chiếu tổng đã sửa theo).
- Sự kiện trong pane không nổi bọt qua host → pane gọi lại các listener đã gắn lên host (ghi lại lúc `addEventListener`).
- Khối chuyển từ `absolute` sang con của pane: **lề của con đầu tiên gộp ra ngoài** (absolute là BFC, khối thường thì
  không) → lịch tụt 22px. Pane `display:flex` (như `.cdk-overlay-pane` của CDK) là hết.
- CSS phạm vi host: đổi `sd-x X` → `:is(sd-x, :where(.sd-x-pane)) X` CHỈ cho luật mà phần sau có thể trúng nút trong
  popup (`reviews/ds-mirror/float/rewrite.py`); kiểm bằng chụp computed style mọi nút popup trước / sau (`popcs.mjs` + `cmp.py`).
- Ô nằm trong khay / tab đang ẩn thì khung có kích thước 0 → ẩn pane theo, không thì lịch hiện giữa chừng trên màn.

## Đối chiếu catalog: phân biệt DOM thật với khung catalog tự dựng bằng JS (2026-10-14)

- Ba mục `#c-form-generic` / `#c-query-builder` / `#c-form-builder` vẽ ô bằng `mat-form-field[data-ff]` rồi để
  `js/components/<mục>.js` dựng khung — dòng dưới ô ra rỗng / `mat-error.mat-mdc-form-field-bare-error`. Đó là bản giản lược
  của trang catalog, không phải Material. Thấy lệch chỉ ở các mục ghép như vậy thì so với mục của chính component trước khi sửa.
- Ngược lại, một chi tiết có ở ĐA SỐ mục mà mục riêng của component bỏ (`div.mat-mdc-select-arrow` — 24 mẫu có, #c-select 7 mẫu
  không) thì theo đa số + mã Material, và ghi known-gaps.
- Mẫu preview của kit thiếu một biến thể catalog (chip "Đang nhập thêm", tree "menu đang mở", qb "menu + mở") làm bộ so ghép
  nhầm sang mẫu khác → báo "lệch cấu trúc" giả. Thêm mẫu tương ứng (trạng thái vẽ tĩnh như ảnh catalog) rồi mới kết luận.
- **Listener gắn lên `document` mà gỡ ở `disconnectedCallback` thì phải gắn lại ở `connectedCallback`.** `sd-section` bọc lại nội
  dung → thẻ con bị disconnect rồi connect; `sd-tree` / `sd-autocomplete` từng mất hẳn "bấm ra ngoài để đóng" vì `_bind` chỉ chạy một lần.

## Reboot toàn cục của kit ≠ catalog ở các mục không mang reboot (2026-10-14)

- CSS từng mục catalog là các luật THẬT áp lên mục đó. Mục nào có `#c-x button{font-size:inherit…}` (switch, tree, tab…) thì
  component đó mang reboot trong style riêng; mục KHÔNG có (query-bar, operator, inform, query-builder) thì nút ra cỡ mặc định
  trình duyệt (13.333px). Reboot toàn cục của kit (`layout.css`) làm các nút đó 14px. Sửa có phạm vi bằng `revert` (độ ưu tiên
  vừa trên reboot, thấp hơn mọi luật có class của component), loại trừ `sd-*` lồng bên trong — đừng gỡ reboot toàn cục.

## Dựng lại DOM lịch theo bản chụp catalog (2026-10-14, `mat-calendar`)

- Tbody lịch của catalog do **JS trang catalog** sinh (`js/components/date.js`): ô nhãn tháng `colspan` = số ô trống đầu tuần,
  ô `active` = ngày chọn nhỏ nhất hoặc hôm nay, thứ tự lớp `dateClass → range-start/end/in-range → active`, `aria-label`
  dạng `Oct 5, 2026` (date-fns) hoặc `October 5, 2026` (native, chip-calendar). Chép đúng logic đó chứ không đoán từ một ảnh.
- So pane phải **đóng băng ngày** (`Date` = ngày bản chụp) ở cả hai phía, nếu không ô hôm nay / active lệch giả.
- Pane CDK là `display:flex` hướng **row** mặc định; `.sd-float-pane` của kit đặt `column` cho autocomplete → lịch cần luật riêng
  `row` (so style tìm ra, mắt thường không thấy).
- Lọc CSS mirror theo lớp / thẻ có trong DOM pane của catalog, giữ `@keyframes` và `@media` đang dùng — chép cả tệp là kéo theo
  luật của mẫu demo (`fx-` / `demo-`).
- Đổi DOM thì rà **kịch bản kiểm** (selector cũ `.form-field-datepicker-day`, `.sd-date-popup`) trước khi tin kết quả "qua".

## Dựng lại DOM `sd-table` theo mat-table (2026-10-14)

- Đổi lớp xong thì **rà mọi móc** trước: JS component (`closest('.c-table-menu-btn')`…), JS prototype (`sd-checkbox[data-sel-row][checked]`),
  CSS prototype (`tr.c-row`), kịch bản kiểm thử (đếm `td.c-td`). Giữ lớp nào catalog CŨNG có (`c-row`, `c-td`, `c-th`, `c-first-header`) —
  móc bằng `data-*` cho phần kit riêng; đừng giữ lớp kit thừa (bộ so coi là lệch cấu trúc).
- Bỏ một lớp khỏi một số ô (ô chọn / ô lệnh không còn `c-td`) làm **lệch chỉ số cột** của mã đếm `td.c-td` — kiểm cả chỉ số, không chỉ selector.
- Tiện ích `!important` (`px-8`, `px-0`) của catalog thắng `style` inline thường — thụt cấp bảng cây phải ghi `padding-left: … !important`.
- Phần kit dời ra overlay (menu) thì **CSS cũng phải dời phạm vi** (`:is(sd-table, :where(.sd-table-pane))`) — test toạ độ vẫn qua dù menu mất
  nền / viền; luôn chụp ảnh so trước / sau.
- Bộ so tự động dừng ở nút lệch đầu tiên: muốn thấy lệch style phía sau thì so riêng (bỏ cây con đã biết, chuẩn hoá lớp trạng thái demo).

## Đổi kiểu hiển thị dùng chung (badge trạng thái, 2026-10-14)

- Trước khi đổi, kiểm **mã thư viện** chỗ component được vẽ gián tiếp: ô `sd-table` vẽ `sd-badge` chỉ với `type / title / color / icon` —
  không `fontSet`. Prototype vẽ icon viền trong bảng thì Angular sẽ ra bản đặc → lệch 1:1 dù cùng API.
- Tách **trạng thái** (vòng đời — kiểu icon) khỏi **nhãn phân loại** (nguồn, cấp, vai trò, có / không — `round`); thay hàng loạt theo `type="round"`
  là sai.
- Gom màu theo bảng tra trước khi sửa trang: hai màn cùng feature từng tô "Sắp hiệu lực" / "Hết hiệu lực" khác nhau — PD quyết một lần.
- Kiểu icon thêm chữ ligature vào `innerText` của ô — kịch bản kiểm đọc chữ badge phải đọc `.c-badge-title`.

## Gỡ CSS của "lớp móc" làm vỡ trang AI tự viết (2026-10-14, page-header)

- Gỡ CSS khỏi một lớp mà tài liệu cũ / trang cũ / trí nhớ của AI còn dùng để VIẾT TAY (không chỉ để JS tìm) thì trang sinh sau vẫn có thể ra
  markup đó. Trước khi gỡ: tìm cả ví dụ markup trong `ai-instructions/`, và để lại lưới an toàn có phạm vi (`:not(:has(> .c-page-header))`).
- AI tự viết header khi KHÔNG biến thể nào diễn đạt được yêu cầu (vd nút "Thoát" + "Tiếp tục →"). Cấm (Rule 10) chưa đủ — phải cho pattern
  diễn đạt được ca đó và ghi ví dụ.
- Pattern không được im lặng bỏ qua khi cấu hình sai (`data-variant` lạ): quy về biến thể gần nhất + cảnh báo, đừng để trang trống.


## Ảnh chụp tĩnh của catalog không có trạng thái tương tác (2026-10-23, nhãn ô lọc ngoài)

- Catalog là DOM chụp lúc nghỉ: ô có nhãn mà trống trông y như ô chỉ có placeholder (`mat-form-field-hide-placeholder`, nhãn
  nằm trong ô). Đợt 2026-10-12 đọc nhầm thành "external filter không nhãn nổi" và đổi `label` → placeholder — nhãn không bao
  giờ nổi, Builder thấy khác ô form thường. Hành vi (focus, có giá trị, mở bảng chọn) phải tra **mã nguồn thư viện**
  (gói `@sd-angular/core` 19.0.10, `fesm2022/*.mjs` — vd `[label]="item.title"`, host `class.sd-has-label` → `padding-top:4px`), không
  suy từ ảnh tĩnh. Catalog chụp cũng có thể THIẾU lớp host (`sd-has-label`) mà thư viện thật luôn gắn.
- Đổi attribute chuẩn hoá trên ô của trang cũ có thể "đánh thức" mã trang đang bám vào attribute đó (trang Treasury đọc
  `getAttribute('label')` để lọc) — chạy lại kịch bản hành vi trên prototype thật, không chỉ chụp hình.

## Đổi một component = rà cả trang pattern + hướng dẫn, không chỉ tài liệu component (2026-10-30, sd-table 22.2.14)

- Đợt đầu đồng bộ sd-table theo 22.2.14 sửa mã, CSS, `sd-data.md`, preview `components/table.html` — nhưng trang **pattern**
  `preview/patterns/table.html` (tab BA/PO + Dev) và các trang pattern khác (`browse-page*.html`) vẫn mô tả hành vi cũ ("thanh nổi
  giữa đáy màn hình", "N dữ liệu được chọn"), và chưa có ví dụ cho tính năng mới. Builder hỏi lại *„Đã cập nhật trong Pattern Table
  chưa? phải đồng bộ tất cả chỗ liên quan“*.
- Trước khi báo xong, `grep` mọi mô tả hành vi cũ (chữ hiển thị, tên lớp DOM cũ, câu PRD mẫu) trong `design-system/preview/`,
  `design-system/components/`, `ai-instructions/` (kể cả `html-to-angular.md` bảng dịch, `generate-components.md` quy tắc khi nào
  dùng) và `ai-instructions/tools/` (danh sách móc DOM cũ của `migrate-prototype.mjs`). Tính năng mới cần: ví dụ chạy được ở trang
  pattern, câu PRD mẫu cho BA/PO, cú pháp cho Dev, quy tắc "khi nào AI được thêm".

## Đúng nguồn chuẩn chưa đủ khi đổi thứ người dùng nhìn thấy hằng ngày (2026-10-30, thanh chọn dòng sd-table)

- Đồng bộ sd-table theo 22.2.14, kit chuyển thanh chọn dòng từ snackbar nổi đáy màn hình vào trong bảng (đúng template 22.2.14).
  Builder thấy ngay và yêu cầu trả lại: *„hiện snackbar như cũ chứ không hiện dòng ở dưới table“* → *„Trả lại hẳn bản cũ“*.
- Khi đồng bộ theo một nguồn mới mà phần đó **đổi vị trí / hình dạng thấy rõ** (thanh nổi → thanh trong bảng, ẩn phân trang…), liệt
  kê riêng các thay đổi đó trong câu hỏi phạm vi đầu vòng để Builder chọn từng cái, thay vì gộp vào "theo bản mới".
- Trả lại bản cũ thì so file với bản sao trước khi đổi (`diff` khối class / CSS) để chắc trùng hẳn, và gỡ cả phần phụ chỉ thêm vì
  thay đổi đó (`contained` của sd-quick-action) — Rule 18.
