(function () {
    'use strict';

    const URL_DATA = '/data/announcements.json';
    const STORAGE_KEY = 'vientu_read_announcements_v1';
    let cache = null;
    let expandedId = null;

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getReadSet() {
        try {
            return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') || []);
        } catch (e) {
            return new Set();
        }
    }

    function saveReadSet(set) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
        } catch (e) {}
    }

    async function loadAnnouncements() {
        if (Array.isArray(cache)) return cache;
        try {
            const res = await fetch(URL_DATA, { cache: 'no-cache' });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            cache = Array.isArray(data) ? data : [];
        } catch (e) {
            cache = [];
        }
        return cache;
    }

    function syncUnreadDot(list) {
        const dot = document.getElementById('headerWeeklyReportDot');
        if (!dot) return;
        const read = getReadSet();
        const unreadCount = (list || []).filter(item => item && !read.has(item.id)).length;
        dot.classList.toggle('hidden', unreadCount === 0);
    }

    function isAdminUser() {
        try {
            const emailEl = document.getElementById('sanhMemberDropdownEmail');
            const email = String(window.currentUserAccount?.email || emailEl?.textContent || '').trim().toLowerCase();
            const uid = String(window.currentUserAccount?.id || '').trim();
            return uid === 'acc-dang' || email === 'neveralonevp@gmail.com';
        } catch (e) {
            return false;
        }
    }

    function ensureModal() {
        let modal = document.getElementById('vietAnnouncementsModal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'vietAnnouncementsModal';
        modal.className = 'hidden viet-ann-backdrop';
        modal.innerHTML = `
            <div class="viet-ann-card">
                <div class="viet-ann-head">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <span class="viet-ann-icon">
                            <i class="fa-solid fa-scroll"></i>
                        </span>
                        <div class="min-w-0">
                            <h3 class="viet-ann-title">Bảng Cáo Thị &amp; Cập Nhật</h3>
                            <p class="viet-ann-sub">Tin mới về tiến độ và tính năng VieNT-U</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" id="vietAnnComposeToggle" class="hidden viet-ann-mark-btn" title="Đăng thông báo mới (Quản trị)">+ Đăng tin</button>
                        <button type="button" id="vietAnnMarkAllBtn" class="viet-ann-mark-btn">Đã đọc hết</button>
                        <button type="button" id="vietAnnCloseBtn" class="viet-ann-close-btn" aria-label="Đóng">
                            <i class="fa-solid fa-xmark text-xs"></i>
                        </button>
                    </div>
                </div>
                <form id="vietAnnComposeForm" class="hidden p-4 border-b border-[#E6DAC3] dark:border-slate-800 space-y-2.5 bg-[#FBF4E1] dark:bg-[#11151B]">
                    <div class="flex gap-2">
                        <input id="vietAnnInTitle" type="text" maxlength="140" required placeholder="Tiêu đề thông báo..." class="flex-1 px-3 py-1.5 rounded-lg border border-[#DFC99B] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        <input id="vietAnnInTag" type="text" maxlength="30" value="Cập nhật" class="w-24 px-2.5 py-1.5 rounded-lg border border-[#DFC99B] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    </div>
                    <input id="vietAnnInSummary" type="text" maxlength="240" required placeholder="Tóm tắt ngắn (1–2 dòng)..." class="w-full px-3 py-1.5 rounded-lg border border-[#DFC99B] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100">
                    <textarea id="vietAnnInDetails" rows="2" maxlength="1000" placeholder="Nội dung chi tiết (tùy chọn)..." class="w-full px-3 py-1.5 rounded-lg border border-[#DFC99B] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"></textarea>
                    <div class="flex justify-end gap-2">
                        <button type="button" id="vietAnnCancelCompose" class="viet-ann-mark-btn">Hủy</button>
                        <button type="submit" class="px-3.5 py-1.5 rounded-full bg-[#A83822] text-white text-xs font-bold cursor-pointer">Đăng Cáo Thị</button>
                    </div>
                </form>
                <div id="vietAnnList" class="viet-ann-list"></div>
            </div>
        `;
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.body.appendChild(modal);
        modal.querySelector('#vietAnnCloseBtn').addEventListener('click', closeModal);
        const composeBtn = modal.querySelector('#vietAnnComposeToggle');
        const composeForm = modal.querySelector('#vietAnnComposeForm');
        composeBtn.addEventListener('click', () => composeForm.classList.toggle('hidden'));
        modal.querySelector('#vietAnnCancelCompose').addEventListener('click', () => composeForm.classList.add('hidden'));
        composeForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const payload = {
                title: modal.querySelector('#vietAnnInTitle').value.trim(),
                tag: modal.querySelector('#vietAnnInTag').value.trim(),
                summary: modal.querySelector('#vietAnnInSummary').value.trim(),
                details: modal.querySelector('#vietAnnInDetails').value.trim()
            };
            try {
                const res = await fetch('/api/announcements', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const json = await res.json();
                if (!res.ok || !json.ok) throw new Error(json.error || 'Không thể đăng tin.');
                cache = null;
                composeForm.reset();
                composeForm.classList.add('hidden');
                const list = await loadAnnouncements();
                expandedId = json.item ? json.item.id : null;
                syncUnreadDot(list);
                renderList(list);
                if (typeof window.showToast === 'function') window.showToast('Đã đăng Cáo Thị mới tới toàn bộ học viên.');
            } catch (err) {
                if (typeof window.showToast === 'function') window.showToast(err.message || 'Lỗi khi đăng Cáo Thị.');
            }
        });
        modal.querySelector('#vietAnnMarkAllBtn').addEventListener('click', async () => {
            const list = await loadAnnouncements();
            const read = getReadSet();
            list.forEach(x => { if (x && x.id) read.add(x.id); });
            saveReadSet(read);
            syncUnreadDot(list);
            renderList(list);
        });
        return modal;
    }

    function renderList(list) {
        const box = document.getElementById('vietAnnList');
        if (!box) return;
        if (!list.length) {
            box.innerHTML = '<div class="py-10 text-center text-xs text-slate-500 dark:text-slate-400">Chưa có thông báo mới.</div>';
            return;
        }
        const read = getReadSet();
        box.innerHTML = list.map(item => {
            const isRead = read.has(item.id);
            const isOpen = expandedId === item.id;
            return `
                <button type="button" data-ann-id="${esc(item.id)}" class="viet-ann-item ${isOpen ? 'is-open' : ''}">
                    <div class="flex items-center justify-between gap-2 mb-1">
                        <div class="flex items-center gap-2 min-w-0">
                            ${!isRead ? '<span class="viet-ann-dot" title="Chưa đọc"></span>' : ''}
                            <span class="viet-ann-tag">${esc(item.tag || 'Thông báo')}</span>
                        </div>
                        <span class="viet-ann-date">${esc(item.date)}</span>
                    </div>
                    <div class="viet-ann-item-title">${esc(item.title)}</div>
                    <p class="viet-ann-item-summary">${esc(item.summary)}</p>
                    ${isOpen && item.details ? `
                        <div class="viet-ann-item-details">${esc(item.details)}</div>
                    ` : `
                        <div class="viet-ann-item-more">Xem chi tiết →</div>
                    `}
                </button>
            `;
        }).join('');

        if (!box.dataset.bound) {
            box.dataset.bound = '1';
            box.addEventListener('click', async (e) => {
                const btn = e.target.closest('[data-ann-id]');
                if (!btn) return;
                const id = btn.getAttribute('data-ann-id');
                expandedId = expandedId === id ? null : id;
                const r = getReadSet();
                r.add(id);
                saveReadSet(r);
                const cur = await loadAnnouncements();
                syncUnreadDot(cur);
                renderList(cur);
            });
        }
    }

    function closeModal() {
        const modal = document.getElementById('vietAnnouncementsModal');
        if (modal) modal.classList.add('hidden');
    }

    window.toggleNotificationCenter = async function () {
        const modal = ensureModal();
        const isHidden = modal.classList.contains('hidden');
        if (!isHidden) {
            closeModal();
            return;
        }
        modal.classList.remove('hidden');
        const composeBtn = document.getElementById('vietAnnComposeToggle');
        if (composeBtn) composeBtn.classList.toggle('hidden', !isAdminUser());
        const list = await loadAnnouncements();
        if (!expandedId && list[0]) expandedId = list[0].id;
        syncUnreadDot(list);
        renderList(list);
    };

    const schedulePrefetch = () => {
        if (typeof window.requestIdleCallback === 'function') {
            window.requestIdleCallback(() => loadAnnouncements().then(syncUnreadDot), { timeout: 1200 });
        } else {
            setTimeout(() => loadAnnouncements().then(syncUnreadDot), 500);
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', schedulePrefetch);
    } else {
        schedulePrefetch();
    }
})();
