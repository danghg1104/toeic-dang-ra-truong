'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');
const audioRoot = path.join(root, 'public', 'audio', 'listening');
const reportPath = path.join(root, 'data', 'listening_audio_integrity_report.json');

const ffmpegBin = path.join(
  process.env.LOCALAPPDATA || '',
  'Microsoft', 'WinGet', 'Packages',
  'Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe',
  'ffmpeg-9.0.2-full_build', 'bin'
);
const ffprobe = process.env.FFPROBE_PATH || path.join(ffmpegBin, 'ffprobe.exe');
const ffmpeg = process.env.FFMPEG_PATH || path.join(ffmpegBin, 'ffmpeg.exe');

const ffprobeCheck = spawnSync(ffprobe, ['-version'], { encoding: 'utf8', windowsHide: true, timeout: 5000 });
const ffmpegCheck = spawnSync(ffmpeg, ['-version'], { encoding: 'utf8', windowsHide: true, timeout: 5000 });
if (ffprobeCheck.error || ffprobeCheck.status !== 0 || ffmpegCheck.error || ffmpegCheck.status !== 0) {
  console.log(JSON.stringify({
    result: 'SKIPPED',
    reason: 'FFmpeg/FFprobe are not installed or are not accessible at the configured paths.',
    alternative: 'Run node tests/test_listening_audio_browser_integrity.js to verify all assets in Microsoft Edge.',
    ffprobePath: ffprobe,
    ffmpegPath: ffmpeg
  }, null, 2));
  process.exit(0);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : (entry.isFile() && /\.mp3$/i.test(entry.name) ? [full] : []);
  });
}
function run(exe, args, label) {
  const result = spawnSync(exe, args, { encoding: 'utf8', windowsHide: true, timeout: 30000, maxBuffer: 2 * 1024 * 1024 });
  if (result.error) throw new Error(label + ': ' + result.error.message);
  if (result.status !== 0) throw new Error(label + ': ' + (result.stderr || 'exit code ' + result.status).trim());
  return result;
}

const files = walk(audioRoot);
if (files.length !== 91) throw new Error('Expected 91 Listening MP3 files; found ' + files.length);
const results = [];
const failures = [];

for (const filePath of files) {
  const relative = path.relative(root, filePath).split(path.sep).join('/');
  const id = path.basename(filePath, '.mp3');
  try {
    const probe = run(ffprobe, [
      '-v','error',
      '-show_entries','format=format_name,duration,bit_rate,size',
      '-show_entries','stream=codec_name,sample_rate,channels',
      '-of','json',
      filePath
    ], 'ffprobe ' + id);
    const parsed = JSON.parse(probe.stdout || '{}');
    const stream = (parsed.streams || []).find(item => item.codec_type === 'audio' || item.codec_name === 'mp3') || (parsed.streams || [])[0];
    const format = parsed.format || {};
    if (!stream || stream.codec_name !== 'mp3') throw new Error('Audio stream is not MP3');
    const duration = Number(format.duration || 0);
    if (!(duration > 0.5 && duration < 600)) throw new Error('Unexpected audio duration: ' + duration);
    const bytes = fs.statSync(filePath).size;
    const sha256 = crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');

    // Decode the entire file to a null sink. ffprobe alone does not detect every corrupt frame.
    run(ffmpeg, ['-v','error','-i',filePath,'-f','null','-'], 'ffmpeg decode ' + id);

    results.push({
      id,
      path: relative,
      bytes,
      durationSeconds: Number(duration.toFixed(3)),
      sampleRate: Number(stream.sample_rate || 0),
      channels: Number(stream.channels || 0),
      sha256,
      decodesFully: true
    });
  } catch (error) {
    failures.push({ id, path: relative, error: error.message });
  }
}

const totalBytes = results.reduce((sum, item) => sum + item.bytes, 0);
const report = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  result: failures.length === 0 ? 'PASS' : 'FAIL',
  summary: {
    filesFound: files.length,
    filesDecoded: results.length,
    failedFiles: failures.length,
    totalBytes,
    totalMiB: Number((totalBytes / 1024 / 1024).toFixed(2)),
    totalDurationSeconds: Number(results.reduce((sum, item) => sum + item.durationSeconds, 0).toFixed(3)),
    sampleRates: [...new Set(results.map(item => item.sampleRate))].sort((a,b)=>a-b),
    channelCounts: [...new Set(results.map(item => item.channels))].sort((a,b)=>a-b)
  },
  failures,
  assets: results
};

fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({
  result: report.result,
  report: path.relative(root, reportPath),
  ...report.summary,
  failures: failures.slice(0, 10)
}, null, 2));
if (failures.length) process.exitCode = 1;
