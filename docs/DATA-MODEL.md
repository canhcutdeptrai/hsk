# Mô hình dữ liệu HSK 1

`scripts/build-data.mjs` đọc Markdown trong `content/hsk1/` và tạo `web/data/hsk1.js`. Trang và bộ nhớ đệm ngoại tuyến dùng cùng tệp kết quả. Các tên trường dưới đây khớp với dữ liệu nguồn.

## Quy ước Markdown

- Dòng đầu dùng `#`. Mỗi nhóm dữ liệu dùng `##` theo tên mục của tệp hiện có.
- Trường có dạng `- **tên_trường**: giá trị`. Bắt đầu đối tượng trong một danh sách bằng một dòng `-` riêng, rồi thụt hai dấu cách cho các trường bên dưới. Mỗi cấp lồng tiếp tục thêm hai dấu cách.
- Dùng tiêu đề cột của bảng hiện có. Dùng `&#124;` nếu nội dung ô có dấu `|`.
- `[]` là danh sách rỗng, `null` là giá trị khuyết, `""` là chuỗi rỗng và `[1, 3]` là danh sách số bài. Giá trị giống số được đọc thành số. Nếu cần giữ một chuỗi như `035`, dùng `&#48;35`.

## Bài học

| Nhóm | Trường hay dùng | Nơi hiển thị |
|---|---|---|
| Thông tin | `lesson`, `title_zh`, `title_pinyin`, `title_vi`, `book_pages` | Menu, đầu bài và kế hoạch |
| Mục tiêu, Khởi động | Mục tiêu song ngữ và hoạt động đầu bài | Kế hoạch |
| Bài khoá | `id`, `scene_zh`, `scene_vi`, `dialogue`, `vocab`, `proper_nouns`, `tips`, `activities`, `listening` | Bài khoá, Từ mới, trắc nghiệm |
| Ngữ pháp, Mẫu câu giao tiếp | `title_vi`, `title_zh`, `title_pinyin`, `pattern`, `pattern_terms`, `review_hint`, `review_example`, `examples` | Ngữ pháp, thẻ ôn |
| Luyện phát âm, Văn hoá, Bài tập | Nội dung luyện âm, văn hoá và bài tập trích từ bài | Ngữ pháp, Bài khoá, Luyện tập |
| Ghi chú, Chữ Hán | Ghi chú và tư liệu biên tập | Nguồn Markdown |

Một dòng `vocab` trong bài khoá.

```markdown
| no | hanzi | pinyin | pos | vi |
| --- | --- | --- | --- | --- |
| 1 | 你好 | nǐ hǎo | "" | xin chào, chào bạn |
```

`pinyin` là nguồn cho cách tách thanh mẫu, vận mẫu và thanh điệu. Dùng dấu cách hoặc dấu nháy theo chính tả pinyin. Một từ có hai cách đọc có thể viết như `shéi/shuí`.

Trong mẫu ngữ pháp, `pattern` viết đầy đủ vai trò hoặc loại từ bằng tiếng Việt. Dấu chấm phẩy `;` tách các biến thể để giao diện hiển thị thành từng dòng/section. `pattern_terms` chỉ liệt kê từ Hán cần học cùng cách đọc và nghĩa ngắn; giao diện dùng các mục này để highlight chữ Hán trong công thức và hiển thị dạng `Hán tự (Pinyin / nghĩa Việt)`. Không phiên âm các nhãn như Chủ ngữ, Động từ hay Tân ngữ.

```markdown
- **pattern**: Chủ ngữ + 有 + Tân ngữ; Phủ định: Chủ ngữ + 没/没有 + Tân ngữ
- **pattern_terms**:
  | zh | pinyin | vi |
  | --- | --- | --- |
  | 有 | yǒu | có |
  | 没 | méi | không, chưa |
  | 没有 | méiyǒu | không có |
```

## Tệp dùng chung

| Tệp | Trường cần chú ý |
|---|---|
| `appendix.md` | Bảng từ có `hanzi`, `pinyin`, `lessons`, `lesson_ref`, `section_letter` và `beyond_syllabus`. Giữ `lessons` và `lesson_ref` cùng chỉ đến các bài tương ứng. Nghĩa trong Sổ từ đến từ các bài học, với dữ liệu bổ sung cho các số đếm. |
| `roadmap.md` | `weeks.lessons` xếp mỗi bài đúng một lần. Tuần tổng ôn dùng `[]`. Ba dòng đầu của lịch học là dòng mẫu cho buổi học bài. Các dòng tiếp theo dùng cho buổi ôn hoặc kiểm tra. |
| `tips.md` | Mục `Nội dung` chứa `lesson`, `title`, `notes`, `examples` và `extension` cho từng bài. Dùng `[]` cho phần chưa có nội dung. |
| `knowledge.md` | Ba mục đầu lần lượt là `thanh-mau`, `van-mau`, `thanh-dieu` vì phần Cách đọc lấy lời hướng dẫn từ các bảng này. Bảng thanh điệu xếp thanh 1 đến thanh 4, rồi thanh nhẹ. |
