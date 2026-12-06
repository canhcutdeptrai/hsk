const { EdgeTTS } = require('node-edge-tts');

const DEFAULT_VOICE = 'zh-CN-XiaoxiaoNeural';
const MAX_TEXT_LENGTH = 600;

function one(value) {
  return Array.isArray(value) ? value[0] : value;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const text = String(one(req.query.text) || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
  if (!text || text.length > MAX_TEXT_LENGTH || !/[\u3400-\u9fff]/u.test(text)) {
    return res.status(400).json({ error: `Text must contain Chinese characters and be at most ${MAX_TEXT_LENGTH} characters` });
  }

  const rawRate = Number(one(req.query.rate));
  const rate = Number.isFinite(rawRate) ? Math.min(1.2, Math.max(0.5, rawRate)) : 0.8;
  const ratePercent = Math.round((rate - 1) * 100);
  const rateValue = `${ratePercent >= 0 ? '+' : ''}${ratePercent}%`;
  const tts = new EdgeTTS({
    voice: DEFAULT_VOICE,
    lang: 'zh-CN',
    outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
    rate: rateValue,
    timeout: 14000
  });

  const chunks = [];
  try {
    for await (const chunk of tts.streamAudio(text)) {
      if (Buffer.isBuffer(chunk)) chunks.push(chunk);
    }
  } catch (error) {
    console.error('Edge TTS request failed:', error && error.message ? error.message : error);
    return res.status(502).json({ error: 'Online speech is temporarily unavailable' });
  }

  if (!chunks.length) {
    return res.status(502).json({ error: 'Online speech returned no audio' });
  }

  const audio = Buffer.concat(chunks);
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Content-Length', String(audio.length));
  res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
  res.setHeader('Vercel-CDN-Cache-Control', 'public, max-age=31536000, immutable');
  return res.status(200).send(audio);
};
