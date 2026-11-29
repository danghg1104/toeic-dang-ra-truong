(function(w,d){
'use strict';
const BANK=[
{id:'i01',level:'A1',topic:'Kho hàng',en:'Please place the boxes near the loading door.',vi:'Vui lòng đặt các thùng hàng gần cửa nhập hàng.'},
{id:'i02',level:'A1',topic:'Giao hàng',en:'The delivery truck arrives at nine o’clock.',vi:'Xe tải giao hàng đến lúc chín giờ.'},
{id:'i03',level:'A1',topic:'Văn phòng',en:'Our office is closed on public holidays.',vi:'Văn phòng đóng cửa vào ngày lễ.'},
{id:'i04',level:'A2',topic:'Kho hàng',en:'Could you check the quantity before signing the delivery note?',vi:'Bạn có thể kiểm tra số lượng trước khi ký phiếu giao hàng không?'},
{id:'i05',level:'A2',topic:'Hóa đơn',en:'Please send the updated invoice to the purchasing department.',vi:'Vui lòng gửi hóa đơn đã cập nhật đến bộ phận thu mua.'},
{id:'i06',level:'A2',topic:'Giao hàng',en:'The driver called to confirm the delivery address.',vi:'Tài xế đã gọi để xác nhận địa chỉ giao hàng.'},
{id:'i07',level:'B1',topic:'Tồn kho',en:'According to the latest inventory report, the northern warehouse has enough stock for next month.',vi:'Theo báo cáo tồn kho mới nhất, kho phía Bắc có đủ hàng cho tháng tới.'},
{id:'i08',level:'B1',topic:'Vận chuyển',en:'Because customs clearance was delayed, the shipment will arrive two days later than scheduled.',vi:'Do thủ tục thông quan bị trì hoãn, lô hàng sẽ đến muộn hơn lịch dự kiến hai ngày.'},
{id:'i09',level:'B1',topic:'Mua hàng',en:'All suppliers must submit their invoices within five business days of receiving the purchase order.',vi:'Tất cả nhà cung cấp phải gửi hóa đơn trong vòng năm ngày làm việc kể từ khi nhận đơn đặt hàng.'},
{id:'i10',level:'B1',topic:'Vận hành',en:'The operations manager asked the warehouse staff to reorganize the storage area before the inspection.',vi:'Quản lý vận hành yêu cầu nhân viên kho sắp xếp lại khu vực lưu trữ trước đợt kiểm tra.'}
];
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const norm=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").replace(/[^a-z0-9']+/g,' ').replace(/\s+/g,' ').trim();
class InternalDictation{
constructor(){this.level='All';this.index=0;this.speed=0.9;this.draft='';this.checked=false;this.showTranslation=false;this.completed=new Set();try{this.completed=new Set(JSON.parse(localStorage.getItem('internal_dictation_done_v1')||'[]'));}catch(e){}}
items(){return this.level==='All'?BANK:BANK.filter(x=>x.level===this.level);}
item(){const a=this.items();if(!a.length)return null;this.index=Math.max(0,Math.min(this.index,a.length-1));return a[this.index];}
renderInto(id){const el=d.getElementById(id||'dailyDictationContainer');if(el)el.innerHTML=this.render();}
render(){const list=this.items(),x=this.item();if(!x)return '<p>Không có câu phù hợp.</p>';const total=this.completed.size;return [
'<div class="max-w-5xl mx-auto p-3 space-y-4">',
'<section class="rounded-3xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-slate-900 p-5 space-y-3">',
'<div class="text-[11px] font-black uppercase tracking-widest text-indigo-600">Internal English Dictation</div>',
'<h2 class="text-2xl font-black text-slate-900 dark:text-white">Nghe chép tiếng Anh · Ngân hàng nội bộ</h2>',
'<p class="text-sm text-slate-600 dark:text-slate-300">10 câu tự biên soạn theo chủ đề công việc, kho vận và giao tiếp TOEIC.</p>',
'<div class="flex flex-wrap items-center gap-3"><label class="text-xs font-bold">Cấp độ</label><select id="internalDictationLevel" onchange="InternalDictationWorkstation.setLevel(this.value)" class="rounded-xl border p-2 text-xs">'+['All','A1','A2','B1'].map(lv=>'<option value="'+lv+'"'+(this.level===lv?' selected':'')+'>'+(lv==='All'?'Tất cả':lv)+'</option>').join('')+'</select><span class="text-xs text-slate-500">Hoàn thành '+total+' / '+BANK.length+'</span></div>',
'</section>',
'<section class="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">',
'<div class="flex items-center justify-between gap-2"><span class="rounded-full bg-indigo-100 text-indigo-800 px-3 py-1 text-xs font-black">CEFR '+x.level+'</span><span class="text-xs text-slate-500">'+(this.index+1)+' / '+list.length+' · '+esc(x.topic)+'</span></div>',
'<div class="flex flex-wrap gap-2"><button onclick="InternalDictationWorkstation.play()" class="rounded-xl bg-indigo-600 text-white px-5 py-3 text-sm font-bold">▶ Phát câu</button><label class="text-xs font-bold self-center">Tốc độ</label><select id="internalDictationSpeed" onchange="InternalDictationWorkstation.setSpeed(this.value)" class="border rounded-xl p-2 text-xs">'+[[0.75,'0.75x'],[0.9,'0.9x'],[1,'1.0x']].map(([v,lbl])=>'<option value="'+v+'"'+(Number(this.speed)===v?' selected':'')+'>'+lbl+'</option>').join('')+'</select><button onclick="InternalDictationWorkstation.toggleTranslation()" class="ml-auto border rounded-xl px-3 py-2 text-xs font-bold">'+(this.showTranslation?'Ẩn dịch':'Hiện dịch')+'</button></div>',
'<label class="block text-sm font-bold">Nhập lại câu tiếng Anh bạn nghe được</label><textarea id="internalDictationInput" rows="3" oninput="InternalDictationWorkstation.draft=this.value" onkeydown="if(event.ctrlKey&&event.key===\'Enter\'){event.preventDefault();InternalDictationWorkstation.check();}" placeholder="Type what you hear..." class="w-full border-2 rounded-2xl p-4 bg-slate-50 dark:bg-slate-800 text-sm">'+esc(this.draft)+'</textarea>',
'<div class="flex flex-wrap gap-2"><button onclick="InternalDictationWorkstation.check()" class="rounded-xl bg-emerald-600 text-white px-5 py-2.5 text-xs font-bold">Kiểm tra</button><button onclick="InternalDictationWorkstation.reveal()" class="rounded-xl bg-amber-100 text-amber-900 px-4 py-2.5 text-xs font-bold">Xem đáp án</button><button onclick="InternalDictationWorkstation.next()" class="ml-auto rounded-xl bg-slate-800 text-white px-5 py-2.5 text-xs font-bold">Câu tiếp theo →</button></div>',
this.checked?'<div class="rounded-2xl p-4 bg-emerald-50 dark:bg-emerald-950/30 border"><div class="text-xs font-black mb-1">Transcript</div><p class="text-sm font-bold">'+esc(x.en)+'</p><p class="text-xs mt-2">Độ khớp: '+(norm(this.draft)===norm(x.en)?'100%':'Chưa trùng khớp hoàn toàn')+'</p></div>':'',
this.showTranslation?'<div class="rounded-2xl p-4 bg-blue-50 dark:bg-blue-950/30 text-sm">'+esc(x.vi)+'</div>':'',
'<p class="text-[11px] text-slate-500">Chế độ đọc &amp; đối chiếu câu nội bộ (0% giọng AI). Dùng Phòng Luyện Nói để tự thu âm kiểm tra.</p>',
'</section></div>'
].join('');}
setLevel(v){this.stop();this.level=['A1','A2','B1'].includes(v)?v:'All';this.index=0;this.draft='';this.checked=false;this.renderInto();}
setSpeed(v){this.speed=Math.max(0.7,Math.min(1.15,Number(v)||0.9));}
play(){const x=this.item();if(!x)return;this.stop();if(typeof w.pauseAllOtherAudio==='function')w.pauseAllOtherAudio(null);if(x.audioUrl&&w.AudioService&&typeof w.AudioService.playWord==='function'){w.AudioService.playWord(x.en,'US',{lang:'en-US',rate:this.speed,explicitAudioUrl:x.audioUrl});return;}if(typeof w.showToast==='function')w.showToast('🔇 Bộ 10 câu tự soạn chưa gắn file thu âm người thật (0% giọng AI). Mở Shadowing / Mic Lab để tự đọc.');}
stop(){if(w.AudioService&&typeof w.AudioService.stop==='function')w.AudioService.stop();}
check(){const x=this.item();if(!x)return;this.checked=true;if(norm(this.draft)===norm(x.en)){this.completed.add(x.id);try{localStorage.setItem('internal_dictation_done_v1',JSON.stringify(Array.from(this.completed)));}catch(e){}}this.renderInto();}
reveal(){this.checked=true;this.renderInto();}
toggleTranslation(){this.showTranslation=!this.showTranslation;this.renderInto();}
next(){this.stop();const a=this.items();this.index=(this.index+1)%a.length;this.draft='';this.checked=false;this.showTranslation=false;this.renderInto();}
}
w.InternalDictationWorkstation=new InternalDictation();
})(window,document);