/* Phòng vẽ nổi (SVG) cho máy không bật được đồ họa 3D (WebGL).
   Cùng cách dùng với Phong3D: PhongPhang(khung, api) -> {capNhat, chu, bay, gocDau, xoay, huy}.
   Cùng bố trí bàn, cùng trạng thái: ai đang làm thì màn hình và vòng dưới chân sáng màu người đó,
   nhãn hiện chữ đang viết; việc chuyển người thì tờ giấy bay giữa hai bàn. */
window.PhongPhang=function(el,api){
'use strict';
const NS='http://www.w3.org/2000/svg',PI=Math.PI;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','pp');svg.setAttribute('role','img');svg.setAttribute('aria-label','Sơ đồ phòng marketing, 7 người và bàn của anh');
const gPhong=document.createElementNS(NS,'g'),gBay=document.createElementNS(NS,'g');svg.appendChild(gPhong);svg.appendChild(gBay);
el.appendChild(svg);
const lop=document.createElement('div');lop.className='nhan3d';el.appendChild(lop);

/* Phép chiếu: xoay phòng một góc g quanh trục đứng, nhìn chếch từ trên xuống */
const WH=3;let K=.56,MY=.82;
let g=0,s=10,ox=0,oy=0,W=0,H=0,daXoay=false;
const rot=(x,z)=>[x*Math.cos(g)-z*Math.sin(g),x*Math.sin(g)+z*Math.cos(g)];
function P(x,y,z){const [a,b]=rot(x,z);return [+(ox+a*s).toFixed(1),+(oy+b*K*s-y*MY*s).toFixed(1)]}
const sau=(x,z)=>rot(x,z)[1];
const pts=a=>a.map(p=>p.join(',')).join(' ');
function mau(hex,k){const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return 'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'}
const hx=c=>typeof c==='number'?'#'+c.toString(16).padStart(6,'0'):c;

/* Một khối hộp: tâm đáy (cx,cz), cao từ y0, rộng w (trục x riêng), sâu d (trục z riêng), xoay r */
function hop(it,cx,cz,y0,w,h,d,r,c,pid,lop2){
 c=hx(c);const cr=Math.cos(r),sr=Math.sin(r);
 const W2=(lx,lz)=>[cx+lx*cr+lz*sr,cz-lx*sr+lz*cr];
 const k=[W2(-w/2,-d/2),W2(w/2,-d/2),W2(w/2,d/2),W2(-w/2,d/2)];
 const n=[[0,-1],[1,0],[0,1],[-1,0]].map(([lx,lz])=>[lx*cr+lz*sr,-lx*sr+lz*cr]);
 let h1='';
 for(let i=0;i<4;i++){
  const [na,nb]=rot(n[i][0],n[i][1]);if(nb<=.02)continue;
  const a=k[i],b=k[(i+1)%4];
  h1+='<polygon points="'+pts([P(a[0],y0,a[1]),P(b[0],y0,b[1]),P(b[0],y0+h,b[1]),P(a[0],y0+h,a[1])])+'" fill="'+mau(c,na>0?.7:.84)+'"/>';
 }
 h1+='<polygon points="'+pts(k.map(q=>P(q[0],y0+h,q[1])))+'" fill="'+c+'"/>';
 it.push({d:sau(cx,cz)+(lop2||0),h:pid?'<g data-pid="'+pid+'">'+h1+'</g>':h1});
}
/* Bàn có người */
const VI={'sep-thanh-vic':[-3.6,-6.4,0,1],'minh-phuong':[-9.2,-3.4,PI/2],'ngoc-anh':[-9.2,2.6,PI/2],'hana':[0,.5,0],'minh-trong':[3.6,7.2,PI],'ruby':[4.4,-6.4,0],'dau-tay':[9.2,-3.4,-PI/2]};
const DA=['#e8b98f','#c68e5e','#f0c9a4','#c98d63','#d9a274','#d7a77d','#eec19a'];
const BAN={},NHAN={};
const local=(id,lx,lz)=>{const v=id==='anh'?[8.9,4.3,-PI/2]:VI[id];const cr=Math.cos(v[2]),sr=Math.sin(v[2]);return [v[0]+lx*cr+lz*sr,v[1]-lx*sr+lz*cr]};
api.nguoi.forEach((p,i)=>{if(VI[p.id])BAN[p.id]={p,i,tt:{dong:'Rảnh'}}});
BAN.anh={n:0};
let anhN=0;

function veNguoi(it,id){
 const B=BAN[id],v=VI[id],r=v[2],to=v[3];const busy=B.tt&&B.tt.busy,cho=B.tt&&B.tt.cho;
 const [x,z]=local(id,0,0);
 const bd=to?3.2:2.6;
 hop(it,x+.15*Math.sin(r),z+.15*Math.cos(r),0,bd,1,1.3,r,0xf3f0ea,id);
 const [mx,mz]=local(id,0,.62);
 hop(it,mx,mz,1,1.3,.82,.1,r,busy?B.p.mau:(cho?'#7a5414':'#2b2b2e'),id,.02);
 const [cx,cz]=local(id,0,-.85),[bx,bz]=local(id,0,-1.25);
 hop(it,cx,cz,.5,.85,.12,.8,r,0x3a3a3e,id,-.02);
 hop(it,bx,bz,.5,.85,.9,.12,r,0x3a3a3e,id,-.01);
 // người
 const tren=P(cx,1.6,cz),duoi=P(cx,.6,cz),dau=P(cx,1.92,cz);const bw=.66*s,rr=.28*s;
 const h1='<g class="ng'+(busy?' dang':'')+'" data-pid="'+id+'"><rect x="'+(tren[0]-bw/2).toFixed(1)+'" y="'+tren[1]+'" width="'+bw.toFixed(1)+'" height="'+Math.max(1,duoi[1]-tren[1]).toFixed(1)+'" rx="'+(bw/2.6).toFixed(1)+'" fill="'+B.p.mau+'"/>'
  +'<circle cx="'+dau[0]+'" cy="'+(dau[1]-rr*.12).toFixed(1)+'" r="'+(rr*1.05).toFixed(1)+'" fill="#1c1612"/><circle cx="'+dau[0]+'" cy="'+(dau[1]+rr*.1).toFixed(1)+'" r="'+(rr*.9).toFixed(1)+'" fill="'+DA[B.i%DA.length]+'"/></g>';
 it.push({d:sau(cx,cz)+.001,h:h1});
}
function veBanAnh(it){
 const r=-PI/2;const [x,z]=local('anh',0,0);
 hop(it,x,z,0,2.8,1,1.4,r,0xff4a1c,'anh');
 const [px,pz]=local('anh',.6,0);
 for(let i=0;i<Math.min(anhN,6);i++)hop(it,px,pz,1+i*.06,.62,.05,.48,r,0xffffff,'anh',.01+i*.001);
 const [cx,cz]=local('anh',0,-1),[bx,bz]=local('anh',0,-1.4);
 hop(it,cx,cz,.5,.8,.12,.8,r,0x3a3a3e,'anh',-.02);hop(it,bx,bz,.5,.8,1,.12,r,0x3a3a3e,'anh',-.01);
}
function cay(it,x,z){hop(it,x,z,0,.6,.6,.6,0,0xd9d2c6);const c=P(x,1.15,z);it.push({d:sau(x,z)+.01,h:'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+(.62*s).toFixed(1)+'" fill="#3f8f4f"/><circle cx="'+(c[0]+.2*s).toFixed(1)+'" cy="'+(c[1]-.35*s).toFixed(1)+'" r="'+(.38*s).toFixed(1)+'" fill="#4fa65f"/>'})}
const SACH=[0xd94f70,0x2563eb,0x9333ea,0x0f766e,0xb45309,0xdc2626,0x3f3f46,0xe0a100];

function khung(){
 W=el.clientWidth;H=el.clientHeight;if(!W||!H)return false;
 const doc=W/H<.8;K=doc?.92:.56;MY=doc?.7:.82;
 s=1;ox=0;oy=0;
 const q=[];for(const [x,z] of [[-11,-10],[11,-10],[11,10],[-11,10]])for(const y of [0,WH])q.push(P(x,y,z));
 const x0=Math.min(...q.map(p=>p[0])),x1=Math.max(...q.map(p=>p[0])),y0=Math.min(...q.map(p=>p[1])),y1=Math.max(...q.map(p=>p[1]));
 const tp=W<600?44:60,bp=W<600?54:58;
 s=Math.min((W-20)/(x1-x0),(H-tp-bp)/(y1-y0));
 ox=W/2-(x0+x1)/2*s;oy=tp+(H-tp-bp-(y1-y0)*s)/2-y0*s;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('width',W);svg.setAttribute('height',H);
 return true;
}
function ve(){
 if(!khung())return;
 let nen='';
 const F=[[-11,-10],[11,-10],[11,10],[-11,10]];
 nen+='<polygon points="'+pts(F.map(([x,z])=>P(x,0,z)))+'" fill="#cdbfa8"/>';
 // tường phía xa (không vẽ tường phía gần để nhìn vào trong)
 const NT=[[0,-1],[1,0],[0,1],[-1,0]];
 for(let i=0;i<4;i++){
  const [na,nb]=rot(NT[i][0],NT[i][1]);if(nb>=-.05)continue;
  const a=F[i],b=F[(i+1)%4];
  nen+='<polygon points="'+pts([P(a[0],0,a[1]),P(b[0],0,b[1]),P(b[0],WH,b[1]),P(a[0],WH,a[1])])+'" fill="'+(na>0?'#d8d2c6':'#e8e3d9')+'"/>';
  for(const t of [.28,.72]){const m=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dx=(b[0]-a[0]),dz=(b[1]-a[1]),L=Math.hypot(dx,dz),ux=dx/L*1.5,uz=dz/L*1.5;
   nen+='<polygon points="'+pts([P(m[0]-ux,1.1,m[1]-uz),P(m[0]+ux,1.1,m[1]+uz),P(m[0]+ux,2.4,m[1]+uz),P(m[0]-ux,2.4,m[1]-uz)])+'" fill="#bfe0f2"/>'}
 }
 const tc=P(0,0,.6);nen+='<ellipse cx="'+tc[0]+'" cy="'+tc[1]+'" rx="'+(3.4*s).toFixed(1)+'" ry="'+(3.4*K*s).toFixed(1)+'" fill="#b9a688"/>';
 // vòng sáng dưới chân người đang làm, vòng nhấp nháy ở bàn anh khi có việc chờ
 for(const id in BAN){
  if(id==='anh'){if(anhN>0){const [x,z]=local('anh',0,-.3),c=P(x,0,z);nen+='<ellipse class="goi" cx="'+c[0]+'" cy="'+c[1]+'" rx="'+(2*s).toFixed(1)+'" ry="'+(2*K*s).toFixed(1)+'" fill="none" stroke="#ff4a1c" stroke-width="'+Math.max(2,.25*s).toFixed(1)+'"/>'}continue}
  const B=BAN[id];if(!(B.tt&&B.tt.busy))continue;const [x,z]=local(id,0,-.3),c=P(x,0,z);
  nen+='<ellipse class="vong" cx="'+c[0]+'" cy="'+c[1]+'" rx="'+(1.45*s).toFixed(1)+'" ry="'+(1.45*K*s).toFixed(1)+'" fill="none" stroke="'+B.p.mau+'" stroke-width="'+Math.max(2,.2*s).toFixed(1)+'"/>';
 }
 const it=[];
 // tủ mẫu, sổ tay
 hop(it,.4,-9.55,0,3.2,2.6,.7,0,0x8a5a3b);
 for(let t=0;t<3;t++)for(let i=0;i<8;i++)hop(it,.4-1.1+i*.31,-9.18,.3+t*.8,.22,.55,.06,0,SACH[(i+t*3)%8],null,.01);
 cay(it,-10.2,-9.2);cay(it,10.2,-9.2);cay(it,10.2,9);
 // góc quay
 const gq=P(-3.4,1.5,7.4);const ch=[0,2.1,4.2].map(a=>P(-3.4+Math.cos(a)*.45,0,7.4+Math.sin(a)*.45));
 it.push({d:sau(-3.4,7.4),h:ch.map(p=>'<line x1="'+gq[0]+'" y1="'+gq[1]+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#2b2b2b" stroke-width="'+Math.max(1.2,.07*s).toFixed(1)+'"/>').join('')+'<rect x="'+(gq[0]-.3*s).toFixed(1)+'" y="'+(gq[1]-.32*s).toFixed(1)+'" width="'+(.6*s).toFixed(1)+'" height="'+(.36*s).toFixed(1)+'" rx="2" fill="#1f1f1f"/>'});
 for(const id in BAN)if(id!=='anh')veNguoi(it,id);
 veBanAnh(it);
 it.sort((a,b)=>a.d-b.d);
 gPhong.innerHTML=nen+it.map(x=>x.h).join('');
 datNhan();
}

/* Nhãn */
function taoNhan(id,ten,vt,mau2,laAnh){
 const d=document.createElement('button');d.type='button';d.className='n3'+(laAnh?' n3a':'');d.style.setProperty('--c',mau2);
 d.innerHTML='<b>'+esc(ten)+(vt?'<small> · '+esc(vt)+'</small>':'')+'</b><span class="n3s"></span><span class="n3b"></span>';
 d.dataset.tip=id;d.addEventListener('click',e=>{e.stopPropagation();api.chon(id)});
 lop.appendChild(d);NHAN[id]={d,s:d.querySelector('.n3s'),b:d.querySelector('.n3b')};
}
api.nguoi.forEach(p=>{if(BAN[p.id])taoNhan(p.id,p.ten,p.vt,p.mau)});
taoNhan('anh','Bàn của anh','','#ff4a1c',true);
const phu=[['Tủ mẫu, sổ tay',.4,3.1,-9.5],['Góc quay (tạm nghỉ)',-3.4,2.3,7.4]].map(([t,x,y,z])=>{const d=document.createElement('span');d.className='n3p';d.textContent=t;lop.appendChild(d);return {d,x,y,z}});
function dat(d,p,dw){const m=dw/2+6;const x=Math.max(m,Math.min(W-m,p[0]));d.style.transform='translate(-50%,-100%) translate('+x.toFixed(1)+'px,'+p[1].toFixed(1)+'px)'}
function datNhan(){
 const rong={};for(const id in NHAN)rong[id]=NHAN[id].d.offsetWidth;
 for(const id in NHAN){let p;if(id==='anh'){const [x,z]=local('anh',.6,0);p=P(x,2.1,z)}else{const [x,z]=local(id,0,-.85);p=P(x,2.5,z)}dat(NHAN[id].d,p,rong[id])}
 phu.forEach(o=>dat(o.d,P(o.x,o.y,o.z),o.d.offsetWidth));
}
function capNhat(){
 const a=api.anh();anhN=a.n;NHAN.anh.s.textContent=a.dong;NHAN.anh.d.classList.toggle('on',a.n>0);
 for(const id in BAN){if(id==='anh')continue;const B=BAN[id];const t=api.trangThai(id)||{dong:'Rảnh'};B.tt=t;const n=NHAN[id];
  n.d.classList.toggle('on',!!t.busy);n.d.classList.toggle('wait',!!t.cho);
  n.s.innerHTML=(t.busy?'<i></i>':'')+esc(t.dong)+(t.busy&&t.bd?' · <span data-bd="'+t.bd+'">'+esc(t.bdTxt||'')+'</span>':'');
  n.b.textContent=t.busy?(t.tail||''):''}
 ve();
}
function chu(){for(const id in BAN){if(id==='anh')continue;const t=api.trangThai(id);if(t&&t.busy){BAN[id].tt=t;NHAN[id].b.textContent=t.tail||''}}}

/* Giấy bay */
const bayDs=[];let raf=0;
function diem(id){if(!BAN[id])return null;const q=id==='anh'?local('anh',.6,0):local(id,0,.1);return [q[0],1.3,q[1]]}
function bay(tu,den){
 const a=diem(tu),b=diem(den);if(!a||!b||tu===den)return;
 const p=document.createElementNS(NS,'polygon');p.setAttribute('class','giay');gBay.appendChild(p);
 bayDs.push({p,a,b,t0:performance.now(),d:RM?10:Math.min(1900,900+Math.hypot(a[0]-b[0],a[2]-b[2])*70)});
 if(!raf)raf=requestAnimationFrame(chay);
}
function chay(now){
 raf=0;
 for(let i=bayDs.length-1;i>=0;i--){
  const f=bayDs[i];const t=Math.min(1,(now-f.t0)/f.d);
  const x=f.a[0]+(f.b[0]-f.a[0])*t,z=f.a[2]+(f.b[2]-f.a[2])*t,y=f.a[1]+Math.sin(PI*t)*3.2;
  const q=[[-.3,-.36],[.3,-.36],[.3,.36],[-.3,.36]].map(([dx,dz])=>{const c=Math.cos(t*PI*2),n=Math.sin(t*PI*2);return P(x+dx*c-dz*n,y,z+dx*n+dz*c)});
  f.p.setAttribute('points',pts(q));
  if(t>=1){f.p.remove();bayDs.splice(i,1)}
 }
 if(xoayDi)buocXoay(now);
 if(bayDs.length||xoayDi)raf=requestAnimationFrame(chay);
}
/* Xoay */
let xoayDi=null;
function gocChuan(){return (el.clientWidth/(el.clientHeight||1))<.8?.18:.48}
function xoay(d){xoayDi={t0:performance.now(),d:RM?1:450,g0:g,g1:g+d*PI/180};daXoay=true;if(!raf)raf=requestAnimationFrame(chay)}
function buocXoay(now){const t=Math.min(1,(now-xoayDi.t0)/xoayDi.d),k=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;g=xoayDi.g0+(xoayDi.g1-xoayDi.g0)*k;ve();if(t>=1)xoayDi=null}
function gocDau(){g=gocChuan();daXoay=false;ve()}
svg.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-pid]');if(t)api.chon(t.getAttribute('data-pid'))});
const ro=new ResizeObserver(()=>{if(!daXoay)g=gocChuan();ve()});ro.observe(el);
g=gocChuan();capNhat();
return {capNhat,chu,bay,gocDau,xoay,phang:true,huy(){ro.disconnect();el.removeChild(svg);el.removeChild(lop)}};
};
