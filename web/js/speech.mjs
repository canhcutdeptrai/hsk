/* Phát âm: Edge TTS qua CDN, Web Speech API làm dự phòng. */
import { ICON, esc, save, store } from './core.mjs';

const TTS_VOICE_KEY = 'hsk1-tts-voice';
const hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

let zhVoice = null;
let voicesLoaded = false;
let speechRun = 0;
let speechButton = null;
let speechStartTimer = 0;
let speechFailTimer = 0;
let speechProblem = '';
let onlineAudio = null;
let onlineTTSDisabled = false;

function chineseVoices() {
  if (!hasTTS) return [];
  return (window.speechSynthesis.getVoices() || [])
    .filter(function (voice) { return /^(zh|cmn)(?:[-_]|$)/i.test(voice.lang); })
    .sort(function (a, b) {
      function score(voice) {
        return (/^zh[-_](CN|Hans)/i.test(voice.lang) ? 100 : 0) +
          (voice.localService ? 10 : 0) +
          (voice.default ? 1 : 0);
      }
      return score(b) - score(a) || a.name.localeCompare(b.name);
    });
}

function preferredVoiceURI() {
  return store(TTS_VOICE_KEY, '');
}

function voiceOptions() {
  const selected = preferredVoiceURI();
  let options = '<option value=""' + (selected ? '' : ' selected') + '>Tự động · Quan thoại zh-CN</option>';
  chineseVoices().forEach(function (voice) {
    options += '<option value="' + esc(voice.voiceURI) + '"' + (voice.voiceURI === selected ? ' selected' : '') + '>' +
      esc(voice.name + ' · ' + voice.lang + (voice.localService ? ' · trên máy' : '')) + '</option>';
  });
  return options;
}

function speechWarningText() {
  if (speechProblem) return speechProblem;
  if (onlineTTSDisabled && !hasTTS) {
    return 'Dịch vụ đọc online chưa khả dụng và trình duyệt này không hỗ trợ giọng đọc dự phòng.';
  }
  if (voicesLoaded && !zhVoice) {
    return 'Chưa tìm thấy giọng tiếng Trung đã cài. Trình duyệt vẫn sẽ thử giọng zh-CN mặc định; nếu chưa nghe được, hãy cài giọng Quan thoại trong cài đặt ngôn ngữ hoặc trợ năng của máy.';
  }
  return '';
}

function ttsNeedsHelp() {
  return Boolean(speechProblem) || (onlineTTSDisabled && (!hasTTS || (voicesLoaded && !zhVoice)));
}

function updateSpeechUI() {
  const needsHelp = ttsNeedsHelp();
  document.querySelectorAll('[data-tts-warning]').forEach(function (element) {
    element.hidden = !needsHelp;
    const detail = element.querySelector('[data-tts-message]');
    if (detail) detail.textContent = speechWarningText();
  });
  document.querySelectorAll('[data-tts-voice]').forEach(function (select) {
    select.innerHTML = voiceOptions();
  });
}

function pickVoice() {
  if (!hasTTS) return;
  const voices = window.speechSynthesis.getVoices() || [];
  voicesLoaded = voices.length > 0;
  const preferred = preferredVoiceURI();
  const candidates = chineseVoices();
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

export function stopSpeech() {
  speechRun++;
  clearSpeechTimers();
  if (onlineAudio) {
    onlineAudio.pause();
    onlineAudio.removeAttribute('src');
    onlineAudio.load();
    onlineAudio = null;
  }
  if (hasTTS) window.speechSynthesis.cancel();
  document.querySelectorAll('.speaking').forEach(function (element) { element.classList.remove('speaking'); });
  speechButton = null;
}

function speechParts(text) {
  const source = String(text || '').replace(/\s+/g, ' ').trim();
  if (!source) return [];
  const sentences = source.match(/[^。！？!?；;]+[。！？!?；;]?/g) || [source];
  const parts = [];
  let current = '';
  sentences.forEach(function (sentence) {
    if (current && current.length + sentence.length > 72) {
      parts.push(current);
      current = '';
    }
    current += sentence;
  });
  if (current) parts.push(current);
  return parts;
}

function showSpeechWarning(detail) {
  if (detail) speechProblem = detail;
  const app = document.getElementById('app');
  const area = app.querySelector('#word-dialog[open] #word-dialog-content') || app;
  let message = area.querySelector('[data-tts-warning]');
  if (!message) {
    area.insertAdjacentHTML('afterbegin', ttsWarning());
    message = area.querySelector('[data-tts-warning]');
  }
  updateSpeechUI();
  message.hidden = false;
}

function speakWithBrowser(parts, rate, run) {
  if (!hasTTS) {
    speechProblem = 'Dịch vụ đọc online chưa khả dụng và trình duyệt này không hỗ trợ giọng đọc dự phòng.';
    finishSpeech(run);
    showSpeechWarning(speechProblem);
    return;
  }
  let index = 0;
  function next() {
    if (run !== speechRun) return;
    if (index >= parts.length) {
      finishSpeech(run);
      return;
    }
    let started = false;
    const utterance = new window.SpeechSynthesisUtterance(parts[index++]);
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
  let failed = false;
  const src = '/api/tts?text=' + encodeURIComponent(text) + '&rate=' + encodeURIComponent(rate || 0.8);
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
  const started = onlineAudio.play();
  if (started && started.catch) started.catch(fallback);
}

export function say(text, rate, button) {
  if (!text) return;
  const run = ++speechRun;
  clearSpeechTimers();
  if (onlineAudio) {
    onlineAudio.pause();
    onlineAudio = null;
  }
  if (hasTTS) window.speechSynthesis.cancel();
  document.querySelectorAll('.speaking').forEach(function (element) { element.classList.remove('speaking'); });
  speechButton = button || null;
  if (speechButton) speechButton.classList.add('speaking');
  speechProblem = '';
  updateSpeechUI();
  if (!onlineTTSDisabled && location.protocol !== 'file:') speakOnline(text, rate, run);
  else speakWithBrowser(speechParts(text), rate, run);
}

export function changeVoice(value) {
  stopSpeech();
  speechProblem = '';
  if (value) save(TTS_VOICE_KEY, value);
  else {
    try {
      localStorage.removeItem(TTS_VOICE_KEY);
    } catch (error) {
      /* Dùng giọng tự động trong phiên hiện tại. */
    }
  }
  pickVoice();
}

export function sayBtn(text, label) {
  const accessibleLabel = label || 'Nghe phát âm';
  return '<button type="button" class="say" title="' + esc(accessibleLabel) + '" aria-label="' + esc(accessibleLabel) + '" data-say="' + esc(text) + '">' + ICON.say + '</button>';
}

export function ttsWarning() {
  return '<div class="notice warning" role="status" data-tts-warning' + (ttsNeedsHelp() ? '' : ' hidden') + '><strong>Chưa phát được tiếng Trung</strong>' +
    '<span data-tts-message>' + esc(speechWarningText()) + '</span></div>' +
    (hasTTS ? '<details class="fold voice-settings"><summary>Cài đặt giọng đọc</summary><div class="voice-tools">' +
      '<label>Giọng Quan thoại<select data-tts-voice>' + voiceOptions() + '</select></label>' +
      '<button type="button" class="btn light sm" data-test-voice>' + ICON.say + 'Nghe thử</button></div>' +
      '<p class="small muted">Ứng dụng ưu tiên giọng Quan thoại online có cache. Giọng zh-CN trên thiết bị được dùng khi mất mạng hoặc dịch vụ online chưa được cấu hình.</p></details>' : '');
}

if (hasTTS) {
  pickVoice();
  if (window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && window.speechSynthesis.paused) window.speechSynthesis.resume();
  });
}
