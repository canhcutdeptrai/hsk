# Skill của dự án

Codex đọc skill của HSK trong `.agents/skills/<tên-skill>/SKILL.md`. Mỗi skill có thư mục riêng để chứa hướng dẫn và các tệp đi kèm. Skill `$hsk-content` dùng để sửa bài học, từ mới, mẫu câu, lộ trình và mẹo học; `$hsk-pronunciation` dùng để kiểm tra pinyin, thanh điệu và lỗi phát âm của nút nghe. [Tài liệu skill của Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

## Thêm một skill từ GitHub

Chạy tại thư mục gốc của HSK. Thay `owner/repo` và `ten-skill` bằng repo và tên thực tế.

```sh
npx skills add owner/repo --list
npx skills add owner/repo --skill ten-skill --agent codex --copy
npx skills list --agent codex
```

`--copy` lưu các tệp skill vào dự án để có thể commit và dùng lại sau khi clone. Có thể ghim nguồn bằng `owner/repo@v1.2.3` hoặc dùng SHA đầy đủ thay cho tag. Nếu tên đã được dùng, thêm `--rename ten-khac`. [Tham chiếu lệnh skills](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-add)

Đọc `SKILL.md` và các script đi kèm trước khi dùng. Khi chia sẻ trong team, commit thư mục skill và `skills-lock.json` nếu lệnh tạo tệp này. Có thể gọi skill bằng `$ten-skill` trong Codex. Nếu skill mới chưa xuất hiện, mở lại phiên Codex trong repo. [Cách Codex chọn và tải skill](https://learn.chatgpt.com/docs/build-skills)

## Thêm thủ công

Từ bản checkout của repo nguồn, sao chép nguyên thư mục chứa `SKILL.md` vào `.agents/skills/`. Giữ kèm `references/`, `scripts/`, `assets/` và giấy phép nếu nguồn có các tệp này. Có thể ghi URL và phiên bản nguồn trong mô tả commit để dễ đối chiếu sau này.
