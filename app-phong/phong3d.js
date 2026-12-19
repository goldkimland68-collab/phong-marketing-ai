/* Phòng 3D của app Phòng Marketing: vẽ đúng việc thật đang chạy.
   Ai đang làm thì màn hình sáng màu của người đó, người gõ phím, trên đầu hiện chữ đang viết.
   Việc chuyển từ người này sang người kia thì một tờ giấy bay giữa hai bàn.
   Dùng: const p = Phong3D(khung, api)  (null nếu máy không vẽ được 3D)
   api: nguoi [{id,ten,vt,mau}], trangThai(id) -> {busy?, cho?, dong, bd?, tail?}, anh() -> {n, dong}, chon(id)
   p.capNhat(): đọc lại trạng thái; p.chu(): chỉ cập nhật chữ đang viết; p.bay(tuId, denId): giấy bay. */
window.Phong3D=function(el,api){
'use strict';
const T=window.THREE;if(!T||!T.OrbitControls)return null;
let R;
try{R=new T.WebGLRenderer({antialias:true});}catch(e){return null}
if(!R.getContext())return null;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PI=Math.PI;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
el.appendChild(R.domElement);
const lop=document.createElement('div');lop.className='nhan3d';el.appendChild(lop);
const scene=new T.Scene();scene.background=new T.Color(0x1d1d1b);
const cam=new T.PerspectiveCamera(36,1,0.1,200);
const ctl=new T.OrbitControls(cam,R.domElement);
ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.enablePan=false;ctl.minDistance=10;ctl.maxDistance=75;ctl.maxPolarAngle=1.22;ctl.minPolarAngle=.35;
ctl.target.set(0,0.6,0.8);

/* Ánh sáng */
scene.add(new T.HemisphereLight(0xffffff,0x5a5148,.62));
const sun=new T.DirectionalLight(0xfff1e0,.62);sun.position.set(9,20,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60});sun.shadow.bias=-.0006;scene.add(sun);

const mat={};const M=(c,o)=>{const k=c+(o?JSON.stringify(o):'');return mat[k]||(mat[k]=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.85,metalness:0},o||{})))};
function hop(w,h,d,c,x,y,z,cha,bong){const m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c==='number'?M(c):c);m.position.set(x,y,z);m.castShadow=bong!==false;m.receiveShadow=true;(cha||scene).add(m);return m}
function tru(r1,r2,h,c,x,y,z,cha,n){const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,n||18),typeof c==='number'?M(c):c);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;(cha||scene).add(m);return m}
function cau(r,c,x,y,z,cha){const m=new T.Mesh(new T.SphereGeometry(r,20,16),typeof c==='number'?M(c):c);m.position.set(x,y,z);m.castShadow=true;(cha||scene).add(m);return m}

/* Sàn, tường, cửa sổ */
hop(22,.4,20,0xcdbfa8,0,-.2,0,scene,false).receiveShadow=true;
const tham=new T.Mesh(new T.CircleGeometry(3.4,48),M(0xb9a688));tham.rotation.x=-PI/2;tham.position.set(0,.01,.6);tham.receiveShadow=true;scene.add(tham);
hop(22,3.4,.3,0xe8e3d9,0,1.7,-10.15);hop(.3,3.4,20,0xdcd6cb,-11.15,1.7,0);
for(const x of[-6.5,-1.5,6.5])hop(3,1.4,.06,M(0xbfe0f2,{emissive:0x9ccbe6,emissiveIntensity:.25}),x,2,-9.98,scene,false);
for(const z of[-5,5])hop(.06,1.4,3,M(0xbfe0f2,{emissive:0x9ccbe6,emissiveIntensity:.25}),-10.98,2,z,scene,false);
function cay(x,z){tru(.35,.28,.6,0xd9d2c6,x,.3,z);cau(.55,0x3f8f4f,x,1.05,z);cau(.38,0x4fa65f,x+.2,1.45,z-.1)}
cay(-10.2,-9.2);cay(10.2,-9.2);cay(10.2,9);
// Tủ mẫu, sổ tay (giá sách sát tường sau)
const ke=new T.Group();ke.position.set(0.4,0,-9.55);scene.add(ke);
hop(3.2,2.6,.7,0x8a5a3b,0,1.3,0,ke);
const sach=[0xd94f70,0x2563eb,0x9333ea,0x0f766e,0xb45309,0xdc2626,0x3f3f46,0xe0a100];
for(let t=0;t<3;t++)for(let i=0;i<9;i++)hop(.22,.6,.5,sach[(i+t*3)%sach.length],-1.25+i*.31,.55+t*.8,.12,ke);

/* Một bàn làm việc có người */
const DA=[0xe8b98f,0xc68e5e,0xf0c9a4,0xc98d63,0xd9a274,0xd7a77d,0xeec19a];
const BAN={};
function banLam(p,x,z,r,i,to){
 const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;scene.add(g);
 const mau=new T.Color(p.mau);
 const rong=to?3.2:2.6;
 hop(rong,.12,1.3,0xffffff,0,1.0,.15,g);
 for(const sx of[-1,1])for(const sz of[-1,1])hop(.08,1,.08,0xb8b2a8,sx*(rong/2-.1),.5,.15+sz*.55,g);
 hop(1.3,.82,.08,0x26262a,0,1.56,.62,g);
 const manh=new T.Mesh(new T.PlaneGeometry(1.18,.7),new T.MeshBasicMaterial({color:0x34343a}));manh.position.set(0,1.56,.575);manh.rotation.y=PI;g.add(manh);
 hop(.12,.3,.12,0x26262a,0,1.2,.66,g);
 hop(.9,.04,.3,0xd6d3cd,0,1.08,.12,g);
 hop(.32,.05,.42,0xf7f3ea,-.95,1.08,.05,g);
 // ghế
 hop(.85,.12,.8,0x3a3a3e,0,.62,-.85,g);hop(.85,.85,.12,0x3a3a3e,0,1.08,-1.25,g);tru(.05,.05,.55,0x77777a,0,.33,-.85,g,8);
 // người
 const ng=new T.Group();ng.position.set(0,0,-.85);g.add(ng);
 tru(.3,.36,.88,M(mau.getHex()),0,1.12,0,ng);
 const dau=cau(.27,DA[i%DA.length],0,1.83,.02,ng);
 const toc=new T.Mesh(new T.SphereGeometry(.29,20,12,0,PI*2,0,PI*.55),M(0x1c1612));toc.position.set(0,1.86,-.03);toc.rotation.x=-.25;ng.add(toc);
 const tay=[];
 for(const sx of[-1,1]){const k=new T.Group();k.position.set(sx*.36,1.42,0);ng.add(k);const t=hop(.13,.13,.62,M(mau.getHex()),0,0,.3,k);t.rotation.x=.0;k.rotation.x=.55;tay.push(k)}
 // vòng sáng dưới chân khi đang làm
 const vong=new T.Mesh(new T.RingGeometry(1.25,1.5,48),new T.MeshBasicMaterial({color:mau,transparent:true,opacity:0}));vong.rotation.x=-PI/2;vong.position.set(0,.02,-.3);g.add(vong);
 g.traverse(o=>{o.userData.pid=p.id});
 BAN[p.id]={p,g,manh,ng,dau,tay,vong,mau,neo:new T.Vector3(),tt:{dong:'Rảnh'}};
}
/* Bàn của anh: không có người ngồi, khay giấy chờ anh */
function banAnh(x,z,r){
 const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;scene.add(g);
 hop(2.8,.14,1.4,0xff4a1c,0,1.0,0,g);hop(2.6,.95,.1,0xe23f14,0,.5,.62,g);
 for(const sx of[-1,1])hop(.1,.95,1.2,0xe23f14,sx*1.3,.5,0,g);
 hop(.9,.08,.7,0x2a2a2a,.6,1.1,0,g);
 const giay=[];for(let i=0;i<6;i++){const m=hop(.62,.035,.48,0xffffff,.6,1.17+i*.045,0,g);m.visible=false;giay.push(m)}
 hop(.8,.12,.8,0x3a3a3e,0,.62,-1,g);hop(.8,1,.12,0x3a3a3e,0,1.15,-1.4,g);
 const vong=new T.Mesh(new T.RingGeometry(1.7,2.0,48),new T.MeshBasicMaterial({color:0xff4a1c,transparent:true,opacity:0}));vong.rotation.x=-PI/2;vong.position.set(0,.02,-.3);g.add(vong);
 g.traverse(o=>{o.userData.pid='anh'});
 BAN.anh={g,giay,vong,neo:new T.Vector3(),n:0,dong:''};
}
/* Góc quay (anh tạm nghỉ quay) */
function gocQuay(x,z){
 const g=new T.Group();g.position.set(x,0,z);scene.add(g);
 for(let i=0;i<3;i++){const c=tru(.03,.03,1.5,0x2b2b2b,Math.cos(i*2.1)*.3,.7,Math.sin(i*2.1)*.3,g,6);c.rotation.z=Math.cos(i*2.1)*.25;c.rotation.x=-Math.sin(i*2.1)*.25}
 hop(.5,.32,.38,0x1f1f1f,0,1.55,0,g);tru(.12,.12,.25,0x111111,0,1.55,.3,g).rotation.x=PI/2;
 const den=new T.Mesh(new T.TorusGeometry(.45,.06,10,32),M(0xf3f3f3));den.position.set(-1.1,1.7,.3);g.add(den);tru(.03,.03,1.7,0x2b2b2b,-1.1,.85,.3,g,6);
 g.rotation.y=-.6;
 return g;
}
const VI={'sep-thanh-vic':[-3.6,-6.4,0,1],'minh-phuong':[-9.2,-3.4,PI/2],'ngoc-anh':[-9.2,2.6,PI/2],'hana':[0,.5,0],'minh-trong':[3.6,7.2,PI],'ruby':[4.4,-6.4,0],'dau-tay':[9.2,-3.4,-PI/2]};
api.nguoi.forEach((p,i)=>{const v=VI[p.id];if(v)banLam(p,v[0],v[1],v[2],i,v[3])});
banAnh(8.9,4.3,-PI/2);
gocQuay(-3.4,7.4);

/* Nhãn chữ trên đầu */
const NHAN={};
function taoNhan(id,ten,vt,mau,laAnh){
 const d=document.createElement('button');d.type='button';d.className='n3'+(laAnh?' n3a':'');d.style.setProperty('--c',mau);
 d.innerHTML='<b>'+esc(ten)+(vt?'<small> · '+esc(vt)+'</small>':'')+'</b><span class="n3s"></span><span class="n3b"></span>';
 d.dataset.tip=id;d.addEventListener('click',e=>{e.stopPropagation();api.chon(id)});
 lop.appendChild(d);NHAN[id]={d,s:d.querySelector('.n3s'),b:d.querySelector('.n3b')};
}
api.nguoi.forEach(p=>{if(BAN[p.id])taoNhan(p.id,p.ten,p.vt,p.mau)});
taoNhan('anh','Bàn của anh','','#ff4a1c',true);
const nhanPhu=[['Tủ mẫu, sổ tay',new T.Vector3(.4,3.2,-9.5)],['Góc quay (tạm nghỉ)',new T.Vector3(-3.4,2.5,7.4)]].map(([t,v])=>{const d=document.createElement('span');d.className='n3p';d.textContent=t;lop.appendChild(d);return {d,v}});

function capNhat(){
 for(const id in BAN){
  if(id==='anh'){const a=api.anh();const B=BAN.anh;B.n=a.n;B.giay.forEach((m,i)=>{m.visible=i<Math.min(a.n,6)});NHAN.anh.s.textContent=a.dong;NHAN.anh.d.classList.toggle('on',a.n>0);continue}
  const B=BAN[id];const t=api.trangThai(id)||{dong:'Rảnh'};B.tt=t;
  const n=NHAN[id];n.d.classList.toggle('on',!!t.busy);n.d.classList.toggle('wait',!!t.cho);
  n.s.innerHTML=(t.busy?'<i></i>':'')+esc(t.dong)+(t.busy&&t.bd?' · <span data-bd="'+t.bd+'">'+esc(t.bdTxt||'')+'</span>':'');
  n.b.textContent=t.busy?(t.tail||''):'';
  B.manh.material.color.set(t.busy?B.mau:(t.cho?0x6b4a12:0x34343a));
 }
 can=true;
}
function chu(){for(const id in BAN){if(id==='anh')continue;const t=api.trangThai(id);if(t&&t.busy){BAN[id].tt=t;NHAN[id].b.textContent=t.tail||''}}}

/* Giấy bay giữa hai bàn */
const bay=[];const giayM=M(0xffffff,{emissive:0xffffff,emissiveIntensity:.15});
function diem(id){const B=BAN[id];if(!B)return null;const v=new T.Vector3(id==='anh'?.6:0,1.25,id==='anh'?0:.1);return B.g.localToWorld(v)}
function bayGiay(tu,den){
 const a=diem(tu),b=diem(den);if(!a||!b||tu===den)return;
 const m=new T.Mesh(new T.BoxGeometry(.5,.03,.66),giayM);m.castShadow=true;scene.add(m);
 bay.push({m,a,b,t0:performance.now(),d:RM?10:Math.min(1900,900+a.distanceTo(b)*70)});can=true;
}

/* Khung nhìn */
let can=true,vis=true,daXoay=false,xoayDi=null;
function gocDau(){
 const asp=(el.clientWidth||1)/(el.clientHeight||1);
 const hf=2*Math.atan(Math.tan(cam.fov*PI/360)*asp);
 if(asp<.8){const d=Math.max(36,11.6/Math.tan(hf/2));cam.position.set(d*.08,d*.84,d*.54);ctl.target.set(0,0,1.4)}
 else{const d=Math.max(31,13/Math.tan(hf/2));cam.position.set(d*.4,d*.74,d*.76);ctl.target.set(0,0,1.6)}
 ctl.update();daXoay=false;can=true}
function coKhung(){
 const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
 R.setSize(w,h,false);R.domElement.style.width='100%';R.domElement.style.height='100%';cam.aspect=w/h;cam.updateProjectionMatrix();
 if(!daXoay)gocDau();can=true;
}
/* Xoay quanh phòng một góc (độ), có chuyển động */
function xoay(g){
 const o=cam.position.clone().sub(ctl.target);
 xoayDi={t0:performance.now(),d:RM?1:450,o,a:Math.atan2(o.x,o.z),g:g*PI/180,r:Math.hypot(o.x,o.z)};daXoay=true;can=true;
}
const ro=new ResizeObserver(()=>{coKhung()});ro.observe(el);
coKhung();
ctl.addEventListener('change',()=>{can=true});
ctl.addEventListener('start',()=>{daXoay=true;xoayDi=null});
/* Điện thoại: một ngón để cuộn trang, hai ngón để xoay và phóng to */
R.domElement.style.touchAction='pan-y';
el.addEventListener('touchstart',e=>{ctl.enabled=e.touches.length>1},{capture:true,passive:true});
el.addEventListener('touchend',e=>{if(!e.touches.length)ctl.enabled=true},{capture:true,passive:true});
const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)can=true});io.observe(el);

/* Bấm vào người */
const ray=new T.Raycaster(),pt=new T.Vector2();let xuong=null;
R.domElement.addEventListener('pointerdown',e=>{xuong=[e.clientX,e.clientY]});
R.domElement.addEventListener('pointerup',e=>{
 if(!xuong||Math.hypot(e.clientX-xuong[0],e.clientY-xuong[1])>6)return;xuong=null;
 const r=R.domElement.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
 ray.setFromCamera(pt,cam);const hit=ray.intersectObjects(scene.children,true).find(h=>h.object.userData.pid);
 if(hit)api.chon(hit.object.userData.pid);
});

/* Vòng vẽ */
const v3=new T.Vector3();
function datNhan(d,v,w,h,dw){v3.copy(v).project(cam);const sau=v3.z>1;let x=(v3.x+1)/2*w;const y=(1-v3.y)/2*h;
 if(dw){const m=dw/2+6;x=Math.max(m,Math.min(w-m,x))}
 d.style.transform='translate(-50%,-100%) translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';d.style.visibility=sau?'hidden':''}
let dung=false;
function ve(now){
 if(dung)return;
 requestAnimationFrame(ve);
 if(!vis||document.hidden)return;
 const dong=bay.length>0;let ban=false;
 for(const id in BAN){
  const B=BAN[id];
  if(id==='anh'){const o=B.n>0?(RM?.6:.35+.3*Math.sin(now/300)):0;if(B.vong.material.opacity!==o){B.vong.material.opacity=o;}if(B.n>0)ban=true;continue}
  const busy=B.tt&&B.tt.busy;
  if(busy){ban=true;
   if(!RM){const s=now/110;B.tay[0].rotation.x=.55+Math.sin(s)*.12;B.tay[1].rotation.x=.55+Math.sin(s+1.7)*.12;B.dau.position.y=1.83+Math.sin(now/420)*.015}
   B.vong.material.opacity=RM?.7:.45+.3*Math.sin(now/350);
   const k=RM?1:.75+.25*Math.sin(now/260);B.manh.material.color.copy(B.mau).multiplyScalar(k).lerp(new T.Color(0xffffff),.25);
  }else if(B.vong.material.opacity){B.vong.material.opacity=0;B.tay[0].rotation.x=B.tay[1].rotation.x=.55;B.dau.position.y=1.83}
 }
 for(let i=bay.length-1;i>=0;i--){
  const f=bay[i];const t=Math.min(1,(now-f.t0)/f.d);
  f.m.position.lerpVectors(f.a,f.b,t);f.m.position.y+=Math.sin(PI*t)*3.2;f.m.rotation.y=t*PI*2;f.m.rotation.z=Math.sin(PI*t)*.4;
  if(t>=1){scene.remove(f.m);f.m.geometry.dispose();bay.splice(i,1)}
 }
 if(xoayDi){const t=Math.min(1,(now-xoayDi.t0)/xoayDi.d),k=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,a=xoayDi.a+xoayDi.g*k;
  cam.position.set(ctl.target.x+Math.sin(a)*xoayDi.r,ctl.target.y+xoayDi.o.y,ctl.target.z+Math.cos(a)*xoayDi.r);cam.lookAt(ctl.target);if(t>=1)xoayDi=null;can=true}
 const dc=ctl.update();
 if(!(can||dong||ban||dc))return;
 can=false;
 R.render(scene,cam);
 const w=el.clientWidth,h=el.clientHeight;
 const rong={};for(const id in NHAN)rong[id]=NHAN[id].d.offsetWidth;
 for(const id in BAN){const B=BAN[id];const n=NHAN[id];if(!n)continue;
  if(id==='anh')B.neo.set(.6,2.2,0);else B.neo.set(0,2.55,-.85);
  B.g.localToWorld(B.neo);datNhan(n.d,B.neo,w,h,rong[id])}
 nhanPhu.forEach(x=>datNhan(x.d,x.v,w,h));
}
capNhat();requestAnimationFrame(ve);
return {capNhat,chu,bay:bayGiay,gocDau,xoay,huy(){dung=true;ro.disconnect();io.disconnect();R.dispose();R.domElement.remove();lop.remove()}};
};
