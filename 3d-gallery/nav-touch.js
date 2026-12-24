/* Touch navigation recovery: some browsers suppress a synthetic click after a canvas gesture.
   Use native link activation first; only recover a stationary touch when no click follows. */
(()=>{let hand=null,timer=0,pending=null;
 const clear=()=>{if(timer)clearTimeout(timer);timer=0;pending=null};
 const nav=e=>e?.closest?.('a[data-touch-nav]');
 document.addEventListener('pointerdown',e=>{clear();hand=null;if(e.pointerType!=='touch'||e.isPrimary===false)return;const a=nav(e.target);if(!a)return;hand={id:e.pointerId,a,x:e.clientX,y:e.clientY,t:performance.now()}},true);
 document.addEventListener('pointermove',e=>{if(hand?.id===e.pointerId&&Math.hypot(e.clientX-hand.x,e.clientY-hand.y)>8)hand=null},true);
 document.addEventListener('pointercancel',e=>{if(hand?.id===e.pointerId)hand=null;clear()},true);
 document.addEventListener('pointerup',e=>{const h=hand;if(!h||h.id!==e.pointerId)return;hand=null;if(performance.now()-h.t>1100||Math.hypot(e.clientX-h.x,e.clientY-h.y)>8||nav(document.elementFromPoint(e.clientX,e.clientY))!==h.a)return;let u;try{u=new URL(h.a.href,location.href)}catch{return}if(u.origin!==location.origin)return;pending=h.a;timer=setTimeout(()=>{if(pending===h.a&&document.visibilityState==='visible'){clear();location.assign(u.href)}},180)},true);
 document.addEventListener('click',e=>{if(nav(e.target)===pending)clear()},true);
 window.addEventListener('pagehide',()=>{hand=null;clear()});window.addEventListener('blur',()=>{hand=null;clear()});
})();
