const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.mjs': 'text/javascript; charset=UTF-8',
  '.wasm': 'application/wasm',
  '.css': 'text/css; charset=UTF-8',
  '.map': 'application/json; charset=UTF-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.txt': 'text/plain; charset=UTF-8',
  '.xml': 'application/xml; charset=UTF-8'
};

function isAllowedOrigin(origin, req) {
  if (!origin) return true;
  if (req?.headers?.host) {
    const proto = req.headers['x-forwarded-proto'] || (req.socket && req.socket.encrypted ? 'https' : 'http');
    try {
      if (new URL(origin).origin === new URL(`${proto}://${req.headers.host}`).origin) return true;
    } catch (e) {}
  }
  if (origin === 'null') return false;
  const configuredOrigins = [
    process.env.APP_ORIGIN,
    process.env.APP_URL,
    process.env.RENDER_EXTERNAL_URL,
    'https://vient-u.onrender.com',
    'capacitor://localhost',
    'ionic://localhost'
  ].filter(Boolean);
  try {
    const target = new URL(origin).origin;
    if (configuredOrigins.some(value => {
      try { return new URL(value).origin === target; } catch (e) { return false; }
    })) return true;
    const parsed = new URL(origin);
    return ['http:', 'https:'].includes(parsed.protocol) &&
      ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname);
  } catch (e) {
    return false;
  }
}

function getCorsHeaders(req) {
  const origin = req.headers.origin;
  const headers = {
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Device-Id, Authorization, X-Requested-With'
  };
  if (origin && isAllowedOrigin(origin, req)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Credentials'] = 'true';
  }
  return headers;
}

function isPrivateStaticPath(requestPath) {
  if (typeof requestPath !== 'string' || requestPath.includes('\0') || requestPath.includes('\\')) return true;
  const parts = requestPath.split('/').filter(Boolean);
  const lower = parts.map(part => part.toLowerCase());
  if (lower.some(part => part.startsWith('.'))) return true;

  const blockedSegments = new Set([
    'node_modules', 'data_backup_pre_auth', 'tests', 'scripts', 'lib', 'src',
    'certs', 'android', 'www', 'scratch', 'docs', 'deploy', 'recordings',
    'reports_p4_screenshots', '_checkpoint_pre_dictionary_upgrade',
    '_checkpoint_pre_sidebar_toggle', '_checkpoint_pre_ui_revamp'
  ]);
  if (lower.some(part => blockedSegments.has(part))) return true;

  const dataSegmentIndex = lower.indexOf('data');
  if (dataSegmentIndex >= 0) {
    // Default-deny data anywhere in a URL path. Only root /data assets explicitly
    // consumed by the browser are public; /public/data and other nested data paths stay private.
    if (dataSegmentIndex !== 0) return true;
    const dataPath = lower.slice(1);
    const publicRootDataFiles = new Set(['dictionary_lexicon.json', 'dictionary_lemmas.json', 'ca_dao_tuc_ngu_vi_en.json', 'announcements.json']);
    const publicDataDirectories = new Set(['ocr_lang', 'ets2026', 'dailydictation', 'thpt', 'hsk']);
    if (dataPath.length === 0) return true;
    if (dataPath.length === 1 && publicRootDataFiles.has(dataPath[0])) return false;
    if (!publicDataDirectories.has(dataPath[0])) return true;
    if (dataPath[0] === 'ocr_lang') {
      if (dataPath.length !== 2) return true;
      return !/^(?:eng|vie)\.traineddata\.gz$/i.test(dataPath[1]);
    }
    if (dataPath[0] === 'ets2026' || dataPath[0] === 'dailydictation') {
      if (dataPath.length !== 2) return true;
      return !dataPath[1].endsWith('.json');
    }
    if (dataPath[0] === 'thpt') {
      if (dataPath.length === 2) return !dataPath[1].endsWith('.json');
      if (dataPath.length === 3 && (dataPath[1] === 'exams' || dataPath[1] === 'drills')) {
        return !dataPath[2].endsWith('.json');
      }
      if (dataPath[0] === 'hsk') {
      return dataPath.length !== 2 || !dataPath[1].endsWith('.json');
    }
    return true;
    }
    if (dataPath[0] === 'hsk') {
      return dataPath.length !== 2 || !dataPath[1].endsWith('.json');
    }
    return true;
  }

  const blockedRootJs = new Set([
    'js/reading-practice-database.js'
  ]);
  if (blockedRootJs.has(lower.join('/'))) return true;

  const publicRootFiles = new Set([
    'index.html', 'manifest.json', 'sw.js', 'favicon.ico', 'app.ico',
    'robots.txt', 'sitemap.xml',
    'icon-192.png', 'icon-512.png', 'icon-maskable-512.png',
    'icon-totoro-192.png', 'icon-totoro-512.png',
    'icon-totoro-maskable-512.png', 'casio_cam_sender.html',
    'preview_casio_3d.html', 'preview_diy_device_3d.html'
  ]);
  if (parts.length === 1 && path.extname(parts[0]) && !publicRootFiles.has(lower[0])) return true;
  return false;
}

function createStaticServer({ publicDir }) {
  const staticAssetCache = new Map();

  function serveStatic(req, res, rawReqPath) {
    let reqPath = rawReqPath;

    // Trang Chính sách Quyền riêng tư & Xóa tài khoản công khai (phục vụ chuẩn kiểm duyệt Google Play / CH Play)
    if (reqPath === '/privacy' || reqPath === '/privacy-policy' || reqPath === '/delete-account') {
      const isDeletePage = reqPath === '/delete-account';
      const title = isDeletePage
        ? 'Yêu cầu Xóa tài khoản & Dữ liệu — VieNT-U'
        : 'Chính sách Quyền riêng tư & Bảo vệ Dữ liệu — VieNT-U';
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=UTF-8',
        'Cache-Control': 'no-cache, must-revalidate',
        ...getCorsHeaders(req)
      });
      res.end(`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:32px auto;padding:0 18px;line-height:1.65;color:#1e293b}h1{font-size:1.5rem;color:#0f172a}h2{font-size:1.1rem;margin-top:1.5rem;color:#1d4ed8}.box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px 18px;margin:16px 0}a{color:#2563eb}</style></head><body><h1>${title}</h1><p><strong>Ứng dụng:</strong> Tôi Đi Đâu Đó — Luyện thi TOEIC &amp; VSTEP (<code>com.danghg1104.cungdang</code>)<br><strong>Nhà phát triển / Liên hệ:</strong> <a href="mailto:danghg1104@gmail.com">danghg1104@gmail.com</a></p><h2>1. Dữ liệu chúng tôi thu thập</h2><p>Ứng dụng chỉ thu thập và lưu trữ thông tin cần thiết để đồng bộ tiến độ học tập đa thiết bị: tên hiển thị, địa chỉ email tài khoản (nếu đăng ký hoặc đăng nhập), mục tiêu điểm số, lịch sử bài tập, bài thi thử TOEIC và ghi chú từ vựng do người dùng tạo. Chế độ Khách lưu dữ liệu cục bộ trên thiết bị và không yêu cầu thông tin cá nhân.</p><h2>2. Mục đích sử dụng &amp; Bảo mật dữ liệu</h2><p>Mọi dữ liệu truyền giữa ứng dụng và máy chủ đều được mã hóa qua HTTPS. Mật khẩu được băm an toàn (scrypt + salt). Chúng tôi <strong>không</strong> bán, không chia sẻ dữ liệu cá nhân cho bên thứ ba hoặc mạng quảng cáo.</p><h2>3. Xóa tài khoản &amp; Dữ liệu vĩnh viễn (Account &amp; Data Deletion)</h2><div class="box"><p><strong>Cách 1 — Xóa trực tiếp trong ứng dụng / website:</strong> Mở ứng dụng <em>Tôi Đi Đâu Đó</em> → đăng nhập → vào mục <strong>Cài đặt &amp; Tài khoản</strong> → chọn <strong>"Xóa vĩnh viễn tài khoản &amp; Toàn bộ dữ liệu"</strong>. Hồ sơ, lịch sử làm bài và dữ liệu đồng bộ trên máy chủ sẽ bị xóa ngay lập tức và không thể khôi phục.</p><p><strong>Cách 2 — Yêu cầu qua Email:</strong> Gửi email tới <a href="mailto:danghg1104@gmail.com?subject=Yeu%20cau%20xoa%20tai%20khoan%20com.danghg1104.cungdang">danghg1104@gmail.com</a> kèm địa chỉ email đã đăng ký; yêu cầu xóa tài khoản sẽ được xử lý hoàn tất trong vòng tối đa 7 ngày.</p></div><h2>4. Tuyên bố độc lập học liệu</h2><p>TOEIC® là nhãn hiệu đã đăng ký của ETS. Ứng dụng là công cụ luyện tập cá nhân độc lập, không đại diện hay liên kết với ETS hoặc IIG Việt Nam.</p><p><a href="/">← Quay lại ứng dụng</a> · <a href="/privacy">Chính sách Quyền riêng tư</a> · <a href="/delete-account">Hướng dẫn Xóa tài khoản</a></p></body></html>`);
      return;
    }

    if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

    // Do not expose private project files or user data through the static-file handler.
    if (isPrivateStaticPath(reqPath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('404 Not Found');
      return;
    }

    const requestedRelativePath = reqPath.replace(/^\/+/, '');
    const resolveInsidePublicRoot = candidate => {
      const resolved = path.resolve(candidate);
      const relative = path.relative(publicDir, resolved);
      if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return null;
      try {
        const realPath = fs.realpathSync(resolved);
        const realRelative = path.relative(publicDir, realPath);
        return realRelative.startsWith('..') || path.isAbsolute(realRelative) ? null : realPath;
      } catch (e) {
        return resolved;
      }
    };

    let filePath = resolveInsidePublicRoot(path.resolve(publicDir, requestedRelativePath));
    const publicPath = resolveInsidePublicRoot(path.resolve(publicDir, 'public', requestedRelativePath));
    if (!filePath || !publicPath) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('404 Not Found');
      return;
    }
    if (fs.existsSync(publicPath) && fs.statSync(publicPath).isFile()) {
      filePath = publicPath;
    }

    // Support nested SPA asset URLs while preserving the private-path deny rules above.
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      const staticFolderMatch = reqPath.match(/\/(js|css|assets|data|public|vendor|audio|partials)\/(.+)$/i);
      if (staticFolderMatch) {
        const candidatePath = resolveInsidePublicRoot(path.resolve(publicDir, staticFolderMatch[1], staticFolderMatch[2]));
        if (candidatePath && fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
          filePath = candidatePath;
        }
      } else {
        const baseName = path.basename(reqPath);
        if (['favicon.ico', 'manifest.json', 'icon-192.png', 'icon-512.png', 'app.ico', 'sw.js'].includes(baseName)) {
          const candidatePath = resolveInsidePublicRoot(path.resolve(publicDir, baseName));
          if (candidatePath && fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
            filePath = candidatePath;
          }
        }
      }
    }

    const finalRelativePath = path.relative(publicDir, filePath);
    if (finalRelativePath.startsWith('..') || path.isAbsolute(finalRelativePath) || isPrivateStaticPath('/' + finalRelativePath.replace(/\\/g, '/'))) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('404 Not Found');
      return;
    }

    const reqExt = path.extname(reqPath).toLowerCase();
    const isStaticAssetReq = (reqExt && reqExt !== '.html') || reqPath.startsWith('/partials/');

    fs.stat(filePath, (err, stats) => {
      if (err || !stats.isFile()) {
        // Nếu là yêu cầu file tĩnh mà không tồn tại, trả về 404 (KHÔNG trả về index.html gây lỗi MIME / SyntaxError)
        if (isStaticAssetReq) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
          res.end('404 Not Found');
          return;
        }

        // Ngược lại, đây là SPA route (như /vocabulary/contracts/study, /lo-trinh, etc.), trả về index.html
        filePath = path.join(publicDir, 'index.html');
        stats = fs.existsSync(filePath) ? fs.statSync(filePath) : null;
        if (!stats) {
          res.writeHead(404);
          res.end('404 Not Found');
          return;
        }
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const normalizedAssetPath = finalRelativePath.replace(/\\/g, '/');
      const isPartialHtml = ext === '.html' && normalizedAssetPath.startsWith('partials/');
      const isHtml = ext === '.html' && !isPartialHtml;
      const isOptimizedMascotAsset = /(?:^|\/)assets\/mascot\/(?:may_avatar|may_reading|may_listening|may_guide|may_trophy|may_explorer)\.png$/i.test(normalizedAssetPath);
      const isIconOrManifest = filePath.includes('icon') || ext === '.ico' || filePath.includes('manifest.json');
      const hasVersionQuery = /[?&]v=/.test(req.url || '');
      const isImmutableAsset = (hasVersionQuery && (ext === '.js' || ext === '.mjs' || ext === '.css' || isPartialHtml))
        || ((ext === '.woff2' || ext === '.woff') && normalizedAssetPath.includes('assets/fonts/'));
      const isNoCache = isHtml || ext === '.js' || ext === '.mjs' || ext === '.json' || ext === '.css' || isIconOrManifest || isOptimizedMascotAsset || normalizedAssetPath.includes('audio/listening/kokoro/') || normalizedAssetPath.includes('audio/hsk/');
      const isWasm = ext === '.wasm';
      const cacheControlHeader = isWasm
        ? 'no-store'
        : isImmutableAsset
          ? 'public, max-age=31536000, immutable'
          : (isHtml || isNoCache)
            ? 'no-cache, must-revalidate'
            : 'public, max-age=86400, stale-while-revalidate=604800';
      const rawClientId = isHtml ? (process.env.GOOGLE_CLIENT_ID || '').trim() : '';

      // ETag dựa trên mtime và size để hỗ trợ 304 Not Modified (siêu tiết kiệm băng thông)
      const etag = `W/"${stats.size}-${stats.mtimeMs.toString(36)}${rawClientId ? '-' + rawClientId.length : ''}"`;
      const clientEtag = req.headers['if-none-match'];

      // 1. Phản hồi 304 Not Modified ngay lập tức nếu client đã có bản mới nhất
      if ((clientEtag && clientEtag === etag) || req.headers['if-none-match'] === etag) {
        res.writeHead(304, {
          'ETag': etag,
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': cacheControlHeader
        });
        res.end();
        return;
      }

      // 1b. Hỗ trợ HTTP 206 Partial Content cho Audio/Media (Bắt buộc cho iOS Safari & tua âm thanh mượt mà)
      const isMedia = ext === '.mp3' || ext === '.wav' || ext === '.ogg' || ext === '.mp4';
      const rangeHeader = req.headers.range;

      if (isMedia && rangeHeader) {
        const parts = rangeHeader.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
        if (!isNaN(start) && start <= stats.size - 1) {
          const chunksize = (end - start) + 1;
          const fileStream = fs.createReadStream(filePath, { start, end });
          res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${stats.size}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunksize,
            'Content-Type': contentType,
            'Access-Control-Allow-Origin': '*'
          });
          fileStream.pipe(res);
          return;
        }
      }

      // 2. Kiểm tra bộ đệm bộ nhớ (In-memory Cache) + nén Brotli/Gzip
      const acceptEncoding = (req.headers['accept-encoding'] || '').toLowerCase();
      const compressable = /text|javascript|json|xml|svg/i.test(contentType);
      const supportsBrotli = typeof zlib.brotliCompressSync === 'function' && acceptEncoding.includes('br');
      const supportsGzip = acceptEncoding.includes('gzip');
      const encoding = compressable ? (supportsBrotli ? 'br' : (supportsGzip ? 'gzip' : 'raw')) : 'raw';
      const cacheKey = `${filePath}:${stats.mtimeMs}:${encoding}:${rawClientId}`;

      const sendStaticBuffer = (outContent, activeEncoding) => {
        const headers = {
          'Content-Type': contentType,
          'ETag': etag,
          'Accept-Ranges': 'bytes',
          'Access-Control-Allow-Origin': '*',
          'Service-Worker-Allowed': '/',
          'Cache-Control': cacheControlHeader
        };
        if (compressable) headers['Vary'] = 'Accept-Encoding';
        if (activeEncoding && activeEncoding !== 'raw') {
          headers['Content-Encoding'] = activeEncoding;
        }
        res.writeHead(200, headers);
        res.end(outContent);
      };

      const cacheAndSend = (outContent, activeEncoding) => {
        if (outContent.length < 5 * 1024 * 1024) {
          if (staticAssetCache.size > 300) {
            const firstKey = staticAssetCache.keys().next().value;
            staticAssetCache.delete(firstKey);
          }
          staticAssetCache.set(cacheKey, { buffer: outContent, encoding: activeEncoding });
        }
        sendStaticBuffer(outContent, activeEncoding);
      };

      if (staticAssetCache.has(cacheKey)) {
        const cached = staticAssetCache.get(cacheKey);
        sendStaticBuffer(cached.buffer, cached.encoding);
        return;
      }

      const readAndServeRawOrCompress = () => {
        fs.readFile(filePath, (readErr, content) => {
          if (readErr) {
            res.writeHead(500);
            res.end('500 Server Error');
            return;
          }

          let outContent = content;
          if (isHtml) {
            let htmlStr = content.toString('utf8');
            const injection = `<script>window.googleAuthClientId = ${JSON.stringify(rawClientId)};</script>`;
            htmlStr = htmlStr.replace('</head>', `${injection}\n</head>`);
            if (rawClientId) {
              htmlStr = htmlStr.replace('id="googleSignInSectionLogin" class="hidden"', 'id="googleSignInSectionLogin"');
              htmlStr = htmlStr.replace('id="googleSignInSectionRegister" class="hidden"', 'id="googleSignInSectionRegister"');
            }
            outContent = Buffer.from(htmlStr, 'utf8');
          }

          let activeEncoding = 'raw';
          if (encoding !== 'raw' && outContent.length > 512) {
            try {
              if (encoding === 'br') {
                outContent = zlib.brotliCompressSync(outContent, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } });
                activeEncoding = 'br';
              } else {
                outContent = zlib.gzipSync(outContent, { level: 6 });
                activeEncoding = 'gzip';
              }
            } catch (gzErr) {
              activeEncoding = 'raw';
            }
          }

          cacheAndSend(outContent, activeEncoding);
        });
      };

      if (!isHtml && encoding === 'br') {
        const brPath = `${filePath}.br`;
        fs.stat(brPath, (brStatErr, brStats) => {
          if (!brStatErr && brStats.isFile() && brStats.mtimeMs >= stats.mtimeMs - 50) {
            return fs.readFile(brPath, (brReadErr, brBuf) => {
              if (brReadErr) return readAndServeRawOrCompress();
              cacheAndSend(brBuf, 'br');
            });
          }
          readAndServeRawOrCompress();
        });
        return;
      }

      readAndServeRawOrCompress();
    });
  }

  return {
    MIME_TYPES,
    isAllowedOrigin,
    getCorsHeaders,
    isPrivateStaticPath,
    serveStatic
  };
}

module.exports = {
  MIME_TYPES,
  isAllowedOrigin,
  getCorsHeaders,
  isPrivateStaticPath,
  createStaticServer
};
