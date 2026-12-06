// Gộp content/hsk1/*.md thành web/data/hsk1.js (một file, nạp bằng <script>, chạy được cả offline).
// Chạy:  node scripts/build-data.mjs      — sau mỗi lần sửa nội dung trong content/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readMarkdown } from './markdown-content.mjs';
import { pronunciation } from './pinyin.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'content/hsk1');
const read = file => readMarkdown(path.join(SRC, file));
const withReadings = word => ({ ...word, readings: pronunciation(word.hanzi, word.pinyin) });

const roadmap = read('roadmap.md');
const appendix = read('appendix.md');

// Trường của bài khoá / ngữ pháp đưa lên web. Ghi chú của người chép (notes, image_files, audio) chỉ nằm ở content/.
const TEXT_KEYS = ['id', 'scene_zh', 'scene_vi', 'dialogue', 'vocab', 'proper_nouns', 'tips', 'activities', 'listening'];
const GRAMMAR_KEYS = ['title_zh', 'title_pinyin', 'title_vi', 'explanation_zh', 'explanation_vi', 'pattern', 'pattern_terms', 'review_hint', 'review_example', 'examples', 'reference_tables', 'table_note', 'practice'];
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] != null).map(k => [k, o[k]]));
const HAN = /[\u3400-\u9fff]/u;
const SHORT_GRAMMAR_ROLE = /(^|[\s+(])(?:S|V|O|N|Adj)\d?(?=$|[\s+);/])/;

function grammarForWeb(item, source) {
  if (!item.title_vi) throw new Error(`${source}: thiếu title_vi.`);
  if (item.title_zh && !item.title_pinyin) throw new Error(`${source}: thiếu title_pinyin cho “${item.title_zh}”.`);
  if (item.pattern && !Array.isArray(item.pattern_terms)) throw new Error(`${source}: thiếu pattern_terms cho “${item.pattern}”.`);
  if (SHORT_GRAMMAR_ROLE.test(item.pattern || '')) throw new Error(`${source}: viết đầy đủ vai trò ngữ pháp, không dùng S/V/O/N/Adj.`);
  for (const [index, term] of (item.pattern_terms || []).entries()) {
    if (!term.zh || !HAN.test(term.zh) || !term.pinyin || HAN.test(term.pinyin) || !term.vi) {
      throw new Error(`${source}, pattern_terms ${index + 1}: cần chữ Hán, pinyin và nghĩa tiếng Việt hợp lệ.`);
    }
    if (!item.pattern.includes(term.zh)) throw new Error(`${source}, pattern_terms ${index + 1}: “${term.zh}” không có trong công thức.`);
  }
  if (HAN.test(item.title_pinyin || '')) throw new Error(`${source}: title_pinyin không được chứa chữ Hán.`);
  return pick(item, GRAMMAR_KEYS);
}

const lessonFiles = fs.readdirSync(path.join(SRC, 'lessons'))
  .filter(file => /^lesson-\d+\.md$/.test(file))
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
if (!lessonFiles.length) throw new Error('Chưa có bài học trong content/hsk1/lessons/.');

const lessons = lessonFiles.map((file, index) => {
  const n = index + 1;
  const expected = `lesson-${String(n).padStart(2, '0')}.md`;
  if (file !== expected) throw new Error(`Thiếu ${expected} trước ${file}.`);
  const d = read(`lessons/${file}`);
  if (d.lesson !== n) throw new Error(`${file}: trường lesson phải là ${n}.`);
  if (!d.title_zh || !d.title_vi || !d.texts?.length) throw new Error(`${file}: cần tiêu đề Trung, Việt và ít nhất một bài khoá.`);
  return {
    lesson: n,
    title_zh: d.title_zh, title_pinyin: d.title_pinyin || '', title_vi: d.title_vi,
    book_pages: d.book_pages || '',
    objectives: d.objectives_vi || [],
    warmup: d.warmup || null,
    texts: d.texts.map(t => ({
      ...pick(t, TEXT_KEYS),
      ...(t.vocab ? { vocab: t.vocab.map(withReadings) } : {}),
      ...(t.proper_nouns ? { proper_nouns: t.proper_nouns.map(withReadings) } : {}),
    })),
    grammar: (d.grammar || []).map((g, i) => grammarForWeb(g, `${file}, Ngữ pháp ${i + 1}`)),
    reviewPatterns: (d.review_patterns || []).map((g, i) => grammarForWeb(g, `${file}, Mẫu câu giao tiếp ${i + 1}`)),
    pronunciation: d.pronunciation || [],
    culture: d.culture || [],
    exercises: d.exercises || [],
  };
});

function requireLesson(n, source) {
  if (!Number.isInteger(n) || !lessons[n - 1]) throw new Error(`${source}: Bài ${n} không tồn tại.`);
}

const scheduled = new Set();
for (const week of roadmap.weeks) {
  for (const n of week.lessons) {
    requireLesson(n, `roadmap.md, Tuần ${week.week}`);
    if (scheduled.has(n)) throw new Error(`roadmap.md: Bài ${n} xuất hiện nhiều lần trong lộ trình.`);
    scheduled.add(n);
  }
}
for (const { lesson } of lessons) {
  if (!scheduled.has(lesson)) throw new Error(`roadmap.md: chưa xếp Bài ${lesson} vào tuần học.`);
}
for (const entry of [...appendix.words, ...appendix.proper_nouns]) {
  for (const n of entry.lessons) requireLesson(n, `appendix.md, ${entry.hanzi}`);
}
const tips = read('tips.md').entries;
for (const entry of tips) requireLesson(entry.lesson, 'tips.md');

// Sổ từ vựng: bảng từ cuối sách chỉ in từ · phiên âm · số bài → từ loại và nghĩa lấy từ trang từ mới của bài.
const byHanzi = {};
const nounVi = {};
for (const l of lessons) for (const t of l.texts) {
  for (const v of t.vocab || []) byHanzi[v.hanzi] ??= v;
  for (const p of t.proper_nouns || []) nounVi[p.hanzi] ??= p.vi;
}
// 14 số đếm có trong bảng từ nhưng sách dạy ở phần ngữ pháp Bài 4 (không nằm trong danh sách từ mới).
const NUMERALS = { 零: '0', 一: '1', 二: '2', 两: '2 (dùng trước lượng từ)', 三: '3', 四: '4', 五: '5', 六: '6', 七: '7', 八: '8', 九: '9', 十: '10', 百: '100', 千: '1000' };
const words = appendix.words.map(w => {
  const v = byHanzi[w.hanzi];
  return withReadings({
    hanzi: w.hanzi, pinyin: w.pinyin, lessons: w.lessons, beyond: !!w.beyond_syllabus,
    pos: v ? v.pos : (NUMERALS[w.hanzi] ? 'số.' : ''),
    vi: v ? v.vi : (NUMERALS[w.hanzi] || ''),
  });
});
const properNouns = appendix.proper_nouns.map(p => withReadings({ hanzi: p.hanzi, pinyin: p.pinyin, lessons: p.lessons, vi: nounVi[p.hanzi] || '' }));

const data = {
  ...roadmap,
  lessons,
  words,
  properNouns,
  posTable: appendix.pos_table.map(p => ({ zh: p.zh, vi: p.vi, abbr: p.vi_abbr })),
  tips,
  knowledge: read('knowledge.md').entries,
};

const out = path.join(ROOT, 'web/data/hsk1.js');
const bundle = '/* SINH TỰ ĐỘNG bởi scripts/build-data.mjs từ content/hsk1/ — không sửa tay. */\n' +
  'window.HSK1 = ' + JSON.stringify(data) + ';\n';
if (process.argv.includes('--check')) {
  if (!fs.existsSync(out) || fs.readFileSync(out, 'utf8') !== bundle) {
    throw new Error('web/data/hsk1.js chưa khớp nguồn Markdown. Chạy node scripts/build-data.mjs để cập nhật.');
  }
} else {
  fs.writeFileSync(out, bundle);
}
const missing = words.filter(w => !w.vi).map(w => w.hanzi);
console.log(`lessons ${lessons.length} · words ${words.length} · proper nouns ${properNouns.length} · ${(Buffer.byteLength(bundle) / 1024).toFixed(0)} KB`);
if (missing.length) console.warn('Thiếu nghĩa:', missing.join(' '));
