(function(n){"use strict";function h(l){const c=String(l||"").trim();return!c||c==="guest"||/^guest-\d+$/i.test(c)||/^acc-guest-\d+$/i.test(c)}function o(l){const c=String(l||"").trim();return h(c)?"guest":c.replace(/[^a-zA-Z0-9_-]/g,"_")}function s(l){if(l)return o(l);if(n.currentUserAccount){if(n.currentUserAccount.isGuest)return"guest";if(n.currentUserAccount.id)return o(n.currentUserAccount.id)}if(typeof n.getCurrentUser=="function")try{const c=n.getCurrentUser();if(c&&c.isGuest)return"guest";if(c&&c.id)return o(c.id)}catch{}try{const c=localStorage.getItem("cung_dang_session_user");if(c){const d=JSON.parse(c);if(d&&d.isGuest)return"guest";if(d&&d.id)return o(d.id)}}catch{}return"guest"}function e(l,c){const d=s(c),u=`${l}_${d}`;try{if(typeof localStorage<"u"&&localStorage.getItem(u)===null){const p=localStorage.getItem(l);p!==null&&(localStorage.setItem(u,p),localStorage.removeItem(l))}}catch{}return u}function t(l,c){try{return typeof localStorage<"u"?localStorage.getItem(e(l,c)):null}catch{return null}}function a(l,c,d){try{typeof localStorage<"u"&&localStorage.setItem(e(l,d),String(c))}catch{}}function r(l,c,d){try{const u=t(l,d);return u?JSON.parse(u):c}catch{return c}}function i(l,c,d){try{a(l,JSON.stringify(c),d)}catch{}}n.ScopedStorage={sanitizeUid:o,resolveUid:s,getKey:e,getItem:t,setItem:a,getJSON:r,setJSON:i}})(typeof window<"u"?window:globalThis),(function(n,h){typeof module=="object"&&module.exports?module.exports=h():(n.AudioService=h(),typeof window<"u"&&(window.AudioService=n.AudioService))})(typeof self<"u"?self:this,function(){"use strict";class n{constructor(){this.audioElement=null,this.isPlaying=!1,this.currentSpeed=1,this.audioUnlocked=!1,this.audioSourceCache=new Map,this._lastNoHumanNoticeAt=0,this.init()}init(){if(!(typeof window>"u")&&(this.audioElement||(this.audioElement=new Audio,this.audioElement.preload="auto",this.audioElement.crossOrigin="anonymous",this.audioElement.onended=()=>{this.isPlaying=!1},this.audioElement.onerror=()=>{this.isPlaying=!1}),!this.audioUnlocked&&typeof document<"u")){const s=()=>{this.audioElement&&this.audioElement.src?this.audioElement.play().then(()=>{this.audioElement.pause(),this.audioElement.currentTime=0,this.audioUnlocked=!0}).catch(()=>{}):this.audioUnlocked=!0,document.removeEventListener("click",s),document.removeEventListener("touchstart",s)};document.addEventListener("click",s,{once:!0}),document.addEventListener("touchstart",s,{once:!0})}}stop(){if(this.isPlaying=!1,this.audioElement)try{this.audioElement.pause(),this.audioElement.currentTime=0}catch{}}setSpeed(s){this.currentSpeed=Math.max(.5,Math.min(2,parseFloat(s)||1)),this.audioElement&&(this.audioElement.playbackRate=this.currentSpeed)}getSpeed(){return this.currentSpeed}registerAudioSources(s,e){if(!s||!e)return;const t=String(s).trim().toLowerCase(),r={...this.audioSourceCache.get(t)||{}};this.isValidAudioUrl(e.us)&&(r.us=e.us),this.isValidAudioUrl(e.uk)&&(r.uk=e.uk),e._lookedUp&&(r._lookedUp=!0),this.audioSourceCache.set(t,r)}async _resolveHumanDictionaryUrl(s,e){const t=s.toLowerCase().match(/^[a-z]+(?:[-'][a-z]+)?$/);if(!t)return"";const a=t[0],r=this.audioSourceCache.get(a);if(r){const i=e==="UK"?r.uk||r.us:r.us||r.uk;if(this.isValidAudioUrl(i))return i;if(r._lookedUp)return""}if(typeof fetch!="function")return"";try{const i=await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(a)}`);if(!i.ok)return this.registerAudioSources(a,{_lookedUp:!0}),"";const l=await i.json();let c="",d="";if(Array.isArray(l))for(const u of l)for(const p of u.phonetics||[]){const f=String(p.audio||"").trim();this.isValidAudioUrl(f)&&(/-uk\.mp3|\/uk\/|uk_pron/i.test(f)?d||(d=f):(/-us\.mp3|\/us\/|us_pron/i.test(f),c||(c=f)))}return this.registerAudioSources(a,{us:c,uk:d,_lookedUp:!0}),e==="UK"?d||c:c||d}catch{return this.registerAudioSources(a,{_lookedUp:!0}),""}}_notifyNoHumanRecording(s){if(s&&s.silentOnMissing)return;const e=Date.now();e-this._lastNoHumanNoticeAt<2500||(this._lastNoHumanNoticeAt=e,typeof window<"u"&&typeof window.showToast=="function"&&window.showToast("🔇 Chưa có bản thu giọng người thật cho mục này (đã tắt 100% giọng AI)."))}async playWord(s,e="US",t={}){if(typeof window<"u"&&window.AudioManager&&typeof window.AudioManager.pauseLofi=="function"&&window.AudioManager.pauseLofi(),!s)return!1;this.init(),this.stop();const a=decodeURIComponent(String(s)).trim().replace(/[\r\n\t]+/g," "),r=e==="UK"||t.lang==="en-GB"?"UK":"US",i=t.rate||this.currentSpeed||1;let l=t.explicitAudioUrl;if(this.isValidAudioUrl(l)||(l=""),!l){const d=this.audioSourceCache.get(a.toLowerCase());d&&(l=r==="UK"?d.uk||d.us:d.us||d.uk)}if(!this.isValidAudioUrl(l)&&typeof window<"u"&&window.DictionaryEngine&&window.DictionaryEngine.currentEntry){const d=window.DictionaryEngine.currentEntry;(d.headword&&d.headword.toLowerCase()===a.toLowerCase()||d.word&&d.word.toLowerCase()===a.toLowerCase())&&d.audio&&(l=r==="UK"?d.audio.uk||d.audio.us:d.audio.us||d.audio.uk)}return this.isValidAudioUrl(l)||(l=await this._resolveHumanDictionaryUrl(a,r)),this.isValidAudioUrl(l)&&await this.playViaAudioElement(l,i,t)||await this.playViaSpeechSynthesis(a,r,i,t)?!0:(this._notifyNoHumanRecording(t),t&&typeof t.onerror=="function"&&t.onerror(new Error("Audio playback unavailable")),!1)}playViaSpeechSynthesis(s,e="US",t=.92,a={}){return new Promise(r=>{if(typeof window>"u"||!("speechSynthesis"in window)||!s)return r(!1);try{window.speechSynthesis.cancel();const i=new SpeechSynthesisUtterance(s),l=e==="UK"?"en-GB":"en-US";i.lang=l,i.rate=Math.max(.6,Math.min(1.4,Number(t)||.92));const c=window.speechSynthesis.getVoices?window.speechSynthesis.getVoices():[],d=y=>{const m=String(y.lang||"").toLowerCase(),b=String(y.name||"");if(!m.startsWith("en"))return-1;let g=m===l.toLowerCase()?40:10;return/natural|neural|online|enhanced|premium|studio/i.test(b)&&(g+=50),/google/i.test(b)&&(g+=30),/aria|jenny|guy|ryan|sonia|samantha|ava|andrew|daniel|karen/i.test(b)&&(g+=16),/desktop|espeak|zira|david|mark/i.test(b)&&!/natural|online/i.test(b)&&(g-=25),g},u=c.map(y=>({v:y,score:d(y)})).filter(y=>y.score>=0).sort((y,m)=>m.score-y.score)[0]?.v;u&&(i.voice=u);let p=!1;const f=y=>{p||(p=!0,this.isPlaying=!1,r(y))};i.onstart=()=>{this.isPlaying=!0,a&&typeof a.onstart=="function"&&a.onstart()},i.onend=()=>{a&&typeof a.onend=="function"&&a.onend(),f(!0)},i.onerror=()=>f(!1),window.speechSynthesis.speak(i),setTimeout(()=>f(!0),6e3)}catch{r(!1)}})}playPronunciation(s,e="US",t={}){return this.playWord(s,e,t)}speak(s,e={}){const t=e.accent||(e.lang==="en-GB"?"UK":"US");return this.playWord(s,t,e)}playViaAudioElement(s,e,t={}){return new Promise(a=>{if(!this.audioElement||!this.isValidAudioUrl(s))return a(!1);let r=!1;const i=this.audioElement;i.playbackRate=e;const l=()=>{i.onplaying=null,i.onended=null,i.onerror=null},c=u=>{r||(r=!0,clearTimeout(d),u||l(),a(u))},d=setTimeout(()=>c(!1),4500);i.onplaying=()=>{this.isPlaying=!0,t.onstart&&t.onstart(),c(!0)},i.onended=()=>{this.isPlaying=!1,l(),t.onended&&t.onended()},i.onerror=()=>c(!1);try{i.src=s;const u=i.play();u!==void 0&&u.catch(()=>c(!1))}catch{c(!1)}})}isValidAudioUrl(s){return typeof s!="string"||!s.trim()||/^\/api\/tts|translate_tts/i.test(s)?!1:s.startsWith("http://")||s.startsWith("https://")||s.startsWith("/audio/")||s.startsWith("/api/media/")||s.startsWith("blob:")}}const h=new n;return typeof window<"u"&&(window.UniversalAudioEngine={currentSpeed:.95,init(){h.init()},stop(){h.stop()},setSpeed(o){this.currentSpeed=o,h.setSpeed(o)},speak(o,s={}){const e=s.accent||(s.lang==="en-GB"?"UK":"US"),t=s.rate||this.currentSpeed||.95;return h.playWord(o,e,{...s,rate:t})}},window.AudioManager={currentAudio:null,lofiPlayer:null,lofiWasPausedByAudio:!1,_dialogueToken:0,pauseLofi(){try{this.lofiPlayer&&typeof this.lofiPlayer.pause=="function"&&!this.lofiPlayer.paused&&(this.lofiPlayer.pause(),this.lofiWasPausedByAudio=!0),window.WebAudioMicroEngine&&(window.WebAudioMicroEngine.pomodoroIsRunning&&typeof window.WebAudioMicroEngine.pausePomodoro=="function"&&(window.WebAudioMicroEngine.pausePomodoro(),this.lofiWasPausedByAudio=!0),window.WebAudioMicroEngine.pomodoroAmbientNodes&&typeof window.WebAudioMicroEngine._stopAmbientAudio=="function"&&(window.WebAudioMicroEngine._stopAmbientAudio(),this.lofiWasPausedByAudio=!0)),window._miniLofiActive&&(window._miniLofiActive=!1,typeof document<"u"&&(document.querySelectorAll(".artisan-vinyl-disc").forEach(o=>o.classList.remove("is-playing")),document.querySelectorAll(".artisan-tonearm").forEach(o=>o.classList.remove("is-active")))),window.StudyFocusEngine&&window.StudyFocusEngine.isSoundPlaying&&typeof window.StudyFocusEngine.stopAmbientSound=="function"&&(window.StudyFocusEngine.stopAmbientSound(),this.lofiWasPausedByAudio=!0)}catch{}},playExamAudio(o,s){if(this.pauseLofi(),this.stopAll(),!h.isValidAudioUrl(o))return null;try{const e=new Audio(o);return this.currentAudio=e,typeof s=="function"&&(e.onended=s),e.play().catch(()=>{}),e}catch{return null}},speakText(o,s="en-US",e=.95,t){this.pauseLofi(),this.stopAll();const a=s==="en-GB"||s==="UK"?"UK":"US";return h.playWord(o,a,{lang:s,rate:e,onended:t,silentOnMissing:!0})},speakDialogue(o,s={},e){this.pauseLofi(),this.stopAll(),h._notifyNoHumanRecording({}),typeof e=="function"&&e()},stopAll(){if(this._dialogueToken=(this._dialogueToken||0)+1,h.stop(),this.currentAudio){try{this.currentAudio.pause(),this.currentAudio.currentTime=0}catch{}this.currentAudio=null}if(window._adpAudioEl)try{window._adpAudioEl.pause(),window._adpAudioEl.currentTime=0}catch{}if(window.ToeicListeningWorkstation)try{typeof window.ToeicListeningWorkstation.pause=="function"&&window.ToeicListeningWorkstation.pause(),window.ToeicListeningWorkstation.audioPlayer&&window.ToeicListeningWorkstation.audioPlayer.pause()}catch{}if(window.ToeicDiagnosticWorkstation&&typeof window.ToeicDiagnosticWorkstation.stopAudio=="function")try{window.ToeicDiagnosticWorkstation.stopAudio()}catch{}if(window.DailyDictationWorkstation){if(window.DailyDictationWorkstation.audioEl)try{window.DailyDictationWorkstation.audioEl.pause()}catch{}if(window.DailyDictationWorkstation.audio)try{window.DailyDictationWorkstation.audio.pause()}catch{}}if(window._quizToeicPlayer&&typeof window._quizToeicPlayer.pause=="function")try{window._quizToeicPlayer.pause()}catch{}}}),h}),(function(n){"use strict";n.UniversalAudioEngine={currentSpeed:1,init(){n.AudioService&&typeof n.AudioService.init=="function"&&n.AudioService.init()},stop(){if(n.AudioService&&typeof n.AudioService.stop=="function")try{n.AudioService.stop()}catch{}},setSpeed(h){this.currentSpeed=Math.max(.5,Math.min(2,parseFloat(h)||1)),n.AudioService&&typeof n.AudioService.setSpeed=="function"&&n.AudioService.setSpeed(this.currentSpeed)},speak(h,o={}){if(!h)return Promise.resolve(!1);if(n.AudioService&&typeof n.AudioService.playWord=="function"){const s=o.accent||(o.lang==="en-GB"?"UK":"US");return n.AudioService.playWord(h,s,{...o,rate:o.rate||this.currentSpeed||1,lang:o.lang||(s==="UK"?"en-GB":"en-US"),explicitAudioUrl:o.explicitAudioUrl||o.audioUrl})}return Promise.resolve(!1)}},typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>n.UniversalAudioEngine.init()):n.UniversalAudioEngine.init())})(window),(function(){"use strict";const n="cung_dang_ftn_geometry_v2",h={isOpen:!1,isMinimized:!1,activeTab:"editor",saveTimer:null,drillTarget:"abide by = comply with = conform to = adhere to",drillCount:0,drillGoal:10,geometry:{width:580,height:520,left:null,top:null},init(){this.loadSavedGeometry(),this.injectModalMarkup(),this.bindResizeAndDragEvents(),this.bindFabDragEvents(),this.syncWithGlobalNotes(),window.addEventListener("keydown",o=>{o.altKey&&(o.key==="n"||o.key==="N")&&(o.preventDefault(),this.toggle())}),console.log("📒 FloatingTakeNote initialized successfully")},loadSavedGeometry(){try{const o=localStorage.getItem(n);if(o){const s=JSON.parse(o);s.width&&s.height&&(this.geometry=Object.assign(this.geometry,s))}}catch{}},saveGeometry(){try{localStorage.setItem(n,JSON.stringify(this.geometry))}catch{}},injectModalMarkup(){const o=document.getElementById("floatingTakeNoteModal");if(o){if(o.querySelector(".ftn-ring-handle"))return;o.remove()}document.body.insertAdjacentHTML("beforeend",`
            <div id="floatingTakeNoteModal" class="ftn-window fixed z-[9995] hidden flex-col select-none transition-[opacity,transform] duration-150"
                style="width: 580px; height: 520px; right: 24px; bottom: 84px; overflow: visible !important; z-index: 9995 !important;">
                
                <!-- 4 CORNER RESIZERS (GÓC THU TO THU NHỎ - BÌNH THƯỜNG ẨN, RÊ CHUỘT VÀO MỚI HIỆN) -->
                <div class="ftn-handle ftn-handle-nw" data-handle="nw" title="Kéo góc trên-trái để thu to / thu nhỏ khung"
                    style="position: absolute; top: -10px; left: -10px; width: 36px; height: 36px; z-index: 1001; cursor: nwse-resize; display: flex; align-items: flex-start; justify-content: flex-start;">
                    <div class="ftn-ring-handle" style="width: 16px; height: 16px; border-radius: 50%; background: #ffffff; border: 2.5px solid #0284c7; box-shadow: 0 2px 6px rgba(0,0,0,0.25); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>
                <div class="ftn-handle ftn-handle-ne" data-handle="ne" title="Kéo góc trên-phải để thu to / thu nhỏ khung"
                    style="position: absolute; top: -10px; right: -10px; width: 36px; height: 36px; z-index: 1001; cursor: nesw-resize; display: flex; align-items: flex-start; justify-content: flex-end;">
                    <div class="ftn-ring-handle" style="width: 16px; height: 16px; border-radius: 50%; background: #ffffff; border: 2.5px solid #0284c7; box-shadow: 0 2px 6px rgba(0,0,0,0.25); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>
                <div class="ftn-handle ftn-handle-sw" data-handle="sw" title="Kéo góc dưới-trái để thu to / thu nhỏ khung"
                    style="position: absolute; bottom: -10px; left: -10px; width: 36px; height: 36px; z-index: 1001; cursor: nesw-resize; display: flex; align-items: flex-end; justify-content: flex-start;">
                    <div class="ftn-ring-handle" style="width: 16px; height: 16px; border-radius: 50%; background: #ffffff; border: 2.5px solid #0284c7; box-shadow: 0 2px 6px rgba(0,0,0,0.25); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>
                <div class="ftn-handle ftn-handle-se" data-handle="se" title="Kéo góc dưới-phải để thu to / thu nhỏ khung"
                    style="position: absolute; bottom: -10px; right: -10px; width: 36px; height: 36px; z-index: 1001; cursor: nwse-resize; display: flex; align-items: flex-end; justify-content: flex-end;">
                    <div class="ftn-ring-handle" style="width: 16px; height: 16px; border-radius: 50%; background: #ffffff; border: 2.5px solid #0284c7; box-shadow: 0 2px 6px rgba(0,0,0,0.25); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>
                
                <!-- 4 EDGE RESIZERS (VIÊN THUỐC ⬭ Ở 4 CẠNH GIỮA - BÌNH THƯỜNG ẨN, RÊ CHUỘT VÀO MỚI HIỆN) -->
                <div class="ftn-handle ftn-handle-n" data-handle="n" title="Kéo viền trên để chỉnh chiều cao"
                    style="position: absolute; top: -8px; left: 50%; transform: translateX(-50%); width: 56px; height: 24px; z-index: 1001; cursor: ns-resize; display: flex; align-items: center; justify-content: center;">
                    <div class="ftn-pill-handle-h" style="width: 32px; height: 10px; border-radius: 9999px; background: #ffffff; border: 2px solid #0284c7; box-shadow: 0 1px 4px rgba(0,0,0,0.2); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>
                <div class="ftn-handle ftn-handle-s" data-handle="s" title="Kéo viền dưới để chỉnh chiều cao"
                    style="position: absolute; bottom: -8px; left: 50%; transform: translateX(-50%); width: 56px; height: 24px; z-index: 1001; cursor: ns-resize; display: flex; align-items: center; justify-content: center;">
                    <div class="ftn-pill-handle-h" style="width: 32px; height: 10px; border-radius: 9999px; background: #ffffff; border: 2px solid #0284c7; box-shadow: 0 1px 4px rgba(0,0,0,0.2); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>
                <div class="ftn-handle ftn-handle-w" data-handle="w" title="Kéo viền trái để chỉnh chiều rộng"
                    style="position: absolute; left: -8px; top: 50%; transform: translateY(-50%); width: 24px; height: 56px; z-index: 1001; cursor: ew-resize; display: flex; align-items: center; justify-content: center;">
                    <div class="ftn-pill-handle-v" style="width: 10px; height: 32px; border-radius: 9999px; background: #ffffff; border: 2px solid #0284c7; box-shadow: 0 1px 4px rgba(0,0,0,0.2); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>
                <div class="ftn-handle ftn-handle-e" data-handle="e" title="Kéo viền phải để chỉnh chiều rộng"
                    style="position: absolute; right: -8px; top: 50%; transform: translateY(-50%); width: 24px; height: 56px; z-index: 1001; cursor: ew-resize; display: flex; align-items: center; justify-content: center;">
                    <div class="ftn-pill-handle-v" style="width: 10px; height: 32px; border-radius: 9999px; background: #ffffff; border: 2px solid #0284c7; box-shadow: 0 1px 4px rgba(0,0,0,0.2); pointer-events: none; opacity: 0; transform: scale(0.85); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s ease;"></div>
                </div>

                <!-- CARD CHÍNH BO GÓC TRÒN VÀ VIỀN XANH NHƯ ẢNH 1 -->
                <div class="ftn-inner-card flex-1 flex flex-col min-h-0 bg-white dark:bg-slate-900 overflow-hidden backdrop-blur-md"
                    style="border: 2.5px solid #0284c7; border-radius: 24px; box-shadow: 0 20px 50px -10px rgba(0,0,0,0.3), 0 0 0 1px rgba(2,132,199,0.2);">
                    <!-- 1. TOP DRAG BAR (THANH DI CHUYỂN KHUNG - ẢNH 2) -->
                    <div id="ftnDragBar" class="ftn-drag-bar px-3.5 py-2 bg-gradient-to-r from-amber-100 via-orange-100/80 to-amber-200/90 dark:from-slate-800 dark:via-slate-850 dark:to-slate-800 border-b border-amber-300/70 dark:border-slate-700 flex items-center justify-between gap-3 shrink-0 select-none"
                        title="Nhấp giữ và kéo để di chuyển khung khắp màn hình">
                    
                    <!-- Left: Title & Move Badge -->
                    <div class="flex items-center gap-2 min-w-0 pointer-events-none">
                        <div class="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center text-xs shadow-xs shrink-0">
                            📓
                        </div>
                        <div class="flex items-center gap-1.5 min-w-0">
                            <h3 class="font-black text-xs sm:text-sm text-slate-900 dark:text-white truncate">Sổ Take Note Nhanh</h3>
                            <span class="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-amber-200/80 dark:bg-amber-950 text-amber-900 dark:text-amber-300 shrink-0">Part 5 & TOEIC</span>
                        </div>
                    </div>

                    <!-- Center: Tactile Drag Pill Handle -->
                    <div class="flex-1 flex items-center justify-center pointer-events-none px-2">
                        <div class="flex items-center gap-1 bg-amber-200/70 dark:bg-slate-700 px-3 py-1 rounded-full text-[10px] font-extrabold text-amber-900 dark:text-amber-200">
                            <i class="fa-solid fa-up-down-left-right text-[9px]"></i>
                            <span class="hidden sm:inline">Kéo để di chuyển khung</span>
                        </div>
                    </div>

                    <!-- Right: Window Controls -->
                    <div class="flex items-center gap-1 shrink-0">
                        <!-- Open Full Tab Button -->
                        <button type="button" onclick="FloatingTakeNote.openFullTakeNoteTab()" title="Mở Sổ Note toàn màn hình"
                            class="w-6 h-6 rounded-lg bg-white/90 dark:bg-slate-700 hover:bg-amber-200 text-slate-600 dark:text-slate-200 flex items-center justify-center text-[11px] transition shadow-2xs cursor-pointer">
                            <i class="fa-solid fa-up-right-from-square"></i>
                        </button>
                        <!-- Minimize Button -->
                        <button type="button" onclick="FloatingTakeNote.toggleMinimize()" title="Thu nhỏ / Phục hồi"
                            class="w-6 h-6 rounded-lg bg-white/90 dark:bg-slate-700 hover:bg-amber-200 text-slate-600 dark:text-slate-200 flex items-center justify-center text-[11px] transition shadow-2xs cursor-pointer">
                            <i id="ftnMinIcon" class="fa-solid fa-minus"></i>
                        </button>
                        <!-- Close Button -->
                        <button type="button" onclick="FloatingTakeNote.close()" title="Đóng cửa sổ"
                            class="w-6 h-6 rounded-lg bg-white/90 dark:bg-slate-700 hover:bg-rose-100 text-slate-500 hover:text-rose-600 flex items-center justify-center text-[11px] transition shadow-2xs cursor-pointer">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>

                <!-- 2. SUB-HEADER: TABS SWITCHER & SAVE STATUS -->
                <div class="px-3.5 py-1.5 bg-amber-50/70 dark:bg-slate-900 border-b border-amber-200/60 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
                    <div class="flex items-center gap-1 bg-white/90 dark:bg-slate-800 p-0.5 rounded-xl border border-amber-200/70 dark:border-slate-700">
                        <button type="button" onclick="FloatingTakeNote.switchTab('editor')" id="ftnTabBtn-editor"
                            class="px-3 py-1 rounded-lg text-xs font-black transition bg-amber-500 text-slate-950 shadow-xs cursor-pointer">
                            📝 Soạn thảo
                        </button>
                        <button type="button" onclick="FloatingTakeNote.switchTab('list')" id="ftnTabBtn-list"
                            class="px-3 py-1 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition cursor-pointer">
                            📚 Danh sách
                        </button>
                        <button type="button" onclick="FloatingTakeNote.switchTab('drill')" id="ftnTabBtn-drill"
                            class="px-3 py-1 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition cursor-pointer">
                            🎯 Chép phạt
                        </button>
                    </div>

                    <div id="ftnSaveStatus" class="text-[11px] text-slate-500 dark:text-slate-400 font-bold truncate">
                        ✓ Sẵn sàng ghi chú
                    </div>
                </div>

                <!-- 3. WINDOW BODY (Nội dung sổ Take Note) -->
                <div id="ftnBody" class="flex-1 flex flex-col min-h-0 bg-white dark:bg-slate-900 select-text overflow-hidden">
                    
                    <!-- ========================================== -->
                    <!-- TAB 1: SOẠN THẢO TRANG HIỆN TẠI (EDITOR)   -->
                    <!-- ========================================== -->
                    <div id="ftnPane-editor" class="flex-1 flex flex-col min-h-0">
                        
                        <!-- Top Metadata Bar: Note Selector, Title, Category, Paper Style -->
                        <div class="px-3.5 py-2 bg-slate-50/90 dark:bg-slate-800/50 border-b border-slate-200/80 dark:border-slate-800 flex items-center gap-2 flex-wrap shrink-0">
                            <!-- Note Selector Dropdown -->
                            <div class="flex items-center gap-1.5 flex-1 min-w-[180px]">
                                <select id="ftnNoteSelector" onchange="FloatingTakeNote.handleSelectNote(this.value)"
                                    class="w-full text-xs font-bold py-1.5 px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                                </select>
                            </div>

                            <!-- New Note Button -->
                            <button type="button" onclick="FloatingTakeNote.createNewNote()" title="Tạo trang ghi chú mới"
                                class="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition flex items-center gap-1 shrink-0 cursor-pointer shadow-xs active:scale-95">
                                <i class="fa-solid fa-plus"></i>
                                <span>Trang mới</span>
                            </button>

                            <!-- Category Selector -->
                            <select id="ftnCategorySelect" onchange="FloatingTakeNote.handleCategoryChange(this.value)"
                                class="text-[11px] font-bold py-1.5 px-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:outline-none shrink-0">
                                <option value="Part 5 Bẫy">⚡ Part 5 Bẫy</option>
                                <option value="Ngữ pháp">📘 Ngữ pháp</option>
                                <option value="Từ vựng">📖 Từ vựng</option>
                                <option value="Listening">🎧 Listening</option>
                                <option value="Lỗi sai">❌ Lỗi sai</option>
                                <option value="Bí kíp">⭐ Bí kíp</option>
                            </select>

                            <!-- Paper Style Selector -->
                            <select id="ftnPaperSelect" onchange="FloatingTakeNote.handlePaperChange(this.value)"
                                class="text-[11px] font-bold py-1.5 px-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:outline-none shrink-0">
                                <option value="paper-lined">📝 Giấy kẻ ngang</option>
                                <option value="paper-grid">🔲 Giấy kẻ ô</option>
                                <option value="paper-blank">📄 Giấy trơn</option>
                                <option value="paper-vintage">📜 Cổ điển</option>
                            </select>
                        </div>

                        <!-- Title Input Bar -->
                        <div class="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 shrink-0 bg-white dark:bg-slate-900">
                            <span class="text-xs font-bold text-slate-400">Tiêu đề:</span>
                            <input id="ftnNoteTitle" type="text" placeholder="Nhập tiêu đề ghi chú (Ví dụ: Bẫy liên từ vs giới từ Part 5)..."
                                oninput="FloatingTakeNote.handleTitleChange(this.value)"
                                class="flex-1 text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white bg-transparent outline-none focus:text-amber-600 transition">
                            <span id="ftnWordCount" class="text-[10px] font-bold text-slate-400 shrink-0">0 từ</span>
                        </div>

                        <!-- Sticky Ribbon Formatting Toolbar -->
                        <div class="px-3 py-1.5 bg-slate-50/80 dark:bg-slate-800/40 border-b border-slate-200/70 dark:border-slate-800 flex items-center gap-1.5 flex-wrap shrink-0">
                            <!-- Basic Formatting -->
                            <div class="flex items-center gap-0.5 bg-white dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                                <button type="button" onclick="FloatingTakeNote.format('bold')" title="In đậm (Ctrl+B)"
                                    class="w-6 h-6 rounded flex items-center justify-center font-black text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">B</button>
                                <button type="button" onclick="FloatingTakeNote.format('italic')" title="In nghiêng (Ctrl+I)"
                                    class="w-6 h-6 rounded flex items-center justify-center italic font-serif text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">I</button>
                                <button type="button" onclick="FloatingTakeNote.format('underline')" title="Gạch chân (Ctrl+U)"
                                    class="w-6 h-6 rounded flex items-center justify-center underline text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">U</button>
                                <button type="button" onclick="FloatingTakeNote.format('strikeThrough')" title="Gạch ngang"
                                    class="w-6 h-6 rounded flex items-center justify-center line-through text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">S</button>
                            </div>

                            <!-- Pastel Highlighters -->
                            <div class="flex items-center gap-1 bg-white dark:bg-slate-900 px-1.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700" title="Bút dạ quang Pastel">
                                <span class="text-[10px] font-bold text-slate-400">🖍️</span>
                                <button type="button" onclick="FloatingTakeNote.highlight('#fef08a')" class="w-4 h-4 rounded-full bg-yellow-200 hover:scale-125 transition border border-yellow-300" title="Vàng chanh pastel"></button>
                                <button type="button" onclick="FloatingTakeNote.highlight('#bbf7d0')" class="w-4 h-4 rounded-full bg-emerald-200 hover:scale-125 transition border border-emerald-300" title="Xanh bạc hà"></button>
                                <button type="button" onclick="FloatingTakeNote.highlight('#fbcfe8')" class="w-4 h-4 rounded-full bg-pink-200 hover:scale-125 transition border border-pink-300" title="Hồng phấn"></button>
                                <button type="button" onclick="FloatingTakeNote.highlight('#fed7aa')" class="w-4 h-4 rounded-full bg-orange-200 hover:scale-125 transition border border-orange-300" title="Cam đào"></button>
                            </div>

                            <!-- Lists -->
                            <div class="flex items-center gap-0.5 bg-white dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                                <button type="button" onclick="FloatingTakeNote.format('insertUnorderedList')" title="Danh sách chấm tròn"
                                    class="w-6 h-6 rounded flex items-center justify-center text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">
                                    <i class="fa-solid fa-list-ul"></i>
                                </button>
                                <button type="button" onclick="FloatingTakeNote.format('insertOrderedList')" title="Danh sách số"
                                    class="w-6 h-6 rounded flex items-center justify-center text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">
                                    <i class="fa-solid fa-list-ol"></i>
                                </button>
                                <button type="button" onclick="FloatingTakeNote.insertTemplate('checklist')" title="Mục kiểm checklist"
                                    class="w-6 h-6 rounded flex items-center justify-center text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">
                                    <i class="fa-regular fa-square-check"></i>
                                </button>
                            </div>

                            <!-- Quick Part 5 Templates -->
                            <div class="flex items-center gap-1">
                                <button type="button" onclick="FloatingTakeNote.insertTemplate('part5_trap')" title="Chèn mẫu phân tích bẫy Part 5"
                                    class="px-2 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 dark:bg-amber-950 dark:hover:bg-amber-900 text-amber-900 dark:text-amber-200 text-[10px] font-black transition flex items-center gap-1 cursor-pointer">
                                    <span>⚠️ Bẫy Part 5</span>
                                </button>
                                <button type="button" onclick="FloatingTakeNote.insertTemplate('collocation')" title="Chèn mẫu cụm từ Collocation"
                                    class="px-2 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 dark:bg-sky-950 dark:hover:bg-sky-900 text-sky-900 dark:text-sky-200 text-[10px] font-black transition flex items-center gap-1 cursor-pointer">
                                    <span>📌 Collocation</span>
                                </button>
                                <button type="button" onclick="FloatingTakeNote.insertTemplate('vocab_card')" title="Chèn thẻ từ vựng mới"
                                    class="px-2 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-200 text-[10px] font-black transition flex items-center gap-1 cursor-pointer">
                                    <span>📖 Từ mới</span>
                                </button>
                                <button type="button" onclick="FloatingTakeNote.insertTemplate('formula')" title="Chèn công thức ngữ pháp"
                                    class="px-2 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 dark:bg-purple-950 dark:hover:bg-purple-900 text-purple-900 dark:text-purple-200 text-[10px] font-black transition flex items-center gap-1 cursor-pointer">
                                    <span>📐 Công thức</span>
                                </button>
                            </div>
                        </div>

                        <!-- Real Paper Editor Canvas (Kẻ ngang paper-lined mặc định) -->
                        <div class="flex-1 overflow-y-auto p-4 sm:p-5 relative focus:outline-none">
                            <div id="ftnEditorPaper" contenteditable="true" spellcheck="false"
                                oninput="FloatingTakeNote.handleEditorInput()"
                                class="paper-lined min-h-full p-4 rounded-2xl outline-none text-slate-900 dark:text-slate-100 text-sm leading-relaxed transition-all shadow-inner border border-amber-200/50 dark:border-slate-800">
                                <p>Bắt đầu viết ghi chú của bạn tại đây...</p>
                            </div>
                        </div>
                    </div>

                    <!-- ========================================== -->
                    <!-- TAB 2: DANH SÁCH SỔ TẤT CẢ CÁC TRANG       -->
                    <!-- ========================================== -->
                    <div id="ftnPane-list" class="flex-1 flex flex-col min-h-0 hidden p-3.5 space-y-3">
                        <div class="flex items-center gap-2">
                            <div class="relative flex-1">
                                <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                                <input type="text" id="ftnSearchListInput" oninput="FloatingTakeNote.renderNotesList()"
                                    placeholder="Tìm nhanh trang ghi chú hoặc từ khóa..."
                                    class="w-full pl-8 pr-3 py-1.5 text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none">
                            </div>
                            <button type="button" onclick="FloatingTakeNote.createNewNote()"
                                class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition shrink-0 cursor-pointer">
                                + Tạo trang mới
                            </button>
                        </div>

                        <div id="ftnNotesListContainer" class="flex-1 overflow-y-auto space-y-2 pr-1">
                            <!-- Rendered dynamically -->
                        </div>
                    </div>

                    <!-- ========================================== -->
                    <!-- TAB 3: CHÉP PHẠT TỪ VỰNG & BẪY PART 5      -->
                    <!-- ========================================== -->
                    <div id="ftnPane-drill" class="flex-1 flex flex-col min-h-0 hidden p-4 space-y-3.5 overflow-y-auto">
                        <div class="bg-amber-50 dark:bg-amber-950/40 p-3.5 rounded-2xl border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200">
                            <strong>🎯 Công cụ chép phạt ghi nhớ siêu tốc:</strong> Gõ lặp lại câu bẫy hoặc từ vựng 10-30 lần để tạo phản xạ 3 giây trong phòng thi TOEIC!
                        </div>

                        <div class="space-y-1.5">
                            <label class="text-xs font-bold text-slate-700 dark:text-slate-300">Từ vựng hoặc bẫy cần gõ lặp lại:</label>
                            <input type="text" id="ftnDrillTargetInput" value="abide by = comply with = conform to = adhere to"
                                onchange="FloatingTakeNote.setDrillTarget(this.value)"
                                class="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none">
                        </div>

                        <div class="flex items-center justify-between text-xs font-bold text-slate-500">
                            <span>Mục tiêu số lần gõ:</span>
                            <div class="flex items-center gap-1.5">
                                <button type="button" onclick="FloatingTakeNote.setDrillGoal(10)" class="px-2.5 py-1 rounded-lg border text-xs font-bold bg-amber-500 text-slate-950">10 lần</button>
                                <button type="button" onclick="FloatingTakeNote.setDrillGoal(20)" class="px-2.5 py-1 rounded-lg border text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">20 lần</button>
                                <button type="button" onclick="FloatingTakeNote.setDrillGoal(30)" class="px-2.5 py-1 rounded-lg border text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">30 lần</button>
                            </div>
                        </div>

                        <!-- Typing input for drill -->
                        <div class="space-y-2">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-extrabold text-slate-700 dark:text-slate-300">Nhập vào đây (Bấm Enter sau mỗi lần):</span>
                                <span id="ftnDrillProgressBadge" class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-cyan-300">
                                    0 / 10 lần
                                </span>
                            </div>
                            <input type="text" id="ftnDrillInput" placeholder="Gõ chính xác cụm từ trên rồi bấm Enter..."
                                onkeydown="FloatingTakeNote.handleDrillKeydown(event)"
                                class="w-full px-3.5 py-2.5 text-xs font-bold rounded-xl border-2 border-blue-400 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500">
                        </div>

                        <!-- History logs -->
                        <div class="space-y-1">
                            <div class="text-[11px] font-bold text-slate-400">Lịch sử các lần gõ đúng:</div>
                            <div id="ftnDrillHistory" class="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 max-h-36 overflow-y-auto space-y-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                                <div class="text-slate-400 italic">Chưa có lượt gõ nào. Hãy bắt đầu!</div>
                            </div>
                        </div>

                        <button type="button" onclick="FloatingTakeNote.insertDrillToNote()"
                            class="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs transition shadow-md active:scale-95 cursor-pointer">
                            📥 Chèn kết quả luyện tập vào trang ghi chú hiện tại
                        </button>
                    </div>

                </div> <!-- END ftnBody -->

                </div> <!-- END ftn-inner-card -->

            </div> <!-- END floatingTakeNoteModal -->
            `)},bindResizeAndDragEvents(){const o=document.getElementById("floatingTakeNoteModal"),s=document.getElementById("ftnDragBar");if(!o||!s)return;let e=!1,t=!1,a=null,r=0,i=0,l=0,c=0,d=0,u=0;const p=340,f=280;s.addEventListener("pointerdown",g=>{if(g.target.closest("button")||g.target.closest("input")||g.target.closest("select"))return;e=!0,o.classList.add("is-dragging"),s.setPointerCapture(g.pointerId);const x=o.getBoundingClientRect();r=g.clientX,i=g.clientY,l=x.left,c=x.top,d=x.width,u=x.height,o.style.left=l+"px",o.style.top=c+"px",o.style.right="auto",o.style.bottom="auto",o.style.width=d+"px",o.style.height=u+"px"});const y=g=>{if(!e)return;const x=g.clientX-r,v=g.clientY-i,k=window.innerWidth-o.offsetWidth-10,S=window.innerHeight-o.offsetHeight-10,T=Math.max(10,Math.min(k,l+x)),C=Math.max(10,Math.min(S,c+v));o.style.left=T+"px",o.style.top=C+"px",this.geometry.left=T,this.geometry.top=C},m=g=>{if(e){e=!1,o.classList.remove("is-dragging");try{s.releasePointerCapture(g.pointerId)}catch{}this.saveGeometry()}};s.addEventListener("pointermove",y),s.addEventListener("pointerup",m),s.addEventListener("pointercancel",m),window.addEventListener("pointermove",g=>{e&&y(g)}),window.addEventListener("pointerup",g=>{e&&m(g)}),o.querySelectorAll(".ftn-handle").forEach(g=>{g.addEventListener("pointerenter",()=>{g.classList.add("hovered");const k=g.querySelector(".ftn-ring-handle, .ftn-pill-handle-h, .ftn-pill-handle-v");k&&(k.style.opacity="1",k.style.transform=k.classList.contains("ftn-ring-handle")?"scale(1.35)":"scale(1.25)")}),g.addEventListener("pointerleave",()=>{if(g.classList.remove("hovered"),!t){const k=g.querySelector(".ftn-ring-handle, .ftn-pill-handle-h, .ftn-pill-handle-v");k&&(k.style.opacity="0",k.style.transform="scale(0.85)")}}),g.addEventListener("pointerdown",k=>{k.preventDefault(),k.stopPropagation(),t=!0,a=g.dataset.handle,o.classList.add("is-resizing"),g.classList.add("active");const S=g.querySelector(".ftn-ring-handle, .ftn-pill-handle-h, .ftn-pill-handle-v");S&&(S.style.opacity="1",S.style.transform=S.classList.contains("ftn-ring-handle")?"scale(1.35)":"scale(1.25)"),g.setPointerCapture(k.pointerId);const T=o.getBoundingClientRect();r=k.clientX,i=k.clientY,l=T.left,c=T.top,d=T.width,u=T.height,o.style.left=l+"px",o.style.top=c+"px",o.style.right="auto",o.style.bottom="auto",o.style.width=d+"px",o.style.height=u+"px"});const x=k=>{if(!t||!a)return;const S=k.clientX-r,T=k.clientY-i,C=window.innerWidth-20,M=window.innerHeight-20;let A=d,w=u,N=l,E=c;if(a.includes("e")&&(A=Math.max(p,Math.min(C,d+S))),a.includes("s")&&(w=Math.max(f,Math.min(M,u+T))),a.includes("w")){const I=d-S;I>=p?(A=Math.min(C,I),N=l+S):(A=p,N=l+(d-p))}if(a.includes("n")){const I=u-T;I>=f?(w=Math.min(M,I),E=c+T):(w=f,E=c+(u-f))}o.style.width=A+"px",o.style.height=w+"px",o.style.left=N+"px",o.style.top=E+"px",this.geometry.width=A,this.geometry.height=w,this.geometry.left=N,this.geometry.top=E},v=k=>{if(t){t=!1,a=null,o.classList.remove("is-resizing"),g.classList.remove("active");try{g.releasePointerCapture(k.pointerId)}catch{}this.saveGeometry();const S=g.querySelector(".ftn-ring-handle, .ftn-pill-handle-h, .ftn-pill-handle-v");S&&!g.matches(":hover")&&(S.style.opacity="0",S.style.transform="scale(0.85)")}};g.addEventListener("pointermove",x),g.addEventListener("pointerup",v),g.addEventListener("pointercancel",v),window.addEventListener("pointermove",k=>{t&&x(k)}),window.addEventListener("pointerup",k=>{t&&v(k)})})},bindFabDragEvents(){const o=()=>{const s=document.getElementById("floatingTakeNoteFab");if(!s||s._hasFabDragBound)return;s._hasFabDragBound=!0;try{const d=localStorage.getItem("cung_dang_ftn_fab_pos_v2");if(d){const u=JSON.parse(d);if(typeof u.left=="number"&&typeof u.top=="number"){const y=Math.max(0,window.innerWidth-48-2),m=Math.max(0,window.innerHeight-48-2),b=Math.min(y,Math.max(2,u.left)),g=Math.min(m,Math.max(2,u.top));s.style.left=`${b}px`,s.style.top=`${g}px`,s.style.right="auto",s.style.bottom="auto"}}}catch{}let e=!1,t=!1,a=0,r=0,i=0,l=0;s.addEventListener("pointerdown",d=>{if(d.button!==0)return;e=!0,t=!1,a=d.clientX,r=d.clientY;const u=s.getBoundingClientRect();i=u.left,l=u.top;try{s.setPointerCapture(d.pointerId)}catch{}s.style.transition="none"}),s.addEventListener("pointermove",d=>{if(!e)return;const u=d.clientX-a,p=d.clientY-r;if(!t&&Math.hypot(u,p)>5&&(t=!0,s.classList.add("is-dragging-fab")),t){const m=Math.max(0,window.innerWidth-48-2),b=Math.max(0,window.innerHeight-48-2),g=Math.min(m,Math.max(2,i+u)),x=Math.min(b,Math.max(2,l+p));s.style.left=`${g}px`,s.style.top=`${x}px`,s.style.right="auto",s.style.bottom="auto"}});const c=d=>{if(e){e=!1,s.style.transition="",s.classList.remove("is-dragging-fab");try{s.releasePointerCapture(d.pointerId)}catch{}if(t){const u=s.getBoundingClientRect();try{localStorage.setItem("cung_dang_ftn_fab_pos_v2",JSON.stringify({left:Math.round(u.left),top:Math.round(u.top)}))}catch{}}}};s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),s.addEventListener("click",d=>{t&&(d.preventDefault(),d.stopImmediatePropagation(),t=!1)},!0),window.addEventListener("resize",()=>{if(s.style.left&&s.style.left!=="auto"){const d=s.getBoundingClientRect(),u=48,p=48,f=Math.max(0,window.innerWidth-u-2),y=Math.max(0,window.innerHeight-p-2),m=Math.min(f,Math.max(2,d.left)),b=Math.min(y,Math.max(2,d.top));s.style.left=`${m}px`,s.style.top=`${b}px`}})};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()},toggle(){this.isOpen?this.close():this.open()},open(o={}){let s=document.getElementById("floatingTakeNoteModal");s&&!s.querySelector(".ftn-ring-handle")&&(s.remove(),s=null),s||(this.injectModalMarkup(),this.bindResizeAndDragEvents());const e=document.getElementById("floatingTakeNoteModal");if(!e)return;this.syncWithGlobalNotes();const t=Math.min(window.innerWidth-30,Math.max(340,this.geometry.width||580)),a=Math.min(window.innerHeight-80,Math.max(280,this.geometry.height||520));if(e.style.width=t+"px",e.style.height=a+"px",this.geometry.left!==null&&this.geometry.top!==null){const r=window.innerWidth-t-10,i=window.innerHeight-a-10;e.style.left=Math.max(10,Math.min(r,this.geometry.left))+"px",e.style.top=Math.max(10,Math.min(i,this.geometry.top))+"px",e.style.right="auto",e.style.bottom="auto"}else e.style.right="24px",e.style.bottom="84px",e.style.left="auto",e.style.top="auto";e.classList.remove("hidden"),e.classList.add("flex"),this.isOpen=!0,this.loadActiveNote(),this.updateSelectorDropdown(),o.snippet&&this.appendSnippetToEditor(o.snippet)},close(){const o=document.getElementById("floatingTakeNoteModal");o&&(o.classList.add("hidden"),o.classList.remove("flex")),this.saveCurrentNoteImmediately(),this.isOpen=!1},toggleMinimize(){const o=document.getElementById("ftnBody"),s=document.getElementById("ftnMinIcon"),e=document.getElementById("floatingTakeNoteModal");!o||!e||(this.isMinimized=!this.isMinimized,this.isMinimized?(o.classList.add("hidden"),e.style.height="auto",s&&(s.className="fa-solid fa-up-right-and-down-left-from-center")):(o.classList.remove("hidden"),e.style.height=(this.geometry.height||520)+"px",s&&(s.className="fa-solid fa-minus")))},openFullTakeNoteTab(){this.saveCurrentNoteImmediately(),typeof switchTab=="function"&&switchTab("take-note"),typeof showToast=="function"&&showToast("📖 Đã chuyển sang Sổ Take Note toàn màn hình!")},getNotesList(){return this.syncWithGlobalNotes(),window.takeNotesList},getActiveNote(){const o=this.getNotesList();return o.find(s=>s.id===window.activeNoteId)||o[0]},syncWithGlobalNotes(){try{const o=localStorage.getItem("cung_dang_take_notes_v1");if(o){const s=JSON.parse(o);Array.isArray(s)&&s.length>0&&(window.takeNotesList=s)}}catch{}(typeof window.takeNotesList>"u"||!Array.isArray(window.takeNotesList)||window.takeNotesList.length===0)&&(typeof window.initTakeNotes=="function"?window.initTakeNotes():typeof initTakeNotes=="function"&&initTakeNotes()),(!Array.isArray(window.takeNotesList)||window.takeNotesList.length===0)&&(window.takeNotesList=[{id:"note-1",title:"📝 Ghi chú Part 5 & Bẫy TOEIC 2026",category:"Part 5 Bẫy",paper:"paper-lined",updatedAt:"Vừa xong",updatedAtMs:Date.now(),content:"<p><strong>[Mẹo Part 5]:</strong> Cẩn thận bẫy từ loại đuôi <em>-ive</em> (initiative, representative) là danh từ!</p>"}],window.activeNoteId="note-1"),!window.activeNoteId&&window.takeNotesList.length>0&&(window.activeNoteId=window.takeNotesList[0].id)},loadActiveNote(){const o=this.getActiveNote();if(!o)return;window.activeNoteId=o.id;const s=document.getElementById("ftnNoteTitle"),e=document.getElementById("ftnCategorySelect"),t=document.getElementById("ftnPaperSelect"),a=document.getElementById("ftnEditorPaper");s&&(s.value=o.title||""),e&&(e.value=o.category||"Part 5 Bẫy"),t&&(t.value=o.paper||"paper-lined"),a&&(a.innerHTML=o.content||"<p>Bắt đầu viết ghi chú của bạn tại đây...</p>",this.applyPaperClassToElement(a,o.paper||"paper-lined")),this.updateWordCount(),this.updateSaveStatus("✓ Đã tải trang ghi chú")},applyPaperClassToElement(o,s){o.classList.remove("paper-lined","paper-grid","paper-blank","paper-vintage"),s==="paper-grid"?o.classList.add("paper-grid"):s==="paper-blank"?o.classList.add("paper-blank"):s==="paper-vintage"?o.classList.add("paper-vintage"):o.classList.add("paper-lined")},updateSelectorDropdown(){const o=document.getElementById("ftnNoteSelector"),s=this.getNotesList();!o||!Array.isArray(s)||(o.innerHTML=s.map(e=>{const t=e.id===window.activeNoteId?"selected":"",a=(e.title||"Trang không tên").slice(0,36);return`<option value="${e.id}" ${t}>📄 [${e.category||"Note"}] ${a}</option>`}).join(""),window.activeNoteId&&(o.value=window.activeNoteId))},handleSelectNote(o){this.saveCurrentNoteImmediately(),window.activeNoteId=o,this.loadActiveNote(),typeof selectTakeNotePage=="function"&&selectTakeNotePage(o)},handleTitleChange(o){const s=this.getActiveNote();if(s){s.title=o.trim()||"Trang ghi chú không tên",this.triggerDebouncedSave(),this.updateSelectorDropdown();const e=document.getElementById("takeNoteTitleInput");e&&(e.value=s.title)}},handleCategoryChange(o){const s=this.getActiveNote();if(s){s.category=o,this.triggerDebouncedSave(),this.updateSelectorDropdown();const e=document.getElementById("takeNoteCategorySelect");e&&(e.value=o)}},handlePaperChange(o){const s=this.getActiveNote();if(s){s.paper=o;const e=document.getElementById("ftnEditorPaper");e&&this.applyPaperClassToElement(e,o),this.triggerDebouncedSave(),typeof changeTakeNotePaperStyle=="function"&&changeTakeNotePaperStyle(o)}},handleEditorInput(){this.updateWordCount(),this.triggerDebouncedSave()},updateWordCount(){const o=document.getElementById("ftnEditorPaper"),s=document.getElementById("ftnWordCount");if(!o||!s)return;const e=(o.innerText||"").trim(),t=e?e.split(/\s+/).filter(Boolean).length:0;s.textContent=`${t} từ`},triggerDebouncedSave(){this.updateSaveStatus("Đang lưu..."),clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.saveCurrentNoteImmediately()},450)},saveCurrentNoteImmediately(){const o=this.getActiveNote(),s=document.getElementById("ftnEditorPaper"),e=document.getElementById("ftnNoteTitle"),t=document.getElementById("ftnCategorySelect");if(!o||!s)return;e&&(o.title=e.value.trim()||"Trang ghi chú"),t&&(o.category=t.value),o.content=s.innerHTML,o.previewText=(s.innerText||"").replace(/\s+/g," ").trim().slice(0,160);const a=new Date;if(o.updatedAt=`${String(a.getHours()).padStart(2,"0")}:${String(a.getMinutes()).padStart(2,"0")}`,o.updatedAtMs=Date.now(),typeof persistTakeNotes=="function")persistTakeNotes();else try{localStorage.setItem("cung_dang_take_notes_v1",JSON.stringify(this.getNotesList()))}catch(i){i&&(i.name==="QuotaExceededError"||i.code===22)&&typeof window.showToast=="function"&&window.showToast("⚠️ Bộ nhớ ghi chú đã đầy! Vui lòng dọn bớt ảnh hoặc xuất PDF.")}const r=document.getElementById("takeNoteEditorPaper");r&&r.innerHTML!==o.content&&(r.innerHTML=o.content),typeof renderTakeNoteSidebarList=="function"&&renderTakeNoteSidebarList(),this.updateSaveStatus(`✓ Đã lưu lúc ${o.updatedAt}`)},updateSaveStatus(o){const s=document.getElementById("ftnSaveStatus");s&&(s.textContent=o)},createNewNote(){this.saveCurrentNoteImmediately();const o=this.getNotesList(),s="note-"+Date.now(),e={id:s,title:"📝 Ghi chú Part 5 mới",category:"Part 5 Bẫy",paper:"paper-lined",updatedAt:"Vừa xong",updatedAtMs:Date.now(),content:"<p>Bắt đầu viết ghi chú bẫy Part 5 hoặc từ vựng mới...</p>"};o.unshift(e),window.activeNoteId=s,typeof persistTakeNotes=="function"&&persistTakeNotes(),typeof renderTakeNoteSidebarList=="function"&&renderTakeNoteSidebarList(),this.switchTab("editor"),this.loadActiveNote(),this.updateSelectorDropdown();const t=document.getElementById("ftnNoteTitle");t&&(t.focus(),t.select()),typeof showToast=="function"&&showToast("📒 Đã tạo trang mới trong Sổ Take Note!")},format(o,s=null){document.execCommand(o,!1,s);const e=document.getElementById("ftnEditorPaper");e&&e.focus(),this.handleEditorInput()},highlight(o){const s=window.getSelection();if(!s.rangeCount)return;const e=s.getRangeAt(0);if(e.collapsed)document.execCommand("hiliteColor",!1,o);else{const t=document.createElement("mark");t.style.backgroundColor=o,t.style.borderRadius="4px",t.style.padding="0 3px",t.appendChild(e.extractContents()),e.insertNode(t)}this.handleEditorInput()},insertTemplate(o){const s=document.getElementById("ftnEditorPaper");if(!s)return;s.focus();let e="";o==="part5_trap"?e=`
                    <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 10px 14px; margin: 10px 0; border-radius: 10px; font-size: 13px; color: #78350f;">
                        <strong>⚠️ [BẪY ETS PART 5]:</strong> Cẩn thận bẫy từ loại đuôi -ive / -al...<br>
                        <strong>🎯 Mẹo 3 giây:</strong> Nhìn trước chỗ trống là mạo từ "the" + tính từ...<br>
                        <strong>💡 Ví dụ:</strong> The company's new <u>initiative</u> has been successful.
                    </div><p><br></p>
                `:o==="collocation"?e=`
                    <div style="background: #e0f2fe; border-left: 4px solid #0284c7; padding: 10px 14px; margin: 10px 0; border-radius: 10px; font-size: 13px; color: #0c4a6e;">
                        <strong>📌 [COLLOCATION ĂN ĐIỂM]:</strong><br>
                        • <strong>abide by</strong> = <strong>comply with</strong> = <strong>adhere to</strong>: tuân thủ<br>
                        • <strong>behind schedule</strong> (trễ) ≠ <strong>ahead of schedule</strong> (sớm tiến độ)
                    </div><p><br></p>
                `:o==="vocab_card"?e=`
                    <div style="background: #ecfdf5; border-left: 4px solid #10b981; padding: 10px 14px; margin: 10px 0; border-radius: 10px; font-size: 13px; color: #064e3b;">
                        <strong>📖 [TỪ VỰNG]:</strong> <em>reimburse</em> /ˌriː.ɪmˈbɜːs/ (v)<br>
                        <strong>🇻🇳 Nghĩa:</strong> Hoàn trả chi phí, bồi hoàn<br>
                        <strong>💬 Ví dụ:</strong> Travel expenses will be reimbursed promptly.
                    </div><p><br></p>
                `:o==="formula"?e=`
                    <div style="background: #f3e8ff; border-left: 4px solid #a855f7; padding: 10px 14px; margin: 10px 0; border-radius: 10px; font-size: 13px; color: #581c87;">
                        <strong>📐 [CÔNG THỨC VÀNG]:</strong> S + V (ngoại động từ) + O + <u>Trạng từ (Adv)</u><br>
                        <strong>🔑 Dấu hiệu:</strong> Câu đã đủ Chủ ngữ và Tân ngữ hoàn chỉnh, chỗ trống cuối câu thường điền Trạng từ (-ly)!
                    </div><p><br></p>
                `:o==="checklist"&&(e=`
                    <div style="display: flex; items-center; gap: 8px; margin: 6px 0;">
                        <input type="checkbox" style="cursor: pointer; width: 16px; height: 16px;">
                        <span>Ôn lại 20 câu Part 5 đề ETS 2026 Test 1</span>
                    </div><p><br></p>
                `),document.execCommand("insertHTML",!1,e),this.handleEditorInput()},appendSnippetToEditor(o){const s=document.getElementById("ftnEditorPaper");s&&(s.innerHTML+=o,this.handleEditorInput())},switchTab(o){this.activeTab=o,["editor","list","drill"].forEach(e=>{const t=document.getElementById(`ftnPane-${e}`),a=document.getElementById(`ftnTabBtn-${e}`);t&&(e===o?t.classList.remove("hidden"):t.classList.add("hidden")),a&&(e===o?a.className="px-3 py-1 rounded-lg text-xs font-black transition bg-amber-500 text-slate-950 shadow-xs cursor-pointer":a.className="px-3 py-1 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition cursor-pointer")}),o==="list"&&this.renderNotesList()},renderNotesList(){const o=document.getElementById("ftnNotesListContainer"),s=document.getElementById("ftnSearchListInput"),e=this.getNotesList();if(!o||!Array.isArray(e))return;const t=(s?.value||"").toLowerCase().trim(),a=e.filter(r=>!t||(r.title||"").toLowerCase().includes(t)||(r.previewText||"").toLowerCase().includes(t));if(a.length===0){o.innerHTML='<div class="text-center py-8 text-xs text-slate-400">Không tìm thấy trang ghi chú nào khớp với từ khóa.</div>';return}o.innerHTML=a.map(r=>{const i=r.id===window.activeNoteId,l=(r.previewText||(r.content||"").replace(/<[^>]+>/g," ")).slice(0,75);return`
                    <div onclick="FloatingTakeNote.handleSelectNote('${r.id}'); FloatingTakeNote.switchTab('editor');"
                        class="p-3 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-2 ${i?"bg-amber-50/90 border-amber-400 dark:bg-amber-950/40":"bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-amber-300"}">
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5 mb-1">
                                <span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 text-[10px] font-black">${r.category||"Note"}</span>
                                <span class="text-[10px] text-slate-400">${r.updatedAt||""}</span>
                            </div>
                            <div class="text-xs font-black text-slate-900 dark:text-white truncate">${r.title||"Trang ghi chú"}</div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${l||"Trang giấy trống..."}</div>
                        </div>
                        <button type="button" onclick="event.stopPropagation(); FloatingTakeNote.deleteNote('${r.id}')" title="Xóa trang"
                            class="w-6 h-6 rounded-lg hover:bg-rose-100 text-slate-400 hover:text-rose-600 flex items-center justify-center text-xs transition cursor-pointer">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                    </div>
                `}).join("")},deleteNote(o){const s=this.getNotesList();if(s.length<=1){typeof showToast=="function"&&showToast("Sổ Take Note cần giữ lại ít nhất 1 trang!");return}typeof window.confirm=="function"&&!window.confirm("⚠️ Bạn có chắc chắn muốn xóa trang ghi chú này không? Thao tác này không thể hoàn tác.")||(window.takeNotesList=s.filter(e=>e.id!==o),window.activeNoteId===o&&(window.activeNoteId=window.takeNotesList[0].id),typeof persistTakeNotes=="function"&&persistTakeNotes(),this.renderNotesList(),this.loadActiveNote(),this.updateSelectorDropdown(),typeof showToast=="function"&&showToast("🗑️ Đã xóa trang ghi chú!"))},setDrillTarget(o){this.drillTarget=o.trim(),this.drillCount=0,this.updateDrillUI()},setDrillGoal(o){this.drillGoal=o,this.updateDrillUI()},handleDrillKeydown(o){if(o.key==="Enter"){o.preventDefault();const s=document.getElementById("ftnDrillInput");if(!s)return;const e=s.value.trim(),t=this.drillTarget.trim();if(e.toLowerCase()===t.toLowerCase()){this.drillCount++,s.value="",s.classList.remove("border-rose-500"),s.classList.add("border-emerald-500");const a=document.getElementById("ftnDrillHistory");a&&(this.drillCount===1&&(a.innerHTML=""),a.insertAdjacentHTML("afterbegin",`<div>✓ Lần ${this.drillCount}: ${t}</div>`)),this.drillCount>=this.drillGoal&&typeof showToast=="function"&&showToast(`🎉 Xuất sắc! Bạn đã chép phạt thành công ${this.drillGoal} lần!`)}else s.classList.add("border-rose-500"),typeof showToast=="function"&&showToast("Gõ chưa chính xác! Hãy gõ đúng từng ký tự để rèn trí nhớ.");this.updateDrillUI()}},updateDrillUI(){const o=document.getElementById("ftnDrillProgressBadge");o&&(o.textContent=`${this.drillCount} / ${this.drillGoal} lần`,this.drillCount>=this.drillGoal&&(o.className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"))},insertDrillToNote(){if(this.drillCount===0){typeof showToast=="function"&&showToast("Hãy gõ ít nhất 1 lần trước khi chèn vào ghi chú!");return}const o=`
                <div style="background: #fef3c7; border: 1px dashed #d97706; padding: 10px 14px; margin: 8px 0; border-radius: 12px; font-size: 13px;">
                    <strong>🔥 [ĐÃ LUYỆN CHÉP PHẠT ${this.drillCount}/${this.drillGoal} LẦN]:</strong><br>
                    <span style="font-family: monospace; font-size: 14px; color: #b45309; font-weight: bold;">${this.drillTarget}</span>
                </div><p><br></p>
            `;this.switchTab("editor"),this.appendSnippetToEditor(o),typeof showToast=="function"&&showToast("📥 Đã chèn kết quả chép phạt vào trang ghi chú!")}};window.FloatingTakeNote=h,document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>h.init()):h.init()})(),(function(n){"use strict";const h={debounceTimer:null,activeStudyTimer:null,lastActivityTimestamp:Date.now(),isSyncing:!1,evtSource:null,tabId:(()=>{try{let o=sessionStorage.getItem("asm_tab_id");return o||(o="tab_"+Math.random().toString(36).slice(2,10),sessionStorage.setItem("asm_tab_id",o)),o}catch{return"tab_"+Math.random().toString(36).slice(2,10)}})(),getUid(){const o=n.currentUserAccount;return o&&o.id&&!o.isGuest&&!/^guest-\d+$/i.test(o.id)&&!/^acc-guest-\d+$/i.test(o.id)?n.ScopedStorage&&typeof n.ScopedStorage.sanitizeUid=="function"?n.ScopedStorage.sanitizeUid(o.id):String(o.id).replace(/[^a-zA-Z0-9_-]/g,"_"):"guest"},getStorageKey(){return`cungdang_data_${this.getUid()}`},_scopedKey(o){const s=this.getUid();if(n.ScopedStorage&&typeof n.ScopedStorage.getKey=="function")return n.ScopedStorage.getKey(o,s);const e=`${o}_${s}`;try{if(localStorage.getItem(e)===null){const t=localStorage.getItem(o);t!==null&&(localStorage.setItem(e,t),localStorage.removeItem(o))}}catch{}return e},getTodayDateStr(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh"}).format(new Date)},getDefaultDataSchema(o=null){const s=this.getTodayDateStr(),e=o||n.currentUserAccount||{};return{uid:e.id||"guest",profile:{id:e.id||"guest",name:e.name||"Học viên",email:e.email||"",avatar:e.avatar||"",joinedDate:e.createdAt||new Date().toISOString()},goals:{targetScore:e.targetScore||"600",examDate:e.examDate||"",thptTargetScore:e.thptTargetScore||"8.5",thptExamDate:e.thptExamDate||""},stats:{xp:e.xp||0,streak:e.streak||0,vocabLearned:e.vocabLearned||0,grammarDone:e.grammarDone||0,grammarTotalAnswers:e.grammarTotalAnswers||0,grammarCorrectAnswers:e.grammarCorrectAnswers||0,listenDone:e.listenDone||0,readDone:e.readDone||0,readTotalAnswers:e.readTotalAnswers||0,readCorrectAnswers:e.readCorrectAnswers||0,dictationDone:e.dictationDone||0,studyMinutes:e.studyMinutes||0,correctAnswers:e.correctAnswers||0,totalAnswers:e.totalAnswers||0,listenTotalAnswers:e.listenTotalAnswers||0,listenCorrectAnswers:e.listenCorrectAnswers||0,activityDates:[]},dailyMissions:{date:s,tasks:{grammar:{current:0,target:20,xp:10},vocabReview:{current:0,target:10,xp:10},vocabNew:{current:0,target:10,xp:10},listening:{current:0,target:10,xp:10},reading:{current:0,target:10,xp:10}}},skillAccuracy:{grammar:{correct:e.grammarDone||0,total:e.grammarDone||0,maxTarget:1500},vocab:{correct:0,total:0,maxTarget:4514},listening:{correct:e.listenDone||0,total:e.listenDone||0,maxTarget:2100},reading:{correct:0,total:0,maxTarget:2100}},learningData:{learnedVocabItems:[],savedVocabItems:[],takeNotesList:[],savedGrammarNotes:[],savedWords:[]},lastUpdated:Date.now()}},loadLocalData(){try{const o=this.getStorageKey(),s=localStorage.getItem(o);if(s)return JSON.parse(s)}catch(o){console.warn("[AuthSyncManager] Lỗi đọc local data:",o)}return null},saveLocalData(o){try{const s=this.getStorageKey();localStorage.setItem(s,JSON.stringify(o))}catch(s){console.warn("[AuthSyncManager] Lỗi ghi local data:",s)}},resetMemoryState(){n.state&&(n.state.xp=0,n.state.streak=0,n.state.vocabLearned=0,n.state.grammarDone=0,n.state.grammarTotalAnswers=0,n.state.grammarCorrectAnswers=0,n.state.listenDone=0,n.state.readDone=0,n.state.readTotalAnswers=0,n.state.readCorrectAnswers=0,n.state.dictationDone=0,n.state.studyMinutes=0,n.state.correctAnswers=0,n.state.totalAnswers=0,n.state.listenTotalAnswers=0,n.state.listenCorrectAnswers=0,n.state.vocabTotalAnswers=0,n.state.vocabCorrectAnswers=0),Array.isArray(n.learnedVocabItems)&&(n.learnedVocabItems.length=0),Array.isArray(n.savedVocabItems)&&(n.savedVocabItems.length=0),Array.isArray(n.savedGrammarNotes)&&(n.savedGrammarNotes.length=0),Array.isArray(n.takeNotesList)&&(n.takeNotesList.length=0),n.VocabularyEngine&&typeof n.VocabularyEngine.reloadForActiveUser=="function"&&n.VocabularyEngine.reloadForActiveUser(),n.GrammarEngine&&typeof n.GrammarEngine.reloadForActiveUser=="function"&&n.GrammarEngine.reloadForActiveUser(),n.VietScholarFolio&&typeof n.VietScholarFolio.refresh=="function"&&n.VietScholarFolio.refresh(),n.SpeakingWritingWorkstation&&typeof n.SpeakingWritingWorkstation.reloadForActiveUser=="function"&&n.SpeakingWritingWorkstation.reloadForActiveUser(),n.DailyDictationWorkstation&&typeof n.DailyDictationWorkstation.reloadForActiveUser=="function"&&n.DailyDictationWorkstation.reloadForActiveUser(),typeof n.updateDashboardMetrics=="function"&&n.updateDashboardMetrics(),n.DailyTaskManager&&typeof n.DailyTaskManager.render=="function"&&n.DailyTaskManager.render()},_mergeHskTelemetry(o={},s={}){const e=o&&typeof o=="object"?o:{},t=s&&typeof s=="object"?s:{},a=(p,f)=>Array.from(new Set([...Array.isArray(p)?p:[],...Array.isArray(f)?f:[]])),r=e.masteredStrokes&&typeof e.masteredStrokes=="object"?e.masteredStrokes:{},i=t.masteredStrokes&&typeof t.masteredStrokes=="object"?t.masteredStrokes:{},l={...r};Object.keys(i).forEach(p=>{const f=l[p],y=i[p];l[p]=f?{score:Math.max(Number(f.score||0),Number(y.score||0)),at:Math.max(Number(f.at||0),Number(y.at||0))}:y});const c=e.srsDeck&&typeof e.srsDeck=="object"?e.srsDeck:{},d=t.srsDeck&&typeof t.srsDeck=="object"?t.srsDeck:{},u={...c};return Object.keys(d).forEach(p=>{const f=u[p],y=d[p];if(!f){u[p]=y;return}u[p]=Number(y.lastReview||0)>=Number(f.lastReview||0)?{...f,...y}:{...y,...f}}),{activeLevel:Number(t.activeLevel||e.activeLevel||1),placementLevel:Math.max(Number(e.placementLevel||0),Number(t.placementLevel||0)),learnedWords:a(e.learnedWords,t.learnedWords),completedGrammar:a(e.completedGrammar,t.completedGrammar),masteredStrokes:l,srsDeck:u,skillRadar:t.skillRadar&&typeof t.skillRadar=="object"?t.skillRadar:e.skillRadar||null,mockScores:{...e.mockScores||{},...t.mockScores||{}}}},_mergeThptTelemetry(o={},s={}){const e=o&&typeof o=="object"?o:{},t=s&&typeof s=="object"?s:{},a=(y,m)=>Array.from(new Set([...Array.isArray(y)?y:[],...Array.isArray(m)?m:[]])),r=new Map;(Array.isArray(e.wrongQuestions)?e.wrongQuestions:[]).forEach(y=>{y&&y.qId&&r.set(y.qId,y)});const i=new Set([...Array.isArray(e.clearedWrongIds)?e.clearedWrongIds:[],...Array.isArray(t.clearedWrongIds)?t.clearedWrongIds:[]]);i.forEach(y=>r.delete(y)),(Array.isArray(t.wrongQuestions)?t.wrongQuestions:[]).forEach(y=>{y&&y.qId&&(i.delete(y.qId),r.set(y.qId,y))});const l=e.mockScores&&typeof e.mockScores=="object"?e.mockScores:{},c=t.mockScores&&typeof t.mockScores=="object"?t.mockScores:{},d={};new Set([...Object.keys(l),...Object.keys(c)]).forEach(y=>{const m=l[y]||{},b=c[y]||{},g=Date.parse(m.updatedAt||"")||0,v=(Date.parse(b.updatedAt||"")||0)>=g?b:m;d[y]={...m,...b,score10:Math.max(Number(m.score10||0),Number(b.score10||0)),lastScore10:v.lastScore10??Math.max(Number(m.lastScore10||0),Number(b.lastScore10||0)),attempts:Math.max(Number(m.attempts||0),Number(b.attempts||0)),updatedAt:v.updatedAt||b.updatedAt||m.updatedAt||""}});const u=e.fsrsDeck&&typeof e.fsrsDeck=="object"?e.fsrsDeck:{},p=t.fsrsDeck&&typeof t.fsrsDeck=="object"?t.fsrsDeck:{},f={};return new Set([...Object.keys(u),...Object.keys(p)]).forEach(y=>{const m=u[y],b=p[y];if(!m){f[y]=b;return}if(!b){f[y]=m;return}const g=Number(m.lastReview||m.nextReview||0),x=Number(b.lastReview||b.nextReview||0);f[y]=x>=g?{...m,...b}:{...b,...m}}),{completedSteps:a(e.completedSteps,t.completedSteps),passedChecks:a(e.passedChecks,t.passedChecks).map(Number).filter(y=>y>=1&&y<=10),targetScore:String(t.targetScore||e.targetScore||"8.5"),examDate:String(t.examDate||e.examDate||""),wrongQuestions:Array.from(r.values()).slice(-120),clearedWrongIds:Array.from(i).slice(-200),mockScores:d,fsrsDeck:f}},applyDataToState(o){if(!o)return;const s=o.stats||{};n.state&&(n.state.xp=s.xp||0,n.state.streak=s.streak||0,n.state.vocabLearned=s.vocabLearned||0,n.state.grammarDone=s.grammarDone||0,n.state.grammarTotalAnswers=s.grammarTotalAnswers||0,n.state.grammarCorrectAnswers=s.grammarCorrectAnswers||0,n.state.listenDone=s.listenDone||0,n.state.readDone=s.readDone||0,n.state.readTotalAnswers=s.readTotalAnswers||0,n.state.readCorrectAnswers=s.readCorrectAnswers||0,n.state.dictationDone=s.dictationDone||0,n.state.studyMinutes=s.studyMinutes||0,n.state.correctAnswers=s.correctAnswers||0,n.state.totalAnswers=s.totalAnswers||0,n.state.listenTotalAnswers=s.listenTotalAnswers||0,n.state.listenCorrectAnswers=s.listenCorrectAnswers||0,n.state.vocabTotalAnswers=s.vocabTotalAnswers||0,n.state.vocabCorrectAnswers=s.vocabCorrectAnswers||0),o.goals&&n.currentUserAccount&&(o.goals.targetScore&&(n.currentUserAccount.targetScore=o.goals.targetScore),o.goals.examDate&&(n.currentUserAccount.examDate=o.goals.examDate),o.goals.thptTargetScore&&(n.currentUserAccount.thptTargetScore=o.goals.thptTargetScore),o.goals.thptExamDate&&(n.currentUserAccount.thptExamDate=o.goals.thptExamDate));const e=o.learningData||{};if(n.learnedVocabItems=Array.isArray(e.learnedVocabItems)?[...e.learnedVocabItems]:[],n.savedVocabItems=Array.isArray(e.savedVocabItems)?[...e.savedVocabItems]:[],n.savedGrammarNotes=Array.isArray(e.savedGrammarNotes)?[...e.savedGrammarNotes]:[],e.cefrTelemetry&&typeof e.cefrTelemetry=="object"){const a=(i,l,c=!1)=>{if(!(!Array.isArray(l)||!l.length))try{const d=c?i:this._scopedKey(i),u=JSON.parse(localStorage.getItem(d)||"[]"),p=Array.from(new Set([...Array.isArray(u)?u:[],...l]));localStorage.setItem(d,JSON.stringify(p))}catch{}};a("cefr_completed_steps_v1",e.cefrTelemetry.completedSteps),a(`roadmap_cefr_checks_${this.getUid()}`,e.cefrTelemetry.passedChecks,!0),a("vocab_mastered_words_v1",e.cefrTelemetry.vocabMastered),a("vocab_recall_words_v1",e.cefrTelemetry.vocabRecall);try{const i=e.cefrTelemetry.grammarMastered;if(i&&typeof i=="object"){const l=this._scopedKey("grammar_mastered_topics_v1"),c=JSON.parse(localStorage.getItem(l)||"{}")||{};Object.keys(i).forEach(d=>{const u=Math.max(Number(c[d]?.bestPct||0),Number(i[d]?.bestPct||0));c[d]={...i[d]||{},...c[d]||{},bestPct:u,passed:u>=75}}),localStorage.setItem(l,JSON.stringify(c))}}catch{}try{const i=e.cefrTelemetry.grammarProgress;if(i&&typeof i=="object"){const c=this.getUid();Object.keys(i).forEach(d=>{const u=i[d];if(!d||!u||typeof u!="object")return;const p=`grammar_progress_${c}_${d}`;let f={};try{f=JSON.parse(localStorage.getItem(p)||"{}")||{}}catch{}const y={...u.questionStatusMap||{},...f.questionStatusMap||{}},m=Array.from(new Set([...f.flaggedQuestions||[],...u.flaggedQuestions||[]])),b={...u,...f,questionStatusMap:y,flaggedQuestions:m,currentQuestionIndex:Math.max(Number(f.currentQuestionIndex||0),Number(u.currentQuestionIndex||0))};localStorage.setItem(p,JSON.stringify(b))})}const l=e.cefrTelemetry.grammarBookmarks;if(l&&typeof l=="object"){const c=this._scopedKey("grammar_saved_bookmarks");let d={topics:[],questions:[],formulas:[]};try{d=JSON.parse(localStorage.getItem(c)||"{}")||d}catch{}const u={topics:Array.from(new Set([...d.topics||[],...l.topics||[]])),questions:Array.from(new Set([...d.questions||[],...l.questions||[]])),formulas:Array.from(new Set([...d.formulas||[],...l.formulas||[]]))};localStorage.setItem(c,JSON.stringify(u))}}catch{}const r=(i,l)=>{if(!(!l||typeof l!="object"))try{const c=this._scopedKey(i),d=JSON.parse(localStorage.getItem(c)||"{}")||{};Object.keys(l).forEach(u=>{d[u]=Array.from(new Set([...Array.isArray(d[u])?d[u]:[],...Array.isArray(l[u])?l[u]:[]]))}),localStorage.setItem(c,JSON.stringify(d))}catch{}};if(r("cefr_audio_done_v1",e.cefrTelemetry.audioDone),r("dictation_done_by_level_v1",e.cefrTelemetry.dictationDone),r("cefr_writing_done_v1",e.cefrTelemetry.writingDone),r("cefr_speaking_done_v1",e.cefrTelemetry.speakingDone),e.cefrTelemetry.swwHistory&&typeof e.cefrTelemetry.swwHistory=="object")try{const i=this._scopedKey("cefr_sww_history_v1"),l=JSON.parse(localStorage.getItem(i)||"{}")||{},c=e.cefrTelemetry.swwHistory,d=(f={},y={})=>{const m={...f};return Object.keys(y||{}).forEach(b=>{m[b]=Math.max(Number(m[b]||0),Number(y[b]||0))}),m},u=(f=[],y=[],m,b)=>{const g=new Map;return[...Array.isArray(f)?f:[],...Array.isArray(y)?y:[]].forEach(x=>{x&&x.id&&g.set(m(x),x)}),Array.from(g.values()).sort((x,v)=>Number(v.ts||0)-Number(x.ts||0)).slice(0,b)},p={bestWriting:d(l.bestWriting,c.bestWriting),bestSpeaking:d(l.bestSpeaking,c.bestSpeaking),mistakeCounts:d(l.mistakeCounts,c.mistakeCounts),recent:u(l.recent,c.recent,f=>`${f.ts||0}_${f.id}_${f.kind||"w"}`,30),ieltsAttempts:u(l.ieltsAttempts,c.ieltsAttempts,f=>`${f.ts||0}_${f.id}`,50)};localStorage.setItem(i,JSON.stringify(p))}catch{}}if(e.hskTelemetry&&typeof e.hskTelemetry=="object")try{const a=this._scopedKey("hsk_telemetry_v1"),r=JSON.parse(localStorage.getItem(a)||"{}"),i=JSON.parse(localStorage.getItem("hsk_stroke_mastered_v1")||"{}");r.masteredStrokes={...i,...r.masteredStrokes||{}};const l=this._mergeHskTelemetry(r,e.hskTelemetry);localStorage.setItem(a,JSON.stringify(l)),l.masteredStrokes&&localStorage.setItem("hsk_stroke_mastered_v1",JSON.stringify(l.masteredStrokes))}catch{}if(e.thptTelemetry&&typeof e.thptTelemetry=="object")try{const a=this._scopedKey("thpt_completed_steps_v1"),r=`roadmap_thpt_checks_${this.getUid()}`,i=this._scopedKey("thpt_wrong_questions_v1"),l=this._scopedKey("thpt_cleared_wrong_ids_v1"),c=this._scopedKey("thpt_mock_scores_v1"),d=this._scopedKey("thpt_fsrs_deck"),u={completedSteps:JSON.parse(localStorage.getItem(a)||"[]"),passedChecks:JSON.parse(localStorage.getItem(r)||"[]"),targetScore:n.currentUserAccount?.thptTargetScore||"8.5",examDate:n.currentUserAccount?.thptExamDate||"",wrongQuestions:JSON.parse(localStorage.getItem(i)||"[]"),clearedWrongIds:JSON.parse(localStorage.getItem(l)||"[]"),mockScores:JSON.parse(localStorage.getItem(c)||"{}"),fsrsDeck:JSON.parse(localStorage.getItem(d)||"{}")},p=this._mergeThptTelemetry(u,e.thptTelemetry);localStorage.setItem(a,JSON.stringify(p.completedSteps)),localStorage.setItem(r,JSON.stringify(p.passedChecks)),localStorage.setItem(i,JSON.stringify(p.wrongQuestions)),localStorage.setItem(l,JSON.stringify(p.clearedWrongIds)),localStorage.setItem(c,JSON.stringify(p.mockScores)),localStorage.setItem(d,JSON.stringify(p.fsrsDeck)),n.currentUserAccount&&(p.targetScore&&(n.currentUserAccount.thptTargetScore=p.targetScore),p.examDate&&(n.currentUserAccount.thptExamDate=p.examDate))}catch{}if(Array.isArray(e.takeNotesList)&&e.takeNotesList.length>0)n.takeNotesList=[...e.takeNotesList],n.activeNoteId=e.takeNotesList[0].id;else{const a=n.currentUserAccount?.name||"bạn";n.takeNotesList=[{id:"note-1",title:"📝 Ghi chú Part 5 & Bẫy TOEIC 2026",category:"Part 5 Bẫy",paper:"paper-lined",updatedAt:"Vừa xong",updatedAtMs:Date.now(),content:"<p><strong>[Mẹo Part 5]:</strong> Cẩn thận bẫy từ loại đuôi <em>-ive</em> (initiative, representative) là danh từ!</p>"}],n.activeNoteId="note-1"}if(o.dailyMissions&&n.DailyTaskManager){const a=this.getTodayDateStr();o.dailyMissions.date===a&&n.DailyTaskManager.saveTasks(o.dailyMissions)}n.VocabularyEngine&&typeof n.VocabularyEngine.reloadForActiveUser=="function"&&n.VocabularyEngine.reloadForActiveUser(),n.GrammarEngine&&typeof n.GrammarEngine.reloadForActiveUser=="function"&&n.GrammarEngine.reloadForActiveUser(),n.VietScholarFolio&&typeof n.VietScholarFolio.refresh=="function"&&n.VietScholarFolio.refresh(),n.SpeakingWritingWorkstation&&typeof n.SpeakingWritingWorkstation.reloadForActiveUser=="function"&&n.SpeakingWritingWorkstation.reloadForActiveUser(),n.DailyDictationWorkstation&&typeof n.DailyDictationWorkstation.reloadForActiveUser=="function"&&n.DailyDictationWorkstation.reloadForActiveUser(),typeof n.persistTakeNotes=="function"&&n.persistTakeNotes();const t=a=>{if(typeof document>"u"||typeof document.getElementById!="function")return!0;const r=document.getElementById("view-"+a);return!!(r&&!r.classList.contains("hidden"))};t("take-note")&&(typeof n.renderTakeNoteSidebarList=="function"&&n.renderTakeNoteSidebarList(),typeof n.loadActiveTakeNoteIntoEditor=="function"&&n.loadActiveTakeNoteIntoEditor()),t("tu-vung")&&(typeof n.renderLearnedVocabList=="function"&&n.renderLearnedVocabList(),typeof n.renderSavedVocabList=="function"&&n.renderSavedVocabList(),typeof n.renderAllVocabGroups=="function"&&n.renderAllVocabGroups()),t("ngu-phap")&&typeof n.renderAllGrammarGroups=="function"&&n.renderAllGrammarGroups(),t("lo-trinh")&&n.PersonalizedRoadmapEngine&&n.PersonalizedRoadmapEngine.renderRoadmapView(),typeof n.updateDashboardMetrics=="function"&&n.updateDashboardMetrics(),n.DailyTaskManager&&typeof n.DailyTaskManager.render=="function"&&n.DailyTaskManager.render(),n.FloatingTakeNote&&(n.FloatingTakeNote.syncWithGlobalNotes(),n.FloatingTakeNote.updateSelectorDropdown(),n.FloatingTakeNote.loadActiveNote())},_migrateGuestDataToUid(o){if(!(!o||o==="guest"))try{const s="grammar_progress_guest_",e=[];for(let c=0;c<localStorage.length;c++){const d=localStorage.key(c);d&&d.startsWith(s)&&e.push(d)}e.forEach(c=>{const d=c.slice(s.length),u=`grammar_progress_${o}_${d}`;try{const p=JSON.parse(localStorage.getItem(c)||"{}")||{},f=JSON.parse(localStorage.getItem(u)||"{}")||{},y={...p,...f,questionStatusMap:{...p.questionStatusMap||{},...f.questionStatusMap||{}},flaggedQuestions:Array.from(new Set([...f.flaggedQuestions||[],...p.flaggedQuestions||[]])),currentQuestionIndex:Math.max(Number(f.currentQuestionIndex||0),Number(p.currentQuestionIndex||0))};localStorage.setItem(u,JSON.stringify(y)),localStorage.removeItem(c)}catch{}});const t="grammar_mastered_topics_v1_guest",a=localStorage.getItem(t);if(a){const c=`grammar_mastered_topics_v1_${o}`,d=JSON.parse(a||"{}")||{},u=JSON.parse(localStorage.getItem(c)||"{}")||{};Object.keys(d).forEach(p=>{const f=Math.max(Number(u[p]?.bestPct||0),Number(d[p]?.bestPct||0));u[p]={...d[p]||{},...u[p]||{},bestPct:f,passed:f>=75}}),localStorage.setItem(c,JSON.stringify(u)),localStorage.removeItem(t)}const r="grammar_saved_bookmarks_guest",i=localStorage.getItem(r);if(i){const c=`grammar_saved_bookmarks_${o}`,d=JSON.parse(i||"{}")||{},u=JSON.parse(localStorage.getItem(c)||"{}")||{};localStorage.setItem(c,JSON.stringify({topics:Array.from(new Set([...u.topics||[],...d.topics||[]])),questions:Array.from(new Set([...u.questions||[],...d.questions||[]])),formulas:Array.from(new Set([...u.formulas||[],...d.formulas||[]]))})),localStorage.removeItem(r)}const l=localStorage.getItem("cungdang_data_guest");if(l){const c=JSON.parse(l),d=`cungdang_data_${o}`;let u=null;try{u=JSON.parse(localStorage.getItem(d)||"null")}catch{}u||(u=this.getDefaultDataSchema(n.currentUserAccount));const p=c?.stats||{},f=u.stats||{};Object.keys(p).forEach(g=>{typeof p[g]=="number"&&(f[g]=Math.max(f[g]||0,p[g]))}),u.stats=f;const y=Array.isArray(u.learningData?.savedGrammarNotes)?u.learningData.savedGrammarNotes:[],m=Array.isArray(c.learningData?.savedGrammarNotes)?c.learningData.savedGrammarNotes:[],b=new Set(y.map(g=>g&&g.q));m.forEach(g=>{g&&!b.has(g.q)&&(b.add(g.q),y.push(g))}),u.learningData=u.learningData||{},u.learningData.savedGrammarNotes=y,localStorage.setItem(d,JSON.stringify(u)),localStorage.removeItem("cungdang_data_guest")}}catch(s){console.warn("[AuthSyncManager] Guest migration warning:",s)}},async onAccountChange(o){console.log(`[AuthSyncManager] Chuyển sang tài khoản: ${o?.name} (${o?.id})`);const s=this._lastActiveUid||"guest";this.disconnectStream(),n.currentUserAccount=o;const e=this.getUid();this._lastActiveUid=e;try{o&&o.id&&localStorage.setItem("cung_dang_session_user",JSON.stringify(o))}catch{}s==="guest"&&e!=="guest"&&this._migrateGuestDataToUid(e),this.resetMemoryState();let t=this.loadLocalData();t||(t=this.getDefaultDataSchema(o),this.saveLocalData(t)),this.applyDataToState(t),await this.fetchAndMergeServerData(),this.connectStream()},onLogout(){console.log("[AuthSyncManager] Đăng xuất tài khoản, chuyển về Guest."),this.flushSync(),this.disconnectStream(),n.currentUserAccount=null,this._lastActiveUid="guest";try{localStorage.removeItem("cung_dang_session_user")}catch{}this.resetMemoryState();let o=this.loadLocalData();o||(o=this.getDefaultDataSchema({id:"guest",name:"Khách"}),this.saveLocalData(o)),this.applyDataToState(o)},collectCurrentSnapshot(){const o=this.getTodayDateStr(),s=n.currentUserAccount||{},e=n.state||{},t=n.DailyTaskManager?n.DailyTaskManager.loadTasks():null;return{uid:this.getUid(),profile:{id:s.id||"guest",name:s.name||"Học viên",email:s.email||"",avatar:s.avatar||"",joinedDate:s.createdAt||new Date().toISOString()},goals:{targetScore:s.targetScore||"600",examDate:s.examDate||"",thptTargetScore:s.thptTargetScore||"8.5",thptExamDate:s.thptExamDate||""},stats:{xp:e.xp||0,streak:e.streak||0,vocabLearned:e.vocabLearned||0,grammarDone:e.grammarDone||0,grammarTotalAnswers:e.grammarTotalAnswers||0,grammarCorrectAnswers:e.grammarCorrectAnswers||0,listenDone:e.listenDone||0,readDone:e.readDone||0,readTotalAnswers:e.readTotalAnswers||0,readCorrectAnswers:e.readCorrectAnswers||0,dictationDone:e.dictationDone||0,studyMinutes:e.studyMinutes||0,correctAnswers:e.correctAnswers||0,totalAnswers:e.totalAnswers||0,listenTotalAnswers:e.listenTotalAnswers||0,listenCorrectAnswers:e.listenCorrectAnswers||0,vocabTotalAnswers:e.vocabTotalAnswers||0,vocabCorrectAnswers:e.vocabCorrectAnswers||0},dailyMissions:t||{date:o,tasks:{grammar:{current:e.grammarDone||0,target:20,xp:10},vocabReview:{current:0,target:10,xp:10},vocabNew:{current:e.vocabLearned||0,target:10,xp:10},listening:{current:e.listenDone||0,target:10,xp:10},reading:{current:e.readDone||0,target:10,xp:10}}},skillAccuracy:{grammar:{correct:e.grammarDone||0,total:Math.max(1,e.grammarDone||0),maxTarget:1500},vocab:{correct:e.vocabLearned||0,total:e.vocabLearned||0,maxTarget:4514},listening:{correct:e.listenDone||0,total:Math.max(1,e.listenDone||0),maxTarget:2100},reading:{correct:e.readDone||0,total:Math.max(1,e.readDone||0),maxTarget:2100}},learningData:{learnedVocabItems:Array.isArray(n.learnedVocabItems)?n.learnedVocabItems:[],savedVocabItems:Array.isArray(n.savedVocabItems)?n.savedVocabItems:[],takeNotesList:Array.isArray(n.takeNotesList)?n.takeNotesList:[],savedGrammarNotes:Array.isArray(n.savedGrammarNotes)?n.savedGrammarNotes:[],savedWords:Array.isArray(n.state?.savedWords)?n.state.savedWords:[],cefrTelemetry:{completedSteps:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("cefr_completed_steps_v1"))||"[]")}catch{return[]}})(),passedChecks:(()=>{try{return JSON.parse(localStorage.getItem(`roadmap_cefr_checks_${this.getUid()}`)||"[]")}catch{return[]}})(),vocabMastered:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("vocab_mastered_words_v1"))||"[]")}catch{return[]}})(),vocabRecall:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("vocab_recall_words_v1"))||"[]")}catch{return[]}})(),grammarMastered:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("grammar_mastered_topics_v1"))||"{}")}catch{return{}}})(),grammarProgress:(()=>{const a={};try{const r=`grammar_progress_${this.getUid()}_`;for(let i=0;i<localStorage.length;i++){const l=localStorage.key(i);if(l&&l.startsWith(r)){const c=l.slice(r.length);a[c]=JSON.parse(localStorage.getItem(l)||"{}")}}}catch{}return a})(),grammarBookmarks:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("grammar_saved_bookmarks"))||"{}")}catch{return{}}})(),audioDone:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("cefr_audio_done_v1"))||"{}")}catch{return{}}})(),dictationDone:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("dictation_done_by_level_v1"))||"{}")}catch{return{}}})(),writingDone:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("cefr_writing_done_v1"))||"{}")}catch{return{}}})(),speakingDone:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("cefr_speaking_done_v1"))||"{}")}catch{return{}}})(),swwHistory:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("cefr_sww_history_v1"))||"{}")}catch{return{}}})()},thptTelemetry:{completedSteps:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("thpt_completed_steps_v1"))||"[]")}catch{return[]}})(),passedChecks:(()=>{try{return JSON.parse(localStorage.getItem(`roadmap_thpt_checks_${this.getUid()}`)||"[]")}catch{return[]}})(),targetScore:s.thptTargetScore||"8.5",examDate:s.thptExamDate||"",wrongQuestions:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("thpt_wrong_questions_v1"))||"[]")}catch{return[]}})(),clearedWrongIds:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("thpt_cleared_wrong_ids_v1"))||"[]")}catch{return[]}})(),mockScores:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("thpt_mock_scores_v1"))||"{}")}catch{return{}}})(),fsrsDeck:(()=>{try{return JSON.parse(localStorage.getItem(this._scopedKey("thpt_fsrs_deck"))||"{}")}catch{return{}}})()},hskTelemetry:(()=>{try{const a=JSON.parse(localStorage.getItem(this._scopedKey("hsk_telemetry_v1"))||"{}"),r=JSON.parse(localStorage.getItem("hsk_stroke_mastered_v1")||"{}");return a.masteredStrokes={...r,...a.masteredStrokes||{}},a}catch{return{}}})()},lastUpdated:Date.now()}},saveUserData(o={}){o.goals&&n.currentUserAccount&&(o.goals.targetScore&&(n.currentUserAccount.targetScore=o.goals.targetScore),o.goals.examDate&&(n.currentUserAccount.examDate=o.goals.examDate)),o.stats&&n.state&&Object.assign(n.state,o.stats);const s=this.collectCurrentSnapshot();this.saveLocalData(s),typeof n.updateDashboardMetrics=="function"&&n.updateDashboardMetrics(),this.scheduleSync()},scheduleSync(){clearTimeout(this.debounceTimer),this.debounceTimer=setTimeout(()=>{this.pushSyncToServer()},1500)},flushSync(){clearTimeout(this.debounceTimer),this.pushSyncToServer()},async pushSyncToServer(){if(this.isSyncing)return;const o=this.getUid();if(o!=="guest"){this.isSyncing=!0;try{const s=this.collectCurrentSnapshot(),e={deviceId:this.tabId,userId:o,state:s.stats,learnedVocabItems:s.learningData.learnedVocabItems,savedVocabItems:s.learningData.savedVocabItems,takeNotesList:s.learningData.takeNotesList,savedGrammarNotes:s.learningData.savedGrammarNotes,savedWords:s.learningData.savedWords,cefrTelemetry:s.learningData.cefrTelemetry,thptTelemetry:s.learningData.thptTelemetry,hskTelemetry:s.learningData.hskTelemetry,dailyTasks:s.dailyMissions,goals:s.goals,timestamp:Date.now()},t=await fetch("/api/study-sync",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify(e)});if(t.ok){const a=await t.json();a&&a.data&&a.data.streakInfo&&typeof n.renderStreakWeekDays=="function"&&n.renderStreakWeekDays(a.data.streakInfo)}}catch{console.warn("[AuthSyncManager] Offline mode: Dữ liệu đã lưu an toàn tại máy.")}finally{this.isSyncing=!1}}},async fetchAndMergeServerData(){const o=this.getUid();if(o!=="guest")try{const s=await fetch(`/api/study-sync?userId=${encodeURIComponent(o)}`,{credentials:"include"});if(!s.ok)return;const e=await s.json();if(e&&e.success&&e.data){const t=e.data,a=this.loadLocalData()||this.getDefaultDataSchema(),r={...a.stats,xp:Math.max(a.stats?.xp||0,t.state?.xp||0),streak:Math.max(a.stats?.streak||0,t.state?.streak||0),vocabLearned:Math.max(a.stats?.vocabLearned||0,t.state?.vocabLearned||0),grammarDone:Math.max(a.stats?.grammarDone||0,t.state?.grammarDone||0),grammarTotalAnswers:Math.max(a.stats?.grammarTotalAnswers||0,t.state?.grammarTotalAnswers||0),grammarCorrectAnswers:Math.max(a.stats?.grammarCorrectAnswers||0,t.state?.grammarCorrectAnswers||0),listenDone:Math.max(a.stats?.listenDone||0,t.state?.listenDone||0),readDone:Math.max(a.stats?.readDone||0,t.state?.readDone||0),readTotalAnswers:Math.max(a.stats?.readTotalAnswers||0,t.state?.readTotalAnswers||0),readCorrectAnswers:Math.max(a.stats?.readCorrectAnswers||0,t.state?.readCorrectAnswers||0),dictationDone:Math.max(a.stats?.dictationDone||0,t.state?.dictationDone||0),studyMinutes:Math.max(a.stats?.studyMinutes||0,t.state?.studyMinutes||0),correctAnswers:Math.max(a.stats?.correctAnswers||0,t.state?.correctAnswers||0),totalAnswers:Math.max(a.stats?.totalAnswers||0,t.state?.totalAnswers||0),listenTotalAnswers:Math.max(a.stats?.listenTotalAnswers||0,t.state?.listenTotalAnswers||0),listenCorrectAnswers:Math.max(a.stats?.listenCorrectAnswers||0,t.state?.listenCorrectAnswers||0),vocabTotalAnswers:Math.max(a.stats?.vocabTotalAnswers||0,t.state?.vocabTotalAnswers||0),vocabCorrectAnswers:Math.max(a.stats?.vocabCorrectAnswers||0,t.state?.vocabCorrectAnswers||0)},i=new Map;(t.takeNotesList||[]).forEach(g=>i.set(g.id,g)),(a.learningData?.takeNotesList||[]).forEach(g=>{(!i.has(g.id)||(g.updatedAtMs||0)>=(i.get(g.id).updatedAtMs||0))&&i.set(g.id,g)});const l=new Map;(t.learnedVocabItems||[]).forEach(g=>l.set((g.word||"").toLowerCase(),g)),(a.learningData?.learnedVocabItems||[]).forEach(g=>l.set((g.word||"").toLowerCase(),g));const c=new Map;[...t.savedGrammarNotes||[],...a.learningData?.savedGrammarNotes||[]].forEach(g=>{const x=g&&(g.q||g.id);x&&!g.isDeleted&&c.set(x,g)});const d=new Map;[...t.savedVocabItems||[],...a.learningData?.savedVocabItems||[]].forEach(g=>{const x=g&&(g.word||"").toLowerCase();x&&!g.isDeleted&&d.set(x,g)});const u=a.learningData?.cefrTelemetry?.grammarBookmarks||{},p=t.cefrTelemetry?.grammarBookmarks||{},f=(g,x)=>Array.from(new Set([...Array.isArray(g)?g:[],...Array.isArray(x)?x:[]])),y=this._mergeThptTelemetry(a.learningData?.thptTelemetry||{},t.thptTelemetry||{}),m=this._mergeHskTelemetry(a.learningData?.hskTelemetry||{},t.hskTelemetry||{}),b={...a,goals:{targetScore:t.targetScore||a.goals?.targetScore||"600",examDate:t.examDate||a.goals?.examDate||"",thptTargetScore:y.targetScore||a.goals?.thptTargetScore||"8.5",thptExamDate:y.examDate||a.goals?.thptExamDate||""},stats:r,learningData:{...a.learningData,cefrTelemetry:{...a.learningData?.cefrTelemetry||{},...t.cefrTelemetry||{},grammarMastered:{...a.learningData?.cefrTelemetry?.grammarMastered||{},...t.cefrTelemetry?.grammarMastered||{}},grammarProgress:{...a.learningData?.cefrTelemetry?.grammarProgress||{},...t.cefrTelemetry?.grammarProgress||{}},grammarBookmarks:{topics:f(u.topics,p.topics),questions:f(u.questions,p.questions),formulas:f(u.formulas,p.formulas)}},thptTelemetry:y,hskTelemetry:m,takeNotesList:Array.from(i.values()),learnedVocabItems:Array.from(l.values()),savedVocabItems:Array.from(d.values()),savedGrammarNotes:Array.from(c.values())},lastUpdated:Date.now()};this.saveLocalData(b),this.applyDataToState(b)}}catch(s){console.warn("[AuthSyncManager] Lỗi pull server data:",s)}},connectStream(){const o=this.getUid();if(o!=="guest"){this.disconnectStream();try{this.evtSource=new EventSource("/api/study-sync/stream"),this.evtSource.onmessage=s=>{if(s.data)try{const e=JSON.parse(s.data);if(e.type==="SYNC_UPDATE"&&e.userId===o&&e.data){if(e.senderDeviceId&&(e.senderDeviceId===this.tabId||e.senderDeviceId===n.StudySync?.deviceId))return;console.log("🔄 [AuthSyncManager] Nhận cập nhật Realtime từ thiết bị khác."),this.applyDataToState({stats:e.data.state,goals:{targetScore:e.data.targetScore,examDate:e.data.examDate},learningData:{cefrTelemetry:e.data.cefrTelemetry,thptTelemetry:e.data.thptTelemetry,takeNotesList:e.data.takeNotesList,learnedVocabItems:e.data.learnedVocabItems,savedVocabItems:e.data.savedVocabItems,savedGrammarNotes:e.data.savedGrammarNotes}})}}catch{}}}catch(s){console.warn("[AuthSyncManager] Không thể kết nối EventSource:",s)}}},disconnectStream(){if(this.evtSource){try{this.evtSource.close()}catch{}this.evtSource=null}},initActiveStudyTracker(){const o=()=>{this.lastActivityTimestamp=Date.now()};n.addEventListener("mousemove",o,{passive:!0}),n.addEventListener("keydown",o,{passive:!0}),n.addEventListener("click",o,{passive:!0}),n.addEventListener("touchstart",o,{passive:!0}),n.addEventListener("scroll",o,{passive:!0}),clearInterval(this.activeStudyTimer),this.activeStudyTimer=setInterval(()=>{Date.now()-this.lastActivityTimestamp<12e4&&!document.hidden&&n.state&&(n.state.studyMinutes=(n.state.studyMinutes||0)+1,typeof n.updateDashboardMetrics=="function"&&n.updateDashboardMetrics(),this.saveUserData({stats:{studyMinutes:n.state.studyMinutes}}))},6e4)},init(){n.addEventListener("visibilitychange",()=>{document.hidden&&this.flushSync()}),n.addEventListener("beforeunload",()=>{this.flushSync()}),this._lastActiveUid=this.getUid(),this.initActiveStudyTracker(),console.log("🛡️ AuthSyncManager initialized successfully with Namespace Isolation.")}};n.AuthSyncManager=h,document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>h.init()):h.init()})(typeof window<"u"?window:this),(function(n,h){"use strict";class o{constructor(){this.isActive=!1,this.stationName="Luyện tập chuyên sâu",this.startTime=null,this.elapsedSeconds=0,this.timerInterval=null,this.audioCtx=null,this.noiseNode=null,this.gainNode=null,this.lfoNode=null,this.isSoundPlaying=!1,this.soundType=localStorage.getItem("study_zen_sound_type")||"brown",this.volumePercent=parseInt(localStorage.getItem("study_zen_volume")||"40",10),this.initKeyboardShortcuts(),this.injectStyles()}injectStyles(){if(h.getElementById("study-focus-styles"))return;const e=h.createElement("style");e.id="study-focus-styles",e.textContent=`
                /* Trạng thái kích hoạt Zen Mode toàn trang */
                body.zen-focus-active {
                    background-color: #0b0f19 !important;
                    color: #f1f5f9 !important;
                    overflow-x: hidden;
                    padding-bottom: 2rem !important;
                }

                /* Ẩn triệt để các thành phần ngoại vi gây mất tập trung */
                body.zen-focus-active #sidebarContainer,
                body.zen-focus-active #mobileBottomNav,
                body.zen-focus-active #sanhTopHeaderBar,
                body.zen-focus-active #macosFloatingDock,
                body.zen-focus-active .viet-decor-art,
                body.zen-focus-active .lg\\:hidden.sticky,
                body.zen-focus-active #sanh-member > div.flex.items-center.justify-between,
                body.zen-focus-active #sanh-member .banner-grammar,
                body.zen-focus-active #sanh-member .banner-reading {
                    display: none !important;
                }

                /* Mở rộng khung nội dung chính ra giữa màn hình chuẩn Studio */
                body.zen-focus-active #mainContent,
                body.zen-focus-active #mainWorkspace {
                    margin: 0 auto !important;
                    max-width: 1320px !important;
                    width: 100% !important;
                    padding-top: 4.5rem !important;
                    padding-bottom: 1.5rem !important;
                    padding-left: 1rem !important;
                    padding-right: 1rem !important;
                    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
                }

                /* Tinh chỉnh màu nền thẻ bài tập trong Zen Mode (Sơn Mài Khảm Vàng) */
                body.zen-focus-active .glass-panel,
                body.zen-focus-active .bg-white,
                body.zen-focus-active .bg-white\\/95 {
                    background-color: #131b2e !important;
                    border-color: rgba(212, 175, 55, 0.22) !important;
                    color: #e2e8f0 !important;
                }
                body.zen-focus-active .bg-slate-50,
                body.zen-focus-active .bg-slate-100,
                body.zen-focus-active .bg-slate-100\\/90 {
                    background-color: #1e293b !important;
                    border-color: rgba(255, 255, 255, 0.1) !important;
                    color: #e2e8f0 !important;
                }

                body.zen-focus-active .text-slate-900 {
                    color: #f8fafc !important;
                }

                body.zen-focus-active .text-slate-500,
                body.zen-focus-active .text-slate-600,
                body.zen-focus-active .text-slate-700 {
                    color: #cbd5e1 !important;
                }

                body.zen-focus-active .border-slate-200,
                body.zen-focus-active .border-slate-200\\/80 {
                    border-color: rgba(255, 255, 255, 0.08) !important;
                }

                /* Zen Mode trong Workstations */
                body.zen-focus-active #toeicReadingWorkstation header,
                body.zen-focus-active #toeicListeningWorkstation header {
                    border-bottom-color: rgba(56, 189, 248, 0.2) !important;
                }

                /* Floating Zen HUD trên cùng */
                #zenFocusHeader {
                    animation: zenSlideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                @keyframes zenSlideDown {
                    from { transform: translate(-50%, -100%); opacity: 0; }
                    to { transform: translate(-50%, 0); opacity: 1; }
                }

                @keyframes zenPulseGlow {
                    0%, 100% { box-shadow: 0 0 15px rgba(56, 189, 248, 0.3); }
                    50% { box-shadow: 0 0 25px rgba(56, 189, 248, 0.6); }
                }
                .zen-pulse-glow {
                    animation: zenPulseGlow 3s infinite ease-in-out;
                }
            `,h.head.appendChild(e)}initKeyboardShortcuts(){n.addEventListener("keydown",e=>{if(e.altKey&&(e.code==="KeyZ"||e.key==="z"||e.key==="Z")){e.preventDefault(),this.toggle();return}if(e.code==="Escape"&&this.isActive){if(h.querySelectorAll('.modal:not(.hidden), [id$="Modal"]:not(.hidden)').length>0)return;e.preventDefault(),this.exit()}})}enter(e="Luyện tập chuyên sâu"){if(this.isActive){this.updateTitle(e);return}this.isActive=!0,this.stationName=e,this.startTime=Date.now(),this.elapsedSeconds=0,h.body.classList.add("zen-focus-active"),this.createOrUpdateZenHUD(),this.timerInterval&&clearInterval(this.timerInterval),this.timerInterval=setInterval(()=>{this.elapsedSeconds++,this.updateTimerDisplay()},1e3),typeof showToast=="function"&&showToast("🌿 Đã bật Chế độ Tập trung Học sâu. Nhấn [Alt+Z] hoặc [Esc] để thoát.")}exit(){if(!this.isActive)return;this.isActive=!1,h.body.classList.remove("zen-focus-active"),this.timerInterval&&(clearInterval(this.timerInterval),this.timerInterval=null),this.stopAmbientSound();const e=h.getElementById("zenFocusHeader");e&&e.remove();const t=Math.max(1,Math.round(this.elapsedSeconds/60));this.elapsedSeconds>=60?(n.state&&(n.state.studyMinutes=(n.state.studyMinutes||0)+t,n.state.xp=(n.state.xp||0)+t*2),n.currentUserAccount&&(n.currentUserAccount.studyMinutes=(n.currentUserAccount.studyMinutes||0)+t,n.currentUserAccount.xp=(n.currentUserAccount.xp||0)+t*2),typeof updateDashboardMetrics=="function"&&updateDashboardMetrics(),typeof saveCurrentUserProgressToServer=="function"&&saveCurrentUserProgressToServer(),typeof showToast=="function"&&showToast(`✨ Xuất sắc! Bạn đã hoàn thành ${t} phút tập trung học sâu!`)):typeof showToast=="function"&&showToast("Đã thoát Chế độ Tập trung.")}toggle(e){this.isActive?this.exit():this.enter(e)}updateTitle(e){this.stationName=e;const t=h.getElementById("zenStationLabel");t&&(t.textContent=e)}createOrUpdateZenHUD(){let e=h.getElementById("zenFocusHeader");if(e){this.updateTitle(this.stationName);return}e=h.createElement("div"),e.id="zenFocusHeader",e.className="fixed top-3 left-1/2 -translate-x-1/2 z-[9999] flex items-center justify-between gap-3 px-4 py-2 rounded-2xl bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-xl border border-cyan-500/30 text-white shadow-2xl zen-pulse-glow max-w-2xl w-[92%] sm:w-auto",e.innerHTML=`
                <!-- Bên trái: Mascot Sói Mây & Tên Trạm Học -->
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-xl bg-slate-800 border border-cyan-400/50 flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
                        <img src="/assets/vn/logo-vietnam-sm.webp?v=vn4" alt="TOEIC Việt Nam Focus" class="w-full h-full object-contain bg-white p-0.5">
                    </div>
                    <div class="leading-tight">
                        <div class="flex items-center gap-1.5">
                            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                            <span class="text-[10px] font-black uppercase tracking-wider text-cyan-300">ZEN FOCUS STUDIO</span>
                        </div>
                        <div id="zenStationLabel" class="text-xs font-extrabold text-slate-100 truncate max-w-[150px] sm:max-w-xs">
                            ${this.stationName}
                        </div>
                    </div>
                </div>

                <div class="h-6 w-px bg-slate-700 mx-1 hidden sm:block"></div>

                <!-- Ở giữa: Đồng hồ bấm giờ tập trung -->
                <div class="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800/80 border border-slate-700/60 font-mono text-xs font-black text-amber-300">
                    <i class="fa-regular fa-clock text-[11px] text-amber-400"></i>
                    <span id="zenTimerText">00:00</span>
                </div>

                <!-- Bên phải: Nút Âm thanh nền, Bộ chỉnh âm lượng & Nút Thoát -->
                <div class="flex items-center gap-1.5 sm:gap-2">
                    <!-- Dropdown chọn âm nền -->
                    <select id="zenSoundSelector" onchange="StudyFocusEngine.changeSoundType(this.value)" 
                        class="bg-slate-800 text-slate-200 border border-slate-700 rounded-xl px-2 py-1 text-[11px] font-bold focus:outline-none cursor-pointer">
                        <option value="brown" ${this.soundType==="brown"?"selected":""}>🪵 Brown Noise</option>
                        <option value="rain" ${this.soundType==="rain"?"selected":""}>🌧️ Mưa êm dịu</option>
                        <option value="waves" ${this.soundType==="waves"?"selected":""}>🌊 Sóng biển</option>
                    </select>

                    <!-- Nút Bật/Tắt Âm nền -->
                    <button id="zenAmbientBtn" onclick="StudyFocusEngine.toggleAmbientSound()" 
                        class="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                        title="Bật/Tắt âm thanh sóng tập trung (Brown Noise)">
                        <i class="fa-solid fa-headphones text-[11px]"></i>
                        <span class="hidden sm:inline text-[11px]" id="zenAmbientLabel">Âm nền</span>
                    </button>

                    <!-- Volume Slider -->
                    <div class="hidden md:flex items-center gap-1 px-2 py-0.5 rounded-xl bg-slate-800/80 border border-slate-700/60" title="Điều chỉnh âm lượng âm nền">
                        <i class="fa-solid fa-volume-low text-[10px] text-slate-400"></i>
                        <input id="zenVolumeSlider" type="range" min="0" max="100" value="${this.volumePercent}" 
                            oninput="StudyFocusEngine.setVolume(this.value)" 
                            class="w-14 sm:w-16 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400">
                        <span id="zenVolumeLabel" class="text-[10px] font-mono text-cyan-300 w-6 text-right">${this.volumePercent}%</span>
                    </div>

                    <button onclick="StudyFocusEngine.exit()" 
                        class="px-3 py-1 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white font-extrabold text-xs transition flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                        title="Thoát chế độ tập trung (Esc)">
                        <i class="fa-solid fa-xmark text-xs"></i>
                        <span class="hidden sm:inline">Thoát</span>
                    </button>
                </div>
            `,h.body.appendChild(e)}updateTimerDisplay(){const e=h.getElementById("zenTimerText");if(!e)return;const t=Math.floor(this.elapsedSeconds/60).toString().padStart(2,"0"),a=(this.elapsedSeconds%60).toString().padStart(2,"0");e.textContent=`${t}:${a}`}initAudio(){if(!this.audioCtx&&typeof n.AudioContext<"u"){const e=n.AudioContext||n.webkitAudioContext;this.audioCtx=new e}this.audioCtx&&this.audioCtx.state==="suspended"&&this.audioCtx.resume()}setVolume(e){this.volumePercent=Math.min(100,Math.max(0,parseInt(e,10))),localStorage.setItem("study_zen_volume",this.volumePercent.toString());const t=h.getElementById("zenVolumeLabel");if(t&&(t.textContent=`${this.volumePercent}%`),this.gainNode&&this.audioCtx){const a=this.volumePercent/100*.16;this.gainNode.gain.setValueAtTime(a,this.audioCtx.currentTime)}}changeSoundType(e){this.soundType=e,localStorage.setItem("study_zen_sound_type",e),this.isSoundPlaying&&(this.stopAmbientSound(),this.startAmbientSound())}toggleAmbientSound(){this.isSoundPlaying?this.stopAmbientSound():this.startAmbientSound()}startAmbientSound(){try{if(this.initAudio(),!this.audioCtx)return;const e=this.audioCtx.sampleRate,t=e*3,a=this.audioCtx.createBuffer(1,t,e),r=a.getChannelData(0);if(this.soundType==="brown"){let u=0;for(let p=0;p<t;p++){const f=Math.random()*2-1;r[p]=(u+.02*f)/1.02,u=r[p],r[p]*=3.5}}else if(this.soundType==="rain"){let u=0,p=0,f=0,y=0,m=0,b=0,g=0;for(let x=0;x<t;x++){const v=Math.random()*2-1;u=.99886*u+v*.0555179,p=.99332*p+v*.0750759,f=.969*f+v*.153852,y=.8665*y+v*.3104856,m=.55*m+v*.5329522,b=-.7616*b-v*.016898;const k=u+p+f+y+m+b+g+v*.5362;g=v*.115926;const S=Math.random()>.995?(Math.random()-.5)*1.5:0;r[x]=(k*.18+S)*1.8}}else{let u=0;for(let p=0;p<t;p++){const f=Math.random()*2-1;r[p]=(u+.025*f)/1.02,u=r[p],r[p]*=3.2}}this.noiseNode=this.audioCtx.createBufferSource(),this.noiseNode.buffer=a,this.noiseNode.loop=!0;const i=this.audioCtx.createBiquadFilter();if(this.soundType==="rain")i.type="lowpass",i.frequency.setValueAtTime(650,this.audioCtx.currentTime);else if(this.soundType==="waves"){i.type="lowpass",i.frequency.setValueAtTime(380,this.audioCtx.currentTime);const u=this.audioCtx.createOscillator(),p=this.audioCtx.createGain();u.frequency.setValueAtTime(.125,this.audioCtx.currentTime),p.gain.setValueAtTime(150,this.audioCtx.currentTime),u.connect(p),p.connect(i.frequency),u.start(),this.lfoNode=u}else i.type="lowpass",i.frequency.setValueAtTime(450,this.audioCtx.currentTime);this.gainNode=this.audioCtx.createGain();const l=this.volumePercent/100*.16;this.gainNode.gain.setValueAtTime(l,this.audioCtx.currentTime),this.noiseNode.connect(i),i.connect(this.gainNode),this.gainNode.connect(this.audioCtx.destination),this.noiseNode.start(),this.isSoundPlaying=!0;const c=h.getElementById("zenAmbientBtn"),d=h.getElementById("zenAmbientLabel");if(c&&(c.className="px-2.5 py-1 rounded-xl bg-cyan-600 text-white border border-cyan-400 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm"),d){const u={brown:"Đang phát Brown Noise",rain:"Đang phát Mưa êm",waves:"Đang phát Sóng biển"};d.textContent=u[this.soundType]||"Đang phát"}if(typeof showToast=="function"){const u={brown:"🪵 Brown Noise",rain:"🌧️ Tiếng mưa êm dịu",waves:"🌊 Tiếng sóng biển dạt dào"};showToast(`🎧 ${u[this.soundType]||"Âm nền"} (Âm lượng ${this.volumePercent}%).`)}}catch(e){console.warn("Lỗi bật âm thanh tập trung:",e)}}stopAmbientSound(){try{this.noiseNode&&(this.noiseNode.stop(),this.noiseNode.disconnect(),this.noiseNode=null),this.lfoNode&&(this.lfoNode.stop(),this.lfoNode.disconnect(),this.lfoNode=null),this.isSoundPlaying=!1;const e=h.getElementById("zenAmbientBtn"),t=h.getElementById("zenAmbientLabel");e&&(e.className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"),t&&(t.textContent="Âm nền")}catch{}}}n.StudyFocusEngine=new o})(window,document),(function(n,h){"use strict";class o{constructor(){this.audioCtx=null,this.activeBalloon=null,this.balloonTimeout=null,this.heroQuoteIndex=0,this.heroQuotes=["Mẹo từ Sói Mây: 💡 Part 5 đừng dịch hết cả câu, nhìn từ trước và sau chỗ trống trước nhé!","Mỗi ngày 15 phút là 700+ TOEIC nằm chắc trong tay! Cố lên bạn ơi! ✨","Nghe Part 1: Bẫy hành động đang diễn ra (V-ing) trong khi tranh chỉ có tĩnh vật!","Sói Mây luôn ở đây cùng bạn nè! Uống ngụm nước rồi làm bài tiếp nhé! 🥤","Đọc Part 7: Đọc câu hỏi trước để bắt từ khóa (Keyword Scanning), đừng đọc bài trước!","Bạn đã ôn từ vựng hôm nay chưa? Cùng Sói Mây lật thẻ flashcard ngay nhé! 🦊","Tập trung cao độ với chế độ Zen Focus: Bật tiếng sóng biển hoặc mưa êm dịu nhé!"],this.encouragementQuotes=["Không sao cả, mỗi lần sai là một lần não bộ nhớ sâu hơn!","Kiên trì là chìa khóa ETS 990. Tiếp tục nào!","Sói Mây đã lưu câu này vào sổ bẫy đề để ôn lại cho bạn nhé!","Hít thở một hơi thật sâu rồi xem phân tích 3 bước nhé!"],this.celebrationQuotes=["Chuẩn xác! Bắt trọn keyword đỉnh cao! 🎯","Tuyệt vời! Phản xạ xuất sắc! ⚡","Rất mượt mà! Cứ giữ vững phong độ này nhé! ✨","Bứt phá ngoạn mục! Tiến gần hơn tới mốc điểm 600+! 🏆"],this.injectStyles(),this.createFloatingCompanion(),h.readyState==="complete"||h.readyState==="interactive"?setTimeout(()=>this.greetOnLoad(),1500):n.addEventListener("DOMContentLoaded",()=>setTimeout(()=>this.greetOnLoad(),1500))}injectStyles(){if(h.getElementById("soi-may-companion-styles"))return;const e=h.createElement("style");e.id="soi-may-companion-styles",e.textContent=`
                @keyframes soiMayBreathe {
                    0%, 100% { transform: scale(1) translateY(0); }
                    50% { transform: scale(1.03) translateY(-3px); }
                }
                @keyframes soiMayCelebrate {
                    0% { transform: scale(1) rotate(0deg); }
                    25% { transform: scale(1.18) rotate(-8deg); filter: drop-shadow(0 0 16px rgba(56, 189, 248, 0.8)); }
                    50% { transform: scale(1.12) rotate(8deg); filter: drop-shadow(0 0 20px rgba(168, 85, 247, 0.8)); }
                    75% { transform: scale(1.06) rotate(-3deg); }
                    100% { transform: scale(1) rotate(0deg); filter: none; }
                }
                @keyframes soiMayEncourage {
                    0% { transform: translateY(0); }
                    30% { transform: translateY(6px); }
                    60% { transform: translateY(-3px); }
                    100% { transform: translateY(0); }
                }
                @keyframes bubbleFloatIn {
                    from { opacity: 0; transform: translateY(10px) scale(0.92); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes bubbleFloatOut {
                    from { opacity: 1; transform: translateY(0) scale(1); }
                    to { opacity: 0; transform: translateY(-10px) scale(0.95); }
                }
                @keyframes auraPulse {
                    0%, 100% { opacity: 0.35; transform: scale(1); }
                    50% { opacity: 0.75; transform: scale(1.08); }
                }

                .soi-may-breathing {
                    animation: soiMayBreathe 3.6s ease-in-out infinite;
                }
                .soi-may-celebrate {
                    animation: soiMayCelebrate 0.85s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                .soi-may-encourage {
                    animation: soiMayEncourage 0.65s ease-out;
                }
                .soi-may-aura {
                    animation: auraPulse 3s ease-in-out infinite;
                }

                .soi-may-speech-bubble {
                    position: fixed;
                    z-index: 26;
                    pointer-events: none;
                    animation: bubbleFloatIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    box-shadow: 0 12px 30px -5px rgba(15, 23, 42, 0.3), 0 4px 6px -4px rgba(15, 23, 42, 0.2);
                }
                .soi-may-speech-bubble.fade-out {
                    animation: bubbleFloatOut 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                /* Floating Companion Dock (Góc dưới bên phải - nằm dưới header 30 và modal >=50) */
                #soiMayFloatingDock {
                    position: fixed;
                    bottom: 24px;
                    right: 24px;
                    z-index: 25;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                #soiMayFloatingDock:hover {
                    transform: scale(1.05);
                }
                @media (max-width: 1023px) {
                    #soiMayFloatingDock {
                        bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important;
                        right: 14px !important;
                        z-index: 25 !important;
                    }
                }
            `,h.head.appendChild(e)}initAudio(){if(!this.audioCtx&&typeof n.AudioContext<"u"){const e=n.AudioContext||n.webkitAudioContext;this.audioCtx=new e}this.audioCtx&&this.audioCtx.state==="suspended"&&this.audioCtx.resume()}playChime(e="celebrate"){try{if(this.initAudio(),!this.audioCtx)return;const t=this.audioCtx.currentTime;if(e==="celebrate")[1046.5,1318.5,1567.98,2093].forEach((r,i)=>{const l=this.audioCtx.createOscillator(),c=this.audioCtx.createGain();l.type="sine",l.frequency.setValueAtTime(r,t+i*.055),c.gain.setValueAtTime(.045,t+i*.055),c.gain.exponentialRampToValueAtTime(1e-4,t+i*.055+.32),l.connect(c),c.connect(this.audioCtx.destination),l.start(t+i*.055),l.stop(t+i*.055+.38)});else if(e==="encourage")[349.23,440].forEach((r,i)=>{const l=this.audioCtx.createOscillator(),c=this.audioCtx.createGain();l.type="triangle",l.frequency.setValueAtTime(r,t+i*.09),c.gain.setValueAtTime(.04,t+i*.09),c.gain.exponentialRampToValueAtTime(1e-4,t+i*.09+.45),l.connect(c),c.connect(this.audioCtx.destination),l.start(t+i*.09),l.stop(t+i*.09+.5)});else if(e==="pop"){const a=this.audioCtx.createOscillator(),r=this.audioCtx.createGain();a.type="sine",a.frequency.setValueAtTime(800,t),a.frequency.exponentialRampToValueAtTime(400,t+.08),r.gain.setValueAtTime(.04,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.08),a.connect(r),r.connect(this.audioCtx.destination),a.start(t),a.stop(t+.09)}}catch{}}interactHero(){this.playChime("pop");const e=h.getElementById("heroSoiMayImg"),t=h.getElementById("heroSoiMayBubbleText");e&&(e.classList.remove("soi-may-celebrate"),e.offsetWidth,e.classList.add("soi-may-celebrate")),this.heroQuoteIndex=(this.heroQuoteIndex+1)%this.heroQuotes.length;const a=this.heroQuotes[this.heroQuoteIndex];t&&(t.style.opacity="0",setTimeout(()=>{t.textContent=a,t.style.opacity="1"},180)),this.playChime("celebrate")}greetOnLoad(){const e=h.getElementById("heroMascotSpeechText")||h.getElementById("heroSoiMayBubbleText");if(e){const t=new Date().getHours(),a=n.currentUserAccount||(typeof currentUserAccount<"u"?currentUserAccount:null),r=a&&(a.name||a.displayName)?(a.name||a.displayName).trim().split(" ").pop():"bạn";let i=`Chào ${r}!`;t>=5&&t<12?i=`Chào buổi sáng ${r}!`:t>=12&&t<18?i=`Chào buổi chiều ${r}!`:i=`Chào buổi tối ${r}!`,e.textContent=`${i} Cùng tiếp tục lộ trình học nhé!`}}createFloatingCompanion(){const e=h.getElementById("soiMayFloatingDock");e&&e.remove()}hideFloating(){const e=h.getElementById("soiMayFloatingDock");e&&(e.style.display="none")}showFloating(){const e=h.getElementById("soiMayFloatingDock");e&&(e.style.display="")}interactFloating(){this.playChime("pop");const e=h.getElementById("floatingMascotImg"),t=h.getElementById("floatingSoiMayTipText");e&&(e.classList.remove("soi-may-celebrate"),e.offsetWidth,e.classList.add("soi-may-celebrate")),this.heroQuoteIndex=(this.heroQuoteIndex+1)%this.heroQuotes.length;const a=this.heroQuotes[this.heroQuoteIndex];t&&(t.textContent=a),this.showSpeechBubble(h.getElementById("soiMayFloatingDock"),a,"celebrate"),this.playChime("celebrate")}findMascotAnchor(){const e=[h.getElementById("heroSoiMayImg"),h.getElementById("floatingMascotImg"),h.querySelector("#zenFocusHeader img"),h.querySelector('#view-vocabulary-study img[src*="may"]'),h.querySelector('#view-hom-nay img[src*="may"]')];for(const t of e)if(t&&t.offsetParent!==null)return t;return h.getElementById("soiMayFloatingDock")}showSpeechBubble(e,t,a="celebrate"){this.activeBalloon&&(this.activeBalloon.remove(),this.activeBalloon=null),this.balloonTimeout&&(clearTimeout(this.balloonTimeout),this.balloonTimeout=null);const r=h.createElement("div");if(r.className="soi-may-speech-bubble px-4 py-2.5 rounded-2xl flex items-center gap-2.5 backdrop-blur-md text-xs font-bold max-w-xs sm:max-w-sm",a==="celebrate"?(r.classList.add("bg-slate-900/95","text-white","border","border-sky-400/80"),r.innerHTML=`
                    <span class="text-amber-400 text-base">✨</span>
                    <span class="leading-relaxed">${t}</span>
                `):(r.classList.add("bg-slate-900/95","text-white","border","border-indigo-400/80"),r.innerHTML=`
                    <span class="text-sky-400 text-base">💙</span>
                    <span class="leading-relaxed">${t}</span>
                `),!!h.body){if(h.body.appendChild(r),this.activeBalloon=r,e){const i=e.getBoundingClientRect(),l=r.getBoundingClientRect();let c=i.top-l.height-12,d=i.left+i.width/2-l.width/2;c<12&&(c=i.bottom+12),d<12&&(d=12),d+l.width>n.innerWidth-12&&(d=n.innerWidth-l.width-12),r.style.top=`${c}px`,r.style.left=`${d}px`}else r.style.bottom="90px",r.style.right="24px";this.balloonTimeout=setTimeout(()=>{this.activeBalloon&&(this.activeBalloon.classList.add("fade-out"),setTimeout(()=>{this.activeBalloon&&(this.activeBalloon.remove(),this.activeBalloon=null)},300))},3200)}}celebrate(e=null){const t=e||this.celebrationQuotes[Math.floor(Math.random()*this.celebrationQuotes.length)],a=this.findMascotAnchor();a&&(a.classList.remove("soi-may-celebrate","soi-may-encourage"),a.offsetWidth,a.classList.add("soi-may-celebrate")),this.playChime("celebrate"),this.showSpeechBubble(a,t,"celebrate")}encourage(e=null){const t=e||this.encouragementQuotes[Math.floor(Math.random()*this.encouragementQuotes.length)],a=this.findMascotAnchor();a&&(a.classList.remove("soi-may-celebrate","soi-may-encourage"),a.offsetWidth,a.classList.add("soi-may-encourage")),this.playChime("encourage"),this.showSpeechBubble(a,t,"encourage")}}n.SoiMayCompanion=new o,console.log("🐺 Sói Mây Reactive Companion Engine 2.0 initialized successfully.")})(window,document),(function(n,h){"use strict";class o{constructor(){this.ETS_MIN=5,this.ETS_MAX=495,this.ETS_TOTAL_MAX=990}calculateForecast(){const e=n.state||{},t=n.currentUserAccount||{};let a=t.diagnosticResults||null;if(!a)try{const M=n.ScopedStorage&&typeof n.ScopedStorage.getKey=="function"?n.ScopedStorage.getKey("cung_dang_diagnostic_results"):"cung_dang_diagnostic_results",A=!t.id||t.id==="guest"||String(t.id).startsWith("acc-guest"),w=localStorage.getItem(M)||(A?localStorage.getItem("study_studio_guest_diagnostic"):null);w&&(a=JSON.parse(w))}catch{}if(!!!(a&&(a.listening||a.listeningScore||a.estimatedScore)))return{hasData:!1,listening:{score:"--",min:"--",max:"--",confidence:0,answered:0,accuracy:"--"},reading:{score:"--",min:"--",max:"--",confidence:0,answered:0,accuracy:"--"},total:{score:"--",min:"--",max:"--",confidence:0},target:{targetScore:t.targetScore||"--",gap:"--",isAchieved:!1,percentProgress:0}};const i=a.listening||a.listeningScore||215,l=e.listenTotalAnswers||(e.listenDone?e.listenDone:0),c=e.listenCorrectAnswers||(e.listenDone?e.listenDone:0),d=a.reading||a.readingScore||190,u=e.readTotalAnswers||(e.readDone?e.readDone:0),p=e.readCorrectAnswers||(e.readDone?e.readDone:0),f=e.grammarTotalAnswers||0,y=e.grammarCorrectAnswers||0;let m=i,b=25;if(l>=15){const M=Math.min(1,Math.max(0,c/l)),A=30/(30+(l-14)),w=Math.min(this.ETS_MAX,Math.max(this.ETS_MIN,i+(M-i/this.ETS_MAX)*120));m=Math.round(i*A+w*(1-A)),b=Math.max(15,Math.round(25-Math.min(10,(l-14)*.25)))}else m=i,b=25;let g=d,x=25;const v=u+f,k=p+y;if(v>=15){const M=Math.min(1,Math.max(0,k/v)),A=30/(30+(v-14)),w=Math.min(this.ETS_MAX,Math.max(this.ETS_MIN,d+(M-d/this.ETS_MAX)*120));g=Math.round(d*A+w*(1-A)),x=Math.max(15,Math.round(25-Math.min(10,(v-14)*.25)))}else g=d,x=25;const S=m+g,T=Math.round(Math.sqrt(b*b+x*x)),C=parseInt(t.targetScore,10)||600;return{hasData:!0,listening:{score:m,min:Math.max(this.ETS_MIN,m-b),max:Math.min(this.ETS_MAX,m+b),confidence:b,answered:l,accuracy:l>0?Math.round(c/l*100):"--"},reading:{score:g,min:Math.max(this.ETS_MIN,g-x),max:Math.min(this.ETS_MAX,g+x),confidence:x,answered:v,accuracy:v>0?Math.round(k/v*100):"--"},total:{score:S,min:Math.max(10,S-T),max:Math.min(this.ETS_TOTAL_MAX,S+T),confidence:T},target:{targetScore:C,gap:Math.max(0,C-S),isAchieved:S>=C,percentProgress:Math.min(100,Math.round(S/C*100))}}}renderDashboardWidget(e="etsAdaptiveForecastContainer"){const t=h.getElementById(e);if(!t)return;const a=this.calculateForecast(),{hasData:r,listening:i,reading:l,total:c,target:d}=a;if(!r){t.innerHTML=`
                    <div class="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-5 sm:p-6 text-white shadow-xl space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-indigo-500/20">
                            <div class="flex items-center gap-2.5">
                                <div class="w-8 h-8 rounded-xl bg-indigo-600/40 border border-indigo-400/50 flex items-center justify-center text-amber-300 text-sm shadow-sm">
                                    <i class="fa-solid fa-chart-line"></i>
                                </div>
                                <div>
                                    <div class="flex items-center gap-2">
                                        <span class="text-xs sm:text-sm font-black text-white">Dự Báo Điểm ETS Thích Ứng (Ước lượng năng lực tham khảo)</span>
                                        <span class="px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-300 border border-slate-600/50 text-[10px] font-bold uppercase tracking-wider">
                                            Chưa Kích Hoạt
                                        </span>
                                    </div>
                                    <p class="text-[11px] text-slate-300 font-medium">Điểm ước lượng tham khảo được kích hoạt sau bài kiểm tra chẩn đoán đầu vào</p>
                                </div>
                            </div>

                            <div class="flex items-center gap-2 bg-slate-950/80 px-3.5 py-1.5 rounded-2xl border border-slate-800 shadow-inner">
                                <span class="text-xs text-slate-400 font-semibold">Ước lượng:</span>
                                <span class="text-base sm:text-lg font-black text-slate-400">--</span>
                                <span class="text-[11px] font-bold text-slate-500">/ 990</span>
                            </div>
                        </div>

                        <div class="p-4 sm:p-5 rounded-2xl bg-slate-950/60 border border-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                            <div class="space-y-1">
                                <h4 class="text-xs sm:text-sm font-bold text-white flex items-center justify-center md:justify-start gap-2">
                                    <i class="fa-solid fa-circle-info text-sky-400"></i>
                                    <span>Chưa đủ dữ liệu để dự báo điểm số</span>
                                </h4>
                                <p class="text-xs text-slate-300 leading-relaxed max-w-xl">
                                    Hãy hoàn thành bài Test Chẩn Đoán 28 câu (25 phút) để hệ thống quét năng lực thực tế, phát hiện lỗ hổng và vẽ biểu đồ dự báo IRT cá nhân hóa.
                                </p>
                            </div>
                            <button type="button" onclick="window.startHeroNextLesson()" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shrink-0 transition shadow-sm cursor-pointer flex items-center gap-2">
                                <i class="fa-solid fa-play text-[10px]"></i>
                                <span>Làm bài test ngay (25p)</span>
                            </button>
                        </div>
                    </div>
                `;return}const u=(i.answered||0)+(l.answered||0),p=u<30;t.innerHTML=`
                <div class="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-5 sm:p-6 text-white shadow-xl space-y-4">
                    <!-- Top Header -->
                    <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-indigo-500/20">
                        <div class="flex items-center gap-2.5">
                            <div class="w-8 h-8 rounded-xl bg-indigo-600/40 border border-indigo-400/50 flex items-center justify-center text-amber-300 text-sm shadow-sm">
                                <i class="fa-solid fa-chart-line"></i>
                            </div>
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="text-xs sm:text-sm font-black text-white">Dự Báo Điểm ETS Thích Ứng (Ước lượng tham khảo)</span>
                                    <span class="px-2 py-0.5 rounded-full ${p?"bg-amber-500/20 text-amber-300 border border-amber-500/30":"bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"} text-[10px] font-black uppercase tracking-wider">
                                        ${p?"Dữ liệu ban đầu · Tham khảo":"Live Adaptive"}
                                    </span>
                                </div>
                                <p class="text-[11px] text-slate-300 font-medium">Ước lượng tham khảo dựa trên kết quả làm bài thực tế (Sai số thực nghiệm ±25-45 điểm)</p>
                            </div>
                        </div>

                        <!-- Pill Điểm Tổng Dự Báo -->
                        <div class="flex items-center gap-2 bg-slate-950/80 px-3.5 py-1.5 rounded-2xl border border-indigo-400/40 shadow-inner">
                            <span class="text-xs text-slate-400 font-semibold">Ước lượng:</span>
                            <span class="text-base sm:text-lg font-black text-amber-300">${c.score}</span>
                            <span class="text-[11px] font-bold text-slate-400">/ 990 [${c.min} - ${c.max}]</span>
                        </div>
                    </div>

                    ${p?`
                        <div class="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-2">
                            <i class="fa-solid fa-triangle-exclamation text-amber-400 shrink-0"></i>
                            <span>Chưa đủ dữ liệu — đã làm ${u}/30 câu tối thiểu. Kết quả hiện tại chỉ để tham khảo, không phải điểm chính thức của ETS.</span>
                        </div>
                    `:""}

                    <!-- 2 Kỹ Năng: Listening & Reading Breakdown -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <!-- Listening Box -->
                        <div class="p-3.5 rounded-2xl bg-slate-900/80 border border-teal-500/30 space-y-2">
                            <div class="flex items-center justify-between text-xs">
                                <span class="font-bold text-teal-300 flex items-center gap-1.5">
                                    <i class="fa-solid fa-headphones text-teal-400"></i>
                                    <span>Luyện Nghe (Listening)</span>
                                </span>
                                <span class="font-black text-white">${i.score} <span class="text-slate-400 font-normal text-[11px]">/ 495</span></span>
                            </div>
                            <!-- Bar -->
                            <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                                <div class="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all duration-700" style="width: ${i.score/495*100}%;"></div>
                            </div>
                            <div class="flex items-center justify-between text-[11px] text-slate-400">
                                <span>Dải điểm: [${i.min} - ${i.max}]</span>
                                <span class="text-teal-300 font-semibold">${i.accuracy!=="--"?`Độ chính xác: ${i.accuracy}% (${i.answered} câu)`:"Đã làm bài chẩn đoán"}</span>
                            </div>
                        </div>

                        <!-- Reading Box -->
                        <div class="p-3.5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 space-y-2">
                            <div class="flex items-center justify-between text-xs">
                                <span class="font-bold text-emerald-300 flex items-center gap-1.5">
                                    <i class="fa-regular fa-file-lines text-emerald-400"></i>
                                    <span>Luyện Đọc (Reading)</span>
                                </span>
                                <span class="font-black text-white">${l.score} <span class="text-slate-400 font-normal text-[11px]">/ 495</span></span>
                            </div>
                            <!-- Bar -->
                            <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                                <div class="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700" style="width: ${l.score/495*100}%;"></div>
                            </div>
                            <div class="flex items-center justify-between text-[11px] text-slate-400">
                                <span>Dải điểm: [${l.min} - ${l.max}]</span>
                                <span class="text-emerald-300 font-semibold">${l.accuracy!=="--"?`Độ chính xác: ${l.accuracy}% (${l.answered} câu)`:"Đã làm bài chẩn đoán"}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Target Gap Progress -->
                    <div class="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div class="flex items-center gap-1.5 text-slate-300">
                            <span class="w-2 h-2 rounded-full ${d.isAchieved?"bg-emerald-400":"bg-amber-400"}"></span>
                            <span>Mục tiêu ${d.targetScore} điểm:</span>
                            <strong class="${d.isAchieved?"text-emerald-300":"text-amber-300"} font-bold">
                                ${d.isAchieved?"🎉 ĐÃ VƯỢT MỐC MỤC TIÊU!":`Còn cách ${d.gap} điểm`}
                            </strong>
                        </div>
                        <div class="text-[11px] text-slate-400">
                            Tự động hiệu chỉnh sau từng bài tập hoàn thành
                        </div>
                    </div>

                    <div class="pt-2 border-t border-indigo-500/20 text-[10.5px] text-slate-400 leading-relaxed">
                        * Ước lượng dựa trên ${i.answered||0} câu LC (Part 1-4) & ${l.answered||0} câu RC (Part 5-7). Điều kiện tối thiểu: hoàn thành bài chẩn đoán và làm tối thiểu 30 câu luyện tập. Đây là kết quả mô phỏng tham khảo, không phải bảng điểm chính thức do ETS cấp.
                    </div>
                </div>
            `}}n.EtsAdaptiveScorer=new o,console.log("📈 ETS Adaptive Scorer (IRT Engine) initialized successfully.")})(window,document),(function(n,h){"use strict";class o{constructor(){this.keyboardOpen=!1,this.activeAudioElement=null,this.init()}init(){this.injectMobileStyles(),this.initVirtualKeyboardWatcher(),this.initMediaSessionHook(),this.initFastTouchTargets(),this.initPwaInstallManager(),console.log("📱 Mobile Ergonomics & Touch Engine 2.0 initialized.")}injectMobileStyles(){if(h.getElementById("mobile-ergonomics-styles"))return;const e=h.createElement("style");e.id="mobile-ergonomics-styles",e.textContent=`
                /* Tối ưu hóa phản hồi cảm ứng ngay tức thì (0ms latency) */
                button, a, input, select, textarea, [role="button"], .cursor-pointer {
                    touch-action: manipulation;
                    -webkit-tap-highlight-color: transparent;
                }

                /* Khi bàn phím ảo hiển thị trên điện thoại */
                body.virtual-keyboard-open #mobileBottomNav {
                    display: none !important;
                }
                body.virtual-keyboard-open #soiMayFloatingDock {
                    bottom: 12px !important;
                    right: 12px !important;
                    transform: scale(0.85);
                }
                body.virtual-keyboard-open .dictation-input-container {
                    padding-bottom: 20px !important;
                }

                /* Đảm bảo vùng chạm ngón tay cái tối thiểu 44-48px chuẩn Apple HIG & Android Material */
                @media (max-width: 768px) {
                    .mob-touch-target {
                        min-height: 48px;
                        min-width: 48px;
                    }
                }

                /* Safe Area insets cho iPhone có tai thỏ / Dynamic Island */
                .safe-bottom-nav {
                    padding-bottom: calc(0.375rem + env(safe-area-inset-bottom, 0px)) !important;
                }
            `,h.head.appendChild(e)}initVirtualKeyboardWatcher(){if(!n.visualViewport)return;const e=()=>{const t=n.visualViewport,r=n.innerHeight-t.height>140;if(r&&!this.keyboardOpen){this.keyboardOpen=!0,h.body.classList.add("virtual-keyboard-open");const i=h.activeElement;i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable)&&setTimeout(()=>{i.scrollIntoView({behavior:"smooth",block:"center"})},120)}else!r&&this.keyboardOpen&&(this.keyboardOpen=!1,h.body.classList.remove("virtual-keyboard-open"))};n.visualViewport.addEventListener("resize",e,{passive:!0}),n.visualViewport.addEventListener("scroll",e,{passive:!0})}initMediaSessionHook(){"mediaSession"in navigator&&h.addEventListener("play",e=>{e.target&&e.target.tagName==="AUDIO"&&this.bindMediaSessionToAudio(e.target)},!0)}bindMediaSessionToAudio(e){this.activeAudioElement=e;const t=h.querySelector("#view-nghe-chinh-ta h2, #dictationTitle")?.innerText,a=h.querySelector("#listeningTitle, #etsListeningModal h3")?.innerText,r=t||a||"Luyện Nghe Phản Xạ TOEIC ETS";try{navigator.mediaSession.metadata=new MediaMetadata({title:r,artist:"Tôi Đi Đâu Đó · Study Studio",album:"Luyện thi TOEIC & VSTEP Chuẩn ETS 2026",artwork:[{src:"assets/vn/logo-vietnam-sm.webp?v=vn4",sizes:"512x512",type:"image/webp"}]}),navigator.mediaSession.setActionHandler("play",()=>{e.play().catch(()=>{})}),navigator.mediaSession.setActionHandler("pause",()=>{e.pause()}),navigator.mediaSession.setActionHandler("seekbackward",()=>{e.currentTime=Math.max(0,e.currentTime-5)}),navigator.mediaSession.setActionHandler("seekforward",()=>{e.currentTime=Math.min(e.duration||9999,e.currentTime+5)}),navigator.mediaSession.setActionHandler("nexttrack",()=>{const i=h.querySelector("#dictationNextBtn, #audioNextBtn, #trwNextBtn");i&&i.click()}),navigator.mediaSession.setActionHandler("previoustrack",()=>{const i=h.querySelector("#dictationPrevBtn, #audioPrevBtn, #trwPrevBtn");i&&i.click()})}catch(i){console.warn("[MediaSession] Không thể cấu hình MediaSession:",i)}}initFastTouchTargets(){h.addEventListener("click",e=>{e.target.closest('button, input[type="radio"], .quiz-option, .choice-btn')&&"vibrate"in navigator&&navigator.vibrate(8)},{passive:!0})}initPwaInstallManager(){this.deferredInstallPrompt=null,this.isStandalone=n.matchMedia("(display-mode: standalone)").matches||n.navigator.standalone===!0;const e=()=>(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)&&!n.MSStream;n.isIOSDevice=e,n.openIosPwaInstallModal=()=>{const a=h.getElementById("iosPwaInstallModal");a&&(a.classList.remove("hidden"),a.classList.add("flex"),a.style.display="flex")},n.closeIosPwaInstallModal=()=>{const a=h.getElementById("iosPwaInstallModal");a&&(a.classList.add("hidden"),a.classList.remove("flex"),a.style.display="none")};const t=()=>{if(this.isStandalone)return;const a=h.getElementById("btnPwaHeaderInstall");a&&(a.classList.remove("hidden"),a.classList.add("flex"),a.style.display="flex");const r=h.getElementById("btnPwaMobileStickyInstall");r&&(r.classList.remove("hidden"),r.classList.add("flex"),r.style.display="flex");const i=h.getElementById("btnPwaQuickSheetInstall");i&&(i.classList.remove("hidden"),i.classList.add("flex"))};if(h.readyState==="loading"?h.addEventListener("DOMContentLoaded",()=>t()):t(),this.isStandalone){console.log("📱 App đang chạy ở chế độ PWA Standalone.");return}n.addEventListener("beforeinstallprompt",a=>{a.preventDefault(),this.deferredInstallPrompt=a,console.log("📲 PWA beforeinstallprompt đã sẵn sàng."),t()}),n.addEventListener("appinstalled",()=>{console.log("🎉 PWA Tôi Đi Đâu Đó đã được cài đặt thành công!"),this.deferredInstallPrompt=null;const a=h.getElementById("btnPwaHeaderInstall");a&&(a.classList.add("hidden"),a.style.display="none");const r=h.getElementById("btnPwaMobileStickyInstall");r&&(r.classList.add("hidden"),r.style.display="none");const i=h.getElementById("btnPwaQuickSheetInstall");i&&i.classList.add("hidden")}),n.triggerPwaInstallPrompt=async()=>{if(e()){n.openIosPwaInstallModal();return}if(this.deferredInstallPrompt){this.deferredInstallPrompt.prompt();const{outcome:a}=await this.deferredInstallPrompt.userChoice;a==="accepted"&&(console.log("✅ Người dùng đồng ý cài đặt PWA."),typeof showToast=="function"&&showToast("🎉 Đang cài đặt Tôi Đi Đâu Đó về màn hình chính..."),n.SoiMayCompanion&&n.SoiMayCompanion.celebrate("Tuyệt vời! Tôi Đi Đâu Đó đã được thêm vào màn hình chính của bạn!")),this.deferredInstallPrompt=null;const r=h.getElementById("btnPwaHeaderInstall");r&&(r.classList.add("hidden"),r.style.display="none");const i=h.getElementById("btnPwaMobileStickyInstall");i&&(i.classList.add("hidden"),i.style.display="none");const l=h.getElementById("btnPwaQuickSheetInstall");l&&l.classList.add("hidden");return}typeof openMobileConnectModal=="function"?openMobileConnectModal():n.openIosPwaInstallModal()}}}n.MobileErgonomicsEngine=new o})(window,document),(function(n,h){"use strict";const o="study-studio-audio-offline-v1",s="saved_offline_audios_manifest";class e{constructor(){this.savedManifest=this.loadManifest(),this.isOnline=navigator.onLine!==!1,this.initListeners(),this.injectStyles(),console.log("📦 Offline Audio Manager initialized. Total offline tracks:",Object.keys(this.savedManifest).length)}loadManifest(){try{const a=localStorage.getItem(s);return a?JSON.parse(a):{}}catch{return{}}}saveManifest(){try{localStorage.setItem(s,JSON.stringify(this.savedManifest))}catch{}}injectStyles(){if(h.getElementById("offline-audio-styles"))return;const a=h.createElement("style");a.id="offline-audio-styles",a.textContent=`
                #offlineNetworkBanner {
                    position: fixed;
                    top: 12px;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 9999;
                    animation: slideDownToast 0.3s ease-out;
                }
                @keyframes slideDownToast {
                    from { transform: translate(-50%, -100%); opacity: 0; }
                    to { transform: translate(-50%, 0); opacity: 1; }
                }
            `,h.head.appendChild(a)}initListeners(){n.addEventListener("online",()=>{this.isOnline=!0,this.showNetworkToast(!0)}),n.addEventListener("offline",()=>{this.isOnline=!1,this.showNetworkToast(!1)})}showNetworkToast(a){const r=h.getElementById("offlineNetworkBanner");r&&r.remove();const i=h.createElement("div");i.id="offlineNetworkBanner",a?(i.className="px-4 py-2 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-xl flex items-center gap-2 border border-emerald-400/50",i.innerHTML=`
                    <span class="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                    <span>Đã khôi phục kết nối Internet! Đồng bộ tiến độ...</span>
                `):(i.className="px-4 py-2.5 rounded-2xl bg-amber-600 text-white font-bold text-xs shadow-xl flex items-center gap-2 border border-amber-400/50",i.innerHTML=`
                    <span>📶</span>
                    <span>Đang ở Chế độ Ngoại Tuyến (Offline). Các bài nghe đã tải vẫn hoạt động mượt mà!</span>
                `),h.body.appendChild(i),setTimeout(()=>i.remove(),4e3)}async isCached(a){if(!a)return!1;if(this.savedManifest[a])return!0;if(!("caches"in n))return!1;try{return!!await(await caches.open(o)).match(a)}catch{return!1}}async downloadAudio(a,r="Bài nghe TOEIC",i=null){if(!("caches"in n))return alert("Trình duyệt không hỗ trợ Cache ngoại tuyến."),!1;try{i&&i("Đang kết nối...");const l=await fetch(a);if(!l.ok)throw new Error(`HTTP ${l.status}`);return await(await caches.open(o)).put(a,l.clone()),this.savedManifest[a]={title:r,savedAt:new Date().toISOString(),size:l.headers.get("content-length")||0},this.saveManifest(),n.SoiMayCompanion&&n.SoiMayCompanion.celebrate(`Đã lưu ngoại tuyến: ${r} 🎧`),"vibrate"in navigator&&navigator.vibrate(20),!0}catch(l){return console.error("[OfflineAudioManager] Lỗi tải audio:",l),alert(`Không thể tải bài nghe: ${l.message}`),!1}}async removeAudio(a){if("caches"in n)try{return await(await caches.open(o)).delete(a),delete this.savedManifest[a],this.saveManifest(),!0}catch{return!1}}createDownloadButton(a,r,i){if(!i)return;const l=h.createElement("button");l.className="px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition active:scale-95 text-slate-700 dark:text-slate-200";const c=async()=>{await this.isCached(a)?(l.innerHTML='<i class="fa-solid fa-circle-check text-emerald-500"></i><span class="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">Đã lưu offline</span>',l.onclick=async u=>{u.stopPropagation(),confirm(`Bạn muốn xóa bài nghe "${r}" khỏi bộ nhớ ngoại tuyến?`)&&(await this.removeAudio(a),c())}):(l.innerHTML='<i class="fa-solid fa-cloud-arrow-down text-sky-500"></i><span class="text-[11px]">Tải offline</span>',l.onclick=async u=>{u.stopPropagation(),l.innerHTML='<i class="fa-solid fa-spinner fa-spin text-sky-500"></i><span class="text-[11px]">Đang tải...</span>',await this.downloadAudio(a,r),c()})};c(),i.appendChild(l)}}n.OfflineAudioManager=new e})(window,document),(function(n,h){"use strict";const o="soi_may_reminder_settings";class s{constructor(){this.settings=this.loadSettings(),this.checkTimer=null,this.init()}loadSettings(){try{const t=localStorage.getItem(o);return t?JSON.parse(t):{enabled:!0,reminderHour:20,reminderMinute:0,lastNotifiedDate:null}}catch{return{enabled:!0,reminderHour:20,reminderMinute:0,lastNotifiedDate:null}}}saveSettings(){try{localStorage.setItem(o,JSON.stringify(this.settings))}catch{}}async requestPermission(){if(!("Notification"in n))return"unsupported";if(Notification.permission==="granted")return"granted";try{const t=await Notification.requestPermission();return t==="granted"&&this.sendNotification("Thông báo Sói Mây đã sẵn sàng! 🐺","Sói Mây sẽ nhắc nhở bạn vào 20:00 mỗi tối để không bị đứt chuỗi Streak nhé!"),t}catch{return"denied"}}init(){this.checkSchedule(),this.checkTimer=setInterval(()=>this.checkSchedule(),300*1e3),console.log("⏰ Streak Reminder Engine initialized. Daily reminder at",`${this.settings.reminderHour}:00`)}checkSchedule(){if(!this.settings.enabled)return;const t=new Date,a=t.getHours(),r=t.toISOString().split("T")[0];if(this.settings.lastNotifiedDate!==r&&a>=this.settings.reminderHour){const i=n.state||{},l=i.studyMinutes||0,c=i.vocabLearned||0;if(l===0&&c===0){const d=i.streak||8;this.sendNotification(`Bảo toàn chuỗi Streak ${d} ngày! 🔥`,"Đăng ơi! Còn ít giờ nữa là qua ngày mới, vào lật nhanh 5 từ vựng cùng Sói Mây nhé! 🐺"),this.settings.lastNotifiedDate=r,this.saveSettings()}}}sendNotification(t,a){if("Notification"in n&&Notification.permission==="granted")try{const r=new Notification(t,{body:a,icon:"assets/vn/logo-vietnam-sm.webp?v=vn4",badge:"assets/vn/logo-vietnam-sm.webp?v=vn4",vibrate:[100,50,100],data:{url:n.location.origin}});r.onclick=()=>{n.focus(),typeof switchTab=="function"&&switchTab("hom-nay")}}catch{console.warn("[Reminder] ServiceWorker registration required for background push on this browser")}n.SoiMayCompanion&&n.SoiMayCompanion.encourage(a)}renderSettingsCard(t){t&&(t.innerHTML=`
                <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-xs">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center text-lg">
                                🔥
                            </div>
                            <div>
                                <h4 class="text-xs font-bold text-slate-900 dark:text-white">Nhắc học giữ Streak hàng ngày</h4>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400">Tự động báo giờ để duy trì chuỗi học mỗi ngày</p>
                            </div>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" id="streakReminderToggle" ${this.settings.enabled?"checked":""} class="sr-only peer" onchange="window.StreakReminderEngine.toggleEnabled(this.checked)">
                            <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                        </label>
                    </div>

                    <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                        <span class="text-slate-600 dark:text-slate-300 font-medium">Giờ thông báo mỗi tối:</span>
                        <select onchange="window.StreakReminderEngine.setHour(parseInt(this.value))" class="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-800 dark:text-slate-200">
                            <option value="19" ${this.settings.reminderHour===19?"selected":""}>19:00 (Sau bữa tối)</option>
                            <option value="20" ${this.settings.reminderHour===20?"selected":""}>20:00 (Giờ vàng học tập)</option>
                            <option value="21" ${this.settings.reminderHour===21?"selected":""}>21:00 (Trước khi ngủ)</option>
                            <option value="22" ${this.settings.reminderHour===22?"selected":""}>22:00 (Cú đêm)</option>
                        </select>
                    </div>

                    <button onclick="window.StreakReminderEngine.requestPermission()" class="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95">
                        <i class="fa-regular fa-bell text-xs text-blue-600"></i>
                        <span>Cho phép thông báo trên thiết bị này</span>
                    </button>
                </div>
            `)}toggleEnabled(t){this.settings.enabled=t,this.saveSettings(),t&&this.requestPermission()}setHour(t){this.settings.reminderHour=t,this.saveSettings()}}n.StreakReminderEngine=new s})(window,document),(function(n,h){"use strict";class o{constructor(){this.STORAGE_KEY_THEME="study_editorial_theme",this.STORAGE_KEY_FONT="study_font_mode",this._isEditorial=!1,this._isFontSerif=!1,this.init()}init(){try{const e=localStorage.getItem(this.STORAGE_KEY_THEME),t=localStorage.getItem(this.STORAGE_KEY_FONT);this._isEditorial=e==="true",this._isFontSerif=t==="ets",this._applyThemeClasses(),this._applyFontClasses(),h.readyState==="loading"?h.addEventListener("DOMContentLoaded",()=>this.syncUIControls()):this.syncUIControls()}catch(e){console.warn("[EditorialThemeManager] Lỗi khởi tạo:",e)}}setEditorial(e){this._isEditorial=!!e;try{localStorage.setItem(this.STORAGE_KEY_THEME,this._isEditorial?"true":"false")}catch{}this._applyThemeClasses(),this.syncUIControls();const t=this._isEditorial?"📜 Đã bật giao diện Giấy Tự Nhiên & Mực Trầm (Warm Sand)":"🎨 Đã quay lại giao diện tiêu chuẩn";return typeof n.showToast=="function"&&n.showToast(t),this._isEditorial}toggleEditorial(){return this.setEditorial(!this._isEditorial)}isEditorial(){return this._isEditorial}setFontSerif(e){this._isFontSerif=!!e;try{localStorage.setItem(this.STORAGE_KEY_FONT,this._isFontSerif?"ets":"inter")}catch{}this._applyFontClasses(),this.syncUIControls();const t=this._isFontSerif?"✒️ Đã chuyển sang phông đề thi ETS nguyên bản (EB Garamond / Times)":"🔤 Đã chuyển sang phông hiện đại chống mỏi mắt (Inter Sans-serif)";return typeof n.showToast=="function"&&n.showToast(t),this._isFontSerif}toggleFont(){return this.setFontSerif(!this._isFontSerif)}isFontSerif(){return this._isFontSerif}_applyThemeClasses(){const e=h.documentElement;this._isEditorial&&!e.classList.contains("dark")?e.classList.add("editorial"):e.classList.remove("editorial")}_applyFontClasses(){const e=h.documentElement;this._isFontSerif?(e.classList.add("font-ets"),e.classList.remove("font-inter")):(e.classList.remove("font-ets"),e.classList.add("font-inter"))}syncUIControls(){[h.getElementById("btnEditorialToggle"),h.getElementById("btnMobileEditorialToggle"),h.getElementById("btnFloatEditorialToggle")].forEach(a=>{a&&(a.setAttribute("aria-pressed",this._isEditorial?"true":"false"),this._isEditorial?(a.classList.add("editorial-active","ring-2","ring-amber-500/60"),a.setAttribute("title","Tắt chế độ Giấy Tự Nhiên Warm Sand")):(a.classList.remove("editorial-active","ring-2","ring-amber-500/60"),a.setAttribute("title","Bật chế độ Giấy Tự Nhiên & Mực Trầm (Warm Sand)")))}),[h.getElementById("btnFontToggle"),h.getElementById("btnMobileFontToggle"),h.getElementById("btnFloatFontToggle")].forEach(a=>{if(!a)return;a.setAttribute("aria-pressed",this._isFontSerif?"true":"false");const r=a.querySelector(".font-mode-label");r&&(r.textContent=this._isFontSerif?"Serif ETS":"Inter Sans"),this._isFontSerif?(a.classList.add("font-serif-active","ring-2","ring-indigo-500/60"),a.setAttribute("title","Đổi sang phông Inter Sans-serif")):(a.classList.remove("font-serif-active","ring-2","ring-indigo-500/60"),a.setAttribute("title","Đổi sang phông ETS Serif (EB Garamond)"))})}}n.EditorialThemeManager=new o})(window,document),(function(n,h){"use strict";class o{constructor(){this.audioCtx=null,this.isSoundEnabled=!0,this.masterVolume=.7;try{if(typeof n<"u"&&typeof n.localStorage<"u"&&n.localStorage!==null){const e=n.localStorage.getItem("web_audio_micro_sound_enabled");e!==null&&(this.isSoundEnabled=e!=="false");const t=n.localStorage.getItem("web_audio_micro_volume");t!==null&&(this.masterVolume=parseFloat(t)||.7)}}catch{}this.pomodoroInterval=null,this.pomodoroRemaining=1500,this.pomodoroTotal=1500,this.pomodoroMode="work",this.pomodoroIsRunning=!1,this.pomodoroAmbientType="lofi",this.pomodoroAmbientNodes=null,this._pomodoroOnTick=null,this._pomodoroOnComplete=null,this.examInterval=null,this.examRemaining=3600,this.examTotal=3600,this.examIsRunning=!1,this.examAmbientNodes=null,this._examOnCountdownTick=null,this._setupGestureUnlock()}getAudioContext(){if(!this.audioCtx)try{const e=typeof n<"u"&&(n.AudioContext||n.webkitAudioContext)||typeof global<"u"&&(global.AudioContext||global.webkitAudioContext);e&&(this.audioCtx=new e)}catch{this.audioCtx=null}if(this.audioCtx&&this.audioCtx.state==="suspended")try{this.audioCtx.resume().catch(()=>{})}catch{}return this.audioCtx}_setupGestureUnlock(){if(typeof n>"u"||typeof n.addEventListener!="function")return;const e=()=>{const t=this.getAudioContext();if(t&&t.state==="suspended")try{t.resume().catch(()=>{})}catch{}n.removeEventListener("click",e),n.removeEventListener("touchstart",e),n.removeEventListener("keydown",e)};n.addEventListener("click",e,{once:!0,passive:!0}),n.addEventListener("touchstart",e,{once:!0,passive:!0}),n.addEventListener("keydown",e,{once:!0,passive:!0})}setSoundEnabled(e){this.isSoundEnabled=!!e;try{typeof n<"u"&&n.localStorage&&n.localStorage.setItem("web_audio_micro_sound_enabled",this.isSoundEnabled?"true":"false")}catch{}return this.isSoundEnabled||this._stopAmbientAudio(),this.isSoundEnabled}toggleSound(){return this.setSoundEnabled(!this.isSoundEnabled)}setVolume(e){this.masterVolume=Math.max(0,Math.min(1,parseFloat(e)||.7));try{typeof n<"u"&&n.localStorage&&n.localStorage.setItem("web_audio_micro_volume",this.masterVolume.toString())}catch{}this.pomodoroAmbientNodes&&this.pomodoroAmbientNodes.masterGain&&this.audioCtx&&this.pomodoroAmbientNodes.masterGain.gain.setValueAtTime(this.masterVolume*.35,this.audioCtx.currentTime),this.examAmbientNodes&&this.examAmbientNodes.masterGain&&this.audioCtx&&this.examAmbientNodes.masterGain.gain.setValueAtTime(this.masterVolume*.28,this.audioCtx.currentTime)}playThud(){if(!this.isSoundEnabled)return;const e=this.getAudioContext();if(e)try{const t=e.currentTime,a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(160,t),a.frequency.exponentialRampToValueAtTime(70,t+.09);const i=.18*this.masterVolume;r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+.008),r.gain.exponentialRampToValueAtTime(1e-4,t+.09),a.connect(r),r.connect(e.destination),a.start(t),a.stop(t+.1)}catch(t){console.warn("playThud audio error:",t)}}playPop(){if(!this.isSoundEnabled)return;const e=this.getAudioContext();if(e)try{const t=e.currentTime,a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(600,t),a.frequency.exponentialRampToValueAtTime(950,t+.06);const i=.15*this.masterVolume;r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.06),a.connect(r),r.connect(e.destination),a.start(t),a.stop(t+.07)}catch(t){console.warn("playPop audio error:",t)}}playDing(){if(!this.isSoundEnabled)return;const e=this.getAudioContext();if(!e)return;const t=e.currentTime,a=e.createOscillator(),r=e.createGain(),i=e.createOscillator(),l=e.createGain();a.type="sine",a.frequency.setValueAtTime(1318.51,t),i.type="sine",i.frequency.setValueAtTime(2637.02,t);const c=.22*this.masterVolume;r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(c,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.4),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(c*.35,t+.005),l.gain.exponentialRampToValueAtTime(1e-4,t+.25),a.connect(r),i.connect(l),r.connect(e.destination),l.connect(e.destination),a.start(t),i.start(t),a.stop(t+.41),i.stop(t+.41)}playComboCheer(e=5){if(!this.isSoundEnabled)return;const t=this.getAudioContext();if(!t)return;const a=t.currentTime,r=[523.25,659.25,783.99,1046.5];e>=5&&(r.push(1318.51),r.push(1567.98)),r.forEach((i,l)=>{const c=a+l*.065,d=t.createOscillator(),u=t.createGain();d.type="triangle",d.frequency.setValueAtTime(i,c);const p=t.createOscillator(),f=t.createGain();p.frequency.setValueAtTime(6,c),f.gain.setValueAtTime(3.5,c),p.connect(d.frequency),p.start(c),p.stop(c+.45);const y=.16*this.masterVolume*(1-l*.08);u.gain.setValueAtTime(.001,c),u.gain.linearRampToValueAtTime(y,c+.01),u.gain.exponentialRampToValueAtTime(1e-4,c+.45),d.connect(u),u.connect(t.destination),d.start(c),d.stop(c+.46)})}fireConfetti(e={}){this.playComboCheer(6);const t=n.confetti||(typeof confetti=="function"?confetti:null);if(!t){console.info("🎉 Confetti: Record broken! (canvas-confetti library fallback)");return}const r=Object.assign({},{particleCount:80,spread:75,origin:{y:.65},colors:["#3157D5","#F2B84B","#10B981","#EC4899","#8B5CF6","#F59E0B"],ticks:240,zIndex:99999},e);t(Object.assign({},r,{particleCount:50,angle:60,origin:{x:.05,y:.75}})),t(Object.assign({},r,{particleCount:50,angle:120,origin:{x:.95,y:.75}})),setTimeout(()=>{t(Object.assign({},r,{particleCount:60,spread:100,origin:{x:.5,y:.55}}))},180)}startPomodoro(e="work",t=null,a=null,r=null){this.stopPomodoro(),this.pomodoroMode=e,typeof r=="number"&&r>0?this.pomodoroTotal=Math.round(r):this.pomodoroTotal=e==="break"?300:1500,this.pomodoroRemaining=this.pomodoroTotal,this.pomodoroIsRunning=!0,this._pomodoroOnTick=t,this._pomodoroOnComplete=a,this._startAmbientAudio(this.pomodoroAmbientType);const i=()=>{const l=this._formatSeconds(this.pomodoroRemaining);if(typeof this._pomodoroOnTick=="function"&&this._pomodoroOnTick({remainingSeconds:this.pomodoroRemaining,totalSeconds:this.pomodoroTotal,formattedTime:l,mode:this.pomodoroMode,isRunning:this.pomodoroIsRunning}),this.pomodoroRemaining<=0){if(this.stopPomodoro(),this.playSingingBowlChime(),typeof this._pomodoroOnComplete=="function"&&this._pomodoroOnComplete(),typeof n<"u"&&typeof n.showToast=="function"){const c=this.pomodoroMode==="work"?"⏰ Đã hoàn thành 25 phút Pomodoro! Đến giờ giải lao 5 phút rồi 🎉":"⚡ Hết giờ nghỉ 5 phút! Sẵn sàng cho chặng tiếp theo nhé! 🐺";n.showToast(c)}return}this.pomodoroRemaining--};i(),this.pomodoroInterval=setInterval(i,1e3)}addPomodoroSeconds(e){this.pomodoroRemaining=Math.max(0,this.pomodoroRemaining+e),this.pomodoroTotal=Math.max(this.pomodoroTotal,this.pomodoroRemaining);const t=this._formatSeconds(this.pomodoroRemaining);typeof this._pomodoroOnTick=="function"&&this._pomodoroOnTick({remainingSeconds:this.pomodoroRemaining,totalSeconds:this.pomodoroTotal,formattedTime:t,mode:this.pomodoroMode,isRunning:this.pomodoroIsRunning})}setPomodoroSeconds(e){this.pomodoroTotal=Math.max(10,Math.round(e)),this.pomodoroRemaining=this.pomodoroTotal;const t=this._formatSeconds(this.pomodoroRemaining);typeof this._pomodoroOnTick=="function"&&this._pomodoroOnTick({remainingSeconds:this.pomodoroRemaining,totalSeconds:this.pomodoroTotal,formattedTime:t,mode:this.pomodoroMode,isRunning:this.pomodoroIsRunning})}pausePomodoro(){this.pomodoroIsRunning=!1,this.pomodoroInterval&&(clearInterval(this.pomodoroInterval),this.pomodoroInterval=null),this._stopAmbientAudio()}resumePomodoro(e=null,t=null){if(this.pomodoroRemaining<=0)return;this.pomodoroInterval&&(clearInterval(this.pomodoroInterval),this.pomodoroInterval=null),typeof e=="function"&&(this._pomodoroOnTick=e),typeof t=="function"&&(this._pomodoroOnComplete=t),this.pomodoroIsRunning=!0,this._startAmbientAudio(this.pomodoroAmbientType);const a=()=>{const r=this._formatSeconds(this.pomodoroRemaining);if(typeof this._pomodoroOnTick=="function"&&this._pomodoroOnTick({remainingSeconds:this.pomodoroRemaining,totalSeconds:this.pomodoroTotal,formattedTime:r,mode:this.pomodoroMode,isRunning:this.pomodoroIsRunning}),this.pomodoroRemaining<=0){if(this.stopPomodoro(),this.playSingingBowlChime(),typeof this._pomodoroOnComplete=="function"&&this._pomodoroOnComplete(),typeof n<"u"&&typeof n.showToast=="function"){const i=this.pomodoroMode==="work"?"⏰ Đã hoàn thành 25 phút Pomodoro! Đến giờ giải lao 5 phút rồi 🎉":"⚡ Hết giờ nghỉ 5 phút! Sẵn sàng cho chặng tiếp theo nhé! 🐺";n.showToast(i)}return}this.pomodoroRemaining--};this.pomodoroInterval=setInterval(a,1e3)}stopPomodoro(){this.pomodoroIsRunning=!1,this.pomodoroInterval&&(clearInterval(this.pomodoroInterval),this.pomodoroInterval=null),this._stopAmbientAudio()}setAmbient(e){this.pomodoroAmbientType=e||"none",this.pomodoroIsRunning&&this._startAmbientAudio(this.pomodoroAmbientType)}getPomodoroState(){return{mode:this.pomodoroMode,remainingSeconds:this.pomodoroRemaining,totalSeconds:this.pomodoroTotal,formattedTime:this._formatSeconds(this.pomodoroRemaining),isRunning:this.pomodoroIsRunning,ambientType:this.pomodoroAmbientType}}startExamSoundscape(e=7200,t=null){this.stopExamSoundscape(),this.examTotal=e,this.examRemaining=e,this.examIsRunning=!0,this._examOnCountdownTick=t,this._startExamAtmosphereAudio();const a=()=>{const r=this.examRemaining<=300,i=this._formatSeconds(this.examRemaining);if(this._updateUrgentTimerUI(r),typeof this._examOnCountdownTick=="function"&&this._examOnCountdownTick({remainingSeconds:this.examRemaining,totalSeconds:this.examTotal,formattedTime:i,isUrgent:r}),this.examRemaining<=0){this.stopExamSoundscape(),this.playSingingBowlChime(),typeof n<"u"&&typeof n.showToast=="function"&&n.showToast("🛑 HẾT GIỜ LÀM BÀI THI! Đang lưu kết quả...");return}this.examRemaining--};a(),this.examInterval=setInterval(a,1e3)}pauseExamSoundscape(){this.examIsRunning=!1,this.examInterval&&(clearInterval(this.examInterval),this.examInterval=null),this._stopExamAtmosphereAudio()}resumeExamSoundscape(e=null){if(this.examRemaining<=0)return;this.examInterval&&(clearInterval(this.examInterval),this.examInterval=null),typeof e=="function"&&(this._examOnCountdownTick=e),this.examIsRunning=!0,this._startExamAtmosphereAudio();const t=()=>{const a=this.examRemaining<=300,r=this._formatSeconds(this.examRemaining);if(this._updateUrgentTimerUI(a),typeof this._examOnCountdownTick=="function"&&this._examOnCountdownTick({remainingSeconds:this.examRemaining,totalSeconds:this.examTotal,formattedTime:r,isUrgent:a}),this.examRemaining<=0){this.stopExamSoundscape(),this.playSingingBowlChime(),typeof n<"u"&&typeof n.showToast=="function"&&n.showToast("🛑 HẾT GIỜ LÀM BÀI THI! Đang lưu kết quả...");return}this.examRemaining--};this.examInterval=setInterval(t,1e3)}stopExamSoundscape(){this.examIsRunning=!1,this.examInterval&&(clearInterval(this.examInterval),this.examInterval=null),this._stopExamAtmosphereAudio(),this._updateUrgentTimerUI(!1)}_updateUrgentTimerUI(e){h.querySelectorAll("#trwTimer, #tlwTimer, .exam-countdown-display, #examCountdownBox").forEach(a=>{e?a.classList.add("exam-timer-urgency"):a.classList.remove("exam-timer-urgency")})}_startAmbientAudio(e){if(this._stopAmbientAudio(),!this.isSoundEnabled||e==="none")return;const t=this.getAudioContext();if(!t)return;const a=t.createGain();a.gain.setValueAtTime(1e-4,t.currentTime),a.gain.linearRampToValueAtTime(this.masterVolume*.28,t.currentTime+1.2),a.connect(t.destination),this.pomodoroAmbientNodes={masterGain:a,cleanup:[]},e==="lofi"?this._synthesizeLoFiBeat(t,a):e==="rain"?this._synthesizeGentleRain(t,a):e==="cafe"&&this._synthesizeQuietCafe(t,a)}_stopAmbientAudio(){if(this.pomodoroAmbientNodes){const e=this.pomodoroAmbientNodes;this.pomodoroAmbientNodes=null;try{const t=this.getAudioContext();t&&e.masterGain&&e.masterGain.gain.linearRampToValueAtTime(1e-4,t.currentTime+.4)}catch{}e&&e.cleanup&&e.cleanup.forEach(t=>{try{t()}catch{}})}}_synthesizeLoFiBeat(e,t){const a=e.sampleRate*2,r=e.createBuffer(1,a,e.sampleRate),i=r.getChannelData(0);for(let m=0;m<a;m++)Math.random()<.0035?i[m]=(Math.random()*2-1)*.6:i[m]=(Math.random()*2-1)*.03;const l=e.createBufferSource();l.buffer=r,l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1400,e.currentTime),c.Q.setValueAtTime(1.2,e.currentTime);const d=e.createGain();d.gain.setValueAtTime(.08,e.currentTime),l.connect(c),c.connect(d),d.connect(t),l.start();const u=[[293.66,349.23,440,523.25],[246.94,329.63,392,523.25],[261.63,329.63,392,493.88],[220,261.63,329.63,440]];let p=0;const f=()=>{if(!this.pomodoroAmbientNodes)return;const m=e.currentTime,b=u[p%u.length];p++,b.forEach(g=>{const x=e.createOscillator(),v=e.createGain(),k=e.createBiquadFilter();x.type="sine",x.frequency.setValueAtTime(g,m),k.type="lowpass",k.frequency.setValueAtTime(650,m),v.gain.setValueAtTime(1e-4,m),v.gain.linearRampToValueAtTime(.04,m+.3),v.gain.exponentialRampToValueAtTime(1e-4,m+3.8),x.connect(k),k.connect(v),v.connect(t),x.start(m),x.stop(m+4)})};f();const y=setInterval(f,4e3);this.pomodoroAmbientNodes.cleanup.push(()=>{clearInterval(y);try{l.stop()}catch{}})}_synthesizeGentleRain(e,t){const a=e.sampleRate*2,r=e.createBuffer(1,a,e.sampleRate),i=r.getChannelData(0);let l=0,c=0,d=0,u=0,p=0,f=0,y=0;for(let x=0;x<a;x++){const v=Math.random()*2-1;l=.99886*l+v*.0555179,c=.99332*c+v*.0750759,d=.969*d+v*.153852,u=.8665*u+v*.3104856,p=.55*p+v*.5329522,f=-.7616*f-v*.016898,i[x]=(l+c+d+u+p+f+y+v*.5362)*.08,y=v*.115926}const m=e.createBufferSource();m.buffer=r,m.loop=!0;const b=e.createBiquadFilter();b.type="lowpass",b.frequency.setValueAtTime(950,e.currentTime),m.connect(b),b.connect(t),m.start();const g=setInterval(()=>{if(!this.pomodoroAmbientNodes)return;const x=e.currentTime,v=e.createOscillator(),k=e.createGain(),S=1200+Math.random()*800;v.type="sine",v.frequency.setValueAtTime(S,x),v.frequency.exponentialRampToValueAtTime(S*.6,x+.04),k.gain.setValueAtTime(.02,x),k.gain.exponentialRampToValueAtTime(1e-4,x+.04),v.connect(k),k.connect(t),v.start(x),v.stop(x+.05)},350);this.pomodoroAmbientNodes.cleanup.push(()=>{clearInterval(g);try{m.stop()}catch{}})}_synthesizeQuietCafe(e,t){const a=e.sampleRate*2,r=e.createBuffer(1,a,e.sampleRate),i=r.getChannelData(0);for(let p=0;p<a;p++)i[p]=(Math.random()*2-1)*.12;const l=e.createBufferSource();l.buffer=r,l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(260,e.currentTime),c.Q.setValueAtTime(.8,e.currentTime),l.connect(c),c.connect(t),l.start();const d=()=>{if(!this.pomodoroAmbientNodes)return;const p=3500+Math.random()*4e3;u=setTimeout(()=>{if(!this.pomodoroAmbientNodes)return;const f=e.currentTime,y=e.createOscillator(),m=e.createGain();y.type="sine",y.frequency.setValueAtTime(2850+Math.random()*600,f),m.gain.setValueAtTime(.025,f),m.gain.exponentialRampToValueAtTime(1e-4,f+.12),y.connect(m),m.connect(t),y.start(f),y.stop(f+.13),d()},p)};let u=null;d(),this.pomodoroAmbientNodes.cleanup.push(()=>{u&&clearTimeout(u);try{l.stop()}catch{}})}_startExamAtmosphereAudio(){if(this._stopExamAtmosphereAudio(),!this.isSoundEnabled)return;const e=this.getAudioContext();if(!e)return;const t=e.createGain();t.gain.setValueAtTime(1e-4,e.currentTime),t.gain.linearRampToValueAtTime(this.masterVolume*.22,e.currentTime+1),t.connect(e.destination);const a=e.createOscillator(),r=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(60,e.currentTime);const i=e.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(140,e.currentTime);const l=e.createOscillator(),c=e.createGain();l.frequency.setValueAtTime(.45,e.currentTime),c.gain.setValueAtTime(.03,e.currentTime),l.connect(r.gain),r.gain.setValueAtTime(.06,e.currentTime),a.connect(i),i.connect(r),r.connect(t),a.start(),l.start();const d=setInterval(()=>{if(!this.examAmbientNodes)return;const u=e.currentTime,p=e.sampleRate*.35,f=e.createBuffer(1,p,e.sampleRate),y=f.getChannelData(0);for(let x=0;x<p;x++)y[x]=(Math.random()*2-1)*.08;const m=e.createBufferSource();m.buffer=f;const b=e.createBiquadFilter();b.type="highpass",b.frequency.setValueAtTime(2200,u);const g=e.createGain();g.gain.setValueAtTime(.015,u),g.gain.exponentialRampToValueAtTime(1e-4,u+.32),m.connect(b),b.connect(g),g.connect(t),m.start(u),m.stop(u+.35)},12e3);this.examAmbientNodes={masterGain:t,cleanup:[()=>{clearInterval(d);try{a.stop(),l.stop()}catch{}}]}}_stopExamAtmosphereAudio(){if(this.examAmbientNodes){const e=this.examAmbientNodes;this.examAmbientNodes=null;try{const t=this.getAudioContext();t&&e.masterGain&&e.masterGain.gain.linearRampToValueAtTime(1e-4,t.currentTime+.3)}catch{}e&&e.cleanup&&e.cleanup.forEach(t=>{try{t()}catch{}})}}playSingingBowlChime(){if(!this.isSoundEnabled)return;const e=this.getAudioContext();if(!e)return;const t=e.currentTime;[432,864].forEach((a,r)=>{const i=e.createOscillator(),l=e.createGain();i.type="sine",i.frequency.setValueAtTime(a,t);const c=.2*this.masterVolume/(r+1);l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(c,t+.05),l.gain.exponentialRampToValueAtTime(1e-4,t+3.2),i.connect(l),l.connect(e.destination),i.start(t),i.stop(t+3.25)})}_formatSeconds(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/60),a=Math.floor(e%60);return`${t<10?"0":""}${t}:${a<10?"0":""}${a}`}}n.WebAudioMicroEngine=new o})(window,document),typeof module<"u"&&module.exports&&(module.exports={WebAudioMicroEngine:window.WebAudioMicroEngine}),(function(n,h){"use strict";class o{constructor(){this.STORAGE_KEY="toeic_app_tour_completed",this.currentStep=0,this.isActive=!1,this.steps=[{title:"Bảng Màu Giấy Tự Nhiên & Phông ETS",targetSelector:"#studyEnvironmentControls, #btnEditorialToggle, #btnFontToggle",fallbackSelector:"#sanhTopHeaderBar",content:"Chuyển đổi giao diện <b>Giấy Cát Ấm (Warm Sand)</b> triệt tiêu ánh sáng xanh, cùng phông thi <b>ETS Serif (EB Garamond)</b> chân thực.",mascotText:"Chào bạn! Cùng Sói Mây khám phá bảo bối tăng tốc điểm số nhé! 🐺✨",placement:"bottom"},{title:"Lộ Trình S-Curve 6 Chặng Cá Nhân Hóa",targetSelector:"#nav-lo-trinh, #sidebarNav, #sidebarContainer",fallbackSelector:"#sidebarContainer",content:"Hệ thống tự động phân bổ bài học từng ngày theo <b>S-Curve 6 chặng</b>, bám sát bộ đề thi chuẩn ETS 2026.",mascotText:"Mỗi ngày hoàn thành 1 viên nang là chắc suất tăng điểm! 📈",placement:"right"},{title:"Trạm Luyện Đề & Bài Học Trọng Tâm",targetSelector:"#heroActionCardContainer, #heroPrimaryCtaBtn",fallbackSelector:"#heroActionCardContainer",content:"Trải nghiệm giao diện thi thực chiến: Luyện nghe song ngữ, đọc hiểu Part 7 và bôi đen bất kỳ từ nào để <b>tra từ điển tức thì</b>.",mascotText:"Không bao giờ phải chuyển tab làm ngắt mạch tư duy! 💡",placement:"bottom"},{title:"Bộ Công Cụ Luyện Thi Siêu Tốc 2026",targetSelector:"#quickStudyToolsContainer, #nav-tu-vung",fallbackSelector:"#heroActionCardContainer",content:"Học nhanh với <b>Flashcard 3D vuốt Tinder FSRS v5</b>, Trạm 180s, Cheat Sheet 1 trang và Tài liệu thực chiến Part 6-7.",mascotText:"Ôn tập từ vựng chuẩn 80/20 với thuật toán giãn cách thông minh! 🗂️",placement:"top"},{title:"Đồng Hồ Pomodoro & Âm Nền Tập Trung",targetSelector:"#btnQuickPomodoroLaunch, #tourTargetPomodoro",fallbackSelector:"#sanhTopHeaderBar",content:"Tùy chỉnh thời gian học sâu 25 phút, tích hợp 3 kênh âm nền: Lo-fi thư giãn, Tiếng mưa hiên nhà và Quán cà phê yên tĩnh.",mascotText:"Tập trung sâu kết hợp âm nền giúp não bộ nhớ từ vựng lâu gấp 3 lần! 🎧",placement:"bottom"}],this._bindKeyboardEvents()}start(e=!1){if(!e&&this.isCompleted()){console.log("AppTourGuide: Đã hoàn thành trước đó.");return}this.currentStep=0,this.isActive=!0,this._createTourDOM(),this._showStep(this.currentStep),n.WebAudioMicroEngine&&n.WebAudioMicroEngine.playDing()}isCompleted(){try{return localStorage.getItem(this.STORAGE_KEY)==="true"}catch{return!1}}reset(){try{localStorage.removeItem(this.STORAGE_KEY)}catch{}this.currentStep=0,typeof n.showToast=="function"&&n.showToast("Đã đặt lại Tour Hướng Dẫn! Sẵn sàng khởi động lại.")}next(){this.isActive&&(this.currentStep<this.steps.length-1?(this.currentStep++,this._showStep(this.currentStep),n.WebAudioMicroEngine&&n.WebAudioMicroEngine.playDing()):this.end(!0))}prev(){this.isActive&&this.currentStep>0&&(this.currentStep--,this._showStep(this.currentStep))}goToStep(e){this.isActive&&e>=0&&e<this.steps.length&&(this.currentStep=e,this._showStep(this.currentStep))}end(e=!0){if(this.isActive=!1,e){try{localStorage.setItem(this.STORAGE_KEY,"true")}catch{}n.WebAudioMicroEngine&&n.WebAudioMicroEngine.fireConfetti(),typeof n.showToast=="function"&&n.showToast("🎉 Chúc mừng bạn đã hoàn thành Tour làm quen ứng dụng!")}this._removeTourDOM()}_createTourDOM(){this._removeTourDOM();const e=h.createElement("div");e.id="appTourGuideRoot",e.className="fixed inset-0 pointer-events-auto transition-opacity duration-300",e.style.cssText="position: fixed !important; inset: 0 !important; z-index: 9999990 !important; pointer-events: auto !important;",e.innerHTML=`
                <!-- Dark SVG Spotlight Mask -->
                <svg id="tourGuideSvgMask" class="fixed inset-0 w-full h-full pointer-events-none" style="z-index: 9999991 !important;">
                    <defs>
                        <mask id="tourSpotlightHole">
                            <rect width="100%" height="100%" fill="white" />
                            <rect id="tourCutoutRect" x="0" y="0" width="0" height="0" rx="16" fill="black" />
                        </mask>
                    </defs>
                    <rect width="100%" height="100%" fill="rgba(15, 23, 42, 0.78)" mask="url(#tourSpotlightHole)" style="pointer-events: auto; cursor: pointer;" onclick="window.AppTourGuide && window.AppTourGuide.end(false)" title="Bấm ra ngoài để đóng hướng dẫn" />
                </svg>

                <!-- Glowing Highlight Ring around target -->
                <div id="tourHighlightRing" class="fixed pointer-events-none rounded-2xl ring-4 ring-amber-400/80 shadow-[0_0_25px_rgba(251,191,36,0.5)] transition-all duration-300" style="z-index: 9999992 !important; display: none;"></div>

                <!-- Floating Popover Card -->
                <div id="tourPopoverCard" class="fixed w-[92vw] max-w-[420px] bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 transition-all duration-300" style="z-index: 9999999 !important; display: none;">
                    <!-- Card Header -->
                    <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div class="flex items-center gap-2.5">
                            <div class="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 font-extrabold text-xs flex items-center justify-center border border-amber-200/80 dark:border-amber-900/50">
                                <span id="tourStepIndicator">1/5</span>
                            </div>
                            <h3 id="tourStepTitle" class="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">...</h3>
                        </div>
                        <button onclick="window.AppTourGuide && window.AppTourGuide.end(false)" class="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition cursor-pointer" aria-label="Bỏ qua tour">
                            <i class="fa-solid fa-xmark text-xs"></i>
                        </button>
                    </div>

                    <!-- Mascot Advice Box -->
                    <div class="my-3 p-3 rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-900/40 flex items-start gap-2.5">
                        <div class="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shrink-0 text-base">
                            🐺
                        </div>
                        <p id="tourMascotText" class="text-xs font-semibold text-amber-950 dark:text-amber-200 leading-snug">...</p>
                    </div>

                    <!-- Step Detailed Content -->
                    <div id="tourStepContent" class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">...</div>

                    <!-- Navigation Footer -->
                    <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button id="tourPrevBtn" onclick="window.AppTourGuide && window.AppTourGuide.prev()" class="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer">
                            Quay lại
                        </button>
                        <div class="flex items-center gap-2">
                            <button onclick="window.AppTourGuide && window.AppTourGuide.end(false)" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-600 transition cursor-pointer">
                                Bỏ qua
                            </button>
                            <button id="tourNextBtn" onclick="window.AppTourGuide && window.AppTourGuide.next()" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition cursor-pointer">
                                Tiếp theo ➔
                            </button>
                        </div>
                    </div>
                </div>
            `,h.body.appendChild(e),this._resizeHandler=()=>{this.isActive&&this._showStep(this.currentStep)},typeof n<"u"&&typeof n.addEventListener=="function"&&n.addEventListener("resize",this._resizeHandler,{passive:!0})}_removeTourDOM(){const e=h.getElementById("appTourGuideRoot");e&&typeof e.remove=="function"&&e.remove(),this._resizeHandler&&(typeof n<"u"&&typeof n.removeEventListener=="function"&&n.removeEventListener("resize",this._resizeHandler),this._resizeHandler=null)}_showStep(e){const t=this.steps[e];if(!t)return;let a=null;const r=t.targetSelector.split(",").map(i=>i.trim());for(const i of r){const l=h.querySelector(i);if(l&&l.offsetParent!==null){a=l;break}}!a&&t.fallbackSelector&&(a=h.querySelector(t.fallbackSelector)),a&&a.scrollIntoView({behavior:"smooth",block:"center",inline:"center"}),setTimeout(()=>{this._renderSpotlight(a,t,e)},150)}_renderSpotlight(e,t,a){if(!this.isActive)return;const r=h.getElementById("tourCutoutRect"),i=h.getElementById("tourHighlightRing"),l=h.getElementById("tourPopoverCard");if(!r||!i||!l)return;let c={left:n.innerWidth/2-150,top:n.innerHeight/2-100,width:300,height:200};if(e){const x=e.getBoundingClientRect(),v=8;c={left:Math.max(8,x.left-v),top:Math.max(8,x.top-v),width:x.width+v*2,height:x.height+v*2}}r.setAttribute("x",c.left),r.setAttribute("y",c.top),r.setAttribute("width",c.width),r.setAttribute("height",c.height),r.setAttribute("rx","18"),i.style.display="block",i.style.left=`${c.left}px`,i.style.top=`${c.top}px`,i.style.width=`${c.width}px`,i.style.height=`${c.height}px`,h.getElementById("tourStepIndicator").textContent=`${a+1}/${this.steps.length}`,h.getElementById("tourStepTitle").textContent=t.title,h.getElementById("tourMascotText").textContent=t.mascotText,h.getElementById("tourStepContent").innerHTML=t.content;const d=h.getElementById("tourPrevBtn"),u=h.getElementById("tourNextBtn");a===0?d.style.visibility="hidden":d.style.visibility="visible",a===this.steps.length-1?(u.innerHTML="Bắt đầu học ngay 🚀",u.className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-extrabold shadow-md shadow-emerald-500/20 active:scale-95 transition cursor-pointer"):(u.innerHTML="Tiếp theo ➔",u.className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition cursor-pointer"),l.style.display="block",l.style.zIndex="9999999";const p=Math.min(n.innerWidth-32,420),f=l.offsetHeight||260,y=t.placement||"bottom";let m=16,b=20;y==="right"?(m=c.left+c.width+16,b=c.top+c.height/2-f/2,m+p>n.innerWidth-16&&(m=Math.max(16,c.left+c.width/2-p/2),b=c.top+c.height+16)):y==="left"?(m=c.left-p-16,b=c.top+c.height/2-f/2,m<16&&(m=Math.max(16,c.left+c.width/2-p/2),b=c.top+c.height+16)):y==="top"?(m=c.left+c.width/2-p/2,b=c.top-f-16,b<20&&(b=c.top+c.height+16)):(m=c.left+c.width/2-p/2,b=c.top+c.height+16),m=Math.max(16,Math.min(n.innerWidth-p-16,m)),b=Math.max(20,Math.min(n.innerHeight-f-20,b));const g=h.getElementById("sanhTopHeaderBar");if(g&&y==="bottom"){const x=g.getBoundingClientRect();c.top<=x.bottom&&b<x.bottom+12&&(b=x.bottom+14)}l.style.left=`${m}px`,l.style.top=`${b}px`}_bindKeyboardEvents(){typeof n>"u"||typeof n.addEventListener!="function"||n.addEventListener("keydown",e=>{this.isActive&&(e.key==="ArrowRight"||e.key==="Enter"?this.next():e.key==="ArrowLeft"?this.prev():e.key==="Escape"&&this.end(!1))})}}n.AppTourGuide=new o})(window,document),(function(n,h){typeof define=="function"&&define.amd?define([],h):typeof module=="object"&&module.exports?module.exports=h():n.FSRS5Engine=h()})(typeof self<"u"?self:this,function(){"use strict";const n=[.40255,1.18385,3.173,15.69105,7.1949,.5345,1.4604,.0046,1.54575,.1192,1.01925,1.9395,.11,.29605,.22695,.2315,2.9898,.51655,.6621];class h{constructor(s){this.w=Array.isArray(s)&&s.length===19?s.slice():n.slice()}clamp(s,e,t){return isNaN(s)||s===null||s===void 0?e:Math.min(t,Math.max(e,s))}initStability(s){const e=Math.min(4,Math.max(1,Math.round(Number(s)||3)));return this.w[e-1]}initDifficulty(s){const e=Math.min(4,Math.max(1,Math.round(Number(s)||3))),t=this.w[4]-Math.exp(this.w[5]*(e-1))+1;return this.clamp(t,1,10)}initCard(s="card_unknown",e=3){const t=this.initDifficulty(e),a=this.initStability(e),r=Date.now(),i=Math.max(1,Math.round(a));return{cardId:String(s),difficulty:Number(t.toFixed(2)),stability:Number(a.toFixed(2)),retrievability:1,reps:0,lapses:0,lastReview:r,intervalDays:i,nextReview:r+i*864e5}}retrievability(s,e){const t=Math.max(0,Number(s)||0);if(t===0)return 1;const a=Math.max(.1,Number(e)||.1),r=19*t/(9*a),i=Math.pow(1+r,-.5);return isNaN(i)||!isFinite(i)?1e-4:Math.min(1,Math.max(1e-4,i))}calcInterval(s,e=.9){const t=typeof s=="number"&&!isNaN(s)&&isFinite(s)?Math.max(.1,s):.1;let a=typeof e=="number"&&!isNaN(e)&&isFinite(e)&&e>0&&e<1?e:.9;if(a=Math.max(.01,Math.min(.99,a)),Math.abs(a-.9)<1e-6)return Math.max(1,Math.round(t));const r=19/9,l=t/r*(Math.pow(a,-1/.5)-1);return isNaN(l)||!isFinite(l)?Math.max(1,Math.round(t)):Math.max(1,Math.round(l))}sanitizeCard(s){if(!s||typeof s!="object")return this.initCard("repaired_card");const e=s.cardId||"repaired_card",t=typeof s.difficulty=="number"&&!isNaN(s.difficulty)&&isFinite(s.difficulty)?this.clamp(s.difficulty,1,10):4.5,a=typeof s.stability=="number"&&!isNaN(s.stability)&&isFinite(s.stability)?Math.max(.1,Math.min(36500,s.stability)):3.17,r=Math.max(0,parseInt(s.reps,10)||0),i=Math.max(0,parseInt(s.lapses,10)||0),l=Number(s.lastReview)||Date.now();return{cardId:e,difficulty:t,stability:a,retrievability:typeof s.retrievability=="number"?s.retrievability:1,reps:r,lapses:i,lastReview:l,intervalDays:s.intervalDays||Math.max(1,Math.round(a)),nextReview:s.nextReview||l+Math.max(1,Math.round(a))*864e5}}rateCard(s,e,t){const a=this.sanitizeCard(s),r=this.clamp(Math.round(Number(e)||3),1,4);let i=t;i==null||isNaN(i)?a.lastReview?i=Math.max(0,(Date.now()-a.lastReview)/864e5):i=1:i=Math.max(0,Number(i));const l=a.difficulty,c=a.stability,d=this.retrievability(i,c),u=this.w[4]-Math.exp(this.w[5]*2)+1,p=this.w[7]*u+(1-this.w[7])*(l-this.w[6]*(r-3)),f=this.clamp(p,1,10);let y;if(r===1){const v=this.w[11]*Math.pow(l,-this.w[12])*(Math.pow(c+1,this.w[13])-1)*Math.exp(this.w[14]*(1-d));y=Math.max(.1,Math.min(c,v))}else{let v=1;r===2&&(v=this.w[15]),r===4&&(v=this.w[16]);const k=c*(1+Math.exp(this.w[8])*(11-l)*Math.pow(c,-this.w[9])*(Math.exp(this.w[10]*(1-d))-1)*v);y=Math.max(.1,k)}const m=Math.max(1,Math.round(y)),b=Date.now(),g=b+m*864e5,x=this.retrievability(m,y);return{cardId:a.cardId,difficulty:Number(f.toFixed(2)),stability:Number(y.toFixed(2)),retrievability:Number(x.toFixed(4)),reps:a.reps+1,lapses:r===1?a.lapses+1:a.lapses,lastReview:b,intervalDays:m,nextReview:g}}getDueCards(s,e=20){if(!Array.isArray(s))return[];const t=Date.now();return s.filter(a=>a&&(Number(a.nextReview)||0)<=t).sort((a,r)=>(Number(a.nextReview)||0)-(Number(r.nextReview)||0)).slice(0,e)}getTrackStorageKey(s="toeic"){const e=String(s||"toeic").trim().toLowerCase(),t=e==="thpt"?"thpt_fsrs_deck":e==="cefr"?"cefr_fsrs_deck":"toeic_fsrs_deck";if(typeof window<"u"&&window.ScopedStorage&&typeof window.ScopedStorage.getKey=="function")try{return window.ScopedStorage.getKey(t)}catch{}return t}saveTrackCard(s,e="toeic"){return this.saveCardToStorage(s,this.getTrackStorageKey(e))}getTrackCards(s="toeic"){return this.getCardsFromStorage(this.getTrackStorageKey(s))}getTrackDueCards(s="toeic",e=20){return this.getDueCards(this.getTrackCards(s),e)}rateTrackCard(s,e,t="toeic",a={}){const r=String(s||"").trim();if(!r)return null;const i=this.getTrackStorageKey(t);let l=null;try{if(typeof localStorage<"u"){const p=JSON.parse(localStorage.getItem(i)||"{}");p&&p[r]&&(l=p[r])}}catch{}const c=this.rateCard(l||this.initCard(r),e),d=Number(e)===1,u=Object.assign({},l||{},c,a||{},{cardId:r,track:String(t||"toeic").trim().toLowerCase(),...d?{intervalDays:0,nextReview:Date.now()}:{}});return this.saveCardToStorage(u,i),u}saveCardToStorage(s,e="toeic_fsrs_deck"){try{if(typeof localStorage>"u")return!1;const t=JSON.parse(localStorage.getItem(e)||"{}");return t[s.cardId]=s,localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}getCardsFromStorage(s="toeic_fsrs_deck"){try{if(typeof localStorage>"u")return[];const e=JSON.parse(localStorage.getItem(s)||"{}");return Object.values(e)}catch{return[]}}}return h.DEFAULT_WEIGHTS=n,h.defaultInstance=new h,h.initCard=(...o)=>h.defaultInstance.initCard(...o),h.rateCard=(...o)=>h.defaultInstance.rateCard(...o),h.retrievability=(...o)=>h.defaultInstance.retrievability(...o),h.getDueCards=(...o)=>h.defaultInstance.getDueCards(...o),h.calcInterval=(o,s)=>s===0?1/0:h.defaultInstance.calcInterval(o,s),h.getTrackStorageKey=(...o)=>h.defaultInstance.getTrackStorageKey(...o),h.saveTrackCard=(...o)=>h.defaultInstance.saveTrackCard(...o),h.getTrackCards=(...o)=>h.defaultInstance.getTrackCards(...o),h.getTrackDueCards=(...o)=>h.defaultInstance.getTrackDueCards(...o),h.rateTrackCard=(...o)=>h.defaultInstance.rateTrackCard(...o),h}),(function(n){"use strict";function h(){if(document.getElementById("rankAvatarFramesStyles"))return;const s=document.createElement("style");s.id="rankAvatarFramesStyles",s.textContent=`
            /* BRONZE PULSE */
            @keyframes bronzeBreathe {
                0%, 100% { transform: scale(1); filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.4)); }
                50% { transform: scale(1.02); filter: drop-shadow(0 0 14px rgba(245, 158, 11, 0.75)); }
            }
            .anim-bronze-breathe {
                animation: bronzeBreathe 3.5s ease-in-out infinite;
                transform-origin: center;
            }

            /* SILVER GEARS & PULSE */
            @keyframes silverPulse {
                0%, 100% { filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.45)); }
                50% { filter: drop-shadow(0 0 20px rgba(56, 189, 248, 0.85)) drop-shadow(0 0 28px rgba(203, 213, 225, 0.5)); }
            }
            .anim-silver-pulse {
                animation: silverPulse 3.2s ease-in-out infinite;
            }

            /* SILVER GEARS SPIN */
            @keyframes gearSpinCw {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            @keyframes gearSpinCcw {
                from { transform: rotate(0deg); }
                to { transform: rotate(-360deg); }
            }
            .anim-gear-cw {
                animation: gearSpinCw 12s linear infinite;
                transform-origin: 28px 100px;
            }
            .anim-gear-ccw {
                animation: gearSpinCcw 12s linear infinite;
                transform-origin: 172px 100px;
            }

            /* GOLD SOLAR PULSE */
            @keyframes solarGlowPulse {
                0%, 100% { filter: drop-shadow(0 0 10px rgba(245, 158, 11, 0.5)) drop-shadow(0 0 20px rgba(234, 88, 12, 0.25)); }
                50% { filter: drop-shadow(0 0 24px rgba(251, 191, 36, 0.9)) drop-shadow(0 0 35px rgba(245, 158, 11, 0.6)); }
            }
            .anim-gold-pulse {
                animation: solarGlowPulse 2.8s ease-in-out infinite;
            }

            /* PLATINUM TIDAL WAVE */
            @keyframes tidalWaveShimmer {
                0%, 100% { filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.6)); }
                50% { filter: drop-shadow(0 0 22px rgba(14, 165, 233, 0.95)) drop-shadow(0 0 32px rgba(56, 189, 248, 0.5)); }
            }
            .anim-tidal-shimmer {
                animation: tidalWaveShimmer 2.6s ease-in-out infinite;
            }

            /* DIAMOND FROST: SNOWFLAKES & AURORA SHIMMER */
            @keyframes snowFlutter1 {
                0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
                20% { opacity: 0.9; }
                80% { opacity: 0.9; }
                100% { transform: translate(-10px, 35px) rotate(180deg); opacity: 0; }
            }
            @keyframes snowFlutter2 {
                0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
                25% { opacity: 1; }
                75% { opacity: 1; }
                100% { transform: translate(12px, 40px) rotate(-160deg); opacity: 0; }
            }
            @keyframes snowFlutter3 {
                0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
                30% { opacity: 0.85; }
                70% { opacity: 0.85; }
                100% { transform: translate(-6px, 32px) rotate(120deg); opacity: 0; }
            }
            .anim-snow-1 { animation: snowFlutter1 3.2s ease-in-out infinite; }
            .anim-snow-2 { animation: snowFlutter2 4.0s ease-in-out infinite 1.2s; }
            .anim-snow-3 { animation: snowFlutter3 3.6s ease-in-out infinite 0.6s; }

            @keyframes auroraGlow {
                0% { filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.7)) hue-rotate(0deg); }
                50% { filter: drop-shadow(0 0 25px rgba(168, 85, 247, 0.85)) hue-rotate(140deg); }
                100% { filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.7)) hue-rotate(360deg); }
            }
            .anim-aurora-glow {
                animation: auroraGlow 5.5s linear infinite;
            }

            /* LEGEND COSMIC DRAGON */
            @keyframes nebulaSpin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            .anim-nebula-spin {
                animation: nebulaSpin 18s linear infinite;
                transform-origin: 100px 100px;
            }
            @keyframes dragonFlamePulse {
                0%, 100% { filter: drop-shadow(0 0 14px rgba(239, 68, 68, 0.6)) drop-shadow(0 0 28px rgba(245, 158, 11, 0.4)); }
                50% { filter: drop-shadow(0 0 32px rgba(239, 68, 68, 0.95)) drop-shadow(0 0 50px rgba(251, 191, 36, 0.75)); }
            }
            .anim-dragon-flame {
                animation: dragonFlamePulse 2.4s ease-in-out infinite;
            }
        `,document.head.appendChild(s)}const o={RANKS:{bronze:{id:"bronze",name:"Chiến Binh Giác Đấu",elo:"0 - 999",score:"350+",tier:"I",color:"#f59e0b"},silver:{id:"silver",name:"Hiệp Sĩ Cơ Khí",elo:"1000 - 1499",score:"450+",tier:"II",color:"#38bdf8"},gold:{id:"gold",name:"Hoàng Gia Thái Dương",elo:"1500 - 1999",score:"600+",tier:"III",color:"#fbbf24"},platinum:{id:"platinum",name:"Lãnh Chúa Sóng Thần",elo:"2000 - 2499",score:"750+",tier:"IV",color:"#06b6d4"},diamond:{id:"diamond",name:"Băng Long Cực Quang",elo:"2500 - 2999",score:"850+",tier:"V",color:"#a855f7"},legend:{id:"legend",name:"Chúa Tể Hỏa Long",elo:"3000+",score:"950+",tier:"VI",color:"#ef4444"}},normalizeRank(s){if(!s)return"bronze";const e=String(s).toLowerCase().trim();return e.includes("huyen")||e.includes("legend")||e.includes("hoa long")?"legend":e.includes("kim cuong")||e.includes("diamond")||e.includes("bang long")?"diamond":e.includes("bach kim")||e.includes("platinum")||e.includes("song than")?"platinum":e.includes("vang")||e.includes("gold")||e.includes("thai duong")?"gold":e.includes("bac")||e.includes("silver")||e.includes("co khi")?"silver":"bronze"},getUserActiveRank(s){if(s&&s.rankTier)return this.normalizeRank(s.rankTier);if(s&&s.equippedRankFrame)return this.normalizeRank(s.equippedRankFrame);const e=s?.elo||s?.diagnosticResults?.estimatedTotal||0;return e>=3e3?"legend":e>=2500?"diamond":e>=2e3?"platinum":e>=1500||s?.targetScore>=600?"gold":e>=1e3||s?.targetScore>=450?"silver":"bronze"},getSvg(s,e,t={}){h();const a=this.normalizeRank(s),r=t.size||200,i="rf_"+Math.random().toString(36).substr(2,9),l=e||"/assets/vn/logo-vietnam-sm.webp?v=vn4",c=`
                <clipPath id="clipCircle_${i}">
                    <circle cx="100" cy="100" r="44"/>
                </clipPath>
            `,d=l&&(l.startsWith("data:image/")||l.startsWith("http://")||l.startsWith("https://")||l.startsWith("/")||l.includes(".png")||l.includes(".jpg")||l.includes(".jpeg")||l.includes(".webp")||l.includes(".svg"));let u="";d?u=`
                    <circle cx="100" cy="100" r="44" fill="#0f172a"/>
                    <g clip-path="url(#clipCircle_${i})">
                        <image href="${l}" xlink:href="${l}" x="56" y="56" width="88" height="88" preserveAspectRatio="xMidYMid slice"/>
                    </g>
                `:l&&l.length<=4&&!/^[A-Za-z0-9]$/.test(l)?u=`
                        <circle cx="100" cy="100" r="44" fill="#312e81"/>
                        <text x="100" y="112" text-anchor="middle" font-size="40">${l}</text>
                    `:u=`
                        <circle cx="100" cy="100" r="44" fill="#4c1d95"/>
                        <text x="100" y="112" text-anchor="middle" fill="#ffffff" font-size="36" font-weight="900" font-family="system-ui, -apple-system, sans-serif">${(l||"U").trim().charAt(0).toUpperCase()}</text>
                    `;let p="",f="";switch(a){case"bronze":f="anim-bronze-breathe",p=`
                        <defs>
                            ${c}
                            <linearGradient id="bronzeGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#f59e0b"/>
                                <stop offset="40%" stop-color="#b45309"/>
                                <stop offset="80%" stop-color="#78350f"/>
                                <stop offset="100%" stop-color="#451a03"/>
                            </linearGradient>
                            <linearGradient id="runeGrad_${i}" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stop-color="#fef08a"/>
                                <stop offset="100%" stop-color="#d97706"/>
                            </linearGradient>
                        </defs>
                        <!-- 4 Corner Wolf Fang Spikes -->
                        <g fill="url(#bronzeGrad_${i})" stroke="#fef08a" stroke-width="1.2">
                            <polygon points="46,46 20,20 44,32"/>
                            <polygon points="154,46 180,20 156,32"/>
                            <polygon points="46,154 20,180 44,168"/>
                            <polygon points="154,154 180,180 156,168"/>
                        </g>
                        <!-- Forged Chainmail Arch -->
                        <path d="M38,138 Q100,184 162,138" fill="none" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
                        <path d="M42,144 Q100,188 158,144" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
                        <!-- Octagonal Celtic Ring -->
                        <polygon points="100,42 142,58 158,100 142,142 100,158 58,142 42,100 58,58" fill="#1e293b" stroke="url(#bronzeGrad_${i})" stroke-width="5"/>
                        <!-- Inner Bevel Ring -->
                        <circle cx="100" cy="100" r="48" fill="#0f172a" stroke="#d97706" stroke-width="2.5"/>
                        <!-- Sói Mây Avatar Image -->
                        ${u}
                        <!-- Inner Gold Rim -->
                        <circle cx="100" cy="100" r="44" fill="none" stroke="#fef08a" stroke-width="1.8"/>
                        <!-- 4 Rune Gemstones -->
                        <circle cx="100" cy="46" r="5" fill="#10b981" stroke="#fef08a" stroke-width="1.5"/>
                        <circle cx="154" cy="100" r="5" fill="#10b981" stroke="#fef08a" stroke-width="1.5"/>
                        <circle cx="100" cy="154" r="5" fill="#10b981" stroke="#fef08a" stroke-width="1.5"/>
                        <circle cx="46" cy="100" r="5" fill="#10b981" stroke="#fef08a" stroke-width="1.5"/>
                    `;break;case"silver":f="anim-silver-pulse",p=`
                        <defs>
                            ${c}
                            <linearGradient id="silverGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="30%" stop-color="#cbd5e1"/>
                                <stop offset="70%" stop-color="#64748b"/>
                                <stop offset="100%" stop-color="#334155"/>
                            </linearGradient>
                            <linearGradient id="cyanTechGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#e0f2fe"/>
                                <stop offset="50%" stop-color="#38bdf8"/>
                                <stop offset="100%" stop-color="#0284c7"/>
                            </linearGradient>
                        </defs>
                        <!-- Mechanical Steampunk Wings (Left & Right) -->
                        <g fill="url(#silverGrad_${i})" stroke="#38bdf8" stroke-width="1.2">
                            <!-- Left Wing Plumes -->
                            <path d="M50,90 C30,70 15,50 8,30 C20,38 32,54 48,72 Z"/>
                            <path d="M46,102 C24,88 10,72 4,52 C18,60 30,76 44,92 Z"/>
                            <path d="M48,114 C28,106 14,94 8,80 C20,86 32,98 44,106 Z"/>
                            <!-- Right Wing Plumes -->
                            <path d="M150,90 C170,70 185,50 192,30 C180,38 168,54 152,72 Z"/>
                            <path d="M154,102 C176,88 190,72 196,52 C182,60 170,76 156,92 Z"/>
                            <path d="M152,114 C172,106 186,94 192,80 C180,86 168,98 156,106 Z"/>
                        </g>
                        <!-- Dual Silver Rapier Blades -->
                        <g stroke="url(#silverGrad_${i})" stroke-width="2.5" stroke-linecap="round">
                            <line x1="28" y1="40" x2="28" y2="160"/>
                            <line x1="172" y1="40" x2="172" y2="160"/>
                        </g>
                        <!-- Rotating Cyan Tech Gears -->
                        <g class="anim-gear-cw">
                            <circle cx="28" cy="100" r="10" fill="none" stroke="url(#cyanTechGrad_${i})" stroke-width="2.5" stroke-dasharray="4 3"/>
                        </g>
                        <g class="anim-gear-ccw">
                            <circle cx="172" cy="100" r="10" fill="none" stroke="url(#cyanTechGrad_${i})" stroke-width="2.5" stroke-dasharray="4 3"/>
                        </g>
                        <!-- Center Main Metallic Bevel Ring -->
                        <circle cx="100" cy="100" r="52" fill="#0f172a" stroke="url(#silverGrad_${i})" stroke-width="5"/>
                        <!-- Sói Mây Avatar Image -->
                        ${u}
                        <!-- Inner Cyan Tech Halo -->
                        <circle cx="100" cy="100" r="44" fill="none" stroke="#38bdf8" stroke-width="2"/>
                        <!-- Top Aviator Crest -->
                        <polygon points="100,38 114,48 86,48" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>
                        <!-- Bottom Clockwork Dial -->
                        <circle cx="100" cy="154" r="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                        <circle cx="100" cy="154" r="3" fill="#38bdf8"/>
                    `;break;case"gold":f="anim-gold-pulse",p=`
                        <defs>
                            ${c}
                            <linearGradient id="goldFeatherGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#fffbeb"/>
                                <stop offset="30%" stop-color="#fde047"/>
                                <stop offset="70%" stop-color="#d97706"/>
                                <stop offset="100%" stop-color="#78350f"/>
                            </linearGradient>
                            <linearGradient id="rubyGemGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#f43f5e"/>
                                <stop offset="100%" stop-color="#881337"/>
                            </linearGradient>
                        </defs>
                        <!-- Grand Golden Eagle / Phoenix Wings Spreading Wide -->
                        <g fill="url(#goldFeatherGrad_${i})" stroke="#fef08a" stroke-width="1.2">
                            <!-- Left Wing Plumes -->
                            <path d="M52,82 C30,55 12,35 2,12 C16,22 34,44 50,68 Z"/>
                            <path d="M46,96 C24,75 10,58 4,38 C18,48 32,70 48,86 Z"/>
                            <path d="M44,110 C22,95 10,82 6,66 C18,74 30,92 46,102 Z"/>
                            <!-- Right Wing Plumes -->
                            <path d="M148,82 C170,55 188,35 198,12 C184,22 166,44 150,68 Z"/>
                            <path d="M154,96 C176,75 190,58 196,38 C182,48 168,70 152,86 Z"/>
                            <path d="M156,110 C178,95 190,82 194,66 C182,74 170,92 154,102 Z"/>
                        </g>
                        <!-- Imperial Sun God Crown on Top -->
                        <g fill="url(#goldFeatherGrad_${i})" stroke="#fef08a" stroke-width="1.4">
                            <polygon points="100,24 107,44 93,44"/>
                            <polygon points="86,28 96,46 82,46"/>
                            <polygon points="114,28 118,46 104,46"/>
                            <polygon points="74,36 86,48 72,48"/>
                            <polygon points="126,36 128,48 114,48"/>
                        </g>
                        <!-- Center Gold Ring -->
                        <circle cx="100" cy="100" r="54" fill="#1e1b4b" stroke="url(#goldFeatherGrad_${i})" stroke-width="5.5"/>
                        <!-- Sói Mây Avatar Image -->
                        ${u}
                        <!-- Inner Gold Sun Rim -->
                        <circle cx="100" cy="100" r="44" fill="none" stroke="#fef08a" stroke-width="2.2"/>
                        <!-- Flowing Royal Gold Ribbon Bottom -->
                        <path d="M60,150 Q100,178 140,150 Q120,165 100,165 Q80,165 60,150 Z" fill="url(#goldFeatherGrad_${i})" stroke="#fef08a" stroke-width="1.2"/>
                        <!-- Crown Ruby Gemstone -->
                        <circle cx="100" cy="46" r="4.5" fill="url(#rubyGemGrad_${i})" stroke="#fef08a" stroke-width="1.2"/>
                    `;break;case"platinum":f="anim-tidal-shimmer",p=`
                        <defs>
                            ${c}
                            <linearGradient id="waveAquaGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="25%" stop-color="#e0f2fe"/>
                                <stop offset="55%" stop-color="#38bdf8"/>
                                <stop offset="85%" stop-color="#0284c7"/>
                                <stop offset="100%" stop-color="#082f49"/>
                            </linearGradient>
                            <linearGradient id="starGlowGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="100%" stop-color="#38bdf8"/>
                            </linearGradient>
                        </defs>
                        <!-- Ukiyo-e Wave Horns Cresting Upward -->
                        <g fill="url(#waveAquaGrad_${i})" stroke="#ffffff" stroke-width="1.4">
                            <!-- Left Swirling Wave Crests -->
                            <path d="M56,66 C38,40 22,22 14,8 C16,24 28,48 46,68 Z"/>
                            <path d="M46,80 C26,58 14,38 8,24 C14,38 24,62 42,80 Z"/>
                            <path d="M44,112 C24,124 12,138 6,156 C14,142 26,126 46,114 Z"/>
                            <!-- Right Swirling Wave Crests -->
                            <path d="M144,66 C162,40 178,22 186,8 C184,24 172,48 154,68 Z"/>
                            <path d="M154,80 C174,58 186,38 192,24 C186,38 176,62 158,80 Z"/>
                            <path d="M156,112 C176,124 188,138 194,156 C186,142 174,126 154,114 Z"/>
                        </g>
                        <!-- Luminous Water Droplets -->
                        <circle cx="22" cy="18" r="3" fill="#ffffff" filter="drop-shadow(0 0 4px #38bdf8)"/>
                        <circle cx="178" cy="18" r="3" fill="#ffffff" filter="drop-shadow(0 0 4px #38bdf8)"/>
                        <circle cx="12" cy="45" r="2.5" fill="#38bdf8"/>
                        <circle cx="188" cy="45" r="2.5" fill="#38bdf8"/>
                        <!-- Center Swirling Ring -->
                        <circle cx="100" cy="100" r="54" fill="#042f2e" stroke="url(#waveAquaGrad_${i})" stroke-width="5.5"/>
                        <!-- Sói Mây Avatar Image -->
                        ${u}
                        <!-- Inner Aqua Rim -->
                        <circle cx="100" cy="100" r="44" fill="none" stroke="#e0f2fe" stroke-width="2"/>
                        <!-- Top 4-Pointed Astral Star -->
                        <g fill="url(#starGlowGrad_${i})" stroke="#ffffff" stroke-width="0.8">
                            <polygon points="100,28 103,37 112,40 103,43 100,52 97,43 88,40 97,37"/>
                        </g>
                        <!-- Bottom 4-Pointed Star -->
                        <g fill="url(#starGlowGrad_${i})" stroke="#ffffff" stroke-width="0.8">
                            <polygon points="100,150 102,156 108,158 102,160 100,166 98,160 92,158 98,156"/>
                        </g>

                        <!-- HIỆU ỨNG TUYẾT RƠI & TINH THỂ BĂNG LUNG LINH (PLATINUM DYNAMIC SNOW) -->
                        <g fill="url(#starGlowGrad_${i})">
                            <g class="anim-snow-1">
                                <circle cx="40" cy="38" r="2.8" filter="drop-shadow(0 0 6px #38bdf8)"/>
                                <line x1="40" y1="34" x2="40" y2="42" stroke="#ffffff" stroke-width="1"/>
                                <line x1="36" y1="38" x2="44" y2="38" stroke="#ffffff" stroke-width="1"/>
                            </g>
                            <g class="anim-snow-2">
                                <circle cx="162" cy="36" r="3.2" filter="drop-shadow(0 0 7px #7dd3fc)"/>
                                <line x1="162" y1="31" x2="162" y2="41" stroke="#ffffff" stroke-width="1.1"/>
                                <line x1="157" y1="36" x2="167" y2="36" stroke="#ffffff" stroke-width="1.1"/>
                            </g>
                            <g class="anim-snow-3">
                                <circle cx="100" cy="18" r="2.4" filter="drop-shadow(0 0 6px #bae6fd)"/>
                                <circle cx="58" cy="148" r="2.2" filter="drop-shadow(0 0 5px #38bdf8)"/>
                                <circle cx="142" cy="148" r="2.2" filter="drop-shadow(0 0 5px #38bdf8)"/>
                            </g>
                        </g>
                    `;break;case"diamond":f="anim-aurora-glow",p=`
                        <defs>
                            ${c}
                            <linearGradient id="frostCrystalGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="30%" stop-color="#e0f2fe"/>
                                <stop offset="60%" stop-color="#7dd3fc"/>
                                <stop offset="85%" stop-color="#c084fc"/>
                                <stop offset="100%" stop-color="#312e81"/>
                            </linearGradient>
                            <linearGradient id="snowSparkleGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="100%" stop-color="#bae6fd"/>
                            </linearGradient>
                        </defs>
                        <!-- Prismatic Ice Crystal Dragon Wings Spreading Upward -->
                        <g fill="url(#frostCrystalGrad_${i})" stroke="#ffffff" stroke-width="1.2">
                            <!-- Left Crystal Shards -->
                            <polygon points="56,70 28,38 48,58"/>
                            <polygon points="46,84 14,48 38,72"/>
                            <polygon points="42,102 6,66 32,90"/>
                            <polygon points="44,120 18,102 36,110"/>
                            <polygon points="54,136 28,132 46,128"/>
                            <!-- Right Crystal Shards -->
                            <polygon points="144,70 172,38 152,58"/>
                            <polygon points="154,84 186,48 162,72"/>
                            <polygon points="158,102 194,66 168,90"/>
                            <polygon points="156,120 182,102 164,110"/>
                            <polygon points="146,136 172,132 154,128"/>
                        </g>

                        <!-- HIỆU ỨNG TUYẾT RƠI LUNG LINH (DYNAMIC FALLING SNOWFLAKES) -->
                        <g fill="url(#snowSparkleGrad_${i})">
                            <!-- Snowflake 1 (Top Left) -->
                            <g class="anim-snow-1">
                                <circle cx="38" cy="40" r="2.8" filter="drop-shadow(0 0 5px #7dd3fc)"/>
                                <line x1="38" y1="36" x2="38" y2="44" stroke="#ffffff" stroke-width="1"/>
                                <line x1="34" y1="40" x2="42" y2="40" stroke="#ffffff" stroke-width="1"/>
                            </g>
                            <!-- Snowflake 2 (Top Right) -->
                            <g class="anim-snow-2">
                                <circle cx="162" cy="42" r="3.2" filter="drop-shadow(0 0 6px #c084fc)"/>
                                <line x1="162" y1="37" x2="162" y2="47" stroke="#ffffff" stroke-width="1.2"/>
                                <line x1="157" y1="42" x2="167" y2="42" stroke="#ffffff" stroke-width="1.2"/>
                            </g>
                            <!-- Snowflake 3 (Bottom Center Left) -->
                            <g class="anim-snow-3">
                                <circle cx="68" cy="148" r="2.2" filter="drop-shadow(0 0 4px #38bdf8)"/>
                            </g>
                            <!-- Sparkle Glint 4 (Bottom Right) -->
                            <g class="anim-snow-1">
                                <circle cx="140" cy="152" r="2.5" filter="drop-shadow(0 0 5px #e0f2fe)"/>
                            </g>
                        </g>

                        <!-- Giant Snowflake Tiara on Top -->
                        <g fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round">
                            <line x1="100" y1="24" x2="100" y2="44"/>
                            <line x1="90" y1="34" x2="110" y2="34"/>
                            <line x1="93" y1="27" x2="107" y2="41"/>
                            <line x1="93" y1="41" x2="107" y2="27"/>
                            <circle cx="100" cy="34" r="3" fill="#38bdf8" stroke="#ffffff" stroke-width="1"/>
                        </g>

                        <!-- Faceted Crystal Border Ring -->
                        <circle cx="100" cy="100" r="54" fill="#0f172a" stroke="url(#frostCrystalGrad_${i})" stroke-width="5.5"/>
                        <!-- Sói Mây Avatar Image -->
                        ${u}
                        <!-- Inner Diamond Ice Rim -->
                        <circle cx="100" cy="100" r="44" fill="none" stroke="#e0f2fe" stroke-width="2"/>
                        <!-- Bottom Faceted Crystal Crown -->
                        <polygon points="100,166 112,154 100,146 88,154" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>
                    `;break;case"legend":f="anim-dragon-flame",p=`
                        <defs>
                            ${c}
                            <linearGradient id="dragonFlameGrad_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#fef08a"/>
                                <stop offset="25%" stop-color="#f97316"/>
                                <stop offset="60%" stop-color="#ef4444"/>
                                <stop offset="85%" stop-color="#991b1b"/>
                                <stop offset="100%" stop-color="#450a0a"/>
                            </linearGradient>
                            <linearGradient id="goldDragonHorn_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="40%" stop-color="#fbbf24"/>
                                <stop offset="100%" stop-color="#b45309"/>
                            </linearGradient>
                        </defs>
                        <!-- Blazing Dragon-Phoenix Wings Spreading Outward -->
                        <g fill="url(#dragonFlameGrad_${i})" stroke="#fef08a" stroke-width="1.2">
                            <!-- Left Molten Flame Wings -->
                            <path d="M50,78 C28,50 10,28 2,4 C14,16 32,38 48,64 Z"/>
                            <path d="M44,94 C20,72 6,52 2,30 C16,42 30,66 46,84 Z"/>
                            <path d="M42,110 C18,94 6,78 4,58 C16,68 28,88 44,100 Z"/>
                            <!-- Right Molten Flame Wings -->
                            <path d="M150,78 C172,50 190,28 198,4 C186,16 168,38 152,64 Z"/>
                            <path d="M156,94 C180,72 194,52 198,30 C184,42 170,66 154,84 Z"/>
                            <path d="M158,110 C182,94 194,78 196,58 C184,68 172,88 156,100 Z"/>
                        </g>
                        <!-- Black Solar Eclipse Halo with Flaming Corona -->
                        <g class="anim-nebula-spin">
                            <circle cx="100" cy="100" r="58" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="14 10"/>
                            <circle cx="100" cy="100" r="62" fill="none" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="8 12"/>
                        </g>
                        <!-- Dragon Horns Crown Top -->
                        <g fill="url(#goldDragonHorn_${i})" stroke="#fef08a" stroke-width="1.4">
                            <path d="M92,38 C88,24 80,14 72,8 C82,18 86,28 88,42 Z"/>
                            <path d="M108,38 C112,24 120,14 128,8 C118,18 114,28 112,42 Z"/>
                            <polygon points="100,20 106,38 94,38"/>
                        </g>
                        <!-- Center Dark Matter Bevel Ring -->
                        <circle cx="100" cy="100" r="54" fill="#180404" stroke="url(#dragonFlameGrad_${i})" stroke-width="6"/>
                        <!-- Sói Mây Avatar Image -->
                        ${u}
                        <!-- Inner Flame Corona Rim -->
                        <circle cx="100" cy="100" r="44" fill="none" stroke="#fef08a" stroke-width="2.4"/>
                        <!-- Solar Prominence Flare Gem Bottom -->
                        <circle cx="100" cy="156" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5" filter="drop-shadow(0 0 6px #ef4444)"/>
                    `;break}return`
                <div class="relative flex items-center justify-center select-none" style="width: ${r}px; height: ${r}px;">
                    <svg class="w-full h-full ${f}" viewBox="0 0 200 200" style="overflow: visible;">
                        ${p}
                    </svg>
                </div>
            `},renderInto(s,e,t,a={}){const r=typeof s=="string"?document.getElementById(s):s;r&&(r.innerHTML=this.getSvg(e,t,a))},updateHeaderAvatar(s){const e=s||n.currentUserAccount||(typeof n.getCurrentUser=="function"?n.getCurrentUser():null);if(!e)return;const t=typeof e.avatar=="string"?e.avatar.trim():"",a=(e.name||e.displayName||"").trim()||"Ảnh đại diện",r=(e.name||e.displayName||"U").trim().charAt(0).toUpperCase()||"U",i=typeof e.avatarColor=="string"&&/^bg-[a-z0-9-]+$/.test(e.avatarColor.trim())?e.avatarColor.trim():"bg-blue-600",l=!!(t&&(t.startsWith("data:image/")||t.startsWith("http://")||t.startsWith("https://")||t.startsWith("/")||/\.(png|jpe?g|webp|svg)(\?.*)?$/i.test(t))),c=!!(!l&&t&&t.length<=12&&/\p{Extended_Pictographic}/u.test(t)&&!/[A-Za-z0-9/\\]/.test(t)),d=(u,p)=>{const f=document.getElementById(u);if(!f)return;Array.from(f.classList).filter(m=>/^(?:[a-z-]+:)?(?:bg|from|via|to)-/.test(m)).forEach(m=>f.classList.remove(m)),f.classList.add("relative","flex","items-center","justify-center","shrink-0","rounded-full","overflow-hidden"),f.style.width=p+"px",f.style.height=p+"px",f.style.padding="0",f.replaceChildren();const y=()=>{f.replaceChildren(),f.classList.add(i);const m=document.createElement("span");m.className="select-none font-black text-white leading-none drop-shadow-xs",m.style.fontSize=Math.max(12,Math.round(p*.42))+"px",m.textContent=r,f.appendChild(m)};if(l){const m=document.createElement("img");m.src=t,m.alt=a,m.draggable=!1,m.referrerPolicy="no-referrer",m.className="w-full h-full rounded-full object-cover",m.onerror=()=>{m.onerror=null,m.remove(),y()},f.appendChild(m)}else if(c){f.classList.add(i);const m=document.createElement("span");m.className="select-none leading-none",m.style.fontSize=Math.max(14,Math.round(p*.48))+"px",m.textContent=t,f.appendChild(m)}else y()};d("sanhMemberAvatar",36),d("sanhMemberDropdownAvatar",34),d("topUserAvatar",36),d("mobileTopAvatar",38),d("profileAvatarPreview",92)},equipRankFrame(s){const e=this.normalizeRank(s);if(n.currentUserAccount){n.currentUserAccount.rankTier=e,n.currentUserAccount.equippedRankFrame=e;try{localStorage.setItem("cung_dang_session_user",JSON.stringify(n.currentUserAccount)),fetch("/api/user/profile",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify({userId:n.currentUserAccount.id,rankTier:e})}).catch(()=>{})}catch{}}this.updateHeaderAvatar(),this.renderShowcaseInProfile(),typeof showToast=="function"&&showToast(`✨ Đã trang bị Khung Avatar: ${this.RANKS[e].name}!`)},renderShowcaseInProfile(){const s=document.getElementById("rankFramesShowcaseContainer");if(!s)return;const e=n.currentUserAccount||{},t=this.getUserActiveRank(e),a=e.avatar||"/assets/vn/logo-vietnam-sm.webp?v=vn4",r=["bronze","silver","gold","platinum","diamond","legend"];s.innerHTML=`
                <div class="rounded-3xl p-5 sm:p-6 bg-slate-900 text-white border border-slate-800 shadow-xl space-y-4">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                        <div>
                            <div class="flex items-center gap-2">
                                <span class="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                                    ⚔️ Identity Vibe AAA
                                </span>
                                <span class="text-xs font-bold text-slate-400">Khung Avatar Thăng Hạng Đấu Trường</span>
                            </div>
                            <h3 class="text-lg font-black text-white tracking-tight mt-1">
                                Bộ Sưu Tập Khung Avatar Chiến Tướng
                            </h3>
                        </div>
                        <span class="text-xs text-amber-300 font-bold bg-amber-950/60 border border-amber-800/60 px-3 py-1 rounded-full self-start sm:self-auto">
                            Đang dùng: ${this.RANKS[t].name}
                        </span>
                    </div>

                    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 pt-2">
                        ${r.map(i=>{const l=this.RANKS[i],c=t===i;return`
                                <div onclick="window.RankAvatarFrames.equipRankFrame('${i}')" 
                                     class="group p-3 rounded-2xl bg-slate-850 border ${c?"border-amber-400 ring-2 ring-amber-400/40 bg-slate-800":"border-slate-800 hover:border-slate-700"} flex flex-col items-center text-center transition cursor-pointer active:scale-95 shadow-md">
                                    <div class="w-24 h-24 my-1 flex items-center justify-center">
                                        ${this.getSvg(i,a,{size:92})}
                                    </div>
                                    <div class="mt-2 w-full">
                                        <div class="text-xs font-black text-white truncate">${l.name}</div>
                                        <div class="text-[10px] text-slate-400 font-mono">${l.score} ETS · ${l.elo}</div>
                                    </div>
                                    <button type="button" class="mt-2.5 w-full py-1 rounded-xl text-[10.5px] font-black uppercase transition ${c?"bg-amber-400 text-slate-950":"bg-slate-800 group-hover:bg-slate-700 text-slate-300"}">
                                        ${c?"✓ Đang dùng":"Trang bị"}
                                    </button>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `},init(){h(),setTimeout(()=>{this.updateHeaderAvatar();const s=document.getElementById("view-tai-khoan");s&&!s.classList.contains("hidden")&&this.renderShowcaseInProfile()},600)}};n.RankAvatarFrames=o,document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>o.init()):o.init()})(typeof window<"u"?window:this);
//# sourceMappingURL=core-ui.bundle.js.map
