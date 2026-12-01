---
name: hsk-content
description: Biên tập hoặc kiểm tra nội dung học HSK trong repo này, gồm bài học Markdown, từ mới và pinyin, mẫu ngữ pháp và thẻ ôn, lộ trình, mẹo và phụ lục từ vựng.
---

# Biên tập nội dung HSK

1. Tìm đúng tệp nguồn theo [hướng dẫn biên tập](../../../docs/CONTENT-GUIDE.md). Tra [mô hình dữ liệu](../../../docs/DATA-MODEL.md) khi cần thêm trường hoặc mục.
2. Với từ mới, kiểm tra chữ Hán, pinyin có dấu thanh và nghĩa trong ngữ cảnh. Chỉ cập nhật phụ lục nếu thay đổi có ảnh hưởng đến Sổ từ.
3. Khi chỉnh thẻ ôn, giữ ví dụ tương ứng công thức và đủ ba trường `zh`, `pinyin`, `vi`. Khi thêm bài, dùng số kế tiếp và xếp bài vào đúng một tuần.
4. Chạy `node scripts/build-data.mjs` rồi `node scripts/build-data.mjs --check` ở gốc repo. Kiểm tra phần hiển thị tương ứng với nội dung đã đổi. Sửa ở nguồn Markdown khi cần cập nhật gói dữ liệu.
