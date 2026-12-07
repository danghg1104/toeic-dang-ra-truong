(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.HskSegmenter = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const CJK_CHAR_RE = /[\u3400-\u4dbf\u4e00-\u9fff]/;

  const TONE_MARKS = {
    a: ['ā', 'á', 'ǎ', 'à', 'a'],
    e: ['ē', 'é', 'ě', 'è', 'e'],
    i: ['ī', 'í', 'ǐ', 'ì', 'i'],
    o: ['ō', 'ó', 'ǒ', 'ò', 'o'],
    u: ['ū', 'ú', 'ǔ', 'ù', 'u'],
    'ü': ['ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü']
  };

  function toToneMarkPinyin(raw) {
    const str = String(raw || '');
    if (!/[1-5]/.test(str)) return str;
    return str.replace(/([a-zA-ZüÜ:]+)([1-5])/g, (_, syl, tStr) => {
      const toneIdx = Number(tStr) - 1;
      const clean = syl.replace(/u:/gi, 'ü').replace(/v/g, 'ü').replace(/V/g, 'Ü');
      if (toneIdx === 4) return clean;
      const lower = clean.toLowerCase();
      let targetIdx = lower.indexOf('a');
      if (targetIdx < 0) targetIdx = lower.indexOf('e');
      if (targetIdx < 0) {
        const ou = lower.indexOf('ou');
        if (ou >= 0) targetIdx = ou;
      }
      if (targetIdx < 0) {
        for (let k = lower.length - 1; k >= 0; k--) {
          if (TONE_MARKS[lower[k]]) { targetIdx = k; break; }
        }
      }
      if (targetIdx < 0) return clean;
      const ch = lower[targetIdx];
      const marked = (TONE_MARKS[ch] && TONE_MARKS[ch][toneIdx]) || clean[targetIdx];
      const finalCh = (clean[targetIdx] !== ch) ? marked.toUpperCase() : marked;
      return clean.slice(0, targetIdx) + finalCh + clean.slice(targetIdx + 1);
    });
  }

  function isCjkChar(ch) {
    return typeof ch === 'string' && ch.length > 0 && CJK_CHAR_RE.test(ch);
  }

  /**
   * Prefix-Trie longest-match Mandarin tokenizer & lookup engine (0 API).
   * Designed for unspaced Chinese text segmentation across HSK 0-9.
   */
  class HskTrie {
    constructor() {
      this.root = Object.create(null);
      this.size = 0;
    }

    insert(word, entry) {
      if (!word || typeof word !== 'string') return;
      let node = this.root;
      for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        if (!node[ch]) node[ch] = Object.create(null);
        node = node[ch];
      }
      if (!node.$) this.size += 1;
      node.$ = entry;
    }

    loadDictionaryMap(dictMap) {
      if (!dictMap || typeof dictMap !== 'object') return this;
      const keys = Object.keys(dictMap);
      for (let i = 0; i < keys.length; i++) {
        const word = keys[i];
        const row = dictMap[word];
        if (Array.isArray(row)) {
          this.insert(word, {
            p: toToneMarkPinyin(row[0] || ''),
            hv: row[1] || '',
            vi: row[2] || '',
            lv: Number(row[3]) || 0
          });
        } else if (row && typeof row === 'object') {
          this.insert(word, Object.assign({}, row, { p: toToneMarkPinyin(row.p || '') }));
        }
      }
      return this;
    }

    lookup(word) {
      if (!word) return null;
      let node = this.root;
      for (let i = 0; i < word.length; i++) {
        node = node[word[i]];
        if (!node) return null;
      }
      return node.$ || null;
    }

    segment(text) {
      if (typeof text !== 'string' || text.length === 0) return [];
      const tokens = [];
      let i = 0;
      const n = text.length;

      while (i < n) {
        if (!isCjkChar(text[i])) {
          let j = i + 1;
          while (j < n && !isCjkChar(text[j])) j++;
          tokens.push({ text: text.slice(i, j), isHanzi: false });
          i = j;
          continue;
        }

        let node = this.root;
        let matchEnd = -1;
        let matchEntry = null;
        let cursor = i;
        while (cursor < n && node[text[cursor]]) {
          node = node[text[cursor]];
          cursor++;
          if (node.$) {
            matchEnd = cursor;
            matchEntry = node.$;
          }
        }

        if (matchEnd > i && matchEntry) {
          tokens.push({
            text: text.slice(i, matchEnd),
            isHanzi: true,
            p: matchEntry.p || '',
            hv: matchEntry.hv || '',
            vi: matchEntry.vi || '',
            lv: matchEntry.lv || 0
          });
          i = matchEnd;
        } else {
          const single = text[i];
          const singleEntry = this.lookup(single);
          tokens.push({
            text: single,
            isHanzi: true,
            p: singleEntry ? singleEntry.p : '',
            hv: singleEntry ? singleEntry.hv : '',
            vi: singleEntry ? singleEntry.vi : '',
            lv: singleEntry ? singleEntry.lv : 0
          });
          i += 1;
        }
      }

      return tokens;
    }
  }

  function createFromDictionary(dictMap) {
    return new HskTrie().loadDictionaryMap(dictMap);
  }

  return {
    HskTrie,
    createFromDictionary,
    isCjkChar,
    toToneMarkPinyin
  };
});
