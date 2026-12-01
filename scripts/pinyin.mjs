// Chính tả Hanyu Pinyin: https://www.open.edu/openlearn/mod/oucontent/view.php?id=108700&section=1.3
// Mỗi dòng liệt kê vận mẫu theo cách viết sau thanh mẫu tương ứng.
const syllablesByInitial = {
  '': 'a ai an ang ao e ei en eng er o ou',
  b: 'a ai an ang ao ei en eng i ian iao ie in ing o u',
  p: 'a ai an ang ao ei en eng i ian iao ie in ing o ou u',
  m: 'a ai an ang ao e ei en eng i ian iao ie in ing iu o ou u',
  f: 'a an ang ei en eng o ou u',
  d: 'a ai an ang ao e ei en eng i ia ian iao ie ing iu ong ou u uan ui un uo',
  t: 'a ai an ang ao e eng i ian iao ie ing ong ou u uan ui un uo',
  n: 'a ai an ang ao e ei en eng i ian iang iao ie in ing iu ong ou u uan un uo ü üe',
  l: 'a ai an ang ao e ei eng i ia ian iang iao ie in ing iu o ong ou u uan un uo ü üe',
  g: 'a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo',
  k: 'a ai an ang ao e en eng ong ou u ua uai uan uang ui un uo',
  h: 'a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo',
  j: 'i ia ian iang iao ie in ing iong iu u uan ue un',
  q: 'i ia ian iang iao ie in ing iong iu u uan ue un',
  x: 'i ia ian iang iao ie in ing iong iu u uan ue un',
  zh: 'a ai an ang ao e ei en eng i ong ou u ua uai uan uang ui un uo',
  ch: 'a ai an ang ao e en eng i ong ou u ua uai uan uang ui un uo',
  sh: 'a ai an ang ao e ei en eng i ou u ua uai uan uang ui un uo',
  r: 'an ang ao e en eng i ong ou u ua uan ui un uo',
  z: 'a ai an ang ao e ei en eng i ong ou u uan ui un uo',
  c: 'a ai an ang ao e en eng i ong ou u uan ui un uo',
  s: 'a ai an ang ao e en eng i ong ou u uan ui un uo',
  y: 'a an ang ao e i in ing o ong ou u uan ue un',
  w: 'a ai an ang ei en eng o u',
};
const marks = /[\u0304\u0301\u030c\u0300]/g;
const tones = ['\u0304', '\u0301', '\u030c', '\u0300'];
const bare = text => text.toLowerCase().normalize('NFD').replace(marks, '').normalize('NFC');
const spellings = new Map(Object.entries(syllablesByInitial).flatMap(([initial, finals]) =>
  finals.split(' ').map(final => [initial + final, { initial, final }])));
const yFinals = { a: 'ia', an: 'ian', ang: 'iang', ao: 'iao', e: 'ie', o: 'io', ong: 'iong', ou: 'iou', u: 'ü', uan: 'üan', ue: 'üe', un: 'ün' };
const wFinals = { a: 'ua', ai: 'uai', an: 'uan', ang: 'uang', ei: 'uei', en: 'uen', eng: 'ueng', o: 'uo' };
const contracted = { iu: 'iou', ui: 'uei', un: 'uen' };

function readSyllable(text) {
  const spelling = bare(text);
  const normal = text.normalize('NFD');
  const accents = normal.match(marks) || [];
  const rhotic = spelling.endsWith('r') && spelling !== 'er';
  const base = rhotic ? spelling.slice(0, -1) : spelling;
  const rule = spellings.get(base);
  if (!rule || accents.length > 1) return null;
  if (accents.length) {
    const marked = bare(normal.slice(0, normal.indexOf(accents[0]))).length - 1;
    const expected = base.includes('a') ? base.indexOf('a') : base.includes('e') ? base.indexOf('e') : base.includes('ou')
      ? base.indexOf('ou') : Math.max(...[...base].map((letter, i) => 'aeiouü'.includes(letter) ? i : -1));
    if (marked !== expected) return null;
  }
  const { initial, final } = rule;
  let rime = contracted[final] || final;
  if (initial === 'y') rime = yFinals[final] || final;
  else if (initial === 'w') rime = wFinals[final] || final;
  else if (['j', 'q', 'x'].includes(initial) && final.startsWith('u')) rime = 'ü' + final.slice(1);
  const glide = initial === 'y' || initial === 'w';
  return { text, initial: glide ? '' : initial, final: rime, writtenFinal: glide ? base : final, tone: accents.length ? tones.indexOf(accents[0]) + 1 : 0, rhotic, glide };
}

export function pronunciation(hanzi, pinyin) {
  const chars = Array.from(hanzi).filter(char => /\p{Script=Han}/u.test(char));
  return pinyin.split('/').map(variant => {
    const chunks = variant.trim().normalize('NFC').split(/[\s'’·-]+/);
    const segments = [];
    function split(chunk, offset, index) {
      if (chunk === chunks.length) return index === chars.length;
      if (offset === chunks[chunk].length) return split(chunk + 1, 0, index);
      if (index >= chars.length) return false;
      for (let end = Math.min(offset + 7, chunks[chunk].length); end > offset; end--) {
        const syllable = readSyllable(chunks[chunk].slice(offset, end));
        if (!syllable || (syllable.rhotic && chars[index + 1] !== '儿')) continue;
        const next = index + (syllable.rhotic ? 2 : 1);
        segments.push({ ...syllable, hanzi: chars.slice(index, next).join('') });
        if (split(chunk, end, next)) return true;
        segments.pop();
      }
      return false;
    }
    if (!split(0, 0, 0)) throw new Error(`Không tách được âm tiết: ${hanzi} · ${pinyin}`);
    return segments;
  });
}
