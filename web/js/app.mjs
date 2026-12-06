import {
  D, ICON, P, PASS, PREFS, QUIZ_SIZE, STORE_KEY, TABS,
  badge, currentLesson, esc, fold, lessonStatus, lessonURL, lp, save,
  shuffle, splitZhVi, vocabOf, weekStatus, zh
} from './core.mjs';
import { changeVoice, say, sayBtn, stopSpeech, ttsWarning } from './speech.mjs';

/* Học HSK 1 — app một trang, không cần build.
   Đường dẫn (hash):  #/  ·  #/lo-trinh  ·  #/bai/<n>/<tab>  ·  #/kien-thuc[/<chủ đề>]  ·  #/tu-vung
   Dữ liệu: window.HSK1 (data/hsk1.js, sinh từ content/ bởi scripts/build-data.mjs).
   Tiến độ: localStorage 'hsk1-progress-v1' — chỉ nằm trên máy người học. */
(function () {
  'use strict';

  var app = document.getElementById('app');
  var nav = document.getElementById('nav');
  if (!D || !app) return;

  /* ── Khối dùng chung ── */
  function example(x, lesson) {
    return '<div class="example"><div class="t">' + zh(x.zh, 'zh-lg') +
      (x.pinyin ? '<div class="py">' + esc(x.pinyin) + '</div>' : '') +
      (x.vi || lesson ? '<div class="vi">' + esc(x.vi) + (lesson ? (x.vi ? ' · ' : '') + '<a href="#/bai/' + lesson + '">Bài ' + lesson + '</a>' : '') + '</div>' : '') +
      '</div>' + sayBtn(x.zh) + '</div>';
  }
  function note(n) { return '<div class="note"><b>' + esc(n.title) + '</b><p>' + esc(n.body) + '</p></div>'; }
  function progressBar(done, total, label) {
    return '<progress class="progress" max="' + total + '" value="' + done + '" aria-label="' + esc(label) + '">' + done + '/' + total + '</progress>';
  }
  function lessonRow(n, current) {
    var l = D.lessons[n - 1], st = lessonStatus(n);
    return '<li><a class="lesson-link" href="#/bai/' + n + '">' +
      '<span class="lesson-no ' + st + (current ? ' current' : '') + '">' + (st === 'success' ? ICON.check : n) + '</span>' +
      '<span class="row-main"><span class="zh-md" lang="zh-Hans">' + esc(l.title_zh) + '</span>' +
      '<span class="small muted lesson-row-meta">Bài ' + n + ' · ' + esc(l.title_vi) + (current ? ' · đang xem' : '') + '</span></span>' +
      ICON.chev + '</a></li>';
  }
  function weekSessions(w) {
    var sessions = w.lessons.map(function (n) { return 'Bài ' + n + ' · ' + D.lessons[n - 1].title_zh; })
      .concat(D.weekSessions.slice(3).map(function (session) {
        return session.replace(/^Buổi \d+ — /, '');
      }));
    var items = sessions.map(function (text) { return '<li><span>' + esc(text) + '</span></li>'; }).join('');
    return '<details class="fold"><summary>Lịch ' + sessions.length + ' buổi của tuần (mỗi buổi khoảng ' + D.minutesPerSession + ' phút)</summary>' +
      '<ol class="numbered">' + items + '</ol><p class="small muted week-review">' + esc(w.review) + '</p></details>';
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
        : '<p class="small muted week-summary">' + esc(w.review) + ' · Cả ' + total + ' bài</p>' +
          '<div class="stack"><a class="btn light block" href="#/bai/1/luyen-tap">Làm lại Luyện tập từ Bài 1</a>' +
          '<a class="btn light block" href="#/tu-vung">Ôn sổ từ vựng ' + D.words.length + ' từ</a></div>';
      return '<section class="card"><div class="card-head"><div><div class="eyebrow">Tuần ' + w.week + '/' + D.weeks.length + '</div>' +
        '<h2 class="section-title">' + esc(w.theme) + '</h2><p class="card-sub">' + esc(w.goal) + '</p></div>' + badge(weekStatus(w)) + '</div>' +
        body + '</section>';
    }).join('');

    return '<div class="stack-lg">' +
      '<div><h1 class="page-title">Lộ trình ' + D.weeks.length + ' tuần</h1>' +
      '<p class="page-sub">' + total + ' bài học theo giáo trình New HSK 1 (新HSK教程 1).</p></div>' +
      '<section class="card stack"><div class="card-head card-head--flush"><div><h2 class="section-title">' + done + '/' + total + ' bài hoàn thành</h2>' +
        '<p class="card-sub">Tiến độ lưu trên trình duyệt này</p></div></div>' +
        progressBar(done, total, 'Số bài hoàn thành') +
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
      return '<div class="note"><p class="objective-copy">' + esc(p.vi) + '</p>' + (p.zh ? '<p class="small" lang="zh-Hans">' + esc(p.zh) + '</p>' : '') + '</div>';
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
        ? '<p class="small muted proper-nouns">Danh từ riêng: ' + t.proper_nouns.map(function (p) {
            return zh(p.hanzi) + ' (' + esc(p.pinyin) + ') — ' + esc(p.vi);
          }).join(' · ') + '</p>' : '';
      var tips = (t.tips || []).map(function (tip) {
        return '<div class="notice lesson-tip"><strong>Tiểu Ngữ giúp sức</strong>' +
          esc(String(tip).replace(/^小语助力\s*\(Tiểu Ngữ giúp sức\)\s*[—:-]\s*/, '')) + '</div>';
      }).join('');
      var extras = '';
      if ((t.activities || []).length || (t.listening || []).length) {
        extras = '<details class="fold lesson-activities"><summary>Hoạt động trong sách</summary><div class="stack activity-list">' +
          (t.activities || []).map(function (a) {
            var p = splitZhVi(a);
            return '<div class="small">' + esc(p.vi) + (p.zh ? '<div class="muted" lang="zh-Hans">' + esc(p.zh) + '</div>' : '') + '</div>';
          }).join('') +
          (t.listening || []).map(function (q, i) {
            return '<div><div class="label listening-label">Nghe hiểu ' + (i + 1) + '</div><div class="example"><div class="t">' + zh(q.q_zh, 'zh-md') +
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

  function grammarTermReading(term) {
    return term.pinyin + (term.vi ? ' / ' + term.vi : '');
  }

  function grammarMatches(text, terms, render) {
    var source = String(text || '');
    var readings = (terms || []).filter(function (term) { return term.zh; });
    if (!readings.length) return esc(source);
    var byHanzi = new Map(readings.map(function (term) { return [term.zh, term]; }));
    var alternatives = readings.map(function (term) { return term.zh; }).sort(function (a, b) { return b.length - a.length; })
      .map(function (hanzi) { return hanzi.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    var matcher = new RegExp(alternatives.join('|'), 'gu');
    var output = '', cursor = 0, match;
    while ((match = matcher.exec(source))) {
      output += esc(source.slice(cursor, match.index));
      output += render(match[0], byHanzi.get(match[0]));
      cursor = match.index + match[0].length;
    }
    return output + esc(source.slice(cursor));
  }

  function grammarTitleText(item) {
    var title = String(item.title_vi || '');
    var suffixMatch = title.match(/\s+(\(\d+\))$/u);
    var suffix = suffixMatch ? ' ' + suffixMatch[1] : '';
    var mainTitle = suffixMatch ? title.slice(0, -suffixMatch[0].length) : title;
    var titleTerms = (item.pattern_terms || []).filter(function (term) { return mainTitle.includes(term.zh); })
      .sort(function (a, b) { return mainTitle.indexOf(a.zh) - mainTitle.indexOf(b.zh); });
    var markedTitle = grammarMatches(mainTitle, titleTerms, function (hanzi) {
      return '<span class="grammar-title-term" lang="zh-Hans">' + esc(hanzi) + '</span>';
    });
    var reading = titleTerms.length
      ? ' <span class="grammar-title-reading">(' + titleTerms.map(function (term) { return esc(grammarTermReading(term)); }).join('; ') + ')</span>'
      : '';
    return markedTitle + reading + esc(suffix);
  }

  function grammarTitle(item, focusable) {
    return '<div class="grammar-title"><h3' + (focusable ? ' tabindex="-1"' : '') + '>' + grammarTitleText(item) + '</h3></div>';
  }

  function grammarFormula(text, terms) {
    return grammarMatches(text, terms, function (hanzi) {
      return '<mark class="pattern-target" lang="zh-Hans">' + esc(hanzi) + '</mark>';
    });
  }

  function grammarPattern(item) {
    if (!item.pattern) return '';
    var terms = item.pattern_terms || [];
    var lines = item.pattern.split(/\s*;\s*/u).filter(Boolean);
    var hasNegative = lines.some(function (line) { return /^Phủ định\s*:/u.test(line); });
    var formulas = lines.map(function (line, index) {
      var parts = line.match(/^([^:：]{1,24})\s*[:：]\s*(.+)$/u);
      var label = parts ? parts[1] : (hasNegative && index === 0 ? 'Khẳng định' : '');
      var formula = parts ? parts[2] : line;
      return '<div class="pattern-line">' +
        (label ? '<span class="pattern-line-label">' + esc(label) + '</span>' : '') +
        '<span class="pattern-formula">' + grammarFormula(formula, terms) + '</span></div>';
    }).join('');
    return '<div class="pattern"><div class="pattern-lines">' + formulas + '</div>' +
      (terms.length ? '<span class="pattern-terms"><span class="pattern-terms-label">Từ cần học</span>' + terms.map(function (term) {
        return '<span class="pattern-term"><b lang="zh-Hans">' + esc(term.zh) + '</b> <span>(' + esc(grammarTermReading(term)) + ')</span></span>';
      }).join('') + '</span>' : '') + '</div>';
  }

  function grammarText(text, terms) {
    var source = String(text || '');
    var readings = (terms || []).filter(function (term) { return term.zh && term.pinyin; });
    if (!readings.length) return esc(source);
    var seen = new Set();
    return grammarMatches(source, readings, function (hanzi, term) {
      var target = '<span lang="zh-Hans">' + esc(hanzi) + '</span>';
      if (seen.has(hanzi)) return target;
      seen.add(hanzi);
      return target + ' <span class="inline-pinyin">(' + esc(grammarTermReading(term)) + ')</span>';
    });
  }

  function flashcard() {
    var card = grammarCards[grammarIndex];
    return '<div class="card-head"><div><p class="eyebrow">Thẻ ' + (grammarIndex + 1) + ' / ' + grammarCards.length + '</p>' +
      grammarTitle(card, true) + '</div></div>' +
      '<div class="recall-prompt"><p>' + (card.prompt ? 'Nói câu này bằng tiếng Trung' : 'Nhớ lại công thức của mẫu câu này') + '</p>' +
      (card.prompt ? '<strong>' + esc(card.prompt.vi) + '</strong>' : '') + '</div>' +
      '<button type="button" class="btn" data-reveal aria-controls="flash-answer" aria-expanded="false">Hiện đáp án</button>' +
      '<div id="flash-answer" class="flash-answer" hidden>' +
      grammarPattern(card) +
      (card.prompt ? example(card.prompt) : '<p>' + grammarText(card.explanation_vi, card.pattern_terms) + '</p>') + '</div>' +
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
      var details = (g.review_hint && expl.vi ? '<p class="pattern-explanation">' + grammarText(expl.vi, g.pattern_terms) + '</p>' : '') + (expl.zh ? '<p class="small muted" lang="zh-Hans">' + esc(expl.zh) + '</p>' : '') + references +
        moreExamples.map(function (x) { return example(x); }).join('') +
        (g.table_note ? '<p class="small muted">' + esc(g.table_note) + '</p>' : '') + practice;
      return '<article class="card pattern-card"><div class="pattern-heading"><span class="pattern-number" aria-hidden="true">' + (i + 1) + '</span>' +
        grammarTitle(g, false) + '</div>' +
        grammarPattern(g) +
        (g.review_hint || expl.vi ? '<p class="pattern-explanation">' + grammarText(g.review_hint || expl.vi, g.pattern_terms) + '</p>' : '') +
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
        '<div class="section-body">' + T.notes.map(note).join('') + T.examples.map(function (e) { return example(e); }).join('') + '</div></section>' +
      '<section class="card"><h2>Mở rộng — dùng ngay ngoài thực tế</h2>' +
        '<p class="card-sub">Từ và mẫu câu ngoài HSK 1 (khoảng HSK 2–4), cùng chủ đề với bài — không nằm trong đề thi HSK 1</p>' +
        '<div class="section-body">' + T.extension.map(function (e) { return example(e); }).join('') + '</div></section>' +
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
          '<span class="row-main"><b class="topic-title">' + esc(m[1]) + '</b><span class="small muted topic-summary">' + esc(m[2]) + '</span></span>' + ICON.chev + '</a></li>';
      }).join('') + '</ul></section></div>';
  }
  function soundTable(t) {
    var html = '', group = null;
    t.rows.forEach(function (r) {
      if (r.nhom && r.nhom !== group) { group = r.nhom; html += '<li class="group-title">' + esc(group) + '</li>'; }
      var tone = r.ten
        ? '<b class="tone-name">' + esc(r.ten) + '</b> <span class="small muted">· ký hiệu ' + esc(r.kyhieu) + ' · cao độ ' + esc(r.caodo) + '</span><br>'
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
          '<div class="section-body">' + sectionItems(s.items) + '</div></section>';
      }).join('');
    if (slug === 'meo-hoc') {
      body += D.tips.map(function (T) {
        return '<details class="fold card"><summary><span>Bài ' + T.lesson + ' · ' + zh(T.title) + '</span></summary>' +
          T.notes.map(note).join('') + T.examples.map(function (e) { return example(e); }).join('') +
          (T.extension.length ? '<div class="divider"></div><div class="label">Mở rộng — ngoài HSK 1, cùng chủ đề</div>' +
            T.extension.map(function (e) { return example(e); }).join('') : '') +
          '<a class="btn light sm detail-cta" href="#/bai/' + T.lesson + '">Mở Bài ' + T.lesson + '</a></details>';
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
      progressBar(done, total, 'Số bài hoàn thành');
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
      changeVoice(t.value);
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
