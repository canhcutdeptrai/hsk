---
name: hsk-pronunciation
description: Kiểm tra hoặc sửa phát âm Quan thoại HSK trong repo này, gồm pinyin và thanh điệu, biến điệu, dữ liệu câu đọc, giọng TTS zh-CN và lỗi nút nghe không phát tiếng.
---

# Phát âm HSK

1. Chạy `node .agents/skills/hsk-pronunciation/scripts/audit-pronunciation.mjs` để tìm mục thiếu chữ Hán hoặc pinyin trong từ mới và hội thoại.
2. Sửa nội dung tại `content/hsk1/`; không sửa tay `web/data/hsk1.js`. Pinyin dùng dấu thanh, viết cách âm tiết theo chính tả và giữ cách đọc trong ngữ cảnh. Kiểm tra biến điệu của `不`, `一` và thanh 3 khi câu thực tế cần thể hiện cách đọc.
3. TTS phải nhận chữ Hán và `lang = zh-CN`; không dùng chuỗi pinyin làm nội dung đọc. Website ưu tiên `/api/tts` dùng `node-edge-tts` và cache CDN, tuyệt đối không commit audio sinh sẵn hoặc yêu cầu API key phía client. Web Speech API với giọng `zh-CN` trên thiết bị là phương án dự phòng; giữ tốc độ đủ chậm cho người mới.
4. Khi sửa lỗi mất tiếng, kiểm tra việc nạp danh sách giọng bất đồng bộ, yêu cầu tương tác của trình duyệt, trạng thái pause/cancel, câu dài và thông báo lỗi. Giữ phương án chọn giọng hoặc hướng dẫn cài giọng khi thiết bị không có giọng Trung.
5. Sau thay đổi nội dung, chạy `node scripts/build-data.mjs` và `node scripts/build-data.mjs --check`. Sau thay đổi giao diện, chạy `node --check web/js/app.js`; thử ít nhất một từ, một câu hội thoại và nút đọc cả bài trên trình duyệt hỗ trợ Web Speech API.

Tra quy tắc chi tiết trong `content/hsk1/knowledge.md`; cấu trúc nguồn nằm trong `docs/DATA-MODEL.md`.
