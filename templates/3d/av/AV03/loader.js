// AV03: adapted from the format library's existing Vivi split-download integrity pattern.
// Only the explicitly requested AV03 asset is fetched, never any other sample.
(() => {
 'use strict';
 const v=document.getElementById('av03-video'), load=document.getElementById('av03-load'),
  download=document.getElementById('av03-download'), ready=document.getElementById('av03-download-ready'),
  status=document.getElementById('av03-status');
 if(!v||!load||!download||!ready||!status)return;
 const base='3d/av/AV03/', expectedBytes=13178032,
  expectedSHA='226f57863a2dfd7a976c3d8352e0c58f4997d43acd82c829fcf75d18d78f6939';
 let verifiedURL=null, inFlight=null;
 const setStatus=t=>{status.textContent=t;};
 const digest=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('');
 const retrieve=async(file,kind)=>{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
   try{
     const response=await fetch(base+file,{cache:'no-store',credentials:'same-origin',signal:controller.signal});
     if(!response.ok)throw Error('HTTP '+response.status);
     return kind==='json'?await response.json():await response.arrayBuffer();
   }finally{clearTimeout(timer);}
 };
 const checkManifest=m=>{
   if(!m||m.version!==1||m.name!=='AV03.mp4'||m.mime!=='video/mp4'||m.bytes!==expectedBytes||m.sha256!==expectedSHA||!Array.isArray(m.parts)||m.parts.length!==7)throw Error('影片清單不符');
   let sum=0;
   m.parts.forEach((p,i)=>{
     const file='sample.mp4.part'+String(i+1).padStart(2,'0');
     const bytes=i<6?2000000:1178032;
     if(!p||p.index!==i+1||p.file!==file||p.bytes!==bytes||!/^[0-9a-f]{64}$/.test(p.sha256))throw Error('影片清單順序或大小不符');
     sum+=p.bytes;
   });
   if(sum!==expectedBytes)throw Error('影片清單總長度不符');
 };
 load.hidden=false; download.hidden=false;
 const ensure=()=>{
   if(verifiedURL)return Promise.resolve(verifiedURL);
   if(inFlight)return inFlight;
   load.disabled=download.disabled=true;load.setAttribute('aria-busy','true');download.setAttribute('aria-busy','true');
   inFlight=(async()=>{
     if(!globalThis.crypto?.subtle)throw Error('瀏覽器不支援 SHA-256 校驗');
     setStatus('讀取影片清單…');
     const m=await retrieve('parts.json','json');checkManifest(m);
     const whole=new Uint8Array(expectedBytes);let offset=0;
     for(const p of m.parts){
       setStatus('下載並校驗第 '+p.index+'／'+m.parts.length+' 段…');
       let bytes;try{bytes=await retrieve(p.file,'bytes');}
       catch(e){throw Error('第 '+p.index+' 段無法取得（'+(e.name==='AbortError'?'逾時':'請檢查連線')+'）');}
       if(bytes.byteLength!==p.bytes||await digest(bytes)!==p.sha256||offset+bytes.byteLength>whole.byteLength)throw Error('第 '+p.index+' 段完整性校驗失敗');
       whole.set(new Uint8Array(bytes),offset);offset+=bytes.byteLength;
     }
     setStatus('核對完整 MP4…');
     if(offset!==expectedBytes||await digest(whole)!==expectedSHA)throw Error('完整影片校驗失敗');
     verifiedURL=URL.createObjectURL(new Blob([whole],{type:'video/mp4'}));
     ready.href=verifiedURL;ready.download=m.name;ready.hidden=false;download.hidden=true;
     v.src=verifiedURL;v.load();load.hidden=true;
     setStatus('原始 MP4 完整校驗成功。可直接使用播放器或下載。');
     return verifiedURL;
   })().catch(e=>{
     load.textContent='重試載入並播放';download.textContent='重試下載 MP4';
     setStatus('載入失敗：'+(e instanceof Error?e.message:'請檢查連線')+'。請重試。');
     throw e;
   }).finally(()=>{inFlight=null;load.disabled=download.disabled=false;load.removeAttribute('aria-busy');download.removeAttribute('aria-busy');});
   return inFlight;
 };
 load.addEventListener('click',async()=>{
   try{await ensure();try{await v.play();setStatus('原始 MP4 完整校驗成功，可使用播放器或下載。');}catch(_){setStatus('已載入，可按影片上的播放鍵。');}v.focus({preventScroll:true});}catch(_){}
 });
 download.addEventListener('click',async()=>{try{await ensure();ready.focus({preventScroll:true});ready.click();setStatus('原始 MP4 完整校驗成功，已準備下載。若未開始，請按已校驗下載連結。');}catch(_){}});
 addEventListener('pagehide',event=>{if(!event.persisted&&verifiedURL){URL.revokeObjectURL(verifiedURL);verifiedURL=null;}});
})();
