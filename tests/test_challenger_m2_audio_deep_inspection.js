'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const publicDir = path.join(root, 'public', 'audio', 'listening');
const mirrorDir1 = path.join(root, 'audio', 'listening');
const mirrorDir2 = path.join(root, 'www', 'audio', 'listening');
const mirrorDir3 = path.join(root, 'android', 'app', 'src', 'main', 'assets', 'public', 'audio', 'listening');
const provenanceFile = path.join(root, 'data', 'listening_audio_provenance.json');
const manifestFile = path.join(root, 'data', 'listening_audio_manifest.json');
const databaseFile = path.join(root, 'data', 'listening_database_v2.json');
const bundleFile = path.join(root, 'js', 'listening-data-v2.js');

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

// MPEG Audio Frame Header parser
function parseMp3Frames(buffer, maxFramesToCheck = 20) {
  let offset = 0;
  // Skip ID3v2 tag if present
  if (buffer.length >= 10 && buffer.subarray(0, 3).toString('ascii') === 'ID3') {
    const tagSize = ((buffer[6] & 0x7F) << 21) |
                    ((buffer[7] & 0x7F) << 14) |
                    ((buffer[8] & 0x7F) << 7) |
                    (buffer[9] & 0x7F);
    offset = 10 + tagSize;
  }

  const bitratesV1L3 = [
    0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0
  ];
  const sampleRatesV1 = [44100, 48000, 32000, 0];

  let frameCount = 0;
  let firstHeaderInfo = null;

  while (offset < buffer.length - 4 && frameCount < maxFramesToCheck) {
    // Check sync word (11 bits set: 0xFF followed by 0xE0 mask)
    if (buffer[offset] === 0xFF && (buffer[offset + 1] & 0xE0) === 0xE0) {
      const b1 = buffer[offset + 1];
      const b2 = buffer[offset + 2];
      const b3 = buffer[offset + 3];

      const mpegVersion = (b1 >> 3) & 0x03; // 3 = MPEG-1
      const layer = (b1 >> 1) & 0x03;       // 1 = Layer III
      const protection = b1 & 0x01;

      const bitrateIdx = (b2 >> 4) & 0x0F;
      const sampleRateIdx = (b2 >> 2) & 0x03;
      const padding = (b2 >> 1) & 0x01;
      const channelMode = (b3 >> 6) & 0x03; // 0=Stereo, 1=Joint, 2=Dual, 3=Mono

      if (mpegVersion === 3 && layer === 1 && bitrateIdx > 0 && bitrateIdx < 15 && sampleRateIdx < 3) {
        const bitrate = bitratesV1L3[bitrateIdx] * 1000;
        const sampleRate = sampleRatesV1[sampleRateIdx];
        const frameLength = Math.floor((144 * bitrate) / sampleRate) + padding;

        if (frameLength > 0 && offset + frameLength <= buffer.length) {
          if (!firstHeaderInfo) {
            firstHeaderInfo = {
              mpegVersion: 'MPEG-1',
              layer: 'Layer III',
              bitrateKbps: bitratesV1L3[bitrateIdx],
              sampleRate,
              channelMode: ['Stereo', 'Joint Stereo', 'Dual Channel', 'Single Channel (Mono)'][channelMode],
              padding: padding === 1
            };
          }
          frameCount++;
          offset += frameLength;
          continue;
        }
      }
    }
    offset++;
  }

  return {
    valid: frameCount >= Math.min(5, maxFramesToCheck),
    frameCount,
    headerInfo: firstHeaderInfo
  };
}

function runDeepInspection() {
  console.log('--- STARTING DEEP MP3 INSPECTION ---');
  assert.ok(fs.existsSync(publicDir), 'public/audio/listening directory must exist');
  assert.ok(fs.existsSync(provenanceFile), 'provenance file must exist');
  assert.ok(fs.existsSync(manifestFile), 'manifest file must exist');

  const provenance = JSON.parse(fs.readFileSync(provenanceFile, 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
  const provMap = new Map();
  if (Array.isArray(provenance.assets)) {
    for (const a of provenance.assets) provMap.set(a.id, a);
  }

  const parts = ['part1', 'part2', 'part3', 'part4'];
  const expectedCounts = { part1: 42, part2: 26, part3: 13, part4: 10 };
  let totalInspected = 0;
  let totalBytes = 0;
  const inspectedFiles = [];

  for (const part of parts) {
    const partPath = path.join(publicDir, part);
    assert.ok(fs.existsSync(partPath), `Part folder ${part} must exist`);
    const files = fs.readdirSync(partPath).filter(f => f.endsWith('.mp3'));
    console.log(`Checking ${part}: found ${files.length} MP3 files (expected ${expectedCounts[part]})`);
    assert.strictEqual(files.length, expectedCounts[part], `Mismatch in file count for ${part}`);

    for (const file of files) {
      totalInspected++;
      const fullPath = path.join(partPath, file);
      const buf = fs.readFileSync(fullPath);
      totalBytes += buf.length;

      // 1. File size check
      assert.ok(buf.length > 5000, `File ${file} in ${part} is suspiciously small: ${buf.length} bytes`);

      // 2. MP3 Frame sync verification
      const frameAnalysis = parseMp3Frames(buf, 15);
      assert.ok(frameAnalysis.valid, `File ${file} failed MP3 frame sync check: parsed ${frameAnalysis.frameCount} frames`);
      assert.ok(frameAnalysis.headerInfo, `File ${file} has no valid MPEG header info`);
      assert.strictEqual(frameAnalysis.headerInfo.sampleRate, 44100, `File ${file} sample rate expected 44100, got ${frameAnalysis.headerInfo.sampleRate}`);

      // 3. Hash computation and catalog validation
      const fileSha = sha256(buf);
      const relPath = `audio/listening/${part}/${file}`;
      const assetId = path.basename(file, '.mp3');

      // Check provenance entry
      const provEntry = provMap.get(assetId);
      assert.ok(provEntry, `Missing provenance entry for asset ${assetId}`);
      assert.strictEqual(provEntry.humanRecorded, true, `Asset ${assetId} must be humanRecorded: true`);
      assert.strictEqual(provEntry.sha256, fileSha, `SHA-256 mismatch in provenance for ${assetId}`);
      assert.strictEqual(provEntry.bytes, buf.length, `Byte size mismatch in provenance for ${assetId}`);

      // 4. Verify identical mirror files across www, audio, and android
      const mirrorPaths = [
        path.join(mirrorDir1, part, file),
        path.join(mirrorDir2, part, file),
        path.join(mirrorDir3, part, file)
      ];

      for (const mPath of mirrorPaths) {
        assert.ok(fs.existsSync(mPath), `Mirror file missing: ${mPath}`);
        const mBuf = fs.readFileSync(mPath);
        assert.strictEqual(mBuf.length, buf.length, `Mirror byte size mismatch: ${mPath}`);
        const mSha = sha256(mBuf);
        assert.strictEqual(mSha, fileSha, `Mirror SHA mismatch: ${mPath}`);
      }

      inspectedFiles.push({
        id: assetId,
        part,
        file,
        bytes: buf.length,
        bitrateKbps: frameAnalysis.headerInfo.bitrateKbps,
        channelMode: frameAnalysis.headerInfo.channelMode,
        sha256: fileSha
      });
    }
  }

  // 5. Check neural archive backup integrity
  const archiveDir = path.join(root, 'data', 'listening_neural_archive');
  assert.ok(fs.existsSync(archiveDir), 'Neural archive folder must exist');
  const archivedFiles = fs.readdirSync(archiveDir).filter(f => f.endsWith('.mp3'));
  console.log(`Neural archive backup contains ${archivedFiles.length} files`);
  assert.strictEqual(archivedFiles.length, 91, 'Neural archive backup must contain exactly 91 files');

  // 6. Check question bank sync (data/listening_database_v2.json & js/listening-data-v2.js)
  assert.ok(fs.existsSync(databaseFile), 'listening_database_v2.json must exist');
  const dbData = JSON.parse(fs.readFileSync(databaseFile, 'utf8'));
  assert.ok(dbData.part1 && dbData.part2 && dbData.part3 && dbData.part4, 'All parts must exist in DB');

  assert.ok(fs.existsSync(bundleFile), 'listening-data-v2.js must exist');
  const bundleContent = fs.readFileSync(bundleFile, 'utf8');
  assert.ok(bundleContent.includes('ListeningDatabaseV2'), 'Bundle must declare ListeningDatabaseV2');

  console.log('--- ALL 91 FILES VALIDATED SUCCESSFULLY ---');
  console.log(`Total Files Inspected: ${totalInspected}`);
  console.log(`Total Bytes: ${totalBytes} (${(totalBytes / 1024 / 1024).toFixed(2)} MiB)`);
  console.log(`Sample file info (Part 1):`, inspectedFiles[0]);
  console.log(`Sample file info (Part 3):`, inspectedFiles[68]);

  return {
    totalInspected,
    totalBytes,
    totalMiB: Number((totalBytes / 1024 / 1024).toFixed(2)),
    allFramesValid: true,
    allMirrorsIdentical: true,
    allProvenanceMatched: true,
    neuralArchiveIntact: true
  };
}

try {
  const result = runDeepInspection();
  console.log('RESULT: PASS\n' + JSON.stringify(result, null, 2));
  process.exit(0);
} catch (err) {
  console.error('RESULT: FAIL\n', err);
  process.exit(1);
}
