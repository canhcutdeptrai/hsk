const DEFAULT_VOICE = 'zh-CN-XiaoxiaoNeural';
const MAX_TEXT_LENGTH = 600;

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function one(value) {
  return Array.isArray(value) ? value[0] : value;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region || !/^[a-z0-9-]+$/i.test(region)) {
    return res.status(503).json({ error: 'Online speech is not configured' });
  }

  const text = String(one(req.query.text) || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
  if (!text || text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({ error: `Text must contain 1-${MAX_TEXT_LENGTH} characters` });
  }

  const rawRate = Number(one(req.query.rate));
  const rate = Number.isFinite(rawRate) ? Math.min(1.2, Math.max(0.5, rawRate)) : 0.8;
  const ratePercent = Math.round((rate - 1) * 100);
  const configuredVoice = process.env.AZURE_SPEECH_VOICE || DEFAULT_VOICE;
  const voice = /^[a-z0-9:.-]+$/i.test(configuredVoice) ? configuredVoice : DEFAULT_VOICE;
  const ssml = `<speak version="1.0" xml:lang="zh-CN"><voice name="${voice}"><prosody rate="${ratePercent}%">${escapeXml(text)}</prosody></voice></speak>`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  let response;
  try {
    response = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'hsk-learning-site'
      },
      body: ssml,
      signal: controller.signal
    });
  } catch (error) {
    console.error('Azure Speech request failed:', error && error.message ? error.message : error);
    return res.status(502).json({ error: 'Speech service is unavailable' });
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 300);
    console.error('Azure Speech rejected request:', response.status, detail);
    return res.status(502).json({ error: 'Speech service rejected the request' });
  }

  const audio = Buffer.from(await response.arrayBuffer());
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Content-Length', String(audio.length));
  res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
  res.setHeader('Vercel-CDN-Cache-Control', 'public, max-age=31536000, immutable');
  if (req.method === 'HEAD') return res.status(200).end();
  return res.status(200).send(audio);
};
