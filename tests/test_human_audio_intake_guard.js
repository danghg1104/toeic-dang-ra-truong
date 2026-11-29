'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const intake = path.join(root, 'recordings', 'human-incoming');
const examplePath = path.join(intake, 'manifest.example.json');
const validatorPath = path.join(root, 'scripts', 'validate_human_audio_batch.js');
const provenance = JSON.parse(fs.readFileSync(path.join(root, 'data', 'listening_audio_provenance.json'), 'utf8'));
const template = JSON.parse(fs.readFileSync(examplePath, 'utf8'));

assert.ok(fs.existsSync(validatorPath));
assert.strictEqual(template.schemaVersion, 1);
assert.strictEqual(template.recordings[0].performerAdultConfirmed, false, 'Template must not imply adult verification has already happened');
assert.strictEqual(template.recordings[0].licenseGrant.commercialEducationalUse, false, 'Template must not imply commercial rights have already been granted');
assert.strictEqual(template.recordings[0].licenseGrant.websiteAndMobileAppDistribution, false);
assert.strictEqual(template.recordings[0].licenseGrant.editingAndMastering, false);
assert.strictEqual(template.recordings[0].licenseGrant.redistribution, false);
assert.ok(!fs.existsSync(path.join(intake, 'manifest.json')), 'No unverified human batch may be present by default');

const validation = spawnSync(process.execPath, [validatorPath], {
  cwd: root,
  encoding: 'utf8',
  timeout: 15000
});
assert.strictEqual(validation.status, 1, 'Intake validator must refuse to run without a real batch manifest');
assert.ok((validation.stderr || '').includes('Human recording manifest not found'));

assert.strictEqual(provenance.summary.humanRecordedFiles, 91);
assert.strictEqual(provenance.summary.neuralTtsFiles, 0);
assert.ok(provenance.assets.every(asset => asset.humanRecorded === true));
assert.ok(provenance.assets.every(asset => asset.rightsStatus === 'cleared_by_supplied_signed_evidence'));

console.log(JSON.stringify({
  result: 'PASS',
  validatorAvailable: true,
  missingHumanBatchRejected: true,
  rightsTemplateDefaultsToUnapproved: true,
  allAssetsVerifiedHumanRecordings: true,
  currentHumanRecordings: 91,
  currentNeuralTtsFiles: 0
}, null, 2));
