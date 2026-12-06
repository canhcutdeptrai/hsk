# Học HSK 1

Trang tự học tiếng Trung bằng tiếng Việt dựa trên giáo trình New HSK 1 (新HSK教程 1). Mỗi bài mở ở tab **Từ mới**. Danh sách hiển thị cách ghép âm tiết ngay bên dưới từng từ. Chọn từ để xem hướng dẫn thanh mẫu, vận mẫu và thanh điệu. Tab **Ngữ pháp** có công thức, ví dụ và thẻ tự kiểm tra.

## Chạy ở máy

```sh
node scripts/build-data.mjs
python3 -m http.server 4173 -d web
```

Mở `http://localhost:4173`. Vercel chạy cùng lệnh build và phục vụ thư mục `web/`.

## Giọng đọc online

Nút nghe ưu tiên `node-edge-tts` qua `/api/tts`; không cần tài khoản, API key hoặc biến môi trường. Audio MP3 được Vercel CDN cache theo nội dung và không được lưu trong Git. Đây là thư viện độc lập dùng dịch vụ giọng đọc online của Microsoft Edge, không phải API có SLA; nếu dịch vụ tạm thời không khả dụng, ứng dụng tự chuyển sang giọng `zh-CN` của Web Speech API trên thiết bị.

## Cấu trúc

```text
content/hsk1/           Bài học và dữ liệu học bằng Markdown
  lessons/             Mỗi bài một tệp lesson-NN.md
docs/                   Hướng dẫn biên tập, mô hình dữ liệu và skill
.agents/skills/         Skill Codex riêng cho repo
scripts/                Đọc, kiểm tra và build dữ liệu học
web/                    Giao diện và gói dữ liệu phục vụ ngoại tuyến
  js/core.mjs           Trạng thái, tiện ích và thành phần dùng chung
  js/speech.mjs         Phát âm online và Web Speech dự phòng
  js/app.mjs            Màn hình, router và điều phối sự kiện
```

## Quản lý nội dung và skill

| Việc cần làm | Tài liệu |
|---|---|
| Sửa từ mới, ngữ pháp hoặc thêm bài | [Hướng dẫn biên tập](docs/CONTENT-GUIDE.md) |
| Tra tên mục, tên trường và cú pháp Markdown | [Mô hình dữ liệu](docs/DATA-MODEL.md) |
| Thêm skill hoặc dùng `$hsk-content`, `$hsk-pronunciation` | [Quản lý skill](docs/SKILLS.md) |

Dùng `npm run check` để kiểm tra cú pháp ứng dụng, tệp Markdown và xác nhận gói dữ liệu đã cập nhật. Phần phát âm dựa trên [chính tả Hanyu Pinyin của The Open University](https://www.open.edu/openlearn/mod/oucontent/view.php?id=108700&section=1.3).

## Đường dẫn

| Đường dẫn | Nội dung |
|---|---|
| `#/` | Mở từ mới của bài xem gần đây, mặc định là bài đầu tiên chưa hoàn thành |
| `#/bai/<số-bài>/<tab>` | `tu-moi` · `ngu-phap` · `bai-khoa` · `luyen-tap` · `lo-trinh` · `meo` |
| `#/tu-vung[/<bài>]` | Sổ từ vựng và bộ lọc theo bài |
| `#/kien-thuc[/<chủ đề>]` | `thanh-mau` · `van-mau` · `thanh-dieu` · `meo-hoc` |
| `#/lo-trinh` | Lộ trình và tiến độ |

Tiến độ học lưu trong trình duyệt. Bài học có thể mở ngoại tuyến sau lần tải đầu tiên. Nút nghe ưu tiên giọng Quan thoại online được cache tại CDN, sau đó tự chuyển sang Web Speech API; mở **Cài đặt giọng đọc** trong bài để chọn giọng `zh-CN` dự phòng.
