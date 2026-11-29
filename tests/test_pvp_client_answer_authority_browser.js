'use strict';
const assert = require('assert');
const path = require('path');
const fs = require('fs');
const puppeteer = require('puppeteer-core');

function findBrowser() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Users\\Admin\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe'
  ];
  return candidates.find(p => fs.existsSync(p)) || null;
}

(async () => {
  const executablePath = findBrowser();
  assert.ok(executablePath, 'Edge/Chrome is required for the PvP client authority browser test');
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  try {
    const page = await browser.newPage();
    await page.setContent('<!doctype html><html><head></head><body><div id="pvpArenaBody"></div></body></html>');
    await page.addScriptTag({ path: path.join(__dirname, '../js/pvp-arena-client.js') });

    const result = await page.evaluate(() => {
      const client = window.PvPArenaClient;
      window.__toasts = [];
      window.showToast = message => window.__toasts.push(String(message));
      window.__sent = [];
      window.__advances = [];

      function resetButtons() {
        document.querySelectorAll('.pvp-opt-btn').forEach(el => el.remove());
        for (let i = 0; i < 4; i++) {
          const button = document.createElement('button');
          button.className = 'pvp-opt-btn';
          document.body.appendChild(button);
        }
      }
      resetButtons();

      // 1. Online human match: client sends selected option, waits for server feedback,
      //    and does not expose the answer key before the server replies.
      client.state = 'PLAYING';
      client.currentMatch = {
        matchId: 'match-human-browser-test',
        words: [{ word: 'postpone', phonetic: '/pəˈspoʊn/', options: ['cancel', 'delay', 'confirm', 'advance'] }]
      };
      client.currentQuestionIndex = 0;
      client.questionStartTime = Date.now() - 120;
      client.ws = {
        readyState: WebSocket.OPEN,
        send: raw => window.__sent.push(JSON.parse(raw))
      };
      client.myScore = 0;
      client.myCombo = 0;
      client.missedWords = [];
      client.advanceAfterAnswer = (delay, index) => window.__advances.push({ delay, index });
      client.selectAnswer(2);

      const onlineBeforeFeedback = {
        sent: window.__sent.length,
        payload: window.__sent[0] || null,
        pendingIndex: client.pendingAnswerFeedbackIndex,
        advances: window.__advances.length,
        selectedClass: document.querySelectorAll('.pvp-opt-btn')[2].className,
        answerKeyExposed: Object.prototype.hasOwnProperty.call(client.currentMatch.words[0], 'correctIndex')
      };

      // Simulate the server returning the authoritative result after the submission.
      client.onAnswerFeedback({
        wordIndex: 0,
        selectedIndex: 2,
        correctIndex: 1,
        correctAnswer: 'delay',
        isCorrect: false
      });

      const onlineAfterFeedback = {
        pendingIndex: client.pendingAnswerFeedbackIndex,
        timeoutCleared: client.answerFeedbackTimeout === null,
        advances: window.__advances.length,
        missedWords: client.missedWords.length,
        correctOptionClass: document.querySelectorAll('.pvp-opt-btn')[1].className,
        wrongOptionClass: document.querySelectorAll('.pvp-opt-btn')[2].className
      };

      // 2. A disconnected real-player match must not be locally scored or advance.
      resetButtons();
      client.state = 'PLAYING';
      client.currentMatch = {
        matchId: 'match-human-disconnected',
        words: [{ word: 'reimburse', options: ['pay back', 'postpone', 'deny', 'charge'] }]
      };
      client.currentQuestionIndex = 0;
      client.questionStartTime = Date.now() - 100;
      client.ws = { readyState: WebSocket.CLOSED, send: () => { throw new Error('must not send on closed socket'); } };
      client.myScore = 300;
      client.myCombo = 2;
      client.missedWords = [];
      window.__advances = [];
      client.selectAnswer(0);
      const disconnected = {
        score: client.myScore,
        combo: client.myCombo,
        missedWords: client.missedWords.length,
        advances: window.__advances.length,
        toastShown: window.__toasts.some(t => t.includes('Mất kết nối'))
      };

      // 3. The local bot still has its own bundled answer and can continue offline.
      resetButtons();
      client.state = 'PLAYING';
      client.currentMatch = {
        matchId: 'local_bot_browser_test',
        words: [{ word: 'mandatory', options: ['optional', 'required', 'temporary', 'recommended'], correctIndex: 1 }]
      };
      client.currentQuestionIndex = 0;
      client.questionStartTime = Date.now() - 100;
      client.ws = null;
      client.myScore = 0;
      client.myCombo = 0;
      window.__advances = [];
      client.selectAnswer(1);
      const localBot = {
        score: client.myScore,
        combo: client.myCombo,
        advances: window.__advances.length
      };

      // 4. Match end cancels any outstanding timeout so it cannot fire after results render.
      client.state = 'PLAYING';
      client.pendingAnswerFeedbackIndex = 0;
      client.answerFeedbackTimeout = setTimeout(() => {}, 5000);
      client.onMatchEnd({ result: 'DRAW', myScore: 100, opponentScore: 100, rankDelta: 0, xpEarned: 0 });
      const matchEnd = {
        state: client.state,
        pendingIndex: client.pendingAnswerFeedbackIndex,
        timeoutCleared: client.answerFeedbackTimeout === null
      };

      return { onlineBeforeFeedback, onlineAfterFeedback, disconnected, localBot, matchEnd };
    });

    console.log('BROWSER_CLIENT_OBSERVATIONS', JSON.stringify(result, null, 2));
    assert.strictEqual(result.onlineBeforeFeedback.sent, 1);
    assert.strictEqual(result.onlineBeforeFeedback.payload.type, 'SUBMIT_ANSWER');
    assert.strictEqual(result.onlineBeforeFeedback.payload.answer, 2);
    assert.strictEqual(result.onlineBeforeFeedback.pendingIndex, 0);
    assert.strictEqual(result.onlineBeforeFeedback.advances, 0, 'online match must not advance before server feedback');
    assert.strictEqual(result.onlineBeforeFeedback.answerKeyExposed, false, 'online question must not contain answer key before submission');
    assert.strictEqual(result.onlineAfterFeedback.pendingIndex, null);
    assert.strictEqual(result.onlineAfterFeedback.timeoutCleared, true);
    assert.strictEqual(result.onlineAfterFeedback.advances, 1);
    assert.strictEqual(result.onlineAfterFeedback.missedWords, 1);
    assert.match(result.onlineAfterFeedback.correctOptionClass, /bg-emerald-600/);
    assert.match(result.onlineAfterFeedback.wrongOptionClass, /bg-rose-600/);

    assert.strictEqual(result.disconnected.score, 300, 'disconnected human match must not add or remove points');
    assert.strictEqual(result.disconnected.combo, 2, 'disconnected human match must not mutate combo');
    assert.strictEqual(result.disconnected.missedWords, 0, 'disconnected human match must not invent an answer result');
    assert.strictEqual(result.disconnected.advances, 0, 'disconnected human match must not advance');
    assert.strictEqual(result.disconnected.toastShown, true);

    assert.ok(result.localBot.score > 0, 'local bot should keep offline scoring');
    assert.strictEqual(result.localBot.combo, 1);
    assert.strictEqual(result.localBot.advances, 1);

    assert.strictEqual(result.matchEnd.state, 'RESULT');
    assert.strictEqual(result.matchEnd.pendingIndex, null);
    assert.strictEqual(result.matchEnd.timeoutCleared, true);

    console.log(JSON.stringify({ result: 'PASS', ...result }, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
