# Học HSK 1 · Lộ trình 6 tuần

Trang web tự học HSK 1 cho người Việt theo giáo trình New HSK 1 (新HSK教程 1, bản tiếng Việt): 15 bài xếp vào 6 tuần,
bài khoá có phát âm, từ mới, ngữ pháp, trắc nghiệm, kiến thức phiên âm và sổ 307 từ. Site tĩnh, không cần build,
ưu tiên điện thoại, cài được lên màn hình chính và học được khi mất mạng.

## Cấu trúc

```
content/hsk1/            Nội dung — nguồn duy nhất, sửa ở đây
  lessons/lesson-NN.json   15 bài chép từ sách (bài khoá, từ mới, ngữ pháp, bài tập, ghi chú người chép)
  appendix.json            Bảng từ cuối sách (307 từ, 12 danh từ riêng, bảng từ loại)
  roadmap.json             Lộ trình 6 tuần, lịch 6 buổi/tuần, 5 bước của buổi học, ngưỡng đạt 8/10
  tips.json                Mẹo + mở rộng theo từng bài (AI biên soạn)
  knowledge.json           Thanh mẫu, vận mẫu, thanh điệu, mẹo học chung (AI biên soạn)
scripts/build-data.mjs   Gộp content/ → web/data/hsk1.js
web/                     Thư mục deploy
  index.html  css/app.css  js/app.js  data/hsk1.js (sinh tự động)
  manifest.webmanifest  sw.js  icon.svg
vercel.json              Vercel: chạy build-data rồi phục vụ web/
```

## Chạy ở máy

```
node scripts/build-data.mjs            # sau khi sửa content/
python3 -m http.server 4173 -d web     # mở http://localhost:4173
```

## Deploy lên Vercel

Import repo vào Vercel (hoặc chạy `vercel` ở thư mục gốc) — `vercel.json` đã khai sẵn, không cần chọn framework.
Bản scan sách gốc (PDF 53 MB) chỉ giữ ở máy, đã nằm trong `.gitignore`.
Bản prototype desktop cũ (`prototype-kit/`) đã gỡ khỏi repo.

## Đường dẫn

| Đường dẫn | Nội dung |
|---|---|
| `#/` | Lộ trình 6 tuần, tiến độ, nút học tiếp |
| `#/bai/<1–15>/<tab>` | Bài học; tab: `lo-trinh` · `bai-khoa` · `tu-moi` · `ngu-phap` · `luyen-tap` · `meo` |
| `#/kien-thuc/<chủ đề>` | `thanh-mau` · `van-mau` · `thanh-dieu` · `meo-hoc` |
| `#/tu-vung` | Sổ từ vựng cả sách, tìm kiếm và lọc theo bài |

## Điều cần biết

- **Tiến độ** lưu ở `localStorage` (`hsk1-progress-v1`) của từng trình duyệt — không đồng bộ giữa điện thoại và máy tính.
- **Phát âm** dùng giọng đọc zh-CN của máy (Web Speech API), không có file audio của sách. Máy chưa có giọng Trung thì trang hiện cảnh báo.
- **Giả định chưa được kiểm** (AI đặt, sửa trong `content/hsk1/roadmap.json`): chủ đề và mục tiêu từng tuần; tuần = 6 buổi × 60 phút;
  5 bước 5/20/15/10/10 phút; ngưỡng đạt 8/10; trắc nghiệm sinh từ từ mới (chữ → nghĩa, nghĩa → chữ, nghe → chữ).
- `tips.json` và `knowledge.json` không phải nội dung sách — nên nhờ người biết tiếng Trung rà.
