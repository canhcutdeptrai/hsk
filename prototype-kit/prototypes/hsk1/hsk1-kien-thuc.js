/* ============================================================
   HSK 1 — Kiến thức cơ bản (thanh-mau.html · van-mau.html · thanh-dieu.html · meo-hoc.html)

   Nội dung DO AI BIÊN SOẠN (2026-11-18) — giáo trình New HSK 1 không in phần phiên âm (chỉ có video "汉语拼音" ở Bài 1).
   Ví dụ lấy từ từ mới của 15 bài (ghi số bài) để học phiên âm song song với bài học. Cách đọc "gần tiếng Việt" chỉ là
   gợi ý cho người mới — luôn bấm loa nghe lại. Phần mẹo theo bài bám các điểm ngữ pháp / từ mới của chính bài đó.

   Quy ước kit: chỉ sd-* + tiện ích sd-core, không CSS riêng, không bám DOM bên trong sd-*. Phát âm: Web Speech API zh-CN.
   ============================================================ */
(function () {
  'use strict';
  var root = document.getElementById('hsk1-kien-thuc');
  if (!root) return;
  var TOPIC = root.getAttribute('data-topic');

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ── Phát âm ── */
  var hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window, zhVoice = null;
  function pickVoice() {
    if (!hasTTS) return;
    var vs = window.speechSynthesis.getVoices() || [];
    zhVoice = vs.filter(function (v) { return /^zh[-_](CN|Hans)/i.test(v.lang); })[0] || vs.filter(function (v) { return /^zh/i.test(v.lang); })[0] || null;
  }
  if (hasTTS) { pickVoice(); window.speechSynthesis.addEventListener && window.speechSynthesis.addEventListener('voiceschanged', pickVoice); }
  function say(text) {
    if (!hasTTS || !text) return;
    window.speechSynthesis.cancel();
    var u = new window.SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN'; if (zhVoice) u.voice = zhVoice; u.rate = 0.75;
    window.speechSynthesis.speak(u);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (b && root.contains(b)) say(b.getAttribute('data-say'));
  });
  function sayBtn(text) {
    return '<sd-button type="link" color="primary" size="sm" prefixIcon="volume_up" tooltip="Nghe phát âm" aria-label="Nghe phát âm" data-say="' + esc(text) + '"></sd-button>';
  }
  function ex(hanzi, pinyin, vi, lesson) {
    return '<div class="d-flex align-items-center gap-8 py-4"><span class="T20R">' + esc(hanzi) + '</span>' +
      '<span class="T14R text-primary">' + esc(pinyin) + '</span><span class="T14R text-black400">' + esc(vi) + (lesson ? ' · Bài ' + lesson : '') + '</span>' + sayBtn(hanzi) + '</div>';
  }
  function tip(title, body) {
    return '<div class="py-8"><div class="T14M">' + esc(title) + '</div><div class="T14R text-black400 mt-4">' + esc(body) + '</div></div>';
  }
  function table(id, cols, rows) {
    /* Bọc trong div: sd-table là con trực tiếp của .content-zone sẽ vào "Browse Scroll Mode" (layout.css) và bị co lại, cuộn bên trong */
    return { html: '<div><sd-table id="' + id + '" hide-inline-filter></sd-table></div>', mount: function () {
      document.getElementById(id).option = {
        columns: cols, items: rows,
        commands: [{ key: 'say', type: 'normal', icon: 'volume_up', title: 'Nghe ví dụ', click: function (r) { say(r.hanzi); } }],
        paginate: { pageSize: 50 }, reload: { visible: true }, export: { visible: true }, config: { visible: true }
      };
    } };
  }
  var SOUND_COLS = [
    { field: 'am', title: 'Âm', type: 'string', width: '90px' },
    { field: 'nhom', title: 'Nhóm', type: 'string', width: '190px' },
    { field: 'cach', title: 'Cách đọc (gần tiếng Việt)', type: 'string' },
    { field: 'hanzi', title: 'Ví dụ', type: 'string', width: '90px' },
    { field: 'pinyin', title: 'Phiên âm', type: 'string', width: '110px' },
    { field: 'vi', title: 'Nghĩa', type: 'string', width: '150px' },
    { field: 'bai', title: 'Gặp ở bài', type: 'number', width: '110px', sortable: true, option: { precision: 0 } }
  ];
  function rows(list) {
    return list.map(function (r, i) { return { id: i, am: r[0], nhom: r[1], cach: r[2], hanzi: r[3], pinyin: r[4], vi: r[5], bai: r[6] || null }; });
  }

  /* ═════════ THANH MẪU (phụ âm đầu) ═════════ */
  var INITIALS = [
    ['b', 'Âm môi', 'Như "p" tiếng Việt, KHÔNG bật hơi (không phải "b")', '爸爸', 'bàba', 'bố', 4],
    ['p', 'Âm môi', 'Như "p" nhưng BẬT HƠI mạnh', '朋友', 'péngyou', 'bạn bè', 9],
    ['m', 'Âm môi', 'Như "m"', '妈妈', 'māma', 'mẹ', 4],
    ['f', 'Âm môi răng', 'Như "ph"', '饭', 'fàn', 'cơm', 8],
    ['d', 'Âm đầu lưỡi', 'Như "t" tiếng Việt, không bật hơi (không phải "đ")', '大', 'dà', 'lớn', 4],
    ['t', 'Âm đầu lưỡi', 'Như "th" — bật hơi', '他', 'tā', 'anh ấy', 4],
    ['n', 'Âm đầu lưỡi', 'Như "n"', '你', 'nǐ', 'bạn', 2],
    ['l', 'Âm đầu lưỡi', 'Như "l"', '老师', 'lǎoshī', 'thầy cô giáo', 1],
    ['g', 'Âm gốc lưỡi', 'Như "c / k" tiếng Việt, không bật hơi (không phải "g")', '哥哥', 'gēge', 'anh trai', 4],
    ['k', 'Âm gốc lưỡi', 'Như "c / k" nhưng BẬT HƠI mạnh (gần "kh")', '看', 'kàn', 'xem, nhìn', 7],
    ['h', 'Âm gốc lưỡi', 'Giữa "h" và "kh" nhẹ — có tiếng xát ở cuống lưỡi', '好', 'hǎo', 'tốt', 1],
    ['j', 'Âm mặt lưỡi', 'Như "ch", lưỡi bẹt áp vòm, không bật hơi', '家', 'jiā', 'nhà', 4],
    ['q', 'Âm mặt lưỡi', 'Như "ch" nhưng BẬT HƠI mạnh', '去', 'qù', 'đi', 6],
    ['x', 'Âm mặt lưỡi', 'Như "x", lưỡi bẹt, môi kéo ngang', '谢谢', 'xièxie', 'cảm ơn', 1],
    ['zh', 'Âm cong lưỡi', 'Như "tr" — cong đầu lưỡi lên, không bật hơi', '这', 'zhè', 'này, đây', 3],
    ['ch', 'Âm cong lưỡi', 'Như "tr" cong lưỡi + BẬT HƠI', '吃', 'chī', 'ăn', 6],
    ['sh', 'Âm cong lưỡi', 'Như "s" nặng (cong lưỡi) của giọng miền Trung / Nam', '是', 'shì', 'là', 2],
    ['r', 'Âm cong lưỡi', 'Như "r" cong lưỡi, KHÔNG rung lưỡi (gần "gi" uốn lưỡi)', '人', 'rén', 'người', 3],
    ['z', 'Âm đầu lưỡi trước', 'Như "ch" nhưng đầu lưỡi thẳng chạm sau răng (gần "dz"), không bật hơi', '在', 'zài', 'ở, tại', 7],
    ['c', 'Âm đầu lưỡi trước', 'Như "ts" + BẬT HƠI (gần "x" có chặn đầu: "ts-x")', '菜', 'cài', 'món ăn, rau', 5],
    ['s', 'Âm đầu lưỡi trước', 'Như "x" tiếng Việt, đầu lưỡi thẳng', '岁', 'suì', 'tuổi', 4],
    ['y', 'Bán nguyên âm', 'Chữ viết thay "i / ü" khi âm tiết không có phụ âm đầu — đọc như "i" lướt', '也', 'yě', 'cũng', 2],
    ['w', 'Bán nguyên âm', 'Chữ viết thay "u" khi âm tiết không có phụ âm đầu — đọc như "u" lướt', '我', 'wǒ', 'tôi', 2]
  ];
  function renderInitials() {
    var t = table('kt-initials', SOUND_COLS, rows(INITIALS));
    root.innerHTML =
      '<sd-inform class="d-block mb-16" color="info" title="Thanh mẫu là phụ âm đứng đầu âm tiết" ' +
        'description="Tiếng Trung có 21 thanh mẫu (và y, w là cách viết). Điểm khó nhất với người Việt: cặp bật hơi / không bật hơi, và ba nhóm j-q-x · zh-ch-sh · z-c-s. Bấm loa ở đầu mỗi dòng để nghe ví dụ."></sd-inform>' +
      t.html +
      '<sd-section class="mt-16 mb-16" title="6 cặp bật hơi / không bật hơi" subTitle="Khác nhau ở luồng hơi, không phải ở độ kêu">' +
        tip('b–p · d–t · g–k · j–q · zh–ch · z–c', 'Âm đứng trước mỗi cặp không bật hơi, âm đứng sau bật hơi mạnh. Mẹo: đặt tờ giấy mỏng trước miệng — đọc p, t, k, q, ch, c thì giấy phải rung; đọc b, d, g, j, zh, z thì giấy đứng yên.') +
        tip('Đừng đọc b, d, g như tiếng Việt', 'b, d, g của pinyin là âm vô thanh: b ≈ "p", d ≈ "t", g ≈ "c". Đọc "bàba" gần như "pa-pa", "dà" gần như "ta" (thanh 4).') +
        ex('爸爸', 'bàba', 'bố', 4) + ex('朋友', 'péngyou', 'bạn bè', 9) + ex('大', 'dà', 'lớn', 4) + ex('他', 'tā', 'anh ấy', 4) +
      '</sd-section>' +
      '<sd-section title="Phân biệt ba nhóm dễ lẫn" subTitle="j q x · zh ch sh r · z c s">' +
        tip('j q x — lưỡi bẹt', 'Mặt lưỡi áp lên vòm cứng, đầu lưỡi chạm chân răng dưới, môi kéo ngang như cười. Chỉ đi với i và ü (ji, qu, xue…).') +
        tip('zh ch sh r — cong lưỡi', 'Cong đầu lưỡi về phía vòm miệng. Không bao giờ đi với ü; chữ i sau nhóm này đọc như "ư" (shì ≈ "sư", chī ≈ "trư").') +
        tip('z c s — lưỡi thẳng', 'Đầu lưỡi thẳng, chạm sau răng trên. Chữ i sau nhóm này cũng đọc như "ư" (zì ≈ "chư", sì ≈ "xư").') +
        ex('叫', 'jiào', 'gọi là', 2) + ex('这', 'zhè', 'này', 3) + ex('在', 'zài', 'ở', 7) +
        ex('谢谢', 'xièxie', 'cảm ơn', 1) + ex('是', 'shì', 'là', 2) + ex('岁', 'suì', 'tuổi', 4) +
      '</sd-section>';
    t.mount();
  }

  /* ═════════ VẬN MẪU (vần) ═════════ */
  var FINALS = [
    ['a', 'Vận mẫu đơn', 'Như "a"', '他', 'tā', 'anh ấy', 4],
    ['o', 'Vận mẫu đơn', 'Như "ô" tròn môi; sau b p m f đọc gần "ua" (bo ≈ "pua")', '', '', '', 0],
    ['e', 'Vận mẫu đơn', 'Gần "ưa / ơ" — miệng hơi mở, không tròn môi', '喝', 'hē', 'uống', 12],
    ['i', 'Vận mẫu đơn', 'Như "i"; riêng sau z c s zh ch sh r đọc như "ư"', '你', 'nǐ', 'bạn', 2],
    ['u', 'Vận mẫu đơn', 'Như "u"', '书', 'shū', 'sách', 9],
    ['ü', 'Vận mẫu đơn', 'Như "uy" đọc liền, giữ môi tròn (miệng nói "i", môi chúm "u")', '女', 'nǚ', 'nữ', 10],
    ['ai', 'Vận mẫu kép', 'Như "ai"', '爱', 'ài', 'yêu, thích', 15],
    ['ei', 'Vận mẫu kép', 'Như "ây"', '没', 'méi', 'không, chưa', 8],
    ['ao', 'Vận mẫu kép', 'Như "ao"', '好', 'hǎo', 'tốt', 1],
    ['ou', 'Vận mẫu kép', 'Như "âu"', '口', 'kǒu', 'miệng (lượng từ người)', 4],
    ['an', 'Vận mẫu mũi', 'Như "an"', '看', 'kàn', 'xem', 7],
    ['en', 'Vận mẫu mũi', 'Như "ân"', '很', 'hěn', 'rất', 2],
    ['ang', 'Vận mẫu mũi', 'Như "ang"', '忙', 'máng', 'bận', 3],
    ['eng', 'Vận mẫu mũi', 'Như "âng"', '冷', 'lěng', 'lạnh', 12],
    ['ong', 'Vận mẫu mũi', 'Như "ung"', '东西', 'dōngxi', 'đồ đạc', 6],
    ['ia', 'Nhóm i', '"i" lướt sang "a"', '家', 'jiā', 'nhà', 4],
    ['ie', 'Nhóm i', '"i" lướt sang "ê" (không phải "i-ơ")', '谢谢', 'xièxie', 'cảm ơn', 1],
    ['iao', 'Nhóm i', '"i" lướt sang "ao"', '叫', 'jiào', 'gọi là', 2],
    ['iu (iou)', 'Nhóm i', '"i" lướt sang "âu" — viết tắt iu nhưng vẫn có âm "â"', '牛奶', 'niúnǎi', 'sữa bò', 6],
    ['ian', 'Nhóm i', '"i-en" — đọc "en", KHÔNG đọc "i-an"', '见', 'jiàn', 'gặp', 7],
    ['in', 'Nhóm i', 'Như "in"', '今天', 'jīntiān', 'hôm nay', 5],
    ['iang', 'Nhóm i', '"i" lướt sang "ang"', '想', 'xiǎng', 'muốn, nhớ', 3],
    ['ing', 'Nhóm i', 'Như "inh" kéo về "i-âng"', '请', 'qǐng', 'mời, xin', 13],
    ['iong', 'Nhóm i', '"i" lướt sang "ung" (HSK 1 hầu như chưa gặp)', '', '', '', 0],
    ['ua', 'Nhóm u', 'Như "oa"', '电话', 'diànhuà', 'điện thoại', 6],
    ['uo', 'Nhóm u', '"u" lướt sang "ô" (gần "ua")', '国', 'guó', 'quốc gia', 3],
    ['uai', 'Nhóm u', 'Như "oai"', '块', 'kuài', 'đồng (tiền)', 10],
    ['ui (uei)', 'Nhóm u', 'Như "uây" — viết tắt ui nhưng vẫn có âm "â"', '对', 'duì', 'đúng', 3],
    ['uan', 'Nhóm u', 'Như "oan"', '穿', 'chuān', 'mặc', 10],
    ['un (uen)', 'Nhóm u', 'Như "uân"', '问', 'wèn', 'hỏi', 11],
    ['uang', 'Nhóm u', 'Như "oang"', '起床', 'qǐchuáng', 'thức dậy', 11],
    ['üe', 'Nhóm ü', '"uy" lướt sang "ê"', '学', 'xué', 'học', 11],
    ['üan', 'Nhóm ü', '"uy" lướt sang "en"', '元', 'yuán', 'đồng (nhân dân tệ)', 10],
    ['ün', 'Nhóm ü', 'Như "uyn" (HSK 1 hầu như chưa gặp)', '', '', '', 0],
    ['er', 'Vận mẫu cuốn lưỡi', 'Như "ơ" rồi cong lưỡi lên', '儿子', 'érzi', 'con trai', 4]
  ];
  function renderFinals() {
    var t = table('kt-finals', SOUND_COLS, rows(FINALS));
    root.innerHTML =
      '<sd-inform class="d-block mb-16" color="info" title="Vận mẫu là phần vần đứng sau thanh mẫu" ' +
        'description="Gồm 6 vận mẫu đơn (a o e i u ü) và các vần ghép từ chúng. Dấu thanh luôn đặt trên vận mẫu. Bấm loa ở đầu mỗi dòng để nghe ví dụ."></sd-inform>' +
      t.html +
      '<sd-section class="mt-16 mb-16" title="Chữ ü và hai dấu chấm" subTitle="Lỗi phát âm phổ biến nhất của người mới">' +
        tip('Sau j, q, x, y: viết u nhưng đọc ü', 'ju, qu, xu, yu, yue, yuan đều là âm ü — vì nhóm j q x không bao giờ đi với "u" thật nên người ta bỏ hai chấm cho gọn.') +
        tip('Sau n, l: phải giữ hai chấm', 'nǚ (nữ) khác nù; lǜ (xanh lục) khác lù. Gõ trên bàn phím pinyin: dùng phím v thay ü (nv → 女).') +
        ex('去', 'qù', 'đi', 6) + ex('学习', 'xuéxí', 'học tập', 9) + ex('月', 'yuè', 'tháng', 5) + ex('女儿', 'nǚ\'ér', 'con gái', 4) +
      '</sd-section>' +
      '<sd-section class="mb-16" title="Chữ i có ba cách đọc">' +
        tip('Đọc "i"', 'Sau b p m d t n l j q x và khi đứng một mình (yi): nǐ, jī, xī.') +
        tip('Đọc "ư" (lưỡi thẳng)', 'Sau z c s: zì, cì, sì.') +
        tip('Đọc "ư" (cong lưỡi)', 'Sau zh ch sh r: zhī, chī, shì, rì.') +
        ex('你', 'nǐ', 'bạn', 2) + ex('字', 'zì', 'chữ', 14) + ex('吃', 'chī', 'ăn', 6) + ex('日', 'rì', 'ngày', 5) +
      '</sd-section>' +
      '<sd-section title="Quy tắc viết khi không có thanh mẫu">' +
        tip('i → y, u → w, ü → yu', 'i đứng đầu viết y hoặc thêm y: ia → ya, ie → ye, in → yin. u đứng đầu viết w: uo → wo, uan → wan, u → wu. ü viết yu: üe → yue, üan → yuan.') +
        tip('iou, uei, uen viết tắt', 'Có thanh mẫu đứng trước thì viết iu, ui, un (niú, duì, wèn → khi đứng một mình là you, wei, wen). Âm đọc không đổi.') +
        tip('Dấu cách âm \'', 'Âm tiết bắt đầu bằng a, o, e đứng sau âm tiết khác thì thêm dấu \' để khỏi đọc nhầm: nǚ\'ér (con gái), Xī\'ān (Tây An).') +
        tip('Âm cuốn lưỡi "儿" (er-hua)', 'Thêm r vào cuối vần, cong lưỡi khi kết thúc: nǎr (哪儿), zhèr (这儿), yìdiǎnr (一点儿). Rất phổ biến ở giọng Bắc Kinh.') +
        ex('也', 'yě', 'cũng', 2) + ex('我', 'wǒ', 'tôi', 2) + ex('哪儿', 'nǎr', 'ở đâu', 6) + ex('这儿', 'zhèr', 'ở đây', 10) +
      '</sd-section>';
    t.mount();
  }

  /* ═════════ THANH ĐIỆU ═════════ */
  function renderTones() {
    var t = table('kt-tones', [
      { field: 'ten', title: 'Thanh', type: 'string', width: '130px' },
      { field: 'kyhieu', title: 'Ký hiệu', type: 'string', width: '90px' },
      { field: 'caodo', title: 'Cao độ', type: 'string', width: '100px' },
      { field: 'cach', title: 'Cách đọc', type: 'string' },
      { field: 'hanzi', title: 'Ví dụ', type: 'string', width: '80px' },
      { field: 'pinyin', title: 'Phiên âm', type: 'string', width: '100px' },
      { field: 'vi', title: 'Nghĩa', type: 'string', width: '150px' }
    ], [
      { id: 1, ten: 'Thanh 1', kyhieu: 'ā', caodo: '5 → 5', cach: 'Cao và bằng, kéo đều như hát một nốt cao — cao hơn thanh ngang tiếng Việt', hanzi: '妈', pinyin: 'mā', vi: 'mẹ' },
      { id: 2, ten: 'Thanh 2', kyhieu: 'á', caodo: '3 → 5', cach: 'Đi lên, như hỏi lại "hả?" — gần thanh sắc nhưng bắt đầu từ giữa giọng', hanzi: '麻', pinyin: 'má', vi: 'cây gai' },
      { id: 3, ten: 'Thanh 3', kyhieu: 'ǎ', caodo: '2 → 1 → 4', cach: 'Xuống thấp rồi lên — gần thanh hỏi. Trong câu thường chỉ đọc nửa đầu (xuống thấp)', hanzi: '马', pinyin: 'mǎ', vi: 'ngựa' },
      { id: 4, ten: 'Thanh 4', kyhieu: 'à', caodo: '5 → 1', cach: 'Rơi nhanh từ cao xuống thấp, dứt khoát như ra lệnh "Đi!" — không kéo dài như thanh huyền', hanzi: '骂', pinyin: 'mà', vi: 'mắng' },
      { id: 5, ten: 'Thanh nhẹ', kyhieu: 'a (không dấu)', caodo: 'ngắn, nhẹ', cach: 'Đọc lướt, ngắn và nhẹ, cao độ dựa theo âm tiết đứng trước', hanzi: '吗', pinyin: 'ma', vi: 'trợ từ nghi vấn' }
    ]);
    root.innerHTML =
      '<sd-inform class="d-block mb-16" color="info" title="Cùng một âm, khác thanh là khác nghĩa" ' +
        'description="Tiếng Trung phổ thông có 4 thanh điệu và thanh nhẹ. Người Việt quen thanh điệu nên học nhanh — chỉ cần chỉnh thanh 1 đủ cao và thanh 4 đủ dứt khoát."></sd-inform>' +
      t.html +
      '<sd-section class="mt-16 mb-16" title="Luyện 4 thanh với bài vè của Bài 1" subTitle="跟读绕口令 — giáo trình tr. 1–4">' +
        ex('妈种麻，我放马。', 'Mā zhòng má, wǒ fàng mǎ.', 'Mẹ trồng cây gai, tôi thả ngựa.', 1) +
        ex('马吃麻，妈骂马。', 'Mǎ chī má, mā mà mǎ.', 'Ngựa ăn cây gai, mẹ mắng ngựa.', 1) +
      '</sd-section>' +
      '<sd-section class="mb-16" title="Đặt dấu thanh ở đâu?">' +
        tip('Thứ tự ưu tiên: a → o, e → i, u, ü', 'Có a thì đặt trên a (hǎo, jiā). Không có a thì đặt trên o hoặc e (duō, xiè). Chỉ có i, u, ü thì đặt trên chữ đó (nǐ, shū, nǚ).') +
        tip('iu và ui: đặt trên chữ đứng sau', 'niú (đặt trên u), duì (đặt trên i). Chữ i mang dấu thanh thì bỏ dấu chấm: nǐ, duì.') +
        ex('好', 'hǎo', 'tốt', 1) + ex('多', 'duō', 'nhiều', 4) + ex('牛奶', 'niúnǎi', 'sữa bò', 6) + ex('对', 'duì', 'đúng', 3) +
      '</sd-section>' +
      '<sd-section class="mb-16" title="Biến điệu của thanh 3" subTitle="Phiên âm vẫn viết thanh 3, chỉ khi ĐỌC mới đổi">' +
        tip('Hai thanh 3 liền nhau: âm trước đọc thành thanh 2', '你好 viết nǐ hǎo, đọc "ní hǎo"; 可以 viết kěyǐ, đọc "kéyǐ"; 很好 đọc "hén hǎo".') +
        tip('Thanh 3 đứng trước thanh 1, 2, 4 và thanh nhẹ: chỉ đọc nửa thấp', 'Giọng đi xuống thấp rồi dừng, không vòng lên: 老师 lǎoshī, 女朋友 nǚpéngyou, 请问 qǐngwèn, 姐姐 jiějie.') +
        ex('你好', 'nǐ hǎo', 'xin chào', 1) + ex('可以', 'kěyǐ', 'có thể', 13) + ex('水果', 'shuǐguǒ', 'hoa quả', 10) + ex('老师', 'lǎoshī', 'thầy cô giáo', 1) +
      '</sd-section>' +
      '<sd-section class="mb-16" title="Biến điệu của 不 và 一" subTitle="Hai chữ đổi thanh theo âm tiết đứng sau">' +
        tip('不 bù → bú khi đứng trước thanh 4', 'Trước thanh 1, 2, 3 giữ nguyên bù (不忙 bù máng, 不好 bù hǎo); trước thanh 4 đọc bú (不是 bú shì, 不客气 bú kèqi, 不要 búyào).') +
        tip('一 yī → yí trước thanh 4; → yì trước thanh 1, 2, 3', 'yí: 一下 yíxià, 一半 yíbàn. yì: 一些 yìxiē, 一点儿 yìdiǎnr. Giữ nguyên yī khi đếm số, đứng cuối cụm hoặc là số thứ tự: 星期一 Xīngqīyī, 第一 dì-yī.') +
        ex('不是', 'bú shì', 'không phải', 3) + ex('不客气', 'bú kèqi', 'đừng khách sáo', 1) + ex('一下', 'yíxià', 'một chút', 13) + ex('一些', 'yìxiē', 'một số', 5) +
      '</sd-section>' +
      '<sd-section title="Thanh nhẹ hay gặp ở HSK 1">' +
        tip('Trợ từ và hậu tố', '的 de, 吗 ma, 呢 ne, 吧 ba, 了 le, 们 men, 子 zi (桌子, 孩子, 饺子) luôn đọc nhẹ.') +
        tip('Từ lặp và âm tiết thứ hai của nhiều từ', '爸爸 bàba, 妈妈 māma, 哥哥 gēge, 谢谢 xièxie; 朋友 péngyou, 喜欢 xǐhuan, 东西 dōngxi, 认识 rènshi, 便宜 piányi.') +
        ex('爸爸', 'bàba', 'bố', 4) + ex('朋友', 'péngyou', 'bạn bè', 9) + ex('喜欢', 'xǐhuan', 'thích', 5) + ex('你们', 'nǐmen', 'các bạn', 1) +
      '</sd-section>';
    t.mount();
  }

  /* ═════════ MẸO THEO BÀI ═════════ */
  var LESSON_TIPS = (window.HSK1_TIPS || {}).tips || [], LESSON_EXT = (window.HSK1_TIPS || {}).ext || {};
  function renderTips() {
    var general =
      '<sd-section class="mb-16" title="Mẹo học chung cho người Việt" subTitle="Áp dụng cho cả 15 bài">' +
        tip('Tận dụng âm Hán Việt', 'Rất nhiều từ đoán được nghĩa qua âm Hán Việt: 学生 học sinh, 老师 lão sư, 电话 điện thoại, 医院 y viện, 大学 đại học, 天气 thiên khí, 工作 công tác. Nhưng trật tự từ ghép có thể ngược: 朋友 "bằng hữu".') +
        tip('Học từ kèm thanh điệu ngay từ đầu', 'Đọc to mỗi từ 3 lần cùng thanh điệu, đừng học "chay" phiên âm. Sai thanh là sai từ: 买 mǎi (mua) khác 卖 mài (bán) — Bài 6 và Bài 13.') +
        tip('Nghe trước, nhìn sau', 'Ở tab Bài khoá: nghe cả bài một lượt, tắt phiên âm đọc theo chữ Hán, cuối cùng tắt cả nghĩa để tự dịch.') +
        tip('Lượng từ: thiếu thì dùng 个', 'Số + lượng từ + danh từ là bắt buộc (三个人, 一本书, 两杯茶). Chưa nhớ lượng từ riêng thì dùng 个 vẫn hiểu được.') +
        tip('Ôn ngắt quãng', 'Xem lại từ mới sau 1 ngày, 3 ngày, 7 ngày. Mỗi cuối tuần làm lại phần Luyện tập của 3 bài trong tuần.') +
        ex('买', 'mǎi', 'mua', 6) + ex('卖', 'mài', 'bán', 13) +
      '</sd-section>';
    root.innerHTML = general + LESSON_TIPS.map(function (L) {
      return '<sd-section class="mb-16" collapsible title="Bài ' + L[0] + ' · ' + esc(L[1]) + '">' +
        '<div sdHeaderRight><sd-button type="light" color="primary" size="sm" title="Mở Bài ' + L[0] + '" onclick="location.href=\'bai-' + pad(L[0]) + '.html\'"></sd-button></div>' +
        L[2].map(function (t) { return tip(t[0], t[1]); }).join('') +
        L[3].map(function (e) { return ex(e[0], e[1], e[2]); }).join('') +
        ((LESSON_EXT[L[0]] || []).length ? '<div class="border-bottom my-12"></div><div class="T14M mb-4">Mở rộng — ngoài HSK 1, cùng chủ đề</div>' +
          LESSON_EXT[L[0]].map(function (e) { return ex(e[0], e[1], e[2]); }).join('') : '') +
      '</sd-section>';
    }).join('');
  }

  ({ 'thanh-mau': renderInitials, 'van-mau': renderFinals, 'thanh-dieu': renderTones, 'meo-hoc': renderTips }[TOPIC] || function () {})();
})();
