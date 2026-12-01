/* Học HSK 1 — app một trang, không cần build.
   Đường dẫn (hash):  #/  ·  #/bai/<n>/<tab>  ·  #/kien-thuc[/<chủ đề>]  ·  #/tu-vung
   Dữ liệu: window.HSK1 (data/hsk1.js, sinh từ content/ bởi scripts/build-data.mjs).
   Tiến độ: localStorage 'hsk1-progress-v1' — chỉ nằm trên máy người học. */
(function () {
  'use strict';

  var D = window.HSK1;
  var app = document.getElementById('app');
  var nav = document.getElementById('nav');
  if (!D || !app) return;

  var PASS = D.pass, QUIZ_SIZE = D.quizSize;
  var TABS = [
    ['lo-trinh', 'Lộ trình'], ['bai-khoa', 'Bài khoá'], ['tu-moi', 'Từ mới'],
    ['ngu-phap', 'Ngữ pháp'], ['luyen-tap', 'Luyện tập'], ['meo', 'Mẹo & mở rộng']
  ];
  var STATUS_LABEL = { pending: 'Chưa học', inprogress: 'Đang học', success: 'Hoàn thành' };

  /* ── Tiện ích ── */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function zh(s, cls) { return '<span lang="zh-Hans"' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(s) + '</span>'; }
  function vocabOf(l) {
    var out = [];
    l.texts.forEach(function (t) { (t.vocab || []).forEach(function (v) { out.push(v); }); });
    return out;
  }
  /* Sách in câu tiếng Trung rồi câu tiếng Việt trong cùng một đoạn ("…。Có thể…") — tách để hiển thị hai dòng. */
  function splitZhVi(s) {
    var m = String(s || '').match(/^([\s\S]*?[。！？）])\s*([A-Za-zÀ-ỹĐđ"“(][\s\S]*)$/);
    return m && /[一-鿿]/.test(m[1]) ? { zh: m[1].trim(), vi: m[2].trim() } : { zh: '', vi: String(s || '') };
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* Bỏ dấu thanh / dấu tiếng Việt để gõ "ni hao", "cam on" vẫn tìm ra */
  function fold(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  function store(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || 'null') || fallback; } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* không lưu được thì chỉ mất tiến độ */ }
  }

  var ICON = {
    say: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14"/><path d="M15 6v14"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4"/><path d="M8 6v12"/><path d="M12 3v18"/><path d="M16 7v10"/><path d="M20 10v4"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 0 2 2h13"/><path d="M9 8h6"/></svg>'
  };

  /* ── Tiến độ ── */
  var STORE_KEY = 'hsk1-progress-v1';
  var P = store(STORE_KEY, {});
  P.lessons = P.lessons || {};
  function lp(n) { return (P.lessons[n] = P.lessons[n] || { tasks: {}, best: null }); }
  function lessonStatus(n) {
    var s = P.lessons[n];
    if (!s) return 'pending';
    if (D.tasks.every(function (t) { return s.tasks && s.tasks[t.id]; })) return 'success';
    var any = Object.keys(s.tasks || {}).some(function (k) { return s.tasks[k]; }) || s.best != null;
    return any ? 'inprogress' : 'pending';
  }
  function weekStatus(w) {
    if (!w.lessons.length) {
      return D.lessons.every(function (l) { return lessonStatus(l.lesson) === 'success'; }) ? 'inprogress' : 'pending';
    }
    var st = w.lessons.map(lessonStatus);
    if (st.every(function (s) { return s === 'success'; })) return 'success';
    return st.some(function (s) { return s !== 'pending'; }) ? 'inprogress' : 'pending';
  }
  function badge(status) { return '<span class="badge ' + status + '">' + STATUS_LABEL[status] + '</span>'; }

  var PREFS = store('hsk1-prefs', { py: true, vi: true });

  /* ── Phát âm (Web Speech API, giọng zh-CN) ── */
  var hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var zhVoice = null, voicesLoaded = false;
  function pickVoice() {
    if (!hasTTS) return;
    var vs = window.speechSynthesis.getVoices() || [];
    voicesLoaded = vs.length > 0;
    zhVoice = vs.filter(function (v) { return /^zh[-_](CN|Hans)/i.test(v.lang); })[0] ||
              vs.filter(function (v) { return /^zh/i.test(v.lang); })[0] || null;
    var show = ttsMissing();
    document.querySelectorAll('[data-tts-warning]').forEach(function (el) { el.hidden = !show; });
  }
  function ttsMissing() { return !hasTTS || (voicesLoaded && !zhVoice); }
  if (hasTTS) {
    pickVoice();
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }
  function say(text, rate) {
    if (!hasTTS || !text) return;
    window.speechSynthesis.cancel();
    var u = new window.SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    if (zhVoice) u.voice = zhVoice;
    u.rate = rate || 0.8;
    window.speechSynthesis.speak(u);
  }
  function sayBtn(text, label) {
    label = label || 'Nghe phát âm';
    return '<button type="button" class="say" title="' + esc(label) + '" aria-label="' + esc(label) + '" data-say="' + esc(text) + '">' + ICON.say + '</button>';
  }
  function ttsWarning() {
    return '<div class="notice warning" data-tts-warning' + (ttsMissing() ? '' : ' hidden') + '><strong>Máy chưa có giọng đọc tiếng Trung</strong>' +
      (hasTTS
        ? 'Nút loa dùng giọng đọc của trình duyệt. Cài giọng Trung (Quan thoại) trong cài đặt ngôn ngữ / trợ năng của máy rồi tải lại trang.'
        : 'Trình duyệt này không hỗ trợ đọc văn bản — mở trang bằng Chrome, Edge hoặc Safari để nghe phát âm.') + '</div>';
  }

  /* ── Khối dùng chung ── */
  function example(x, lesson) {
    return '<div class="example"><div class="t">' + zh(x.zh, 'zh-lg') +
      (x.pinyin ? '<div class="py">' + esc(x.pinyin) + '</div>' : '') +
      (x.vi || lesson ? '<div class="vi">' + esc(x.vi) + (lesson ? (x.vi ? ' · ' : '') + '<a href="#/bai/' + lesson + '">Bài ' + lesson + '</a>' : '') + '</div>' : '') +
      '</div>' + sayBtn(x.zh) + '</div>';
  }
  function note(n) { return '<div class="note"><b>' + esc(n.title) + '</b><p>' + esc(n.body) + '</p></div>'; }
  function lessonRow(n, current) {
    var l = D.lessons[n - 1], st = lessonStatus(n);
    return '<li><a class="lesson-link" href="#/bai/' + n + '">' +
      '<span class="lesson-no ' + st + (current ? ' current' : '') + '">' + (st === 'success' ? ICON.check : n) + '</span>' +
      '<span class="row-main"><span class="zh-md" lang="zh-Hans">' + esc(l.title_zh) + '</span>' +
      '<span class="small muted" style="display:block">Bài ' + n + ' · ' + esc(l.title_vi) + (current ? ' · đang xem' : '') + '</span></span>' +
      ICON.chev + '</a></li>';
  }
  function weekSessions(w) {
    var items = D.weekSessions.map(function (s, i) {
      var txt = i < 3 && w.lessons[i]
        ? 'Bài ' + w.lessons[i] + ' · ' + D.lessons[w.lessons[i] - 1].title_zh
        : s.replace(/^Buổi \d+ — /, '');
      return '<li><span>' + esc(txt) + '</span></li>';
    }).join('');
    return '<details class="fold"><summary>Lịch 6 buổi của tuần (mỗi buổi khoảng ' + D.minutesPerSession + ' phút)</summary>' +
      '<ol class="numbered">' + items + '</ol><p class="small muted" style="margin:10px 0 4px">' + esc(w.review) + '</p></details>';
  }

  /* ═════════ TRANG CHỦ — LỘ TRÌNH 6 TUẦN ═════════ */
  function viewHome() {
    var done = D.lessons.filter(function (l) { return lessonStatus(l.lesson) === 'success'; }).length;
    var next = D.lessons.filter(function (l) { return lessonStatus(l.lesson) !== 'success'; })[0];
    var started = D.lessons.some(function (l) { return lessonStatus(l.lesson) !== 'pending'; });
    var weeks = D.weeks.map(function (w) {
      var body = w.lessons.length
        ? '<ul class="rows">' + w.lessons.map(function (n) { return lessonRow(n); }).join('') + '</ul><div class="divider"></div>' + weekSessions(w)
        : '<p class="small muted" style="margin-bottom:12px">' + esc(w.review) + ' · Cả 15 bài</p>' +
          '<div class="stack"><a class="btn light block" href="#/bai/1/luyen-tap">Làm lại Luyện tập từ Bài 1</a>' +
          '<a class="btn light block" href="#/tu-vung">Ôn sổ từ vựng ' + D.words.length + ' từ</a></div>';
      return '<section class="card"><div class="card-head"><div><div class="eyebrow">Tuần ' + w.week + '/6</div>' +
        '<h2 class="section-title">' + esc(w.theme) + '</h2><p class="card-sub">' + esc(w.goal) + '</p></div>' + badge(weekStatus(w)) + '</div>' +
        body + '</section>';
    }).join('');

    return '<div class="stack-lg">' +
      '<div><h1 class="page-title">Lộ trình 6 tuần</h1>' +
      '<p class="page-sub">5 tuần học mới (3 bài / tuần) + 1 tuần tổng ôn, theo giáo trình New HSK 1 (新HSK教程 1).</p></div>' +
      '<section class="card stack"><div class="card-head" style="margin:0"><div><h2 class="section-title">' + done + '/15 bài hoàn thành</h2>' +
        '<p class="card-sub">Tiến độ lưu trên trình duyệt này</p></div></div>' +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="15" aria-valuenow="' + done + '"><i style="width:' + (done / 15 * 100) + '%"></i></div>' +
        (next
          ? '<a class="btn block" href="#/bai/' + next.lesson + '">' + (started ? 'Học tiếp' : 'Bắt đầu') + ' Bài ' + next.lesson + ' · ' + zh(next.title_zh) + ICON.next + '</a>'
          : '<a class="btn block" href="#/bai/1/luyen-tap">Tổng ôn tuần 6' + ICON.next + '</a>') +
      '</section>' + weeks +
      '<p class="small muted">' + esc(D.source) + '. Phần mẹo và kiến thức phiên âm do AI biên soạn, không phải nội dung sách.</p>' +
      '</div>';
  }

  /* ═════════ BÀI HỌC ═════════ */
  function viewLesson(N, tab) {
    var L = D.lessons[N - 1];
    var W = D.weeks.filter(function (w) { return w.lessons.indexOf(N) >= 0; })[0];
    var ti = Math.max(0, TABS.map(function (t) { return t[0]; }).indexOf(tab));
    var panel = [tabRoadmap, tabTexts, tabVocab, tabGrammar, tabPractice, tabTips][ti](L, W);
    var nextTab = TABS[ti + 1];
    var nextLesson = N < 15
      ? '<a class="btn light" href="#/bai/' + (N + 1) + '">Bài tiếp theo' + ICON.next + '</a>'
      : '<a class="btn light" href="#/bai/1/luyen-tap">Tổng ôn tuần 6' + ICON.next + '</a>';

    return '<a class="back" href="#/">' + ICON.back + 'Lộ trình · Tuần ' + W.week + '</a>' +
      '<div class="lesson-head"><div class="meta"><span class="eyebrow">Bài ' + N + '</span><span id="lesson-badge">' + badge(lessonStatus(N)) + '</span></div>' +
        '<h1 class="page-title zh-xl" lang="zh-Hans">' + esc(L.title_zh) + '</h1>' +
        '<p class="page-sub">' + (L.title_pinyin ? '<span class="py">' + esc(L.title_pinyin) + '</span> · ' : '') + esc(L.title_vi) + '</p></div>' +
      '<div class="tabs" role="tablist">' + TABS.map(function (t, i) {
        return '<a role="tab" data-tab aria-selected="' + (i === ti) + '" href="#/bai/' + N + '/' + t[0] + '">' + t[1] + '</a>';
      }).join('') + '</div>' +
      '<div class="stack-lg" id="panel" data-lesson="' + N + '">' + panel + '</div>' +
      '<div class="next-bar">' +
        (nextTab ? '<a class="btn" data-tab href="#/bai/' + N + '/' + nextTab[0] + '">' + nextTab[1] + ICON.next + '</a>' : '<span></span>') +
        nextLesson + '</div>';
  }

  /* 0. Lộ trình */
  function tabRoadmap(L, W) {
    var N = L.lesson, vocab = vocabOf(L);
    var gramLabel = L.grammar.length
      ? L.grammar.map(function (g) { return g.title_vi; }).join('; ')
      : 'bài này không có điểm ngữ pháp, ôn phần Ngữ âm';
    var tasks = D.tasks.map(function (t) {
      var label = t.label.replace('{v}', vocab.length).replace('{g}', gramLabel).replace('{pass}', PASS).replace('{size}', QUIZ_SIZE);
      return '<label class="check"><input type="checkbox" data-task="' + t.id + '"' + (lp(N).tasks[t.id] ? ' checked' : '') + '>' +
        '<span>' + esc(label) + ' <small>(' + t.min + ' phút)</small></span></label>';
    }).join('');
    var objectives = (L.objectives || []).map(function (o) {
      var p = splitZhVi(o);
      return '<div class="note"><p style="color:inherit;margin:0">' + esc(p.vi) + '</p>' + (p.zh ? '<p class="small" lang="zh-Hans">' + esc(p.zh) + '</p>' : '') + '</div>';
    }).join('');
    var wu = L.warmup, warmup = '';
    if (wu) {
      var w = splitZhVi(wu.instruction);
      warmup = '<section class="card"><h2>Khởi động trong sách</h2><p class="card-sub">' + esc(w.vi) + (w.zh ? ' ' + zh(w.zh) : '') + '</p>' +
        '<div class="ref-grid">' + (wu.items || wu.words || []).map(function (it) {
          var h = it.zh || it.hanzi || '';
          return '<div class="ref"><div><b lang="zh-Hans">' + esc(it.label ? it.label + ' · ' : '') + esc(h) + '</b><span>' + esc(it.pinyin || '') + '</span></div>' + (h ? sayBtn(h) : '') + '</div>';
        }).join('') + '</div></section>';
    }

    return '<section class="card"><div class="card-head"><div><div class="eyebrow">Tuần ' + W.week + '/6</div><h2 class="section-title">' + esc(W.theme) + '</h2>' +
        '<p class="card-sub">' + esc(W.goal) + '</p></div></div>' +
        '<ul class="rows">' + W.lessons.map(function (n) { return lessonRow(n, n === N); }).join('') + '</ul>' +
        '<div class="divider"></div>' + weekSessions(W) + '</section>' +
      '<div class="kpis">' +
        '<div class="kpi"><b>' + vocab.length + '</b><span>Từ mới</span></div>' +
        '<div class="kpi"><b>' + L.grammar.length + '</b><span>Điểm ngữ pháp</span></div>' +
        '<div class="kpi"><b>' + L.texts.length + '</b><span>Bài khoá</span></div>' +
        '<div class="kpi"><b>' + D.minutesPerSession + '</b><span>Phút / buổi</span></div>' +
      '</div>' +
      '<section class="card"><h2>Kế hoạch buổi học</h2><p class="card-sub">Đánh dấu từng bước khi xong — tiến độ lưu trên trình duyệt này · Giáo trình tr. ' + esc(L.book_pages) + '</p>' +
        (objectives ? '<div class="label">Mục tiêu của bài</div>' + objectives + '<div class="divider"></div>' : '<div class="divider"></div>') +
        '<div id="tasks">' + tasks + '</div></section>' +
      warmup;
  }

  /* 1. Bài khoá */
  function prefSwitches() {
    return '<div class="switches">' +
      '<label class="switch"><input type="checkbox" data-pref="py"' + (PREFS.py ? ' checked' : '') + '>Hiện phiên âm</label>' +
      '<label class="switch"><input type="checkbox" data-pref="vi"' + (PREFS.vi ? ' checked' : '') + '>Hiện nghĩa tiếng Việt</label></div>';
  }
  function tabTexts(L) {
    var sections = L.texts.map(function (t) {
      var speakers = [];
      var lines = (t.dialogue || []).map(function (d) {
        var si = speakers.indexOf(d.speaker_zh);
        if (si < 0) si = speakers.push(d.speaker_zh) - 1;
        var initial = (d.speaker_pinyin || d.speaker_zh || '?').trim().charAt(0).toUpperCase();
        return '<div class="line"><span class="avatar' + ['', ' alt', ' alt2'][si % 3] + '" aria-hidden="true">' + esc(initial) + '</span>' +
          '<div class="row-main"><div class="speaker">' + zh(d.speaker_zh) + (d.speaker_pinyin ? ' · ' + esc(d.speaker_pinyin) : '') + '</div>' +
          '<div class="py" data-py>' + esc(d.pinyin) + '</div>' + zh(d.zh, 'zh-xl') +
          '<div class="vi" data-vi>' + esc(d.vi) + '</div></div>' + sayBtn(d.zh, 'Nghe câu này') + '</div>';
      }).join('');
      var nouns = (t.proper_nouns || []).length
        ? '<p class="small muted" style="margin-top:12px">Danh từ riêng: ' + t.proper_nouns.map(function (p) {
            return zh(p.hanzi) + ' (' + esc(p.pinyin) + ') — ' + esc(p.vi);
          }).join(' · ') + '</p>' : '';
      var tips = (t.tips || []).map(function (tip) {
        return '<div class="notice" style="margin-top:12px"><strong>Tiểu Ngữ giúp sức</strong>' +
          esc(String(tip).replace(/^小语助力\s*\(Tiểu Ngữ giúp sức\)\s*[—:-]\s*/, '')) + '</div>';
      }).join('');
      var extras = '';
      if ((t.activities || []).length || (t.listening || []).length) {
        extras = '<details class="fold" style="margin-top:8px"><summary>Hoạt động trong sách</summary><div class="stack" style="padding-bottom:8px">' +
          (t.activities || []).map(function (a) {
            var p = splitZhVi(a);
            return '<div class="small">' + esc(p.vi) + (p.zh ? '<div class="muted" lang="zh-Hans">' + esc(p.zh) + '</div>' : '') + '</div>';
          }).join('') +
          (t.listening || []).map(function (q, i) {
            return '<div><div class="label" style="margin-top:4px">Nghe hiểu ' + (i + 1) + '</div><div class="example"><div class="t">' + zh(q.q_zh, 'zh-md') +
              '<div class="py" data-py>' + esc(q.q_pinyin) + '</div></div>' + sayBtn(q.q_zh) + '</div>' +
              '<ul class="small">' + (q.options || []).map(function (o) { return '<li lang="zh-Hans">' + esc(o) + '</li>'; }).join('') + '</ul></div>';
          }).join('') + '</div></details>';
      }
      var all = (t.dialogue || []).map(function (d) { return d.zh; }).join(' ');
      return '<section class="card"><div class="card-head"><div><h2 class="section-title">Bài khoá ' + t.id + '</h2>' +
        '<p class="card-sub">' + esc(t.scene_vi) + '</p>' + (t.scene_zh ? '<p class="card-sub" lang="zh-Hans">' + esc(t.scene_zh) + '</p>' : '') + '</div>' +
        '<button type="button" class="btn light sm" data-say="' + esc(all) + '">' + ICON.say + 'Cả bài</button></div>' +
        '<div class="rows">' + lines + '</div>' + nouns + tips + extras + '</section>';
    }).join('');
    var culture = (L.culture || []).length
      ? '<section class="card"><h2>Văn hoá &amp; góc mở rộng</h2>' + L.culture.map(function (c) {
          return note({ title: c.title, body: c.summary_vi });
        }).join('') + '</section>' : '';
    return ttsWarning() + prefSwitches() + sections + culture;
  }

  /* 2. Từ mới */
  function wordRow(r) {
    return '<li class="word" data-search="' + esc(fold(r.hanzi + ' ' + r.pinyin + ' ' + r.vi)) + '">' +
      '<span class="hz" lang="zh-Hans">' + esc(r.hanzi) + '</span>' +
      '<div class="row-main"><div class="py" data-py>' + esc(r.pinyin) + '</div><div data-vi>' + esc(r.vi) + '</div>' +
      '<div class="meta">' + (r.pos ? '<span class="tag">' + esc(r.pos) + '</span>' : '') + (r.where || '') +
        (r.beyond ? '<span class="star">★ Ngoài đề cương HSK 1</span>' : '') + '</div></div>' +
      sayBtn(r.hanzi) + '</li>';
  }
  var BEYOND = {};
  D.words.forEach(function (w) { if (w.beyond) BEYOND[w.hanzi] = true; });
  function tabVocab(L) {
    var rows = [];
    L.texts.forEach(function (t) {
      (t.vocab || []).forEach(function (v) {
        rows.push({ hanzi: v.hanzi, pinyin: v.pinyin, pos: v.pos, vi: v.vi, where: '<span>Bài khoá ' + t.id + '</span>', beyond: BEYOND[v.hanzi] });
      });
      (t.proper_nouns || []).forEach(function (p) {
        rows.push({ hanzi: p.hanzi, pinyin: p.pinyin, pos: 'Danh từ riêng', vi: p.vi, where: '<span>Bài khoá ' + t.id + '</span>' });
      });
    });
    return '<div class="stack"><input class="search" type="search" data-filter="#lesson-words" placeholder="Tìm trong ' + rows.length + ' từ của bài" aria-label="Tìm từ">' +
      prefSwitches() + '</div>' +
      '<section class="card"><ul class="rows" id="lesson-words">' + rows.map(wordRow).join('') + '</ul>' +
      '<p class="empty" hidden>Không có từ nào khớp.</p></section>' + posLegend();
  }
  function posLegend() {
    return '<details class="fold card"><summary>Bảng viết tắt từ loại</summary><div class="pos-grid">' + D.posTable.map(function (p) {
      return '<div><span class="tag">' + esc(p.abbr) + '</span> ' + esc(p.vi) + ' ' + zh(p.zh, 'muted') + '</div>';
    }).join('') + '</div></details>';
  }

  /* 3. Ngữ pháp */
  function tabGrammar(L) {
    var html = '';
    if (!L.grammar.length) {
      html += '<div class="notice"><strong>Bài ' + L.lesson + ' không có điểm ngữ pháp</strong>Bài này tập trung vào chào hỏi và phiên âm — luyện phần Ngữ âm bên dưới.</div>';
    }
    L.grammar.forEach(function (g, i) {
      var expl = g.explanation_zh ? { zh: g.explanation_zh, vi: g.explanation_vi } : splitZhVi(g.explanation_vi);
      var tables = '';
      Object.keys(g.reference_tables || {}).forEach(function (k) {
        var items = g.reference_tables[k];
        if (!Array.isArray(items)) return;
        tables += '<div class="ref-grid">' + items.map(function (it) {
          return '<div class="ref"><div><b lang="zh-Hans">' + esc(it.zh) + '</b><span>' + esc(it.pinyin) + (it.vi ? ' · ' + esc(it.vi) : '') + '</span></div>' +
            (it.zh ? sayBtn(it.zh) : '') + '</div>';
        }).join('') + '</div>';
      });
      var practice = [].concat(g.practice || []).map(function (p) {
        return '<div class="quick">Luyện nhanh: ' + esc(p) + '</div>';
      }).join('');
      html += '<section class="card"><h2>' + (i + 1) + '. ' + esc(g.title_vi) + '</h2><p class="card-sub" lang="zh-Hans">' + esc(g.title_zh) + '</p>' +
        (g.pattern ? '<div class="label">Công thức (tóm tắt)</div><div class="pattern" lang="zh-Hans">' + esc(g.pattern) + '</div>' : '') +
        (expl.vi ? '<p style="margin-top:12px">' + esc(expl.vi) + '</p>' : '') +
        (expl.zh ? '<p class="small muted" lang="zh-Hans" style="margin-top:4px">' + esc(expl.zh) + '</p>' : '') +
        tables +
        ((g.examples || []).length ? '<div class="label">Ví dụ</div>' + g.examples.map(function (x) { return example(x); }).join('') : '') +
        (g.table_note ? '<p class="small muted" style="margin-top:8px">' + esc(g.table_note) + '</p>' : '') +
        practice + '</section>';
    });
    if ((L.pronunciation || []).length) {
      html += '<section class="card"><h2>Ngữ âm</h2>' + L.pronunciation.map(function (p) {
        var hz = (String(p).match(/[一-鿿][一-鿿，。！？、]*/g) || []).join('');
        return '<div class="example"><div class="t">' + esc(p) + '</div>' + (hz ? sayBtn(hz) : '') + '</div>';
      }).join('') + '<p class="small" style="margin-top:8px"><a href="#/kien-thuc">Xem Kiến thức phiên âm: thanh mẫu, vận mẫu, thanh điệu</a></p></section>';
    }
    return html;
  }

  /* 4. Luyện tập */
  var quiz = null;
  function buildQuiz(L) {
    var N = L.lesson, seen = {}, pool = [];
    vocabOf(L).forEach(function (v) { if (!seen[v.hanzi]) { seen[v.hanzi] = true; pool.push(v); } });
    /* Thiếu phương án nhiễu thì mượn từ bài liền trước */
    var extra = N > 1 ? vocabOf(D.lessons[N - 2]).filter(function (v) { return !seen[v.hanzi]; }) : [];
    var picks = shuffle(pool.slice()).slice(0, Math.min(QUIZ_SIZE, pool.length));
    return picks.map(function (w, i) {
      var kind = ['meaning', 'hanzi', 'listen'][i % 3];
      var others = shuffle(pool.concat(extra).filter(function (v) { return v.hanzi !== w.hanzi && v.vi !== w.vi; })).slice(0, 3);
      return {
        word: w, kind: kind, options: shuffle([w].concat(others)),
        answer: w.hanzi, answerLabel: kind === 'meaning' ? w.vi : w.hanzi + ' (' + w.pinyin + ')', chosen: null
      };
    });
  }
  function bestBadge(N) {
    var best = lp(N).best;
    return '<span class="badge plain ' + (best != null && best >= PASS ? 'success' : '') + '">' +
      (best == null ? 'Chưa làm' : 'Điểm cao nhất: ' + best + '/' + QUIZ_SIZE) + '</span>';
  }
  function tabPractice(L) {
    var N = L.lesson;
    quiz = buildQuiz(L);
    var qs = quiz.map(function (q, i) {
      var prompt =
        q.kind === 'meaning' ? '<span>Nghĩa của từ</span>' + zh(q.word.hanzi, 'zh-xl') + '<span>là gì?</span>' :
        q.kind === 'hanzi'   ? '<span>Từ nào có nghĩa “' + esc(q.word.vi) + '”?</span>' :
                               '<span>Nghe và chọn từ đúng</span>' + sayBtn(q.word.hanzi, 'Nghe câu hỏi');
      return '<div class="q" data-q="' + i + '"><div class="q-prompt"><b>Câu ' + (i + 1) + '.</b>' + prompt + '</div>' +
        '<div class="opts" role="radiogroup" aria-label="Câu ' + (i + 1) + '">' + q.options.map(function (v) {
          return '<button type="button" class="opt" role="radio" aria-checked="false" data-opt="' + esc(v.hanzi) + '">' +
            (q.kind === 'meaning' ? esc(v.vi) : zh(v.hanzi, 'zh-lg')) + '</button>';
        }).join('') + '</div><div class="q-fb" hidden></div></div>';
    }).join('');
    var book = (L.exercises || []).length
      ? '<details class="fold card"><summary>Bài tập trong sách (' + L.exercises.length + ')</summary><div class="rows">' + L.exercises.map(function (e) {
          return '<div class="note"><b>' + esc(e.type_vi) + '</b><p lang="zh-Hans">' + esc(e.sample) + '</p></div>';
        }).join('') + '</div></details>' : '';
    return ttsWarning() +
      '<section class="card" id="quiz"><div class="card-head"><div><h2 class="section-title">Luyện tập từ vựng — Bài ' + N + '</h2>' +
        '<p class="card-sub">' + quiz.length + ' câu ngẫu nhiên từ từ mới của bài · đạt từ ' + PASS + '/' + QUIZ_SIZE + ' để hoàn thành bài</p></div>' +
        '<span id="quiz-best">' + bestBadge(N) + '</span></div>' +
        '<div id="quiz-result" hidden></div><div class="rows">' + qs + '</div>' +
        '<div class="actions"><button type="button" class="btn ghost" id="quiz-retry">Làm đề khác</button>' +
        '<button type="button" class="btn" id="quiz-submit">Nộp bài</button></div></section>' + book;
  }
  function grade(N) {
    var box = document.getElementById('quiz'), score = 0;
    quiz.forEach(function (q, i) {
      var el = box.querySelector('[data-q="' + i + '"]'), ok = q.chosen === q.answer;
      if (ok) score++;
      el.querySelectorAll('.opt').forEach(function (o) {
        var id = o.getAttribute('data-opt');
        if (id === q.answer) o.classList.add('right');
        else if (id === q.chosen) o.classList.add('wrong');
      });
      var fb = el.querySelector('.q-fb');
      fb.hidden = ok;
      fb.textContent = (q.chosen == null ? 'Chưa chọn — ' : 'Chưa đúng — ') + 'đáp án: ' + q.answerLabel;
    });
    box.classList.add('graded');
    var s = lp(N);
    s.best = Math.max(s.best == null ? 0 : s.best, score);
    var passed = score >= PASS;
    if (passed) s.tasks.practice = true;
    save(STORE_KEY, P);
    refreshBadge(N);
    document.getElementById('quiz-best').innerHTML = bestBadge(N);
    document.getElementById('quiz-submit').hidden = true;
    var res = document.getElementById('quiz-result');
    res.className = 'notice ' + (passed ? 'success' : 'warning');
    res.innerHTML = '<strong>' + (passed ? 'Đạt' : 'Chưa đạt') + ' — ' + score + '/' + quiz.length + ' câu đúng</strong>' + (passed
      ? 'Đã đánh dấu bước Luyện tập của Bài ' + N + '. Chuyển sang bài tiếp theo hoặc làm đề khác để ôn thêm.'
      : 'Cần từ ' + PASS + ' câu đúng. Ôn lại tab Từ mới (bấm loa để nghe) rồi chọn "Làm đề khác".');
    res.hidden = false;
    res.style.marginBottom = '8px';
    res.scrollIntoView({ block: 'center' });
  }
  function refreshBadge(N) {
    var b = document.getElementById('lesson-badge');
    if (b) b.innerHTML = badge(lessonStatus(N));
  }

  /* 5. Mẹo & mở rộng (AI biên soạn, không phải nội dung sách) */
  function tabTips(L) {
    var T = D.tips[L.lesson - 1];
    return '<section class="card"><h2>Mẹo cho Bài ' + L.lesson + '</h2><p class="card-sub">Điểm dễ sai về phát âm, ngữ pháp và cách dùng từ của bài này</p>' +
        '<div style="margin-top:8px">' + T.notes.map(note).join('') + T.examples.map(function (e) { return example(e); }).join('') + '</div></section>' +
      '<section class="card"><h2>Mở rộng — dùng ngay ngoài thực tế</h2>' +
        '<p class="card-sub">Từ và mẫu câu ngoài HSK 1 (khoảng HSK 2–4), cùng chủ đề với bài — không nằm trong đề thi HSK 1</p>' +
        '<div style="margin-top:8px">' + T.extension.map(function (e) { return example(e); }).join('') + '</div></section>' +
      '<div class="notice"><strong>Nền tảng phiên âm</strong>Chưa chắc cách đọc? Xem <a href="#/kien-thuc">Kiến thức cơ bản</a>: Thanh mẫu, Vận mẫu, Thanh điệu và biến điệu.</div>';
  }

  /* ═════════ KIẾN THỨC CƠ BẢN ═════════ */
  var TOPIC_META = {
    'thanh-mau': ['b p', 'Thanh mẫu (phụ âm đầu)', '21 phụ âm đầu, cặp bật hơi / không bật hơi, ba nhóm dễ lẫn'],
    'van-mau': ['a o', 'Vận mẫu (vần)', 'Vần đơn, vần kép, vần mũi; chữ ü; quy tắc viết'],
    'thanh-dieu': ['ā à', 'Thanh điệu & biến điệu', '4 thanh và thanh nhẹ, biến điệu của thanh 3, 不 và 一'],
    'meo-hoc': ['★', 'Mẹo học theo từng bài', 'Mẹo chung cho người Việt và điểm dễ sai của 15 bài']
  };
  function viewKnowledgeIndex() {
    return '<div class="stack-lg"><div><h1 class="page-title">Kiến thức cơ bản</h1>' +
      '<p class="page-sub">Cách đọc phiên âm và mẹo học. Phần này do AI biên soạn — giáo trình không in phần phiên âm; luôn bấm loa nghe lại.</p></div>' +
      '<section class="card"><ul class="rows">' + D.knowledge.map(function (t) {
        var m = TOPIC_META[t.slug];
        return '<li><a class="topic-link" href="#/kien-thuc/' + t.slug + '"><span class="topic-icon" aria-hidden="true">' + m[0] + '</span>' +
          '<span class="row-main"><b style="font-weight:600">' + esc(m[1]) + '</b><span class="small muted" style="display:block">' + esc(m[2]) + '</span></span>' + ICON.chev + '</a></li>';
      }).join('') + '</ul></section></div>';
  }
  function soundTable(t) {
    var html = '', group = null;
    t.rows.forEach(function (r) {
      if (r.nhom && r.nhom !== group) { group = r.nhom; html += '<li class="group-title">' + esc(group) + '</li>'; }
      var tone = r.ten
        ? '<b style="font-weight:600">' + esc(r.ten) + '</b> <span class="small muted">· ký hiệu ' + esc(r.kyhieu) + ' · cao độ ' + esc(r.caodo) + '</span><br>'
        : '';
      html += '<li class="sound"><span class="am">' + esc(r.am || String(r.kyhieu).split(' ')[0]) + '</span>' +
        '<div class="row-main"><div class="how">' + tone + esc(r.cach) + '</div>' +
        (r.hanzi ? '<div class="eg"><b lang="zh-Hans">' + esc(r.hanzi) + '</b> <span class="py">' + esc(r.pinyin) + '</span> · ' + esc(r.vi) +
          (r.bai ? ' · <a href="#/bai/' + r.bai + '">Bài ' + r.bai + '</a>' : '') + '</div>' : '') + '</div>' +
        (r.hanzi ? sayBtn(r.hanzi, 'Nghe ví dụ') : '') + '</li>';
    });
    return '<section class="card"><ul class="rows">' + html + '</ul></section>';
  }
  function sectionItems(items) {
    return items.map(function (it) { return it.type === 'note' ? note(it) : example(it, it.lesson); }).join('');
  }
  function viewKnowledge(slug) {
    var t = D.knowledge.filter(function (k) { return k.slug === slug; })[0];
    if (!t) return viewKnowledgeIndex();
    var body = (t.intro ? '<div class="notice"><strong>' + esc(t.intro.title) + '</strong>' + esc(t.intro.body) + '</div>' : '') +
      (t.table ? soundTable(t.table) : '') +
      t.sections.map(function (s) {
        return '<section class="card"><h2>' + esc(s.title) + '</h2>' + (s.subtitle ? '<p class="card-sub">' + esc(s.subtitle) + '</p>' : '') +
          '<div style="margin-top:8px">' + sectionItems(s.items) + '</div></section>';
      }).join('');
    if (slug === 'meo-hoc') {
      body += D.tips.map(function (T) {
        return '<details class="fold card"><summary><span>Bài ' + T.lesson + ' · ' + zh(T.title) + '</span></summary>' +
          T.notes.map(note).join('') + T.examples.map(function (e) { return example(e); }).join('') +
          (T.extension.length ? '<div class="divider"></div><div class="label">Mở rộng — ngoài HSK 1, cùng chủ đề</div>' +
            T.extension.map(function (e) { return example(e); }).join('') : '') +
          '<a class="btn light sm" style="margin-top:8px" href="#/bai/' + T.lesson + '">Mở Bài ' + T.lesson + '</a></details>';
      }).join('');
    }
    return '<a class="back" href="#/kien-thuc">' + ICON.back + 'Kiến thức cơ bản</a>' +
      '<div class="stack-lg"><h1 class="page-title">' + esc(t.title) + '</h1>' + ttsWarning() + body + '</div>';
  }

  /* ═════════ SỔ TỪ VỰNG ═════════ */
  var vbLesson = 0;
  function viewVocabBook() {
    var chips = '<button type="button" class="chip" data-vb="0" aria-pressed="' + (vbLesson === 0) + '">Tất cả</button>' +
      D.lessons.map(function (l) {
        return '<button type="button" class="chip" data-vb="' + l.lesson + '" aria-pressed="' + (vbLesson === l.lesson) + '">Bài ' + l.lesson + '</button>';
      }).join('');
    var words = D.words.filter(function (w) { return !vbLesson || w.lessons.indexOf(vbLesson) >= 0; });
    var nouns = D.properNouns.filter(function (w) { return !vbLesson || w.lessons.indexOf(vbLesson) >= 0; });
    function where(w) {
      return w.lessons.map(function (n) { return '<a href="#/bai/' + n + '/tu-moi">Bài ' + n + '</a>'; }).join(' ');
    }
    var rows = words.map(function (w) {
      return wordRow({ hanzi: w.hanzi, pinyin: w.pinyin, pos: w.pos, vi: w.vi, where: where(w), beyond: w.beyond });
    }).concat(nouns.map(function (w) {
      return wordRow({ hanzi: w.hanzi, pinyin: w.pinyin, pos: 'Danh từ riêng', vi: w.vi, where: where(w) });
    })).join('');
    return '<div class="stack-lg"><div><h1 class="page-title">Sổ từ vựng</h1>' +
      '<p class="page-sub">' + D.words.length + ' từ và ' + D.properNouns.length + ' danh từ riêng trong bảng từ cuối sách, xếp theo phiên âm. ★ là từ ngoài đề cương HSK 1.</p></div>' +
      '<div class="stack"><input class="search" type="search" data-filter="#book-words" placeholder="Tìm chữ Hán, phiên âm hoặc nghĩa" aria-label="Tìm từ">' +
      '<div class="chips">' + chips + '</div>' + prefSwitches() + '</div>' +
      '<section class="card"><p class="small muted" style="margin-bottom:8px">' + (words.length + nouns.length) + ' mục' + (vbLesson ? ' ở Bài ' + vbLesson : '') + '</p>' +
      '<ul class="rows" id="book-words">' + rows + '</ul><p class="empty" hidden>Không có từ nào khớp.</p></section>' + posLegend() + '</div>';
  }

  /* ═════════ ĐIỀU HƯỚNG ═════════ */
  function route() {
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
    var n = parseInt(parts[1], 10);
    if (parts[0] === 'bai' && n >= 1 && n <= 15) return { name: 'lesson', n: n, tab: parts[2] || TABS[0][0], nav: 'home' };
    if (parts[0] === 'kien-thuc') return { name: 'knowledge', slug: parts[1], nav: 'kien-thuc' };
    if (parts[0] === 'tu-vung') return { name: 'vocab', nav: 'tu-vung' };
    return { name: 'home', nav: 'home' };
  }
  function render(keepScroll) {
    var r = route(), html, title = 'Học HSK 1';
    if (hasTTS) window.speechSynthesis.cancel();
    if (r.name === 'lesson') { html = viewLesson(r.n, r.tab); title = 'Bài ' + r.n + ' · ' + D.lessons[r.n - 1].title_zh + ' — HSK 1'; }
    else if (r.name === 'knowledge') { html = r.slug ? viewKnowledge(r.slug) : viewKnowledgeIndex(); title = 'Kiến thức cơ bản — HSK 1'; }
    else if (r.name === 'vocab') { html = viewVocabBook(); title = 'Sổ từ vựng — HSK 1'; }
    else html = viewHome();
    app.innerHTML = html;
    document.title = title;
    applyPrefs();
    nav.innerHTML = [['home', '#/', 'Lộ trình', ICON.map], ['kien-thuc', '#/kien-thuc', 'Kiến thức', ICON.sound], ['tu-vung', '#/tu-vung', 'Từ vựng', ICON.book]]
      .map(function (i) { return '<a href="' + i[1] + '"' + (i[0] === r.nav ? ' aria-current="page"' : '') + '>' + i[3] + '<span>' + i[2] + '</span></a>'; }).join('');
    if (!keepScroll) window.scrollTo(0, 0);
    var active = app.querySelector('.tabs [aria-selected="true"]');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function applyPrefs() {
    app.classList.toggle('hide-py', !PREFS.py);
    app.classList.toggle('hide-vi', !PREFS.vi);
  }

  /* ═════════ SỰ KIỆN ═════════ */
  app.addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-say]'))) { say(el.getAttribute('data-say'), route().name === 'knowledge' ? 0.75 : 0.8); return; }
    if ((el = t.closest('a[data-tab]'))) {            /* đổi tab không chồng lịch sử trình duyệt */
      e.preventDefault();
      history.replaceState(null, '', el.getAttribute('href'));
      render();
      return;
    }
    if ((el = t.closest('[data-opt]'))) {
      var qEl = el.closest('[data-q]');
      if (!quiz || qEl.closest('.graded')) return;
      quiz[+qEl.getAttribute('data-q')].chosen = el.getAttribute('data-opt');
      qEl.querySelectorAll('.opt').forEach(function (o) { o.setAttribute('aria-checked', String(o === el)); });
      return;
    }
    if (t.closest('#quiz-submit')) { grade(route().n); return; }
    if (t.closest('#quiz-retry')) {
      render(true);
      document.getElementById('quiz').scrollIntoView();
      return;
    }
    if ((el = t.closest('[data-vb]'))) { vbLesson = +el.getAttribute('data-vb'); render(true); }
  });
  app.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-task]')) {
      var n = route().n;
      lp(n).tasks[t.getAttribute('data-task')] = t.checked;
      save(STORE_KEY, P);
      refreshBadge(n);
    } else if (t.matches('[data-pref]')) {
      PREFS[t.getAttribute('data-pref')] = t.checked;
      save('hsk1-prefs', PREFS);
      applyPrefs();
    }
  });
  app.addEventListener('input', function (e) {
    var t = e.target;
    if (!t.matches('[data-filter]')) return;
    var list = app.querySelector(t.getAttribute('data-filter')), q = fold(t.value.trim()), shown = 0;
    list.querySelectorAll('[data-search]').forEach(function (li) {
      var ok = !q || li.getAttribute('data-search').indexOf(q) >= 0;
      li.hidden = !ok;
      if (ok) shown++;
    });
    list.nextElementSibling.hidden = shown > 0;
  });
  window.addEventListener('hashchange', function () { render(); });

  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && location.hostname !== 'localhost') {
    navigator.serviceWorker.register('sw.js').catch(function () { /* không có offline thì vẫn học được khi có mạng */ });
  }
})();
