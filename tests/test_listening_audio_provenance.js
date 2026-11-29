'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const provenance = JSON.parse(fs.readFileSync(path.join(root, 'data', 'listening_audio_provenance.json'), 'utf8'));
const legacyManifest = JSON.parse(fs.readFileSync(path.join(root, 'data', 'listening_audio_manifest.json'), 'utf8'));

assert.strictEqual(provenance.schemaVersion, 2);
assert.strictEqual(provenance.status, 'all_human_audio_installed_and_rights_evidence_checked');
assert.strictEqual(provenance.summary.totalFiles, 91);
assert.deepStrictEqual(provenance.summary.byPart, { '1': 42, '2': 26, '3': 13, '4': 10 });
assert.strictEqual(provenance.summary.totalMiB, 53.59);
assert.strictEqual(provenance.summary.currentManifestEntries, 91);
assert.strictEqual(provenance.summary.humanRecordedFiles, 91);
assert.strictEqual(provenance.summary.neuralTtsFiles, 0);

for (const asset of provenance.assets) {
  assert.ok(asset.id && asset.part >= 1 && asset.part <= 4);
  assert.ok(asset.bytes > 0);
  assert.match(asset.sha256, /^[a-f0-9]{64}$/);
  assert.strictEqual(asset.recordingType, 'human_recording');
  assert.strictEqual(asset.humanRecorded, true, 'Replaced voice must be verified human-recorded');
  assert.strictEqual(asset.producer, 'Consenting adult voice performer');
  assert.strictEqual(asset.publicCommercialUseCleared, true);
  assert.strictEqual(asset.rightsStatus, 'cleared_by_supplied_signed_evidence');
  assert.strictEqual(asset.humanReplacementStatus, 'verified_and_installed');
  assert.ok(asset.url.startsWith('/audio/listening/'));
  const current = legacyManifest[asset.id];
  assert.ok(current, 'Audio manifest is missing ' + asset.id);
  assert.strictEqual(current.hash, asset.sha256);
  assert.strictEqual(current.bytes, asset.bytes);
  assert.strictEqual(current.recording_type, 'human_recording');
  assert.strictEqual(current.human_recorded, true);
}
assert.strictEqual(Object.keys(legacyManifest).length, 91);
assert.ok(provenance.humanRecordingRequirements.safetyRule.includes('adult voice performers'));

console.log(JSON.stringify({
  result: 'PASS',
  totalFiles: provenance.summary.totalFiles,
  byPart: provenance.summary.byPart,
  totalMiB: provenance.summary.totalMiB,
  currentManifestEntries: provenance.summary.currentManifestEntries,
  allAssetsVerifiedHumanRecordings: true,
  rightsEvidenceChecked: true
}, null, 2));
