/* Kiểm tra nhanh đồ thị ES module và lần render đầu mà không cần trình duyệt. */
globalThis.window = globalThis;
window.addEventListener = function () {};
window.scrollTo = function () {};

globalThis.location = { hash: '#/bai/3/ngu-phap', protocol: 'http:' };
globalThis.history = { replaceState: function () {} };
globalThis.localStorage = {
  getItem: function () { return null; },
  setItem: function () {},
  removeItem: function () {}
};
Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true });

class FakeElement {
  constructor(id) {
    this.id = id;
    this.innerHTML = '';
    this.scrollTop = 0;
    this.clientHeight = 600;
    this.offsetHeight = 44;
    this.classList = {
      add: function () {},
      remove: function () {},
      toggle: function () {}
    };
  }

  addEventListener() {}
  focus() {}
  querySelectorAll() { return []; }
  getBoundingClientRect() { return { top: 0 }; }

  querySelector(selector) {
    if (this.id === 'lesson-index' && selector === '.lesson-index-scroll') return lessonScroll;
    return null;
  }
}

const lessonScroll = new FakeElement('lesson-scroll');
const elements = new Map(
  ['app', 'nav', 'lesson-index', 'side-progress', 'toolbar'].map(function (id) {
    return [id, new FakeElement(id)];
  })
);
const skipLink = new FakeElement('skip-link');

globalThis.document = {
  title: '',
  hidden: false,
  addEventListener: function () {},
  getElementById: function (id) { return elements.get(id) || null; },
  querySelector: function (selector) { return selector === '.skip-link' ? skipLink : null; },
  querySelectorAll: function () { return []; }
};

await import('../web/data/hsk1.js');
await import('../web/js/app.mjs');

const app = elements.get('app');
const nav = elements.get('nav');
if (!app.innerHTML.includes('grammar-title-reading') || !app.innerHTML.includes('pattern-line') || !app.innerHTML.includes('pattern-target') ||
    !app.innerHTML.includes('Khẳng định') || !app.innerHTML.includes('Phủ định') ||
    !app.innerHTML.includes('Từ cần học') || !app.innerHTML.includes('(bú shì / không phải)') ||
    !app.innerHTML.includes('(shì / là)') || !app.innerHTML.includes('inline-pinyin') ||
    app.innerHTML.includes('grammar-title-zh') || app.innerHTML.includes('grammar-title-pinyin') || !nav.innerHTML.includes('Sổ từ')) {
  throw new Error('Ứng dụng không render được cấu trúc và từ cần học của mẫu ngữ pháp');
}

console.log('web smoke · ' + document.title);
