/* Новогоднее настроение (15.12.2026): работает с 15 декабря по 7 января (по Баку), потом само выключается.
   — шапочка Санты на мяче-логотипе;
   — гирлянда с мигающими лампочками под шапкой сайта;
   — лёгкий снегопад поверх страницы (canvas, мало снежинок, пауза в фоне, выключается при «уменьшить движение»);
   — ёлочные шары, качающиеся на фото команды.
   Всё убирается одной строкой: XMAS_ON=false. */
(function(){
  'use strict';
  const XMAS_ON=true;
  const md=+new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Baku'}).slice(5).replace('-','');   // ММДД
  if(!XMAS_ON||!(md>=1215||md<=107)) return;
  document.documentElement.classList.add('xmas');
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

  // шапочка Санты на мяче
  const HAT=`<svg class="xm-hat" viewBox="0 0 64 52" aria-hidden="true"><path d="M8 40 C14 18 30 6 46 8 C54 9 60 16 58 26 C55 22 50 20 46 22 C42 28 40 34 40 40 Z" fill="#D62F35"/><path d="M8 40 C14 18 30 6 46 8 C40 12 33 22 30 40 Z" fill="#B8202A" opacity=".55"/><rect x="4" y="36" width="42" height="11" rx="5.5" fill="#fff"/><circle cx="58" cy="29" r="6" fill="#fff"/></svg>`;
  function hat(){ const m=document.querySelector('.top .brand-mark'); if(m&&!m.querySelector('.xm-hat')) m.insertAdjacentHTML('beforeend',HAT); }

  // гирлянда: провод волной + лампочки
  function garland(){
    const top=document.querySelector('header.top'); if(!top||top.querySelector('.xm-gar')) return;
    const g=document.createElement('div'); g.className='xm-gar'; g.setAttribute('aria-hidden','true');
    const n=Math.max(12,Math.round(innerWidth/58)), cols=['#ff4d5a','#ffd23f','#3ddc84','#4dabf7','#cc5de8'];
    g.innerHTML=Array.from({length:n},(_,i)=>`<i style="--c:${cols[i%cols.length]};--d:${((i*0.37)%1.6).toFixed(2)}s"></i>`).join('');
    top.appendChild(g);
  }

  // ёлочные шары на фото команды
  const BALLS=[['#D62F35',18,46],['#F2B233',30,34],['#1F6FC0',42,58]];
  function baubles(){
    const h=document.querySelector('.gl-hero'); if(!h||h.querySelector('.xm-bb')) return;
    const w=document.createElement('div'); w.className='xm-bb'; w.setAttribute('aria-hidden','true');
    w.innerHTML=BALLS.map(([c,x,len],i)=>`<span style="left:${x}px;--len:${len}px;--c:${c};--d:${i*0.6}s"><i></i><b></b></span>`).join('');
    h.appendChild(w);
  }

  // снег
  function snow(){
    if(RM||document.querySelector('.xm-snow')) return;
    const cv=document.createElement('canvas'); cv.className='xm-snow'; cv.setAttribute('aria-hidden','true'); document.body.appendChild(cv);
    const ctx=cv.getContext('2d'); let W=0,H=0,dpr=1,flakes=[],raf=0;
    const N=()=>innerWidth<700?22:42;
    const size=()=>{ dpr=Math.min(2,devicePixelRatio||1); W=innerWidth; H=innerHeight; cv.width=W*dpr; cv.height=H*dpr; cv.style.width=W+'px'; cv.style.height=H+'px'; ctx.setTransform(dpr,0,0,dpr,0,0); };
    const mk=y=>({x:Math.random()*W,y:y??Math.random()*H,r:1+Math.random()*2.4,v:.25+Math.random()*.6,s:Math.random()*Math.PI*2,a:.35+Math.random()*.45});
    size(); flakes=Array.from({length:N()},()=>mk());
    addEventListener('resize',()=>{ size(); flakes=Array.from({length:N()},()=>mk()); });
    const col=()=>document.documentElement.classList.contains('theme-dark')?'255,255,255':'160,186,222';
    const frame=()=>{ raf=requestAnimationFrame(frame); ctx.clearRect(0,0,W,H); const c=col();
      for(const f of flakes){ f.y+=f.v; f.s+=.012; f.x+=Math.sin(f.s)*.35; if(f.y>H+6){ Object.assign(f,mk(-6)); }
        ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fillStyle=`rgba(${c},${f.a})`; ctx.fill(); } };
    const go=()=>{ if(!raf&&!document.hidden) frame(); }, stop=()=>{ cancelAnimationFrame(raf); raf=0; };
    document.addEventListener('visibilitychange',()=>document.hidden?stop():go()); go();
  }

  function all(){ hat(); garland(); baubles(); }
  const start=()=>{ all(); snow(); new MutationObserver(()=>{ if(!document.querySelector('.gl-hero .xm-bb')) baubles(); }).observe(document.getElementById('app'),{childList:true,subtree:true}); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  setTimeout(all,1500);
})();
