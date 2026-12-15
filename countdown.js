/* Отсчёт до старта сезона — наверху главной, под фото команды (15.12.2026).
   Берёт S.start (data/index.json → season_start), время Баку 00:00. Цифры тикают каждую секунду с «перелистыванием».
   После старта 3 дня показывает «Сезон начался!», потом блок исчезает. */
(function(){
  'use strict';
  Object.assign(I18N.ru,{cdKick:s=>`🎄 ${s} · новый сезон`,cdTitle:'До Нового года',cdD:'дней',cdH:'часов',cdM:'минут',cdS:'секунд',cdFirst:d=>`Первая игра сезона — ${d}`,cdNY:'Новый год — новый сезон! 🎄 1 января все рейтинги начнутся с нуля',cdGo:'С Новым годом! Сезон начался ⚾',cdGoS:'Все рейтинги — с нуля. Удачи всем!',cdJoin:'Записаться на игру'});
  Object.assign(I18N.az,{cdKick:s=>`🎄 ${s} · yeni mövsüm`,cdTitle:'Yeni ilə qədər',cdD:'gün',cdH:'saat',cdM:'dəqiqə',cdS:'saniyə',cdFirst:d=>`Mövsümün ilk oyunu — ${d}`,cdNY:'Yeni il — yeni mövsüm! 🎄 1 yanvarda bütün reytinqlər sıfırdan başlayacaq',cdGo:'Yeni iliniz mübarək! Mövsüm başladı ⚾',cdGoS:'Bütün reytinqlər sıfırdan. Hamıya uğurlar!',cdJoin:'Oyuna yazıl'});
  Object.assign(I18N.en,{cdKick:s=>`🎄 ${s} · new season`,cdTitle:'Until New Year',cdD:'days',cdH:'hours',cdM:'minutes',cdS:'seconds',cdFirst:d=>`First game of the season — ${d}`,cdNY:'New year — new season! 🎄 On January 1 all ratings start from zero',cdGo:'Happy New Year! The season has started ⚾',cdGoS:'All ratings start from zero. Good luck everyone!',cdJoin:'Sign up for a game'});

  const startTs=()=>S.start?Date.parse(S.start+'T00:00:00+04:00'):NaN;   // полночь по Баку
  function firstSunday(){ const d=new Date(S.start+'T12:00:00'); while(d.getDay()!==0) d.setDate(d.getDate()+1); return d.toISOString().slice(0,10); }
  function isHome(){ const h=(location.hash||'').slice(1), page=h.split('-')[0], FR=window.FEATURE_ROUTES||{}; return !page||page==='rating'||(!['player','game','games'].includes(page)&&!FR[page]); }
  const pad=n=>String(n).padStart(2,'0');
  let timer=0;

  function parts(ms){ const s=Math.max(0,Math.floor(ms/1000)); return [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60]; } // без секунд (15.12.2026)
  function html(){
    const t=startTs(); if(!isFinite(t)) return '';
    const left=t-Date.now();
    if(left<=-3*86400e3) return '';
    const kick=`<span class="cd-kick">${T('cdKick')(S.season||'')}</span>`;
    if(left<=0) return `<section class="cd-sec cd-go">${kick}<h2>${T('cdGo')}</h2><p>${T('cdGoS')}</p><a class="cd-btn" href="#rating" onclick="const n=document.getElementById('cl-next');if(n){n.scrollIntoView({behavior:'smooth',block:'center'});return false}">${T('cdJoin')} →</a></section>`;
    const p=parts(left), lab=['cdD','cdH','cdM'];
    return `<section class="cd-sec cd-ny"><i class="cd-snow" aria-hidden="true">${'<b>❄</b>'.repeat(14)}</i><div class="cd-l">${kick}<h2>${T('cdTitle')}</h2><p>${T('cdNY')}</p></div>
      <div class="cd-tiles">${p.map((v,i)=>`<div class="cd-t"><b data-k="${i}">${i?pad(v):v}</b><span>${T(lab[i])}</span></div>`).join('<i class="cd-colon">:</i>')}</div></section>`;
  }
  function tick(){
    const sec=document.querySelector('.cd-sec'); if(!sec||!sec.isConnected){ clearInterval(timer); timer=0; return; }
    const left=startTs()-Date.now(); if(left<=0){ draw(true); return; }
    const p=parts(left);
    sec.querySelectorAll('.cd-t b').forEach(b=>{ const k=+b.dataset.k, v=k?pad(p[k]):String(p[k]);
      if(b.textContent!==v){ b.textContent=v; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); } });
  }
  function draw(force){
    const a=document.getElementById('app'); if(!a||!isHome()||!S.league) return;
    let box=a.querySelector('.cd-box'); const h=html();
    if(!h){ if(box) box.remove(); return; }
    if(!box){ box=document.createElement('div'); box.className='cd-box'; }
    const hb=a.querySelector('.gl-hero-box'); if(hb) hb.after(box); else a.prepend(box);
    if(force||!box.firstChild){ box.innerHTML=h; }
    if(!timer&&startTs()>Date.now()) timer=setInterval(tick,5000);
  }
  const _route=route; route=function(){ _route(); if(isHome()) draw(true); };
  setTimeout(()=>draw(true),0);
})();
