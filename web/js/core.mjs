/* Lõi dùng chung: dữ liệu, trạng thái, tiện ích hiển thị và icon. */
export const D = window.HSK1;

export const PASS = D.pass;
export const QUIZ_SIZE = D.quizSize;
export const TABS = [
  ['tu-moi', 'Từ mới', 'cards'],
  ['ngu-phap', 'Ngữ pháp', 'grammar'],
  ['bai-khoa', 'Bài khoá', 'book'],
  ['luyen-tap', 'Luyện tập', 'check'],
  ['lo-trinh', 'Kế hoạch', 'map'],
  ['meo', 'Mẹo học', 'bulb']
];

const STATUS_LABEL = {
  pending: 'Chưa học',
  inprogress: 'Đang học',
  success: 'Hoàn thành'
};

export function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function zh(value, className) {
  return '<span lang="zh-Hans"' + (className ? ' class="' + className + '"' : '') + '>' + esc(value) + '</span>';
}

export function vocabOf(lesson) {
  const words = [];
  lesson.texts.forEach(function (text) {
    (text.vocab || []).forEach(function (word) { words.push(word); });
  });
  return words;
}

/* Sách in tiếng Trung rồi tiếng Việt trong cùng đoạn; tách để hiển thị hai dòng. */
export function splitZhVi(value) {
  const match = String(value || '').match(/^([\s\S]*?[。！？）])\s*([A-Za-zÀ-ỹĐđ"“(][\s\S]*)$/);
  return match && /[一-鿿]/.test(match[1])
    ? { zh: match[1].trim(), vi: match[2].trim() }
    : { zh: '', vi: String(value || '') };
}

export function shuffle(items) {
  for (let index = items.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const current = items[index];
    items[index] = items[randomIndex];
    items[randomIndex] = current;
  }
  return items;
}

/* Bỏ dấu thanh / dấu tiếng Việt để "ni hao", "cam on" vẫn tìm được. */
export function fold(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase();
}

export function store(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') || fallback;
  } catch (error) {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* Không lưu được thì ứng dụng vẫn hoạt động trong phiên hiện tại. */
  }
}

function outline(paths) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
}

export const ICON = {
  cards: outline('<rect x="3" y="5" width="15" height="12" rx="2"/><path d="M7 20h12a2 2 0 0 0 2-2V9M7 9h7m-7 4h4"/>'),
  grammar: outline('<path d="M4 6h16M4 12h12M4 18h8"/><path d="m17 17 2 2 3-4"/>'),
  bulb: outline('<path d="M9 18h6m-5 4h4m-6-8a6 6 0 1 1 8 0l-1 2H9z"/>'),
  search: outline('<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>'),
  say: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14"/><path d="M15 6v14"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4"/><path d="M8 6v12"/><path d="M12 3v18"/><path d="M16 7v10"/><path d="M20 10v4"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 0 2 2h13"/><path d="M9 8h6"/></svg>'
};

export const STORE_KEY = 'hsk1-progress-v1';
export const P = store(STORE_KEY, {});
P.lessons = P.lessons || {};

export const PREFS = store('hsk1-prefs', { py: true, vi: true });

export function currentLesson() {
  return D.lessons[P.lastLesson - 1] ||
    D.lessons.find(function (lesson) { return lessonStatus(lesson.lesson) !== 'success'; }) ||
    D.lessons[0];
}

export function lessonURL(number, tab) {
  return '#/bai/' + number + '/' + (tab || 'tu-moi');
}

export function lp(number) {
  return (P.lessons[number] = P.lessons[number] || { tasks: {}, best: null });
}

export function lessonStatus(number) {
  const progress = P.lessons[number];
  if (!progress) return 'pending';
  if (D.tasks.every(function (task) { return progress.tasks && progress.tasks[task.id]; })) return 'success';
  const hasProgress = Object.keys(progress.tasks || {}).some(function (key) { return progress.tasks[key]; }) || progress.best != null;
  return hasProgress ? 'inprogress' : 'pending';
}

export function weekStatus(week) {
  if (!week.lessons.length) {
    return D.lessons.every(function (lesson) { return lessonStatus(lesson.lesson) === 'success'; })
      ? 'inprogress'
      : 'pending';
  }
  const statuses = week.lessons.map(lessonStatus);
  if (statuses.every(function (status) { return status === 'success'; })) return 'success';
  return statuses.some(function (status) { return status !== 'pending'; }) ? 'inprogress' : 'pending';
}

export function badge(status) {
  return '<span class="badge ' + status + '">' + STATUS_LABEL[status] + '</span>';
}
