/* App Phòng Marketing GOLDKIM.
   Anh giao việc → Sếp Thành Vic chia bước → từng người làm bằng Claude (tài khoản của anh) → Hana soát → anh duyệt.
   Sổ lệnh lưu trong cơ sở dữ liệu của app (bộ sưu tập lenh, kq, dan), phòng máy (Claude Code) đọc được để làm tiếp việc cần máy.
   Kiến thức của phòng (hồ sơ việc, giáo trình, tủ mẫu...) nằm ở kien-thuc/, chép từ kho bằng cong-cu/dong_bo_app.py. */
{
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const clone=o=>JSON.parse(JSON.stringify(o));
const now=()=>new Date().toISOString();
const pad=n=>String(n).padStart(2,'0');
const fmt=iso=>{if(!iso)return'';const d=new Date(iso);return pad(d.getDate())+'/'+pad(d.getMonth()+1)+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const homNay=()=>{const d=new Date();return THU[d.getDay()]+' '+pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()+', '+pad(d.getHours())+':'+pad(d.getMinutes())};
const cu=n=>(window.claude&&typeof claude.use==='function')?claude.use(n).catch(()=>null):Promise.resolve(null);

/* ---------- Người và kỹ năng ---------- */
const NGUOI=[
 {id:'sep-thanh-vic',ten:'Sếp Thành Vic',vt:'Trưởng phòng',mau:'#3f3f46',cv:'Nhận lệnh của anh, lập phiếu đặt hàng, chia việc cho đúng người, trả anh phiếu kết quả. Lên chiến lược kênh tuần, tháng.',kn:[
  {id:'sep-dat-hang',ten:'Nhận lệnh, chia việc',mo:'Phiếu đặt hàng 5 câu, chia bước cho đúng người, hỏi anh một lần khi thiếu đầu vào.',vd:'Làm video giọng AI về 3 điều cần hỏi chủ nhà trước khi đặt cọc'},
  {id:'sep-chien-luoc-kenh',ten:'Chiến lược kênh',mo:'Định vị, 3 đến 4 mảng nội dung, lịch video và bài, chỉ tiêu 4 số.',vd:'Lên chiến lược kênh tháng 1/2027'},
  {id:'sep-khung-phim',ten:'Khung seri phim',mo:'Từ một dòng ý tưởng ra hồ sơ seri (nhân vật, tuyến truyện, bảng ai biết gì) và khung các tập của cả tháng. Anh duyệt khung rồi mới viết tập.',vd:'Làm seri phim hoạt hình về một gia đình trẻ đi tìm căn nhà đầu tiên, mỗi tập 3 phút, 3 tập một tuần'}]},
 {id:'minh-phuong',ten:'Minh Phương',vt:'Săn tin',mau:'#2563eb',cv:'Tìm tin mới trên mạng, tra giá, quy định, lãi suất, luôn kèm nguồn và ngày. Làm tờ dữ kiện cho bài, soi kênh đối thủ.',kn:[
  {id:'minh-phuong-san-chu-de',ten:'Săn chủ đề',mo:'5 chủ đề mới, mỗi cái có tin gốc, nguồn, ngày, góc nói, câu mở, điểm ra khách.',vd:'Tìm 5 chủ đề mới về vay mua nhà cho kênh tuần này'},
  {id:'minh-phuong-tra-cuu',ten:'Tra cứu, tờ dữ kiện',mo:'Giá khu vực, quy định, lãi suất, có nguồn và ngày; báo cáo thị trường đầu tuần.',vd:'Tra lãi suất vay mua nhà của các ngân hàng lớn tháng này'},
  {id:'minh-phuong-soi-doi-thu',ten:'Soi đối thủ',mo:'Kênh môi giới khác làm gì, video nào nhiều bình luận, khoảng trống cho kênh mình.',vd:'Soi các kênh TikTok bất động sản Ocean Park đang làm gì'},
  {id:'minh-phuong-cau-hoi-khach',ten:'Gom câu hỏi khách',mo:'Câu hỏi thật của người mua, người thuê, chủ nhà, xếp theo chủ đề.',vd:'Gom câu hỏi người mua hay hỏi về sổ hồng căn chuyển nhượng'}]},
 {id:'ngoc-anh',ten:'Ngọc Anh',vt:'Content',mau:'#9333ea',cv:'Viết kịch bản, lời đọc giọng AI, bài Facebook, tin đăng, mẫu quảng cáo. Đưa 3 góc nói để anh chọn, tự chấm trước khi nộp.',kn:[
  {id:'ngoc-anh-kich-ban-video',ten:'Kịch bản video',mo:'Câu mở 3 giây, lời nói, chữ trên màn hình, mô tả 3 nền tảng; lời đọc giọng AI khi anh chưa quay.',vd:'Viết lời đọc giọng AI 40 giây: 3 điều cần hỏi chủ nhà trước khi đặt cọc'},
  {id:'ngoc-anh-bai-facebook',ten:'Bài Facebook',mo:'Bài kể chuyện nghề, giải thích cho người mua, bài kéo chủ nhà ký gửi.',vd:'Viết bài Facebook kêu gọi chủ nhà Ocean Park ký gửi căn'},
  {id:'ngoc-anh-tin-dang',ten:'Tin đăng',mo:'Tin batdongsan đúng thứ tự các ô, bản nhóm Facebook, bản Zalo, lời đọc video căn.',vd:'Viết tin đăng cho căn trong giỏ hàng: [mã căn]'},
  {id:'ngoc-anh-quang-cao',ten:'Mẫu quảng cáo',mo:'3 góc nói để anh chọn, rồi 3 bản quảng cáo hoàn chỉnh.',vd:'Viết mẫu quảng cáo cho căn [mã căn]'},
  {id:'ngoc-anh-kich-ban-phim',ten:'Kịch bản tập phim',mo:'Viết một tập phim theo bảng cảnh 5 giây: lời thoại đời thường, không người dẫn chuyện, có móc cuối tập. Theo khung tháng anh đã duyệt.',vd:'Viết tập 1 của seri [tên seri] theo khung tháng đã duyệt'}]},
 {id:'hana',ten:'Hana',vt:'Kiểm duyệt',mau:'#0f766e',cv:'Soát số liệu, pháp lý, lời hứa, luật quảng cáo; chấm 5 tiêu chí, dưới điểm sàn thì trả về viết lại. Mọi thứ qua bàn này trước khi tới anh.',kn:[
  {id:'hana-soat-noi-dung',ten:'Soát nội dung',mo:'Số liệu, pháp lý, lời hứa, dự án đủ điều kiện, ảnh AI, dữ liệu khách, dòng cuối mô tả.',vd:'Soát giúp bài này: [dán bài]'},
  {id:'hana-soat-quang-cao',ten:'Soát quảng cáo',mo:'Lỗi dễ bị Facebook từ chối, quảng cáo khớp căn thật, kế hoạch tiền.',vd:'Soát mẫu quảng cáo này: [dán mẫu]'},
  {id:'hana-cham-diem',ten:'Chấm điểm',mo:'Thang 5 tiêu chí, tối đa 25 điểm, có điểm sàn và hướng sửa.',vd:'Chấm bài này hay hay nhạt: [dán bài]'},
  {id:'hana-soat-phim',ten:'Soát phim',mo:'12 mục logic truyện (nối tập, ai biết gì, đồ vật, giờ giấc), chấm thang phim 5 tiêu chí, nhãn phim AI.',vd:'Soát logic tập 3 của seri [tên seri]'}]},
 {id:'minh-trong',ten:'Minh Trọng',vt:'Edit video, đăng',mau:'#b45309',cv:'Tạo giọng Adam, dựng chữ động, video giới thiệu căn (việc này cần phòng máy). Làm gói đăng từng kênh: tiêu đề, mô tả, hashtag, giờ đăng.',kn:[
  {id:'minh-trong-dung-video',ten:'Dựng video anh quay',mo:'Chữ động, phụ đề từng chữ, cắt chỗ vấp, khổ dọc. Cần phòng máy.',vd:'Dựng video này: [link Drive]'},
  {id:'minh-trong-video-can',ten:'Video giọng AI',mo:'Giọng Adam v4, video chữ động hoặc video giới thiệu căn từ ảnh, clip thật. Cần phòng máy.',vd:'Làm video giọng AI từ lời đọc của lệnh [mã lệnh]'},
  {id:'minh-trong-goi-dang',ten:'Gói đăng',mo:'Tiêu đề, mô tả, hashtag, giờ đăng, ô AI cần bật cho từng kênh.',vd:'Làm gói đăng TikTok, Reels, Shorts cho video về [chủ đề]'},
  {id:'minh-trong-dung-phim',ten:'Dựng phim hoạt hình',mo:'Từ bảng cảnh đã duyệt: hình chuẩn nhân vật, hình từng cảnh, hình động 5 giây, giọng từng vai, tiếng động, ghép. Làm thử một màn trước. Cần phòng máy.',vd:'Làm thử màn 1 của tập 1 seri [tên seri]'}]},
 {id:'ruby',ten:'Ruby',vt:'Quảng cáo, số liệu',mau:'#dc2626',cv:'Lên kế hoạch quảng cáo (tệp khách, chia tiền, luật tắt và dồn tiền), đọc số anh gửi, ra phiếu tối ưu, báo cáo tuần 4 số.',kn:[
  {id:'ruby-len-chien-dich',ten:'Lên chiến dịch',mo:'Chọn căn, 2 đến 3 tệp khách, chia tiền, luật tắt và dồn tiền, điền sẵn từng ô.',vd:'Chạy quảng cáo căn [mã căn], 300 nghìn một ngày, 7 ngày, khách nhắn tin'},
  {id:'ruby-toi-uu',ten:'Tối ưu',mo:'Đọc số liệu (ảnh chụp hoặc số anh gõ): tắt gì, dồn tiền vào đâu, viết mẫu mới gì.',vd:'Số liệu quảng cáo 3 ngày: [gửi ảnh chụp]'},
  {id:'ruby-bao-cao-tuan',ten:'Báo cáo tuần',mo:'4 số: khách, chi phí mỗi khách, lịch xem nhà, căn ký gửi mới; so tuần trước, bài học.',vd:'Số liệu tuần: 12 khách, 85 nghìn mỗi khách, 3 lịch xem, 1 căn ký gửi'}]},
 {id:'dau-tay',ten:'Dâu Tây',vt:'Khách, giỏ hàng',mau:'#db2777',cv:'Giữ giỏ hàng căn (đủ 12 thông tin); lọc khách tự để lại thông tin thành nóng, ấm, lạnh; soạn sẵn tin trả lời và lịch hẹn xem nhà. Anh tự gửi.',kn:[
  {id:'dau-tay-gio-hang',ten:'Giỏ hàng',mo:'Nhận căn mới đủ 12 thông tin, mã căn, lịch đẩy tin, căn nên chạy quảng cáo.',vd:'Có căn ký gửi mới: [loại căn, diện tích, giá, pháp lý, tòa, tầng, hướng]'},
  {id:'dau-tay-loc-khach',ten:'Lọc khách',mo:'Chia khách nóng, ấm, lạnh theo nhu cầu mua, thuê, ký gửi.',vd:'Có khách mới: [dán bình luận, tin nhắn]'},
  {id:'dau-tay-tin-tra-loi',ten:'Tin trả lời',mo:'Soạn tin Zalo, Messenger, lịch hẹn xem nhà. Anh tự gửi.',vd:'Khách hỏi căn 2 phòng ngủ còn không, giá bao nhiêu, trả lời sao?'}]}
];
const BY={};NGUOI.forEach(p=>BY[p.id]=p);
const P3={p:null,dang:false,loi:false};
const KN={};NGUOI.forEach(p=>p.kn.forEach(k=>{KN[k.id]=Object.assign({nguoi:p.id},k)}));
const ANH={id:'anh',ten:'Anh',vt:'Tổng giám đốc',mau:'#ff4a1c'};
const ai=id=>id==='anh'?ANH:(BY[id]||{id,ten:id,vt:'',mau:'#777'});
const tat=t=>String(t).split(/\s+/).map(w=>w[0]).join('').slice(-2).toUpperCase();
const MAY=new Set(['minh-trong-dung-video','minh-trong-video-can','minh-trong-dung-phim']);
const TIM=new Set(['minh-phuong-san-chu-de','minh-phuong-tra-cuu','minh-phuong-soi-doi-thu','minh-phuong-cau-hoi-khach']);
const XEM_ANH=new Set(['sep-thanh-vic','dau-tay','ruby','ngoc-anh','hana','minh-trong']);
const QUA_HANA={'ngoc-anh':true,'dau-tay':true,'ruby':true,'minh-trong':true,'minh-phuong':false,'hana':false};
const MUC={nhe:'nhẹ',vua:'vừa',nang:'nặng'};
const TT={dang:'Đang làm',cho_anh:'Chờ anh',cho_duyet:'Chờ anh duyệt',cho_may:'Chờ phòng máy',loi:'Bị lỗi',ngat:'Bị ngắt',xong:'Xong',huy:'Đã hủy'};
const TTB={cho:'Chờ',dang:'Đang làm',xong:'Xong',loi:'Lỗi',bo:'Bỏ qua'};
const LOI={not_granted:'Anh chưa cho phép app dùng Claude. Bấm lại và chọn Cho phép.',rate_limited:'Tài khoản Claude của anh đang chạm giới hạn. Đợi một lúc rồi bấm Chạy tiếp.',session_expired:'Anh cần đăng nhập lại Claude.',refused:'Claude không làm việc này. Anh đổi cách giao việc.',empty_completion:'Không ra chữ nào. Anh bấm Chạy tiếp.',invalid_json:'Sếp trả lời sai khuôn. Anh bấm Giao việc lại.',upstream_error:'Mạng hoặc máy chủ trục trặc. Bấm Chạy tiếp.',cancelled:'Anh đã dừng.',prompt_too_large:'Lệnh quá dài. Anh cắt bớt nội dung dán vào.',sampling_disabled:'Tài khoản này chưa dùng được Claude trong app.',not_declared:'App chưa được bật quyền gọi nhân viên.',images_unavailable:'Chỗ này chưa gửi được ảnh.',image_rejected:'Ảnh không đọc được. Anh gửi ảnh khác (JPG, PNG).'};
const loiText=e=>LOI[e&&e.code]||('Có lỗi: '+((e&&(e.message||e.code))||'không rõ')+'. Bấm Chạy tiếp.');

/* ---------- Trạng thái ---------- */
const S={lenh:new Map(),kq:{},dan:{},run:new Map(),anh:new Map(),kt:{},sample:null,lim:null,db:null,dbOk:false,daNap:false,dbNote:'',
 loc:'cho',mo:null,draft:{},chonKN:{},sep:null,hoi:[],kqUnsub:null,dict:null};
try{S.hoi=JSON.parse(localStorage.getItem('pm-hoi')||'[]')||[]}catch(e){S.hoi=[]}
try{S.tb=localStorage.getItem('pm-tb')||'';if(!S.tb){S.tb='tb'+Math.random().toString(36).slice(2,10);localStorage.setItem('pm-tb',S.tb)}}catch(e){S.tb='tb'+Math.random().toString(36).slice(2,10)}
S.openSt={};
const luuHoi=()=>{try{localStorage.setItem('pm-hoi',JSON.stringify(S.hoi.slice(0,8)))}catch(e){}};

/* ---------- Kiến thức của phòng ---------- */
const FILES=['chung/quy-che.md','chung/quy-tac.md','chung/ho-so-cong-ty.md','chung/tu-soat.md','chung/so-tay-bai-hoc.md','chung/so-lenh.md','chung/cau-hoi-khach.md','chung/gio-hang.csv','chung/phim-mau.md','chung/phim-seri.md'];
NGUOI.forEach(p=>{FILES.push('tu-mau/'+p.id+'.md');if(p.id!=='sep-thanh-vic')FILES.push('agents/'+p.id+'.md');p.kn.forEach(k=>FILES.push('skills/'+k.id+'.md'))});
const napKT=Promise.all(FILES.map(f=>fetch('kien-thuc/'+f).then(r=>r.ok?r.text():'').catch(()=>'').then(t=>{S.kt[f]=t})));
const kt=f=>S.kt[f]||'(chưa có)';
const danText=id=>{const g=S.dan[id]||[];return g.length?'## Anh dặn thêm trong app (mới nhất trước)\n'+g.slice().reverse().map(x=>'- '+fmt(x.luc)+': '+x.nd).join('\n'):''};

/* ---------- Lưu ---------- */
const hang={};
function ghi(path,data){
 if(!S.db)return Promise.resolve();
 const p=(hang[path]||Promise.resolve()).then(()=>S.db.doc(path).set(clone(data))).catch(e=>{console.warn('ghi',path,e);baoLoi('Không lưu được ('+(e&&e.code||'lỗi')+'). Việc vẫn chạy, nhưng có thể mất khi đóng app.')});
 hang[path]=p;return p;
}
function luu(L){L.cn=now();S.lenh.set(L.ma,L);ve();return ghi('lenh/'+L.ma,L)}
function luuKQ(ma,b,text,nguon){
 const x={ma,bid:b.id,nguoi:b.nguoi,kn:b.kn||'',text:String(text).slice(0,80000),nguon:nguon||[],luc:now()};
 (S.kq[ma]||(S.kq[ma]={}))[b.id]=x;return ghi('kq/'+ma+'-'+b.id,x);
}
async function napKQ(ma){
 const m=S.kq[ma]||(S.kq[ma]={});
 if(S.db){try{const s=await S.db.collection('kq').where('ma','==',ma).get();s.docs.forEach(d=>{const x=d.data();if(x)m[x.bid]=x})}catch(e){console.warn('napKQ',e)}}
 return m;
}
function nextMa(){let n=6;S.lenh.forEach((v,k)=>{const m=/^L(\d+)$/.exec(k);if(m)n=Math.max(n,+m[1])});return 'L'+pad(n+1)}
let baoT=0;function baoLoi(t){const el=$('moiNote');el.textContent=t;el.hidden=false;clearTimeout(baoT);baoT=setTimeout(()=>{el.hidden=true},12000)}

/* ---------- Lời nhắn cho nhân viên ---------- */
const BUDGET=240000,enc=new TextEncoder();
const bytes=s=>enc.encode(s).length;
const tenKN=id=>KN[id]?KN[id].ten:(id||'');
function dsKN(){return NGUOI.map(p=>'- '+p.id+' ('+p.ten+', '+p.vt+'): '+p.kn.map(k=>k.id+' = '+k.ten+(MAY.has(k.id)?' [cần phòng máy]':'')).join('; ')).join('\n')}
function tomTatLenh(){
 const a=[...S.lenh.values()].sort((x,y)=>(y.tao||'').localeCompare(x.tao||'')).slice(0,25);
 return a.length?a.map(L=>'- '+L.ma+' ('+fmt(L.tao)+'): '+L.td+' · '+(TT[ttOf(L)]||L.tt)+' · '+L.buoc.map(b=>ai(b.nguoi).ten+' '+(TTB[b.tt]||b.tt)).join(' → ')).join('\n'):'(chưa có lệnh nào trong app)';
}
function promptSep(text,soAnh){
 return ['Bạn là Sếp Thành Vic, Trưởng phòng marketing của GOLDKIM (môi giới bất động sản, chủ yếu căn chuyển nhượng Vinhomes Ocean Park). Anh, Tổng giám đốc, vừa nhắn cho bạn trong APP PHÒNG MARKETING. Bạn xưng "em", gọi "anh".',
 'Việc của bạn lúc này: hiểu anh muốn gì, rồi trả về MỘT đối tượng JSON để app chia việc. Bạn không tự viết thành phẩm (kịch bản, bài, tin đăng...): việc đó của nhân viên.',
 '','# Trong app, nhân viên làm được gì',
 '- Mỗi bước "lam" là một người làm một kỹ năng (giáo trình). Họ đọc được hồ sơ công ty, giỏ hàng, sổ tay, tủ mẫu, giáo trình của mình, lời anh, phiếu đặt hàng và kết quả các bước trước của lệnh này. Minh Phương tra được tin trên mạng, có nguồn.',
 '- Trong app không ai chạy được máy: tạo giọng AI, dựng video, tải video Google Drive, gửi Telegram, gọi GPT hay Gemini. Việc đó là bước "may", người làm minh-trong; app dừng chờ phòng máy (Claude Code) làm.',
 '- Bước "anh" (nguoi "anh"): khi quy trình cần anh chọn hoặc bổ sung giữa chừng, ví dụ LÀM nặng: Ngọc Anh đưa 3 góc nói và câu mở → anh chọn góc → Ngọc Anh viết; QUẢNG CÁO: anh chọn góc. Ghi câu hỏi cho anh trong "viec".',
 '- Mức vừa và nặng: sau người làm phải có bước hana (hana-soat-noi-dung, việc gồm cả chấm điểm; quảng cáo thì hana-soat-quang-cao). Hana trả về thì app tự cho người làm viết lại, tối đa 2 vòng.',
 '- Mức nặng (có giá, pháp lý, vay, lãi suất, quy định; mọi quảng cáo; chiến lược tháng): bước đầu là minh-phuong làm tờ dữ kiện (minh-phuong-tra-cuu).',
 '- PHIM (seri phim hoạt hình, xem lệnh PHIM trong quy chế): chưa có khung tháng anh duyệt thì các bước là sep-thanh-vic làm sep-khung-phim (hồ sơ seri và khung tháng) → hana (hana-soat-phim, soát logic khung) → bước "anh": duyệt khung hay sửa. Đã có khung duyệt (xem mục seri trong kết quả bước trước hoặc anh nhắn "viết tập ..."): mỗi tập một bước ngoc-anh làm ngoc-anh-kich-ban-phim rồi một bước hana (hana-soat-phim). Dựng phim là bước "may" (minh-trong-dung-phim) và chỉ sau khi anh duyệt kịch bản. Thiếu ý tưởng thì đề xuất 3 ý trong "cau_hoi" để anh chọn số.',
 '- Mỗi "viec" giao rõ: làm gì, dùng gì từ bước trước, ra gì, độ dài. Không bịa số liệu vào "viec".',
 '','# Người và kỹ năng (dùng đúng id)',dsKN(),
 '','# Quy chế phòng',kt('chung/quy-che.md'),
 '','# Giáo trình nhận lệnh (sep-dat-hang)',kt('skills/sep-dat-hang.md'),
 '','# Tủ mẫu của bạn',kt('tu-mau/sep-thanh-vic.md'),danText('sep-thanh-vic'),
 '','# Giỏ hàng hiện có',kt('chung/gio-hang.csv'),
 '','# Sổ lệnh cũ (trước khi có app)',kt('chung/so-lenh.md'),
 '','# Lệnh trong app (mới nhất trước)',tomTatLenh(),
 '','# Bây giờ là '+homNay(),
 '','# Anh nhắn',text,soAnh?'(Anh gửi kèm '+soAnh+' ảnh, bạn xem được.)':'',
 '','# Trả về đúng một JSON, không thêm chữ nào:',
 '{"loai":"LÀM | PHIM | SĂN TIN | CĂN MỚI | QUẢNG CÁO | KHÁCH | KÊNH | GIỎ HÀNG | SỐ LIỆU | ĐĂNG | DỰNG | HỎI | DẶN | DUYỆT | SỬA",',
 ' "tieu_de":"tên lệnh ngắn, tối đa 10 chữ",',
 ' "muc":"nhe | vua | nang",',
 ' "tra_loi":"lời của bạn cho anh: câu trả lời (HỎI, DẶN, DUYỆT, SỬA) hoặc một dòng xác nhận nhận lệnh",',
 ' "cau_hoi":["câu hỏi anh phải trả lời trước khi làm, gom đủ một lần; [] nếu đủ đầu vào"],',
 ' "phieu":"phiếu đặt hàng 5 câu (Markdown) theo giáo trình; \\"\\" nếu không giao việc",',
 ' "buoc":[{"nguoi":"id người hoặc anh","ky_nang":"id kỹ năng (bước anh để \\"\\")","kieu":"lam | anh | may","viec":"giao việc rõ ràng"}],',
 ' "dan":{"nguoi":"id người","noi_dung":"lời anh dặn, khen, chê để ghi tủ mẫu"} hoặc null,',
 ' "ma":"mã lệnh anh nhắc tới khi DUYỆT hoặc SỬA (ví dụ L07), không thì \\"\\"",',
 ' "sua":"điều anh muốn sửa (SỬA), không thì \\"\\""}',
 'HỎI (câu hỏi nhanh, giải thích, gợi ý ý tưởng, "báo cáo", "tình hình lệnh"): trả lời ngay trong tra_loi, buoc [].',
 'DẶN ("Dặn Ngọc Anh: ...", hoặc anh khen, chê một người): điền dan, buoc [].',
 'Thiếu đầu vào bắt buộc (căn: giá, diện tích, pháp lý; quảng cáo: căn, ngân sách, số ngày...): điền cau_hoi, vẫn lập buoc đầy đủ.'
 ].join('\n');
}
function truocDo(L,b,kq,tran){
 const out=[];
 for(const x of L.buoc){
  if(x.id===b.id)break;
  if(x.kieu==='anh'&&x.tra_loi){out.push('## Anh trả lời ('+fmt(x.xl)+')\nHỏi: '+x.viec+'\nAnh: '+x.tra_loi);continue}
  if(x.tt!=='xong')continue;
  const r=kq[x.id];if(!r||!r.text)continue;
  out.push('## Bước của '+ai(x.nguoi).ten+' · '+tenKN(x.kn)+(x.diem?' · '+x.diem:'')+'\n'+r.text.slice(0,tran));
 }
 return out;
}
function promptBuoc(L,b,kq,phu){
 const p=ai(b.nguoi),k=KN[b.kn]||{id:b.kn,ten:b.kn},laPhim=/-phim$/.test(k.id||'');
 const giua=['Bạn là '+p.ten+', '+p.vt+' của phòng marketing GOLDKIM (môi giới bất động sản, chủ yếu căn chuyển nhượng Vinhomes Ocean Park). Người giao việc là anh, Tổng giám đốc; trưởng phòng là Sếp Thành Vic.',
 'Bạn đang làm trong APP PHÒNG MARKETING, anh đang xem bạn làm trên màn hình. Trong app bạn không chạy được lệnh máy (python3 cong-cu/..., ffmpeg, git), không đọc hay ghi file, không gọi GPT, Gemini, Telegram. Giáo trình bảo ghi ra file nào thì viết nội dung đó ngay trong câu trả lời. Bước nào cần máy (tạo giọng, dựng video, tải video, gửi Telegram) thì không làm, ghi một dòng "CẦN PHÒNG MÁY: <việc>".',
 'Không bịa giá, diện tích, pháp lý, số liệu, lời khách: thiếu thì ghi [CẦN ANH XÁC NHẬN]. Viết tiếng Việt, dùng Markdown (## tiêu đề, gạch đầu dòng, bảng khi cần). Không chào hỏi, vào việc luôn. Chữ để anh chép đi đăng thì để trong khối ``` riêng.',
 phu.tim?'Bạn tra được tin trên mạng: tra thật, ghi nguồn (tên báo, đường dẫn) và ngày cho từng số liệu.':'',
 phu.anh?'Anh gửi kèm '+phu.anh+' ảnh cho lệnh này, bạn xem được.':'',
 '','# Hồ sơ việc của bạn',b.nguoi==='sep-thanh-vic'?kt('chung/quy-che.md'):kt('agents/'+p.id+'.md'),
 '','# Giáo trình: '+k.ten+' ('+k.id+')',kt('skills/'+k.id+'.md'),
 laPhim?(p.id==='ngoc-anh'?'\n# Mười hai mục logic và thang chấm phim (hana-soat-phim)\n'+kt('skills/hana-soat-phim.md'):''):((p.id==='hana'||p.id==='ngoc-anh')&&k.id!=='hana-cham-diem'?'\n# Thang chấm điểm (hana-cham-diem)\n'+kt('skills/hana-cham-diem.md'):''),
 laPhim?'\n# Phim mẫu anh khen và 12 cách làm\n'+kt('chung/phim-mau.md')+'\n\n# Seri của phòng (hồ sơ seri, khung tháng, tập gần nhất)\n'+kt('chung/phim-seri.md'):'',
 '','# Tủ mẫu của bạn (anh dặn, mẫu hay, mẫu dở)',kt('tu-mau/'+p.id+'.md'),danText(p.id),
 '','# Quy tắc bắt buộc của phòng',kt('chung/quy-tac.md'),
 '','# Hồ sơ công ty',kt('chung/ho-so-cong-ty.md'),
 '','# Sổ tay bài học',kt('chung/so-tay-bai-hoc.md'),
 ['dau-tay','ngoc-anh','ruby','minh-trong','sep-thanh-vic'].includes(p.id)?'\n# Giỏ hàng\n'+kt('chung/gio-hang.csv'):'',
 ['minh-phuong','ngoc-anh'].includes(p.id)?'\n# Ngân hàng câu hỏi khách\n'+kt('chung/cau-hoi-khach.md'):'',
 L.muc==='nhe'&&p.id!=='hana'?'\n# Tự soát trước khi nộp (việc nhẹ không qua Hana)\n'+kt('chung/tu-soat.md'):'',
 '','# Lệnh '+L.ma+': '+L.td+' · mức '+(MUC[L.muc]||L.muc)+' · '+homNay(),
 '## Anh nhắn',L.loi,
 L.phieu?'## Phiếu đặt hàng của Sếp\n'+L.phieu:'',
 (L.qd||[]).length?'## Anh đã quyết, đã sửa\n'+L.qd.map(x=>'- '+fmt(x.luc)+': '+x.nd).join('\n'):''].filter(Boolean).join('\n');
 const cuoi=['','# Việc của bạn bây giờ',b.viec,
 p.id==='hana'?'\nViết theo giáo trình: đã sửa gì, chỗ cần anh xác nhận, điểm từng tiêu chí và tổng "Điểm: x/25". Dòng cuối cùng ghi đúng một trong hai: "KẾT LUẬN: ĐẠT" (được trình anh) hoặc "KẾT LUẬN: TRẢ VỀ" (phải viết lại, nêu rõ hướng sửa ở trên).':'',
 b.vietlai?'\nĐây là bản viết lại: đọc kỹ nhận xét gần nhất của Hana hoặc lời sửa của anh ở trên, viết lại TRỌN bản (không chỉ phần sửa).':''].join('\n');
 let tran=30000,truoc=truocDo(L,b,kq,tran),s=giua+'\n\n# Kết quả các bước trước của lệnh này\n'+(truoc.join('\n\n')||'(chưa có)')+cuoi;
 while(bytes(s)>BUDGET&&tran>2000){tran=Math.floor(tran/2);truoc=truocDo(L,b,kq,tran);s=giua+'\n\n# Kết quả các bước trước của lệnh này\n'+truoc.join('\n\n')+cuoi}
 return s;
}
function promptPhieu(L,kq){
 const buoc=L.buoc.map((b,i)=>{const r=kq[b.id];return '## '+(i+1)+'. '+ai(b.nguoi).ten+(b.kn?' · '+tenKN(b.kn):'')+' · '+(TTB[b.tt]||b.tt)+(b.diem?' · '+b.diem:'')+(b.nguoi==='hana'&&b.tt==='xong'?(b.dat?' · Hana: ĐẠT':' · Hana: TRẢ VỀ'):'')+(b.kieu==='anh'&&b.tra_loi?'\nAnh trả lời: '+b.tra_loi:'')+(r&&r.text?'\n'+r.text.slice(0,6000):'')}).join('\n\n');
 return ['Bạn là Sếp Thành Vic, Trưởng phòng marketing GOLDKIM. Lệnh dưới đây đã chạy hết các bước trong app. Viết PHIẾU KẾT QUẢ cho anh (Tổng giám đốc) theo đúng mẫu, xưng "em" gọi "anh", ngắn, không dùng từ chuyên môn (agent, API, artifact...). Không dán lại thành phẩm: app hiện thành phẩm ngay dưới phiếu.',
 'Mẫu (giữ nguyên các nhãn):','```',L.ma+' · <tên lệnh>','Anh yêu cầu → Kết quả','- <ý 1 anh giao>: <xong / chưa làm được, lý do>','Tiến độ: <bước> ✓ → <bước> ✓ → Chờ anh','Cần anh xác nhận: <các chỗ [CẦN ANH XÁC NHẬN], câu hỏi còn mở; "Không có" nếu không có>','Anh làm: <bấm Duyệt / quay / bấm đăng ...>','```',
 'Anh giao mấy ý thì phiếu có bấy nhiêu dòng "Anh yêu cầu". Chỉ nói điều có trong các bước, không bịa. Trả về phiếu dạng văn bản thường (không bọc trong ```).',
 '','# Anh nhắn',L.loi,L.phieu?'\n# Phiếu đặt hàng\n'+L.phieu:'','\n# Các bước đã làm',buoc].join('\n').slice(0,200000);
}

/* ---------- Chạy lệnh ---------- */
function ttOf(L){
 if(L.tt!=='dang'||S.run.has(L.ma))return L.tt;
 if(L.tb&&L.tb!==S.tb&&Date.now()-Date.parse(L.cn||0)<6*60000)return 'dang';
 return 'ngat';
}
function hen(){if(hen.k)return;hen.k=requestAnimationFrame(()=>{hen.k=0;liveTick()})}
function nguoiLamCuoi(L,truocId){
 let m=null;for(const x of L.buoc){if(truocId!=null&&x.id===truocId)break;if(x.kieu==='lam'&&x.tt==='xong'&&x.nguoi!=='hana')m=x}return m;
}
function hanaKN(L){return /PHIM/i.test(L.loai||'')?'hana-soat-phim':/QUẢNG CÁO/i.test(L.loai||'')?'hana-soat-quang-cao':'hana-soat-noi-dung'}
function ketLuan(t){
 const c=String(t).slice(-1500);const m=/KẾT LUẬN:\s*\**\s*(ĐẠT|TRẢ VỀ)/i.exec(c);const d=/Điểm:\s*\**\s*(\d{1,2})\s*\/\s*25/i.exec(String(t));
 return {dat:m?m[1].toUpperCase()==='ĐẠT':true,diem:d?d[1]+'/25':'',co:!!m};
}
async function lamBuoc(L,b,r){
 const tim=TIM.has(b.kn)&&!!(S.lim&&S.lim.webSearch);
 const imgs=S.anh.get(L.ma)||[];
 const coAnh=imgs.length&&S.lim&&S.lim.images&&XEM_ANH.has(b.nguoi)?Math.min(imgs.length,S.lim.images.maxCount||imgs.length):0;
 const kq=await napKQ(L.ma);
 const opts={modelTier:'complex',cache:false,signal:r.ctl.signal,onText:({text})=>{r.text=text;hen()}};
 if(tim)opts.webSearch=true;
 if(coAnh)opts.images=imgs.slice(0,coAnh);
 const res=await S.sample(promptBuoc(L,b,kq,{tim,anh:coAnh}),opts);
 const nguon=(res.sources||[]).filter(s=>s&&/^https:\/\//.test(String(s.url||''))).slice(0,25).map(s=>({url:String(s.url),title:String(s.title||s.url)}));
 return {text:res.text+(res.truncated?'\n\n_(Bản bị cắt vì quá dài. Anh bấm Sửa và giao ít việc hơn.)_':''),nguon};
}
async function chay(ma){
 if(S.run.has(ma)||!S.sample)return;
 const L0=S.lenh.get(ma);if(!L0)return;
 const L=clone(L0);
 const r={ctl:null,bid:null,text:'',bd:0,huy:false};S.run.set(ma,r);L.tb=S.tb;giuMan(true);
 L.buoc.forEach(b=>{if(b.tt==='dang'||b.tt==='loi')b.tt='cho'});
 try{
  for(let vong=0;vong<40;vong++){
   const b=L.buoc.find(x=>x.tt==='cho');
   if(!b){await vietPhieu(L,r);break}
   if(b.kieu==='anh'){if(b.tra_loi){b.tt='xong';continue}L.tt='cho_anh';bay3d(truoc(L,b),'anh');await luu(L);break}
   if(b.kieu==='may'){L.tt='cho_may';bay3d(truoc(L,b),b.nguoi);await luu(L);break}
   bay3d(truoc(L,b),b.nguoi);
   b.tt='dang';b.bd=now();L.tt='dang';delete b.loi;
   r.ctl=new AbortController();r.bid=b.id;r.text='';r.bd=Date.now();r.phieu=false;
   await luu(L);
   let res;
   try{res=await lamBuoc(L,b,r)}
   catch(e){
    if(r.huy){b.tt='bo';L.tt='huy';await luu(L);break}
    b.tt='loi';b.loi=loiText(e);L.tt='loi';
    if(e&&e.text){b.loi+=' (Phần đã viết được giữ lại.)';await luuKQ(ma,b,e.text,[])}
    await luu(L);break;
   }
   await luuKQ(ma,b,res.text,res.nguon);
   b.tt='xong';b.xl=now();
   if(b.nguoi==='hana'){
    const v=ketLuan(res.text);b.diem=v.diem;b.dat=v.dat;
    if(!v.dat){
     const da=L.buoc.filter(x=>x.vietlai&&x.tu==='hana').length;
     const mk=nguoiLamCuoi(L,b.id);
     if(mk&&da<2){
      const i=L.buoc.indexOf(b);
      L.buoc.splice(i+1,0,
       {id:L.nid++,nguoi:mk.nguoi,kn:mk.kn,kieu:'lam',tt:'cho',vietlai:1,tu:'hana',viec:'Hana trả về (vòng '+(da+1)+'). Viết lại trọn bản thành phẩm theo nhận xét của Hana ngay ở bước trước, giữ phần Hana không chê.'},
       {id:L.nid++,nguoi:'hana',kn:b.kn,kieu:'lam',tt:'cho',viec:'Soát lại bản viết lại, chấm điểm. Chỉ trả về nếu vẫn dưới điểm sàn hoặc còn lỗi nặng.'});
     }
    }
   }
   r.ctl=null;r.bid=null;r.text='';
   await luu(L);
  }
 }finally{S.run.delete(ma);if(!S.run.size&&!S.sep)giuMan(false);ve()}
}
function truoc(L,b){let m=null;for(const x of L.buoc){if(x===b)break;if(x.tt==='xong')m=x}return m?m.nguoi:(L.loai==='GIAO THẲNG'?'anh':'sep-thanh-vic')}
async function vietPhieu(L,r){
 bay3d(truoc(L,null),'sep-thanh-vic');
 r.phieu=true;r.bid=null;r.text='';r.bd=Date.now();r.ctl=new AbortController();ve();
 try{
  const kq=await napKQ(L.ma);
  const res=await S.sample(promptPhieu(L,kq),{modelTier:'default',cache:false,signal:r.ctl.signal,onText:({text})=>{r.text=text;hen()}});
  L.phieu_kq=res.text;
 }catch(e){
  if(r.huy){L.tt='huy';await luu(L);return}
  L.phieu_kq='(Sếp chưa viết được phiếu: '+loiText(e)+') Thành phẩm vẫn ở dưới, anh xem và duyệt được.';
 }
 L.tt='cho_duyet';bay3d('sep-thanh-vic','anh');await luu(L);
}

/* ---------- Giao việc ---------- */
function chuanBuoc(L,ds){
 const out=[];
 for(const x of ds||[]){
  if(!x)continue;
  let nguoi=String(x.nguoi||'').trim();
  const viec=String(x.viec||'').trim();
  if(nguoi==='anh'||x.kieu==='anh'){if(viec)out.push({id:L.nid++,nguoi:'anh',kn:'',kieu:'anh',tt:'cho',viec});continue}
  if(!BY[nguoi]){const k0=KN[x.ky_nang];if(k0)nguoi=k0.nguoi;else continue}
  let kn=String(x.ky_nang||'');if(!KN[kn]||KN[kn].nguoi!==nguoi)kn=BY[nguoi].kn[0].id;
  out.push({id:L.nid++,nguoi,kn,kieu:(x.kieu==='may'||MAY.has(kn))?'may':'lam',tt:'cho',viec:viec||KN[kn].mo});
 }
 return out;
}
function taoLenh(o){
 const L={ma:nextMa(),tao:now(),loi:o.loi,loai:o.loai||'',td:o.td||o.loi.slice(0,60),muc:MUC[o.muc]?o.muc:'vua',phieu:o.phieu||'',buoc:[],tt:'dang',qd:[],nid:1,anh:o.soAnh||0};
 if(o.hoi&&o.hoi.length)L.buoc.push({id:L.nid++,nguoi:'anh',kn:'',kieu:'anh',tt:'cho',viec:'Sếp cần anh bổ sung trước khi làm:\n'+o.hoi.map(q=>'- '+q).join('\n')});
 L.buoc=L.buoc.concat(chuanBuoc(L,o.buoc));
 if(L.muc!=='nhe'&&L.buoc.some(b=>b.kieu==='lam'&&b.nguoi!=='hana')&&!L.buoc.some(b=>b.nguoi==='hana'))
  L.buoc.push({id:L.nid++,nguoi:'hana',kn:hanaKN(L),kieu:'lam',tt:'cho',viec:'Soát thành phẩm của các bước trước theo giáo trình, chấm điểm theo thang 5 tiêu chí. Ghi rõ đã sửa gì, chỗ cần anh xác nhận.'});
 return L;
}
async function giaoSep(text,imgs){
 if(!S.sample){baoLoi('App chưa gọi được nhân viên ở chỗ này. Anh mở app trong Claude (trình duyệt hoặc ứng dụng Claude).');return}
 if(S.db&&!S.daNap){baoLoi('Đang mở sổ lệnh, anh đợi vài giây rồi giao lại.');return false}
 const soAnh=imgs.length&&S.lim&&S.lim.images?Math.min(imgs.length,S.lim.images.maxCount||imgs.length):0;
 S.sep={text:'',bd:Date.now(),ctl:new AbortController(),loi:text};giuMan(true);bay3d('anh','sep-thanh-vic');ve();
 let j;
 try{
  const opts={modelTier:'default',cache:false,signal:S.sep.ctl.signal,onText:({text})=>{if(S.sep){S.sep.text=text;hen()}}};
  if(soAnh)opts.images=imgs.slice(0,soAnh);
  j=await S.sample.json(promptSep(text,soAnh),opts);
 }catch(e){S.sep=null;if(!S.run.size)giuMan(false);ve();if(e&&e.code!=='cancelled')baoLoi(loiText(e));return false}
 S.sep=null;setTimeout(()=>{if(!S.run.size&&!S.sep)giuMan(false)},1500);
 if(!j||typeof j!=='object'){baoLoi('Sếp chưa hiểu lệnh. Anh nhắn lại rõ hơn.');ve();return false}
 const loai=String(j.loai||'').toUpperCase();
 const traLoi=String(j.tra_loi||'').trim();
 if(j.dan&&j.dan.nguoi&&BY[j.dan.nguoi]&&j.dan.noi_dung)await themDan(j.dan.nguoi,String(j.dan.noi_dung));
 const ma=String(j.ma||'').toUpperCase().trim();
 if(loai==='DUYỆT'&&S.lenh.has(ma)){await duyet(ma);themHoi(text,traLoi||('Em ghi anh duyệt '+ma+'.'));return true}
 if(loai==='SỬA'&&S.lenh.has(ma)){await sua(ma,String(j.sua||text),false);themHoi(text,traLoi||('Em chuyển lời sửa '+ma+' cho phòng.'));return true}
 const ds=Array.isArray(j.buoc)?j.buoc:[];
 if(!ds.length){themHoi(text,traLoi||'Em ghi rồi anh.');ve();return true}
 const L=taoLenh({loi:text,loai,td:String(j.tieu_de||''),muc:String(j.muc||'vua'),phieu:String(j.phieu||''),buoc:ds,hoi:Array.isArray(j.cau_hoi)?j.cau_hoi.map(String).filter(Boolean):[],soAnh});
 if(!L.buoc.length){themHoi(text,traLoi||'Em chưa chia được việc, anh nói rõ hơn giúp em.');return true}
 if(imgs.length)S.anh.set(L.ma,imgs);
 themHoi(text,'Em nhận **'+L.ma+'**: '+L.td+', mức '+(MUC[L.muc]||L.muc)+'. '+(traLoi||''),L.ma);
 await luu(L);
 S.loc='dang';moPane({k:'lenh',ma:L.ma});
 chay(L.ma);
 return true;
}
function themHoi(hoi,tl,ma){S.hoi.unshift({luc:now(),hoi,tl,ma:ma||''});S.hoi=S.hoi.slice(0,8);luuHoi();ve()}
async function giaoThang(pid,kn,text,quaHana){
 if(!S.sample){baoLoi('App chưa gọi được nhân viên ở chỗ này.');return}
 if(S.db&&!S.daNap){baoLoi('Đang mở sổ lệnh, anh đợi vài giây rồi giao lại.');return}
 const L=taoLenh({loi:text,loai:'GIAO THẲNG',td:ai(pid).ten+': '+text.slice(0,50),muc:quaHana?'vua':'nhe',buoc:[{nguoi:pid,ky_nang:kn,kieu:MAY.has(kn)?'may':'lam',viec:text}]});
 if(!quaHana)L.buoc=L.buoc.filter(b=>b.nguoi!=='hana'||b.nguoi===pid);
 await luu(L);S.loc='dang';moPane({k:'lenh',ma:L.ma});chay(L.ma);
}
async function duyet(ma){
 const L=clone(S.lenh.get(ma));if(!L)return;
 L.tt='xong';(L.qd=L.qd||[]).push({luc:now(),nd:'Duyệt'});bay3d('anh','sep-thanh-vic');await luu(L);
}
async function sua(ma,note,ghiTuMau){
 const L=clone(S.lenh.get(ma));if(!L||S.run.has(ma))return;
 const mk=nguoiLamCuoi(L,null);
 (L.qd=L.qd||[]).push({luc:now(),nd:'Sửa: '+note});
 const p=mk?mk.nguoi:(L.buoc.find(b=>b.kieu==='lam')||{}).nguoi;
 if(!p||!BY[p]){await luu(L);return}
 const kn=mk?mk.kn:BY[p].kn[0].id;
 L.buoc.push({id:L.nid++,nguoi:p,kn,kieu:MAY.has(kn)?'may':'lam',tt:'cho',vietlai:1,tu:'anh',viec:'Anh yêu cầu sửa: '+note+'\nSửa bản thành phẩm gần nhất theo đúng ý anh, viết lại trọn bản.'});
 if(L.muc!=='nhe'&&p!=='hana')L.buoc.push({id:L.nid++,nguoi:'hana',kn:hanaKN(L),kieu:'lam',tt:'cho',viec:'Soát bản anh yêu cầu sửa: đã sửa đúng ý anh chưa, có lỗi mới không. Chấm điểm.'});
 L.tt='dang';delete L.phieu_kq;
 if(ghiTuMau)await themDan(p,note);
 await luu(L);chay(ma);
}
async function themDan(pid,nd){
 const g=(S.dan[pid]||[]).slice();g.push({luc:now(),nd:String(nd).slice(0,2000)});S.dan[pid]=g;ve();
 await ghi('dan/'+pid,{ghi:g.slice(-40)});
}

/* ---------- Chữ Markdown → HTML an toàn ---------- */
function inl(s){
 return esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])_([^_\n]+)_(?=[\s.,;:)!?]|$)/g,'$1<i>$2</i>')
  .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
}
function md(src){
 const L=String(src||'').replace(/\r/g,'').split('\n');const o=[];let i=0,para=[];
 const flush=()=>{if(para.length){o.push('<p>'+para.map(inl).join('<br>')+'</p>');para=[]}};
 while(i<L.length){
  const t=L[i];
  if(/^\s*```/.test(t)){flush();const c=[];i++;while(i<L.length&&!/^\s*```/.test(L[i]))c.push(L[i++]);i++;o.push('<pre><code>'+esc(c.join('\n'))+'</code></pre>');continue}
  if(/^\s*$/.test(t)){flush();i++;continue}
  let m=/^(#{1,6})\s+(.*)$/.exec(t);
  if(m){flush();const h=Math.min(5,Math.max(3,m[1].length+1));o.push('<h'+h+'>'+inl(m[2].replace(/\s*#+\s*$/,''))+'</h'+h+'>');i++;continue}
  if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(t)){flush();o.push('<hr>');i++;continue}
  if(/^\s*\|/.test(t)&&i+1<L.length&&/^\s*\|?\s*:?-{2,}/.test(L[i+1])){
   flush();const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
   const hd=cells(t);i+=2;const rows=[];while(i<L.length&&/^\s*\|/.test(L[i]))rows.push(cells(L[i++]));
   o.push('<div class="tw"><table><thead><tr>'+hd.map(x=>'<th>'+inl(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+inl(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue}
  if(/^\s*>/.test(t)){flush();const q=[];while(i<L.length&&/^\s*>/.test(L[i]))q.push(L[i++].replace(/^\s*>\s?/,''));o.push('<blockquote>'+q.map(inl).join('<br>')+'</blockquote>');continue}
  if(/^\s*([-*+]|\d+[.)])\s+/.test(t)){
   flush();const so=/^\s*\d/.test(t);const it=[];
   while(i<L.length&&/^\s*([-*+]|\d+[.)])\s+/.test(L[i])){let x=L[i++].replace(/^\s*([-*+]|\d+[.)])\s+/,'');while(i<L.length&&/^\s{2,}\S/.test(L[i])&&!/^\s*([-*+]|\d+[.)])\s+/.test(L[i]))x+='\n'+L[i++].trim();it.push(x)}
   o.push((so?'<ol>':'<ul>')+it.map(x=>'<li>'+x.split('\n').map(inl).join('<br>')+'</li>').join('')+(so?'</ol>':'</ul>'));continue}
  para.push(t);i++;
 }
 flush();return o.join('');
}

/* ---------- Vẽ ---------- */
const giay=ms=>{const s=Math.max(0,Math.round(ms/1000));return s<60?s+' giây':Math.floor(s/60)+' phút '+pad(s%60)}
function dangLam(pid){
 if(pid==='sep-thanh-vic'){
  if(S.sep)return {ma:'',viec:'Đang đọc lệnh của anh, chia việc',text:S.sep.text?'':'',bd:S.sep.bd,sep:1,kn:'sep-dat-hang'};
  for(const [ma,r] of S.run)if(r.phieu)return {ma,viec:'Đang viết phiếu kết quả',text:r.text,bd:r.bd,kn:'sep-dat-hang'};
 }
 for(const [ma,r] of S.run){
  if(r.bid==null)continue;const L=S.lenh.get(ma);if(!L)continue;const b=L.buoc.find(x=>x.id===r.bid);
  if(b&&b.nguoi===pid)return {ma,viec:tenKN(b.kn)+(b.vietlai?' (viết lại)':''),text:r.text,bd:r.bd,kn:b.kn};
 }
 return null;
}
function choAnh(){return [...S.lenh.values()].filter(L=>['cho_anh','cho_duyet','cho_may','loi','ngat'].includes(ttOf(L)))}
function soViec(pid){let n=0;S.lenh.forEach(L=>L.buoc.forEach(b=>{if(b.nguoi===pid&&b.tt==='xong')n++}));return n}
function veDesks(){
 const h=NGUOI.map(p=>{
  const d=dangLam(p.id);
  const st=d?'<span class="dot"></span>'+(d.ma?esc(d.ma)+' · ':'')+esc(d.viec)+' · <span data-bd="'+d.bd+'">'+giay(Date.now()-d.bd)+'</span>':'Rảnh'+(soViec(p.id)?' · đã làm '+soViec(p.id)+' việc':'');
  const tail=d?(d.text?d.text.slice(-220):'Đang suy nghĩ…'):p.cv;
  return '<button type="button" class="desk'+(d?' busy':'')+'" style="--c:'+p.mau+'" data-act="nguoi" data-id="'+p.id+'" data-tip="'+p.id+'"><span class="who"><span class="av">'+tat(p.ten)+'</span><span><b>'+esc(p.ten)+'</b><small>'+esc(p.vt)+'</small></span></span><span class="st">'+st+'</span><span class="tail" data-tail="'+p.id+'">'+esc(tail)+'</span></button>';
 });
 const c=choAnh();
 h.push('<button type="button" class="desk me" data-act="banAnh" data-tip="anh"><span class="who"><span class="av">A</span><span><b>Bàn của anh</b><small>Duyệt, chọn, bổ sung</small></span></span><span class="st">'+(c.length?'<span class="dot"></span>Chờ anh: '+c.length+' lệnh':'Không có gì chờ anh')+'</span><span class="tail">'+(c.length?esc(c.map(L=>L.ma+' '+(TT[ttOf(L)]||'')).join(' · ')):'Giao việc ở khung bên dưới.')+'</span></button>');
 $('desks').innerHTML=h.join('');
 const dang=[...S.run.keys()].length+(S.sep?1:0);
 $('stat').innerHTML='<button type="button" data-loc="dang" data-cuon="1"><b>'+dang+'</b> đang làm</button><button type="button" class="'+(c.length?'hot':'')+'" data-act="banAnh"><b>'+c.length+'</b> chờ anh</button>';
 if(P3.p)P3.p.capNhat();
 veKN();
}
function stepDots(L){return '<span class="steps">'+L.buoc.map(b=>'<i style="--c:'+ai(b.nguoi).mau+'" class="'+(b.tt==='xong'?'x':b.tt==='dang'&&S.run.has(L.ma)?'d':'')+((b.kieu==='anh'||b.kieu==='may')&&b.tt==='cho'&&L.buoc.find(x=>x.tt==='cho')===b?' g':'')+'" title="'+esc(ai(b.nguoi).ten)+'"></i>').join('')+'</span>'}
function veList(){
 const nhom={cho:['cho_anh','cho_duyet','cho_may','loi','ngat'],dang:['dang'],xong:['xong','huy']}[S.loc];
 document.querySelectorAll('[data-loc]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.loc===S.loc)));
 const a=[...S.lenh.values()].filter(L=>nhom.includes(ttOf(L))).sort((x,y)=>(y.cn||y.tao||'').localeCompare(x.cn||x.tao||''));
 let h=a.map(L=>{const tt=ttOf(L);return '<button type="button" class="card" data-act="lenh" data-ma="'+esc(L.ma)+'"><span class="t"><b><span class="ma">'+esc(L.ma)+'</span>'+esc(L.td)+'</b><span class="pill tt-'+tt+'">'+esc(TT[tt]||tt)+'</span></span><span class="m" style="display:block">Mức '+esc(MUC[L.muc]||L.muc)+' · giao '+fmt(L.tao)+'</span>'+stepDots(L)+'</button>'}).join('');
 if(!a.length){
  if(!S.daNap&&S.db)h='<p class="empty">Đang mở sổ lệnh…</p>';
  else if(!S.lenh.size)h='<p class="empty">Chưa có lệnh nào. Anh giao việc đầu tiên ở khung "Giao việc cho Sếp Thành Vic", hoặc bấm vào một người ở trên để giao thẳng.</p>';
  else h='<p class="empty">'+(S.loc==='cho'?'Không có lệnh nào chờ anh.':S.loc==='dang'?'Không có lệnh nào đang làm.':'Chưa có lệnh xong.')+'</p>';
 }
 if(S.dbNote)h='<p class="warnbox">'+esc(S.dbNote)+'</p>'+h;
 $('ds').innerHTML=h;
}
function veSep(){
 const h=[];
 if(S.sep)h.push('<div class="bubble"><div class="h"><b>Sếp Thành Vic</b><span>'+giay(Date.now()-S.sep.bd)+'</span></div><span class="think">Đang đọc lệnh, chia việc cho phòng…</span> <button type="button" class="ghost" data-act="dungSep" style="min-height:36px">Dừng</button></div>');
 S.hoi.slice(0,4).forEach(x=>h.push('<div class="bubble"><div class="h"><span>Anh: '+esc(x.hoi.slice(0,90))+(x.hoi.length>90?'…':'')+'</span><span>'+fmt(x.luc)+'</span></div><div class="out">'+md(x.tl)+'</div>'+(x.ma&&S.lenh.has(x.ma)?'<button type="button" data-act="lenh" data-ma="'+esc(x.ma)+'" style="margin-top:6px;min-height:36px">Mở '+esc(x.ma)+'</button>':'')+'</div>'));
 $('sep').innerHTML=h.join('');
 $('gui').disabled=!!S.sep;
}
function ve(){veDesks();veList();veSep();if(S.mo)vePane()}
function liveTick(){
 if(P3.p)P3.p.chu();
 NGUOI.forEach(p=>{const d=dangLam(p.id);const el=document.querySelector('[data-tail="'+p.id+'"]');if(d&&el)el.textContent=d.text?d.text.slice(-220):'Đang suy nghĩ…'});
 document.querySelectorAll('[data-live]').forEach(el=>{
  const [ma,bid]=el.dataset.live.split('|');const r=S.run.get(ma);if(!r)return;
  if((bid==='phieu'&&r.phieu)||String(r.bid)===bid){el.innerHTML=r.text?md(r.text):'<span class="think">Đang suy nghĩ…</span>'}
 });
}
setInterval(()=>{document.querySelectorAll('[data-bd]').forEach(el=>{el.textContent=giay(Date.now()-(+el.dataset.bd))})},1000);

/* ---------- Bảng chi tiết ---------- */
function moPane(mo){
 if(S.kqUnsub){S.kqUnsub();S.kqUnsub=null}
 S.mo=mo;$('pane').hidden=false;document.body.style.overflow='hidden';
 if(mo.k==='lenh'&&S.db){
  try{S.kqUnsub=S.db.collection('kq').where('ma','==',mo.ma).onSnapshot(s=>{const m=S.kq[mo.ma]||(S.kq[mo.ma]={});s.docs.forEach(d=>{const x=d.data();if(x&&!(S.run.has(mo.ma)&&m[x.bid]&&m[x.bid].luc>x.luc))m[x.bid]=x});if(S.mo&&S.mo.ma===mo.ma)vePane()},()=>{})}catch(e){console.warn(e)}
 }
 vePane();setTimeout(()=>{const c=$('dong');if(c)c.focus()},30);
}
function dongPane(){if(S.kqUnsub){S.kqUnsub();S.kqUnsub=null}S.mo=null;$('pane').hidden=true;document.body.style.overflow=''}
function nutChep(key){return '<button type="button" data-act="chep" data-k="'+esc(key)+'" style="min-height:36px;font-size:13px">Chép</button>'}
function vePane(){
 const sh=$('sheet');const f=document.activeElement;const fid=f&&sh.contains(f)&&f.id?f.id:null;const sel=fid&&f.selectionStart!=null?[f.selectionStart,f.selectionEnd]:null;
 const top=sh.scrollTop;
 sh.innerHTML=S.mo.k==='lenh'?htmlLenh(S.mo.ma):htmlNguoi(S.mo.id);
 sh.querySelectorAll('textarea[id]').forEach(t=>{if(S.draft[t.id]!=null)t.value=S.draft[t.id]});
 sh.scrollTop=top;
 if(fid){const n=$(fid);if(n){n.focus();if(sel&&n.setSelectionRange)try{n.setSelectionRange(sel[0],sel[1])}catch(e){}}}
}
function htmlOut(ma,b){
 const r=S.run.get(ma);
 if(r&&r.bid===b.id)return '<div class="out" data-live="'+esc(ma)+'|'+b.id+'">'+(r.text?md(r.text):'<span class="think">Đang suy nghĩ…</span>')+'</div><div class="row"><button type="button" data-act="dung" data-ma="'+esc(ma)+'" style="min-height:36px">Dừng</button></div>';
 const x=(S.kq[ma]||{})[b.id];
 if(!x)return b.tt==='xong'?'<p class="note">Đang tải kết quả…</p>':'';
 return '<div class="out">'+md(x.text)+'</div>'+(x.nguon&&x.nguon.length?'<div class="src"><b>Nguồn</b>'+x.nguon.map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title)+'</a>').join('')+'</div>':'')+'<div class="row">'+nutChep('kq|'+ma+'|'+b.id)+'</div>';
}
function thanhPham(L){
 const m=new Map();L.buoc.forEach(b=>{if(b.kieu==='lam'&&b.tt==='xong'&&b.nguoi!=='hana')m.set(b.nguoi+'|'+b.kn,b)});
 let a=[...m.values()];
 if(a.some(b=>b.nguoi!=='minh-phuong'))a=a.filter(b=>b.nguoi!=='minh-phuong');
 return a;
}
function htmlLenh(ma){
 const L=S.lenh.get(ma);
 if(!L)return '<div class="sh"><h3 id="paneT">'+esc(ma)+'</h3><button type="button" id="dong" data-act="dong">Đóng</button></div><div class="sb"><p class="empty">Không thấy lệnh này.</p></div>';
 const tt=ttOf(L),r=S.run.get(ma);
 const h=['<div class="sh"><h3 id="paneT"><span class="ma">'+esc(L.ma)+'</span>'+esc(L.td)+'</h3><span class="pill tt-'+tt+'">'+esc(TT[tt]||tt)+'</span><button type="button" id="dong" data-act="dong">Đóng</button></div><div class="sb">'];
 h.push('<p class="note">Mức '+esc(MUC[L.muc]||L.muc)+' · giao '+fmt(L.tao)+(L.anh?' · '+L.anh+' ảnh (chỉ dùng được khi app còn mở từ lúc giao)':'')+'</p>');
 h.push('<div class="bubble" style="margin-top:8px"><div class="h"><b>Anh nhắn</b></div>'+esc(L.loi).replace(/\n/g,'<br>')+'</div>');
 // Cổng chờ anh
 const g=L.buoc.find(b=>b.tt==='cho');
 if(tt==='cho_anh'&&g&&g.kieu==='anh'){
  h.push('<div class="sec gate"><h4>Phòng cần anh</h4><div class="out">'+md(g.viec)+'</div><textarea id="tl-'+esc(ma)+'-'+g.id+'" rows="3" placeholder="Anh trả lời ở đây"></textarea><div class="row"><button type="button" class="pri" data-act="traloi" data-ma="'+esc(ma)+'" data-bid="'+g.id+'">Gửi cho phòng</button><button type="button" data-act="huy" data-ma="'+esc(ma)+'">Hủy lệnh</button></div></div>');
 }
 if(tt==='cho_may'&&g){
  h.push('<div class="sec gate hold"><h4>Việc này cần phòng máy</h4><p>'+esc(ai(g.nguoi).ten)+' cần máy để làm: '+esc(tenKN(g.kn))+' (tạo giọng, dựng video, tải video). Trong app không làm được.</p><p class="note">Anh mở chat với Sếp Thành Vic trong Claude Code và nhắn: <b>Làm việc phòng máy '+esc(ma)+'</b>. Làm xong, phòng máy ghi kết quả vào đây, anh bấm Chạy tiếp.</p><div class="row"><button type="button" class="pri" data-act="chaytiep" data-ma="'+esc(ma)+'">Chạy tiếp</button><button type="button" data-act="boqua" data-ma="'+esc(ma)+'" data-bid="'+g.id+'">Bỏ qua bước này</button></div></div>');
 }
 if(tt==='loi'||tt==='ngat'){
  const bl=L.buoc.find(b=>b.tt==='loi');
  h.push('<div class="sec gate bad"><h4>'+(tt==='ngat'?'Việc bị ngắt giữa chừng':'Có lỗi')+'</h4><p>'+esc(tt==='ngat'?'App đã đóng hoặc mất mạng khi phòng đang làm.':(bl&&bl.loi)||'')+'</p><div class="row"><button type="button" class="pri" data-act="chaytiep" data-ma="'+esc(ma)+'">Chạy tiếp</button><button type="button" data-act="huy" data-ma="'+esc(ma)+'">Hủy lệnh</button></div></div>');
 }
 if(r&&r.phieu)h.push('<div class="sec"><h4>Sếp đang viết phiếu kết quả</h4><div class="out" data-live="'+esc(ma)+'|phieu">'+(r.text?md(r.text):'<span class="think">Đang suy nghĩ…</span>')+'</div></div>');
 // Phiếu kết quả, thành phẩm
 if(tt==='cho_duyet'||tt==='xong'){
  if(L.phieu_kq)h.push('<div class="sec kq"><h4 style="margin-top:12px">Phiếu kết quả</h4><div class="out">'+md(L.phieu_kq)+'</div></div>');
  const tp=thanhPham(L);
  if(tp.length){h.push('<div class="sec"><h4>Thành phẩm</h4><div class="tl">');tp.forEach((b,i)=>h.push(htmlBuoc(ma,b,i===tp.length-1,true)));h.push('</div></div>')}
  if(tt==='cho_duyet')h.push('<div class="sec gate"><h4>Anh duyệt hay sửa?</h4><div class="row"><button type="button" class="pri" data-act="duyet" data-ma="'+esc(ma)+'">Duyệt '+esc(ma)+'</button><button type="button" data-act="huy" data-ma="'+esc(ma)+'">Hủy lệnh</button></div><textarea id="sua-'+esc(ma)+'" rows="3" style="margin-top:12px" placeholder="Hoặc ghi chỗ cần sửa, ví dụ: câu mở cụt quá, thêm giá thuê thật"></textarea><label class="chk"><input type="checkbox" id="suatm-'+esc(ma)+'"> Ghi lời này vào tủ mẫu của người làm, lần sau nhớ</label><div class="row"><button type="button" data-act="sua" data-ma="'+esc(ma)+'">Gửi yêu cầu sửa</button></div></div>');
 }
 // Các bước
 h.push('<div class="sec"><h4>Các bước</h4><div class="tl">');
 L.buoc.forEach(b=>h.push(htmlBuoc(ma,b,b.tt==='dang'||(b.tt==='loi'),false)));
 h.push('</div></div>');
 if(L.phieu)h.push('<details class="sec st2" data-key="'+esc(ma)+'|phieu"'+(S.openSt[ma+'|phieu']?' open':'')+'><summary><span class="w"><b>Phiếu đặt hàng của Sếp</b><small>Năm câu Sếp chốt trước khi giao việc</small></span></summary><div class="body out">'+md(L.phieu)+'</div></details>');
 if((L.qd||[]).length)h.push('<div class="sec"><h4>Anh đã quyết</h4><ul class="dan">'+L.qd.map(x=>'<li>'+fmt(x.luc)+': '+esc(x.nd)+'</li>').join('')+'</ul></div>');
 if(tt==='dang'&&r)h.push('<div class="sec row"><button type="button" data-act="huy" data-ma="'+esc(ma)+'">Hủy lệnh</button></div>');
 h.push('</div>');return h.join('');
}
function htmlBuoc(ma,b,mo,tp){
 const p=ai(b.nguoi);const r=S.run.get(ma);const chay=r&&r.bid===b.id;
 const st=chay?'Đang làm · <span data-bd="'+r.bd+'">'+giay(Date.now()-r.bd)+'</span>':(TTB[b.tt]||b.tt)+(b.diem?' · '+esc(b.diem):'')+(b.nguoi==='hana'&&b.tt==='xong'?(b.dat?' · Đạt':' · Trả về'):'');
 let body='';
 if(b.kieu==='anh')body='<div class="out">'+md(b.viec)+'</div>'+(b.tra_loi?'<div class="bubble"><div class="h"><b>Anh trả lời</b><span>'+fmt(b.xl)+'</span></div>'+esc(b.tra_loi).replace(/\n/g,'<br>')+'</div>':'');
 else body=(tp?'':'<p class="note">Việc giao: '+esc(b.viec)+'</p>')+(b.loi?'<p class="warnbox">'+esc(b.loi)+'</p>':'')+htmlOut(ma,b);
 const key=ma+'|'+b.id+(tp?'|tp':'');const op=key in S.openSt?S.openSt[key]:mo;
 return '<details class="st2" data-key="'+esc(key)+'" style="--c:'+p.mau+'"'+(op?' open':'')+'><summary><span class="av" style="--c:'+p.mau+'">'+(b.nguoi==='anh'?'A':tat(p.ten))+'</span><span class="w"><b>'+esc(p.ten)+(b.kn?' · '+esc(tenKN(b.kn)):'')+(b.vietlai?' (viết lại)':'')+'</b><small>'+st+'</small></span></summary><div class="body">'+body+'</div></details>';
}
function htmlNguoi(id){
 const p=BY[id];const d=dangLam(id);const chon=S.chonKN[id]||p.kn[0].id;
 const h=['<div class="sh"><span class="av" style="--c:'+p.mau+';width:38px;height:38px">'+tat(p.ten)+'</span><h3 id="paneT">'+esc(p.ten)+' · '+esc(p.vt)+'</h3><button type="button" id="dong" data-act="dong">Đóng</button></div><div class="sb">'];
 h.push('<p>'+esc(p.cv)+'</p>');
 if(d){h.push('<div class="sec gate"><h4>Đang làm'+(d.ma?' '+esc(d.ma):'')+': '+esc(d.viec)+'</h4>'+(d.sep?'<p class="think">Đang chia việc…</p>':'<div class="out" data-live="'+esc(d.ma)+'|'+(S.run.get(d.ma)&&S.run.get(d.ma).phieu?'phieu':S.run.get(d.ma).bid)+'">'+(d.text?md(d.text):'<span class="think">Đang suy nghĩ…</span>')+'</div>')+(d.ma?'<div class="row"><button type="button" data-act="lenh" data-ma="'+esc(d.ma)+'">Mở lệnh '+esc(d.ma)+'</button></div>':'')+'</div>')}
 h.push('<div class="sec"><h4>Kỹ năng (giáo trình) · bấm để chọn khi giao việc</h4>');
 p.kn.forEach(k=>h.push('<div class="skill" style="'+(k.id===chon?'border-color:'+p.mau+';border-width:2px':'')+'"><b>'+esc(k.ten)+(MAY.has(k.id)?' · cần phòng máy':'')+'</b><p>'+esc(k.mo)+'</p><p>Ví dụ: “'+esc(k.vd)+'”</p><div class="row"><button type="button" data-act="chonkn" data-id="'+id+'" data-kn="'+k.id+'" aria-pressed="'+(k.id===chon)+'" style="min-height:36px">'+(k.id===chon?'Đang chọn':'Chọn kỹ năng này')+'</button><button type="button" class="ghost" data-act="mauvd" data-id="'+id+'" data-kn="'+k.id+'" style="min-height:36px">Dùng câu ví dụ</button></div></div>'));
 h.push('</div>');
 const laSep=id==='sep-thanh-vic';
 h.push('<div class="sec gate"><h4>'+(laSep?'Giao việc cho Sếp (Sếp chia cho cả phòng)':'Giao thẳng cho '+esc(p.ten)+' · '+esc(tenKN(chon)))+'</h4><textarea id="gv-'+id+'" rows="4" placeholder="'+esc((KN[chon]||p.kn[0]).vd)+'"></textarea>'+(laSep||id==='hana'?'':'<label class="chk"><input type="checkbox" id="qh-'+id+'"'+(QUA_HANA[id]?' checked':'')+'> Qua Hana soát trước khi tới anh</label>')+'<div class="row"><button type="button" class="pri" data-act="giaothang" data-id="'+id+'">Giao việc</button></div></div>');
 const g=S.dan[id]||[];
 h.push('<div class="sec"><h4>Tủ mẫu: anh dặn '+esc(p.ten)+'</h4>'+(g.length?'<ul class="dan">'+g.slice().reverse().map(x=>'<li>'+fmt(x.luc)+': '+esc(x.nd)+'</li>').join('')+'</ul>':'<p class="note">Chưa có lời dặn mới trong app. Lời dặn cũ nằm trong tủ mẫu của phòng, '+esc(p.ten)+' vẫn đọc mỗi lần làm.</p>')+'<textarea id="dan-'+id+'" rows="2" placeholder="Ví dụ: câu mở luôn có một con số"></textarea><div class="row"><button type="button" data-act="dan" data-id="'+id+'">Ghi vào tủ mẫu</button></div></div>');
 const viec=[...S.lenh.values()].filter(L=>L.buoc.some(b=>b.nguoi===id)).sort((x,y)=>(y.tao||'').localeCompare(x.tao||'')).slice(0,6);
 if(viec.length)h.push('<div class="sec"><h4>Việc gần đây</h4><div class="list" style="margin-top:0">'+viec.map(L=>'<button type="button" class="card" data-act="lenh" data-ma="'+esc(L.ma)+'"><span class="t"><b><span class="ma">'+esc(L.ma)+'</span>'+esc(L.td)+'</b><span class="pill tt-'+ttOf(L)+'">'+esc(TT[ttOf(L)])+'</span></span></button>').join('')+'</div></div>');
 h.push('</div>');return h.join('');
}

/* ---------- Sự kiện ---------- */
function layChep(k){
 const [loai,ma,bid]=k.split('|');
 if(loai==='kq'){const x=(S.kq[ma]||{})[bid];return x?x.text:''}
 return '';
}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id&&t.tagName==='TEXTAREA'&&t.id!=='msg')S.draft[t.id]=t.value});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.mo)dongPane()});
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.key)S.openSt[d.dataset.key]=d.open},true);
$('pane').addEventListener('click',e=>{if(e.target===$('pane'))dongPane()});
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act],[data-loc]');if(!el)return;
 if(el.dataset.loc){S.loc=el.dataset.loc;veList();if(el.dataset.cuon)$('lenhH').scrollIntoView({behavior:'smooth'});return}
 const a=el.dataset.act,ma=el.dataset.ma,id=el.dataset.id;
 const lay=k=>{const t=$(k);const v=t?t.value.trim():'';return v};
 const xoa=k=>{delete S.draft[k];const t=$(k);if(t)t.value=''};
 if(a==='nguoi')moPane({k:'nguoi',id});
 else if(a==='kn'){S.chonKN[id]=el.dataset.kn;moPane({k:'nguoi',id})}
 else if(a==='xem'){try{localStorage.setItem('pm-view',el.dataset.v)}catch(err){}veXem()}
 else if(a==='xoay'){if(P3.p)P3.p.xoay(+el.dataset.g)}
 else if(a==='goc'){if(P3.p)P3.p.gocDau()}
 else if(a==='banAnh'){S.loc='cho';veList();$('lenhH').scrollIntoView({behavior:'smooth'})}
 else if(a==='lenh')moPane({k:'lenh',ma});
 else if(a==='dong')dongPane();
 else if(a==='goiy'){$('msg').value=el.dataset.t;$('msg').focus()}
 else if(a==='chonkn'){S.chonKN[id]=el.dataset.kn;vePane()}
 else if(a==='mauvd'){S.chonKN[id]=el.dataset.kn;S.draft['gv-'+id]=KN[el.dataset.kn].vd;vePane();const t=$('gv-'+id);if(t)t.focus()}
 else if(a==='giaothang'){
  const v=lay('gv-'+id);if(!v){const t=$('gv-'+id);if(t)t.focus();return}
  xoa('gv-'+id);
  if(id==='sep-thanh-vic'){dongPane();await giaoSep(v,[])}
  else{const qh=$('qh-'+id);await giaoThang(id,S.chonKN[id]||BY[id].kn[0].id,v,!!(qh&&qh.checked))}
 }
 else if(a==='dan'){const v=lay('dan-'+id);if(!v)return;xoa('dan-'+id);await themDan(id,v)}
 else if(a==='traloi'){
  const k='tl-'+ma+'-'+el.dataset.bid,v=lay(k);if(!v){const t=$(k);if(t)t.focus();return}
  const L=clone(S.lenh.get(ma));const b=L.buoc.find(x=>String(x.id)===el.dataset.bid);if(!b)return;
  b.tra_loi=v;b.tt='xong';b.xl=now();L.tt='dang';xoa(k);await luu(L);chay(ma);
 }
 else if(a==='boqua'){const L=clone(S.lenh.get(ma));const b=L.buoc.find(x=>String(x.id)===el.dataset.bid);if(!b)return;b.tt='bo';L.tt='dang';await luu(L);chay(ma)}
 else if(a==='chaytiep'){const L=clone(S.lenh.get(ma));if(!L)return;if(['loi','dang','cho_may'].includes(L.tt))L.tt='dang';await luu(L);chay(ma)}
 else if(a==='dung'){const r=S.run.get(ma);if(r&&r.ctl)r.ctl.abort()}
 else if(a==='dungSep'){if(S.sep&&S.sep.ctl)S.sep.ctl.abort()}
 else if(a==='huy'){
  const r=S.run.get(ma);if(r){r.huy=true;if(r.ctl)r.ctl.abort();return}
  const L=clone(S.lenh.get(ma));if(!L)return;L.tt='huy';(L.qd=L.qd||[]).push({luc:now(),nd:'Hủy lệnh'});await luu(L);
 }
 else if(a==='duyet')await duyet(ma);
 else if(a==='sua'){const k='sua-'+ma,v=lay(k);if(!v){const t=$(k);if(t)t.focus();return}const tm=$('suatm-'+ma);xoa(k);await sua(ma,v,!!(tm&&tm.checked))}
 else if(a==='chep'){
  const t=layChep(el.dataset.k);
  try{await navigator.clipboard.writeText(t);el.textContent='Đã chép';setTimeout(()=>{el.textContent='Chép'},1600)}
  catch(err){el.textContent='Không chép được, anh giữ tay để chép'}
 }
});

/* Khung giao việc */
const GOI_Y=['Tìm 5 chủ đề mới cho kênh tuần này','Làm video giọng AI về 3 điều cần hỏi chủ nhà trước khi đặt cọc','Viết bài Facebook kêu gọi chủ nhà Ocean Park ký gửi căn','Khách hỏi căn 2 phòng ngủ Ocean Park 1 giá bao nhiêu, trả lời sao?','Tình hình lệnh'];
$('goiY').innerHTML=GOI_Y.map(t=>'<button type="button" data-act="goiy" data-t="'+esc(t)+'">'+esc(t)+'</button>').join('');
let anh=[];
$('anh').addEventListener('change',e=>{anh=[...e.target.files];$('anhN').textContent=anh.length?anh.length+' ảnh kèm theo':''});
$('gui').addEventListener('click',async()=>{
 const v=$('msg').value.trim();if(!v){$('msg').focus();return}
 const im=anh;const ok=await giaoSep(v,im);
 if(ok!==false){$('msg').value='';anh=[];$('anh').value='';$('anhN').textContent=''}
});
$('msg').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('gui').click()}});

/* ---------- Phòng 3D ---------- */
function bay3d(a,b){if(P3.p&&a&&b&&a!==b)P3.p.bay(a,b)}
function gon(t){t=String(t||'').replace(/```[a-z]*/g,'').replace(/[#*_`>|]/g,'').replace(/\s+/g,' ').trim();return t.length>150?'…'+t.slice(-150):t}
function ttNguoi(pid){
 const d=dangLam(pid);
 if(d)return {busy:true,ma:d.ma,kn:d.kn,dong:(d.ma?d.ma+' · ':'')+d.viec,bd:d.bd,bdTxt:giay(Date.now()-d.bd),tail:d.text?gon(d.text):'Đang suy nghĩ…'};
 for(const L of S.lenh.values()){
  const t=ttOf(L);
  if(t==='dang'&&!S.run.has(L.ma)){const b=L.buoc.find(x=>x.tt==='dang');if(b&&b.nguoi===pid)return {busy:true,ma:L.ma,kn:b.kn,dong:L.ma+' · '+tenKN(b.kn),tail:'Đang làm trên máy khác của anh.'}}
  if(t==='cho_may'){const b=L.buoc.find(x=>x.tt==='cho');if(b&&b.nguoi===pid)return {cho:true,ma:L.ma,kn:b.kn,dong:L.ma+' · chờ phòng máy làm'}}
 }
 const n=soViec(pid);return {dong:'Rảnh'+(n?' · đã làm '+n+' việc':''),n};
}
/* Bảng nhân sự và kỹ năng, nằm ngay dưới phòng */
function veKN(){
 const h=NGUOI.map(p=>{
  const t=ttNguoi(p.id);
  const st=t.busy?'<span class="dot"></span>Đang làm '+esc(t.ma||'')+'':t.cho?'Chờ phòng máy '+esc(t.ma||''):'Rảnh'+(t.n?' · '+t.n+' việc':'');
  return '<div class="nv'+(t.busy?' on':'')+'" style="--c:'+p.mau+'"><button type="button" class="t" data-act="nguoi" data-id="'+p.id+'" data-tip="'+p.id+'"><span class="av">'+tat(p.ten)+'</span><span><b>'+esc(p.ten)+'</b><small>'+esc(p.vt)+'</small></span><span class="st">'+st+'</span></button><p class="cv">'+esc(p.cv)+'</p><div class="ks">'+p.kn.map(k=>{const dung=(t.busy||t.cho)&&t.kn===k.id;return '<button type="button" class="'+(dung?'dung':'')+'" data-act="kn" data-id="'+p.id+'" data-kn="'+k.id+'" data-tip-kn="'+k.id+'">'+(dung?'● ':'')+esc(k.ten)+(MAY.has(k.id)?'<small> · phòng máy</small>':'')+'</button>'}).join('')+'</div></div>';
 });
 $('bangKN').innerHTML='<div class="h"><b>Nhân sự và kỹ năng</b><span>Rê chuột vào tên hoặc kỹ năng để xem làm gì. Kỹ năng đang dùng thì sáng màu. Bấm một kỹ năng để giao thẳng việc đó cho người đó; giao cho Sếp thì Sếp tự chia đúng người, đúng kỹ năng.</span></div><div class="g">'+h.join('')+'</div>';
}
const API3D={
 nguoi:NGUOI,
 trangThai:ttNguoi,
 anh(){const c=choAnh();return {n:c.length,dong:c.length?'Chờ anh: '+c.slice(0,3).map(L=>L.ma).join(', ')+(c.length>3?'…':''):'Không có gì chờ anh'}},
 chon(id){if(id==='anh'){S.loc='cho';veList();$('lenhH').scrollIntoView({behavior:'smooth'})}else if(BY[id])moPane({k:'nguoi',id})}
};
function napJS(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('không tải được '+src.split('/').pop()));document.head.appendChild(s)})}
async function napMot(ds){let e0;for(const u of ds){try{await napJS(u);return}catch(e){e0=e}}throw e0}
function coWebGL(){try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
/* Chọn cách vẽ phòng: 3D thật (WebGL) nếu máy chạy được, không thì sơ đồ vẽ nổi (SVG) */
async function bat3d(kieu){
 if(P3.dang)return;P3.dang=true;
 const ch=$('san3dCh');if(ch)ch.hidden=false;
 if(P3.p){try{P3.p.huy()}catch(e){}P3.p=null}
 let p=null,lydo='';
 if(kieu!=='phang'){
  if(!coWebGL())lydo='máy hoặc trình duyệt không bật đồ họa 3D (WebGL)';
  else{
   try{
    const hen=new Promise((_,no)=>setTimeout(()=>no(new Error('tải thư viện 3D quá lâu')),12000));
    await Promise.race([(async()=>{
     if(!window.THREE)await napMot(['lib/three.min.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js']);
     if(!window.THREE.OrbitControls)await napMot(['lib/OrbitControls.js','https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js']);
     if(!window.Phong3D)await napJS('phong3d.js');
    })(),hen]);
    p=window.Phong3D($('san3d'),API3D);
    if(!p)lydo='không tạo được khung vẽ 3D';
   }catch(e){lydo=String(e&&e.message||e);p=null}
  }
 }
 if(!p){
  try{if(!window.PhongPhang)await napJS('phong2d.js');p=window.PhongPhang($('san3d'),API3D)}catch(e){lydo+=(lydo?'; ':'')+'sơ đồ: '+String(e&&e.message||e)}
 }
 if(kieu!=='phang'&&(!p||p.phang))P3.hong3d=true;
 P3.p=p;P3.kieu=p?(p.phang?'phang':'3d'):'';P3.lydo=lydo;P3.dang=false;
 if(ch)ch.hidden=!!p;
 const gc=$('ghi3d');
 if(gc){gc.hidden=!(p&&p.phang&&kieu!=='phang');gc.textContent='Máy này chưa chạy được 3D nên em hiện sơ đồ. Việc hiện y như bản 3D.';gc.title=lydo}
 if(!p)P3.loi=true;
 baoMay();
 veXem();
}
/* Ghi lại máy anh vẽ được kiểu nào, để phòng biết mà sửa (chỉ anh đọc được) */
function baoMay(){
 if(!S.db)return;
 const d={kieu:P3.kieu||(P3.dang?'dang-dung':'danh-sach'),lydo:P3.lydo||'',webgl:coWebGL(),nhanVien:S.daCu?(S.sample?'duoc':'khong'):'dang-thu',anh:!!(S.lim&&S.lim.images),giuMan:!!navigator.wakeLock,man:innerWidth+'x'+innerHeight,ua:String(navigator.userAgent||'').slice(0,240)};
 const k=JSON.stringify(d);if(k===baoMay.k)return;baoMay.k=k;
 try{ghi('may/'+S.tb,Object.assign({luc:now()},d))}catch(e){}
}
function veXem(){
 let v='3d';try{v=localStorage.getItem('pm-view')||'3d'}catch(e){}
 if(P3.loi&&v!=='ds')v='ds';
 $('xem').hidden=!!P3.loi;
 document.querySelectorAll('[data-act=xem]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));
 $('san3d').hidden=v==='ds';$('desks').hidden=v!=='ds';
 if(v==='ds')return;
 const muon=v==='phang'?'phang':'3d';
 if(P3.dang)return;
 if(!P3.p||(muon==='phang'&&P3.kieu!=='phang')||(muon==='3d'&&P3.kieu==='phang'&&!P3.hong3d)){bat3d(muon);return}
 P3.p.capNhat();
}

/* ---------- Giữ màn hình sáng khi phòng đang làm (điện thoại cho phép thì mới được) ---------- */
let wl=null;
async function giuMan(on){
 try{
  if(on){if(!wl&&navigator.wakeLock&&document.visibilityState==='visible'){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}
  else if(wl){const w=wl;wl=null;await w.release()}
 }catch(e){wl=null}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&(S.run.size||S.sep))giuMan(true)});

/* ---------- Thẻ giải thích khi rê chuột vào tên, kỹ năng ---------- */
const tip=document.createElement('div');tip.className='tip';tip.hidden=true;tip.setAttribute('role','tooltip');document.body.appendChild(tip);
let tipEl=null;
function tipHTML(el){
 const kn=el.dataset.tipKn,id=el.dataset.tip;
 if(kn&&KN[kn]){const k=KN[kn],p=BY[k.nguoi];return {c:p.mau,h:'<b>'+esc(k.ten)+'</b><span> · '+esc(p.ten)+'</span><p>'+esc(k.mo)+'</p>'+(MAY.has(k.id)?'<p>Việc này cần phòng máy: anh nhắn em "Làm việc phòng máy" kèm mã lệnh.</p>':'')+'<p class="vd">Ví dụ anh giao: “'+esc(k.vd)+'”</p><small>Bấm để giao việc này cho '+esc(p.ten)+'</small>'}}
 if(id==='anh')return {c:'#ff4a1c',h:'<b>Bàn của anh</b><p>Việc cần anh chọn góc, trả lời câu hỏi, duyệt hoặc yêu cầu sửa sẽ bay về bàn này. Số tờ giấy trên bàn là số lệnh đang chờ anh.</p><small>Bấm để xem các lệnh chờ anh</small>'};
 const p=BY[id];if(!p)return null;
 return {c:p.mau,h:'<b>'+esc(p.ten)+'</b><span> · '+esc(p.vt)+'</span><p>'+esc(p.cv)+'</p><p class="kh">Kỹ năng:</p><ul>'+p.kn.map(k=>'<li><b>'+esc(k.ten)+'</b>: '+esc(k.mo)+'</li>').join('')+'</ul><small>Bấm để giao việc cho '+esc(p.ten)+'</small>'};
}
function anTip(){tip.hidden=true;tipEl=null}
function datTip(el){
 const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
 let y=r.bottom+8;if(y+h>innerHeight-8&&r.top-h-8>8)y=r.top-h-8;
 const x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2));
 tip.style.left=x+'px';tip.style.top=Math.max(8,y)+'px';
}
document.addEventListener('pointerover',e=>{
 if(e.pointerType&&e.pointerType!=='mouse')return;
 const el=e.target.closest?e.target.closest('[data-tip],[data-tip-kn]'):null;
 if(el===tipEl)return;
 if(!el){anTip();return}
 const t=tipHTML(el);if(!t){anTip();return}
 tipEl=el;tip.innerHTML=t.h;tip.style.setProperty('--c',t.c);tip.hidden=false;datTip(el);
});
document.addEventListener('pointerout',e=>{if(!e.relatedTarget)anTip()});
document.addEventListener('pointerdown',anTip,true);
addEventListener('scroll',()=>{if(tipEl&&!tip.hidden)datTip(tipEl)},{passive:true});

/* ---------- Khởi động ---------- */
ve();veXem();
cu('sample').then(async s=>{
 S.sample=s;
 if(!s){S.daCu=1;baoMay();baoLoi('Chỗ này chưa gọi được nhân viên. Anh mở app trong Claude (trình duyệt hoặc ứng dụng Claude).');return}
 try{S.lim=await s.limits()}catch(e){S.lim=null}
 S.daCu=1;baoMay();
 if(S.lim&&S.lim.images){$('anhL').hidden=false;$('anh').accept=(S.lim.images.mediaTypes||['image/jpeg','image/png']).join(',')}
 ve();
});
cu('db').then(db=>{
 if(!db){S.dbNote='Chỗ này không lưu được sổ lệnh. Việc vẫn chạy nhưng mất khi đóng app.';ve();return}
 S.db=db;
 if(!P3.dang&&(P3.p||P3.loi))baoMay();
 const tm=setTimeout(()=>{if(!S.dbOk){S.dbNote='Chưa mở được sổ lệnh, có thể đang mất mạng. Lệnh hiện ra khi có mạng.';ve()}},10000);
 db.collection('lenh').orderBy('tao','desc').limit(300).onSnapshot(snap=>{
  snap.docChanges().forEach(ch=>{const id=ch.doc.id;if(S.run.has(id))return;if(ch.type==='removed'){S.lenh.delete(id);return}const d=ch.doc.data();if(d&&Array.isArray(d.buoc))S.lenh.set(id,clone(d))});
  S.daNap=true;if(!snap.metadata.fromCache){S.dbOk=true;S.dbNote='';clearTimeout(tm)}
  ve();
 },e=>{clearTimeout(tm);S.dbNote='Không mở được sổ lệnh ('+(e&&e.code||'lỗi')+').';ve()});
 db.collection('dan').onSnapshot(snap=>{const m={};snap.docs.forEach(d=>{const x=d.data();m[d.id]=x&&Array.isArray(x.ghi)?x.ghi.slice():[]});S.dan=m;ve()},()=>{});
});
cu('dictation').then(d=>{
 if(!d)return;S.dict=d;const b=$('mic');b.hidden=false;let nghe=false;
 d.onFinal(({text})=>{const m=$('msg');m.value=(m.value?m.value.replace(/\s*$/,' '):'')+text});
 d.onState(({state})=>{nghe=state==='listening';b.textContent=nghe?'Dừng nói':'Nói';b.classList.toggle('pri',nghe)});
 b.addEventListener('click',()=>{if(nghe){d.stop().catch(()=>{});return}d.start().catch(e=>{if(e&&e.code==='not_granted')b.hidden=true})});
});
napKT.then(()=>{});
}
