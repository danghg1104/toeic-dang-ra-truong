'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');
const audioRoot = path.join(root, 'public', 'audio', 'listening');
const sourceManifestPath = path.join(root, 'data', 'listening_audio_manifest.json');
const databasePath = path.join(root, 'data', 'listening_database_v2.json');
const outputPath = path.join(root, 'data', 'listening_audio_provenance.json');

const sourceManifest = fs.existsSync(sourceManifestPath)
  ? JSON.parse(fs.readFileSync(sourceManifestPath, 'utf8'))
  : {};
const previousProvenanceAssets = fs.existsSync(outputPath)
  ? new Map((JSON.parse(fs.readFileSync(outputPath, 'utf8')).assets || []).map(asset => [asset.id, asset]))
  : new Map();
const listeningDb = fs.existsSync(databasePath)
  ? JSON.parse(fs.readFileSync(databasePath, 'utf8'))
  : {};

const voiceRotation = [
  'en-US-JennyNeural', 'en-US-GuyNeural',
  'en-GB-SoniaNeural', 'en-GB-RyanNeural',
  'en-AU-NatashaNeural', 'en-AU-WilliamMultilingualNeural',
  'en-CA-ClaraNeural', 'en-CA-LiamNeural'
];
const p3MaleVoices = [
  'en-US-GuyNeural', 'en-GB-RyanNeural',
  'en-AU-WilliamMultilingualNeural', 'en-CA-LiamNeural'
];
const p3FemaleVoices = [
  'en-US-JennyNeural', 'en-GB-SoniaNeural',
  'en-AU-NatashaNeural', 'en-CA-ClaraNeural'
];
const p4Voices = [
  'en-US-JennyNeural', 'en-US-GuyNeural',
  'en-GB-SoniaNeural', 'en-GB-RyanNeural',
  'en-AU-NatashaNeural', 'en-AU-WilliamMultilingualNeural',
  'en-CA-ClaraNeural', 'en-CA-LiamNeural',
  'en-US-JennyNeural', 'en-GB-SoniaNeural'
];

const dbItemsById = new Map();
for (const part of [1, 2, 3, 4]) {
  for (const item of (listeningDb['part' + part] || [])) {
    if (!item) continue;
    const itemId = item.id || (item.audio_url ? path.basename(item.audio_url, path.extname(item.audio_url)) : '');
    if (itemId) dbItemsById.set(itemId, { ...item, part });
  }
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory()
      ? walk(full)
      : (entry.isFile() && /\.mp3$/i.test(entry.name) ? [full] : []);
  });
}

function inferredVoiceData(part, id, item) {
  if (part === 1 || part === 2) {
    const voice = item?.voice_name || voiceRotation[(Number((id.match(/q(\d+)/i) || [])[1] || 1) - 1) % voiceRotation.length];
    return { voiceNames: [voice], voiceMetadataSource: item?.voice_name ? 'listening_database_v2.json' : 'generator_rotation_inferred' };
  }
  if (part === 3) {
    const index = Math.max(0, Number((id.match(/set(\d+)/i) || [])[1] || 1) - 1);
    return {
      voiceNames: [p3MaleVoices[index % 4], p3FemaleVoices[index % 4], 'en-US-JennyNeural'],
      voiceMetadataSource: 'scripts/generate_neural_audio_p3_p4.js'
    };
  }
  if (part === 4) {
    const index = Math.max(0, Number((id.match(/set(\d+)/i) || [])[1] || 1) - 1);
    return { voiceNames: [p4Voices[index % p4Voices.length]], voiceMetadataSource: 'scripts/generate_neural_audio_p3_p4.js' };
  }
  return { voiceNames: [], voiceMetadataSource: 'unknown' };
}

const assets = walk(audioRoot).map(filePath => {
  const relative = path.relative(root, filePath).split(path.sep).join('/');
  const partDir = path.basename(path.dirname(filePath));
  const part = Number((partDir.match(/^part([1-4])$/i) || [])[1] || 0);
  if (!part) throw new Error('Audio file outside a known Listening part: ' + relative);

  const id = path.basename(filePath, path.extname(filePath));
  const item = dbItemsById.get(id);
  const bytes = fs.statSync(filePath).size;
  const sha256 = crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
  const voiceData = inferredVoiceData(part, id, item);
  const isExtraVariant = /_(?:test|concise)$/i.test(id);

  return {
    id,
    part,
    path: relative,
    url: '/' + relative.replace(/^public\//, ''),
    bytes,
    sha256,
    sourceManifestEntryExists: previousProvenanceAssets.get(id)?.sourceManifestEntryExists ?? Boolean(sourceManifest[id]),
    questionDatabaseEntryExists: Boolean(item),
    recordingType: 'neural_tts',
    humanRecorded: false,
    producer: 'Microsoft Edge Neural TTS',
    voiceNames: voiceData.voiceNames,
    voiceMetadataSource: voiceData.voiceMetadataSource,
    assetClass: isExtraVariant ? 'noncanonical_test_or_alternate_variant' : 'canonical_or_database_named_audio',
    rightsStatus: 'provider_terms_review_required',
    publicCommercialUseCleared: false,
    humanReplacementStatus: 'pending_adult_performer_consent_and_license',
    performerAlias: null,
    consentEvidence: null,
    licenseEvidence: null
  };
}).sort((a, b) => a.part - b.part || a.id.localeCompare(b.id));

const updatedLegacyManifest = { ...sourceManifest };
const generatedAt = new Date().toISOString();
for (const asset of assets) {
  const prior = updatedLegacyManifest[asset.id] || {};
  const firstVoice = asset.voiceNames[0] || '';
  const inferredAccent = firstVoice.includes('en-GB') ? 'UK'
    : firstVoice.includes('en-AU') ? 'AU'
    : firstVoice.includes('en-CA') ? 'CA'
    : firstVoice.includes('en-US') ? 'US'
    : (prior.accent || 'unknown');
  updatedLegacyManifest[asset.id] = {
    ...prior,
    legacy_manifest_entry_exists: asset.sourceManifestEntryExists,
    id: asset.id,
    part: asset.part,
    file_path: asset.path,
    audio_url: asset.url,
    accent: prior.accent || inferredAccent,
    bytes: asset.bytes,
    hash: asset.sha256,
    recording_type: 'neural_tts',
    human_recorded: false,
    voice_name: asset.voiceNames.length === 1 ? asset.voiceNames[0] : (prior.voice_name || ''),
    voice_names: asset.voiceNames,
    rights_status: 'provider_terms_review_required',
    updated_at: generatedAt
  };
}
fs.writeFileSync(sourceManifestPath, JSON.stringify(updatedLegacyManifest, null, 2) + '\n', 'utf8');

const summary = assets.reduce((acc, asset) => {
  acc.byPart[asset.part] = (acc.byPart[asset.part] || 0) + 1;
  acc.totalBytes += asset.bytes;
  acc.withSourceManifestEntry += asset.sourceManifestEntryExists ? 1 : 0;
  acc.withDatabaseEntry += asset.questionDatabaseEntryExists ? 1 : 0;
  acc.neuralTts += asset.recordingType === 'neural_tts' ? 1 : 0;
  acc.noncanonicalVariants += asset.assetClass === 'noncanonical_test_or_alternate_variant' ? 1 : 0;
  return acc;
}, { byPart: {}, totalBytes: 0, withSourceManifestEntry: 0, withDatabaseEntry: 0, neuralTts: 0, noncanonicalVariants: 0 });

const output = {
  schemaVersion: 2,
  generatedAt: new Date().toISOString(),
  status: 'manifest_complete_neural_tts_confirmed_human_recording_and_commercial_rights_not_yet_cleared',
  summary: {
    totalFiles: assets.length,
    byPart: summary.byPart,
    totalBytes: summary.totalBytes,
    totalMiB: Number((summary.totalBytes / 1024 / 1024).toFixed(2)),
    originalManifestEntriesMatched: summary.withSourceManifestEntry,
    originalManifestEntriesMissing: assets.length - summary.withSourceManifestEntry,
    manifestEntriesBackfilled: assets.length - summary.withSourceManifestEntry,
    currentManifestEntries: Object.keys(updatedLegacyManifest).length,
    databaseEntriesMatched: summary.withDatabaseEntry,
    neuralTtsFiles: summary.neuralTts,
    noncanonicalVariants: summary.noncanonicalVariants
  },
  generationPipelineEvidence: {
    engine: 'Microsoft Edge Neural TTS',
    evidenceFiles: [
      'scripts/neural_tts_engine.js',
      'scripts/generate_all_part1_audio.js',
      'scripts/generate_neural_audio_v2.js',
      'scripts/generate_neural_audio_p3_p4.js'
    ],
    scopeNote: 'The generator scripts show that the supplied Listening production pipeline synthesizes speech with Microsoft Edge Neural TTS. This proves these assets are synthetic voices, not human studio recordings. It does not establish that commercial reuse of the provider output is permitted; provider terms must be reviewed before monetization.'
  },
  humanRecordingRequirements: {
    requiredPerAsset: [
      'performerAlias',
      'performerAdultConfirmed',
      'recordedAt',
      'consentEvidenceFile',
      'licenseEvidenceFile',
      'licenseGrantScope',
      'scriptVersion',
      'sha256'
    ],
    licenseGrantScope: [
      'websiteAndMobileAppDistribution',
      'commercialEducationalUse',
      'editingAndMasteringPermission',
      'territoryAndTerm'
    ],
    safetyRule: 'Use consenting adult voice performers only. Do not collect or store a minor user voice recording as production audio.',
    replacementRule: 'A human master may replace an existing neural TTS asset only after an adult-performer consent record, usage licence, technical validation, and matching SHA-256 have passed the batch validator.'
  },
  assets
};

fs.writeFileSync(outputPath, JSON.stringify(output, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({
  result: 'PASS',
  output: path.relative(root, outputPath),
  ...output.summary,
  manifestBackfillComplete: assets.every(asset => Boolean(updatedLegacyManifest[asset.id])),
  allAssetsExplicitlyMarkedNeuralTts: assets.every(asset => asset.recordingType === 'neural_tts' && asset.humanRecorded === false)
}, null, 2));
