import * as T from './three.module.js';
import {GLTFLoader} from './GLTFLoader.js';
const canvas=document.querySelector('#view'),stage=document.querySelector('#stage'),status=document.querySelector('#status'),op=document.querySelector('#open'),bk=document.querySelector('#back'),rs=document.querySelector('#reset');
let renderer,scene,camera,root,hinge,cake,angle=0,target=0,rx=.035,ry=-.12,zoom=1,trans=0;
const pts=new Map();let prevDist=0;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function tex(kind){
 const c=document.createElement('canvas');c.width=900;c.height=1240;const g=c.getContext('2d'),w=c.width,h=c.height,cream=kind!=='cover'&&kind!=='back';
 g.fillStyle=cream?'#f8ecd8':'#18253c';g.fillRect(0,0,w,h);
 const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,cream?'#fff8e9':'#293b54');gr.addColorStop(.6,cream?'#f7e8ce':'#17253d');gr.addColorStop(1,cream?'#e9d7b9':'#101a2b');g.fillStyle=gr;g.fillRect(0,0,w,h);
 let seed=71;const r=()=>{seed=seed*16807%2147483647;return seed/2147483647};for(let i=0;i<12500;i++){const v=r();g.fillStyle=cream?(v>.5?'#ad8d5e09':'#ffffff14'):(v>.5?'#f8dfb90a':'#00000012');g.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)}
 const gold=cream?'#9d7549':'#e8c88b';g.strokeStyle=gold;g.lineWidth=2.4;g.strokeRect(39,39,w-78,h-78);g.strokeStyle=cream?'#bd9e7365':'#bba27c77';g.lineWidth=1;g.strokeRect(48,48,w-96,h-96);
 function txt(s,y,size,color,font='Georgia',weight=400){g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.font=weight+' '+size+'px '+font;g.fillText(s,w/2,y)}
 function star(x,y,len){g.strokeStyle=gold;g.lineWidth=1.6;g.beginPath();g.moveTo(x-len,y);g.lineTo(x+len,y);g.moveTo(x,y-len);g.lineTo(x,y+len);g.stroke();g.fillStyle=gold;g.beginPath();g.arc(x,y,2,0,Math.PI*2);g.fill()}
 if(kind==='cover'){
  txt('F O R M   /   A   S P E C I A L   D A Y',125,18,'#dbc28d','Georgia',600);
  const cx=450,cy=472;g.strokeStyle='#c9a86c';g.lineWidth=2;g.beginPath();g.arc(cx,cy,177,0,Math.PI*2);g.stroke();
  // delicate botanical garland, fine strokes around a gold medallion
  for(let i=0;i<38;i++){let a=i*Math.PI*2/38;let x=cx+Math.cos(a)*181,y=cy+Math.sin(a)*181;g.save();g.translate(x,y);g.rotate(a+Math.PI/2);g.strokeStyle='#c6a67b';g.lineWidth=2;g.beginPath();g.moveTo(0,22);g.quadraticCurveTo(-32,-1,-7,-31);g.quadraticCurveTo(15,-8,0,22);g.stroke();g.restore()}
  for(const [x,y,l] of [[166,260,16],[722,260,13],[760,657,12],[136,659,12],[450,250,19]])star(x,y,l);
  
  txt('Happy',731,86,'#f3d6a6','Georgia');txt('Birthday',837,94,'#f3d6a6','Georgia');
  txt('生 日 快 樂',970,43,'#f6e6cb','"Noto Serif CJK TC", serif',600);
  txt('A DAY MADE FOR YOU',1089,21,'#c9a879','Georgia');
 }else if(kind==='inside-left'){
  star(450,190,25);txt('A little wish',319,54,'#86562f');txt('給你的祝福',430,46,'#5c4541','"Noto Serif CJK TC",serif',600);
  txt('願每一天都有小小的驚喜',565,36,'#4c3833','"Noto Serif CJK TC",serif');txt('願所有美好，都如期而至。',640,36,'#4c3833','"Noto Serif CJK TC",serif');txt('平安、喜樂，生日快樂！',715,36,'#4c3833','"Noto Serif CJK TC",serif');
  txt('With love, always.',930,38,'#86562f');star(450,1070,18);
 }else if(kind==='inside-right'){
  txt('Make a wish',230,65,'#7d4e2e');txt('生 日 快 樂',358,52,'#644b43','"Noto Serif CJK TC",serif',600);star(209,480,19);star(691,480,19);star(450,450,12);
  txt('TODAY IS YOUR DAY',1092,20,'#9d7549','Georgia');
 }else{
  star(450,450,32);txt('FORM',560,57,'#e8c88b','Georgia');txt('A little joy, made to last.',655,28,'#ddc6a4','Georgia');txt('THE BIRTHDAY EDITION',1090,19,'#c5a36c','Georgia')
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
function plane(kind,z,flip=false){const mesh=new T.Mesh(new T.PlaneGeometry(2.29,3.18),new T.MeshBasicMaterial({map:tex(kind),toneMapped:false}));mesh.position.z=z;if(flip)mesh.rotation.y=Math.PI;return mesh}
function fail(e){status.textContent='無法啟動 3D，已顯示靜態備援。';document.querySelector('#fallback').hidden=false;[op,bk,rs].forEach(x=>x.disabled=true);console.warn('3D fallback',e)}
try{
renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.23;renderer.outputColorSpace=T.SRGBColorSpace;
scene=new T.Scene();camera=new T.PerspectiveCamera(38,1,.1,100);camera.position.set(0,.15,7.7);
scene.add(new T.HemisphereLight(0xffefd8,0x5f627f,2.7));let key=new T.DirectionalLight(0xffe1b4,3);key.position.set(-3,4,5);scene.add(key);const rim=new T.DirectionalLight(0x9cabff,1.5);rim.position.set(4,2,-3);scene.add(rim);
const studio=new T.Scene();studio.background=new T.Color(0x8e8a90);for(let i=0;i<4;i++){const p=new T.Mesh(new T.PlaneGeometry(4,6),new T.MeshBasicMaterial({color:i%2?0xfff0d4:0xc6d7fa}));p.position.set(Math.sin(i*1.57)*4,2,Math.cos(i*1.57)*4);p.lookAt(0,0,0);studio.add(p)}let pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(studio).texture;pm.dispose();
const data=await new GLTFLoader().loadAsync('./birthday-card.glb');const get=n=>{let o=data.scene.getObjectByName(n);if(!o)throw Error(n+' missing');return o.clone(true)};
root=new T.Group();scene.add(root);hinge=new T.Group();hinge.position.set(-1.18,0,.08);root.add(hinge);
const front=new T.Group();front.position.x=1.18;hinge.add(front);front.add(get('CoverPaper'),plane('cover',.037),plane('inside-left',-.037,true));const relief=get('FoilHeart');relief.position.set(0,.40,.055);front.add(relief);
const backside=new T.Group();backside.position.z=-.04;root.add(backside);backside.add(get('BackPaper'),plane('inside-right',.04),plane('back',-.04,true));
const spine=get('FoilSpine');spine.position.set(-1.18,0,0);root.add(spine);
cake=new T.Group();for(const n of ['CakePlate','CakeBase','CakeFrosting','CakeTop','CakeTopFrosting',...Array.from({length:5},(_,i)=>'Candle'+String(i).padStart(2,'0')),...Array.from({length:5},(_,i)=>'Flame'+String(i).padStart(2,'0'))])cake.add(get(n));cake.position.set(0,-1.03,.43);cake.scale.setScalar(.001);root.add(cake);
function resize(){let w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(stage);resize();
op.disabled=bk.disabled=rs.disabled=false;
const setOpen=(x)=>{target=x;op.textContent=x?'收合賀卡':'展開賀卡';op.setAttribute('aria-pressed',String(!!x));ry=x?-.035:-.12;rx=.04};
op.onclick=()=>setOpen(!target?Math.PI*.88:0);bk.onclick=()=>{setOpen(0);ry=Math.PI-.15};rs.onclick=()=>{setOpen(0);rx=.035;ry=-.12;zoom=1};
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){let [a,b]=pts.values();prevDist=Math.hypot(a[0]-b[0],a[1]-b[1])}});
canvas.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;let p=pts.get(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1){ry+=(e.clientX-p[0])*.008;rx=clamp(rx+(e.clientY-p[1])*.006,-.75,.75)}else if(pts.size===2){let[a,b]=pts.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(prevDist>0)zoom=clamp(zoom*d/prevDist,.72,1.7);prevDist=d}});
for(let evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,e=>{pts.delete(e.pointerId);prevDist=0});canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.72,1.7)},{passive:false});
canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')ry-=.15;if(e.key==='ArrowRight')ry+=.15;if(e.key==='ArrowUp')rx=clamp(rx-.12,-.75,.75);if(e.key==='ArrowDown')rx=clamp(rx+.12,-.75,.75);if(e.key==='+')zoom=clamp(zoom*1.1,.72,1.7);if(e.key==='-')zoom=clamp(zoom/1.1,.72,1.7)}});
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;let last=performance.now();
function frame(now){let dt=Math.min(50,now-last);last=now;let k=reduced?1:1-Math.pow(.001,dt/1000);angle+=(target-angle)*k;let t=angle/(Math.PI*.88);hinge.rotation.y=-angle;cake.scale.setScalar(Math.max(.001,t*.81));cake.visible=t>.04;root.rotation.set(rx,ry,0);root.position.x=t*1.10;let fit=Math.max(7.5, (5.65/(2*Math.tan(19*Math.PI/180)*camera.aspect))*(.6+.4*t));camera.position.z=fit/zoom;camera.lookAt(0,0,0);renderer.render(scene,camera);requestAnimationFrame(frame)}
window.__birthday={get state(){return{angle,target,rx,ry,zoom,cakeScale:cake.scale.x,meshes:data.scene.children.length,webgl:renderer.getContext().getParameter(renderer.getContext().VERSION)}}};
document.querySelector('#fallback').hidden=true;status.textContent='立體模型就緒 · Blender × Three.js';requestAnimationFrame(frame);
}catch(e){fail(e)}
