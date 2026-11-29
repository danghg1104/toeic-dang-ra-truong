'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const incomingRoot = path.join(projectRoot, 'recordings', 'human-incoming');
const provenancePath = path.join(projectRoot, 'data', 'listening_audio_provenance.json');
const manifestPath = path.join(projectRoot, 'data', 'listening_audio_manifest.json');
const commit = process.argv.includes('--commit');
const manifestArg = process.argv.find(arg => arg.startsWith('--manifest='));
const inputManifestPath = manifestArg
  ? path.resolve(projectRoot, manifestArg.slice('--manifest='.length))
  : path.join(incomingRoot, 'manifest.json');

function fail(message) {
  throw new Error(message);
}
function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}
function resolveInside(root, relativePath, label) {
  if (typeof relativePath !== 'string' || !relativePath.trim()) fail(label + ' is required');
  const resolved = path.resolve(root, relativePath);
  const relative = path.relative(root, resolved);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) fail(label + ' must stay inside the intake directory');
  return resolved;
}
function validDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}
function validateEvidence(root, record, pathField, hashField, label) {
  const filePath = resolveInside(root, record[pathField], label + ' file');
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) fail(label + ' evidence file is missing for ' + record.assetId);
  const actual = sha256(filePath);
  if (!/^[a-f0-9]{64}$/i.test(String(record[hashField] || '')) || actual !== record[hashField].toLowerCase()) {
    fail(label + ' evidence SHA-256 mismatch for ' + record.assetId);
  }
  return { filePath, sha256: actual };
}
function assertMp3(filePath, assetId) {
  const stat = fs.statSync(filePath);
  if (stat.size < 2048) fail('MP3 is too small or empty: ' + assetId);
  const bytes = fs.readFileSync(filePath);
  const isId3 = bytes.length >= 10 && bytes.subarray(0, 3).toString('ascii') === 'ID3';
  let hasFrameSync = false;
  for (let i = 0; i < Math.min(bytes.length - 1, 4096); i++) {
    if (bytes[i] === 0xff && (bytes[i + 1] & 0xe0) === 0xe0) {
      hasFrameSync = true;
      break;
    }
  }
  if (!isId3 && !hasFrameSync) fail('File does not look like an MP3 stream: ' + assetId);

  const ffprobe = process.env.FFPROBE_PATH || 'ffprobe';
  const probe = spawnSync(ffprobe, [
    '-v', 'error',
    '-select_streams', 'a:0',
    '-show_entries', 'stream=codec_name,sample_rate,channels',
    '-of', 'json',
    filePath
  ], { encoding: 'utf8', windowsHide: true, timeout: 15000 });

  if (!probe.error && probe.status === 0) {
    let parsed;
    try { parsed = JSON.parse(probe.stdout || '{}'); }
    catch (_) { fail('ffprobe returned invalid metadata for ' + assetId); }
    const stream = (parsed.streams || [])[0];
    if (!stream || stream.codec_name !== 'mp3') fail('Audio codec must be MP3: ' + assetId);
    return {
      bytes: stat.size,
      sha256: sha256(filePath),
      codec: stream.codec_name,
      sampleRate: Number(stream.sample_rate || 0),
      channels: Number(stream.channels || 0)
    };
  }

  // The MP3 signature check remains available when ffprobe is not installed.
  return { bytes: stat.size, sha256: sha256(filePath), codec: 'mp3_signature_checked', sampleRate: null, channels: null };
}

function validateRecord(record, index, provenance, seenIds) {
  if (!record || typeof record !== 'object') fail('Record #' + (index + 1) + ' is not an object');
  const assetId = String(record.assetId || '').trim();
  if (!assetId || !/^[a-z0-9][a-z0-9_-]{2,80}$/i.test(assetId)) fail('Record #' + (index + 1) + ' has an invalid assetId');
  if (seenIds.has(assetId)) fail('Duplicate assetId: ' + assetId);
  seenIds.add(assetId);

  const target = provenance.assets.find(asset => asset.id === assetId);
  if (!target) fail('Unknown Listening assetId: ' + assetId);
  if (Number(record.part) !== target.part) fail('Part number mismatch for ' + assetId);
  if (record.performerAdultConfirmed !== true) fail('Only verified adult performers may be accepted: ' + assetId);
  if (!String(record.performerAlias || '').trim()) fail('performerAlias is required for ' + assetId);
  if (!validDate(record.recordedAt)) fail('recordedAt must use YYYY-MM-DD for ' + assetId);
  if (!String(record.scriptVersion || '').trim()) fail('scriptVersion is required for ' + assetId);

  const grant = record.licenseGrant || {};
  const requiredGrants = [
    'websiteAndMobileAppDistribution',
    'commercialEducationalUse',
    'editingAndMastering',
    'redistribution'
  ];
  for (const key of requiredGrants) {
    if (grant[key] !== true) fail('Missing explicit license grant "' + key + '" for ' + assetId);
  }
  if (!String(grant.territory || '').trim()) fail('License territory is required for ' + assetId);
  if (!String(grant.term || '').trim()) fail('License term is required for ' + assetId);
  if (!validDate(grant.signedAt)) fail('licenseGrant.signedAt must use YYYY-MM-DD for ' + assetId);

  const audioFile = resolveInside(incomingRoot, record.file, 'Audio file');
  if (!fs.existsSync(audioFile) || !fs.statSync(audioFile).isFile()) fail('Audio file is missing for ' + assetId);
  const audio = assertMp3(audioFile, assetId);
  if (String(record.sha256 || '').toLowerCase() !== audio.sha256) fail('Audio SHA-256 mismatch for ' + assetId);

  const consent = validateEvidence(incomingRoot, record, 'consentEvidenceFile', 'consentEvidenceSha256', 'Consent');
  const license = validateEvidence(incomingRoot, record, 'licenseEvidenceFile', 'licenseEvidenceSha256', 'License');

  return {
    assetId,
    part: target.part,
    sourceFile: audioFile,
    audio,
    performerAlias: String(record.performerAlias).trim(),
    recordedAt: record.recordedAt,
    scriptVersion: String(record.scriptVersion).trim(),
    grant: {
      ...grant,
      signedAt: grant.signedAt
    },
    consentEvidence: { file: path.relative(projectRoot, consent.filePath).split(path.sep).join('/'), sha256: consent.sha256 },
    licenseEvidence: { file: path.relative(projectRoot, license.filePath).split(path.sep).join('/'), sha256: license.sha256 }
  };
}

function commitValidatedBatch(validated, provenance, legacyManifest) {
  const archiveRoot = path.join(projectRoot, 'data', 'listening_neural_archive');
  fs.mkdirSync(archiveRoot, { recursive: true });

  for (const record of validated) {
    const target = provenance.assets.find(asset => asset.id === record.assetId);
    const destination = path.join(projectRoot, 'public', 'audio', 'listening', 'part' + record.part, record.assetId + '.mp3');
    if (!fs.existsSync(destination)) fail('Target audio asset disappeared before commit: ' + record.assetId);

    const neuralBackup = path.join(archiveRoot, record.assetId + '--' + target.sha256.slice(0, 12) + '.mp3');
    if (!fs.existsSync(neuralBackup)) fs.copyFileSync(destination, neuralBackup);

    const temp = destination + '.human-import.tmp';
    fs.copyFileSync(record.sourceFile, temp);
    if (sha256(temp) !== record.audio.sha256) {
      fs.rmSync(temp, { force: true });
      fail('Copied human audio hash mismatch for ' + record.assetId);
    }
    fs.renameSync(temp, destination);

    target.bytes = record.audio.bytes;
    target.sha256 = record.audio.sha256;
    target.recordingType = 'human_recording';
    target.humanRecorded = true;
    target.producer = 'Consenting adult voice performer';
    target.voiceNames = [];
    target.voiceMetadataSource = 'verified_human_recording_batch';
    target.rightsStatus = 'cleared_by_supplied_signed_evidence';
    target.publicCommercialUseCleared = true;
    target.humanReplacementStatus = 'verified_and_installed';
    target.performerAlias = record.performerAlias;
    target.recordedAt = record.recordedAt;
    target.scriptVersion = record.scriptVersion;
    target.consentEvidence = record.consentEvidence;
    target.licenseEvidence = record.licenseEvidence;
    target.licenseGrant = record.grant;
    target.neuralBackup = path.relative(projectRoot, neuralBackup).split(path.sep).join('/');

    legacyManifest[record.assetId] = {
      id: record.assetId,
      part: record.part,
      audio_url: target.url,
      bytes: record.audio.bytes,
      hash: record.audio.sha256,
      recording_type: 'human_recording',
      updated_at: new Date().toISOString()
    };
  }

  provenance.generatedAt = new Date().toISOString();
  provenance.status = provenance.assets.every(asset => asset.humanRecorded === true)
    ? 'all_human_audio_installed_and_rights_evidence_checked'
    : 'mixed_audio_neural_tts_and_verified_human_recordings';
  provenance.summary.humanRecordedFiles = provenance.assets.filter(asset => asset.humanRecorded === true).length;
  provenance.summary.neuralTtsFiles = provenance.assets.filter(asset => asset.recordingType === 'neural_tts').length;
  fs.writeFileSync(provenancePath, JSON.stringify(provenance, null, 2) + '\n', 'utf8');
  fs.writeFileSync(manifestPath, JSON.stringify(legacyManifest, null, 2) + '\n', 'utf8');
}

function main() {
  if (!fs.existsSync(inputManifestPath)) {
    fail('Human recording manifest not found. Start from recordings/human-incoming/manifest.example.json, then provide actual adult-performer recordings and signed rights evidence.');
  }
  if (!fs.existsSync(provenancePath)) fail('Audio provenance audit is missing. Run scripts/audit_listening_audio_provenance.js first.');

  const incoming = JSON.parse(fs.readFileSync(inputManifestPath, 'utf8'));
  if (incoming.schemaVersion !== 1 || !Array.isArray(incoming.recordings) || incoming.recordings.length === 0) {
    fail('Manifest must contain schemaVersion: 1 and a non-empty recordings array.');
  }
  const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'));
  const legacyManifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
  const seenIds = new Set();
  const validated = incoming.recordings.map((record, index) => validateRecord(record, index, provenance, seenIds));

  if (commit) {
    commitValidatedBatch(validated, provenance, legacyManifest);
  }

  console.log(JSON.stringify({
    result: 'PASS',
    mode: commit ? 'committed' : 'dry-run',
    validatedFiles: validated.length,
    assets: validated.map(record => ({ assetId: record.assetId, part: record.part, bytes: record.audio.bytes, codec: record.audio.codec })),
    writtenFiles: commit,
    note: commit
      ? 'Verified human recordings installed; neural versions backed up under private data/listening_neural_archive.'
      : 'Validation only. Re-run with --commit after reviewing the report to replace the matching audio files.'
  }, null, 2));
}

try {
  main();
} catch (error) {
  console.error('HUMAN_AUDIO_BATCH_REJECTED:', error.message);
  process.exitCode = 1;
}
