# Học HSK 1

- Nguồn nội dung học nằm trong `content/hsk1/`. Xem [hướng dẫn biên tập](docs/CONTENT-GUIDE.md) và [mô hình dữ liệu](docs/DATA-MODEL.md) khi sửa nội dung.
- Chạy `node scripts/build-data.mjs` để sinh lại `web/data/hsk1.js` sau khi sửa Markdown. Chạy `node scripts/build-data.mjs --check` để kiểm tra nguồn và bản sinh.
- Số bài xác định đường dẫn và khoá lưu tiến độ. Giữ số của các bài hiện có khi bổ sung nội dung.
- Skill dùng trong repo nằm trong `.agents/skills/`. [Cách thêm skill từ GitHub](docs/SKILLS.md)
