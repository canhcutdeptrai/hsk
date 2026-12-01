/* Học HSK 1 — app một trang, không cần build.
   Đường dẫn (hash):  #/  ·  #/lo-trinh  ·  #/bai/<n>/<tab>  ·  #/kien-thuc[/<chủ đề>]  ·  #/tu-vung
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
    ['tu-moi', 'Từ mới', 'cards'], ['ngu-phap', 'Ngữ pháp', 'grammar'], ['bai-khoa', 'Bài khoá', 'book'],
    ['luyen-tap', 'Luyện tập', 'check'], ['lo-trinh', 'Kế hoạch', 'map'], ['meo', 'Mẹo học', 'bulb']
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

  function outline(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var ICON = {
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

  /* ── Tiến độ ── */
  var STORE_KEY = 'hsk1-progress-v1';
  var P = store(STORE_KEY, {});
  P.lessons = P.lessons || {};
  function currentLesson() {
    return D.lessons[P.lastLesson - 1] || D.lessons.find(function (l) { return lessonStatus(l.lesson) !== 'success'; }) || D.lessons[0];
  }
  function lessonURL(n, tab) { return '#/bai/' + n + '/' + (tab || 'tu-moi'); }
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

  /* ── Phát âm (Azure Speech qua CDN, Web Speech API làm dự phòng) ── */
  var TTS_VOICE_KEY = 'hsk1-tts-voice';
  var hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var zhVoice = null, voicesLoaded = false, speechRun = 0, speechButton = null;
  var speechStartTimer = 0, speechFailTimer = 0, speechProblem = '', onlineAudio = null;
  var onlineTTSDisabled = false;

  function chineseVoices() {
    if (!hasTTS) return [];
    return (window.speechSynthesis.getVoices() || []).filter(function (voice) {
      return /^(zh|cmn)(?:[-_]|$)/i.test(voice.lang);
    }).sort(function (a, b) {
      function score(v) {
        return (/^zh[-_](CN|Hans)/i.test(v.lang) ? 100 : 0) + (v.localService ? 10 : 0) + (v.default ? 1 : 0);
      }
      return score(b) - score(a) || a.name.localeCompare(b.name);
    });
  }
  function preferredVoiceURI() { return store(TTS_VOICE_KEY, ''); }
  function voiceOptions() {
    var selected = preferredVoiceURI();
    var options = '<option value=""' + (selected ? '' : ' selected') + '>Tự động · Quan thoại zh-CN</option>';
    chineseVoices().forEach(function (voice) {
      options += '<option value="' + esc(voice.voiceURI) + '"' + (voice.voiceURI === selected ? ' selected' : '') + '>' +
        esc(voice.name + ' · ' + voice.lang + (voice.localService ? ' · trên máy' : '')) + '</option>';
    });
    return options;
  }
  function speechWarningText() {
    if (speechProblem) return speechProblem;
    if (onlineTTSDisabled && !hasTTS) return 'Dịch vụ đọc online chưa khả dụng và trình duyệt này không hỗ trợ giọng đọc dự phòng.';
    if (voicesLoaded && !zhVoice) return 'Chưa tìm thấy giọng tiếng Trung đã cài. Trình duyệt vẫn sẽ thử giọng zh-CN mặc định; nếu chưa nghe được, hãy cài giọng Quan thoại trong cài đặt ngôn ngữ hoặc trợ năng của máy.';
    return '';
  }
  function ttsNeedsHelp() {
    return !!speechProblem || (onlineTTSDisabled && (!hasTTS || (voicesLoaded && !zhVoice)));
  }
  function updateSpeechUI() {
    var help = ttsNeedsHelp();
    document.querySelectorAll('[data-tts-warning]').forEach(function (el) {
      el.hidden = !help;
      var detail = el.querySelector('[data-tts-message]');
      if (detail) detail.textContent = speechWarningText();
    });
    document.querySelectorAll('[data-tts-voice]').forEach(function (select) {
      select.innerHTML = voiceOptions();
    });
  }
  function pickVoice() {
    if (!hasTTS) return;
    var voices = window.speechSynthesis.getVoices() || [];
    voicesLoaded = voices.length > 0;
    var preferred = preferredVoiceURI();
    var candidates = chineseVoices();
    zhVoice = candidates.find(function (voice) { return voice.voiceURI === preferred; }) || candidates[0] || null;
    updateSpeechUI();
  }
  function clearSpeechTimers() {
    window.clearTimeout(speechStartTimer);
    window.clearTimeout(speechFailTimer);
  }
  function finishSpeech(run) {
    if (run !== speechRun) return;
    clearSpeechTimers();
    onlineAudio = null;
    if (speechButton) speechButton.classList.remove('speaking');
    speechButton = null;
  }
  function stopSpeech() {
    speechRun++;
    clearSpeechTimers();
    if (onlineAudio) {
      onlineAudio.pause();
      onlineAudio.removeAttribute('src');
      onlineAudio.load();
      onlineAudio = null;
    }
    if (hasTTS) window.speechSynthesis.cancel();
    document.querySelectorAll('.speaking').forEach(function (el) { el.classList.remove('speaking'); });
    speechButton = null;
  }
  function speechParts(text) {
    var source = String(text || '').replace(/\s+/g, ' ').trim();
    if (!source) return [];
    var sentences = source.match(/[^。！？!?；;]+[。！？!?；;]?/g) || [source];
    var parts = [], current = '';
    sentences.forEach(function (sentence) {
      if (current && current.length + sentence.length > 72) { parts.push(current); current = ''; }
      current += sentence;
    });
    if (current) parts.push(current);
    return parts;
  }
  function speakWithBrowser(parts, rate, run) {
    if (!hasTTS) {
      speechProblem = 'Dịch vụ đọc online chưa khả dụng và trình duyệt này không hỗ trợ giọng đọc dự phòng.';
      finishSpeech(run);
      showSpeechWarning(speechProblem);
      return;
    }
    var index = 0;
    function next() {
      if (run !== speechRun) return;
      if (index >= parts.length) { finishSpeech(run); return; }
      var started = false;
      var utterance = new window.SpeechSynthesisUtterance(parts[index++]);
      utterance.lang = 'zh-CN';
      if (zhVoice) utterance.voice = zhVoice;
      utterance.rate = rate || 0.78;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.onstart = function () {
        if (run !== speechRun) return;
        started = true;
        clearSpeechTimers();
      };
      utterance.onend = function () {
        if (run !== speechRun) return;
        clearSpeechTimers();
        window.setTimeout(next, 45);
      };
      utterance.onerror = function (event) {
        if (run !== speechRun || event.error === 'canceled' || event.error === 'interrupted') return;
        speechProblem = 'Không thể phát giọng Quan thoại (' + (event.error || 'lỗi không xác định') + '). Hãy chọn giọng khác bên dưới hoặc cài thêm giọng tiếng Trung trên thiết bị.';
        finishSpeech(run);
        showSpeechWarning(speechProblem);
      };
      window.speechSynthesis.speak(utterance);
      window.speechSynthesis.resume();
      speechStartTimer = window.setTimeout(function () {
        if (run === speechRun && !started) window.speechSynthesis.resume();
      }, 350);
      speechFailTimer = window.setTimeout(function () {
        if (run !== speechRun || started || !window.speechSynthesis.pending) return;
        speechProblem = 'Trình duyệt chưa khởi động được giọng đọc. Hãy chọn một giọng Quan thoại khác, bấm “Nghe thử”, hoặc tải lại trang.';
        stopSpeech();
        showSpeechWarning(speechProblem);
      }, 4000);
    }

    /* Safari/iOS có thể im lặng nếu speak() chạy cùng nhịp với cancel(). */
    window.setTimeout(next, 80);
  }
  function speakOnline(text, rate, run) {
    var failed = false;
    var src = '/api/tts?text=' + encodeURIComponent(text) + '&rate=' + encodeURIComponent(rate || 0.8);
    onlineAudio = new Audio(src);
    onlineAudio.preload = 'auto';
    onlineAudio.onplaying = function () {
      if (run === speechRun) clearSpeechTimers();
    };
    onlineAudio.onended = function () { finishSpeech(run); };
    function fallback() {
      if (failed || run !== speechRun) return;
      failed = true;
      clearSpeechTimers();
      if (onlineAudio) {
        onlineAudio.pause();
        onlineAudio.removeAttribute('src');
        onlineAudio = null;
      }
      onlineTTSDisabled = true;
      speakWithBrowser(speechParts(text), rate, run);
    }
    onlineAudio.onerror = fallback;
    speechFailTimer = window.setTimeout(fallback, 16000);
    var started = onlineAudio.play();
    if (started && started.catch) started.catch(fallback);
  }
  function say(text, rate, button) {
    if (!text) return;
    var run = ++speechRun;
    clearSpeechTimers();
    if (onlineAudio) {
      onlineAudio.pause();
      onlineAudio = null;
    }
    if (hasTTS) window.speechSynthesis.cancel();
    document.querySelectorAll('.speaking').forEach(function (el) { el.classList.remove('speaking'); });
    speechButton = button || null;
    if (speechButton) speechButton.classList.add('speaking');
    speechProblem = '';
    updateSpeechUI();
    if (!onlineTTSDisabled && location.protocol !== 'file:') speakOnline(text, rate, run);
    else speakWithBrowser(speechParts(text), rate, run);
  }
  function showSpeechWarning(detail) {
    if (detail) speechProblem = detail;
    var area = app.querySelector('#word-dialog[open] #word-dialog-content') || app;
    var message = area.querySelector('[data-tts-warning]');
    if (!message) {
      area.insertAdjacentHTML('afterbegin', ttsWarning());
      message = area.querySelector('[data-tts-warning]');
    }
    updateSpeechUI();
    message.hidden = false;
  }
  function sayBtn(text, label) {
    label = label || 'Nghe phát âm';
    return '<button type="button" class="say" title="' + esc(label) + '" aria-label="' + esc(label) + '" data-say="' + esc(text) + '">' + ICON.say + '</button>';
  }
  function ttsWarning() {
    return '<div class="notice warning" role="status" data-tts-warning' + (ttsNeedsHelp() ? '' : ' hidden') + '><strong>Chưa phát được tiếng Trung</strong>' +
      '<span data-tts-message>' + esc(speechWarningText()) + '</span></div>' +
      (hasTTS ? '<details class="fold voice-settings"><summary>Cài đặt giọng đọc</summary><div class="voice-tools">' +
        '<label>Giọng Quan thoại<select data-tts-voice>' + voiceOptions() + '</select></label>' +
        '<button type="button" class="btn light sm" data-test-voice>' + ICON.say + 'Nghe thử</button></div>' +
        '<p class="small muted">Ứng dụng ưu tiên giọng Quan thoại online có cache. Giọng zh-CN trên thiết bị được dùng khi mất mạng hoặc dịch vụ online chưa được cấu hình.</p></details>' : '');
  }
  if (hasTTS) {
    pickVoice();
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && window.speechSynthesis.paused) window.speechSynthesis.resume();
    });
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
    var sessions = w.lessons.map(function (n) { return 'Bài ' + n + ' · ' + D.lessons[n - 1].title_zh; })
      .concat(D.weekSessions.slice(3).map(function (session) {
        return session.replace(/^Buổi \d+ — /, '');
      }));
    var items = sessions.map(function (text) { return '<li><span>' + esc(text) + '</span></li>'; }).join('');
    return '<details class="fold"><summary>Lịch ' + sessions.length + ' buổi của tuần (mỗi buổi khoảng ' + D.minutesPerSession + ' phút)</summary>' +
      '<ol class="numbered">' + items + '</ol><p class="small muted" style="margin:10px 0 4px">' + esc(w.review) + '</p></details>';
  }

  /* ═════════ LỘ TRÌNH ═════════ */
  function viewHome() {
    var total = D.lessons.length;
    var done = D.lessons.filter(function (l) { return lessonStatus(l.lesson) === 'success'; }).length;
    var next = D.lessons.filter(function (l) { return lessonStatus(l.lesson) !== 'success'; })[0];
    var started = D.lessons.some(function (l) { return lessonStatus(l.lesson) !== 'pending'; });
    var weeks = D.weeks.map(function (w) {
      var body = w.lessons.length
        ? '<ul class="rows">' + w.lessons.map(function (n) { return lessonRow(n); }).join('') + '</ul><div class="divider"></div>' + weekSessions(w)
        : '<p class="small muted" style="margin-bottom:12px">' + esc(w.review) + ' · Cả ' + total + ' bài</p>' +
          '<div class="stack"><a class="btn light block" href="#/bai/1/luyen-tap">Làm lại Luyện tập từ Bài 1</a>' +
          '<a class="btn light block" href="#/tu-vung">Ôn sổ từ vựng ' + D.words.length + ' từ</a></div>';
      return '<section class="card"><div class="card-head"><div><div class="eyebrow">Tuần ' + w.week + '/' + D.weeks.length + '</div>' +
        '<h2 class="section-title">' + esc(w.theme) + '</h2><p class="card-sub">' + esc(w.goal) + '</p></div>' + badge(weekStatus(w)) + '</div>' +
        body + '</section>';
    }).join('');

    return '<div class="stack-lg">' +
      '<div><h1 class="page-title">Lộ trình ' + D.weeks.length + ' tuần</h1>' +
      '<p class="page-sub">' + total + ' bài học theo giáo trình New HSK 1 (新HSK教程 1).</p></div>' +
      '<section class="card stack"><div class="card-head" style="margin:0"><div><h2 class="section-title">' + done + '/' + total + ' bài hoàn thành</h2>' +
        '<p class="card-sub">Tiến độ lưu trên trình duyệt này</p></div></div>' +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '"><i style="width:' + (done / total * 100) + '%"></i></div>' +
        (next
          ? '<a class="btn block" href="#/bai/' + next.lesson + '">' + (started ? 'Học tiếp' : 'Bắt đầu') + ' Bài ' + next.lesson + ' · ' + zh(next.title_zh) + ICON.next + '</a>'
          : '<a class="btn block" href="#/bai/1/luyen-tap">Tổng ôn' + ICON.next + '</a>') +
      '</section>' + weeks +
      '<p class="small muted">' + esc(D.source) + '. Phần mẹo và kiến thức phiên âm do AI biên soạn, không phải nội dung sách.</p>' +
      '</div>';
  }

  /* ═════════ BÀI HỌC ═════════ */
  function viewLesson(N, tab) {
    var L = D.lessons[N - 1];
    var W = D.weeks.find(function (w) { return w.lessons.indexOf(N) >= 0; });
    var ti = Math.max(0, TABS.findIndex(function (t) { return t[0] === tab; }));
    var panel = [tabVocab, tabGrammar, tabTexts, tabPractice, tabRoadmap, tabTips][ti](L, W);
    var nextTab = TABS[ti + 1];
    var nextLesson = N < D.lessons.length
      ? '<a class="btn light" href="' + lessonURL(N + 1, tab) + '">Bài tiếp theo' + ICON.next + '</a>'
      : '<a class="btn light" href="#/lo-trinh">Tổng ôn' + ICON.next + '</a>';
    var heroWord = (L.texts[0].vocab || [])[0];
    var art = heroWord && heroWord.hanzi.length <= 4 ? heroWord.hanzi : L.title_zh.slice(0, 2);

    return '<section class="lesson-hero"><div class="hero-art" aria-hidden="true"><span lang="zh-Hans">' + esc(art) + '</span></div>' +
      '<div class="lesson-head"><div class="hero-meta"><span>Bài ' + String(N).padStart(2, '0') + '</span><span>Tuần ' + W.week + '</span>' +
      '<span id="lesson-badge">' + badge(lessonStatus(N)) + '</span></div>' +
      '<h1 class="hero-title">' + esc(L.title_vi) + '</h1><div class="hero-sub">' +
      zh(L.title_zh) + (L.title_pinyin ? '<span>' + esc(L.title_pinyin) + '</span>' : '') +
      sayBtn(L.title_zh, 'Nghe tên bài') + '</div></div></section>' +
      '<nav class="tabs" aria-label="Nội dung của bài">' + TABS.map(function (t, i) {
        return '<a' + (i === ti ? ' aria-current="page"' : '') + ' href="' + lessonURL(N, t[0]) + '">' + ICON[t[2]] + '<span>' + t[1] + '</span></a>';
      }).join('') + '</nav>' +
      '<div class="stack-lg" id="panel" data-lesson="' + N + '">' + panel + '</div>' +
      '<div class="next-bar">' +
      (nextTab ? '<a class="btn light" href="' + lessonURL(N, nextTab[0]) + '">' + nextTab[1] + ICON.next + '</a>' : '<span></span>') +
      nextLesson + '</div>';
  }

  /* 0. Lộ trình */
  function tabRoadmap(L, W) {
    var N = L.lesson, vocab = vocabOf(L);
    var patterns = L.grammar.concat(L.reviewPatterns);
    var gramLabel = patterns.length
      ? patterns.map(function (g) { return g.title_vi; }).join('; ')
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

    return '<section class="card"><div class="card-head"><div><div class="eyebrow">Tuần ' + W.week + '/' + D.weeks.length + '</div><h2 class="section-title">' + esc(W.theme) + '</h2>' +
        '<p class="card-sub">' + esc(W.goal) + '</p></div></div>' +
        '<ul class="rows">' + W.lessons.map(function (n) { return lessonRow(n, n === N); }).join('') + '</ul>' +
        '<div class="divider"></div>' + weekSessions(W) + '</section>' +
      '<div class="kpis">' +
        '<div class="kpi"><b>' + vocab.length + '</b><span>Từ mới</span></div>' +
        '<div class="kpi"><b>' + patterns.length + '</b><span>Mẫu câu</span></div>' +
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
  var BEYOND = new Set(D.words.filter(function (w) { return w.beyond; }).map(function (w) { return w.hanzi; }));
  var GUIDE = Object.fromEntries(D.knowledge.slice(0, 3).map(function (topic) {
    return [topic.slug, Object.fromEntries(topic.table.rows.map(function (row, i) {
      var key = row.am ? row.am.replace(/^(\w+) \((\w+)\)$/, '$2') : (i + 1) % 5;
      return [key, row.cach];
    }))];
  }));
  var TONE_NAME = ['Thanh nhẹ', 'Thanh 1', 'Thanh 2', 'Thanh 3', 'Thanh 4'];
  var TONE_SHAPE = ['·', '→', '↗', '↘↗', '↘'];
  var wordRows = [], activeWord = -1;

  function wordRow(word, index) {
    var parts = word.readings.map(function (reading) {
      return '<span class="sound-variant">' + reading.map(function (s) {
        return '<span class="sound-part" title="' + esc((s.initial ? 'Thanh mẫu ' + s.initial : 'Âm đầu rỗng') + ', vận mẫu ' + s.final + ', ' + TONE_NAME[s.tone]) + '">' +
          (s.initial ? '<b class="initial">' + esc(s.initial) + '</b><span>+</span>' : '') +
          '<b class="final">' + esc(s.final) + (s.rhotic ? 'r' : '') + '</b><sup>' + (s.tone || '·') + '</sup></span>';
      }).join('') + '</span>';
    }).join('<span class="variant-separator" aria-hidden="true">/</span>');
    return '<li class="word" data-word-row data-search="' + esc(fold([word.hanzi, word.pinyin, word.vi, word.pinyin.replaceAll('/', ' ')].join(' '))) + '">' +
      '<button type="button" class="word-select" data-word="' + index + '" aria-controls="word-guide word-dialog" aria-pressed="' + (index === activeWord) + '">' +
      '<span class="word-head">' + zh(word.hanzi, 'hz') + '<span class="py">' + esc(word.pinyin) + '</span></span>' +
      '<span class="word-meaning">' + esc(word.vi) + (word.pos ? ' <span class="tag">' + esc(word.pos) + '</span>' : '') + '</span>' +
      '<span class="word-parts">' + parts + '</span></button>' +
      '<div class="word-actions">' + sayBtn(word.hanzi, 'Nghe ' + word.hanzi) + '</div>' +
      (word.where || word.beyond ? '<div class="word-location">' + (word.where || '') +
        (word.beyond ? '<span class="star">★ Ngoài đề cương HSK 1</span>' : '') + '</div>' : '') + '</li>';
  }

  function syllableGuide(s) {
    var onset = s.initial ? GUIDE['thanh-mau'][s.initial] : (s.glide
      ? 'Chữ ' + s.writtenFinal[0] + ' thuộc cách viết pinyin của âm tiết này.' : 'Bắt đầu ngay bằng vận mẫu.');
    var howFinal = GUIDE['van-mau'][s.final] || '';
    if (!s.glide && s.writtenFinal !== s.final) howFinal = 'Viết ' + s.writtenFinal + ' trong âm tiết này. ' + howFinal;
    if (s.rhotic) howFinal += ' Cong nhẹ đầu lưỡi ở cuối để đọc âm đuôi -r.';
    return '<section class="syllable"><h4>' + zh(s.hanzi) + '<span class="py">' + esc(s.text) + '</span></h4>' +
      '<dl><div><dt>Thanh mẫu</dt><dd><b class="initial">' + esc(s.initial || 'Âm đầu rỗng') + '</b><span>' + esc(onset) + '</span></dd></div>' +
      '<div><dt>Vận mẫu</dt><dd><b class="final">' + esc(s.final) + (s.rhotic ? ' + r' : '') + '</b><span>' + esc(howFinal) + '</span></dd></div>' +
      '<div><dt>Thanh điệu</dt><dd><b>' + TONE_NAME[s.tone] + ' <span aria-hidden="true">' + TONE_SHAPE[s.tone] + '</span></b><span>' +
      esc(GUIDE['thanh-dieu'][s.tone]) + '</span></dd></div></dl></section>';
  }

  function guideContent(word) {
    if (!word) return '<div class="guide-empty"><h3 tabindex="-1">Cách đọc</h3><p>Chọn một từ trong danh sách để xem hướng dẫn theo âm tiết.</p></div>';
    var readings = word.readings.map(function (reading, i) {
      var toneShift = reading.length === 2 && reading.every(function (s) { return s.tone === 3; })
        ? '<p class="tone-note">Hai thanh 3 liền nhau: khi nói, đọc âm đầu như thanh 2.</p>' : '';
      return (word.readings.length > 1 ? '<p class="reading-label">Cách đọc ' + (i + 1) + '</p>' : '') +
        '<div class="syllables">' + reading.map(syllableGuide).join('') + '</div>' + toneShift;
    }).join('');
    return '<div class="guide-head"><div><p class="guide-label">' + ICON.sound + 'Cách đọc</p>' +
      '<h3 tabindex="-1">' + zh(word.hanzi) + '<span class="py">' + esc(word.pinyin) + '</span></h3></div>' + sayBtn(word.hanzi, 'Nghe ' + word.hanzi) + '</div>' +
      '<div class="guide-body">' + readings + '<a class="guide-link" href="#/kien-thuc">Bảng phiên âm' + ICON.next + '</a></div>';
  }

  function vocabPanel(rows, title, caption, tools) {
    wordRows = rows;
    activeWord = rows.length ? 0 : -1;
    var heading = route().name === 'vocab' ? 'h1' : 'h2';
    return '<section class="study-section"><div class="section-heading vocab-heading"><' + heading + ' class="section-title">' + title + '</' + heading + '>' +
      '<span class="count" id="word-count" role="status">' + rows.length + ' từ</span><p class="card-sub">' + caption + '</p></div>' +
      ttsWarning() + '<div class="study-grid"><div class="word-list card">' +
      '<div class="word-tools"><label class="search-field">' + ICON.search + '<span class="sr-only">Tìm từ</span>' +
      '<input class="search" type="search" data-word-search placeholder="Chữ Hán, pinyin hoặc nghĩa"></label>' + (tools || '') + '</div>' +
      '<div class="word-legend"><span>Cách ghép âm tiết</span><span class="initial">Thanh mẫu</span><span class="final">Vận mẫu</span><span>Số chỉ thanh điệu</span></div>' +
      '<ul class="rows" id="study-words">' + rows.map(wordRow).join('') + '</ul>' +
      '<p class="empty" id="word-empty"' + (rows.length ? ' hidden' : '') + '>Không có từ nào khớp.</p></div>' +
      '<aside class="reading-guide card" id="word-guide" aria-label="Cách đọc từ đã chọn">' + guideContent(rows[activeWord]) + '</aside></div>' +
      posLegend() + '<dialog class="word-dialog" id="word-dialog" aria-label="Hướng dẫn cách đọc"><form method="dialog">' +
      '<button type="submit" class="btn ghost sm" autofocus>Đóng</button></form><div id="word-dialog-content"></div></dialog></section>';
  }

  function selectWord(index, moveFocus) {
    var prev = app.querySelector('[data-word="' + activeWord + '"]');
    if (prev) prev.setAttribute('aria-pressed', 'false');
    activeWord = index;
    var current = app.querySelector('[data-word="' + index + '"]');
    if (current) current.setAttribute('aria-pressed', 'true');
    var guide = document.getElementById('word-guide');
    var content = guideContent(wordRows[index]);
    guide.innerHTML = content;
    guide.scrollTop = 0;
    if (moveFocus && window.matchMedia('(max-width: 899px)').matches) {
      document.getElementById('word-dialog-content').innerHTML = content;
      var dialog = document.getElementById('word-dialog');
      dialog.addEventListener('close', function () { current.focus({ preventScroll: true }); }, { once: true });
      dialog.showModal();
    }
  }

  function filterWords(value) {
    var query = fold(value.trim()).split(/\s+/).filter(Boolean);
    var visible = [];
    app.querySelectorAll('[data-word-row]').forEach(function (row, i) {
      var text = row.getAttribute('data-search');
      var match = query.every(function (token) { return text.includes(token); });
      row.hidden = !match;
      if (match) visible.push(i);
    });
    document.getElementById('word-empty').hidden = visible.length > 0;
    document.getElementById('word-count').textContent = visible.length + ' từ';
    if (!visible.includes(activeWord)) selectWord(visible[0] ?? -1, false);
  }

  function tabVocab(L) {
    var rows = L.texts.flatMap(function (t) {
      var where = '<span>Bài khoá ' + t.id + '</span>';
      return (t.vocab || []).map(function (v) {
        return { ...v, where: where, beyond: BEYOND.has(v.hanzi) };
      }).concat((t.proper_nouns || []).map(function (v) {
        return { ...v, where: where, pos: 'Danh từ riêng' };
      }));
    });
    return vocabPanel(rows, 'Từ mới', 'Chọn từ để xem cách đọc từng âm tiết.');
  }
  function posLegend() {
    return '<details class="fold card"><summary>Bảng viết tắt từ loại</summary><div class="pos-grid">' + D.posTable.map(function (p) {
      return '<div><span class="tag">' + esc(p.abbr) + '</span> ' + esc(p.vi) + ' ' + zh(p.zh, 'muted') + '</div>';
    }).join('') + '</div></details>';
  }

  /* 3. Ngữ pháp */
  var grammarCards = [], grammarIndex = 0, grammarOpen = false;

  function flashcard() {
    var card = grammarCards[grammarIndex];
    return '<div class="card-head"><div><p class="eyebrow">Thẻ ' + (grammarIndex + 1) + ' / ' + grammarCards.length + '</p>' +
      '<h3 tabindex="-1">' + esc(card.title_vi) + '</h3></div></div>' +
      '<div class="recall-prompt"><p>' + (card.prompt ? 'Nói câu này bằng tiếng Trung' : 'Nhớ lại công thức của mẫu câu này') + '</p>' +
      (card.prompt ? '<strong>' + esc(card.prompt.vi) + '</strong>' : '') + '</div>' +
      '<button type="button" class="btn" data-reveal aria-controls="flash-answer" aria-expanded="false">Hiện đáp án</button>' +
      '<div id="flash-answer" class="flash-answer" hidden>' +
      (card.pattern ? '<div class="pattern">' + esc(card.pattern) + '</div>' : '') +
      (card.prompt ? example(card.prompt) : '<p>' + esc(card.explanation_vi) + '</p>') + '</div>' +
      '<div class="flash-actions"><button type="button" class="btn light" data-flip="-1"' + (grammarIndex === 0 ? ' disabled' : '') + '>Thẻ trước</button>' +
      '<button type="button" class="btn light" data-flip="1"' + (grammarIndex === grammarCards.length - 1 ? ' disabled' : '') + '>Thẻ tiếp' + ICON.next + '</button></div>';
  }

  function tabGrammar(L) {
    var patterns = L.grammar.concat(L.reviewPatterns);
    grammarIndex = 0;
    grammarOpen = false;
    grammarCards = patterns.map(function (g) {
      return { ...g, prompt: g.review_example || (g.examples || []).find(function (e) { return e.zh && e.vi; }) };
    }).filter(function (g) { return g.prompt || g.pattern || g.explanation_vi; });
    var cards = patterns.map(function (g, i) {
      var expl = g.explanation_zh ? { zh: g.explanation_zh, vi: g.explanation_vi } : splitZhVi(g.explanation_vi);
      var examples = g.examples || [];
      var leadExample = g.review_example || examples[0];
      var moreExamples = examples.filter(function (item) { return item.zh !== leadExample?.zh; });
      var references = Object.values(g.reference_tables || {}).filter(Array.isArray).map(function (items) {
        return '<div class="ref-grid">' + items.map(function (it) {
          return '<div class="ref"><div><b lang="zh-Hans">' + esc(it.zh) + '</b><span>' + esc(it.pinyin) + (it.vi ? ' · ' + esc(it.vi) : '') + '</span></div>' +
            (it.zh ? sayBtn(it.zh) : '') + '</div>';
        }).join('') + '</div>';
      }).join('');
      var practice = [].concat(g.practice || []).map(function (item) {
        return '<p class="quick">' + esc(item) + '</p>';
      }).join('');
      var details = (g.review_hint && expl.vi ? '<p class="pattern-explanation">' + esc(expl.vi) + '</p>' : '') + (expl.zh ? '<p class="small muted" lang="zh-Hans">' + esc(expl.zh) + '</p>' : '') + references +
        moreExamples.map(function (x) { return example(x); }).join('') +
        (g.table_note ? '<p class="small muted">' + esc(g.table_note) + '</p>' : '') + practice;
      return '<article class="card pattern-card"><div class="pattern-heading"><span class="pattern-number" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div><h3>' + esc(g.title_vi) + '</h3>' + (g.title_zh ? '<p class="card-sub" lang="zh-Hans">' + esc(g.title_zh) + '</p>' : '') + '</div></div>' +
        (g.pattern ? '<div class="pattern">' + esc(g.pattern) + '</div>' : '') +
        (g.review_hint || expl.vi ? '<p class="pattern-explanation">' + esc(g.review_hint || expl.vi) + '</p>' : '') +
        (leadExample ? example(leadExample) : '') +
        (details ? '<details class="fold"><summary>Ví dụ và ghi chú' + (moreExamples.length ? ' (' + moreExamples.length + ' ví dụ)' : '') + '</summary><div class="stack">' + details + '</div></details>' : '') +
        '</article>';
    }).join('');
    var sounds = (L.pronunciation || []).length
      ? '<section class="card"><h3>Luyện phát âm</h3>' + L.pronunciation.map(function (p) {
        var hz = (String(p).match(/[一-鿿][一-鿿，。！？、]*/g) || []).join('');
        return '<div class="example"><div class="t">' + esc(p) + '</div>' + (hz ? sayBtn(hz) : '') + '</div>';
      }).join('') + '<a class="guide-link" href="#/kien-thuc">Bảng phiên âm' + ICON.next + '</a></section>' : '';
    return '<section class="study-section"><div class="section-heading"><div><h2 class="section-title">Ngữ pháp</h2>' +
      '<p class="card-sub">' + patterns.length + ' mẫu câu. Đọc công thức rồi thử nói lại bằng tiếng Trung.</p></div>' +
      (grammarCards.length ? '<button type="button" class="btn" data-grammar aria-pressed="false" aria-controls="grammar-deck">' + ICON.cards + '<span>Ôn bằng thẻ</span></button>' : '') + '</div>' +
      ttsWarning() + '<section class="card flashcard" id="grammar-deck" aria-label="Thẻ ngữ pháp" hidden></section>' +
      '<div class="pattern-grid" id="grammar-patterns">' + cards + '</div>' + sounds + '</section>';
  }

  function updateFlashcard(focus) {
    var deck = document.getElementById('grammar-deck');
    deck.hidden = !grammarOpen;
    document.getElementById('grammar-patterns').hidden = grammarOpen;
    var toggle = app.querySelector('[data-grammar]');
    toggle.setAttribute('aria-pressed', String(grammarOpen));
    toggle.querySelector('span').textContent = grammarOpen ? 'Xem mẫu câu' : 'Ôn bằng thẻ';
    if (grammarOpen) {
      deck.innerHTML = flashcard();
      if (focus) deck.querySelector('h3').focus();
    }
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
    renderProgress();
    var side = document.querySelector('.side-lesson[aria-current]');
    if (side) {
      side.querySelector('.side-check')?.remove();
      if (lessonStatus(N) === 'success') side.insertAdjacentHTML('beforeend', '<span class="side-check" role="img" aria-label="Hoàn thành">' + ICON.check + '</span>');
    }
  }

  /* 5. Mẹo & mở rộng (AI biên soạn, không phải nội dung sách) */
  function tabTips(L) {
    var T = D.tips.find(function (entry) { return entry.lesson === L.lesson; });
    if (!T) return '<p class="card">Bài này chưa có mẹo học.</p>';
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
    'meo-hoc': ['★', 'Mẹo học theo từng bài', 'Mẹo chung cho người Việt và điểm dễ sai theo bài']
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
  function viewVocabBook(n) {
    function bookRow(word, proper) {
      var where = word.lessons.map(function (lesson) { return '<a href="' + lessonURL(lesson) + '">Bài ' + lesson + '</a>'; }).join('');
      return { ...word, where: where, pos: proper ? 'Danh từ riêng' : word.pos };
    }
    var rows = D.words.filter(function (w) { return !n || w.lessons.includes(n); }).map(function (w) { return bookRow(w, false); })
      .concat(D.properNouns.filter(function (w) { return !n || w.lessons.includes(n); }).map(function (w) { return bookRow(w, true); }));
    return vocabPanel(rows, 'Sổ từ vựng', 'Tra theo chữ Hán, phiên âm hoặc nghĩa tiếng Việt.',
      '<label class="select-field"><span class="sr-only">Lọc từ theo bài</span><select data-book-lesson><option value="0">Tất cả bài</option>' +
      D.lessons.map(function (l) { return '<option value="' + l.lesson + '"' + (l.lesson === n ? ' selected' : '') + '>Bài ' + l.lesson + '</option>'; }).join('') +
      '</select></label>');
  }

  /* ═════════ ĐIỀU HƯỚNG ═════════ */
  function route() {
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
    var n = Number(parts[1]);
    var valid = Number.isInteger(n) && n >= 1 && n <= D.lessons.length;
    if (parts[0] === 'bai' && valid) return { name: 'lesson', n: n, tab: TABS.some(function (t) { return t[0] === parts[2]; }) ? parts[2] : 'tu-moi' };
    if (parts[0] === 'kien-thuc') return { name: 'knowledge', slug: parts[1] };
    if (parts[0] === 'tu-vung') return { name: 'vocab', n: valid ? n : 0 };
    if (parts[0] === 'lo-trinh') return { name: 'roadmap' };
    return { name: 'lesson', n: currentLesson().lesson, tab: 'tu-moi' };
  }

  function renderNavigation(r) {
    var n = r.name === 'lesson' ? r.n : currentLesson().lesson;
    var tab = r.tab || 'tu-moi';
    nav.innerHTML = [
      ['lesson', lessonURL(n), 'Bài học', ICON.book], ['vocab', '#/tu-vung', 'Sổ từ', ICON.cards],
      ['knowledge', '#/kien-thuc', 'Phát âm', ICON.sound], ['roadmap', '#/lo-trinh', 'Lộ trình', ICON.map],
    ].map(function (item) {
      return '<a href="' + item[1] + '"' + (item[0] === r.name ? ' aria-current="page"' : '') + '>' + item[3] + '<span>' + item[2] + '</span></a>';
    }).join('');

    var index = document.getElementById('lesson-index');
    var prevScroll = index.querySelector('.lesson-index-scroll')?.scrollTop || 0;
    index.innerHTML = '<p class="side-label">Danh sách bài</p><div class="lesson-index-scroll"><ol>' + D.lessons.map(function (l) {
      var status = lessonStatus(l.lesson);
      return '<li><a class="side-lesson" href="' + lessonURL(l.lesson, tab) + '"' + (l.lesson === r.n && r.name === 'lesson' ? ' aria-current="page"' : '') +
        ' title="' + esc(l.title_vi) + '"><span class="side-number">' + String(l.lesson).padStart(2, '0') + '</span><span>' + esc(l.title_vi) + '</span>' +
        (status === 'success' ? '<span class="side-check" role="img" aria-label="Hoàn thành">' + ICON.check + '</span>' : '') + '</a></li>';
    }).join('') + '</ol></div>';
    var scroll = index.querySelector('.lesson-index-scroll');
    var selected = scroll.querySelector('[aria-current]');
    scroll.scrollTop = prevScroll;
    if (selected) {
      var top = selected.getBoundingClientRect().top - scroll.getBoundingClientRect().top + scroll.scrollTop;
      if (top < scroll.scrollTop) scroll.scrollTop = top;
      else if (top + selected.offsetHeight > scroll.scrollTop + scroll.clientHeight) scroll.scrollTop = top + selected.offsetHeight - scroll.clientHeight;
    }
    renderProgress();

    var context = { lesson: 'Bài học', vocab: 'Sổ từ vựng', knowledge: 'Phát âm', roadmap: 'Lộ trình học' }[r.name];
    var controls = '<div class="lesson-switch">' + (r.name === 'lesson' ? stepLink(n - 1, tab, 'Bài trước', ICON.back) : '') +
      '<label class="select-field"><span class="sr-only">Chuyển đến bài</span><select data-lesson-switch>' +
      (r.name === 'lesson' ? '' : '<option value="" selected disabled>Chọn bài</option>') +
      D.lessons.map(function (l) { return '<option value="' + l.lesson + '"' + (r.name === 'lesson' && l.lesson === n ? ' selected' : '') + '>Bài ' + l.lesson + (l.lesson === n && r.name === 'lesson' ? ' / ' + D.lessons.length : ' · ' + esc(l.title_vi)) + '</option>'; }).join('') +
      '</select></label>' + (r.name === 'lesson' ? stepLink(n + 1, tab, 'Bài sau', ICON.chev) : '') + '</div>';
    document.getElementById('toolbar').innerHTML = '<div class="breadcrumb"><span>Khóa HSK 1</span>' + ICON.chev + '<strong>' + context + '</strong></div>' + controls;
  }

  function stepLink(n, tab, label, icon) {
    if (n < 1 || n > D.lessons.length) return '';
    return '<a class="step-link" aria-label="' + label + '" title="' + label + '" href="' + lessonURL(n, tab) + '">' + icon + '</a>';
  }

  function renderProgress() {
    var total = D.lessons.length;
    var done = D.lessons.filter(function (l) { return lessonStatus(l.lesson) === 'success'; }).length;
    document.getElementById('side-progress').innerHTML = '<p><span>Tiến độ</span><strong>' + done + '/' + total + ' bài</strong></p>' +
      '<div class="progress" role="progressbar" aria-label="Số bài hoàn thành" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '"><i style="width:' + (done / total * 100) + '%"></i></div>';
  }

  function render(keepScroll) {
    var r = route(), html, title = 'Học HSK 1';
    stopSpeech();
    if (r.name === 'lesson') {
      if (!location.hash || location.hash === '#/') history.replaceState(null, '', lessonURL(r.n, r.tab));
      if (P.lastLesson !== r.n) { P.lastLesson = r.n; save(STORE_KEY, P); }
      html = viewLesson(r.n, r.tab);
      title = 'Bài ' + r.n + ' · ' + D.lessons[r.n - 1].title_vi + ' — HSK 1';
    } else if (r.name === 'knowledge') {
      html = r.slug ? viewKnowledge(r.slug) : viewKnowledgeIndex();
      title = 'Kiến thức phiên âm — HSK 1';
    } else if (r.name === 'vocab') {
      html = viewVocabBook(r.n);
      title = 'Sổ từ vựng — HSK 1';
    } else {
      html = viewHome();
      title = 'Lộ trình học — HSK 1';
    }
    app.innerHTML = html;
    document.title = title;
    applyPrefs();
    renderNavigation(r);
    if (!keepScroll) window.scrollTo(0, 0);
  }
  function applyPrefs() {
    app.classList.toggle('hide-py', !PREFS.py);
    app.classList.toggle('hide-vi', !PREFS.vi);
  }

  /* ═════════ SỰ KIỆN ═════════ */
  app.addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-test-voice]'))) { say('你好！欢迎学习汉语。', 0.76, el); return; }
    if ((el = t.closest('[data-say]'))) { say(el.getAttribute('data-say'), route().name === 'knowledge' ? 0.75 : 0.8, el); return; }
    if ((el = t.closest('[data-word]'))) { selectWord(Number(el.dataset.word), true); return; }
    if (t.closest('[data-grammar]')) { grammarOpen = !grammarOpen; updateFlashcard(true); return; }
    if ((el = t.closest('[data-reveal]'))) {
      var answer = document.getElementById('flash-answer');
      answer.hidden = !answer.hidden;
      el.setAttribute('aria-expanded', String(!answer.hidden));
      el.textContent = answer.hidden ? 'Hiện đáp án' : 'Ẩn đáp án';
      return;
    }
    if ((el = t.closest('[data-flip]'))) { grammarIndex += Number(el.dataset.flip); updateFlashcard(true); return; }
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
  });
  app.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-tts-voice]')) {
      stopSpeech();
      speechProblem = '';
      if (t.value) save(TTS_VOICE_KEY, t.value);
      else try { localStorage.removeItem(TTS_VOICE_KEY); } catch (error) { /* dùng giọng tự động trong phiên hiện tại */ }
      pickVoice();
    } else if (t.matches('[data-task]')) {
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
  window.addEventListener('pagehide', stopSpeech);
  document.getElementById('toolbar').addEventListener('change', function (e) {
    if (e.target.matches('[data-lesson-switch]')) location.hash = lessonURL(Number(e.target.value), route().tab);
  });
  app.addEventListener('change', function (e) {
    if (e.target.matches('[data-book-lesson]')) location.hash = '#/tu-vung' + (e.target.value === '0' ? '' : '/' + e.target.value);
  });
  app.addEventListener('input', function (e) {
    if (e.target.matches('[data-word-search]')) filterWords(e.target.value);
  });
  document.querySelector('.skip-link').addEventListener('click', function (e) {
    e.preventDefault();
    app.focus();
  });
  window.addEventListener('hashchange', function () {
    render();
    app.focus({ preventScroll: true });
  });

  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* không có offline thì vẫn học được khi có mạng */ });
  }
})();
