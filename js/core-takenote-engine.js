        // =========================================================================
        // 7. QUYỂN SỔ TAKE NOTE (DIGITAL NOTEBOOK) ENGINE
        // =========================================================================
        const defaultTakeNotes = [
            {
                id: 'note-1',
                title: '📌 Công thức Ngữ pháp TOEIC 5 giây (TART)',
                category: 'Ngữ pháp',
                paper: 'paper-lined',
                updatedAt: 'Hôm nay · 09:30',
                content: `<h3><strong>1. Quy tắc cụm Danh từ (Noun Phrase):</strong></h3><ul><li>Mạo từ (<em>a, an, the</em>) / Tính từ sở hữu (<em>his, her, our, their</em>) + <strong>[Adv] + [Adj] + Noun</strong>.</li><li>Trước giới từ (<em>in, on, at, of, for, with</em>) nếu có chỗ trống đứng sau <em>the/a</em> thì 99% điền <strong>Danh từ</strong>.</li></ul><h3><strong>2. Rút gọn Mệnh đề quan hệ:</strong></h3><ul><li>Chủ động (có tân ngữ phía sau) ➔ Dùng <span style="background-color: rgb(254, 240, 138);"><strong>V-ing</strong></span></li><li>Bị động (có giới từ <em>by, in, at, to</em> phía sau) ➔ Dùng <span style="background-color: rgb(187, 247, 208);"><strong>V3/ed</strong></span></li></ul>`
            },
            {
                id: 'note-2',
                title: '🎬 Từ vựng học qua Phim & Nghe chính tả',
                category: 'Từ vựng',
                paper: 'paper-dotted',
                updatedAt: 'Hôm nay · 10:15',
                content: `<h3><strong>Tổng hợp Collocation ăn điểm TOEIC:</strong></h3><ul><li><strong>abide by = comply with = adhere to:</strong> tuân thủ (quy định, hợp đồng)</li><li><strong>behind schedule:</strong> trễ tiến độ ≠ <strong>ahead of schedule:</strong> vượt tiến độ</li><li><strong>out of the blue:</strong> hoàn toàn bất ngờ</li><li><strong>reimburse (v) / reimbursement (n):</strong> hoàn trả chi phí công tác</li></ul>`
            }
        ];

        let takeNotesList = [];
        let activeNoteId = 'note-1';
        let currentNoteTagFilter = 'ALL';

        window.takeNotesList = takeNotesList;
        window.activeNoteId = activeNoteId;

        function _tnIdbWrite(list) {
            try {
                if (typeof indexedDB === 'undefined') return;
                const req = indexedDB.open('cung_dang_notes_idb', 1);
                req.onupgradeneeded = () => {
                    if (!req.result.objectStoreNames.contains('kv')) req.result.createObjectStore('kv');
                };
                req.onsuccess = () => {
                    try {
                        const tx = req.result.transaction('kv', 'readwrite');
                        tx.objectStore('kv').put(list, 'notes_v1');
                    } catch (err) {}
                };
            } catch (e) {}
        }

        function _tnIdbRead() {
            return new Promise((resolve) => {
                try {
                    if (typeof indexedDB === 'undefined') return resolve(null);
                    const req = indexedDB.open('cung_dang_notes_idb', 1);
                    req.onupgradeneeded = () => {
                        if (!req.result.objectStoreNames.contains('kv')) req.result.createObjectStore('kv');
                    };
                    req.onsuccess = () => {
                        try {
                            const tx = req.result.transaction('kv', 'readonly');
                            const getReq = tx.objectStore('kv').get('notes_v1');
                            getReq.onsuccess = () => resolve(Array.isArray(getReq.result) ? getReq.result : null);
                            getReq.onerror = () => resolve(null);
                        } catch (err) { resolve(null); }
                    };
                    req.onerror = () => resolve(null);
                } catch (e) { resolve(null); }
            });
        }

        function initTakeNotes() {
            try {
                const raw = localStorage.getItem('cung_dang_take_notes_v1');
                if (raw) {
                    takeNotesList = JSON.parse(raw);
                } else {
                    takeNotesList = defaultTakeNotes;
                    _tnIdbRead().then((idbNotes) => {
                        if (Array.isArray(idbNotes) && idbNotes.length > 0 && !localStorage.getItem('cung_dang_take_notes_v1')) {
                            takeNotesList = idbNotes;
                            activeNoteId = takeNotesList[0].id;
                            window.takeNotesList = takeNotesList;
                            window.activeNoteId = activeNoteId;
                            renderTakeNoteSidebarList();
                            loadActiveTakeNoteIntoEditor();
                        }
                    });
                }
            } catch (e) {
                takeNotesList = defaultTakeNotes;
            }
            if (takeNotesList.length > 0) {
                activeNoteId = takeNotesList[0].id;
                window.activeNoteId = activeNoteId;
            }
            window.takeNotesList = takeNotesList;
            renderTakeNoteSidebarList();
            loadActiveTakeNoteIntoEditor();
        }

        function persistTakeNotes() {
            try {
                if (window.takeNotesList && Array.isArray(window.takeNotesList)) {
                    takeNotesList = window.takeNotesList;
                }
                if (window.activeNoteId) {
                    activeNoteId = window.activeNoteId;
                }
                window.takeNotesList = takeNotesList;
                window.activeNoteId = activeNoteId;
                _tnIdbWrite(takeNotesList);
                localStorage.setItem('cung_dang_take_notes_v1', JSON.stringify(takeNotesList));
            } catch (e) {
                if (e && (e.name === 'QuotaExceededError' || e.code === 22)) {
                    // Quota exceeded in 5MB localStorage: IndexedDB already retains full notes & images
                    try { localStorage.removeItem('cung_dang_take_notes_v1'); } catch (err2) {}
                }
            }
        }

        function filterTakeNoteTag(tag, btnEl) {
            currentNoteTagFilter = tag;
            document.querySelectorAll('.tn-tag-btn').forEach(b => {
                b.className = 'tn-tag-btn px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold';
            });
            btnEl.className = 'tn-tag-btn px-2.5 py-1 rounded-lg bg-amber-600 text-white text-xs font-bold';
            renderTakeNoteSidebarList();
        }

        function renderTakeNoteSidebarList() {
            const listEl = document.getElementById('takeNotePagesList');
            if (!listEl) return;
            const q = (document.getElementById('takeNoteSearchInput')?.value || '').toLowerCase().trim();

            const filtered = takeNotesList.filter(n => {
                const matchTag = currentNoteTagFilter === 'ALL' || n.category === currentNoteTagFilter;
                const searchablePreview = (n.previewText || n.content.slice(0, 600)).toLowerCase();
                const matchQ = !q || n.title.toLowerCase().includes(q) || searchablePreview.includes(q);
                return matchTag && matchQ;
            });

            if (filtered.length === 0) {
                listEl.innerHTML = `<div class="text-center py-8 text-xs text-slate-400">Không tìm thấy trang ghi chú nào.</div>`;
                return;
            }

            listEl.innerHTML = filtered.map(n => {
                const isActive = n.id === activeNoteId;
                const plainPreview = (n.previewText || n.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 68);
                return `
                    <div onclick="selectTakeNotePage('${n.id}')" class="cursor-pointer p-3.5 rounded-2xl border transition ${isActive ? 'bg-amber-50/90 border-amber-400 shadow-sm dark:bg-slate-800' : 'bg-white dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700 hover:border-amber-300'}">
                        <div class="flex items-center justify-between gap-2 mb-1">
                            <span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-extrabold">${n.category}</span>
                            <span class="text-xs text-slate-400">${n.updatedAt}</span>
                        </div>
                        <div class="text-[13.5px] font-extrabold text-slate-900 dark:text-white truncate">${n.title || 'Trang ghi chú chưa đặt tên'}</div>
                        <div class="text-xs text-slate-500 truncate mt-0.5">${plainPreview || 'Trang giấy trống...'}</div>
                    </div>
                `;
            }).join('');
        }

        function selectTakeNotePage(id) {
            activeNoteId = id;
            window.activeNoteId = id;
            renderTakeNoteSidebarList();
            loadActiveTakeNoteIntoEditor();
        }

        function loadActiveTakeNoteIntoEditor() {
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (!note) return;

            // Đóng PDF Studio cũ để giải phóng bộ nhớ khi chuyển trang ghi chú
            if (window.PdfStudio && window.PdfStudio.pdfDoc) {
                window.PdfStudio.destroy();
                const studioWorkspace = document.getElementById('pdfStudioWorkspace');
                if (studioWorkspace) studioWorkspace.remove();
            }

            const titleInput = document.getElementById('takeNoteTitleInput');
            const catSelect = document.getElementById('takeNoteCategorySelect');
            const paperSelect = document.getElementById('takeNotePaperStyle');
            const paperEl = document.getElementById('takeNoteEditorPaper');
            const tsEl = document.getElementById('takeNoteTimestamp');

            if (titleInput) titleInput.value = note.title;
            if (catSelect) catSelect.value = note.category;
            if (paperSelect) paperSelect.value = note.paper || 'paper-lined';
            if (paperEl) {
                paperEl.className = `${note.paper || 'paper-lined'} w-full min-h-[480px] lg:min-h-[calc(100vh-270px)] pt-5 px-6 pb-6 rounded-2xl border border-amber-200/90 dark:border-slate-700 focus:outline-none text-[15px] text-slate-800 dark:text-slate-100 shadow-inner overflow-y-auto`;
                paperEl.innerHTML = note.content;
                if (window.TakeNoteHybridEditor) window.TakeNoteHybridEditor.sanitizeTakeNoteDom(paperEl);
            }
            if (tsEl) tsEl.textContent = `Cập nhật: ${note.updatedAt}`;
            renderAttachedFilesBar(note);
            updateTakeNoteWordCount();
            if (window.TakeNoteHybridEditor) window.TakeNoteHybridEditor.updateBreadcrumbs();
        }

        function renderAttachedFilesBar(note) {
            const bar = document.getElementById('takeNoteAttachedFilesBar');
            const listEl = document.getElementById('takeNoteAttachedFilesList');
            if (!bar || !listEl) return;

            const files = note.attachedFiles || [];
            if (files.length === 0) {
                bar.classList.add('hidden');
                listEl.innerHTML = '';
                return;
            }

            bar.classList.remove('hidden');
            listEl.innerHTML = files.map((f, idx) => `
                <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-slate-700 text-xs shadow-sm">
                    <span class="font-extrabold text-indigo-600">${f.badge}</span>
                    <span class="font-bold text-slate-800 dark:text-slate-200 max-w-[180px] truncate" title="${f.name}">${f.name}</span>
                    <span class="text-xs text-slate-400">(${f.sizeFormatted})</span>
                    ${f.isPdf || (f.badge && f.badge.includes('PDF'))
                        ? `<button onclick="openExistingPdfInStudio('${f.fileId || ''}', '${escapeHtmlText(f.name)}', '${f.blockId}')" class="text-xs font-extrabold text-rose-600 hover:underline" title="Mở trong PDF Studio tương tác">⚡ Mở PDF Studio</button>`
                        : `<button onclick="scrollToImportedDoc('${f.blockId}')" class="text-xs font-bold text-blue-600 hover:underline" title="Di chuyển tới nội dung file này">Xem & Sửa</button>`
                    }
                </div>
            `).join('');
        }

        function scrollToImportedDoc(blockId) {
            const el = document.getElementById(blockId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('ring-2', 'ring-amber-500');
                setTimeout(() => el.classList.remove('ring-2', 'ring-amber-500'), 2000);
            }
        }

        function formatByteSize(bytes) {
            if (!bytes || bytes < 1024) return (bytes || 0) + ' B';
            if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
            return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
        }

        function handleNoteDragOver(e) {
            e.preventDefault();
            e.stopPropagation();
            const banner = document.getElementById('takeNoteDropBanner');
            const paper = document.getElementById('takeNoteEditorPaper');
            if (banner) banner.classList.add('dropzone-active');
            if (paper) paper.classList.add('dropzone-active');
        }

        function handleNoteDragLeave(e) {
            e.preventDefault();
            e.stopPropagation();
            const banner = document.getElementById('takeNoteDropBanner');
            const paper = document.getElementById('takeNoteEditorPaper');
            if (banner) banner.classList.remove('dropzone-active');
            if (paper) paper.classList.remove('dropzone-active');
        }

        async function handleNoteFileDrop(e) {
            e.preventDefault();
            e.stopPropagation();
            handleNoteDragLeave(e);
            const files = e.dataTransfer?.files;
            if (files && files.length > 0) {
                await processMultipleNoteFiles(Array.from(files));
            }
        }

        async function handleNoteFileSelect(e) {
            const files = e.target?.files;
            if (files && files.length > 0) {
                await processMultipleNoteFiles(Array.from(files));
                e.target.value = '';
            }
        }

        async function processMultipleNoteFiles(fileArray) {
            const badge = document.getElementById('noteFileProcessingBadge');
            if (badge) badge.classList.remove('hidden');

            for (const file of fileArray) {
                await importSingleFileIntoNote(file);
            }

            if (badge) badge.classList.add('hidden');
            saveCurrentTakeNote();
        }

        async function importSingleFileIntoNote(file) {
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (!note) return;
            if (!note.attachedFiles) note.attachedFiles = [];

            const fileName = file.name || 'Tai_lieu';
            const ext = (fileName.split('.').pop() || '').toLowerCase();
            const blockId = 'doc-block-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
            const sizeFormatted = formatByteSize(file.size);
            const editor = document.getElementById('takeNoteEditorPaper');

            // Update note title if it's a fresh blank note
            if (note.title === '📝 Trang ghi chú mới' || !note.title.trim()) {
                note.title = `📂 ${fileName}`;
                const titleInput = document.getElementById('takeNoteTitleInput');
                if (titleInput) titleInput.value = note.title;
                note.category = 'Tài liệu File';
                const catSelect = document.getElementById('takeNoteCategorySelect');
                if (catSelect) catSelect.value = 'Tài liệu File';
            }

            try {
                let badgeLabel = '📄 FILE';
                let extractedHtml = '';
                let pdfFileId = null;

                // 1. WORD (.docx & .doc) -> Full Editable HTML (Handles both modern .docx and legacy binary OLE2 .doc)
                if (ext === 'docx' || ext === 'doc') {
                    badgeLabel = '📘 WORD';
                    if (!window.mammoth && window.DocumentToolkit) {
                        await window.DocumentToolkit.ensureWordMammoth();
                    }
                    const arrayBuffer = await file.arrayBuffer();
                    extractedHtml = await parseWordFileToCleanHtml(arrayBuffer, ext, fileName);
                }
                // 2. PDF (.pdf) -> Chuyên biệt với Interactive PDF Studio & IndexedDB binary caching
                else if (ext === 'pdf' || file.type === 'application/pdf') {
                    badgeLabel = '📕 PDF';
                    if (!window.pdfjsLib && window.DocumentToolkit) {
                        await window.DocumentToolkit.ensurePdfJs();
                    }
                    pdfFileId = 'pdf-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
                    const arrayBuffer = await file.arrayBuffer();

                    // Lưu file vào IndexedDB (không làm tràn localStorage 5MB)
                    if ((!window.PdfStudio || !window.PdfStorage) && window.DocumentToolkit && typeof window.DocumentToolkit.ensurePdfStudio === 'function') {
                        await window.DocumentToolkit.ensurePdfStudio();
                    }
                    if (window.PdfStorage) {
                        await window.PdfStorage.save(pdfFileId, arrayBuffer);
                    }

                    // Tải document với PDF.js để lấy số trang
                    let numPages = 1;
                    try {
                        const pdfDoc = await window.pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer.slice(0)) }).promise;
                        numPages = pdfDoc.numPages;
                    } catch (e) {
                        console.warn('Cannot pre-read PDF pages count:', e);
                    }

                    // Mở trực tiếp trong PDF Studio workspace ở chế độ Studio
                    if (window.PdfStudio) {
                        setTimeout(() => {
                            window.PdfStudio.openPdf(arrayBuffer, {
                                noteId: activeNoteId,
                                fileName: fileName,
                                fileId: pdfFileId,
                                fileSizeFormatted: sizeFormatted,
                                blockId: blockId
                            });
                        }, 50);
                    }

                    // Tạo khối thẻ Card nhẹ nhàng trên trang giấy (chỉ vài trăm bytes, không chứa base64 làm hỏng localStorage)
                    extractedHtml = `
                        <div class="my-3 p-4 rounded-2xl bg-rose-50/80 dark:bg-slate-800 border-2 border-rose-200 dark:border-rose-900/60 shadow-xs select-none">
                            <div class="flex flex-wrap items-center justify-between gap-3">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                                        <i class="fa-solid fa-file-pdf"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-sm text-slate-800 dark:text-slate-100">${escapeHtmlText(fileName)}</h4>
                                        <p class="text-xs text-slate-500 dark:text-slate-400">Tài liệu PDF • ${numPages} trang • ${sizeFormatted} • Đã nạp vào PDF Studio</p>
                                    </div>
                                </div>
                                <div class="flex flex-wrap items-center gap-2">
                                    <button onclick="openExistingPdfInStudio('${pdfFileId}', '${escapeHtmlText(fileName)}', '${blockId}')" class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 transition">
                                        <i class="fa-solid fa-bolt"></i>
                                        <span>Mở trong PDF Studio</span>
                                    </button>
                                    <button onclick="PdfStudio && PdfStudio.exportPdf()" class="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border border-rose-200 text-xs font-bold transition">
                                        <i class="fa-solid fa-download mr-1"></i> Xuất PDF mới
                                    </button>
                                </div>
                            </div>
                            <div class="mt-3 pt-2.5 border-t border-rose-200/60 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300">
                                <p class="font-medium italic">💡 <strong>Mẹo:</strong> Tài liệu đang mở trong <strong>PDF Studio</strong> phía trên. Bạn có thể lật trang, phóng to, xoay trang, tô sáng (Highlight), thêm chữ mới, che nội dung cũ và quét chữ ảnh (OCR) mà không làm vỡ định dạng trang.</p>
                            </div>
                        </div>
                    `;
                }
                // 3. EXCEL / CSV (.xlsx, .xls, .csv) -> Interactive Editable Table via SheetJS
                else if (['xlsx', 'xls', 'csv'].includes(ext)) {
                    badgeLabel = '📗 EXCEL';
                    if (!window.XLSX && window.DocumentToolkit) {
                        await window.DocumentToolkit.ensureExcelSheetJs();
                    }
                    if (window.XLSX) {
                        const arrayBuffer = await file.arrayBuffer();
                        const workbook = window.XLSX.read(arrayBuffer, { type: 'array' });
                        let sheetsHtml = '';
                        workbook.SheetNames.forEach((sheetName) => {
                            const worksheet = workbook.Sheets[sheetName];
                            const tableHtml = window.XLSX.utils.sheet_to_html(worksheet, { editable: true });
                            sheetsHtml += `
                                <div class="my-3">
                                    <div class="text-xs font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-t-lg border border-emerald-200">
                                        📊 Bảng tính (Sheet): ${sheetName} — Nhấn vào bất kỳ ô nào để chỉnh sửa số liệu
                                    </div>
                                    <div class="overflow-x-auto">${tableHtml}</div>
                                </div>
                            `;
                        });
                        extractedHtml = sheetsHtml;
                    }
                }
                // 4. IMAGES (.png, .jpg, .jpeg, .webp, .gif, .svg)
                else if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg'].includes(ext) || file.type.startsWith('image/')) {
                    badgeLabel = '🖼️ ẢNH';
                    const dataUrl = await readFileAsDataURL(file);
                    extractedHtml = `
                        <div class="my-2 text-center">
                            <img src="${dataUrl}" alt="${fileName}" class="max-w-full h-auto rounded-xl border border-slate-200 mx-auto shadow-sm" style="max-height: 520px;" />
                            <p class="text-xs text-slate-500 mt-1.5">✍️ <em>Ghi chú cho ảnh "${fileName}": Nhập mô tả hoặc từ vựng cần nhớ tại đây...</em></p>
                        </div>
                    `;
                }
                // 5. AUDIO / VIDEO (.mp3, .wav, .ogg, .mp4, .webm)
                else if (file.type.startsWith('audio/') || file.type.startsWith('video/') || ['mp3', 'wav', 'ogg', 'mp4'].includes(ext)) {
                    badgeLabel = '🎧 MEDIA';
                    const blobUrl = URL.createObjectURL(file);
                    const isVideo = file.type.startsWith('video/') || ext === 'mp4';
                    extractedHtml = `
                        <div class="my-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200">
                            ${isVideo
                                ? `<video controls src="${blobUrl}" class="w-full max-h-[360px] rounded-lg"></video>`
                                : `<audio controls src="${blobUrl}" class="w-full"></audio>`
                            }
                            <p class="mt-2 text-xs font-semibold text-indigo-700">📝 Bản chép lời / Ghi chú nội dung nghe (Bạn có thể gõ trực tiếp vào đây):</p>
                            <p>Nhập nội dung bạn nghe được từ file <strong>${fileName}</strong>...</p>
                        </div>
                    `;
                }
                // 6. ANY TEXT / MARKDOWN / CODE / HTML / JSON / SUBTITLES (.txt, .md, .srt, .html, .js, .py, etc.)
                else {
                    badgeLabel = '📝 TEXT';
                    const rawText = await readFileAsText(file);
                    const safeHtml = escapeHtmlText(rawText)
                        .split(/\r\n|\r|\n/)
                        .map(line => line.trim() ? `<p>${line}</p>` : '<p><br></p>')
                        .join('');
                    extractedHtml = safeHtml || '<p><em>File trống hoặc chưa có ký tự văn bản.</em></p>';
                }

                // Append metadata record
                const attachedRecord = {
                    name: fileName,
                    sizeFormatted: sizeFormatted,
                    badge: badgeLabel,
                    blockId: blockId
                };
                if (pdfFileId) {
                    attachedRecord.isPdf = true;
                    attachedRecord.fileId = pdfFileId;
                }
                note.attachedFiles.push(attachedRecord);

                // Build Interactive Editable Document Container inside the Note Paper
                const documentSectionHtml = `
                    <div id="${blockId}" class="doc-imported-block">
                        <div contenteditable="false" class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-200 dark:border-slate-700 select-none">
                            <div class="flex items-center gap-2">
                                <span class="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">${badgeLabel}</span>
                                <strong class="text-sm text-slate-900 dark:text-white">${fileName}</strong>
                                <span class="text-xs text-slate-400">(${sizeFormatted})</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">✏️ Đọc & Chỉnh sửa trực tiếp</span>
                                <button onclick="removeImportedDocBlock('${blockId}')" class="px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold">Xóa khối file</button>
                            </div>
                        </div>
                        <div class="imported-doc-editable-body space-y-2 text-[14.5px] leading-relaxed">
                            ${extractedHtml}
                        </div>
                    </div>
                    <p><br></p>
                `;

                editor.insertAdjacentHTML('beforeend', documentSectionHtml);
                renderAttachedFilesBar(note);
                const newBlockEl = document.getElementById(blockId);
                if (newBlockEl) {
                    newBlockEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                showToast(`📂 Đã đọc hoàn chỉnh nội dung file "${fileName}"! Bạn có thể bấm vào chữ hoặc bảng để sửa trực tiếp.`);
            } catch (err) {
                console.error('File import error:', err);
                const fallbackId = 'doc-err-' + Date.now();
                editor.insertAdjacentHTML('beforeend', `
                    <div id="${fallbackId}" class="doc-imported-block">
                        <p><strong>📂 ${escapeHtmlText(fileName)} (${sizeFormatted})</strong></p>
                        <p class="text-xs text-rose-600">Không thể phân tích tự động cấu trúc nâng cao của file này (${escapeHtmlText(err.message || 'Lỗi định dạng')}). Bạn có thể nhập hoặc dán nội dung trực tiếp vào bên dưới:</p>
                        <p><br></p>
                    </div>
                `);
                showToast(`⚠️ File "${fileName}" có cấu trúc đặc biệt, đã tạo khung soạn thảo cho bạn.`);
            }
        }

        async function parseWordFileToCleanHtml(arrayBuffer, ext, fileName) {
            const bytes = new Uint8Array(arrayBuffer);

            // Case 1: Check if file has ZIP header (PK\x03\x04) -> Modern .docx format
            const isZipContainer = bytes.length > 4 &&
                bytes[0] === 0x50 && bytes[1] === 0x4B && bytes[2] === 0x03 && bytes[3] === 0x04;

            if (isZipContainer) {
                if (window.mammoth) {
                    try {
                        const result = await window.mammoth.convertToHtml(
                            { arrayBuffer: arrayBuffer },
                            {
                                styleMap: [
                                    "p[style-name='Title'] => h1:fresh",
                                    "p[style-name='Heading 1'] => h2:fresh",
                                    "p[style-name='Heading 2'] => h3:fresh",
                                    "u => u"
                                ]
                            }
                        );
                        if (result && result.value && result.value.trim()) {
                            return result.value;
                        }
                    } catch (mammothErr) {
                        console.warn('Mammoth fallback to direct XML parser:', mammothErr);
                    }
                }
                // Fallback direct XML extraction from word/document.xml using SheetJS CFB ZIP reader
                const xmlFallback = extractDocxXmlViaCFB(bytes);
                if (xmlFallback) return xmlFallback;
            }

            // Case 2: Check if file is HTML / XML / MHTML saved with .doc extension
            const headAscii = new TextDecoder('ascii', { fatal: false }).decode(bytes.subarray(0, Math.min(512, bytes.length)));
            if (
                headAscii.includes('<html') ||
                headAscii.includes('<HTML') ||
                headAscii.includes('<!DOCTYPE') ||
                headAscii.includes('<w:WordDocument') ||
                headAscii.includes('MIME-Version:')
            ) {
                const isUtf16Le = bytes[0] === 0xFF && bytes[1] === 0xFE;
                const fullHtml = new TextDecoder(isUtf16Le ? 'utf-16le' : 'utf-8', { fatal: false }).decode(bytes);
                const bodyMatch = fullHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
                return bodyMatch ? bodyMatch[1] : fullHtml;
            }

            // Case 3: Check if file is RTF saved with .doc extension
            if (headAscii.trimStart().startsWith('{\\rtf')) {
                return parseRtfBytesToHtml(bytes);
            }

            // Case 4: Legacy Microsoft Word 97-2003 Binary OLE2 Compound File (.doc starting with D0 CF 11 E0)
            return parseLegacyOle2WordDoc(bytes);
        }

        function extractDocxXmlViaCFB(bytes) {
            try {
                if (!window.XLSX || !window.XLSX.CFB) return '';
                const cfb = window.XLSX.CFB.read(bytes, { type: 'array' });
                const docXmlEntry = window.XLSX.CFB.find(cfb, 'word/document.xml');
                if (!docXmlEntry || !docXmlEntry.content) return '';
                const xmlStr = new TextDecoder('utf-8').decode(new Uint8Array(docXmlEntry.content));
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');
                const body = xmlDoc.getElementsByTagName('w:body')[0] || xmlDoc.documentElement;
                let htmlOut = '';

                Array.from(body.childNodes).forEach(node => {
                    if (node.nodeName === 'w:p') {
                        const texts = Array.from(node.getElementsByTagName('w:t')).map(t => t.textContent).join('');
                        if (texts.trim()) {
                            htmlOut += `<p>${escapeHtmlText(texts)}</p>`;
                        }
                    } else if (node.nodeName === 'w:tbl') {
                        const rows = Array.from(node.getElementsByTagName('w:tr'));
                        let tblHtml = '<table><tbody>';
                        rows.forEach((tr, rIdx) => {
                            tblHtml += '<tr>';
                            const cells = Array.from(tr.getElementsByTagName('w:tc'));
                            cells.forEach(tc => {
                                const cellText = Array.from(tc.getElementsByTagName('w:t')).map(t => t.textContent).join(' ');
                                const tag = rIdx === 0 ? 'th' : 'td';
                                tblHtml += `<${tag}>${escapeHtmlText(cellText)}</${tag}>`;
                            });
                            tblHtml += '</tr>';
                        });
                        tblHtml += '</tbody></table>';
                        htmlOut += tblHtml;
                    }
                });
                return htmlOut;
            } catch (e) {
                return '';
            }
        }

        function decodeCp1252Bytes(uint8Slice) {
            try {
                return new TextDecoder('windows-1252', { fatal: false }).decode(uint8Slice);
            } catch (e) {
                let s = '';
                for (let i = 0; i < uint8Slice.length; i++) {
                    s += String.fromCharCode(uint8Slice[i]);
                }
                return s;
            }
        }

        function parseLegacyOle2WordDoc(bytes) {
            let extractedText = '';

            // 1. Parse exact MS-DOC FIB & Clx Piece Table via SheetJS CFB reader
            if (window.XLSX && window.XLSX.CFB) {
                try {
                    const cfb = window.XLSX.CFB.read(bytes, { type: 'array' });
                    const wordEntry = window.XLSX.CFB.find(cfb, 'WordDocument');
                    if (wordEntry && wordEntry.content) {
                        const wordDocBuf = new Uint8Array(wordEntry.content);
                        const dv = new DataView(wordDocBuf.buffer, wordDocBuf.byteOffset, wordDocBuf.byteLength);
                        const wIdent = dv.getUint16(0, true);

                        if (wIdent === 0xA5EC && wordDocBuf.byteLength >= 0x01AA) {
                            const flags = dv.getUint16(0x000A, true);
                            const use1Table = (flags & 0x0200) !== 0;
                            const fcMin = dv.getUint32(0x0018, true);
                            const fcMac = dv.getUint32(0x001C, true);
                            const ccpText = dv.getInt32(0x004C, true);

                            // Dynamically locate fcClx and lcbClx in FIB
                            const csw = dv.getUint16(0x0020, true);
                            const offsetCslw = 0x0020 + 2 + csw * 2;
                            const cslw = dv.getUint16(offsetCslw, true);
                            const offsetCbRgFcLcb = offsetCslw + 2 + cslw * 4;
                            const fcClxOffset = offsetCbRgFcLcb + 2 + 33 * 8;

                            let fcClx = 0;
                            let lcbClx = 0;
                            if (fcClxOffset + 8 <= wordDocBuf.byteLength) {
                                fcClx = dv.getUint32(fcClxOffset, true);
                                lcbClx = dv.getUint32(fcClxOffset + 4, true);
                            }

                            const tableStreamName = use1Table ? '1Table' : '0Table';
                            const tableEntry = window.XLSX.CFB.find(cfb, tableStreamName) ||
                                               window.XLSX.CFB.find(cfb, '1Table') ||
                                               window.XLSX.CFB.find(cfb, '0Table');

                            if (tableEntry && tableEntry.content && lcbClx > 0) {
                                const tableBuf = new Uint8Array(tableEntry.content);
                                if (fcClx + lcbClx <= tableBuf.byteLength) {
                                    const clxBytes = tableBuf.subarray(fcClx, fcClx + lcbClx);
                                    let pos = 0;
                                    // Skip Prc records (clxt === 0x01)
                                    while (pos < clxBytes.length && clxBytes[pos] === 0x01) {
                                        const cbGrpprl = new DataView(clxBytes.buffer, clxBytes.byteOffset + pos + 1, 2).getUint16(0, true);
                                        pos += 3 + cbGrpprl;
                                    }
                                    // Read Pcdt record (clxt === 0x02)
                                    if (pos < clxBytes.length && clxBytes[pos] === 0x02) {
                                        const lcbPlcfPcd = new DataView(clxBytes.buffer, clxBytes.byteOffset + pos + 1, 4).getUint32(0, true);
                                        const plcfStart = pos + 5;
                                        const numPieces = Math.floor((lcbPlcfPcd - 4) / 12);
                                        const cpView = new DataView(clxBytes.buffer, clxBytes.byteOffset + plcfStart, lcbPlcfPcd);

                                        let pieceText = '';
                                        for (let i = 0; i < numPieces; i++) {
                                            const cpStart = cpView.getUint32(i * 4, true);
                                            const cpEnd = cpView.getUint32((i + 1) * 4, true);
                                            const charCount = cpEnd - cpStart;
                                            if (charCount <= 0 || charCount > 500000) continue;

                                            const pcdOffset = (numPieces + 1) * 4 + i * 8;
                                            const fcCompressed = cpView.getUint32(pcdOffset + 2, true);
                                            const isCompressed = (fcCompressed & 0x40000000) !== 0;

                                            if (isCompressed) {
                                                const byteOffset = (fcCompressed & 0x3FFFFFFF) >>> 1;
                                                const endOffset = Math.min(wordDocBuf.byteLength, byteOffset + charCount);
                                                if (byteOffset < endOffset) {
                                                    pieceText += decodeCp1252Bytes(wordDocBuf.subarray(byteOffset, endOffset));
                                                }
                                            } else {
                                                const byteOffset = (fcCompressed & 0x3FFFFFFF);
                                                const endOffset = Math.min(wordDocBuf.byteLength, byteOffset + charCount * 2);
                                                if (byteOffset < endOffset) {
                                                    pieceText += new TextDecoder('utf-16le', { fatal: false }).decode(
                                                        wordDocBuf.subarray(byteOffset, endOffset)
                                                    );
                                                }
                                            }
                                        }

                                        if (ccpText > 0 && pieceText.length > ccpText) {
                                            pieceText = pieceText.slice(0, ccpText);
                                        }
                                        extractedText = pieceText;
                                    }
                                }
                            }

                            // Fallback within WordDocument stream between fcMin and fcMac if Clx Piece Table was not used
                            if (!extractedText.trim() && fcMin > 0 && fcMac > fcMin && fcMac <= wordDocBuf.byteLength) {
                                extractedText = smartDecodeMixedWordBuffer(wordDocBuf.subarray(fcMin, fcMac));
                            }
                        }
                    }
                } catch (cfbErr) {
                    console.warn('OLE2 CFB parse fallback:', cfbErr);
                }
            }

            // 2. Fallback smart UTF-16LE / CP1252 scan if stream extraction returned empty
            if (!extractedText.trim()) {
                extractedText = smartDecodeMixedWordBuffer(bytes);
            }

            return formatMsDocTextToRichHtml(extractedText);
        }

        function smartDecodeMixedWordBuffer(buf) {
            // Detects UTF-16LE Vietnamese/Unicode runs vs 8-bit ASCII runs without leaking binary headers
            let out = '';
            let i = 0;
            while (i + 1 < buf.length) {
                const b0 = buf[i];
                const b1 = buf[i + 1];
                const code = b0 | (b1 << 8);
                const isValidViOrLatinUtf16 =
                    (code === 0x0007 || code === 0x0009 || code === 0x000A || code === 0x000D) ||
                    (code >= 0x0020 && code <= 0x007E) ||
                    (code >= 0x00A0 && code <= 0x024F) ||
                    (code >= 0x1E00 && code <= 0x1EFF) ||
                    (code >= 0x2000 && code <= 0x206F);

                if (isValidViOrLatinUtf16) {
                    let run = '';
                    let j = i;
                    while (j + 1 < buf.length) {
                        const c = buf[j] | (buf[j + 1] << 8);
                        if (
                            c === 0x0007 || c === 0x0009 || c === 0x000A || c === 0x000D ||
                            (c >= 0x0020 && c <= 0x007E) ||
                            (c >= 0x00A0 && c <= 0x024F) ||
                            (c >= 0x1E00 && c <= 0x1EFF) ||
                            (c >= 0x2000 && c <= 0x206F)
                        ) {
                            run += String.fromCharCode(c);
                            j += 2;
                        } else {
                            break;
                        }
                    }
                    if (run.trim().length >= 8) {
                        out += run + '\r';
                        i = j;
                        continue;
                    }
                }
                i += 2;
            }
            return out;
        }

        function formatMsDocTextToRichHtml(rawText) {
            if (!rawText || !rawText.trim()) {
                return '<p><em>Không tìm thấy văn bản trong file Word này.</em></p>';
            }

            // 1. Clean Word field codes (\x13 ... \x14 visible \x15)
            let cleaned = rawText
                .replace(/\x13[^\x14\x15]*\x14([^\x15]*)\x15/g, '$1')
                .replace(/\x13[^\x15]*\x15/g, '')
                .replace(/\x0B/g, '\n')
                .replace(/[\x00-\x06\x08\x0C\x0E-\x1F]/g, '');

            // 2. Reconstruct MS-DOC Tables (cells delimited by \x07, rows delimited by double \x07) and normal paragraphs (\r or \n)
            const htmlParts = [];
            let currentTableRows = [];

            function flushTable() {
                if (currentTableRows.length === 0) return;
                const maxCols = Math.max(...currentTableRows.map(r => r.length));
                let tbl = '<table class="w-full border-collapse my-3"><tbody>';
                currentTableRows.forEach((row, rIdx) => {
                    tbl += '<tr>';
                    for (let c = 0; c < maxCols; c++) {
                        const cellVal = (row[c] || '').trim();
                        const tag = rIdx === 0 ? 'th' : 'td';
                        const formattedCell = escapeHtmlText(cellVal).replace(/\r\n|\r|\n/g, '<br>');
                        tbl += `<${tag}>${formattedCell}</${tag}>`;
                    }
                    tbl += '</tr>';
                });
                tbl += '</tbody></table>';
                htmlParts.push(tbl);
                currentTableRows = [];
            }

            function renderNormalParagraph(paraText) {
                const trimmed = paraText.trim();
                if (!trimmed) return;
                // Filter out stray binary header artifacts like "bjbj" if any
                if (/^(bjbj|jbjb|\W+)$/i.test(trimmed) && trimmed.length < 12) return;

                // Split inline numbered sections if they were written without line breaks
                const isAllCapsHeading = trimmed.length <= 90 && trimmed === trimmed.toUpperCase() && /[A-ZÀ-Ỵ]/.test(trimmed);
                if (isAllCapsHeading) {
                    htmlParts.push(`<h2 class="text-base font-extrabold text-slate-900 dark:text-white mt-3 mb-1 text-center">${escapeHtmlText(trimmed)}</h2>`);
                } else if (/^(\d+\.|[IVX]+\.|Câu\s+\d+|Phần\s+\d+|Mục\s+\d+)/i.test(trimmed)) {
                    htmlParts.push(`<p class="font-semibold text-slate-900 dark:text-white mt-1.5">${escapeHtmlText(trimmed)}</p>`);
                } else {
                    htmlParts.push(`<p>${escapeHtmlText(trimmed)}</p>`);
                }
            }

            if (cleaned.includes('\x07')) {
                // Split by table row terminator (\x07 followed by optional \r/\n and another \x07)
                const rowBlocks = cleaned.split(/\x07[\r\n\s]*\x07/);

                rowBlocks.forEach((block) => {
                    if (!block.includes('\x07')) {
                        // Pure paragraphs after the last table row
                        flushTable();
                        block.split(/\r\n|\r|\n/).forEach(p => renderNormalParagraph(p));
                    } else {
                        const cells = block.split('\x07');
                        // The first segment (cells[0]) may contain normal paragraphs before the table starts!
                        if (currentTableRows.length === 0 && /[\r\n]/.test(cells[0])) {
                            const preLines = cells[0].split(/\r\n|\r|\n/);
                            const firstCellCandidate = preLines.pop();
                            preLines.forEach(p => renderNormalParagraph(p));
                            cells[0] = firstCellCandidate || '';
                        }
                        const cleanedCells = cells.map(c => c.trim());
                        if (cleanedCells.some(Boolean)) {
                            currentTableRows.push(cleanedCells);
                        }
                    }
                });
                flushTable();
            } else {
                cleaned.split(/\r\n|\r|\n/).forEach(p => renderNormalParagraph(p));
            }

            return htmlParts.join('\n') || '<p><em>File Word không có nội dung văn bản.</em></p>';
        }

        function parseRtfBytesToHtml(bytes) {
            const raw = decodeCp1252Bytes(bytes);
            const text = raw
                .replace(/\\par\b/g, '\n')
                .replace(/\\line\b/g, '\n')
                .replace(/\\tab\b/g, '\t')
                .replace(/\\u(-?\d+)\??/g, (_, code) => {
                    const c = parseInt(code, 10);
                    return String.fromCharCode(c < 0 ? c + 65536 : c);
                })
                .replace(/\\'([0-9a-fA-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
                .replace(/\\[a-zA-Z]+\d*\s?/g, '')
                .replace(/[{}]/g, '');
            return formatMsDocTextToRichHtml(text);
        }

        async function loadPdfDocumentSafely(arrayBuffer) {
            const pdfParams = {
                data: new Uint8Array(arrayBuffer),
                cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/',
                cMapPacked: true,
                standardFontDataUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/standard_fonts/'
            };
            try {
                return await window.pdfjsLib.getDocument(pdfParams).promise;
            } catch (workerErr) {
                console.warn('Retrying PDF.js with disableWorker=true:', workerErr);
                return await window.pdfjsLib.getDocument({ ...pdfParams, disableWorker: true }).promise;
            }
        }

        function canvasToBlobUrl(canvas) {
            return new Promise((resolve) => {
                // Luôn sử dụng Data URL (Base64) để ảnh lưu trữ vĩnh viễn và đồng bộ nguyên vẹn sang điện thoại
                try {
                    resolve(canvas.toDataURL('image/jpeg', 0.85));
                } catch (e) {
                    resolve('');
                }
            });
        }

        async function parsePdfIntoEditableHtmlAndPages(file, blockId) {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await loadPdfDocumentSafely(arrayBuffer);
            const totalPages = pdf.numPages;

            let allPagesHtml = `
                <div contenteditable="false" class="p-3 mb-3 rounded-xl bg-rose-50/90 dark:bg-slate-800 border border-rose-200 dark:border-slate-700 text-xs text-rose-900 dark:text-rose-200 flex flex-wrap items-center justify-between gap-2">
                    <span>📕 <strong>Tài liệu PDF (${totalPages} trang):</strong> Đã hiển thị bản xem trang PDF gốc sắc nét kèm <strong>lớp văn bản tiếng Việt chỉnh sửa trực tiếp như Word</strong> ở mỗi trang.</span>
                    <button onclick="togglePdfVisualCanvases('${blockId}')" class="px-3 py-1 rounded-lg bg-white hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs shadow-sm transition">Ẩn/Hiện trang ảnh PDF gốc</button>
                </div>
            `;

            for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const textContent = await page.getTextContent({
                    normalizeWhitespace: false,
                    disableCombineTextItems: false
                });

                // Extract positioned text items and sort top-to-bottom, left-to-right
                const rawItems = [];
                textContent.items.forEach(item => {
                    if (!item.str) return;
                    const tx = item.transform || [12, 0, 0, 12, 0, 0];
                    const x = tx[4] || 0;
                    const y = tx[5] || 0;
                    const fontSize = Math.hypot(tx[0], tx[1]) || Math.abs(tx[3]) || 12;
                    const width = item.width || (item.str.length * fontSize * 0.5);
                    rawItems.push({
                        str: item.str,
                        x: x,
                        y: y,
                        width: width,
                        fontSize: fontSize,
                        hasEOL: !!item.hasEOL
                    });
                });

                // Group items into visual lines based on Y coordinate tolerance
                const lines = [];
                rawItems.forEach(item => {
                    let targetLine = lines.find(l => Math.abs(l.y - item.y) <= Math.max(4.5, item.fontSize * 0.48));
                    if (!targetLine) {
                        targetLine = { y: item.y, fontSize: item.fontSize, items: [] };
                        lines.push(targetLine);
                    }
                    targetLine.items.push(item);
                });

                // Sort lines from top to bottom (descending Y in PDF coordinate space)
                lines.sort((a, b) => b.y - a.y);

                const reconstructedLines = lines.map(line => {
                    line.items.sort((a, b) => a.x - b.x);
                    let lineStr = '';
                    let prevEndX = null;

                    line.items.forEach((it) => {
                        if (prevEndX !== null) {
                            const gap = it.x - prevEndX;
                            const spaceThreshold = Math.max(1.8, it.fontSize * 0.18);
                            const colThreshold = Math.max(24, it.fontSize * 2.4);

                            if (gap > colThreshold) {
                                lineStr += '   \t   ';
                            } else if (gap > spaceThreshold && !lineStr.endsWith(' ') && !it.str.startsWith(' ')) {
                                lineStr += ' ';
                            }
                        }
                        lineStr += it.str;
                        prevEndX = it.x + it.width;
                    });

                    // Normalize Unicode NFC so decomposed Vietnamese diacritics merge cleanly
                    return lineStr.normalize ? lineStr.normalize('NFC').trim() : lineStr.trim();
                }).filter(Boolean);

                const editableParagraphs = reconstructedLines
                    .map(line => {
                        if (line.includes('\t')) {
                            const cols = line.split(/\t+/).map(c => `<td class="border border-slate-300 px-2.5 py-1">${escapeHtmlText(c.trim())}</td>`).join('');
                            return `<table class="w-full border-collapse my-1"><tbody><tr>${cols}</tr></tbody></table>`;
                        }
                        return `<p>${escapeHtmlText(line)}</p>`;
                    })
                    .join('');

                // Render high-res visual PDF page preview using lightweight Blob URL (up to 25 pages)
                let pagePreviewImgHtml = '';
                if (pageNum <= 25) {
                    const viewport = page.getViewport({ scale: 1.35 });
                    const tempCanvas = document.createElement('canvas');
                    const ctx = tempCanvas.getContext('2d');
                    tempCanvas.width = viewport.width;
                    tempCanvas.height = viewport.height;
                    await page.render({ canvasContext: ctx, viewport: viewport }).promise;
                    const pageBlobUrl = await canvasToBlobUrl(tempCanvas);
                    pagePreviewImgHtml = `
                        <div contenteditable="false" class="pdf-visual-preview my-2.5 text-center">
                            <img src="${pageBlobUrl}" alt="PDF Trang ${pageNum}" class="max-w-full h-auto rounded-xl border border-slate-300 mx-auto shadow-sm" style="max-height: 540px;" />
                        </div>
                    `;
                }

                allPagesHtml += `
                    <div class="pdf-page-card">
                        <div contenteditable="false" class="flex items-center justify-between text-xs font-extrabold text-slate-500 border-b border-slate-200 pb-1.5 mb-2">
                            <span>📄 TRANG ${pageNum} / ${totalPages}</span>
                            <span class="text-emerald-700">✏️ Bấm vào văn bản bên dưới để sửa chữ, tô dạ quang hoặc dịch nghĩa</span>
                        </div>
                        ${pagePreviewImgHtml}
                        <div class="pdf-editable-text-layer space-y-1.5 text-[14px] leading-relaxed pt-1">
                            ${editableParagraphs || '<p><em>(Trang PDF này là bản scan hình ảnh — Bạn có thể gõ ghi chú hoặc nội dung dịch trực tiếp tại đây...)</em></p>'}
                        </div>
                    </div>
                `;
            }

            return allPagesHtml;
        }

        function togglePdfVisualCanvases(blockId) {
            const container = document.getElementById(blockId);
            if (!container) return;
            container.querySelectorAll('.pdf-visual-preview').forEach(el => {
                el.classList.toggle('hidden');
            });
            showToast('👁️ Đã chuyển chế độ hiển thị ảnh gốc trang PDF!');
        }

        function removeImportedDocBlock(blockId) {
            const el = document.getElementById(blockId);
            if (el) el.remove();
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (note && note.attachedFiles) {
                const removedFile = note.attachedFiles.find(f => f.blockId === blockId);
                if (removedFile && removedFile.fileId && window.PdfStorage) {
                    window.PdfStorage.remove(removedFile.fileId).catch(() => {});
                }
                if (window.PdfStudio && window.PdfStudio.fileId === removedFile?.fileId) {
                    window.PdfStudio.closePdf();
                }
                note.attachedFiles = note.attachedFiles.filter(f => f.blockId !== blockId);
                renderAttachedFilesBar(note);
            }
            saveCurrentTakeNote();
            showToast('🗑️ Đã xóa khối tài liệu khỏi trang ghi chú.');
        }

        function readFileAsText(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = e => resolve(e.target.result || '');
                reader.onerror = e => reject(e);
                reader.readAsText(file, 'UTF-8');
            });
        }

        function readFileAsDataURL(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = e => resolve(e.target.result || '');
                reader.onerror = e => reject(e);
                reader.readAsDataURL(file);
            });
        }

        function escapeHtmlText(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        }

        function execNoteCmdWithArg(cmd, arg) {
            if (!arg) return;
            document.execCommand(cmd, false, arg);
            saveCurrentTakeNote();
        }

        function speakSelectedNoteText() {
            const sel = window.getSelection()?.toString().trim();
            const textToRead = sel || (document.getElementById('takeNoteEditorPaper')?.innerText || '').slice(0, 350).trim();
            if (!textToRead) {
                showToast('Hãy bôi đen một câu tiếng Anh hoặc nhập nội dung để nghe phát âm!');
                return;
            }
            speakText(textToRead);
            showToast('🔊 Đang đọc nội dung văn bản trong Sổ Take Note...');
        }

        function highlightSearchTermInDoc() {
            const term = (document.getElementById('docFindInput')?.value || '').trim();
            if (!term) {
                showToast('Vui lòng nhập từ khóa cần tìm trong tài liệu!');
                return;
            }
            if (window.find) {
                const found = window.find(term, false, false, true, false, false, false);
                if (found) {
                    document.execCommand('hiliteColor', false, '#fde047');
                    saveCurrentTakeNote();
                    showToast(`🔍 Đã tìm thấy và tô sáng "${term}"!`);
                } else {
                    showToast(`Không tìm thấy từ "${term}" trong trang hiện tại.`);
                }
            }
        }

        function exportCurrentNoteAsWord() {
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (!note) return;
            const editorHtml = document.getElementById('takeNoteEditorPaper')?.innerHTML || '';
            const wordDocContent = `
                <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
                <head><meta charset='utf-8'><title>${note.title}</title>
                <style>
                    body { font-family: 'Times New Roman', Arial, sans-serif; font-size: 13pt; line-height: 1.5; }
                    table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                    th, td { border: 1px solid #333; padding: 6px 8px; }
                </style>
                </head>
                <body>
                    <h1>${note.title}</h1>
                    ${editorHtml}
                </body>
                </html>
            `;
            const blob = new Blob(['\ufeff', wordDocContent], { type: 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${note.title.replace(/[^a-zA-Z0-9_\u00C0-\u1EF9]/g, '_')}.doc`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('📘 Đã xuất trang ghi chú đã chỉnh sửa ra file Microsoft Word (.doc)!');
        }

        function convertTakeNoteHtmlToPdfContent(containerEl) {
            if (!containerEl) return [];

            // Clone container to sanitize without affecting live editor
            const clone = containerEl.cloneNode(true);

            // Xóa triệt để các thành phần UI không cần xuất ra PDF:
            // - Banners hướng dẫn, các nút "Ẩn/Hiện ảnh", "Bấm vào để sửa"
            // - Preview ảnh trang chụp của PDF scan (đã có lớp text tiếng Việt bên dưới)
            // - Các nút thao tác, inputs, script
            clone.querySelectorAll('[contenteditable="false"], button, input, select, textarea, script, style, .pdf-visual-preview').forEach(el => el.remove());

            // 1. Thử dùng thư viện html-to-pdfmake để giữ nguyên định dạng bảng, in đậm, in nghiêng, tiêu đề
            if (window.htmlToPdfmake) {
                try {
                    // Giới hạn kích thước ảnh nếu người dùng chèn ảnh riêng
                    clone.querySelectorAll('img').forEach(img => {
                        img.style.maxWidth = '460px';
                        img.style.maxHeight = '420px';
                    });

                    const parsed = window.htmlToPdfmake(clone.innerHTML, {
                        defaultStyles: {
                            p: { margin: [0, 2, 0, 4], lineHeight: 1.35 },
                            h1: { fontSize: 17, bold: true, margin: [0, 8, 0, 4], color: '#0f172a' },
                            h2: { fontSize: 14, bold: true, margin: [0, 6, 0, 3], color: '#1e293b' },
                            h3: { fontSize: 12, bold: true, margin: [0, 4, 0, 2], color: '#334155' },
                            table: { margin: [0, 6, 0, 8] },
                            th: { bold: true, fillColor: '#f1f5f9' }
                        }
                    });
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        return parsed;
                    }
                } catch (htmlErr) {
                    console.warn('htmlToPdfmake parsing fallback:', htmlErr);
                }
            }

            // 2. Dự phòng tốc độ cao: Tách từng đoạn văn bản tiếng Việt chuẩn xác
            const blocks = [];
            const paragraphs = clone.innerText ? clone.innerText.split(/\n+/) : [];
            paragraphs.forEach(p => {
                const trimmed = p.trim();
                if (!trimmed) return;
                blocks.push({
                    text: trimmed,
                    fontSize: 11,
                    lineHeight: 1.35,
                    margin: [0, 2, 0, 4]
                });
            });

            return blocks.length > 0 ? blocks : [{ text: 'Ghi chú trống.', italics: true, color: '#94a3b8' }];
        }

        async function exportCurrentNoteAsPdf() {
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (!note) {
                showToast('⚠️ Vui lòng chọn một trang ghi chú để xuất PDF!');
                return;
            }
            const paperEl = document.getElementById('takeNoteEditorPaper');
            if (!paperEl) return;

            showToast('⏳ Đang tạo file PDF trực tiếp...');

            try {
                if (window.DocumentToolkit && typeof window.DocumentToolkit.ensurePdfMake === 'function') {
                    await window.DocumentToolkit.ensurePdfMake();
                }
                // Đảm bảo nạp font Roboto hỗ trợ 100% tiếng Việt có dấu
                if (window.pdfMake) {
                    if (!window.pdfMake.vfs && window.vfs_fonts) {
                        window.pdfMake.vfs = window.vfs_fonts.pdfMake ? window.vfs_fonts.pdfMake.vfs : window.vfs_fonts;
                    }
                }

                if (!window.pdfMake || !window.pdfMake.vfs) {
                    throw new Error('Thư viện tạo PDF (pdfMake) chưa sẵn sàng.');
                }

                const safeBaseTitle = (note.title || 'Ghi_chu')
                    .trim()
                    .replace(/[^a-zA-Z0-9_\u00C0-\u1EF9]/g, '_')
                    .replace(/_+/g, '_');
                const pdfFileName = `${safeBaseTitle}.pdf`;

                const pdfBodyContent = convertTakeNoteHtmlToPdfContent(paperEl);

                const docDefinition = {
                    info: {
                        title: note.title || 'Ghi chú học tập',
                        author: 'Tôi đi đâu đó',
                        subject: 'Tài liệu & Ghi chú ôn thi TOEIC'
                    },
                    pageSize: 'A4',
                    pageMargins: [40, 48, 40, 48],
                    header: function(currentPage, pageCount) {
                        return {
                            text: `${note.title || 'Ghi chú'} — Tôi đi đâu đó`,
                            alignment: 'right',
                            fontSize: 8,
                            color: '#94a3b8',
                            margin: [40, 16, 40, 0]
                        };
                    },
                    footer: function(currentPage, pageCount) {
                        return {
                            text: `Trang ${currentPage} / ${pageCount}`,
                            alignment: 'center',
                            fontSize: 9,
                            color: '#64748b',
                            margin: [0, 14, 0, 0]
                        };
                    },
                    content: [
                        { text: note.title || 'Ghi chú', fontSize: 18, bold: true, color: '#0f172a', margin: [0, 0, 0, 4] },
                        {
                            text: `Danh mục: ${note.category || 'Tài liệu'} • Ngày cập nhật: ${note.updatedAt || 'Hôm nay'}`,
                            fontSize: 9,
                            color: '#64748b',
                            margin: [0, 0, 0, 8]
                        },
                        {
                            canvas: [{ type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1, lineColor: '#cbd5e1' }],
                            margin: [0, 0, 0, 12]
                        },
                        ...(Array.isArray(pdfBodyContent) ? pdfBodyContent : [pdfBodyContent])
                    ],
                    defaultStyle: {
                        font: 'Roboto',
                        fontSize: 11,
                        lineHeight: 1.35,
                        color: '#1e293b'
                    }
                };

                const pdfDocGenerator = window.pdfMake.createPdf(docDefinition);
                pdfDocGenerator.getBlob((blob) => {
                    if (!blob) {
                        showToast('❌ Không thể tạo file PDF, vui lòng thử lại.');
                        return;
                    }
                    // Tải file trực tiếp qua thẻ download (giống hệt nút Xuất Word - hiện cửa sổ Lưu như)
                    const blobUrl = URL.createObjectURL(blob);
                    const downloadAnchor = document.createElement('a');
                    downloadAnchor.href = blobUrl;
                    downloadAnchor.download = pdfFileName;
                    document.body.appendChild(downloadAnchor);
                    downloadAnchor.click();
                    setTimeout(() => {
                        document.body.removeChild(downloadAnchor);
                        URL.revokeObjectURL(blobUrl);
                    }, 500);
                    showToast(`📕 Đã xuất file PDF "${pdfFileName}" về máy thành công!`);
                });
            } catch (err) {
                console.error('Lỗi khi xuất PDF trực tiếp:', err);
                showToast('❌ Lỗi xuất PDF: ' + err.message);
            }
        }

        // Đảm bảo tương thích ngược nếu có lời gọi cũ
        function printCurrentNoteAsPdf() {
            return exportCurrentNoteAsPdf();
        }

        let takeNoteDebounceTimer = null;
        function saveCurrentTakeNote() {
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (!note) return;
            const paperEl = document.getElementById('takeNoteEditorPaper');
            if (window.TakeNoteHybridEditor && paperEl) {
                window.TakeNoteHybridEditor.sanitizeTakeNoteDom(paperEl);
            }
            note.title = document.getElementById('takeNoteTitleInput').value;
            note.category = document.getElementById('takeNoteCategorySelect').value;
            note.content = paperEl.innerHTML;
            note.previewText = (paperEl.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 160);
            const now = new Date();
            note.updatedAt = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            note.updatedAtMs = Date.now();
            persistTakeNotes();
            renderTakeNoteSidebarList();
            updateTakeNoteWordCount();
            if (window.TakeNoteHybridEditor) window.TakeNoteHybridEditor.updateBreadcrumbs();
            const statusEl = document.getElementById('noteAutoSaveStatus');
            if (statusEl) statusEl.textContent = `✓ Đã lưu lúc ${note.updatedAt}`;

            // Tự động đẩy đồng bộ lên server và phát sóng tới các thiết bị khác (Laptop ⇄ Điện thoại)
            clearTimeout(takeNoteDebounceTimer);
            takeNoteDebounceTimer = setTimeout(() => {
                if (window.StudySync) {
                    window.StudySync.broadcastLearning('TAKE_NOTE_SAVED', note.title, 5);
                }
                if (typeof saveCurrentUserProgressToServer === 'function') {
                    saveCurrentUserProgressToServer();
                }
            }, 600);
        }

        function updateTakeNoteWordCount() {
            const text = (document.getElementById('takeNoteEditorPaper')?.innerText || '').trim();
            const count = text ? text.split(/\s+/).length : 0;
            const el = document.getElementById('takeNoteWordCount');
            if (el) el.textContent = `${count} từ`;
        }

        function createNewTakeNotePage() {
            const newId = 'note-' + Date.now();
            takeNotesList.unshift({
                id: newId,
                title: '📝 Trang ghi chú mới',
                category: 'Ngữ pháp',
                paper: 'paper-lined',
                updatedAt: 'Vừa xong',
                updatedAtMs: Date.now(),
                content: '<p>Bắt đầu viết ghi chú của bạn tại đây...</p>'
            });
            activeNoteId = newId;
            window.takeNotesList = takeNotesList;
            window.activeNoteId = activeNoteId;
            persistTakeNotes();
            renderTakeNoteSidebarList();
            loadActiveTakeNoteIntoEditor();
            if (window.StudySync) {
                window.StudySync.broadcastLearning('TAKE_NOTE_CREATED', 'Trang mới', 5);
            }
            if (typeof saveCurrentUserProgressToServer === 'function') {
                saveCurrentUserProgressToServer();
            }
            showToast('📒 Đã tạo trang mới trong Sổ Take Note!');
        }

        function deleteCurrentTakeNote() {
            if (takeNotesList.length <= 1) {
                showToast('Sổ Take Note cần giữ lại ít nhất 1 trang!');
                return;
            }
            takeNotesList = takeNotesList.filter(n => n.id !== activeNoteId);
            activeNoteId = takeNotesList[0].id;
            window.takeNotesList = takeNotesList;
            window.activeNoteId = activeNoteId;
            persistTakeNotes();
            renderTakeNoteSidebarList();
            loadActiveTakeNoteIntoEditor();
            if (window.StudySync) {
                window.StudySync.broadcastLearning('TAKE_NOTE_DELETED', 'Đã xóa', 0);
            }
            if (typeof saveCurrentUserProgressToServer === 'function') {
                saveCurrentUserProgressToServer();
            }
            showToast('🗑️ Đã xóa trang ghi chú.');
        }

        function changeTakeNotePaperStyle(styleClass) {
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (note) note.paper = styleClass;
            loadActiveTakeNoteIntoEditor();
            persistTakeNotes();
        }

        function execNoteCmd(cmd) {
            document.execCommand(cmd, false, null);
            saveCurrentTakeNote();
        }

        function highlightNoteSelection(colorHex) {
            document.execCommand('hiliteColor', false, colorHex);
            saveCurrentTakeNote();
        }

        function insertNoteTemplate(type) {
            const editor = document.getElementById('takeNoteEditorPaper');
            if (type === 'checkbox') {
                editor.innerHTML += `<div>☑️ Cần ôn tập: ...</div>`;
            } else if (type === 'vocabtable') {
                editor.innerHTML += `
                    <table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:13px;">
                        <tr style="background:#fef3c7;font-weight:bold;">
                            <td style="border:1px solid #cbd5e1;padding:6px;">Từ vựng</td>
                            <td style="border:1px solid #cbd5e1;padding:6px;">Phiên âm / Loại từ</td>
                            <td style="border:1px solid #cbd5e1;padding:6px;">Nghĩa & Collocation</td>
                        </tr>
                        <tr>
                            <td style="border:1px solid #cbd5e1;padding:6px;font-weight:bold;">negotiate</td>
                            <td style="border:1px solid #cbd5e1;padding:6px;">/nɪˈɡoʊʃieɪt/ (v)</td>
                            <td style="border:1px solid #cbd5e1;padding:6px;">đàm phán hợp đồng</td>
                        </tr>
                    </table><p></p>`;
            } else if (type === 'cornell') {
                editor.innerHTML += `
                    <div style="background:#eff6ff;border-left:4px solid #2563eb;padding:10px 14px;border-radius:8px;margin:8px 0;">
                        <strong>💡 Công thức / Mẹo giải nhanh:</strong><br>Ghi nội dung công thức cần nhớ vào đây...
                    </div><p></p>`;
            }
            saveCurrentTakeNote();
        }

        function appendSnippetToTakeNote(title, category, htmlSnippet) {
            const existing = takeNotesList.find(n => n.title === title);
            if (existing) {
                existing.content += htmlSnippet;
                activeNoteId = existing.id;
            } else {
                const newId = 'note-' + Date.now();
                takeNotesList.unshift({
                    id: newId,
                    title: title,
                    category: category,
                    paper: 'paper-lined',
                    updatedAt: 'Vừa xong',
                    content: htmlSnippet
                });
                activeNoteId = newId;
            }
            window.takeNotesList = takeNotesList;
            window.activeNoteId = activeNoteId;
            persistTakeNotes();
            renderTakeNoteSidebarList();
            loadActiveTakeNoteIntoEditor();
            showToast('📒 Đã lưu vào Quyển sổ Take Note của bạn!');
        }

        function exportCurrentNoteTxt() {
            const note = takeNotesList.find(n => n.id === activeNoteId);
            if (!note) return;
            const plainText = `${note.title}\nDanh mục: ${note.category}\n------------------------\n` +
                document.getElementById('takeNoteEditorPaper').innerText;
            const blob = new Blob([plainText], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${note.title.replace(/[^a-zA-Z0-9_\u00C0-\u1EF9]/g, '_')}.txt`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('📥 Đã tải file ghi chú (.txt) về máy!');
        }

        let currentArenaEtsTest = 1;
        function setArenaEtsTest(num, btn) {
            currentArenaEtsTest = parseInt(num, 10) || 1;
            document.querySelectorAll('.arena-test-btn').forEach(b => {
                b.className = 'arena-test-btn py-1 px-1 rounded-lg text-xs font-bold border transition bg-white/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-rose-400 cursor-pointer';
            });
            if (btn) {
                btn.className = 'arena-test-btn py-1 px-1 rounded-lg text-xs font-bold border transition bg-rose-600 text-white border-rose-600 shadow-xs cursor-pointer';
            }
            const titleEl = document.getElementById('etsArenaTitle');
            if (titleEl) titleEl.textContent = `ETS 2026 - Test ${String(currentArenaEtsTest).padStart(2, '0')}`;
            const countEl = document.getElementById('etsArenaCountLabel');
            if (countEl) countEl.textContent = `Đề ${currentArenaEtsTest} / 10`;
            if (window.Ets2026Database) {
                window.Ets2026Database.selectTest(currentArenaEtsTest);
            }
        }

        async function startArenaEts(mode) {
            if (!window.Ets2026Database) return;
            if (mode === 'lc') {
                await window.Ets2026Database.startPractice('full_lc', currentArenaEtsTest);
            } else if (mode === 'rc') {
                await window.Ets2026Database.startPractice('full_rc', currentArenaEtsTest);
            } else if (mode === 'full') {
                await window.Ets2026Database.startPractice('full_test', currentArenaEtsTest);
            }
        }
        window.setArenaEtsTest = setArenaEtsTest;
        window.startArenaEts = startArenaEts;

        let activeQuizList = [];
        let activeQuizIndex = 0;
        let activeQuizType = 'grammar';
        let activeQuizOptions = {};
        let practiceCorrectCount = 0;
        let activeQuizMode = 'practice';
        let quizExamTimerInterval = null;
        let quizExamSecondsRemaining = 7200;
        let examUserAnswers = {};
        let practiceAnsweredIndices = new Set();
        let initialQuizModalScrollAreaHtml = null;

        function _toQuickQuizGrammarItem(raw, slug, topicTitle) {
            if (!raw) return null;
            const qText = String(raw.questionText || raw.q || raw.question || '').trim();
            if (!qText) return null;
            const explain = raw.explanation || raw.explain || '';
            const translationVi = raw.translationVi || raw.translation_vi || '';
            const base = {
                q: qText,
                instruction: raw.instruction || '',
                part: raw.part || 5,
                category: 'grammar',
                topicSlug: slug || raw.topicSlug || '',
                topicTitle: topicTitle || raw.topicTitle || '',
                explain,
                translation_vi: translationVi
            };
            if (raw.type === 'fill_blank') {
                const rawAcc = Array.isArray(raw.acceptedAnswers) && raw.acceptedAnswers.length
                    ? raw.acceptedAnswers
                    : [String(raw.correctAnswer || raw.ans || '').trim()];
                const primaryAns = String(raw.correctAnswer || raw.ans || rawAcc[0] || '').trim();
                return Object.assign(base, {
                    type: 'fill_blank',
                    options: [],
                    ans: primaryAns,
                    acceptedAnswers: rawAcc.filter(Boolean),
                    hintText: raw.hintText || raw.hint || '',
                    allowCross: Boolean(raw.allowCross || raw.isZeroTarget || ['articles-and-quantifiers', 'prepositions-time-place'].includes(slug))
                });
            }
            const opts = Array.isArray(raw.options) ? raw.options.map((o, oi) => {
                if (typeof o === 'string') return o;
                const letter = (o && o.key) ? String(o.key).toUpperCase() : ['A', 'B', 'C', 'D'][oi];
                return `${letter}. ${(o && o.text) || ''}`;
            }) : [];
            if (opts.length === 0) return null;
            let ansIdx = 0;
            if (typeof raw.ans === 'number' && raw.ans >= 0 && raw.ans < opts.length) {
                ansIdx = raw.ans;
            } else {
                const letter = String(raw.correctAnswer || raw.ans || 'A').trim().charAt(0).toUpperCase();
                const letterIdx = ['A', 'B', 'C', 'D'].indexOf(letter);
                ansIdx = letterIdx >= 0 ? letterIdx : 0;
            }
            return Object.assign(base, {
                type: 'mcq',
                options: opts,
                ans: ansIdx
            });
        }

        function _collectQuickQuizTopicQuestions(slug, topicTitle, seenQTexts) {
            const out = [];
            const seen = seenQTexts || new Set();
            let rawList = [];
            if (window.GrammarEngine && typeof window.GrammarEngine.getTopicQuestions === 'function' && slug) {
                rawList = window.GrammarEngine.getTopicQuestions(slug) || [];
            } else {
                const topicObj = (slug && typeof window.getGrammarTopic === 'function')
                    ? window.getGrammarTopic(slug)
                    : (slug && window.grammarDatabase && window.grammarDatabase[slug]);
                if (topicObj && Array.isArray(topicObj.questions)) rawList.push(...topicObj.questions);
                const bankKey = topicTitle || (topicObj && topicObj.title);
                if (bankKey && window.grammarQuizBank && Array.isArray(window.grammarQuizBank[bankKey])) {
                    rawList.push(...window.grammarQuizBank[bankKey]);
                }
            }
            rawList.forEach(raw => {
                const item = _toQuickQuizGrammarItem(raw, slug, topicTitle);
                if (!item) return;
                const key = item.q.toLowerCase();
                if (seen.has(key)) return;
                seen.add(key);
                out.push(item);
            });
            return out;
        }

        function _isQuickQuizAnswerCorrect(q, userAns) {
            if (!q || userAns === undefined || userAns === null || userAns === '') return false;
            if (q.type === 'fill_blank') {
                const acc = (Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length) ? q.acceptedAnswers : [q.ans];
                if (window.GrammarEngine && typeof window.GrammarEngine.checkFillAnswer === 'function') {
                    return window.GrammarEngine.checkFillAnswer(userAns, acc);
                }
                const norm = String(userAns).trim().toLowerCase().replace(/\s+/g, ' ');
                return acc.some(a => String(a || '').trim().toLowerCase().replace(/\s+/g, ' ') === norm);
            }
            return userAns === q.ans;
        }

        async function startQuickQuiz(type, title, count = 50, options = {}) {
            const requestedType = String(type || '').toLowerCase();
            const requestedTitle = String(title || '').toLowerCase();
            if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                if (requestedType === 'grammar') {
                    await window.DocumentToolkit.ensureBundle('grammar');
                } else if (requestedType === 'listening' || requestedType.startsWith('listening') || requestedType === 'reading' || requestedType.startsWith('reading') || requestedType === 'mock') {
                    await window.DocumentToolkit.ensureBundle('listening-roadmap');
                } else if (requestedType === 'vocab' || requestedType.startsWith('vocab')) {
                    await window.DocumentToolkit.ensureBundle('vocab-dict');
                }
            }
            isSubmittingExam = false;
            practiceAnsweredIndices.clear();
            practiceCorrectCount = 0;
            if (typeof count === 'object' && count !== null) {
                options = count;
                count = 50;
            }
            activeQuizOptions = (options && typeof options === 'object') ? options : {};
            if (!currentUserAccount) {
                if (window.currentUserAccount) currentUserAccount = window.currentUserAccount;
                else if (typeof window.getCurrentUser === 'function') currentUserAccount = window.getCurrentUser();
            }
            if (!currentUserAccount) {
                currentUserAccount = { id: 'guest-' + Date.now(), name: 'Học viên', isGuest: true };
                window.currentUserAccount = currentUserAccount;
                try { localStorage.setItem('cung_dang_session_user', JSON.stringify(currentUserAccount)); } catch(e) {}
            }
            activeQuizType = type;
            let questionsPool = [];

            if (type === 'grammar') {
                const isGroupReview = Boolean(options?.groupId) || title.includes('Ôn tập') || title.includes('Mini Test');
                if (!isGroupReview && window.GrammarEngine && window.grammarDatabase) {
                    const clean = title.trim().toLowerCase();
                    let matchedSlug = null;
                    if (window.grammarDatabase[clean]) {
                        matchedSlug = window.grammarDatabase[clean].slug;
                    } else {
                        for (const k of Object.keys(window.grammarDatabase)) {
                            const item = window.grammarDatabase[k];
                            if (clean.includes(k) || (item.title && (clean.includes(item.title.toLowerCase()) || item.title.toLowerCase().includes(clean)))) {
                                matchedSlug = item.slug;
                                break;
                            }
                        }
                    }
                    if (matchedSlug) {
                        GrammarEngine.navigateToPractice(matchedSlug);
                        return;
                    }
                }
                // Đảm bảo số lượng câu hỏi mặc định cho ngữ pháp luôn là 50 câu (trừ các bài ôn tập cụ thể như 15, 20, 30 câu)
                if (!count || count === 10) count = 50;
                const seenQTexts = new Set();
                const groupsList = (typeof getGrammarGroupsData === 'function')
                    ? getGrammarGroupsData()
                    : (Array.isArray(window.grammarGroupsMaster) ? window.grammarGroupsMaster : []);
                if (isGroupReview && groupsList.length > 0) {
                    const cleanTitleLower = String(title || '').toLowerCase();
                    const matchedGroup = groupsList.find(g =>
                        (options?.groupId && g.id === options.groupId) ||
                        cleanTitleLower.includes(String(g.title || '').toLowerCase()) ||
                        String(g.title || '').toLowerCase().includes(cleanTitleLower) ||
                        cleanTitleLower.includes(String(g.id || '').toLowerCase())
                    );
                    if (matchedGroup && Array.isArray(matchedGroup.topics)) {
                        matchedGroup.topics.forEach(t => {
                            questionsPool.push(..._collectQuickQuizTopicQuestions(t.slug, t.name || t.title, seenQTexts));
                        });
                    }
                }

                // Nếu là chuyên đề cụ thể (theo slug hoặc tiêu đề)
                if (questionsPool.length === 0) {
                    const cleanTitleLower = String(title || '').toLowerCase();
                    const allTopics = (typeof window.getAllGrammarTopics === 'function') ? window.getAllGrammarTopics() : [];
                    const matchedTopic = allTopics.find(t =>
                        t && (cleanTitleLower === String(t.slug || '').toLowerCase() ||
                            cleanTitleLower.includes(String(t.title || '').toLowerCase()) ||
                            String(t.title || '').toLowerCase().includes(cleanTitleLower))
                    );
                    if (matchedTopic) {
                        questionsPool.push(..._collectQuickQuizTopicQuestions(matchedTopic.slug, matchedTopic.title, seenQTexts));
                    } else if (window.grammarQuizBank) {
                        const matchedBankKey = window.grammarQuizBank[title]
                            ? title
                            : Object.keys(window.grammarQuizBank).find(k => cleanTitleLower.includes(k.toLowerCase()) || k.toLowerCase().includes(cleanTitleLower));
                        if (matchedBankKey && Array.isArray(window.grammarQuizBank[matchedBankKey])) {
                            window.grammarQuizBank[matchedBankKey].forEach(raw => {
                                const item = _toQuickQuizGrammarItem(raw, '', matchedBankKey);
                                if (item && !seenQTexts.has(item.q.toLowerCase())) {
                                    seenQTexts.add(item.q.toLowerCase());
                                    questionsPool.push(item);
                                }
                            });
                        }
                    }
                }

                // Bổ sung từ toàn bộ ngân hàng đã chuẩn hóa nếu chương hiện tại ít hơn số lượng yêu cầu
                if (questionsPool.length < count) {
                    const supplement = [];
                    const allTopics = (typeof window.getAllGrammarTopics === 'function') ? window.getAllGrammarTopics() : [];
                    allTopics.forEach(t => {
                        if (t && t.slug) {
                            supplement.push(..._collectQuickQuizTopicQuestions(t.slug, t.title, seenQTexts));
                        }
                    });
                    if (window.grammarQuizBank) {
                        Object.keys(window.grammarQuizBank).forEach(k => {
                            (window.grammarQuizBank[k] || []).forEach(raw => {
                                const item = _toQuickQuizGrammarItem(raw, '', k);
                                if (item && !seenQTexts.has(item.q.toLowerCase())) {
                                    seenQTexts.add(item.q.toLowerCase());
                                    supplement.push(item);
                                }
                            });
                        });
                    }
                    for (let i = supplement.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [supplement[i], supplement[j]] = [supplement[j], supplement[i]];
                    }
                    for (const q of supplement) {
                        questionsPool.push(q);
                        if (questionsPool.length >= count) break;
                    }
                }
            } else if (type === 'listening' || type.startsWith('listening')) {
                // Tích hợp Workstation 2 cột toàn màn hình (Chuẩn Study4 / Prep / ETS)
                if (window.ToeicListeningWorkstation) {
                    window.ToeicListeningWorkstation.open({ type, title, count });
                    return;
                }
                // Định tuyến thông minh theo Part nghe và Chủ đề từ ListeningDatabaseV2 (Chuẩn ETS 2026)
                if (window.ListeningDatabaseV2) {
                    const cleanTitle = title.toLowerCase();
                    if (type === 'listening_part1' || cleanTitle.includes('part 1')) {
                        const allP1 = window.ListeningDatabaseV2.getFlattenedQuestions(1);
                        if (cleanTitle.includes('người & vật') || cleanTitle.includes('người và vật') || cleanTitle.includes('tương tác')) {
                            questionsPool = allP1.filter(q => q.topic && (q.topic.includes('Người & vật') || q.topic.includes('người và vật') || q.topic.includes('tương tác')));
                        } else if (cleanTitle.includes('tả người') || cleanTitle.includes('người')) {
                            questionsPool = allP1.filter(q => q.topic && q.topic.includes('tả người'));
                        } else if (cleanTitle.includes('tả vật') || cleanTitle.includes('vật')) {
                            questionsPool = allP1.filter(q => q.topic && q.topic.includes('tả vật'));
                        } else if (cleanTitle.includes('cảnh') || cleanTitle.includes('bối cảnh')) {
                            questionsPool = allP1.filter(q => q.topic && (q.topic.includes('cảnh') || q.topic.includes('bối cảnh')));
                        }
                        if (questionsPool.length === 0) questionsPool = [...allP1];
                    } else if (type === 'listening_part2' || cleanTitle.includes('part 2')) {
                        const allP2 = window.ListeningDatabaseV2.getFlattenedQuestions(2);
                        if (cleanTitle.includes('wh-') || cleanTitle.includes('wh')) {
                            questionsPool = allP2.filter(q => ['who', 'where', 'when', 'why', 'how', 'what'].includes(q.question_type));
                        } else if (cleanTitle.includes('yes/no') || cleanTitle.includes('yes no')) {
                            questionsPool = allP2.filter(q => ['yes_no', 'tag_question', 'opinion'].includes(q.question_type) || q.q.match(/^(Is|Are|Do|Did|Has|Have|Can|Could|Will|Would)/i));
                        } else if (cleanTitle.includes('lựa chọn') || cleanTitle.includes('đề nghị')) {
                            questionsPool = allP2.filter(q => ['choice', 'offer'].includes(q.question_type) || q.q.toLowerCase().includes(' or ') || q.q.toLowerCase().includes('would you like'));
                        } else if (cleanTitle.includes('trần thuật')) {
                            questionsPool = allP2.filter(q => q.question_type === 'statement' || q.q.trim().endsWith('.'));
                        }
                        if (questionsPool.length === 0) questionsPool = [...allP2];
                    } else if (type === 'listening_part3' || cleanTitle.includes('part 3')) {
                        const allP3 = window.ListeningDatabaseV2.getFlattenedQuestions(3);
                        if (cleanTitle.includes('công sở') || cleanTitle.includes('nhân sự')) {
                            questionsPool = allP3.filter(q => [1, 3, 6, 9, 13].includes(q.setIndex));
                        } else if (cleanTitle.includes('mua sắm') || cleanTitle.includes('đặt hàng') || cleanTitle.includes('dịch vụ')) {
                            questionsPool = allP3.filter(q => [2, 5, 7].includes(q.setIndex));
                        } else if (cleanTitle.includes('du lịch') || cleanTitle.includes('di chuyển') || cleanTitle.includes('sự kiện')) {
                            questionsPool = allP3.filter(q => [4, 8].includes(q.setIndex));
                        } else if (cleanTitle.includes('ngụ ý') || cleanTitle.includes('bảng biểu')) {
                            questionsPool = allP3.filter(q => [10, 11, 12].includes(q.setIndex));
                        }
                        if (questionsPool.length === 0) questionsPool = [...allP3];
                    } else if (type === 'listening_part4' || cleanTitle.includes('part 4')) {
                        const allP4 = window.ListeningDatabaseV2.getFlattenedQuestions(4);
                        if (cleanTitle.includes('thông báo') || cleanTitle.includes('tin nhắn') || cleanTitle.includes('voicemail')) {
                            questionsPool = allP4.filter(q => [1, 2, 8].includes(q.setIndex));
                        } else if (cleanTitle.includes('quảng cáo') || cleanTitle.includes('giới thiệu')) {
                            questionsPool = allP4.filter(q => [3, 7].includes(q.setIndex));
                        } else if (cleanTitle.includes('phát biểu') || cleanTitle.includes('tour')) {
                            questionsPool = allP4.filter(q => [5, 6].includes(q.setIndex));
                        } else if (cleanTitle.includes('bản tin') || cleanTitle.includes('thời tiết') || cleanTitle.includes('giao thông')) {
                            questionsPool = allP4.filter(q => [4, 9, 10].includes(q.setIndex));
                        }
                        if (questionsPool.length === 0) questionsPool = [...allP4];
                    } else {
                        questionsPool = [...window.ListeningDatabaseV2.getAllMockTestQuestions()];
                    }
                } else if (type === 'listening_part1' || title.toLowerCase().includes('part 1')) {
                    questionsPool = [...quizQuestions.listening_part1];
                } else if (type === 'listening_part2' || title.toLowerCase().includes('part 2')) {
                    questionsPool = [...quizQuestions.listening_part2];
                } else if (type === 'listening_part3' || title.toLowerCase().includes('part 3')) {
                    questionsPool = [...(quizQuestions.listening_part3 || [])];
                } else if (type === 'listening_part4' || title.toLowerCase().includes('part 4')) {
                    questionsPool = [...(quizQuestions.listening_part4 || [])];
                } else if (quizQuestions[type] && quizQuestions[type].length > 0) {
                    questionsPool = [...quizQuestions[type]];
                } else {
                    questionsPool = [...quizQuestions.listening_part1];
                }
            } else if (type === 'reading' || type.startsWith('reading')) {
                // Tích hợp Workstation 2 cột toàn màn hình (Chuẩn Study4 / Prep / ETS 2019 / ETS 2026)
                if (window.ToeicReadingWorkstation) {
                    let p = 5;
                    const clean = title.toLowerCase();
                    if (type === 'reading_part6' || clean.includes('part 6')) p = 6;
                    else if (type === 'reading_part7' || clean.includes('part 7')) p = 7;
                    let topic = '';
                    if (clean.includes('từ loại')) topic = 'word_form';
                    else if (clean.includes('chia thì') || clean.includes('bị động')) topic = 'tenses_voice';
                    else if (clean.includes('giới từ') || clean.includes('liên từ')) topic = 'prep_conj';
                    else if (clean.includes('từ vựng') || clean.includes('ngữ cảnh')) topic = 'collocations';
                    else if (clean.includes('email') || clean.includes('thư tín')) topic = 'email_letter';
                    else if (clean.includes('thông báo') || clean.includes('memo')) topic = 'notice_memo';
                    else if (clean.includes('quảng cáo') || clean.includes('báo chí')) topic = 'ads_articles';
                    else if (clean.includes('điền câu')) topic = 'sentence_insertion';
                    else if (clean.includes('đoạn đơn') || clean.includes('single')) topic = 'single_passage';
                    else if (clean.includes('đoạn kép') || clean.includes('double')) topic = 'double_passage';
                    else if (clean.includes('đoạn ba') || clean.includes('triple')) topic = 'triple_passage';
                    else if (clean.includes('suy luận')) topic = 'inference_vocab';
                    window.ToeicReadingWorkstation.open({ part: p, topic, title, count });
                    return;
                }
                // Định tuyến thông minh theo Part đọc
                if (type === 'reading_part6' || title.toLowerCase().includes('part 6')) {
                    questionsPool = [...(quizQuestions.reading_part6 || quizQuestions.reading || [])];
                } else if (type === 'reading_part7' || title.toLowerCase().includes('part 7')) {
                    questionsPool = [...(quizQuestions.reading_part7 || quizQuestions.reading || [])];
                } else if (quizQuestions[type] && quizQuestions[type].length > 0) {
                    questionsPool = [...quizQuestions[type]];
                } else {
                    questionsPool = [...(quizQuestions.reading || [])];
                }
            } else if (type && type.startsWith('ets2026')) {
                if (window.Ets2026Database && window.Ets2026Database._isLazyProxy && window.DocumentToolkit && typeof window.DocumentToolkit.ensureEts2026Data === 'function') {
                    await window.DocumentToolkit.ensureEts2026Data();
                }
                if (window.Ets2026Database && !window.Ets2026Database._isLazyProxy) {
                    const match = (type || '').match(/_t(\d+)_/i);
                    const testNum = match ? parseInt(match[1], 10) : (window.Ets2026Database.currentTestNum || 1);
                    if (type.includes('full')) {
                        questionsPool = [
                            ...window.Ets2026Database.getFullListening(testNum),
                            ...window.Ets2026Database.getFullReading(testNum)
                        ];
                    } else if (type.includes('_lc') || type.includes('listening')) {
                        questionsPool = [...window.Ets2026Database.getFullListening(testNum)];
                    } else if (type.includes('_rc') || type.includes('reading')) {
                        questionsPool = [...window.Ets2026Database.getFullReading(testNum)];
                    } else if (type.includes('_p')) {
                        const pMatch = type.match(/_p(\d+)/i);
                        const p = pMatch ? parseInt(pMatch[1], 10) : 5;
                        questionsPool = [...window.Ets2026Database.getFlattenedPart(p, testNum)];
                    }
                }
            } else {
                if (quizQuestions[type] && quizQuestions[type].length > 0) {
                    questionsPool = [...quizQuestions[type]];
                }
            }

            // Fallback an toàn nếu vẫn rỗng
            if (!questionsPool || questionsPool.length === 0) {
                questionsPool = quizQuestions[type] || quizQuestions.grammar || [];
            }

            // Shuffle ngẫu nhiên: Giữ nguyên tính toàn vẹn 3 câu theo Set cho Part 3 & 4
            // (Không shuffle đối với đề ETS 2026 chính thức để bảo toàn chuẩn số thứ tự câu 1-200)
            const isEtsOfficial = type && type.startsWith('ets2026');
            const isSetBasedListening = (type && (type.includes('part3') || type.includes('part4'))) || 
                                       (title && (title.toLowerCase().includes('part 3') || title.toLowerCase().includes('part 4')));
            if (isEtsOfficial) {
                // Giữ nguyên thứ tự câu hỏi chính thức chuẩn ETS
            } else if (isSetBasedListening) {
                const setsMap = new Map();
                questionsPool.forEach(q => {
                    const sId = q.setIndex || 1;
                    if (!setsMap.has(sId)) setsMap.set(sId, []);
                    setsMap.get(sId).push(q);
                });
                const setGroups = Array.from(setsMap.values());
                for (let i = setGroups.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [setGroups[i], setGroups[j]] = [setGroups[j], setGroups[i]];
                }
                questionsPool = setGroups.flat();
            } else {
                for (let i = questionsPool.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [questionsPool[i], questionsPool[j]] = [questionsPool[j], questionsPool[i]];
                }
            }

            const quizOff = Math.max(0, Number(activeQuizOptions?.offset) || 0);
            activeQuizList = count ? questionsPool.slice(quizOff, quizOff + count) : questionsPool.slice(quizOff);
            activeQuizIndex = 0;
            quizBookmarks.clear();

            const isExam = (options && options.mode === 'exam') ||
                           (type && (type.includes('full') || type.includes('exam'))) ||
                           (title && (title.includes('200 Câu') || title.includes('120 PHÚT') || title.includes('120 phút') || title.includes('Full Exam')));
            activeQuizMode = isExam ? 'exam' : 'practice';
            examUserAnswers = {};

            const scrollArea = document.getElementById('quizModalScrollArea');
            if (scrollArea) {
                if (!initialQuizModalScrollAreaHtml) {
                    initialQuizModalScrollAreaHtml = scrollArea.innerHTML;
                } else {
                    scrollArea.innerHTML = initialQuizModalScrollAreaHtml;
                }
            }

            if (quizExamTimerInterval) {
                clearInterval(quizExamTimerInterval);
                quizExamTimerInterval = null;
            }

            const timerContainer = document.getElementById('quizExamTimerContainer');
            const timerText = document.getElementById('quizExamTimerText');
            const customMinutes = Number(options?.durationMinutes) || 0;
            const hasTimer = isExam || customMinutes > 0;

            if (hasTimer) {
                const minutes = customMinutes || 120;
                quizExamSecondsRemaining = minutes * 60;
                if (timerContainer) {
                    timerContainer.classList.remove('hidden');
                    timerContainer.classList.add('inline-flex');
                }
                const updateTimerDisplay = () => {
                    if (!timerText) return;
                    const m = Math.floor(quizExamSecondsRemaining / 60);
                    const s = quizExamSecondsRemaining % 60;
                    const mm = String(m).padStart(2, '0');
                    const ss = String(s).padStart(2, '0');
                    timerText.textContent = `${mm}:${ss}`;
                };
                updateTimerDisplay();

                window._quizExamEndTime = Date.now() + quizExamSecondsRemaining * 1000;
                quizExamTimerInterval = setInterval(() => {
                    quizExamSecondsRemaining = Math.max(0, Math.floor((window._quizExamEndTime - Date.now()) / 1000));
                    if (quizExamSecondsRemaining <= 0) {
                        clearInterval(quizExamTimerInterval);
                        quizExamTimerInterval = null;
                        window._quizExamEndTime = null;
                        if (isExam) {
                            finishExamQuiz(true);
                        } else if (typeof showToast === 'function') {
                            showToast(`⏱ Hết giờ mục tiêu (${minutes} phút)! Hãy chốt nốt bài để kiểm tra tốc độ.`);
                        }
                    } else {
                        updateTimerDisplay();
                    }
                }, 500);

                if (isExam) {
                    document.getElementById('quizCategoryBadge').textContent = `CHẾ ĐỘ THI THỬ MÔ PHỎNG ETS (${minutes} PHÚT)`;
                    document.getElementById('quizCategoryBadge').className = 'px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-xs font-black uppercase tracking-wider shadow-xs';
                } else {
                    document.getElementById('quizCategoryBadge').textContent = `${type.toUpperCase().replace('_', ' · ')} · ${activeQuizList.length} CÂU (${minutes} PHÚT)`;
                    document.getElementById('quizCategoryBadge').className = 'px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-bold';
                }
            } else {
                if (timerContainer) {
                    timerContainer.classList.add('hidden');
                    timerContainer.classList.remove('inline-flex');
                }
                document.getElementById('quizCategoryBadge').textContent = `${type.toUpperCase().replace('_', ' · ')} · ${activeQuizList.length} CÂU HỎI LUYỆN TẬP`;
                document.getElementById('quizCategoryBadge').className = 'px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 text-xs font-bold';
            }

            document.getElementById('quizModalTitle').textContent = title;

            renderQuizQuestion();
            const modal = document.getElementById('quizModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex', 'workstation-fullscreen-modal');
            document.body.classList.add('in-workstation-mode', 'overflow-hidden');
        }
        window.startQuickQuiz = startQuickQuiz;

        function renderQuizQuestion() {
            const item = activeQuizList[activeQuizIndex];
            document.getElementById('quizProgressLabel').textContent = `Câu hỏi ${activeQuizIndex + 1} / ${activeQuizList.length}`;
            if (typeof updateQuizBookmarkUI === 'function') updateQuizBookmarkUI();
            const prevBtn = document.getElementById('prevQuestionBtn');
            if (prevBtn) {
                if (activeQuizIndex > 0) prevBtn.classList.remove('hidden');
                else prevBtn.classList.add('hidden');
            }
            const nextBtn = document.getElementById('nextQuestionBtn');
            if (nextBtn) {
                const isLast = activeQuizIndex === activeQuizList.length - 1;
                if (activeQuizMode === 'exam') {
                    nextBtn.innerHTML = isLast ? '<span>Nộp bài thi</span><i class="fa-solid fa-check-circle text-xs"></i>' : '<span>Câu tiếp theo</span><i class="fa-solid fa-arrow-right text-xs"></i>';
                } else if (activeQuizMode === 'review') {
                    nextBtn.innerHTML = isLast ? '<span>Đóng xem lại</span><i class="fa-solid fa-check text-xs"></i>' : '<span>Câu tiếp theo</span><i class="fa-solid fa-arrow-right text-xs"></i>';
                } else {
                    nextBtn.innerHTML = isLast ? '<span>Hoàn thành</span><i class="fa-solid fa-check text-xs"></i>' : '<span>Câu tiếp theo</span><i class="fa-solid fa-arrow-right text-xs"></i>';
                }
            }

            const isPart1 = item.part === 1 || activeQuizType === 'listening_part1';
            const isPart2 = item.part === 2 || activeQuizType === 'listening_part2';

            if (isPart2) {
                document.getElementById('quizQuestionText').innerHTML = `
                    <div class="flex items-center gap-2 text-fuchsia-700 dark:text-fuchsia-300 font-bold text-xs sm:text-sm">
                        <i class="fa-solid fa-ear-listen animate-pulse text-base"></i>
                        <span>Lắng nghe câu hỏi và 3 câu phản hồi để chọn đáp án (A, B hoặc C):</span>
                    </div>
                `;
            } else if (isPart1) {
                document.getElementById('quizQuestionText').innerHTML = `
                    <div class="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-xs sm:text-sm">
                        <i class="fa-solid fa-headphones text-base"></i>
                        <span>Quan sát ảnh và lắng nghe 4 phương án (A, B, C, D) để chọn mô tả đúng:</span>
                    </div>
                `;
            } else {
                document.getElementById('quizQuestionText').textContent = item.q;
            }

            document.getElementById('quizExplanationBox').classList.add('hidden');

            // 1. Unified ToeicAudioPlayer Component
            const playerContainer = document.getElementById('quizToeicAudioPlayerContainer');
            if (item.audio_url || item.audioScript) {
                if (playerContainer) {
                    playerContainer.classList.remove('hidden');
                    if (!window._quizToeicPlayer && window.ToeicAudioPlayer) {
                        window._quizToeicPlayer = new window.ToeicAudioPlayer({
                            containerId: 'quizToeicAudioPlayerContainer',
                            mode: activeQuizMode,
                            onOptionSelect: (optIdx) => {
                                const btn = document.getElementById('quizOptionsContainer')?.children[optIdx];
                                if (btn && !btn.disabled) selectQuizAnswer(optIdx, btn);
                            },
                            onNextQuestion: () => {
                                nextQuizQuestion();
                            }
                        });
                    }
                    window._currentToeicAudioPlayer = window._quizToeicPlayer;
                    if (window._quizToeicPlayer) {
                        window._quizToeicPlayer.setMode(activeQuizMode);
                        window._quizToeicPlayer.render();
                        if (item.audio_url) {
                            window._quizToeicPlayer.load(item.audio_url, { autoPlay: false });
                        }
                        // Preload câu kế tiếp
                        if (activeQuizIndex < activeQuizList.length - 1 && activeQuizList[activeQuizIndex + 1]?.audio_url) {
                            window._quizToeicPlayer.preloadNext(activeQuizList[activeQuizIndex + 1].audio_url);
                        }
                    }
                }
            } else if (playerContainer) {
                playerContainer.classList.add('hidden');
                if (window._quizToeicPlayer) window._quizToeicPlayer.pause();
            }

            // 2. Graphic Table / Chart (Part 3/4)
            const graphicBox = document.getElementById('quizGraphicBox');
            if (graphicBox) {
                if (item.graphic) {
                    graphicBox.classList.remove('hidden');
                    graphicBox.innerHTML = `
                        <div class="p-3.5 rounded-2xl bg-teal-50/70 dark:bg-slate-800 border border-teal-200 dark:border-slate-700 space-y-2">
                            <div class="text-xs font-bold text-teal-900 dark:text-teal-300 flex items-center gap-1.5">
                                <i class="fa-solid fa-table-cells"></i>
                                <span>${item.graphic.title || 'Bảng biểu đính kèm'}</span>
                            </div>
                            <div class="overflow-x-auto rounded-xl border border-teal-200/80 dark:border-slate-700">
                                <table class="w-full text-xs text-left">
                                    <thead class="bg-teal-100/70 dark:bg-slate-700 text-teal-950 dark:text-teal-200 uppercase text-xs font-bold">
                                        <tr>
                                            ${item.graphic.columns.map(c => `<th class="px-3 py-1.5">${c}</th>`).join('')}
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-teal-200/50 dark:divide-slate-700 bg-white dark:bg-slate-800">
                                        ${item.graphic.rows.map(r => `
                                            <tr class="hover:bg-teal-50/50 dark:hover:bg-slate-700/50">
                                                ${r.map(cell => `<td class="px-3 py-1.5 font-medium">${cell}</td>`).join('')}
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    `;
                } else {
                    graphicBox.classList.add('hidden');
                }
            }

            // 3. Reading Passage / Transcript Box (Chia đôi Split-Screen CBT cho Part 6 & 7)
            const passageBox = document.getElementById('quizPassageBox');
            const workspaceWrapper = document.getElementById('quizWorkspaceWrapper');
            const questionsPane = document.getElementById('quizQuestionsPane');
            const quizDialog = document.getElementById('quizModalDialog');
            const isReadingPassage = !!(item.passage && !item.audio_url);

            if (quizDialog) {
                if (isReadingPassage) {
                    quizDialog.classList.remove('max-w-2xl');
                    quizDialog.classList.add('max-w-5xl');
                } else {
                    quizDialog.classList.remove('max-w-5xl');
                    quizDialog.classList.add('max-w-2xl');
                }
            }

            if (workspaceWrapper) {
                if (isReadingPassage) {
                    workspaceWrapper.className = 'reading-workspace';
                    if (questionsPane) questionsPane.className = 'questions-pane space-y-3.5';
                } else {
                    workspaceWrapper.className = 'space-y-3.5';
                    if (questionsPane) questionsPane.className = 'space-y-3.5';
                }
            }

            if (isReadingPassage) {
                passageBox.innerHTML = (typeof formatAuthenticPassage === 'function') 
                    ? formatAuthenticPassage(item.passage) 
                    : item.passage;
                passageBox.className = 'passage-pane border border-amber-200/80 dark:border-slate-700 select-text';
                passageBox.classList.remove('hidden');
            } else {
                passageBox.className = 'hidden';
            }

            // 4. Hiển thị ảnh cho Part 1 Photographs (Chuẩn TOEIC)
            const imgBox = document.getElementById('quizImageBox');
            const imgEl = document.getElementById('quizImageImg');
            if (item.image && imgBox && imgEl) {
                imgEl.onerror = () => {
                    if (item.topic && item.topic.includes('tả người')) imgEl.src = 'assets/listening/part1/p1_sample_01_person.webp';
                    else if (item.topic && item.topic.includes('tả vật')) imgEl.src = 'assets/listening/part1/p1_sample_02_object.webp';
                    else if (item.topic && (item.topic.includes('cảnh') || item.topic.includes('bối cảnh'))) imgEl.src = 'assets/listening/part1/p1_sample_03_scene.webp';
                    else imgEl.src = 'assets/listening/part1/p1_sample_04_interaction.webp';
                };
                imgEl.src = item.image;
                imgEl.alt = item.alt_text || 'Part 1 Photograph';
                imgBox.classList.remove('hidden');
            } else if (imgBox) {
                imgBox.classList.add('hidden');
            }

            // 5. Options (or Tự điền fill_blank)
            const container = document.getElementById('quizOptionsContainer');
            container.innerHTML = '';

            if (item.type === 'fill_blank') {
                const isReview = activeQuizMode === 'review';
                const isExam = activeQuizMode === 'exam';
                const alreadyAnswered = !isExam && (isReview || practiceAnsweredIndices.has(activeQuizIndex));
                const savedVal = isExam || isReview ? (examUserAnswers[activeQuizIndex] || '') : (item._userFillAnswer || '');
                const safeVal = String(savedVal).replace(/"/g, '&quot;');
                const isRightFill = alreadyAnswered ? (isReview ? _isQuickQuizAnswerCorrect(item, savedVal) : Boolean(item._userFillCorrect)) : false;

                if (isExam) {
                    container.innerHTML = `
                        <div class="space-y-2.5">
                            <div class="flex flex-wrap items-center gap-2">
                                <input id="quickQuizFillInput" type="text" value="${safeVal}" oninput="window._onQuickQuizExamFillInput(this.value)" placeholder="${item.allowCross ? 'Gõ đáp án (hoặc × nếu không điền)...' : 'Gõ đáp án của bạn...'}" autocomplete="off" autocapitalize="off" spellcheck="false" class="flex-1 min-w-[220px] px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm font-bold focus:outline-none focus:border-indigo-500" />
                                ${item.allowCross ? `<button type="button" onclick="const inp=document.getElementById('quickQuizFillInput'); if(inp){ inp.value='×'; window._onQuickQuizExamFillInput('×'); }" class="px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-extrabold cursor-pointer">Chèn ×</button>` : ''}
                            </div>
                        </div>
                    `;
                } else {
                    container.innerHTML = `
                        <form id="quickQuizFillForm" onsubmit="window.submitQuickQuizFillAnswer(event); return false;" class="space-y-3">
                            <div class="flex flex-wrap items-center gap-2">
                                <input id="quickQuizFillInput" type="text" value="${safeVal}" ${alreadyAnswered ? 'disabled' : ''} placeholder="${item.allowCross ? 'Gõ đáp án (hoặc × nếu không điền)...' : 'Gõ đáp án của bạn rồi nhấn Enter...'}" autocomplete="off" autocapitalize="off" spellcheck="false" class="flex-1 min-w-[220px] px-4 py-3 rounded-xl border text-sm font-bold transition focus:outline-none ${alreadyAnswered ? (isRightFill ? 'bg-emerald-50 border-emerald-400 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200' : 'bg-rose-50 border-rose-400 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200') : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:border-indigo-500'}" />
                                ${!alreadyAnswered && item.allowCross ? `<button type="button" onclick="const inp=document.getElementById('quickQuizFillInput'); if(inp){ inp.value='×'; inp.focus(); }" class="px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-extrabold cursor-pointer">Chèn ×</button>` : ''}
                            </div>
                            ${!alreadyAnswered ? `
                                <div class="flex flex-wrap items-center gap-2">
                                    <button type="submit" id="quickQuizFillSubmitBtn" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition">Kiểm tra đáp án</button>
                                    ${item.hintText ? `<button type="button" onclick="const hb=document.getElementById('quickQuizFillHintBox'); if(hb) hb.classList.toggle('hidden');" class="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">Gợi ý chữ đầu</button>` : ''}
                                </div>
                                ${item.hintText ? `<div id="quickQuizFillHintBox" class="hidden px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-900 dark:text-amber-200">Gợi ý chữ cái đầu: <span class="font-mono font-bold">${item.hintText}</span></div>` : ''}
                            ` : ''}
                        </form>
                    `;
                    if (alreadyAnswered) {
                        _renderQuickQuizFillFeedback(item, savedVal, isRightFill);
                    }
                }
                if (typeof renderQuizPalette === 'function') renderQuizPalette();
                return;
            }

            (item.options || []).forEach((opt, idx) => {
                const optLetter = ['A', 'B', 'C', 'D'][idx];
                const btn = document.createElement('button');
                btn.className = 'w-full text-left px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 font-semibold text-[13.5px] text-slate-700 dark:text-slate-200 transition flex items-center justify-between cursor-pointer';
                const cleanOpt = String(opt || '').replace(/^[A-D][\.\)]\s*/i, '');
                
                if (isPart1 || isPart2) {
                    if (activeQuizMode === 'review') {
                        btn.innerHTML = `
                            <div class="flex items-center gap-3">
                                <span class="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white font-black text-sm flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-600">${optLetter}</span>
                                <span class="font-bold text-sm text-slate-800 dark:text-slate-200">${cleanOpt || `Lựa chọn (${optLetter})`}</span>
                            </div>
                        `;
                    } else {
                        btn.innerHTML = `
                            <div class="flex items-center gap-3">
                                <span class="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white font-black text-sm flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-600">${optLetter}</span>
                                <span class="font-bold text-sm text-slate-800 dark:text-slate-200">Lựa chọn (${optLetter})</span>
                            </div>
                        `;
                    }
                } else {
                    btn.innerHTML = `
                        <div class="flex items-center gap-2.5">
                            <span class="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-600">${optLetter}</span>
                            <span class="font-medium text-slate-800 dark:text-slate-200">${cleanOpt}</span>
                        </div>
                    `;
                }

                if (activeQuizMode !== 'review') {
                    btn.onclick = () => selectQuizAnswer(idx, btn);
                }
                container.appendChild(btn);
            });

            if (activeQuizMode === 'exam') {
                const chosen = examUserAnswers[activeQuizIndex];
                if (chosen !== undefined) {
                    const buttons = container.children;
                    for (let i = 0; i < buttons.length; i++) {
                        if (i === chosen) {
                            buttons[i].className = 'w-full text-left px-4 py-3.5 rounded-2xl border-2 border-indigo-600 bg-indigo-50/80 dark:bg-slate-700/80 font-bold text-[13.5px] text-indigo-900 dark:text-white transition flex items-center justify-between cursor-pointer';
                        } else {
                            buttons[i].className = 'w-full text-left px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 font-semibold text-[13.5px] text-slate-700 dark:text-slate-200 transition flex items-center justify-between cursor-pointer opacity-70';
                        }
                    }
                }
                if (typeof saveActiveExamSession === 'function') saveActiveExamSession();
            } else if (activeQuizMode === 'review') {
                const userChosen = examUserAnswers[activeQuizIndex];
                const correctAns = item.ans;
                const buttons = container.children;

                for (let i = 0; i < buttons.length; i++) {
                    const b = buttons[i];
                    b.disabled = true;
                    b.style.cursor = 'default';
                    const isUserChoice = (i === userChosen);
                    const isCorrect = (i === correctAns);

                    if (isCorrect) {
                        b.className = 'w-full text-left px-4 py-3.5 rounded-2xl border-2 border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 font-bold text-[13.5px] text-emerald-900 dark:text-emerald-200 transition flex items-center justify-between';
                        b.innerHTML += '<i class="fa-solid fa-circle-check text-emerald-600 text-base shrink-0 ml-2"></i>';
                    } else if (isUserChoice && !isCorrect) {
                        b.className = 'w-full text-left px-4 py-3.5 rounded-2xl border-2 border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 font-bold text-[13.5px] text-rose-900 dark:text-rose-200 transition flex items-center justify-between';
                        b.innerHTML += '<i class="fa-solid fa-circle-xmark text-rose-600 text-base shrink-0 ml-2"></i>';
                    } else {
                        b.className = 'w-full text-left px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 font-normal text-[13.5px] text-slate-500 dark:text-slate-400 opacity-60 transition flex items-center justify-between';
                    }
                }

                // Hiển thị lời giải chi tiết ngay lập tức trong chế độ review
                const exp = document.getElementById('quizExplanationBox');
                if (exp) {
                    const isUserCorrect = userChosen === correctAns;
                    const letters = ['A', 'B', 'C', 'D'];
                    const chosenText = userChosen !== undefined ? `(${letters[userChosen]})` : 'Bỏ trống (Chưa làm)';
                    const correctText = `(${letters[correctAns]})`;
                    const explainText = item.explain || item.explanation_vi || ('Đáp án đúng là ' + correctText);

                    exp.innerHTML = `
                        <div class="space-y-3">
                            <div class="flex items-center justify-between gap-2 border-b border-emerald-200/60 dark:border-slate-700 pb-2">
                                <div class="flex items-center gap-2">
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-black uppercase ${isUserCorrect ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'}">
                                        ${isUserCorrect ? '✓ Làm đúng' : (userChosen !== undefined ? '✗ Làm sai' : '— Chưa làm')}
                                    </span>
                                    <span class="text-xs font-semibold text-slate-600 dark:text-slate-300">Bạn chọn: <strong class="${isUserCorrect ? 'text-emerald-700' : 'text-rose-700'}">${chosenText}</strong> · Đáp án: <strong class="text-emerald-700">${correctText}</strong></span>
                                </div>
                            </div>
                            <div class="text-xs leading-relaxed space-y-1">
                                <div class="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5"><i class="fa-solid fa-lightbulb text-amber-500"></i> Lời giải chi tiết:</div>
                                <div class="text-slate-700 dark:text-slate-300 pl-4 whitespace-pre-line">${explainText}</div>
                            </div>
                            ${item.transcript ? `
                                <div class="pt-2 border-t border-slate-200/80 dark:border-slate-700 text-xs">
                                    <div class="font-bold text-slate-800 dark:text-slate-200 mb-1">Transcript & Dịch nghĩa:</div>
                                    <div class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 italic whitespace-pre-line">${item.transcript}</div>
                                    ${item.translation_vi ? `<div class="mt-1.5 text-slate-600 dark:text-slate-400 whitespace-pre-line">${item.translation_vi}</div>` : ''}
                                </div>
                            ` : ''}
                        </div>
                    `;
                    exp.classList.remove('hidden');
                }
                if (typeof renderQuizPalette === 'function') renderQuizPalette();
            }
        }

        function selectQuizAnswer(selectedIndex, btnEl) {
            const item = activeQuizList[activeQuizIndex];
            if (activeQuizMode === 'exam') {
                examUserAnswers[activeQuizIndex] = selectedIndex;
                if (typeof saveActiveExamSession === 'function') saveActiveExamSession();
                if (typeof renderQuizPalette === 'function') renderQuizPalette();
                const buttons = document.getElementById('quizOptionsContainer').children;
                for (let i = 0; i < buttons.length; i++) {
                    const b = buttons[i];
                    if (i === selectedIndex) {
                        b.className = 'w-full text-left px-4 py-3.5 rounded-2xl border-2 border-indigo-600 bg-indigo-50/80 dark:bg-slate-700/80 font-bold text-[13.5px] text-indigo-900 dark:text-white transition flex items-center justify-between cursor-pointer';
                    } else {
                        b.className = 'w-full text-left px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 font-semibold text-[13.5px] text-slate-700 dark:text-slate-200 transition flex items-center justify-between cursor-pointer opacity-70';
                    }
                }
                const exp = document.getElementById('quizExplanationBox');
                if (exp) exp.classList.add('hidden');
                return;
            }
            const isPart1 = item.part === 1 || activeQuizType === 'listening_part1';
            const isPart2 = item.part === 2 || activeQuizType === 'listening_part2';
            const buttons = document.getElementById('quizOptionsContainer').children;
            for (let b of buttons) {
                b.disabled = true;
            }

            practiceAnsweredIndices.add(activeQuizIndex);
            state.totalAnswers = (state.totalAnswers || 0) + 1;
            const isCorrect = selectedIndex === item.ans;
            if (isCorrect) {
                state.correctAnswers = (state.correctAnswers || 0) + 1;
                practiceCorrectCount++;
            }

            const isLC = item.part ? item.part <= 4 : (activeQuizType.startsWith('listening') || activeQuizType.includes('_lc') || activeQuizType.includes('_p1') || activeQuizType.includes('_p2') || activeQuizType.includes('_p3') || activeQuizType.includes('_p4'));
            const isRC = item.part ? item.part >= 5 : (activeQuizType.startsWith('reading') || activeQuizType.includes('_rc') || activeQuizType.includes('_p5') || activeQuizType.includes('_p6') || activeQuizType.includes('_p7'));
            const isGrammar = activeQuizType === 'grammar' || item.category === 'grammar';

            if (isLC) {
                state.listenTotalAnswers = (state.listenTotalAnswers || 0) + 1;
                if (isCorrect) state.listenCorrectAnswers = (state.listenCorrectAnswers || 0) + 1;
            } else if (isRC) {
                state.readTotalAnswers = (state.readTotalAnswers || 0) + 1;
                if (isCorrect) state.readCorrectAnswers = (state.readCorrectAnswers || 0) + 1;
            } else if (isGrammar) {
                state.grammarTotalAnswers = (state.grammarTotalAnswers || 0) + 1;
                if (isCorrect) state.grammarCorrectAnswers = (state.grammarCorrectAnswers || 0) + 1;
            }

            // Nếu là Part 1 hoặc Part 2: Sau khi trả lời, hiển thị lại toàn bộ câu chữ của từng phương án
            if (isPart1 || isPart2) {
                item.options.forEach((opt, idx) => {
                    const b = buttons[idx];
                    if (!b) return;
                    const optLetter = ['A', 'B', 'C', 'D'][idx];
                    const optIsCorrect = idx === item.ans;
                    const optIsSelected = idx === selectedIndex;

                    const cleanOptText = String(opt || '').replace(/^[A-D][\.\)]\s*/i, '');
                    b.innerHTML = `
                        <div class="flex items-start gap-3 w-full">
                            <span class="w-7 h-7 rounded-lg ${optIsCorrect ? 'bg-emerald-600 text-white' : optIsSelected ? 'bg-rose-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'} font-black text-xs flex items-center justify-center shrink-0 mt-0.5">${optLetter}</span>
                            <span class="text-xs sm:text-[13.5px] leading-relaxed font-semibold">${cleanOptText}</span>
                        </div>
                        ${optIsCorrect ? '<i class="fa-solid fa-circle-check text-emerald-600 text-base shrink-0 ml-2"></i>' : (optIsSelected && !optIsCorrect ? '<i class="fa-solid fa-circle-xmark text-rose-600 text-base shrink-0 ml-2"></i>' : '')}
                    `;
                });

                if (isPart2) {
                    document.getElementById('quizQuestionText').innerHTML = `
                        <div class="space-y-1">
                            <div class="text-xs font-bold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-400 flex items-center gap-1.5">
                                <i class="fa-solid fa-volume-high"></i> Câu hỏi trong audio:
                            </div>
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white">${item.q}</div>
                        </div>
                    `;
                } else if (isPart1) {
                    document.getElementById('quizQuestionText').innerHTML = `
                        <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <i class="fa-solid fa-circle-check text-emerald-600"></i>
                            <span>Mô tả ảnh Part 1 (Đáp án đúng):</span>
                        </div>
                    `;
                }
            }

            if (isCorrect) {
                state.correctAnswers++;
                btnEl.classList.add('bg-emerald-50', 'border-emerald-500', 'text-emerald-800');
                if (!isPart1 && !isPart2) btnEl.innerHTML += `<i class="fa-solid fa-circle-check text-emerald-600"></i>`;
            } else {
                btnEl.classList.add('bg-rose-50', 'border-rose-500', 'text-rose-800');
                if (!isPart1 && !isPart2) btnEl.innerHTML += `<i class="fa-solid fa-circle-xmark text-rose-600"></i>`;
                if (buttons[item.ans]) {
                    buttons[item.ans].classList.add('bg-emerald-50', 'border-emerald-500', 'text-emerald-800');
                }
                if (window.ToeicListeningSRS && (item.part || activeQuizType?.startsWith('listening'))) {
                    window.ToeicListeningSRS.addQuestion(item);
                }
            }

            if (window.ListeningDashboard && (item.part || activeQuizType?.startsWith('listening'))) {
                window.ListeningDashboard.recordAnswer(item, isCorrect);
            }

            // Voice / Speaker Badge
            let speakerBadgeHtml = '';
            if (item.speakers && Array.isArray(item.speakers) && item.speakers.length > 1) {
                const badges = item.speakers.map(s => {
                    const sAcc = (s.accent || '').toUpperCase();
                    const flag = sAcc.includes('GB') || sAcc.includes('UK') ? '🇬🇧' :
                                 sAcc.includes('AU') ? '🇦🇺' :
                                 sAcc.includes('CA') ? '🇨🇦' : '🇺🇸';
                    return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-300 dark:border-slate-600">${flag} ${s.name || s.role}</span>`;
                }).join(' ');
                speakerBadgeHtml = `<div class="flex items-center gap-1.5 flex-wrap">${badges}</div>`;
            } else {
                const sAcc = ((item.accent || (item.speakers && item.speakers[0]?.accent) || item.voice_name) || 'US').toUpperCase();
                const gen = item.gender || (item.voice_name?.includes('Jenny') || item.voice_name?.includes('Sonia') || item.voice_name?.includes('Natasha') || item.voice_name?.includes('Clara') || item.speakers?.[0]?.name?.includes('Jenny') || item.speakers?.[0]?.name?.includes('Sonia') ? 'Nữ' : 'Nam');
                const flag = sAcc.includes('GB') || sAcc.includes('UK') ? '🇬🇧' :
                             sAcc.includes('AU') ? '🇦🇺' :
                             sAcc.includes('CA') ? '🇨🇦' : '🇺🇸';
                const accName = sAcc.includes('GB') || sAcc.includes('UK') ? 'Anh' :
                                sAcc.includes('AU') ? 'Úc' :
                                sAcc.includes('CA') ? 'Canada' : 'Mỹ';
                const genName = gen === 'Female' || gen === 'Nữ' ? 'Nữ' : (gen === 'Male' || gen === 'Nam' ? 'Nam' : gen);
                if (item.audio_url || item.part || activeQuizType?.startsWith('listening')) {
                    speakerBadgeHtml = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-slate-600 shadow-xs" title="Giọng tổng hợp theo vùng">${flag} Giọng ${accName} (${genName})</span>`;
                }
            }

            // Rich Explanation with Trap Analysis & Evidence Quote
            const exp = document.getElementById('quizExplanationBox');
            const steps = item.steps || (item.explanation_vi ? [item.explanation_vi] : [item.explain || '']);
            const stepsHtml = steps.map(s => `<div class="py-0.5 leading-relaxed">• ${s}</div>`).join('');
            
            exp.innerHTML = `
                <div class="flex items-center justify-between gap-2 flex-wrap mb-1">
                    <div class="font-extrabold ${isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'} flex items-center gap-1.5 text-xs">
                        <i class="fa-solid ${isCorrect ? 'fa-circle-check text-emerald-500' : 'fa-lightbulb text-amber-500'}"></i>
                        <span>${isCorrect ? 'Chính xác!' : 'Chưa đúng rồi!'} Phân tích lựa chọn:</span>
                    </div>
                    ${speakerBadgeHtml}
                </div>
                ${item.trap_type ? `
                    <div class="text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-100/60 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg">
                        ⚠️ Nhận diện bẫy: <span class="font-normal">${item.trap_type}</span>
                    </div>
                ` : ''}
                ${item.correct_reason ? `
                    <div class="text-xs text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-700 p-2.5 rounded-xl border border-slate-200 dark:border-slate-600">
                        <strong class="text-teal-700 dark:text-teal-300">📌 Căn cứ trong bài:</strong> "${item.correct_reason}"
                    </div>
                ` : ''}
                <div class="pl-1 space-y-0.5 text-xs text-slate-700 dark:text-slate-300">${stepsHtml}</div>
                ${item.transcript ? `
                    <div class="pt-1.5 border-t border-slate-200/80 dark:border-slate-700">
                        <button type="button" onclick="const tc = document.getElementById('quizTranscriptViewer'); if (tc) tc.classList.toggle('hidden');" class="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                            <i class="fa-solid fa-file-lines"></i>
                            <span>Xem toàn bộ Transcript & Dịch tiếng Việt</span>
                        </button>
                        <div id="quizTranscriptViewer" class="hidden mt-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                            <div><strong class="text-slate-900 dark:text-white">Transcript:</strong><br><span class="italic text-slate-700 dark:text-slate-300">${item.transcript.replace(/\n/g, '<br>')}</span></div>
                            ${item.translation_vi ? `<div><strong class="text-teal-700 dark:text-teal-300">Dịch tiếng Việt:</strong><br><span class="text-slate-600 dark:text-slate-400">${item.translation_vi.replace(/\n/g, '<br>')}</span></div>` : ''}
                        </div>
                    </div>
                ` : ''}
            `;
            exp.classList.remove('hidden');
        }

        function _renderQuickQuizFillFeedback(item, userText, isCorrect) {
            const exp = document.getElementById('quizExplanationBox');
            if (!exp) return;
            const correctAnsStr = String(item.ans || (item.acceptedAnswers && item.acceptedAnswers[0]) || '');
            const explainText = item.explain || item.explanation_vi || `Đáp án chuẩn: ${correctAnsStr}`;
            exp.innerHTML = `
                <div class="space-y-2 text-xs">
                    <div class="font-extrabold ${isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'}">
                        ${isCorrect ? '✓ Chính xác!' : `✕ Chưa đúng · Bạn điền: "${String(userText || '(trống)').replace(/</g, '&lt;')}"`}
                    </div>
                    <div class="font-bold text-slate-800 dark:text-slate-100">
                        Đáp án chuẩn: <span class="text-emerald-700 dark:text-emerald-300 font-mono">${correctAnsStr}</span>
                    </div>
                    <div class="text-slate-700 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-200/70 dark:border-slate-700 whitespace-pre-line">${explainText}</div>
                    ${item.translation_vi ? `<div class="text-slate-600 dark:text-slate-400 italic">${item.translation_vi}</div>` : ''}
                </div>
            `;
            exp.classList.remove('hidden');
        }

        window._onQuickQuizExamFillInput = function(val) {
            examUserAnswers[activeQuizIndex] = val;
            if (typeof saveActiveExamSession === 'function') saveActiveExamSession();
            if (typeof renderQuizPalette === 'function') renderQuizPalette();
        };

        window.submitQuickQuizFillAnswer = function(ev, rawOverride) {
            if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
            const item = activeQuizList[activeQuizIndex];
            if (!item || item.type !== 'fill_blank') return;
            if (practiceAnsweredIndices.has(activeQuizIndex)) {
                nextQuizQuestion();
                return;
            }
            const inp = document.getElementById('quickQuizFillInput');
            const userText = rawOverride !== undefined ? String(rawOverride) : String(inp ? inp.value : '');
            if (!userText.trim()) {
                if (typeof showToast === 'function') showToast('Hãy gõ đáp án vào ô trống trước khi kiểm tra.');
                if (inp && typeof inp.focus === 'function') inp.focus();
                return;
            }
            const isCorrect = _isQuickQuizAnswerCorrect(item, userText);
            item._userFillAnswer = userText.trim();
            item._userFillCorrect = isCorrect;
            practiceAnsweredIndices.add(activeQuizIndex);
            state.totalAnswers = (state.totalAnswers || 0) + 1;
            if (activeQuizType === 'grammar' || item.category === 'grammar') {
                state.grammarTotalAnswers = (state.grammarTotalAnswers || 0) + 1;
                if (isCorrect) state.grammarCorrectAnswers = (state.grammarCorrectAnswers || 0) + 1;
            }
            if (isCorrect) {
                state.correctAnswers = (state.correctAnswers || 0) + 1;
                practiceCorrectCount++;
            }
            renderQuizQuestion();
        };

        function saveCurrentQuestionToNotebook() {
            const item = activeQuizList[activeQuizIndex];
            const ansText = item.type === 'fill_blank'
                ? String(item.ans || (item.acceptedAnswers && item.acceptedAnswers[0]) || '')
                : (Array.isArray(item.options) ? (item.options[item.ans] || '') : '');
            savedGrammarNotes.push({ q: item.q, ans: ansText, step: (item.steps || [])[0] || item.explain || '' });
            document.getElementById('grammarNotebookCount').textContent = savedGrammarNotes.length;
            const listEl = document.getElementById('grammarSavedList');
            if (listEl) {
                listEl.innerHTML = savedGrammarNotes.map((n, i) => `
                    <div class="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200 text-xs space-y-1">
                        <div class="font-bold text-slate-800">${i + 1}. ${n.q}</div>
                        <div class="text-emerald-700 font-bold">Đáp án: ${n.ans}</div>
                        <div class="text-slate-500">${n.step}</div>
                    </div>
                `).join('');
            }
            if (window.AuthSyncManager && typeof window.AuthSyncManager.saveUserData === 'function') {
                window.AuthSyncManager.saveUserData();
            }
            showToast('🔖 Đã lưu câu hỏi và giải thích vào Sổ tay cá nhân!');
        }

        function nextQuizQuestion() {
            if (activeQuizIndex < activeQuizList.length - 1) {
                activeQuizIndex++;
                renderQuizQuestion();
            } else {
                if (activeQuizMode === 'exam') {
                    finishExamQuiz(false);
                    return;
                }
                if (activeQuizMode === 'review') {
                    closeQuizModal();
                    showToast('Đã hoàn thành xem lại bài làm');
                    return;
                }
                if (!activeQuizList || !activeQuizList.length) {
                    closeQuizModal();
                    return;
                }
                const actualAnsweredCount = practiceAnsweredIndices.size;
                if (actualAnsweredCount === 0) {
                    closeQuizModal();
                    showToast('⚠️ Bạn chưa trả lời câu hỏi nào, không ghi nhận tiến độ bài tập.');
                    return;
                }
                state.xp += 10;
                state.streak = Math.max(1, state.streak);
                state.studyMinutes += Math.max(1, Math.round(actualAnsweredCount * 0.75));

                if (activeQuizType === 'grammar') {
                    state.grammarDone += actualAnsweredCount;
                    if (window.DailyTaskManager) window.DailyTaskManager.recordProgress('grammar', actualAnsweredCount);
                }
                if (activeQuizType.startsWith('listening') || activeQuizType.includes('_lc') || activeQuizType.includes('_p1') || activeQuizType.includes('_p2') || activeQuizType.includes('_p3') || activeQuizType.includes('_p4')) {
                    state.listenDone += actualAnsweredCount;
                    if (window.DailyTaskManager) window.DailyTaskManager.recordProgress('listening', actualAnsweredCount);
                }
                if (activeQuizType.startsWith('reading') || activeQuizType.includes('_rc') || activeQuizType.includes('_p5') || activeQuizType.includes('_p6') || activeQuizType.includes('_p7')) {
                    state.readDone += actualAnsweredCount;
                    if (window.DailyTaskManager) window.DailyTaskManager.recordProgress('reading', actualAnsweredCount);
                }
                if (activeQuizType === 'mock') {
                    state.mockDone = (state.mockDone || 0) + 1;
                    if (typeof updateMockTestBannerStats === 'function') updateMockTestBannerStats();
                }

                updateDashboardMetrics();
                closeQuizModal();

                // Đồng bộ đa thiết bị và lưu lên server
                if (window.StudySync) {
                    window.StudySync.broadcastLearning('QUIZ_COMPLETED', activeQuizType.toUpperCase(), 10);
                }
                if (typeof saveCurrentUserProgressToServer === 'function') {
                    saveCurrentUserProgressToServer();
                }
                if (activeQuizOptions?.roadmapNodeId && window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.handleWorkstationComplete === 'function') {
                    window.PersonalizedRoadmapEngine.handleWorkstationComplete(activeQuizOptions.roadmapNodeId, practiceCorrectCount, activeQuizList.length);
                }

                showToast(`🎉 Hoàn thành bài luyện! Bạn đã làm ${actualAnsweredCount}/${activeQuizList.length} câu!`);
            }
        }

        let isSubmittingExam = false;
        function finishExamQuiz(isTimeUp = false) {
            if (isSubmittingExam) return;

            // Kiểm tra và cảnh báo nếu nộp bài khi còn câu chưa làm
            if (!isTimeUp && activeQuizList && activeQuizList.length) {
                const total = activeQuizList.length;
                let answered = 0;
                for (let i = 0; i < total; i++) {
                    if (examUserAnswers[i] !== undefined) answered++;
                }
                const unanswered = total - answered;
                if (unanswered > 0) {
                    const confirmMsg = `⚠️ CẢNH BÁO NỘP BÀI THI:\n\nBạn còn ${unanswered} câu chưa làm (đã làm ${answered}/${total} câu).\n\nBạn có chắc chắn muốn nộp bài thi ngay bây giờ không?`;
                    if (!window.confirm(confirmMsg)) {
                        return;
                    }
                } else {
                    if (!window.confirm(`Bạn đã hoàn thành đủ ${total}/${total} câu hỏi.\n\nBạn có chắc chắn muốn nộp bài thi ngay bây giờ không?`)) {
                        return;
                    }
                }
            }

            isSubmittingExam = true;

            if (quizExamTimerInterval) {
                clearInterval(quizExamTimerInterval);
                quizExamTimerInterval = null;
            }
            let correctLC = 0, totalLC = 0, answeredLC = 0;
            let correctRC = 0, totalRC = 0, answeredRC = 0;
            let totalCorrect = 0;

            activeQuizList.forEach((q, idx) => {
                const userAns = examUserAnswers[idx];
                const isPartLC = q.part ? q.part <= 4 : idx < 100;
                if (isPartLC) totalLC++; else totalRC++;
                if (userAns !== undefined) {
                    if (isPartLC) answeredLC++; else answeredRC++;
                    if (_isQuickQuizAnswerCorrect(q, userAns)) {
                        totalCorrect++;
                        if (isPartLC) correctLC++; else correctRC++;
                    }
                }
            });

            // Ước tính điểm ETS theo bảng quy đổi chuẩn
            const lcScaled = totalLC > 0 ? Math.min(495, Math.max(5, Math.round((correctLC / totalLC) * 490) + 5)) : 5;
            const rcScaled = totalRC > 0 ? Math.min(495, Math.max(5, Math.round((correctRC / totalRC) * 490) + 5)) : 5;
            const totalScore = lcScaled + rcScaled;

            // Lưu lịch sử thi mô phỏng đầy đủ chi tiết với namespace tài khoản
            if (typeof clearActiveExamSession === 'function') clearActiveExamSession();
            try {
                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                const userHistoryKey = 'toeic_exam_history_' + uid;
                const history = JSON.parse(localStorage.getItem(userHistoryKey) || localStorage.getItem('toeic_exam_history') || '[]');
                const testTitle = document.getElementById('quizModalTitle')?.textContent || 'Full Mock Test';
                const resolvedTestNum = Number(activeQuizOptions?.testNum || (String(activeQuizType || '').match(/_t(\d+)_/i)?.[1])) || undefined;
                history.unshift({
                    id: 'exam_' + Date.now(),
                    date: new Date().toISOString(),
                    title: testTitle,
                    ...(resolvedTestNum ? { testNumber: resolvedTestNum } : {}),
                    totalQuestions: activeQuizList.length,
                    totalCorrect,
                    correctLC,
                    totalLC,
                    correctRC,
                    totalRC,
                    lcScaled,
                    rcScaled,
                    totalScore,
                    timeSpentSec: Math.max(0, (120 * 60) - quizExamSecondsRemaining),
                    userAnswers: { ...examUserAnswers },
                    bookmarks: Array.from(quizBookmarks || []),
                    questionsSummary: activeQuizList.map(q => ({
                        q: q.q,
                        ans: q.ans,
                        options: q.options,
                        part: q.part,
                        explain: q.explain || q.explanation_vi || '',
                        transcript: q.transcript || '',
                        translation_vi: q.translation_vi || '',
                        image: q.image || '',
                        audio_url: q.audio_url || ''
                    }))
                });
                localStorage.setItem(userHistoryKey, JSON.stringify(history.slice(0, 50)));
                localStorage.setItem('toeic_exam_history', JSON.stringify(history.slice(0, 50)));
            } catch(e) {}
            if (window.PersonalizedRoadmapEngine) {
                if (activeQuizOptions?.roadmapNodeId && typeof window.PersonalizedRoadmapEngine.handleWorkstationComplete === 'function') {
                    window.PersonalizedRoadmapEngine.handleWorkstationComplete(activeQuizOptions.roadmapNodeId, totalCorrect, activeQuizList.length);
                }
                if (typeof window.PersonalizedRoadmapEngine.syncToeicCredits === 'function') {
                    window.PersonalizedRoadmapEngine.syncToeicCredits();
                }
            }
            state.mockDone = (state.mockDone || 0) + 1;
            state.xp += 100;
            state.studyMinutes += Math.round((Math.max(0, (120 * 60) - quizExamSecondsRemaining)) / 60);

            // Cập nhật thống kê chi tiết kỹ năng và nhiệm vụ hằng ngày
            const answeredTotal = answeredLC + answeredRC;
            state.totalAnswers = (state.totalAnswers || 0) + answeredTotal;
            state.correctAnswers = (state.correctAnswers || 0) + totalCorrect;
            state.listenDone = (state.listenDone || 0) + answeredLC;
            state.readDone = (state.readDone || 0) + answeredRC;
            state.listenTotalAnswers = (state.listenTotalAnswers || 0) + answeredLC;
            state.listenCorrectAnswers = (state.listenCorrectAnswers || 0) + correctLC;
            state.readTotalAnswers = (state.readTotalAnswers || 0) + answeredRC;
            state.readCorrectAnswers = (state.readCorrectAnswers || 0) + correctRC;

            if (window.DailyTaskManager) {
                if (answeredLC > 0) window.DailyTaskManager.recordProgress('listening', answeredLC);
                if (answeredRC > 0) window.DailyTaskManager.recordProgress('reading', answeredRC);
                window.DailyTaskManager.recordProgress('mock', 1);
            }

            updateDashboardMetrics();
            if (typeof saveCurrentUserProgressToServer === 'function') {
                saveCurrentUserProgressToServer();
            }
            if (typeof updateMockTestBannerStats === 'function') updateMockTestBannerStats();

            const timerContainer = document.getElementById('quizExamTimerContainer');
            if (timerContainer) {
                timerContainer.classList.add('hidden');
                timerContainer.classList.remove('inline-flex');
            }

            // Hiển thị bảng tổng kết điểm thi trong Modal
            const scrollArea = document.getElementById('quizModalScrollArea');
            if (scrollArea) {
                scrollArea.innerHTML = `
                    <div class="p-6 text-center space-y-5 animate-fadeIn">
                        <div class="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 text-white flex items-center justify-center mx-auto text-3xl shadow-lg">
                            <i class="fa-solid fa-trophy"></i>
                        </div>
                        <div class="space-y-1">
                            <h3 class="text-xl font-black text-slate-900 dark:text-white">${isTimeUp ? 'HẾT GIỜ THI! ĐÃ TỰ ĐỘNG THU BÀI' : 'HOÀN THÀNH BÀI THI THỬ MÔ PHỎNG 120 PHÚT'}</h3>
                            <p class="text-xs text-slate-500">Điểm ước lượng tham khảo theo thang điểm ETS 10 - 990 (Tính theo tỷ lệ số câu đúng của bài làm)</p>
                        </div>
                        <div class="p-5 rounded-2xl bg-slate-900 text-white space-y-3 max-w-md mx-auto">
                            <div class="text-xs uppercase tracking-wider text-slate-400 font-bold">Tổng điểm ước tính</div>
                            <div class="text-4xl font-black text-amber-300">${totalScore} <span class="text-lg font-normal text-slate-400">/ 990</span></div>
                            <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800 text-xs">
                                <div>
                                    <div class="text-slate-400">Listening (${correctLC}/${totalLC})</div>
                                    <div class="text-lg font-black text-teal-300">${lcScaled} / 495</div>
                                </div>
                                <div>
                                    <div class="text-slate-400">Reading (${correctRC}/${totalRC})</div>
                                    <div class="text-lg font-black text-emerald-300">${rcScaled} / 495</div>
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center justify-center gap-3 pt-2">
                            <button type="button" onclick="reviewExamQuestionsWithExplanations()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition flex items-center gap-1.5 cursor-pointer">
                                <i class="fa-solid fa-magnifying-glass"></i> Xem giải thích chi tiết & Transcript
                            </button>
                            <button type="button" onclick="closeQuizModal()" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs transition cursor-pointer">
                                Đóng lại
                            </button>
                        </div>
                    </div>
                `;
            }
        }
        window.finishExamQuiz = finishExamQuiz;
