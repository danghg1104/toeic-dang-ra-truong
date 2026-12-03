        // =========================================================================
        // 10. TỪ ĐIỂN ANH - VIỆT & HỌ TỪ TOÀN DIỆN (DICTIONARY & WORD FAMILY ENGINE)
        // =========================================================================
        let currentDictLookupWord = 'economic';
        let dictAutocompleteTimer = null;

        if (typeof window.escapeHtml !== 'function') {
            window.escapeHtml = function(str) {
                if (str === null || str === undefined) return '';
                return String(str)
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#39;');
            };
        }

        function initDictionaryView() {
            renderDictHistoryChips();
            if (window.DictionaryEngine) {
                DictionaryEngine.init();
            }
            const container = document.getElementById('dictResultContainer');
            if (container && (!container.children.length || container.innerHTML.trim() === '')) {
                renderDictionaryResult(currentDictLookupWord || 'economic');
            }
        }

        function renderDictHistoryChips() {
            const container = document.getElementById('dictHistoryChips');
            const clearBtn = document.getElementById('dictClearHistoryBtn');
            if (!container) return;

            const history = window.DictHistoryManager ? DictHistoryManager.getHistory() : [];
            if (!history || history.length === 0) {
                // Hiển thị các từ gợi ý mẫu khi lịch sử trống
                const defaultSample = ['economic', 'require', 'contract', 'produce', 'compete', 'apply', 'negotiate', 'manage', 'succeed', 'hello'];
                container.innerHTML = defaultSample.map(w => `
                    <button onclick="quickLookupDictWord('${escapeHtml(w)}')" class="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold border border-sky-200 transition">
                        ${escapeHtml(w)}
                    </button>
                `).join('');
                if (clearBtn) clearBtn.classList.add('hidden');
                return;
            }

            container.innerHTML = history.map(w => `
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold border border-sky-200 text-xs transition">
                    <button onclick="quickLookupDictWord('${escapeHtml(w)}')" class="hover:underline">
                        ${escapeHtml(w)}
                    </button>
                    <button onclick="event.stopPropagation(); removeDictHistoryWord('${escapeHtml(w)}')" class="text-slate-400 hover:text-rose-600 transition" title="Xóa từ này khỏi lịch sử">
                        <i class="fa-solid fa-xmark text-xs"></i>
                    </button>
                </span>
            `).join('');

            if (clearBtn) clearBtn.classList.remove('hidden');
        }

        window.removeDictHistoryWord = removeDictHistoryWord;
        function removeDictHistoryWord(w) {
            if (window.DictHistoryManager) {
                DictHistoryManager.remove(w);
                renderDictHistoryChips();
            }
        }

        function clearDictHistory() {
            if (window.DictHistoryManager) {
                DictHistoryManager.clear();
                renderDictHistoryChips();
                showToast('🗑️ Đã làm sạch toàn bộ lịch sử tra từ!');
            }
        }

        function handleDictSearchInput(val) {
            clearTimeout(dictAutocompleteTimer);
            const dropdown = document.getElementById('dictAutocompleteDropdown');
            if (!dropdown) return;

            const text = (val || '').trim();
            if (text.length < 2) {
                dropdown.innerHTML = '';
                dropdown.classList.add('hidden');
                return;
            }

            dictAutocompleteTimer = setTimeout(() => {
                if (!window.DictionaryEngine) return;
                const matches = DictionaryEngine.getAutocompleteSuggestions(text);
                if (!matches || matches.length === 0) {
                    dropdown.innerHTML = '';
                    dropdown.classList.add('hidden');
                    return;
                }

                dropdown.innerHTML = matches.map(m => `
                    <div onclick="quickLookupDictWord('${escapeHtml(m.word)}')" class="px-4 py-2.5 hover:bg-sky-50 dark:hover:bg-slate-700 cursor-pointer flex items-center justify-between transition">
                        <div class="flex items-center gap-2">
                            <span class="font-extrabold text-slate-800 dark:text-white text-xs">${escapeHtml(m.word)}</span>
                            <span class="px-1.5 py-0.5 rounded text-xs font-bold bg-sky-100 text-sky-800">${escapeHtml(m.partOfSpeech)}</span>
                        </div>
                        <span class="text-xs text-slate-500 italic max-w-[200px] truncate">${escapeHtml(m.vi)}</span>
                    </div>
                `).join('');
                dropdown.classList.remove('hidden');
            }, 250);
        }

        function handleDictSearchKeyDown(event) {
            if (event.key === 'Enter') {
                const dropdown = document.getElementById('dictAutocompleteDropdown');
                if (dropdown) dropdown.classList.add('hidden');
                executeDictSearch();
            } else if (event.key === 'Escape') {
                const dropdown = document.getElementById('dictAutocompleteDropdown');
                if (dropdown) dropdown.classList.add('hidden');
            }
        }

        // Ẩn dropdown khi click ra ngoài
        document.addEventListener('click', function(e) {
            const input = document.getElementById('dictSearchInput');
            const dropdown = document.getElementById('dictAutocompleteDropdown');
            if (dropdown && !dropdown.contains(e.target) && e.target !== input) {
                dropdown.classList.add('hidden');
            }
        });

        async function renderDictionaryResult(inputWord) {
            const raw = (inputWord || 'economic').trim();
            currentDictLookupWord = raw;
            const container = document.getElementById('dictResultContainer');
            if (!container) return;

            // Đóng autocomplete dropdown
            const dropdown = document.getElementById('dictAutocompleteDropdown');
            if (dropdown) dropdown.classList.add('hidden');

            // Loading state
            container.innerHTML = `
                <div class="glass-panel rounded-[26px] p-8 text-center space-y-4 border-2 border-sky-200 animate-pulse">
                    <div class="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400 flex items-center justify-center mx-auto text-xl animate-spin">
                        <i class="fa-solid fa-spinner"></i>
                    </div>
                    <div>
                        <h3 class="text-base font-extrabold text-slate-800 dark:text-white">Đang tra cứu từ điển toàn diện...</h3>
                        <p class="text-xs text-slate-500 mt-1">Đang tra cứu từ/cụm từ <strong>"${escapeHtml(raw)}"</strong> đa tầng nội bộ &amp; ngữ nghĩa thực chiến...</p>
                    </div>
                </div>
            `;

            let entry = null;
            try {
                if (window.DictionaryEngine) {
                    entry = await DictionaryEngine.lookupWord(raw);
                } else if (window.lookupWordOnlineAsync) {
                    entry = await window.lookupWordOnlineAsync(raw);
                }
            } catch (err) {
                console.warn('Lookup error in renderDictionaryResult:', err);
            }

            // Cập nhật lại thanh lịch sử
            renderDictHistoryChips();

            // 0. Trường hợp lỗi kết nối mạng (Dịch vụ bên ngoài hoặc backend chưa thể truy cập)
            if (entry && entry.networkError) {
                const queryStr = escapeHtml(entry?.query || raw);
                container.innerHTML = `
                    <div class="glass-panel rounded-[26px] p-8 text-center space-y-4 border-2 border-amber-200 dark:border-amber-900/50">
                        <div class="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center mx-auto text-2xl shadow-sm">
                            <i class="fa-solid fa-wifi"></i>
                        </div>
                        <div class="space-y-1">
                            <h4 class="text-base font-extrabold text-slate-800 dark:text-white">Không thể kết nối máy chủ tra cứu</h4>
                            <p class="text-xs text-slate-500 max-w-lg mx-auto">Hệ thống tạm thời không kết nối được dịch vụ từ điển trực tuyến để tra cứu "${queryStr}". Vui lòng kiểm tra lại kết nối mạng hoặc thử lại.</p>
                        </div>
                        <div class="pt-2">
                            <button type="button" onclick="renderDictionaryResult('${escapeHtml(raw)}')" class="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition inline-flex items-center gap-1.5 cursor-pointer">
                                <i class="fa-solid fa-rotate-right"></i> Thử lại tra cứu
                            </button>
                        </div>
                    </div>
                `;
                return;
            }

            // 1. Trường hợp: Không tìm thấy từ (Chỉ xảy ra khi người dùng gõ chuỗi vô nghĩa như "asdfghjkl123")
            if (!entry || entry.notFound) {
                const queryStr = escapeHtml(entry?.query || raw);
                const suggestions = Array.isArray(entry?.suggestions) ? entry.suggestions.filter(s => s.toLowerCase() !== raw.toLowerCase()) : [];
                const suggestHtml = suggestions.length > 0 ? `
                    <div class="p-4 rounded-2xl bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 max-w-md mx-auto space-y-2 text-left">
                        <div class="text-xs font-black text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                            <i class="fa-solid fa-wand-magic-sparkles text-amber-600"></i> Ý bạn có phải là:
                        </div>
                        <div class="flex flex-wrap gap-2">
                            ${suggestions.map(s => `
                                <button onclick="quickLookupDictWord('${escapeHtml(s)}')" class="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 hover:bg-amber-100 text-amber-900 dark:text-amber-200 font-extrabold text-xs border border-amber-300 shadow-sm transition flex items-center gap-1.5 cursor-pointer">
                                    <i class="fa-solid fa-arrow-right text-xs"></i>
                                    <span>${escapeHtml(s)}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                ` : '';

                container.innerHTML = `
                    <div class="glass-panel rounded-[26px] p-8 text-center space-y-4 border-2 border-rose-200">
                        <div class="w-14 h-14 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600 flex items-center justify-center mx-auto text-2xl shadow-sm">
                            <i class="fa-solid fa-circle-question"></i>
                        </div>
                        <div class="space-y-1">
                            <h4 class="text-base font-extrabold text-slate-800 dark:text-white">Không tìm thấy từ hoặc cụm từ "${queryStr}"</h4>
                            <p class="text-xs text-slate-500 max-w-lg mx-auto">Vui lòng kiểm tra lại chính tả hoặc thử các từ quen thuộc như: <em>imminent, eager, collaborate, head of state, happy new year...</em></p>
                        </div>
                        ${suggestHtml}
                    </div>
                `;
                return;
            }

            if (window.DictionaryEngine) {
                DictionaryEngine.currentEntry = entry;
            }

            const displayWord = entry.isReverseLookup ? (entry.englishTargetWord || entry.headword || entry.word || raw) : (entry.headword || entry.word || raw);
            const displayEnglishWord = entry.englishTargetWord || entry.headword || entry.word || raw;
            const mainMeaning = entry.isReverseLookup ? (entry.englishTargetWord || raw) : (entry.mainMeaning || entry.vi || entry.vietnameseMeaning || entry.definition || '');
            currentDictLookupWord = displayEnglishWord;

            const pos = escapeHtml(entry.partOfSpeech || 'Từ vựng tiếng Anh');
            const examTag = escapeHtml(entry.examTag || 'TOEIC & CEFR B1-C1');

            // IPA chuẩn hóa
            let rawIpaUs = entry.ipa?.us || entry.phonetic || '';
            let rawIpaUk = entry.ipa?.uk || entry.ipaUk || rawIpaUs;
            if (window.IPAHelper) {
                rawIpaUs = window.IPAHelper.sanitizeIpaString(rawIpaUs, displayEnglishWord, 'US');
                rawIpaUk = window.IPAHelper.sanitizeIpaString(rawIpaUk, displayEnglishWord, 'UK') || rawIpaUs;
            }
            const ipaUs = escapeHtml(rawIpaUs);
            const ipaUk = escapeHtml(rawIpaUk);

            // Bóc tách POS Blocks (Danh từ, Động từ, Tính từ, Trạng từ, Cụm từ...)
            let dictBlocksHtml = '';
            const dictBlocks = Array.isArray(entry.dictBlocks) ? entry.dictBlocks : [];
            if (dictBlocks.length > 0) {
                dictBlocksHtml = `
                    <div class="space-y-3 pt-2">
                        <div class="text-xs font-black uppercase text-slate-800 dark:text-white tracking-wider flex items-center gap-1.5">
                            <i class="fa-solid fa-layer-group text-sky-600"></i> Từ loại &amp; Chi tiết các nghĩa:
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            ${dictBlocks.map(block => {
                                const pLower = (block.pos || '').toLowerCase();
                                let badgeColor = 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950 dark:text-sky-300';
                                if (pLower.includes('danh')) badgeColor = 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950 dark:text-purple-300';
                                else if (pLower.includes('động')) badgeColor = 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950 dark:text-teal-300';
                                else if (pLower.includes('tính')) badgeColor = 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950 dark:text-rose-300';
                                else if (pLower.includes('trạng')) badgeColor = 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-300';

                                const blockTerms = Array.isArray(block.terms) ? block.terms : [];
                                const termsHtml = blockTerms.map(t => {
                                    if (entry.isReverseLookup) {
                                        return `<button onclick="quickLookupDictWord('${escapeHtml(t)}')" class="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-700 hover:bg-sky-100 text-sky-800 dark:text-sky-200 font-extrabold text-xs border border-slate-200 dark:border-slate-600 shadow-2xs transition cursor-pointer flex items-center gap-1"><span>${escapeHtml(t)}</span><i class="fa-solid fa-arrow-right text-xs text-sky-500"></i></button>`;
                                    }
                                    return `<span class="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-600">${escapeHtml(t)}</span>`;
                                }).join('');

                                const blockEntries = Array.isArray(block.entries) ? block.entries : [];
                                const entriesHtml = blockEntries.slice(0, 4).map(e => `
                                    <div class="text-xs space-y-1 pt-1.5 border-t border-slate-100 dark:border-slate-700/60">
                                        <div class="font-extrabold text-slate-900 dark:text-white">• ${escapeHtml(e.meaning || '')}</div>
                                        ${Array.isArray(e.synonyms) && e.synonyms.length > 0 ? `
                                            <div class="flex flex-wrap items-center gap-1 text-xs">
                                                <span class="text-slate-400 font-medium">Đồng nghĩa:</span>
                                                ${e.synonyms.slice(0, 5).map(s => `
                                                    <button onclick="quickLookupDictWord('${escapeHtml(s)}')" class="text-sky-600 dark:text-sky-400 hover:underline font-semibold cursor-pointer">
                                                        ${escapeHtml(s)}
                                                    </button>
                                                `).join('<span class="text-slate-300">,</span> ')}
                                            </div>
                                        ` : ''}
                                    </div>
                                `).join('');

                                return `
                                    <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs space-y-2.5">
                                        <div class="flex items-center justify-between">
                                            <span class="px-2.5 py-0.5 rounded-full text-xs font-black uppercase border ${badgeColor}">
                                                ${escapeHtml(block.pos)}
                                            </span>
                                            ${block.baseForm ? `<span class="text-xs text-slate-400">Gốc: ${escapeHtml(block.baseForm)}</span>` : ''}
                                        </div>
                                        <div class="flex flex-wrap gap-1.5">
                                            ${termsHtml}
                                        </div>
                                        ${entriesHtml}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }

            // Word Family Matrix
            const wf = entry.wordFamily || {};
            const safeNoun = Array.isArray(wf.noun) ? wf.noun : [];
            const safeVerb = Array.isArray(wf.verb) ? wf.verb : [];
            const safeAdj = Array.isArray(wf.adj) ? wf.adj : [];
            const safeAdv = Array.isArray(wf.adv) ? wf.adv : [];

            const nounList = (safeNoun.length > 0)
                ? safeNoun.map(n => `<div class="p-2 rounded-xl bg-purple-50 dark:bg-slate-800 border border-purple-200"><button onclick="quickLookupDictWord('${escapeHtml(n.term || n)}')" class="font-extrabold text-purple-700 dark:text-purple-300 hover:underline text-left cursor-pointer">${escapeHtml(n.term || n)}</button><div class="text-xs text-slate-500">${escapeHtml(n.vi || n.term || n)}</div></div>`).join('')
                : `<div class="text-xs text-slate-400 italic">Không có dạng thông dụng</div>`;
            const verbList = (safeVerb.length > 0)
                ? safeVerb.map(v => `<div class="p-2 rounded-xl bg-teal-50 dark:bg-slate-800 border border-teal-200"><button onclick="quickLookupDictWord('${escapeHtml(v.term || v)}')" class="font-extrabold text-teal-700 dark:text-teal-300 hover:underline text-left cursor-pointer">${escapeHtml(v.term || v)}</button><div class="text-xs text-slate-500">${escapeHtml(v.vi || v.term || v)}</div></div>`).join('')
                : `<div class="text-xs text-slate-400 italic">Không có dạng thông dụng</div>`;
            const adjList = (safeAdj.length > 0)
                ? safeAdj.map(a => `<div class="p-2 rounded-xl bg-rose-50 dark:bg-slate-800 border border-rose-200"><button onclick="quickLookupDictWord('${escapeHtml(a.term || a)}')" class="font-extrabold text-rose-700 dark:text-rose-300 hover:underline text-left cursor-pointer">${escapeHtml(a.term || a)}</button><div class="text-xs text-slate-500">${escapeHtml(a.vi || a.term || a)}</div></div>`).join('')
                : `<div class="text-xs text-slate-400 italic">Không có dạng thông dụng</div>`;
            const advList = (safeAdv.length > 0)
                ? safeAdv.map(ad => `<div class="p-2 rounded-xl bg-amber-50 dark:bg-slate-800 border border-amber-200"><button onclick="quickLookupDictWord('${escapeHtml(ad.term || ad)}')" class="font-extrabold text-amber-800 dark:text-amber-300 hover:underline text-left cursor-pointer">${escapeHtml(ad.term || ad)}</button><div class="text-xs text-slate-500">${escapeHtml(ad.vi || ad.term || ad)}</div></div>`).join('')
                : `<div class="text-xs text-slate-400 italic">Không có dạng thông dụng</div>`;

            const hasWordFamily = safeNoun.length > 0 || safeVerb.length > 0 || safeAdj.length > 0 || safeAdv.length > 0;

            // Real-life Context Examples
            const examples = Array.isArray(entry.examples) ? entry.examples : [];
            const exHtml = (examples.length > 0)
                ? `
                    <div class="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <div class="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                            <i class="fa-regular fa-comment-dots text-sky-600"></i> Ví dụ ngữ cảnh công sở & đề thi:
                        </div>
                        <div class="space-y-2">
                            ${examples.map(ex => `
                                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                                    <div class="text-xs font-extrabold text-slate-900 dark:text-white flex items-center justify-between">
                                        <span>🇬🇧 "${escapeHtml(ex.en || '')}"</span>
                                        <button onclick="DictionaryEngine.speak('${escapeHtml(String(ex.en || '').replace(/'/g, "\\'"))}', 'en-US')" class="text-sky-600 hover:text-sky-800 text-xs cursor-pointer" title="Nghe câu ví dụ">
                                            <i class="fa-solid fa-volume-high"></i>
                                        </button>
                                    </div>
                                    <div class="text-xs text-slate-500 italic">🇻🇳 ${escapeHtml(ex.vi || '')}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `
                : '';

            // Synonyms pills
            const synonyms = Array.isArray(entry.synonyms) ? entry.synonyms : [];
            const synHtml = (synonyms.length > 0)
                ? synonyms.slice(0, 10).map(s => `<button onclick="quickLookupDictWord('${escapeHtml(s)}')" class="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition cursor-pointer">${escapeHtml(s)}</button>`).join('')
                : '';

            // Collocations & Idioms
            const collocations = Array.isArray(entry.collocations) ? entry.collocations : [];
            const collHtml = (collocations.length > 0)
                ? collocations.map(c => {
                    const phraseText = typeof c === 'string' ? c : (c.en || c.phrase || '');
                    const viText = typeof c === 'string' ? '' : (c.vi || '');
                    return `<li class="flex items-start gap-2 text-xs"><span class="text-sky-600 font-extrabold shrink-0">•</span><div><strong class="text-slate-900 dark:text-white cursor-pointer hover:underline" onclick="quickLookupDictWord('${escapeHtml(phraseText)}')">${escapeHtml(phraseText)}</strong>${viText ? `: <span class="text-slate-600 dark:text-slate-300 italic">${escapeHtml(viText)}</span>` : ''}</div></li>`;
                }).join('')
                : '';

            const quizHtml = window.DictionaryEngine ? DictionaryEngine.generateMiniQuiz(entry) : '';

            // RENDER TOÀN BỘ THẺ KẾT QUẢ ĐỒNG BỘ 10/10
            const alternatives = Array.isArray(entry.alternatives) ? entry.alternatives : [];

            container.innerHTML = `
                <div class="glass-panel rounded-[26px] p-6 space-y-5 border-2 border-sky-200 dark:border-slate-700 shadow-sm">
                    
                    <!-- Header Row: Title, Badges, Audio, Action Buttons -->
                    <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                        <div>
                            <!-- Direction Badge -->
                            <div class="flex flex-wrap items-center gap-2 mb-2">
                                ${entry.isReverseLookup ? `
                                    <span class="px-3 py-1 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-950 dark:to-teal-950 text-emerald-900 dark:text-emerald-300 font-black text-xs flex items-center gap-1.5 shadow-2xs border border-emerald-300/80">
                                        <i class="fa-solid fa-arrow-right-arrow-left"></i> Việt ➔ Anh (Chính xác ngữ cảnh)
                                    </span>
                                ` : `
                                    <span class="px-3 py-1 rounded-full bg-gradient-to-r from-sky-100 to-indigo-100 dark:from-sky-950 dark:to-indigo-950 text-sky-900 dark:text-sky-300 font-black text-xs flex items-center gap-1.5 shadow-2xs border border-sky-300/80">
                                        <i class="fa-solid fa-book-open"></i> Anh ➔ Việt (Phân tích đa tầng)
                                    </span>
                                `}
                                <span class="px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-slate-800 text-sky-800 dark:text-sky-300 text-xs font-extrabold">${pos}</span>
                                <span class="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-bold">${examTag}</span>
                                ${entry.isBasicOffline ? `
                                    <span class="px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1" title="Kết quả từ kho từ vựng cốt lõi cục bộ, chưa nạp phần mở rộng trực tuyến">
                                        <i class="fa-solid fa-database text-xs"></i> Cơ bản offline (Chưa nạp phần bổ sung trực tuyến)
                                    </span>
                                ` : ''}
                                ${entry.isInflected ? `
                                    <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-900 dark:text-indigo-300 text-xs font-bold flex items-center gap-1">
                                        <i class="fa-solid fa-code-branch"></i> Từ gốc: <strong class="cursor-pointer hover:underline" onclick="quickLookupDictWord('${escapeHtml(entry.baseForm)}')">${escapeHtml(entry.baseForm)}</strong>
                                    </span>
                                ` : ''}
                            </div>

                            <!-- Big Word Title -->
                            <div class="flex flex-wrap items-baseline gap-3">
                                <h2 class="text-[32px] font-black text-slate-900 dark:text-white tracking-tight leading-none">${escapeHtml(displayWord)}</h2>
                                ${entry.isReverseLookup ? `
                                    <span class="text-xs font-bold text-slate-500">
                                        (Từ khóa tiếng Việt: <strong class="text-emerald-600 dark:text-emerald-400">"${escapeHtml(entry.query)}"</strong>)
                                    </span>
                                ` : ''}
                            </div>

                            <!-- US & UK Pronunciation Row -->
                            <div class="flex flex-wrap items-center gap-3 text-xs font-semibold mt-3">
                                <div class="flex items-center gap-1.5 text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-sky-200 dark:border-slate-700">
                                    <span>🇺🇸 US: <strong>${ipaUs}</strong></span>
                                    <button onclick="DictionaryEngine.speak('${escapeHtml(displayEnglishWord)}', 'en-US')" class="w-6 h-6 rounded-full bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center transition ml-1 cursor-pointer" title="Nghe phát âm chuẩn US">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                </div>
                                <div class="flex items-center gap-1.5 text-indigo-800 dark:text-indigo-300 bg-indigo-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-slate-700">
                                    <span>🇬🇧 UK: <strong>${ipaUk}</strong></span>
                                    <button onclick="DictionaryEngine.speak('${escapeHtml(displayEnglishWord)}', 'en-GB')" class="w-6 h-6 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center transition ml-1 cursor-pointer" title="Nghe phát âm chuẩn UK">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="flex flex-wrap items-center gap-2">
                            <button onclick="saveDictWordToVocab('${escapeHtml(displayEnglishWord)}')" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-extrabold shadow-sm transition flex items-center gap-1.5 cursor-pointer">
                                <i class="fa-solid fa-plus"></i>
                                <span>Thêm vào thẻ từ vựng</span>
                            </button>
                            <button onclick="openWordCopyingInTakeNote('${escapeHtml(displayEnglishWord)}')" class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black shadow-sm transition flex items-center gap-1.5 cursor-pointer">
                                <i class="fa-solid fa-feather-pointed"></i>
                                <span>Luyện chép 10-30 lần</span>
                            </button>
                        </div>
                    </div>

                    <!-- Highlighted Core Meaning Card -->
                    <div class="p-4 rounded-2xl bg-gradient-to-r from-sky-50 via-blue-50/60 to-indigo-50/50 dark:from-slate-800/80 dark:to-slate-800/40 border-2 border-sky-300 dark:border-slate-700 space-y-2">
                        <div class="text-xs font-black uppercase text-sky-700 dark:text-sky-300 tracking-wider flex items-center gap-1.5">
                            <i class="fa-solid fa-star text-amber-500"></i> Nghĩa chính cốt lõi:
                        </div>
                        <div class="text-[22px] font-black text-slate-900 dark:text-white leading-snug">
                            ${entry.isReverseLookup ? '🇬🇧 ' + escapeHtml(entry.englishTargetWord) : '🇻🇳 ' + escapeHtml(mainMeaning)}
                        </div>
                        ${alternatives.length > 0 ? `
                            <div class="pt-2 border-t border-sky-200/60 dark:border-slate-700 flex flex-wrap items-center gap-1.5">
                                <span class="text-xs font-bold text-slate-500 dark:text-slate-400">Các cách dịch thay thế / ngữ cảnh:</span>
                                ${alternatives.map(a => `
                                    <button onclick="quickLookupDictWord('${escapeHtml(a)}')" class="px-2.5 py-0.5 rounded-lg bg-white dark:bg-slate-700 text-sky-800 dark:text-sky-200 text-xs font-bold border border-sky-200 dark:border-slate-600 hover:border-sky-400 transition cursor-pointer">
                                        ${escapeHtml(a)}
                                    </button>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>

                    <!-- TOEIC Exam Note if available -->
                    ${entry.toeicNote ? `
                        <div class="p-3.5 rounded-2xl bg-amber-50/90 dark:bg-slate-800 border-l-4 border-l-amber-600 border border-amber-200 text-xs space-y-1 shadow-sm">
                            <div class="font-extrabold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                                <i class="fa-solid fa-triangle-exclamation text-amber-600"></i> BÍ KÍP BẪY TỪ LOẠI TOEIC PART 5 & 6:
                            </div>
                            <div class="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">${escapeHtml(entry.toeicNote)}</div>
                        </div>
                    ` : ''}

                    <!-- Detailed POS Blocks (Danh từ, Động từ, Tính từ...) -->
                    ${dictBlocksHtml}

                    <!-- Synonyms Chips -->
                    ${synHtml ? `
                        <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                            <div class="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                                <i class="fa-solid fa-equals text-emerald-600"></i> Từ đồng nghĩa (Synonyms):
                            </div>
                            <div class="flex flex-wrap gap-1.5">${synHtml}</div>
                        </div>
                    ` : ''}

                    <!-- Word Family Matrix (Họ từ Noun - Verb - Adj - Adv) -->
                    ${hasWordFamily ? `
                        <div class="space-y-2 pt-2">
                            <h3 class="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                                <i class="fa-solid fa-sitemap text-sky-600"></i> Bảng Họ từ toàn diện (Word Family Matrix):
                            </h3>
                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                <div class="glass-panel rounded-2xl p-3 space-y-2 border border-purple-200">
                                    <div class="text-xs font-black text-purple-700">🏷️ DANH TỪ (Noun)</div>
                                    <div class="space-y-1.5">${nounList}</div>
                                </div>
                                <div class="glass-panel rounded-2xl p-3 space-y-2 border border-teal-200">
                                    <div class="text-xs font-black text-teal-700">⚡ ĐỘNG TỪ (Verb)</div>
                                    <div class="space-y-1.5">${verbList}</div>
                                </div>
                                <div class="glass-panel rounded-2xl p-3 space-y-2 border border-rose-200">
                                    <div class="text-xs font-black text-rose-700">🎨 TÍNH TỪ (Adj)</div>
                                    <div class="space-y-1.5">${adjList}</div>
                                </div>
                                <div class="glass-panel rounded-2xl p-3 space-y-2 border border-amber-200">
                                    <div class="text-xs font-black text-amber-800">🚀 TRẠNG TỪ (Adv)</div>
                                    <div class="space-y-1.5">${advList}</div>
                                </div>
                            </div>
                        </div>
                    ` : ''}

                    <!-- Collocations & Idioms if available -->
                    ${collHtml ? `
                        <div class="p-4 rounded-2xl bg-sky-50/60 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 space-y-2.5">
                            <div class="text-xs font-extrabold text-sky-900 dark:text-sky-300 flex items-center gap-1.5">
                                <i class="fa-solid fa-link text-sky-600"></i> Cụm từ Collocations hay gặp trong bài thi:
                            </div>
                            <ul class="space-y-2">${collHtml}</ul>
                        </div>
                    ` : ''}

                    <!-- Real-life Context Examples -->
                    ${exHtml}

                    <!-- Mini-Quiz Quick Check -->
                    ${quizHtml ? `
                        <div class="pt-2 border-t border-slate-100 dark:border-slate-800">
                            ${quizHtml}
                        </div>
                    ` : ''}

                    <!-- Footer Attribution -->
                    <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                        <div class="flex items-center gap-1.5">
                            <i class="fa-solid fa-shield-halved text-sky-500"></i>
                            <span>Hệ thống Ngữ nghĩa &amp; Phiên âm Chuẩn hóa Nội bộ.</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <button onclick="reportDictIssue('${escapeHtml(displayEnglishWord)}')" class="hover:text-sky-600 transition cursor-pointer">Báo lỗi / Góp ý dữ liệu</button>
                        </div>
                    </div>
                </div>
            `;
        }

        function executeDictSearch() {
            const input = document.getElementById('dictSearchInput');
            if (!input) return;
            const word = input.value.trim();
            if (!word) {
                showToast('Vui lòng nhập từ tiếng Anh hoặc tiếng Việt muốn tra cứu!');
                return;
            }
            renderDictionaryResult(word);
        }

        function quickLookupDictWord(word) {
            const input = document.getElementById('dictSearchInput');
            if (input) input.value = word;
            renderDictionaryResult(word);
        }

        function toggleDictSpeed() {
            if (window.DictionaryEngine && typeof window.DictionaryEngine.toggleAudioSpeed === 'function') {
                window.DictionaryEngine.toggleAudioSpeed();
            }
        }

        function speakDictWord(lang = 'en-US') {
            if (window.DictionaryEngine) {
                DictionaryEngine.speak(currentDictLookupWord, lang);
            } else {
                speakText(currentDictLookupWord, lang);
            }
        }

        function saveDictWordToVocab(word) {
            const w = word || currentDictLookupWord;
            const entry = window.DictionaryEngine?.currentEntry || null;
            const term = entry?.englishTargetWord || entry?.headword || w;
            const vi = entry?.mainMeaning || entry?.senses?.[0]?.meaningVi || entry?.vi || 'Từ vựng đã lưu';
            const ipa = entry?.ipa?.us || entry?.phonetic || '';

            if (!state.savedWords) state.savedWords = [];
            if (!state.savedWords.some(item => item.en.toLowerCase() === term.toLowerCase())) {
                state.savedWords.unshift({ en: term, vi: vi, ipa: ipa });
            }
            updateDashboardMetrics();
            showToast(`📌 Đã lưu từ "${term}" vào Sổ tay từ vựng!`);
            if (window.StudySync) {
                window.StudySync.broadcastLearning('SAVED_VOCAB_WORD', term, 5);
            }
        }

        function openWordCopyingInTakeNote(word) {
            const target = word || currentDictLookupWord || 'hello';
            switchTab('take-note');
            switchTakeNoteSubMode('copying');
            const input = document.getElementById('tnTargetWordInput');
            if (input) input.value = target;
            startWordCopyingSession(target, currentCopyCount || 10);
            showToast(`✍️ Đã mở phiên luyện chép cho từ "${target}"!`);
        }

        function reportDictIssue(word) {
            const reason = prompt(`Nhập phản hồi hoặc đề xuất chỉnh sửa nghĩa cho từ "${word}":`, "Nghĩa tiếng Việt chưa sát ngữ cảnh công sở");
            if (reason && reason.trim()) {
                showToast(`📨 Cảm ơn bạn! Đã ghi nhận góp ý cho từ "${word}".`);
            }
        }

        // =========================================================================
        // WORD FAMILY EXPLORER IN VIEW-TU-VUNG
        // =========================================================================
        async function renderVocabFamilySearch(inputWord) {
            const word = (inputWord || 'economic').trim();
            const area = document.getElementById('vocabFamilyResultArea');
            if (!area) return;

            let info = window.lookupOrDeriveWordInfo ? window.lookupOrDeriveWordInfo(word) : null;
            if (!info && window.lookupWordOnlineAsync) {
                area.innerHTML = `<div class="p-6 text-center text-sky-600 font-bold animate-pulse"><i class="fa-solid fa-spinner animate-spin mr-2"></i>Đang tra cứu họ từ trực tuyến cho "${word}"...</div>`;
                info = await window.lookupWordOnlineAsync(word);
            }
            if (!info) {
                area.innerHTML = `<div class="p-6 text-center text-slate-500">Không tìm thấy thông tin họ từ cho "${word}".</div>`;
                return;
            }

            const wf = info.wordFamily || {};
            const nounStr = (wf.noun && wf.noun.length > 0) ? wf.noun.map(n => `<span class="px-2 py-0.5 rounded-lg bg-purple-100 text-purple-900 font-bold">${n.term} (${n.vi})</span>`).join(' ') : '—';
            const verbStr = (wf.verb && wf.verb.length > 0) ? wf.verb.map(v => `<span class="px-2 py-0.5 rounded-lg bg-teal-100 text-teal-900 font-bold">${v.term} (${v.vi})</span>`).join(' ') : '—';
            const adjStr = (wf.adj && wf.adj.length > 0) ? wf.adj.map(a => `<span class="px-2 py-0.5 rounded-lg bg-rose-100 text-rose-900 font-bold">${a.term} (${a.vi})</span>`).join(' ') : '—';
            const advStr = (wf.adv && wf.adv.length > 0) ? wf.adv.map(ad => `<span class="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 font-bold">${ad.term} (${ad.vi})</span>`).join(' ') : '—';

            const collItems = (info.collocations || []).map(c => `<li>• <strong>${c.en}</strong>: <em>${c.vi}</em></li>`).join('');
            const idiomItems = (info.idioms || []).map(idm => `<li>★ <strong>${idm.en}</strong>: <em>${idm.vi}</em></li>`).join('');

            area.innerHTML = `
                <div class="rounded-2xl p-5 bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800 border-2 border-sky-200 space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <h3 class="text-2xl font-black text-slate-900 dark:text-white">${info.word}</h3>
                            <span class="text-xs font-bold text-sky-600">${info.phonetic}</span>
                            <span class="px-2.5 py-0.5 rounded-full bg-sky-200 text-sky-900 font-extrabold text-xs">${info.partOfSpeech}</span>
                        </div>
                        <button onclick="openWordCopyingInTakeNote('${info.word}')" class="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition">
                            <i class="fa-solid fa-feather-pointed"></i> Luyện chép 10-30 lần
                        </button>
                    </div>

                    <div class="text-sm font-bold text-slate-800 dark:text-slate-100">🇻🇳 ${info.vi}</div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs pt-1">
                        <div class="p-3 rounded-xl bg-white dark:bg-slate-700 border border-purple-200 space-y-1">
                            <div class="font-extrabold text-purple-700 uppercase">🏷️ Danh từ (Noun)</div>
                            <div class="leading-relaxed">${nounStr}</div>
                        </div>
                        <div class="p-3 rounded-xl bg-white dark:bg-slate-700 border border-teal-200 space-y-1">
                            <div class="font-extrabold text-teal-700 uppercase">⚡ Động từ (Verb)</div>
                            <div class="leading-relaxed">${verbStr}</div>
                        </div>
                        <div class="p-3 rounded-xl bg-white dark:bg-slate-700 border border-rose-200 space-y-1">
                            <div class="font-extrabold text-rose-700 uppercase">🎨 Tính từ (Adj)</div>
                            <div class="leading-relaxed">${adjStr}</div>
                        </div>
                        <div class="p-3 rounded-xl bg-white dark:bg-slate-700 border border-amber-200 space-y-1">
                            <div class="font-extrabold text-amber-800 uppercase">🚀 Trạng từ (Adv)</div>
                            <div class="leading-relaxed">${advStr}</div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                        <div class="p-3.5 rounded-xl bg-white dark:bg-slate-700 border border-sky-200 space-y-1.5">
                            <div class="font-extrabold text-sky-800 dark:text-sky-300">Collocations TOEIC:</div>
                            <ul class="space-y-1">${collItems || '<li>Chưa có dữ liệu</li>'}</ul>
                        </div>
                        <div class="p-3.5 rounded-xl bg-white dark:bg-slate-700 border border-amber-200 space-y-1.5">
                            <div class="font-extrabold text-amber-800 dark:text-amber-300">Thành ngữ & Cụm từ:</div>
                            <ul class="space-y-1">${idiomItems || '<li>Chưa có dữ liệu</li>'}</ul>
                        </div>
                    </div>
                </div>
            `;
        }

        // =========================================================================
        // 11. CONTEXTUAL VOCABULARY COPYING (CHÉP TỪ VỰNG 10 - 20 - 30 LẦN THEO NGỮ CẢNH)
        // =========================================================================
        let currentCopyCount = 10;
        let copyingSession = {
            word: 'hello',
            total: 10,
            currentIndex: 0,
            sentences: [],
            history: []
        };

        function switchTakeNoteSubMode(mode) {
            const editorEl = document.getElementById('tnEditorWorkspace');
            const copyingEl = document.getElementById('tnCopyingWorkspace');
            const editorBtn = document.getElementById('tnSubModeEditorBtn');
            const copyBtn = document.getElementById('tnSubModeCopyBtn');

            if (mode === 'copying') {
                if (editorEl) editorEl.classList.add('hidden');
                if (copyingEl) copyingEl.classList.remove('hidden');
                if (editorBtn) editorBtn.classList.remove('is-active');
                if (copyBtn) copyBtn.classList.add('is-active');
                if (!copyingSession.sentences || copyingSession.sentences.length === 0) {
                    startWordCopyingSession('hello', 10);
                }
            } else {
                if (editorEl) editorEl.classList.remove('hidden');
                if (copyingEl) copyingEl.classList.add('hidden');
                if (editorBtn) editorBtn.classList.add('is-active');
                if (copyBtn) copyBtn.classList.remove('is-active');
            }
        }

        function selectCopyingCount(count, btnEl) {
            currentCopyCount = count;
            document.querySelectorAll('.tn-copy-count-btn').forEach(b => {
                b.className = 'tn-copy-count-btn px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border font-bold text-xs hover:border-amber-400 transition';
            });
            if (btnEl) {
                btnEl.className = 'tn-copy-count-btn px-3 py-1.5 rounded-xl bg-amber-600 text-white font-bold text-xs shadow-sm transition';
            }
            const currentWord = document.getElementById('tnTargetWordInput')?.value || copyingSession.word || 'hello';
            startWordCopyingSession(currentWord, count);
        }

        function startWordCopyingSessionFromInput() {
            const input = document.getElementById('tnTargetWordInput');
            const word = (input?.value || 'hello').trim();
            startWordCopyingSession(word, currentCopyCount);
        }

        function quickStartCopyingWord(word) {
            const input = document.getElementById('tnTargetWordInput');
            if (input) input.value = word;
            startWordCopyingSession(word, currentCopyCount);
        }

        function startWordCopyingSession(word, count = 10) {
            const w = (word || 'hello').trim();
            const total = Math.min(Math.max(count, 5), 30);
            const sentences = window.generateContextSentencesForWord ? window.generateContextSentencesForWord(w, total) : [];

            copyingSession = {
                word: w,
                total: total,
                currentIndex: 0,
                sentences: sentences,
                history: []
            };

            const victoryBox = document.getElementById('copyingVictoryBox');
            if (victoryBox) victoryBox.classList.add('hidden');
            const activeCard = document.getElementById('copyingActiveCard');
            if (activeCard) activeCard.classList.remove('hidden');

            renderCurrentCopyingCard();
            renderCopyingHistory();
            showToast(`🚀 Bắt đầu luyện chép từ "${w}" (${total} lần với ${total} ngữ cảnh độc lập)!`);
        }

        function renderCurrentCopyingCard() {
            if (!copyingSession.sentences || copyingSession.sentences.length === 0) return;
            const idx = copyingSession.currentIndex;
            const total = copyingSession.total;
            const current = copyingSession.sentences[idx];
            if (!current) return;

            const wordBadge = document.getElementById('copyingWordBadge');
            if (wordBadge) wordBadge.textContent = `TỪ: ${copyingSession.word.toUpperCase()}`;

            const grammarBadge = document.getElementById('copyingGrammarBadge');
            if (grammarBadge) grammarBadge.textContent = current.rule;

            const indexLabel = document.getElementById('copyingIndexLabel');
            if (indexLabel) indexLabel.textContent = `Lần chép ${idx + 1} / ${total}`;

            const pct = Math.round(((idx) / total) * 100);
            const progressPct = document.getElementById('copyingProgressPct');
            if (progressPct) progressPct.textContent = `${pct}%`;

            const progressBar = document.getElementById('copyingProgressBar');
            if (progressBar) progressBar.style.width = `${Math.max(pct, 5)}%`;

            // Highlight target word in prompt sentence
            const regex = new RegExp(`(${copyingSession.word})`, 'gi');
            const highlighted = current.sentence.replace(regex, '<span class="px-2 py-0.5 rounded-lg bg-amber-300 text-slate-900 font-black">$1</span>');
            const promptBox = document.getElementById('copyingPromptSentence');
            if (promptBox) promptBox.innerHTML = highlighted;

            const ruleExp = document.getElementById('copyingRuleExplanation');
            if (ruleExp) ruleExp.textContent = `Ngữ pháp áp dụng: ${current.rule}`;

            const inputBox = document.getElementById('copyingInputBox');
            if (inputBox) {
                inputBox.value = '';
                inputBox.focus();
            }

            const status = document.getElementById('copyingTypingStatus');
            if (status) status.textContent = `Đang gõ: 0 ký tự`;

            const feedback = document.getElementById('copyingFeedbackBox');
            if (feedback) feedback.classList.add('hidden');
        }

        function handleCopyingLiveTyping() {
            const input = document.getElementById('copyingInputBox');
            if (!input) return;
            const typed = input.value;
            const status = document.getElementById('copyingTypingStatus');
            if (status) status.textContent = `Đang gõ: ${typed.length} ký tự`;
        }

        function verifyCopyingSubmission() {
            const input = document.getElementById('copyingInputBox');
            if (!input) return;
            const typed = input.value.trim();
            const current = copyingSession.sentences[copyingSession.currentIndex];
            if (!current) return;

            const cleanTyped = typed.toLowerCase().replace(/[^a-z0-9]/g, '');
            const cleanTarget = current.sentence.toLowerCase().replace(/[^a-z0-9]/g, '');

            if (!typed) {
                showToast('Vui lòng gõ lại câu tiếng Anh mẫu ở trên!');
                return;
            }

            // Check match (allow minor punctuation tolerance)
            const isMatch = cleanTyped === cleanTarget || cleanTarget.includes(cleanTyped) && cleanTyped.length > cleanTarget.length * 0.85;

            if (isMatch) {
                const feedback = document.getElementById('copyingFeedbackBox');
                if (feedback) feedback.classList.remove('hidden');

                // Save to history
                copyingSession.history.unshift({
                    index: copyingSession.currentIndex + 1,
                    rule: current.rule,
                    sentence: current.sentence,
                    typed: typed,
                    time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
                });

                state.xp += 5;
                updateDashboardMetrics();
                renderCopyingHistory();

                setTimeout(() => {
                    if (copyingSession.currentIndex + 1 < copyingSession.total) {
                        copyingSession.currentIndex++;
                        renderCurrentCopyingCard();
                    } else {
                        finishWordCopyingSession();
                    }
                }, 750);
            } else {
                showToast('Chưa khớp hoàn toàn với câu mẫu. Hãy kiểm tra lại chính tả hoặc bấm "Gợi ý điền nhanh"!');
            }
        }

        function fillCopyingHint() {
            const current = copyingSession.sentences[copyingSession.currentIndex];
            if (!current) return;
            const input = document.getElementById('copyingInputBox');
            if (input) {
                input.value = current.sentence;
                handleCopyingLiveTyping();
            }
        }

        function speakCurrentCopyingSentence() {
            const current = copyingSession.sentences[copyingSession.currentIndex];
            if (!current) return;
            speakText(current.sentence, 'en-US');
        }

        function prevCopyingSentence() {
            if (copyingSession.currentIndex > 0) {
                copyingSession.currentIndex--;
                renderCurrentCopyingCard();
            }
        }

        function skipCopyingSentence() {
            if (copyingSession.currentIndex + 1 < copyingSession.total) {
                copyingSession.currentIndex++;
                renderCurrentCopyingCard();
            } else {
                finishWordCopyingSession();
            }
        }

        function finishWordCopyingSession() {
            const activeCard = document.getElementById('copyingActiveCard');
            if (activeCard) activeCard.classList.add('hidden');

            const victoryBox = document.getElementById('copyingVictoryBox');
            if (victoryBox) victoryBox.classList.remove('hidden');

            const summary = document.getElementById('copyingVictorySummary');
            if (summary) {
                summary.textContent = `Bạn đã chép thành công ${copyingSession.total} lần từ vựng "${copyingSession.word}" trong ${copyingSession.total} cấu trúc ngữ pháp và ngữ cảnh độc lập!`;
            }

            state.vocabLearned++;
            if (!learnedVocabItems.find(x => (x.word || '').toLowerCase() === (copyingSession.word || '').toLowerCase())) {
                learnedVocabItems.push({
                    word: copyingSession.word,
                    meaning: `Chép thành thạo ${copyingSession.total} lần ngữ cảnh`,
                    collocation: `Chép mẫu ${copyingSession.total} câu`,
                    phonetic: '',
                    learnedAt: new Date().toISOString()
                });
            }
            updateDashboardMetrics();
            renderLearnedVocabList();
            showToast(`🎉 Xuất sắc! Bạn đã hoàn thành trọn vẹn ${copyingSession.total} lần chép từ vựng!`);
            if (window.StudySync) {
                window.StudySync.broadcastLearning('COPYING_COMPLETED', copyingSession.word, 50);
            }
        }

        function saveCopyingSessionToNotePage() {
            if (!copyingSession.sentences || copyingSession.sentences.length === 0) return;
            const newId = 'note-' + Date.now();
            const dateStr = new Date().toLocaleDateString('vi-VN');

            let rows = copyingSession.sentences.map((s, i) => `
                <div style="margin-bottom: 12px; padding: 10px; border-left: 3px solid #f59e0b; background: rgba(254, 243, 199, 0.4); border-radius: 8px;">
                    <div style="font-size: 11px; font-weight: bold; color: #92400e;">Lần chép ${i + 1} · ${s.rule}</div>
                    <div style="font-size: 14px; font-weight: 600; color: #1e293b; margin-top: 4px;">"${s.sentence}"</div>
                </div>
            `).join('');

            const contentHtml = `
                <h2>✍️ Sổ chép từ vựng: <strong style="color: #d97706;">${copyingSession.word}</strong> (${copyingSession.total} lần theo ngữ cảnh)</h2>
                <p><em>Hoàn thành ngày ${dateStr} · Phương pháp Contextual Repetition</em></p>
                <hr style="margin: 14px 0; border: none; border-top: 1px solid #e2e8f0;"/>
                ${rows}
            `;

            takeNotesList.unshift({
                id: newId,
                title: `✍️ Chép từ: ${copyingSession.word} (${copyingSession.total} lần ngữ cảnh)`,
                category: 'Từ vựng',
                paper: 'paper-lined',
                updatedAt: 'Vừa xong',
                content: contentHtml
            });

            activeNoteId = newId;
            window.takeNotesList = takeNotesList;
            window.activeNoteId = activeNoteId;
            persistTakeNotes();
            renderTakeNoteSidebarList();
            loadActiveTakeNoteIntoEditor();
            switchTakeNoteSubMode('editor');
            showToast(`🔖 Đã lưu toàn bộ ${copyingSession.total} câu chép vào trang Sổ Take Note mới!`);
        }

        function restartWordCopyingSession() {
            startWordCopyingSession(copyingSession.word, copyingSession.total);
        }

        function renderCopyingHistory() {
            const list = document.getElementById('copyingHistoryList');
            if (!list) return;
            if (!copyingSession.history || copyingSession.history.length === 0) {
                list.innerHTML = `<div class="p-4 text-center text-xs text-slate-400 italic">Chưa có câu nào được chép trong phiên này. Hãy bắt đầu gõ ở trên!</div>`;
                return;
            }

            list.innerHTML = copyingSession.history.map(item => `
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-start justify-between gap-2 text-xs">
                    <div>
                        <div class="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                            <span>✓ Lần ${item.index}:</span>
                            <span class="text-slate-500 font-normal">(${item.rule})</span>
                        </div>
                        <div class="font-extrabold text-slate-900 dark:text-white mt-0.5">"${item.sentence}"</div>
                    </div>
                    <span class="text-xs text-slate-400 shrink-0">${item.time}</span>
                </div>
            `).join('');
        }
