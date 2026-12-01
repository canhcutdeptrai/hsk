// Gộp content/hsk1/*.json thành web/data/hsk1.js (một file, nạp bằng <script>, chạy được cả offline).
// Chạy:  node scripts/build-data.mjs      — sau mỗi lần sửa nội dung trong content/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'content/hsk1');
const read = f => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));

const roadmap = read('roadmap.json');
const appendix = read('appendix.json');

// Trường của bài khoá / ngữ pháp đưa lên web. Ghi chú của người chép (notes, image_files, audio) chỉ nằm ở content/.
const TEXT_KEYS = ['id', 'scene_zh', 'scene_vi', 'dialogue', 'vocab', 'proper_nouns', 'tips', 'activities', 'listening'];
const GRAMMAR_KEYS = ['title_zh', 'title_vi', 'explanation_zh', 'explanation_vi', 'pattern', 'examples', 'reference_tables', 'table_note', 'practice'];
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] != null).map(k => [k, o[k]]));

const lessons = [];
for (let n = 1; n <= 15; n++) {
  const d = read(`lessons/lesson-${String(n).padStart(2, '0')}.json`);
  lessons.push({
    lesson: n,
    title_zh: d.title_zh, title_pinyin: d.title_pinyin || '', title_vi: d.title_vi,
    book_pages: d.book_pages || '',
    objectives: d.objectives_vi || [],
    warmup: d.warmup || null,
    texts: d.texts.map(t => pick(t, TEXT_KEYS)),
    grammar: (d.grammar || []).map(g => pick(g, GRAMMAR_KEYS)),
    pronunciation: d.pronunciation || [],
    culture: d.culture || [],
    exercises: d.exercises || [],
  });
}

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
  return {
    hanzi: w.hanzi, pinyin: w.pinyin, lessons: w.lessons, beyond: !!w.beyond_syllabus,
    pos: v ? v.pos : (NUMERALS[w.hanzi] ? 'số.' : ''),
    vi: v ? v.vi : (NUMERALS[w.hanzi] || ''),
  };
});
const properNouns = appendix.proper_nouns.map(p => ({ hanzi: p.hanzi, pinyin: p.pinyin, lessons: p.lessons, vi: nounVi[p.hanzi] || '' }));

const data = {
  ...roadmap,
  lessons,
  words,
  properNouns,
  posTable: appendix.pos_table.map(p => ({ zh: p.zh, vi: p.vi, abbr: p.vi_abbr })),
  tips: read('tips.json'),
  knowledge: read('knowledge.json'),
};

const out = path.join(ROOT, 'web/data/hsk1.js');
fs.writeFileSync(out,
  '/* SINH TỰ ĐỘNG bởi scripts/build-data.mjs từ content/hsk1/ — không sửa tay. */\n' +
  'window.HSK1 = ' + JSON.stringify(data) + ';\n');
const missing = words.filter(w => !w.vi).map(w => w.hanzi);
console.log(`lessons ${lessons.length} · words ${words.length} · proper nouns ${properNouns.length} · ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
if (missing.length) console.warn('Thiếu nghĩa:', missing.join(' '));
