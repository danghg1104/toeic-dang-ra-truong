const fs = require('fs');
const path = require('path');
const https = require('https');

const PINYIN_FILE_RE = /^[a-z\u00fc]{1,10}[1-5]\.mp3$/i;
const WORD_FILE_RE = /^(?:hsk\/)?cmn-[^\x00\\/:*?"<>|]{1,48}\.mp3$/i;

function resolveInside(baseDir, relPath) {
  const normalized = String(relPath || '').replace(/^\/+/, '');
  const candidate = path.resolve(baseDir, normalized);
  const baseResolved = path.resolve(baseDir);
  if (!candidate.startsWith(baseResolved + path.sep)) return null;
  return candidate;
}

function sendMp3File(req, res, filePath, corsHeaders) {
  const stat = fs.statSync(filePath);
  res.writeHead(200, {
    'Content-Type': 'audio/mpeg',
    'Content-Length': stat.size,
    'Cache-Control': 'public, max-age=86400',
    ...corsHeaders
  });
  fs.createReadStream(filePath).pipe(res);
}

function downloadAndServe(remoteUrl, cachePath, req, res, corsHeaders) {
  fs.mkdirSync(path.dirname(cachePath), { recursive: true });
  https.get(remoteUrl, { headers: { 'User-Agent': 'VieNT-U-HSK-Audio/1.0' } }, upstream => {
    if (upstream.statusCode !== 200) {
      upstream.resume();
      res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8', ...corsHeaders });
      res.end(JSON.stringify({ success: false, error: 'Audio not found upstream' }));
      return;
    }
    const tmpPath = `${cachePath}.tmp.${process.pid}.${Date.now()}`;
    const out = fs.createWriteStream(tmpPath);
    upstream.pipe(out);
    out.on('finish', () => {
      out.close(() => {
        try { fs.renameSync(tmpPath, cachePath); } catch (_) {}
        sendMp3File(req, res, fs.existsSync(cachePath) ? cachePath : tmpPath, corsHeaders);
      });
    });
    out.on('error', () => {
      try { fs.unlinkSync(tmpPath); } catch (_) {}
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'application/json; charset=UTF-8', ...corsHeaders });
        res.end(JSON.stringify({ success: false, error: 'Audio stream error' }));
      }
    });
  }).on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=UTF-8', ...corsHeaders });
      res.end(JSON.stringify({ success: false, error: 'Upstream connection failed' }));
    }
  });
}

function createHskMediaService({ dataDir, getCorsHeaders }) {
  const rawPinyinDir = path.join(dataDir, 'hsk_raw', 'audio', 'mp3-chinese-pinyin', 'mp3');
  const rawCmnDir = path.join(dataDir, 'hsk_raw', 'audio', 'audio-cmn-64k', '64k');
  const rawKrmanikAudioDir = path.join(dataDir, 'hsk_raw', 'vocab', 'HSK-3.0-krmanik', 'New HSK (2025)', 'Audio');
  const cachePinyinDir = path.join(dataDir, '.media_cache', 'hsk_pinyin');
  const cacheWordDir = path.join(dataDir, '.media_cache', 'hsk_words');
  const corsFn = typeof getCorsHeaders === 'function' ? getCorsHeaders : () => ({});

  function handleHskMediaRequest(req, res, reqPath) {
    if (req.method !== 'GET') return false;
    const corsHeaders = corsFn(req);

    if (reqPath === '/api/hsk/meta') {
      const metaPath = path.join(dataDir, 'hsk', 'meta.json');
      if (!fs.existsSync(metaPath)) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8', ...corsHeaders });
        res.end(JSON.stringify({ success: false, error: 'HSK meta not compiled' }));
        return true;
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'public, max-age=3600', ...corsHeaders });
      fs.createReadStream(metaPath).pipe(res);
      return true;
    }

    if (reqPath.startsWith('/api/hsk/audio/pinyin/')) {
      const file = reqPath.slice('/api/hsk/audio/pinyin/'.length);
      if (!PINYIN_FILE_RE.test(file)) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...corsHeaders });
        res.end(JSON.stringify({ success: false, error: 'Invalid pinyin audio key' }));
        return true;
      }
      const cleanName = file.toLowerCase().replace(/\u00fc/g, 'v');
      const localPath = resolveInside(rawPinyinDir, cleanName);
      if (localPath && fs.existsSync(localPath)) {
        sendMp3File(req, res, localPath, corsHeaders);
        return true;
      }
      const cachePath = resolveInside(cachePinyinDir, cleanName);
      if (cachePath && fs.existsSync(cachePath)) {
        sendMp3File(req, res, cachePath, corsHeaders);
        return true;
      }
      if (!cachePath) return true;
      const upstreamUrl = `https://raw.githubusercontent.com/davinfifield/mp3-chinese-pinyin-sound/master/mp3/${encodeURIComponent(cleanName)}`;
      downloadAndServe(upstreamUrl, cachePath, req, res, corsHeaders);
      return true;
    }

    if (reqPath.startsWith('/api/hsk/audio/word/')) {
      const rel = reqPath.slice('/api/hsk/audio/word/'.length);
      if (!WORD_FILE_RE.test(rel)) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...corsHeaders });
        res.end(JSON.stringify({ success: false, error: 'Invalid HSK word audio key' }));
        return true;
      }
      const baseName = path.posix.basename(rel);
      for (const candidate of [
        resolveInside(rawCmnDir, rel),
        resolveInside(rawKrmanikAudioDir, baseName),
        resolveInside(cacheWordDir, rel)
      ]) {
        if (candidate && fs.existsSync(candidate)) {
          sendMp3File(req, res, candidate, corsHeaders);
          return true;
        }
      }
      const cachePath = resolveInside(cacheWordDir, rel);
      if (!cachePath) return true;
      const encodedRel = rel.split('/').map(encodeURIComponent).join('/');
      const upstreamUrl = `https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/${encodedRel}`;
      downloadAndServe(upstreamUrl, cachePath, req, res, corsHeaders);
      return true;
    }

    return false;
  }

  return { handleHskMediaRequest };
}

module.exports = { createHskMediaService };
