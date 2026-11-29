'use strict';

const path = require('path');
const { stopServer } = require('./harness');
const { runTier1 } = require('./tier1_feature.test');
const { runTier2 } = require('./tier2_boundary.test');
const { runTier3 } = require('./tier3_combination.test');
const { runTier4 } = require('./tier4_scenario.test');

async function main() {
  const overallStartTime = Date.now();
  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log('║       TOEIC PLATFORM MASTER E2E TEST SUITE RUNNER              ║');
  console.log('║    Requirement-Driven & Opaque-Box 4-Tier Verification Suite   ║');
  console.log('╚════════════════════════════════════════════════════════════════╝');

  const summaries = [];

  try {
    summaries.push(await runTier1());
    summaries.push(await runTier2());
    summaries.push(await runTier3());
    summaries.push(await runTier4());
  } catch (fatalError) {
    console.error('\n\x1b[31m[FATAL] Uncaught error during suite execution:\x1b[0m', fatalError);
    process.exit(1);
  } finally {
    await stopServer();
  }

  const totalDuration = Date.now() - overallStartTime;
  let totalTests = 0;
  let totalPassed = 0;
  let totalFailed = 0;

  console.log('\n\n' + '═'.repeat(68));
  console.log('                 FINAL TEST EXECUTION SUMMARY REPORT');
  console.log('═'.repeat(68));
  console.log(
    ' ' +
    'Tier Name'.padEnd(38) +
    'Threshold'.padEnd(12) +
    'Results'.padEnd(10) +
    'Status'
  );
  console.log('-'.repeat(68));

  const thresholds = {
    'Tier 1: Feature Coverage': '≥ 30',
    'Tier 2: Boundary & Corner Cases': '≥ 30',
    'Tier 3: Cross-Feature Combinations': '≥ 10',
    'Tier 4: Real-World Application Scenarios': '≥ 5'
  };

  for (const s of summaries) {
    totalTests += s.total;
    totalPassed += s.passed;
    totalFailed += s.failed;

    const thresh = thresholds[s.tier] || '-';
    const resultStr = `${s.passed}/${s.total}`;
    const statusStr = s.failed === 0 ? '\x1b[32m✔ PASS\x1b[0m' : '\x1b[31m✖ FAIL\x1b[0m';
    console.log(
      ' ' +
      s.tier.padEnd(38) +
      thresh.padEnd(12) +
      resultStr.padEnd(10) +
      statusStr
    );
  }

  console.log('═'.repeat(68));
  console.log(` TOTAL TESTS RUN    : ${totalTests}`);
  console.log(` TOTAL TESTS PASSED : \x1b[32m${totalPassed}\x1b[0m`);
  console.log(` TOTAL TESTS FAILED : ${totalFailed > 0 ? '\x1b[31m' + totalFailed + '\x1b[0m' : '0'}`);
  console.log(` TOTAL TIME ELAPSED : ${totalDuration} ms`);
  console.log('═'.repeat(68));

  if (totalFailed > 0) {
    console.log('\n\x1b[31m[OVERALL RESULT: FAILED] Some tests did not pass.\x1b[0m\n');
    process.exit(1);
  } else {
    console.log('\n\x1b[32m[OVERALL RESULT: PASSED] All 4 tiers passed 100% cleanly.\x1b[0m\n');
    process.exit(0);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };
