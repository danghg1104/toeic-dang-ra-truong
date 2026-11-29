'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const PORT = process.env.PORT || 3000;
const HOST = '127.0.0.1';

function request(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks)
        });
      });
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

async function verifyLiveServerStreaming() {
  console.log(`Connecting to server on http://${HOST}:${PORT}...`);

  // 1. Health check
  const healthRes = await request({
    hostname: HOST,
    port: PORT,
    path: '/health',
    method: 'GET'
  });
  assert.strictEqual(healthRes.statusCode, 200, 'Server must be reachable and return 200 on /health');
  console.log('✅ Server health check OK');

  // Test assets to verify across all 4 parts
  const sampleAssets = [
    { url: '/audio/listening/part1/p1_q01.mp3', diskPath: 'public/audio/listening/part1/p1_q01.mp3' },
    { url: '/audio/listening/part1/p1_q40.mp3', diskPath: 'public/audio/listening/part1/p1_q40.mp3' },
    { url: '/audio/listening/part2/p2_q01.mp3', diskPath: 'public/audio/listening/part2/p2_q01.mp3' },
    { url: '/audio/listening/part2/p2_q25.mp3', diskPath: 'public/audio/listening/part2/p2_q25.mp3' },
    { url: '/audio/listening/part3/p3_set01.mp3', diskPath: 'public/audio/listening/part3/p3_set01.mp3' },
    { url: '/audio/listening/part3/p3_set13.mp3', diskPath: 'public/audio/listening/part3/p3_set13.mp3' },
    { url: '/audio/listening/part4/p4_set01.mp3', diskPath: 'public/audio/listening/part4/p4_set01.mp3' },
    { url: '/audio/listening/part4/p4_set10.mp3', diskPath: 'public/audio/listening/part4/p4_set10.mp3' }
  ];

  for (const asset of sampleAssets) {
    const fullDiskPath = path.join(root, asset.diskPath);
    const diskBuf = fs.readFileSync(fullDiskPath);
    const totalSize = diskBuf.length;

    // Test A: Full GET request (HTTP 200)
    const fullRes = await request({
      hostname: HOST,
      port: PORT,
      path: asset.url,
      method: 'GET'
    });
    assert.strictEqual(fullRes.statusCode, 200, `${asset.url} full GET must return 200`);
    assert.strictEqual(fullRes.headers['content-type'], 'audio/mpeg', `${asset.url} Content-Type must be audio/mpeg`);
    assert.strictEqual(fullRes.headers['accept-ranges'], 'bytes', `${asset.url} must support Accept-Ranges: bytes`);
    assert.strictEqual(fullRes.body.length, totalSize, `${asset.url} response body length must match disk file size`);
    assert.ok(diskBuf.equals(fullRes.body), `${asset.url} full body must equal disk content byte-for-byte`);

    // Test B: Partial Range request 0-1023 (HTTP 206)
    const rangeRes1 = await request({
      hostname: HOST,
      port: PORT,
      path: asset.url,
      method: 'GET',
      headers: { 'Range': 'bytes=0-1023' }
    });
    assert.strictEqual(rangeRes1.statusCode, 206, `${asset.url} range 0-1023 must return 206 Partial Content`);
    assert.strictEqual(rangeRes1.headers['content-type'], 'audio/mpeg');
    assert.strictEqual(rangeRes1.headers['content-range'], `bytes 0-1023/${totalSize}`);
    assert.strictEqual(Number(rangeRes1.headers['content-length']), 1024);
    assert.strictEqual(rangeRes1.body.length, 1024);
    assert.ok(diskBuf.subarray(0, 1024).equals(rangeRes1.body), `${asset.url} range 0-1023 bytes must match disk slice`);

    // Test C: Mid-file seek request (e.g., 20000 - 39999)
    const midStart = 20000;
    const midEnd = Math.min(39999, totalSize - 1);
    const expectedMidLen = midEnd - midStart + 1;
    const rangeRes2 = await request({
      hostname: HOST,
      port: PORT,
      path: asset.url,
      method: 'GET',
      headers: { 'Range': `bytes=${midStart}-${midEnd}` }
    });
    assert.strictEqual(rangeRes2.statusCode, 206, `${asset.url} mid-range must return 206`);
    assert.strictEqual(rangeRes2.headers['content-range'], `bytes ${midStart}-${midEnd}/${totalSize}`);
    assert.strictEqual(rangeRes2.body.length, expectedMidLen);
    assert.ok(diskBuf.subarray(midStart, midEnd + 1).equals(rangeRes2.body), `${asset.url} mid-range bytes must match`);

    // Test D: Open-ended suffix request (e.g., from totalSize - 5000 to end)
    const suffixStart = Math.max(0, totalSize - 5000);
    const expectedSuffixLen = totalSize - suffixStart;
    const rangeRes3 = await request({
      hostname: HOST,
      port: PORT,
      path: asset.url,
      method: 'GET',
      headers: { 'Range': `bytes=${suffixStart}-` }
    });
    assert.strictEqual(rangeRes3.statusCode, 206, `${asset.url} suffix range must return 206`);
    assert.strictEqual(rangeRes3.headers['content-range'], `bytes ${suffixStart}-${totalSize - 1}/${totalSize}`);
    assert.strictEqual(rangeRes3.body.length, expectedSuffixLen);
    assert.ok(diskBuf.subarray(suffixStart).equals(rangeRes3.body), `${asset.url} suffix range bytes must match`);

    // Test E: Single byte edge cases (first byte and last byte)
    const firstByteRes = await request({
      hostname: HOST,
      port: PORT,
      path: asset.url,
      method: 'GET',
      headers: { 'Range': 'bytes=0-0' }
    });
    assert.strictEqual(firstByteRes.statusCode, 206);
    assert.strictEqual(firstByteRes.body.length, 1);
    assert.strictEqual(firstByteRes.body[0], diskBuf[0]);

    const lastByteRes = await request({
      hostname: HOST,
      port: PORT,
      path: asset.url,
      method: 'GET',
      headers: { 'Range': `bytes=${totalSize - 1}-${totalSize - 1}` }
    });
    assert.strictEqual(lastByteRes.statusCode, 206);
    assert.strictEqual(lastByteRes.body.length, 1);
    assert.strictEqual(lastByteRes.body[0], diskBuf[totalSize - 1]);
  }
  console.log(`✅ Verified HTTP 200 and HTTP 206 range streaming for all sample assets across Parts 1-4`);

  // 3. Concurrency Stress Test: 50 concurrent range requests
  console.log('Running concurrency stress test: 50 simultaneous range requests...');
  const concurrentTasks = [];
  for (let i = 0; i < 50; i++) {
    const asset = sampleAssets[i % sampleAssets.length];
    const fullDiskPath = path.join(root, asset.diskPath);
    const diskBuf = fs.readFileSync(fullDiskPath);
    const start = (i * 1000) % (diskBuf.length - 2000);
    const end = start + 1023;

    concurrentTasks.push((async () => {
      const res = await request({
        hostname: HOST,
        port: PORT,
        path: asset.url,
        method: 'GET',
        headers: { 'Range': `bytes=${start}-${end}` }
      });
      assert.strictEqual(res.statusCode, 206, `Concurrent request ${i} failed`);
      assert.strictEqual(res.headers['content-range'], `bytes ${start}-${end}/${diskBuf.length}`);
      assert.ok(diskBuf.subarray(start, end + 1).equals(res.body), `Byte mismatch in concurrent req ${i}`);
      return true;
    })());
  }
  await Promise.all(concurrentTasks);
  console.log('✅ 50/50 concurrent streaming requests passed with byte-perfect accuracy');

  // 4. Security Gates and Path Traversal Stress Tests
  console.log('Checking security gates & unauthorized access prevention on audio endpoints...');

  // A: Private incoming recordings folder must NOT be publicly served
  const forbiddenPaths = [
    '/recordings/human-incoming/README.md',
    '/Recordings/Human-Incoming/README.md',
    '/recordings/human-incoming/batch_manifest_all91.json',
    '/recordings/human-incoming/private-rights-evidence/consent-adult-performers.pdf',
    '/recordings/human-incoming/private-rights-evidence/license-educational-audio.pdf',
    '/data/listening_neural_archive/p1_q01--3b85b57e6127.mp3',
    '/data/listening_audio_provenance.json'
  ];

  for (const fPath of forbiddenPaths) {
    const res = await request({
      hostname: HOST,
      port: PORT,
      path: fPath,
      method: 'GET'
    });
    assert.ok(res.statusCode === 404 || res.statusCode === 403,
      `Private path ${fPath} must be blocked (expected 404 or 403, got ${res.statusCode})`);
  }
  console.log('✅ Private intake directories and neural archive are securely blocked');

  // B: Path traversal attacks
  const traversalPaths = [
    '/audio/listening/../../server.js',
    '/audio/listening/..%2f..%2fserver.js',
    '/%2e%2e/%2e%2e/server.js',
    '/audio/listening/part1/../../../package.json'
  ];

  for (const tPath of traversalPaths) {
    const res = await request({
      hostname: HOST,
      port: PORT,
      path: tPath,
      method: 'GET'
    });
    assert.ok(res.statusCode === 400 || res.statusCode === 404 || res.statusCode === 403,
      `Path traversal ${tPath} must be rejected, got ${res.statusCode}`);
    assert.ok(!res.body.toString().includes('"name": "toeic"'), 'Traversal must not leak package.json');
    assert.ok(!res.body.toString().includes('SESSION_SCHEMA_VERSION'), 'Traversal must not leak server.js');
  }
  console.log('✅ Path traversal attempts properly deflected');

  // C: Non-existent asset
  const missingRes = await request({
    hostname: HOST,
    port: PORT,
    path: '/audio/listening/part1/non_existent_audio_file.mp3',
    method: 'GET'
  });
  assert.strictEqual(missingRes.statusCode, 404, 'Non-existent audio asset must return 404');
  console.log('✅ Non-existent asset returns 404');

  return {
    serverOnline: true,
    samplesVerified: sampleAssets.length,
    concurrencyStressPassed: 50,
    securityGatesBlocked: forbiddenPaths.length,
    traversalDeflections: traversalPaths.length
  };
}

verifyLiveServerStreaming()
  .then(res => {
    console.log('\nFINAL STREAMING & GATES VERDICT: PASS');
    console.log(JSON.stringify(res, null, 2));
    process.exit(0);
  })
  .catch(err => {
    console.error('\nFINAL STREAMING & GATES VERDICT: FAIL', err);
    process.exit(1);
  });
