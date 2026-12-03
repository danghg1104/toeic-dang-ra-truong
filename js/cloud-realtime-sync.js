        (async function initCloudMultiUser() {
            try {
                if (typeof __firebase_config === 'undefined' || !__firebase_config) return;
                const [
                    { initializeApp },
                    { getAuth, signInAnonymously, signInWithCustomToken },
                    { getFirestore, doc, setDoc, collection, onSnapshot }
                ] = await Promise.all([
                    import("https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js"),
                    import("https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js"),
                    import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js")
                ]);
                const firebaseConfig = JSON.parse(__firebase_config);
                const appId = typeof __app_id !== 'undefined' ? __app_id : 'cung-dang-ra-truong';
                const app = initializeApp(firebaseConfig);
                const auth = getAuth(app);
                const db = getFirestore(app);

                if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
                    await signInWithCustomToken(auth, __initial_auth_token);
                } else {
                    await signInAnonymously(auth);
                }

                const user = auth.currentUser;
                if (!user) return;

                const membersCol = collection(db, 'artifacts', appId, 'public', 'data', 'study_members');

                window.syncAccountToCloud = async function (acc) {
                    if (!auth.currentUser || !acc) return;
                    try {
                        let thptDoneCount = 0;
                        try {
                            const uid = acc.id || 'guest';
                            const raw = localStorage.getItem(`thpt_completed_steps_v1_${uid}`) || localStorage.getItem('thpt_completed_steps_v1') || '[]';
                            const arr = JSON.parse(raw);
                            if (Array.isArray(arr)) thptDoneCount = arr.length;
                        } catch (_) {}
                        const activeTrack = (() => { try { return localStorage.getItem('roadmap_active_track_v1') || 'toeic'; } catch (_) { return 'toeic'; } })();
                        const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'study_members', acc.id);
                        await setDoc(docRef, {
                            id: acc.id,
                            name: acc.name,
                            email: acc.email,
                            exam: acc.exam || 'TOEIC',
                            activeTrack,
                            targetScore: acc.targetScore || '600',
                            thptTargetScore: acc.thptTargetScore || '8.5',
                            thptDoneCount,
                            examDate: acc.examDate || '',
                            xp: acc.xp || 0,
                            streak: acc.streak || 0,
                            vocabLearned: acc.vocabLearned || 0,
                            dictationDone: acc.dictationDone || 0,
                            avatarColor: acc.avatarColor || 'bg-purple-700',
                            updatedAt: Date.now()
                        });
                    } catch (e) {
                        console.warn('Cloud sync warning:', e);
                    }
                };

                // Sync initial default account
                if (typeof currentUserAccount !== 'undefined' && currentUserAccount) {
                    window.syncAccountToCloud(currentUserAccount);
                }

                // Listen for all multi-user accounts in real time
                onSnapshot(
                    membersCol,
                    (snapshot) => {
                        snapshot.forEach((docSnap) => {
                            const data = docSnap.data();
                            if (!data || !data.id) return;
                            const idx = accountsDirectory.findIndex(a => a.id === data.id);
                            if (idx !== -1) {
                                accountsDirectory[idx] = { ...accountsDirectory[idx], ...data };
                            } else {
                                accountsDirectory.push(data);
                            }
                        });
                        renderMultiAccountLists();
                    },
                    (err) => {
                        console.warn('Realtime members listener error:', err);
                    }
                );
            } catch (e) {
                console.warn('Cloud multi-user setup skipped:', e);
            }
        })();