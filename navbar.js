/* Удобная навигация (22.12.2026).
   1) Липкая строка под шапкой: «← Назад» и переключатель сезона остаются под рукой при прокрутке.
      «Назад» есть на всех страницах, кроме главной: на iPhone у установленного сайта нет кнопки браузера.
   2) «Назад» возвращает на то же место страницы (а не в начало), в том числе жестом и кнопкой телефона.
   3) Переключение сезона не прокручивает страницу наверх. */
(function(){
  'use strict';
  const MAIN=['games','teams','records','rules','compare','live']; // разделы меню: «Назад» — только если есть куда
  const pageOf=h=>(h||'').replace(/^#/,'').split('-')[0];
  const isHome=()=>{ const p=pageOf(location.hash), FR=window.FEATURE_ROUTES||{}; return !p||(!['player','game','games'].includes(p)&&!FR[p]); };

  /* ---------- история: номер записи и место прокрутки ---------- */
  try{ history.scrollRestoration='manual'; }catch(e){}
  const pos={}, hs={}; let cur=(history.state&&history.state.sbk)||0, hold=0;
  const mark=()=>{ try{ history.replaceState({...(history.state||{}),sbk:cur},''); }catch(e){} hs[cur]=location.hash; };
  mark();
  let timers=[];
  const stop=()=>{ timers.forEach(clearTimeout); timers=[]; hold=0; };
  // блоки догружаются (эфир, погода), поэтому возвращаемся на место несколько раз, пока человек сам не тронул экран
  function goTo(y){ stop(); hold=1; const f=()=>window.scrollTo({top:y,left:0,behavior:'instant'}); f(); timers=[60,200,500,1000].map(t=>setTimeout(f,t)); timers.push(setTimeout(()=>{ hold=0; },1050)); }
  for(const e of ['touchstart','wheel','keydown','mousedown']) window.addEventListener(e,stop,{passive:true});
  window.addEventListener('hashchange',()=>{
    const k=history.state&&history.state.sbk; stop();
    if(k==null){ cur++; for(const i in hs) if(+i>=cur){ delete hs[i]; delete pos[i]; } mark(); hold=1; setTimeout(()=>{ hold=0; },80); }
    else { cur=k; hs[cur]=location.hash; const y=pos[cur]||0; hold=1; setTimeout(()=>goTo(y),0); }
    place();
  });
  const canBack=()=>cur>0;
  function back(fb){
    if(cur>0){ let j=cur-1; while(j>0&&hs[j]!=null&&(hs[j]===location.hash||/^#wrapped-/.test(hs[j]))) j--;
      if(hs[j]!==location.hash&&!/^#wrapped-/.test(hs[j]||'')){ history.go(j-cur); return; } }
    location.hash=fb||'#rating';
  }
  if(window.CL) CL.back=back;
  window.NAVB={back,sync:()=>{ hs[cur]=location.hash; }};

  /* ---------- липкая строка ---------- */
  function place(){
    const A=document.getElementById('app'); if(!A) return;
    const p=pageOf(location.hash), home=isHome();
    let bar=A.querySelector('.nv-bar'), tabs=[...A.querySelectorAll('.per-tabs')].find(t=>!t.closest('.nv-bar')), bk=[...A.querySelectorAll('.back-btn')].find(t=>!t.closest('.nv-bar'));
    if(bar&&!tabs&&!bk) return;
    const need=!home&&(bk||!MAIN.includes(p)||canBack()), solo=need&&!bk&&!tabs;
    if(!bar&&!tabs&&!need) return;
    if(!A.children.length||A.querySelector(':scope>.loading')) return;
    if(!bar){ bar=document.createElement('div'); bar.className='nv-bar'; if(home&&tabs) tabs.before(bar); else A.prepend(bar); }
    if(need&&!bar.querySelector('.back-btn')){ if(!bk){ bk=document.createElement('button'); bk.className='back-btn'; bk.setAttribute('onclick',`CL.back('${p==='game'?'#games':'#rating'}')`); }
      bk.innerHTML=`<span aria-hidden="true">←</span><span class="nv-bt">${T('cBack')}</span>`; bk.setAttribute('aria-label',T('cBack')); bar.prepend(bk); }
    else if(bk) bk.remove();
    if(tabs) bar.append(tabs);
    bar.classList.toggle('m-only',solo&&MAIN.includes(p));
    stuck();
  }
  function stuck(){ const b=document.querySelector('.nv-bar'), t=document.querySelector('.top'); if(!b||!t) return;
    b.classList.toggle('stuck',scrollY>4&&b.getBoundingClientRect().top<=t.getBoundingClientRect().bottom+1); }
  let raf=0; window.addEventListener('scroll',()=>{ if(!hold) pos[cur]=scrollY; if(!raf) raf=requestAnimationFrame(()=>{ raf=0; stuck(); }); },{passive:true});
  function hdr(){ const t=document.querySelector('.top'); if(t) document.documentElement.style.setProperty('--hdr',Math.round(t.getBoundingClientRect().height)+'px'); stuck(); }
  function init(){ hdr(); const t=document.querySelector('.top'), A=document.getElementById('app');
    if(t&&window.ResizeObserver) new ResizeObserver(hdr).observe(t);
    if(A) new MutationObserver(place).observe(A,{childList:true}); place(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();

  /* ---------- сезон: остаёмся на том же месте ---------- */
  const _sp=setPeriod; setPeriod=function(k){ if(S.period===k) return; const b=document.querySelector('.nv-bar'), st=b&&b.classList.contains('stuck'), y=scrollY; _sp(k); if(st||y>0) goTo(y); };
})();
