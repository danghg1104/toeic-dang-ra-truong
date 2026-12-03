/**
 * =========================================================================
 * SCOPED STORAGE HELPER (MULTI-ACCOUNT NAMESPACE ISOLATION)
 * =========================================================================
 * - Đảm bảo mọi key tiến độ học tập (Viết, Nói, Từ vựng, Audio, Chép, Ngữ pháp,
 *   Lộ trình, SRS) đều tách biệt tuyệt đối theo uid đang đăng nhập.
 * - Tự động di trú 1 lần từ key cũ không gắn uid sang key có uid của phiên
 *   đầu tiên chạm tới, rồi xóa key cũ để tài khoản sau không bị dính chéo.
 * =========================================================================
 */
(function (window) {
    'use strict';

    function isGuestId(raw) {
        const s = String(raw || '').trim();
        return !s || s === 'guest' || /^guest-\d+$/i.test(s) || /^acc-guest-\d+$/i.test(s);
    }

    function sanitizeUid(raw) {
        const str = String(raw || '').trim();
        return isGuestId(str) ? 'guest' : str.replace(/[^a-zA-Z0-9_-]/g, '_');
    }

    function resolveUid(explicitUid) {
        if (explicitUid) return sanitizeUid(explicitUid);
        if (window.currentUserAccount) {
            if (window.currentUserAccount.isGuest) return 'guest';
            if (window.currentUserAccount.id) return sanitizeUid(window.currentUserAccount.id);
        }
        if (typeof window.getCurrentUser === 'function') {
            try {
                const u = window.getCurrentUser();
                if (u && u.isGuest) return 'guest';
                if (u && u.id) return sanitizeUid(u.id);
            } catch (e) {}
        }
        try {
            const raw = localStorage.getItem('cung_dang_session_user');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.isGuest) return 'guest';
                if (parsed && parsed.id) return sanitizeUid(parsed.id);
            }
        } catch (e) {}
        return 'guest';
    }

    function getKey(baseKey, explicitUid) {
        const uid = resolveUid(explicitUid);
        const scoped = `${baseKey}_${uid}`;
        try {
            if (typeof localStorage !== 'undefined' && localStorage.getItem(scoped) === null) {
                const legacy = localStorage.getItem(baseKey);
                if (legacy !== null) {
                    localStorage.setItem(scoped, legacy);
                    localStorage.removeItem(baseKey);
                }
            }
        } catch (e) {}
        return scoped;
    }

    function getItem(baseKey, explicitUid) {
        try {
            return typeof localStorage !== 'undefined' ? localStorage.getItem(getKey(baseKey, explicitUid)) : null;
        } catch (e) {
            return null;
        }
    }

    function setItem(baseKey, value, explicitUid) {
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(getKey(baseKey, explicitUid), String(value));
            }
        } catch (e) {}
    }

    function getJSON(baseKey, fallback, explicitUid) {
        try {
            const raw = getItem(baseKey, explicitUid);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function setJSON(baseKey, data, explicitUid) {
        try {
            setItem(baseKey, JSON.stringify(data), explicitUid);
        } catch (e) {}
    }

    window.ScopedStorage = {
        sanitizeUid,
        resolveUid,
        getKey,
        getItem,
        setItem,
        getJSON,
        setJSON
    };
})(typeof window !== 'undefined' ? window : globalThis);
