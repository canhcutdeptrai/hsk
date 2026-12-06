# Hướng dẫn biên tập HSK 1

## Tìm đúng tệp

| Muốn sửa | Tệp |
|---|---|
| Từ mới, hội thoại, ngữ pháp, bài tập hoặc ví dụ ôn của một bài | `content/hsk1/lessons/lesson-NN.md` |
| Từ nào xuất hiện trong Sổ từ và thuộc bài nào | `content/hsk1/appendix.md` |
| Tuần học, mục tiêu, lịch học hoặc các bước đánh dấu tiến độ | `content/hsk1/roadmap.md` |
| Hướng dẫn thanh mẫu, vận mẫu và thanh điệu | `content/hsk1/knowledge.md` |
| Mẹo và ví dụ mở rộng theo bài | `content/hsk1/tips.md` |

## Sửa hoặc thêm từ

1. Tìm từ trong bảng `vocab` của bài khoá tương ứng. Điền chữ Hán giản thể, pinyin có dấu thanh, nghĩa tiếng Việt và từ loại theo ngữ cảnh.
2. Nếu từ cần có trong Sổ từ, kiểm tra dòng tương ứng trong `appendix.md`. Thêm số bài vào `lessons` hoặc thêm một dòng nếu từ chưa có trong phụ lục.
3. Nếu một từ có ở nhiều bài, kiểm tra nghĩa trong Sổ từ. Sổ lấy nghĩa và từ loại từ lần xuất hiện đầu tiên của chữ Hán đó trong các bài, còn mỗi bài hiển thị nghĩa trong bài của mình.

## Sửa mẫu câu và thẻ ôn

- Sửa `pattern` để cập nhật công thức hiển thị. Viết rõ `Chủ ngữ`, `Động từ`, `Tân ngữ`, `Danh từ`… thay cho `S`, `V`, `O` và không phiên âm các nhãn loại từ này. Dùng dấu chấm phẩy `;` để tách các biến thể thành từng dòng/section; ghi nhãn như `Phủ định:` khi cần. Điền `pattern_terms` bằng bảng `zh`/`pinyin`/`vi` chỉ cho những từ Hán cần học trong công thức; giao diện dùng bảng này để highlight từ mục tiêu và hiện `Hán tự (Pinyin / nghĩa Việt)`. Dùng `[]` nếu công thức không có từ mục tiêu. Nếu có `title_zh`, luôn điền `title_pinyin`. Dùng `review_hint` cho lời nhắc ngắn có thể áp dụng ngay.
- Điền cả `zh`, `pinyin` và `vi` trong `review_example`. Mặt trước thẻ dùng câu tiếng Việt làm gợi ý. Đáp án hiện công thức, câu tiếng Trung và pinyin.
- Đặt các câu bổ sung trong `examples`. Dùng mục **Mẫu câu giao tiếp** cho mẫu ôn do mình bổ sung ngoài mục ngữ pháp của giáo trình.

## Thêm bài

1. Tạo tệp theo số kế tiếp trong `content/hsk1/lessons/`. Dùng một bài hiện có làm mẫu và điền số `lesson` khớp với tên tệp. Giữ số của các bài đã dùng để đường dẫn và tiến độ cũ vẫn khớp.
2. Xếp bài vào đúng một dòng tuần trong bảng `Các tuần` của `roadmap.md`. Nếu thêm tuần mới, cập nhật chủ đề, mục tiêu, phần ôn và số thứ tự tuần theo lịch mong muốn.
3. Cập nhật số bài trong phụ lục nếu bài có từ dùng trong Sổ từ. Có thể thêm mục cùng số bài vào `tips.md` nếu có nội dung mở rộng.
4. Chạy build. Bài mới sẽ xuất hiện trong điều hướng và lộ trình.

## Kiểm tra trước khi lưu thay đổi

Chạy tại thư mục gốc.

```sh
node scripts/build-data.mjs
node scripts/build-data.mjs --check
```

Mở tab đã sửa để kiểm tra chữ Hán, pinyin và nghĩa. Với sửa từ mới, thử tìm trong bài và Sổ từ. Với mẫu câu, thử nút **Ôn bằng thẻ** và mở đáp án. Commit tệp Markdown cùng `web/data/hsk1.js` do build sinh ra.

[Quy ước Markdown và các trường dữ liệu](DATA-MODEL.md)
