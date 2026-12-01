import fs from 'node:fs';

const headings = new Map(Object.entries({
  meta: 'Thông tin', objectives_vi: 'Mục tiêu', warmup: 'Khởi động', texts: 'Bài khoá',
  grammar: 'Ngữ pháp', pronunciation: 'Luyện phát âm', hanzi: 'Chữ Hán', culture: 'Văn hoá',
  exercises: 'Bài tập', notes: 'Ghi chú', review_patterns: 'Mẫu câu giao tiếp', weeks: 'Các tuần',
  weekSessions: 'Lịch học mỗi tuần', tasks: 'Các bước học', pos_table: 'Từ loại', words: 'Từ vựng',
  proper_nouns: 'Danh từ riêng', columns_as_printed: 'Cột trong giáo trình', entries: 'Nội dung',
}));
const keys = new Map([...headings].map(([key, label]) => [label, key]));
const numeric = /^-?\d+(?:\.\d+)?$/;
const integerList = /^\[-?\d+(?:, -?\d+)*\]$/;
const field = /^- \*\*([\w]+)\*\*:(?: (.*))?$/;
const entities = new Map([['&amp;', '&'], ['&#124;', '|'], ['&#10;', '\n'], ['&#32;', ' ']]);

function scalar(value) {
  if (value === 'null') return null;
  if (value === 'true' || value === 'false') return value === 'true';
  if (value === '[]') return [];
  if (value === '{}') return {};
  if (value === '""') return '';
  if (numeric.test(value)) return Number(value);
  if (integerList.test(value)) return value.slice(1, -1).split(', ').map(Number);
  return value.replace(/&(?:amp|#\d+);/g, entity => entities.get(entity) ?? String.fromCodePoint(Number(entity.slice(2, -1))));
}

export function readMarkdown(file) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)
    .map((line, index) => ({ line, index: index + 1, indent: line.length - line.trimStart().length, text: line.trim() }))
    .filter(({ text }) => text);
  let cursor = 0;
  const fail = message => { throw new Error(`${file}:${lines[cursor]?.index ?? 'EOF'}: ${message}`); };
  if (!lines[cursor++]?.text.startsWith('# ')) fail('Thiếu tiêu đề tài liệu.');

  function assign(target, key, value) {
    if (Object.hasOwn(target, key) || ['__proto__', 'constructor', 'prototype'].includes(key)) fail(`Trường không hợp lệ hoặc bị trùng: ${key}`);
    target[key] = value;
  }

  function tableRow(indent) {
    const line = lines[cursor];
    if (line?.indent !== indent || !line.text.startsWith('|') || !line.text.endsWith('|')) fail('Dòng bảng không hợp lệ.');
    cursor++;
    return line.text.slice(1, -1).split('|').map(cell => cell.trim());
  }

  function block(indent) {
    const first = lines[cursor];
    if (!first || first.indent !== indent || first.text.startsWith('## ')) fail('Thiếu nội dung hoặc thụt lề sai.');
    if (first.text.startsWith('|')) {
      const columns = tableRow(indent);
      const divider = tableRow(indent);
      if (new Set(columns).size !== columns.length || columns.some(key => !/^\w+$/.test(key)) ||
          columns.length !== divider.length || divider.some(cell => !/^:?-{3,}:?$/.test(cell))) fail('Tiêu đề bảng không hợp lệ.');
      const rows = [];
      while (lines[cursor]?.indent === indent && lines[cursor].text.startsWith('|')) {
        const cells = tableRow(indent);
        if (cells.length !== columns.length) fail('Số cột không khớp tiêu đề bảng.');
        rows.push(Object.fromEntries(columns.map((key, i) => [key, scalar(cells[i] === '' ? '""' : cells[i])])));
      }
      return rows;
    }
    if (field.test(first.text)) {
      const value = {};
      while (lines[cursor]?.indent === indent && field.test(lines[cursor].text)) {
        const [, key, inline] = lines[cursor++].text.match(field);
        assign(value, key, inline === undefined ? block(indent + 2) : scalar(inline));
      }
      return value;
    }
    if (first.text === '-' || first.text.startsWith('- ')) {
      const value = [];
      while (lines[cursor]?.indent === indent && (lines[cursor].text === '-' || lines[cursor].text.startsWith('- '))) {
        const { text } = lines[cursor++];
        if (field.test(text)) fail('Danh sách không thể chứa trường cùng cấp.');
        value.push(text === '-' ? block(indent + 2) : scalar(text.slice(2)));
      }
      return value;
    }
    cursor++;
    return scalar(first.text);
  }

  const document = {};
  while (cursor < lines.length) {
    const section = lines[cursor++];
    if (section.indent || !section.text.startsWith('## ')) fail('Mỗi nhóm nội dung phải bắt đầu bằng tiêu đề ##.');
    const title = section.text.slice(3);
    assign(document, keys.get(title) || title, block(0));
  }
  const { meta, ...sections } = document;
  return { ...meta, ...sections };
}
