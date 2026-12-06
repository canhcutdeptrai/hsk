import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readMarkdown } from '../../../../scripts/markdown-content.mjs';
import { pronunciation } from '../../../../scripts/pinyin.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const lessonDir = path.join(root, 'content/hsk1/lessons');
const files = fs.readdirSync(lessonDir)
  .filter(file => /^lesson-\d+\.md$/.test(file))
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const issues = [];
const spoken = new Set();
let words = 0;
let lines = 0;
let grammarTerms = 0;

function requireReading(item, source) {
  if (!item?.hanzi || !/[一-鿿]/.test(item.hanzi)) issues.push(`${source}: thiếu chữ Hán.`);
  if (!item?.pinyin || /[一-鿿]/.test(item.pinyin)) issues.push(`${source}: pinyin trống hoặc chứa chữ Hán.`);
  if (item?.hanzi) spoken.add(item.hanzi);
}

for (const file of files) {
  const lesson = readMarkdown(path.join(lessonDir, file));
  if (lesson.title_zh) spoken.add(lesson.title_zh);
  for (const text of lesson.texts || []) {
    for (const line of text.dialogue || []) {
      lines++;
      requireReading({ hanzi: line.zh, pinyin: line.pinyin }, `${file}, hội thoại ${text.id}`);
    }
    for (const word of [...(text.vocab || []), ...(text.proper_nouns || [])]) {
      words++;
      requireReading(word, `${file}, ${word.hanzi || 'từ không tên'}`);
      try { pronunciation(word.hanzi, word.pinyin); } catch (error) {
        issues.push(`${file}, ${word.hanzi}: ${error.message}`);
      }
    }
  }
  for (const point of [...(lesson.grammar || []), ...(lesson.review_patterns || [])]) {
    for (const term of point.pattern_terms || []) {
      grammarTerms++;
      requireReading({ hanzi: term.zh, pinyin: term.pinyin }, `${file}, từ trong cấu trúc ${term.zh || 'không tên'}`);
      try { pronunciation(term.zh, term.pinyin); } catch (error) {
        issues.push(`${file}, từ trong cấu trúc ${term.zh}: ${error.message}`);
      }
    }
    for (const example of [point.review_example, ...(point.examples || [])]) {
      if (example?.zh) spoken.add(example.zh);
    }
  }
}

if (issues.length) {
  console.error(issues.map(issue => `- ${issue}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Phát âm HSK: ${files.length} bài · ${words} mục từ · ${grammarTerms} từ trong cấu trúc · ${lines} câu hội thoại · ${spoken.size} nội dung có thể đọc`);
}
