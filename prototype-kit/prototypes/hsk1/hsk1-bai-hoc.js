/* ============================================================
   HSK 1 — trang Chi tiết bài học (dùng chung cho bai-01 … bai-15.html)

   Dựng 5 tab từ window.HSK1_DATA (hsk1-data.js):
     0 Lộ trình  — vị trí bài trong lộ trình 6 tuần (sd-stepper), số liệu bài, kế hoạch buổi học (sd-checkbox), bảng 6 tuần
     1 Bài khoá  — 3 hội thoại: chữ Hán · phiên âm · nghĩa (bật/tắt bằng sd-switch), nút nghe từng câu / cả bài
     2 Từ mới    — sd-table toàn bộ từ của bài + danh từ riêng, nút nghe trên từng dòng
     3 Ngữ pháp  — mỗi điểm "Lớp học của Tiểu Ngữ" là một sd-section: công thức, giải thích, ví dụ có nút nghe
     4 Luyện tập — 10 câu trắc nghiệm sinh từ từ mới (sd-radio), chấm điểm, đạt từ 8/10 thì hoàn thành bước Luyện tập

   Quy ước kit: chỉ dùng sd-* + lớp tiện ích sd-core (Rule 0 / 1), không CSS riêng, không bám DOM bên trong sd-* (Rule 21) —
   chỉ đọc / ghi thuộc tính và sự kiện công khai (sd-change, sd-tab-change, option của sd-table…).
   Phát âm: Web Speech API của trình duyệt, giọng zh-CN (Builder 2026-11-18: "Đọc bằng giọng máy").
   Tiến độ học: localStorage của trình duyệt (khoá hsk1-progress-v1) — chỉ nằm trên máy người học.

   Chạy TRƯỚC pattern-loader.js: đặt badge trạng thái + tab mở sẵn lên page-header trước khi header được dựng.
   ============================================================ */
(function () {
  'use strict';

  var D = window.HSK1_DATA;
  var root = document.getElementById('hsk1-lesson');
  if (!D || !root) return;

  var N = parseInt(root.getAttribute('data-lesson'), 10);
  var L = D.lessons[N - 1];
  var WEEK = D.weeks.filter(function (w) { return w.lessons.indexOf(N) >= 0; })[0];
  var TAB_SLUGS = ['lo-trinh', 'bai-khoa', 'tu-moi', 'ngu-phap', 'luyen-tap', 'meo'];
  var PASS = 8, QUIZ_SIZE = 10;

  /* ── Tiện ích ─────────────────────────────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function lessonHref(n, tab) { return 'bai-' + pad(n) + '.html' + (tab ? '#' + tab : ''); }
  function vocabOf(lesson) {
    var out = [];
    lesson.texts.forEach(function (t) { (t.vocab || []).forEach(function (v) { out.push(v); }); });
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

  /* ── Tiến độ (localStorage, bọc try/catch — cửa sổ ẩn danh có thể chặn) ── */
  var STORE_KEY = 'hsk1-progress-v1';
  var TASKS = [
    { id: 'warmup',   label: 'Khởi động — đọc mục tiêu và tình huống của 3 bài khoá', min: 5 },
    { id: 'texts',    label: 'Bài khoá — nghe, đọc theo 3 hội thoại; tắt phiên âm để tự kiểm', min: 20 },
    { id: 'vocab',    label: 'Từ mới — học {v} từ, nghe phát âm từng từ', min: 15 },
    { id: 'grammar',  label: 'Ngữ pháp — {g}', min: 10 },
    { id: 'practice', label: 'Luyện tập — làm bài trắc nghiệm, đạt từ ' + PASS + '/' + QUIZ_SIZE + ' (tự đánh dấu khi đạt)', min: 10 }
  ];
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(P)); } catch (e) { /* không lưu được thì chỉ mất tiến độ */ }
  }
  var P = loadProgress();
  P.lessons = P.lessons || {};
  function lp(n) { return (P.lessons[n] = P.lessons[n] || { tasks: {}, best: null }); }
  function lessonStatus(n) {
    var s = P.lessons[n];
    if (!s) return 'pending';
    var done = TASKS.every(function (t) { return s.tasks && s.tasks[t.id]; });
    if (done) return 'success';
    var any = Object.keys(s.tasks || {}).some(function (k) { return s.tasks[k]; }) || s.best != null;
    return any ? 'inprogress' : 'pending';
  }
  function weekStatus(w) {
    if (!w.lessons.length) {
      var all = D.lessons.every(function (l) { return lessonStatus(l.lesson) === 'success'; });
      return all ? 'inprogress' : 'pending';
    }
    var st = w.lessons.map(lessonStatus);
    if (st.every(function (s) { return s === 'success'; })) return 'success';
    return st.some(function (s) { return s !== 'pending'; }) ? 'inprogress' : 'pending';
  }
  var STATUS_LABEL = { pending: 'Chưa học', inprogress: 'Đang học', success: 'Hoàn thành' };

  /* ── Header: badge + tab mở sẵn — đặt TRƯỚC khi pattern-loader dựng ── */
  var header = document.querySelector('[data-pattern="page-header"]');
  var startTab = Math.max(0, TAB_SLUGS.indexOf((location.hash || '').slice(1)));
  if (header) {
    var st0 = lessonStatus(N);
    header.setAttribute('data-badge', STATUS_LABEL[st0]);
    header.setAttribute('data-badge-status', st0);
    var tabs = ['Lộ trình', 'Bài khoá', 'Từ mới', 'Ngữ pháp', 'Luyện tập', 'Mẹo & mở rộng'];
    tabs[startTab] = '*' + tabs[startTab];
    header.setAttribute('data-page-tabs', tabs.join(','));
  }
  function refreshHeaderBadge() {
    var b = document.querySelector('.page-header sd-badge');
    if (!b || !window.sdStatusBadgeAttrs) return;
    var st = lessonStatus(N), a = window.sdStatusBadgeAttrs(st, STATUS_LABEL[st]);
    b.setAttribute('color', a.color);
    b.setAttribute('icon', a.icon);
    if (a.fontSet) b.setAttribute('fontSet', a.fontSet); else b.removeAttribute('fontSet');
    b.setAttribute('title', STATUS_LABEL[st]);
  }
  function setTask(id, on) {
    lp(N).tasks[id] = !!on;
    saveProgress();
    refreshHeaderBadge();
  }

  /* ── Phát âm (Web Speech API, giọng zh-CN) ─────────────────── */
  var hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var zhVoice = null;
  function pickVoice() {
    if (!hasTTS) return;
    var vs = window.speechSynthesis.getVoices() || [];
    zhVoice = vs.filter(function (v) { return /^zh[-_](CN|Hans)/i.test(v.lang); })[0] ||
              vs.filter(function (v) { return /^zh/i.test(v.lang); })[0] || null;
    var warn = document.getElementById('hsk1-tts-warning');
    /* sd-inform: ẩn / hiện bằng el.style.display (generate-components.md mục sd-inform) */
    if (warn && hasTTS) warn.style.display = (zhVoice || !vs.length) ? 'none' : '';
  }
  if (hasTTS) {
    pickVoice();
    window.speechSynthesis.addEventListener && window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }
  function say(text) {
    if (!hasTTS || !text) return;
    window.speechSynthesis.cancel();
    var u = new window.SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    if (zhVoice) u.voice = zhVoice;
    u.rate = 0.8;
    window.speechSynthesis.speak(u);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (b && root.contains(b)) say(b.getAttribute('data-say'));
  });
  function sayBtn(text, label) {
    label = label || 'Nghe phát âm';
    return '<sd-button type="link" color="primary" size="sm" prefixIcon="volume_up" tooltip="' + esc(label) +
      '" aria-label="' + esc(label) + '" data-say="' + esc(text) + '"></sd-button>';
  }

  /* ── Tab: hiện một panel, dựng nội dung lần đầu mở ───────── */
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-hsk1-panel]'));
  var rendered = {};
  var RENDER = [renderRoadmap, renderTexts, renderVocab, renderGrammar, renderPractice, renderTips];
  function show(i) {
    panels.forEach(function (p, k) { p.classList.toggle('d-none', k !== i); });
    if (!rendered[i]) { rendered[i] = true; RENDER[i](panels[i]); }
    if (history.replaceState) history.replaceState(null, '', '#' + TAB_SLUGS[i]);
  }
  document.addEventListener('sd-tab-change', function (e) {
    var zone = e.target && e.target.closest && e.target.closest('.page-tab-zone');
    if (zone && e.detail && typeof e.detail.index === 'number') show(e.detail.index);
  });

  /* ═════════ 0. LỘ TRÌNH ═════════ */
  function renderRoadmap(el) {
    var vocab = vocabOf(L);
    var idx = WEEK.lessons.indexOf(N);
    var steps = WEEK.lessons.map(function (n) {
      var l = D.lessons[n - 1], v = vocabOf(l).length;
      var body =
        '<div class="d-flex align-items-center justify-content-between flex-wrap gap-16">' +
          '<div>' +
            '<div class="T20M">' + esc(l.title_zh) + '</div>' +
            '<div class="T14R text-black400 mt-4">' + esc(l.title_pinyin) + (l.title_pinyin ? ' · ' : '') + esc(l.title_vi) + '</div>' +
            '<div class="T12R text-black400 mt-4">' + v + ' từ mới · ' + l.grammar.length + ' điểm ngữ pháp · ' +
              l.texts.length + ' bài khoá · Giáo trình tr. ' + esc(l.book_pages) + '</div>' +
          '</div>' +
          (n === N
            ? '<sd-badge type="round" color="primary" title="Bạn đang ở bài này"></sd-badge>'
            : '<sd-button type="light" color="primary" size="sm" title="Mở Bài ' + n + '" onclick="location.href=\'' + lessonHref(n) + '\'"></sd-button>') +
        '</div>';
      return '<sd-step label="Bài ' + n + '"' + (lessonStatus(n) === 'success' ? ' completed' : '') + '>' + body + '</sd-step>';
    });
    var sessions = D.weekSessions.map(function (s, i) {
      var txt = i < 3 ? s.replace(/Bài thứ (nhất|hai|ba) của tuần/, 'Bài ' + WEEK.lessons[i] + ' · ' + D.lessons[WEEK.lessons[i] - 1].title_zh) : s;
      return '<div class="d-flex align-items-center gap-8 py-4"><sd-badge type="round" color="secondary" title="' + (i + 1) + '"></sd-badge>' +
        '<span class="T14R">' + esc(txt.replace(/^Buổi \d+ — /, '')) + '</span></div>';
    }).join('');
    steps.push('<sd-step label="Ôn tập tuần ' + WEEK.week + '"><div class="T14M mb-8">Lịch 6 buổi của tuần (mỗi buổi khoảng 60 phút)</div>' +
      sessions + '<div class="T12R text-black400 mt-8">' + esc(WEEK.review) + '</div></sd-step>');

    var kpi =
      '<div class="d-flex flex-wrap gap-16 mb-16">' +
        '<bpm-kpi-card key="hsk1-vocab" icon="translate" label="Từ mới" value="' + vocab.length + '"></bpm-kpi-card>' +
        '<bpm-kpi-card key="hsk1-grammar" icon="school" label="Điểm ngữ pháp" value="' + L.grammar.length + '"></bpm-kpi-card>' +
        '<bpm-kpi-card key="hsk1-texts" icon="forum" label="Bài khoá" value="' + L.texts.length + '"></bpm-kpi-card>' +
        '<bpm-kpi-card key="hsk1-minutes" icon="timer" label="Phút / buổi" value="60"></bpm-kpi-card>' +
      '</div>';

    var gramLabel = L.grammar.length
      ? L.grammar.map(function (g) { return g.title_vi; }).join('; ')
      : 'bài này không có điểm ngữ pháp, ôn phần Ngữ âm';
    var tasks = TASKS.map(function (t) {
      var label = t.label.replace('{v}', vocab.length).replace('{g}', gramLabel) + ' (' + t.min + ' phút)';
      var on = lp(N).tasks[t.id];
      return '<sd-checkbox data-task="' + t.id + '" label="' + esc(label) + '"' + (on ? ' checked' : '') + '></sd-checkbox>';
    }).join('');
    var objectives = (L.objectives || []).map(function (o) {
      var p = splitZhVi(o);
      return '<div class="py-4"><div class="T14R">' + esc(p.vi) + '</div>' + (p.zh ? '<div class="T12R text-black400">' + esc(p.zh) + '</div>' : '') + '</div>';
    }).join('');

    el.innerHTML =
      '<sd-section class="mb-16" title="Tuần ' + WEEK.week + '/6 · ' + esc(WEEK.theme) + '" subTitle="' + esc(WEEK.goal) + '">' +
        '<sd-stepper selectedIndex="' + idx + '" animationDuration="0ms">' + steps.join('') + '</sd-stepper>' +
      '</sd-section>' +
      kpi +
      '<sd-section class="mb-16" title="Kế hoạch buổi học" subTitle="Đánh dấu từng bước khi xong — tiến độ lưu trên trình duyệt này">' +
        (objectives ? '<div class="T14M mb-4">Mục tiêu của bài</div>' + objectives + '<div class="border-bottom my-12"></div>' : '') +
        '<div class="d-flex flex-column gap-8" id="hsk1-tasks">' + tasks + '</div>' +
      '</sd-section>' +
      '<sd-section title="Lộ trình 6 tuần" subTitle="5 tuần học mới (3 bài / tuần) + 1 tuần tổng ôn">' +
        '<sd-table id="hsk1-weeks" hide-inline-filter></sd-table>' +
      '</sd-section>';

    el.addEventListener('sd-change', function (e) {
      var cb = e.target.closest && e.target.closest('sd-checkbox[data-task]');
      if (cb && e.detail) setTask(cb.getAttribute('data-task'), e.detail.checked);
    });

    var tbl = el.querySelector('#hsk1-weeks');
    var cols = [
      { field: 'tuan', title: 'Tuần', type: 'string', width: '90px' },
      { field: 'chuDe', title: 'Chủ đề', type: 'string' },
      { field: 'baiHoc', title: 'Bài học', type: 'string' },
      { field: 'mucTieu', title: 'Mục tiêu', type: 'string' },
      { field: 'trangThai', title: 'Trạng thái', type: 'status', option: { items: [
        { id: 'pending', name: 'Chưa học' }, { id: 'inprogress', name: 'Đang học' }, { id: 'success', name: 'Hoàn thành' }
      ] } }
    ];
    tbl.option = {
      columns: cols,
      items: D.weeks.map(function (w) {
        return {
          id: w.week, tuan: 'Tuần ' + w.week, chuDe: w.theme,
          baiHoc: w.lessons.length ? w.lessons.map(function (n) { return 'Bài ' + n; }).join(', ') : 'Cả 15 bài',
          mucTieu: w.goal, trangThai: weekStatus(w),
          href: w.lessons.length ? lessonHref(w.lessons[0]) : lessonHref(1, 'luyen-tap')
        };
      }),
      commands: [{ key: 'open', type: 'normal', icon: 'arrow_forward', title: 'Mở bài đầu tuần',
        click: function (row) { location.href = row.href; } }],
      paginate: { pageSize: 10 },
      reload: { visible: true }, export: { visible: true }, config: { visible: true }
    };
  }

  /* ═════════ 1. BÀI KHOÁ ═════════ */
  function renderTexts(el) {
    var sections = L.texts.map(function (t) {
      var lines = (t.dialogue || []).map(function (d) {
        return '<div class="d-flex align-items-start gap-12 py-12 border-bottom">' +
          '<sd-avatar src="' + esc(d.speaker_pinyin || d.speaker_zh) + '" size="36"></sd-avatar>' +
          '<div class="flex-1">' +
            '<div class="T12R text-black400">' + esc(d.speaker_zh) + (d.speaker_pinyin ? ' · ' + esc(d.speaker_pinyin) : '') + '</div>' +
            '<div class="T14R text-primary mt-4" data-hsk1-py>' + esc(d.pinyin) + '</div>' +
            '<div class="T24R">' + esc(d.zh) + '</div>' +
            '<div class="T14R text-black400 mt-4" data-hsk1-vi>' + esc(d.vi) + '</div>' +
          '</div>' +
          sayBtn(d.zh, 'Nghe câu này') +
        '</div>';
      }).join('');
      var nouns = (t.proper_nouns || []).length
        ? '<div class="T12R text-black400 mt-12">Danh từ riêng: ' + t.proper_nouns.map(function (p) {
            return esc(p.hanzi) + ' (' + esc(p.pinyin) + ') — ' + esc(p.vi);
          }).join(' · ') + '</div>' : '';
      var tips = (t.tips || []).map(function (tip) {
        return '<sd-inform class="d-block mt-12" color="info" title="Tiểu Ngữ giúp sức" description="' +
          esc(String(tip).replace(/^小语助力\s*\(Tiểu Ngữ giúp sức\)\s*[—-]\s*/, '')) + '"></sd-inform>';
      }).join('');
      var all = (t.dialogue || []).map(function (d) { return d.zh; }).join(' ');
      return '<sd-section class="mb-16" title="Bài khoá ' + t.id + '" subTitle="' + esc(t.scene_vi) + '">' +
          '<div sdHeaderRight><sd-button type="light" color="primary" size="sm" prefixIcon="volume_up" title="Nghe cả bài" data-say="' + esc(all) + '"></sd-button></div>' +
          (t.scene_zh ? '<div class="T14R text-black400">' + esc(t.scene_zh) + '</div>' : '') +
          lines + nouns + tips +
        '</sd-section>';
    }).join('');

    var culture = (L.culture || []).length
      ? '<sd-section title="Văn hoá & góc mở rộng">' + L.culture.map(function (c) {
          return '<div class="py-8"><div class="T14M">' + esc(c.title) + '</div><div class="T14R text-black400 mt-4">' + esc(c.summary_vi) + '</div></div>';
        }).join('') + '</sd-section>' : '';

    el.innerHTML =
      '<sd-inform id="hsk1-tts-warning" class="d-block mb-16" color="warning" ' +
        'title="Máy chưa có giọng đọc tiếng Trung" description="' + esc(hasTTS
          ? 'Nút loa dùng giọng đọc của trình duyệt. Cài giọng Trung (Quan thoại) trong cài đặt ngôn ngữ / trợ năng của máy rồi tải lại trang.'
          : 'Trình duyệt này không hỗ trợ đọc văn bản — mở trang bằng Chrome, Edge hoặc Safari để nghe phát âm.') + '"></sd-inform>' +
      '<div class="d-flex flex-wrap align-items-center gap-24 mb-16">' +
        '<sd-switch label="Hiện phiên âm" checked data-hsk1-toggle="py"></sd-switch>' +
        '<sd-switch label="Hiện nghĩa tiếng Việt" checked data-hsk1-toggle="vi"></sd-switch>' +
      '</div>' + sections + culture;
    if (hasTTS) el.querySelector('#hsk1-tts-warning').style.display = 'none';
    pickVoice();

    el.addEventListener('sd-change', function (e) {
      var sw = e.target.closest && e.target.closest('sd-switch[data-hsk1-toggle]');
      if (!sw || !e.detail) return;
      var attr = 'data-hsk1-' + sw.getAttribute('data-hsk1-toggle');
      el.querySelectorAll('[' + attr + ']').forEach(function (n) { n.classList.toggle('d-none', !e.detail.checked); });
    });
  }

  /* ═════════ 2. TỪ MỚI ═════════ */
  function renderVocab(el) {
    var beyond = {};
    (D.beyondSyllabus || []).forEach(function (h) { beyond[h] = true; });
    var rows = [];
    L.texts.forEach(function (t) {
      (t.vocab || []).forEach(function (v) {
        rows.push({ id: 'v' + t.id + '-' + v.no, no: v.no, hanzi: v.hanzi, pinyin: v.pinyin, pos: v.pos, vi: v.vi,
          text: 'Bài khoá ' + t.id, note: beyond[v.hanzi] ? '★ Ngoài đề cương HSK 1' : '' });
      });
      (t.proper_nouns || []).forEach(function (p, i) {
        rows.push({ id: 'p' + t.id + '-' + i, hanzi: p.hanzi, pinyin: p.pinyin, pos: 'Danh từ riêng', vi: p.vi,
          text: 'Bài khoá ' + t.id, note: '' });
      });
    });
    el.innerHTML = '<sd-table id="hsk1-vocab"></sd-table>';
    var tbl = el.querySelector('#hsk1-vocab');
    var cols = [
      { field: 'hanzi', title: 'Từ', type: 'string', width: '120px' },
      { field: 'pinyin', title: 'Phiên âm', type: 'string', width: '140px' },
      { field: 'pos', title: 'Từ loại', type: 'string', width: '130px' },
      { field: 'vi', title: 'Nghĩa', type: 'string' },
      { field: 'text', title: 'Xuất hiện ở', type: 'string', width: '130px' }
    ];
    if (rows.some(function (r) { return r.note; })) cols.push({ field: 'note', title: 'Ghi chú', type: 'string', width: '190px' });
    tbl.option = {
      columns: cols,
      items: rows,
      commands: [{ key: 'say', type: 'normal', icon: 'volume_up', title: 'Nghe phát âm', click: function (row) { say(row.hanzi); } }],
      paginate: { pageSize: 10 },
      reload: { visible: true }, export: { visible: true }, config: { visible: true }
    };
  }

  /* ═════════ 3. NGỮ PHÁP ═════════ */
  function renderGrammar(el) {
    var html = '';
    if (!L.grammar.length) {
      html += '<sd-data-state class="d-block mb-16" state="empty" compact title="Bài ' + N + ' không có điểm ngữ pháp" ' +
        'message="Bài này tập trung vào chào hỏi và phiên âm — luyện phần Ngữ âm bên dưới."></sd-data-state>';
    }
    L.grammar.forEach(function (g, i) {
      var expl = g.explanation_zh ? { zh: g.explanation_zh, vi: g.explanation_vi } : splitZhVi(g.explanation_vi);
      var tables = '';
      if (g.reference_tables) {
        Object.keys(g.reference_tables).forEach(function (k) {
          var items = g.reference_tables[k];
          if (!Array.isArray(items)) return;
          tables += '<div class="grid-container grid-cols-4 gap-8 mt-12">' + items.map(function (it) {
            return '<div class="border rounded-8 px-12 py-8 d-flex align-items-center justify-content-between gap-8">' +
              '<div><div class="T16M">' + esc(it.zh) + '</div><div class="T12R text-black400">' + esc(it.pinyin) + (it.vi ? ' · ' + esc(it.vi) : '') + '</div></div>' +
              (it.zh ? sayBtn(it.zh) : '') + '</div>';
          }).join('') + '</div>';
        });
      }
      var examples = (g.examples || []).map(function (x) {
        return '<div class="d-flex align-items-center gap-8 py-4">' +
          '<div class="flex-1"><div class="T20R">' + esc(x.zh) + '</div>' +
          (x.pinyin ? '<div class="T12R text-primary">' + esc(x.pinyin) + '</div>' : '') +
          (x.vi ? '<div class="T12R text-black400">' + esc(x.vi) + '</div>' : '') + '</div>' +
          sayBtn(x.zh) + '</div>';
      }).join('');
      html += '<sd-section class="mb-16" title="' + (i + 1) + '. ' + esc(g.title_vi) + '" subTitle="' + esc(g.title_zh) + '">' +
        (g.pattern ? '<div class="T12R text-black400 mb-4">Công thức (tóm tắt)</div>' +
          '<div class="T16M text-primary bg-primary-light rounded-8 px-12 py-8 mb-12">' + esc(g.pattern) + '</div>' : '') +
        (expl.vi ? '<div class="T14R">' + esc(expl.vi) + '</div>' : '') +
        (expl.zh ? '<div class="T12R text-black400 mt-4">' + esc(expl.zh) + '</div>' : '') +
        tables +
        (examples ? '<div class="T12R text-black400 mt-16 mb-4">Ví dụ</div>' + examples : '') +
        (g.practice ? '<div class="T14R bg-black100 rounded-8 p-12 mt-12">Luyện nhanh: ' + esc(g.practice) + '</div>' : '') +
      '</sd-section>';
    });
    if ((L.pronunciation || []).length) {
      html += '<sd-section title="Ngữ âm">' + L.pronunciation.map(function (p) {
        var zh = (String(p).match(/[一-鿿][一-鿿，。！？、]*/g) || []).join('');
        return '<div class="d-flex align-items-start gap-8 py-8"><div class="T14R flex-1">' + esc(p) + '</div>' + (zh ? sayBtn(zh) : '') + '</div>';
      }).join('') + '</sd-section>';
    }
    el.innerHTML = html;
  }

  /* ═════════ 5. MẸO & MỞ RỘNG (hsk1-meo.js — AI biên soạn, không phải nội dung sách) ═════════ */
  function renderTips(el) {
    var T = window.HSK1_TIPS || {}, mine = (T.tips || [])[N - 1], ext = (T.ext || {})[N] || [];
    function line(e) {
      return '<div class="d-flex align-items-center gap-8 py-4"><div class="flex-1"><div class="T20R">' + esc(e[0]) + '</div>' +
        '<div class="T12R text-primary">' + esc(e[1]) + '</div><div class="T12R text-black400">' + esc(e[2]) + '</div></div>' + sayBtn(e[0]) + '</div>';
    }
    el.innerHTML =
      '<sd-section class="mb-16" title="Mẹo cho Bài ' + N + '" subTitle="Điểm dễ sai về phát âm, ngữ pháp và cách dùng từ của bài này">' +
        (mine ? mine[2].map(function (t) {
          return '<div class="py-8"><div class="T14M">' + esc(t[0]) + '</div><div class="T14R text-black400 mt-4">' + esc(t[1]) + '</div></div>';
        }).join('') + mine[3].map(line).join('') : '') +
      '</sd-section>' +
      '<sd-section class="mb-16" title="Mở rộng — dùng ngay ngoài thực tế" subTitle="Từ và mẫu câu ngoài HSK 1 (khoảng HSK 2–4), cùng chủ đề với bài — không nằm trong đề thi HSK 1">' +
        ext.map(line).join('') +
      '</sd-section>' +
      '<sd-inform class="d-block" color="info" title="Nền tảng phiên âm" description="Chưa chắc cách đọc? Xem nhóm Kiến thức cơ bản trong menu: Thanh mẫu, Vận mẫu, Thanh điệu và biến điệu."></sd-inform>';
  }

  /* ═════════ 4. LUYỆN TẬP ═════════ */
  var quiz = null;
  function buildQuiz() {
    var seen = {}, pool = [];
    vocabOf(L).forEach(function (v) { if (!seen[v.hanzi]) { seen[v.hanzi] = true; pool.push(v); } });
    /* Thiếu phương án nhiễu thì mượn từ bài liền trước */
    var extra = N > 1 ? vocabOf(D.lessons[N - 2]).filter(function (v) { return !seen[v.hanzi]; }) : [];
    var picks = shuffle(pool.slice()).slice(0, Math.min(QUIZ_SIZE, pool.length));
    return picks.map(function (w, i) {
      var kind = ['meaning', 'hanzi', 'listen'][i % 3];
      var others = shuffle(pool.concat(extra).filter(function (v) { return v.hanzi !== w.hanzi && v.vi !== w.vi; })).slice(0, 3);
      var opts = shuffle([w].concat(others));
      var label = function (v) { return kind === 'meaning' ? v.vi : v.hanzi; };
      return {
        word: w, kind: kind,
        items: opts.map(function (v) { return { id: v.hanzi, name: label(v) }; }),
        answer: w.hanzi, answerLabel: kind === 'meaning' ? w.vi : w.hanzi + ' (' + w.pinyin + ')', chosen: null
      };
    });
  }
  function renderPractice(el) {
    quiz = buildQuiz();
    var best = lp(N).best;
    var qs = quiz.map(function (q, i) {
      var prompt =
        q.kind === 'meaning' ? '<span class="T14R">Nghĩa của từ</span><span class="T24R">' + esc(q.word.hanzi) + '</span><span class="T14R">là gì?</span>' :
        q.kind === 'hanzi'   ? '<span class="T14R">Từ nào có nghĩa “' + esc(q.word.vi) + '”?</span>' :
                               '<span class="T14R">Nghe và chọn từ đúng</span>' + sayBtn(q.word.hanzi, 'Nghe câu hỏi');
      return '<div class="py-12 border-bottom">' +
        '<div class="d-flex align-items-center flex-wrap gap-8 mb-8"><span class="T14M">Câu ' + (i + 1) + '.</span>' + prompt + '</div>' +
        '<sd-radio display="column" data-q="' + i + '" items="' + esc(JSON.stringify(q.items)) + '"></sd-radio>' +
      '</div>';
    }).join('');
    el.innerHTML =
      '<sd-section title="Luyện tập từ vựng — Bài ' + N + '" subTitle="' + quiz.length + ' câu ngẫu nhiên từ từ mới của bài · đạt từ ' + PASS + '/' + QUIZ_SIZE + ' để hoàn thành bài">' +
        '<div sdHeaderRight><sd-badge type="round" color="' + (best != null && best >= PASS ? 'success' : 'secondary') + '" id="hsk1-best" title="' +
          (best == null ? 'Chưa làm' : 'Điểm cao nhất: ' + best + '/' + QUIZ_SIZE) + '"></sd-badge></div>' +
        '<sd-inform id="hsk1-result" class="d-block mb-8" color="success" title="" description=""></sd-inform>' +
        qs +
        '<div class="d-flex justify-content-end align-items-center gap-8 mt-16">' +
          '<sd-button type="link" color="primary" size="sm" title="Làm đề khác" id="hsk1-retry"></sd-button>' +
          '<sd-button type="fill" color="primary" size="sm" title="Nộp bài" id="hsk1-submit"></sd-button>' +
        '</div>' +
      '</sd-section>';

    el.addEventListener('sd-change', function (e) {
      var r = e.target.closest && e.target.closest('sd-radio[data-q]');
      if (r && e.detail && quiz) quiz[+r.getAttribute('data-q')].chosen = e.detail.value;
    });
    el.querySelector('#hsk1-result').style.display = 'none';
    el.querySelector('#hsk1-submit').addEventListener('click', function () { grade(el); });
    el.querySelector('#hsk1-retry').addEventListener('click', function () { renderPractice(el); el.scrollIntoView && el.scrollIntoView(); });
  }
  function grade(el) {
    var score = 0;
    quiz.forEach(function (q, i) {
      var r = el.querySelector('sd-radio[data-q="' + i + '"]');
      var ok = q.chosen === q.answer;
      if (ok) score++;
      r.setAttribute('color', ok ? 'success' : 'error');
      if (ok) r.removeAttribute('inlineError');
      else r.setAttribute('inlineError', (q.chosen == null ? 'Chưa chọn — ' : 'Chưa đúng — ') + 'đáp án: ' + q.answerLabel);
    });
    var s = lp(N);
    s.best = Math.max(s.best == null ? 0 : s.best, score);
    var passed = score >= PASS;
    if (passed) s.tasks.practice = true;
    saveProgress();
    refreshHeaderBadge();
    var res = el.querySelector('#hsk1-result');
    res.setAttribute('color', passed ? 'success' : 'warning');
    res.setAttribute('title', passed ? 'Đạt — ' + score + '/' + quiz.length + ' câu đúng' : 'Chưa đạt — ' + score + '/' + quiz.length + ' câu đúng');
    res.setAttribute('description', passed
      ? 'Đã đánh dấu bước Luyện tập của Bài ' + N + '. Chuyển sang bài tiếp theo hoặc làm đề khác để ôn thêm.'
      : 'Cần từ ' + PASS + ' câu đúng. Ôn lại tab Từ mới (bấm loa để nghe) rồi chọn "Làm đề khác".');
    res.style.display = '';
    var bestEl = el.querySelector('#hsk1-best');
    bestEl.setAttribute('title', 'Điểm cao nhất: ' + s.best + '/' + QUIZ_SIZE);
    bestEl.setAttribute('color', s.best >= PASS ? 'success' : 'secondary');
    var cb = document.querySelector('sd-checkbox[data-task="practice"]');
    if (cb && passed) cb.setAttribute('checked', '');
    res.scrollIntoView && res.scrollIntoView({ block: 'center' });
  }

  show(startTab);
})();
