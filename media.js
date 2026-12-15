/* «Прошлая игра» на главной — под фото команды, над галереей (14.12.2026).
   Переключатель: «🔴 Лайв-стрим» (запись эфира) и «⚡ Хайлайты» (нарезка / condensed game).
   Ссылки: таблица game_media в Supabase (schema.sql 6t) — админ вставляет их на сайте сразу после игры;
   для старых игр хайлайты берутся и из data/games/<дата>.json (поле video).
   Плеер не грузится сразу: сначала обложка YouTube и кнопка ▶ (страница не тормозит), по нажатию — видео. */
(function(){
  'use strict';
  const L={
    ru:{mdKick:'Прошлая игра',mdStream:'Лайв-стрим',mdHl:'Хайлайты',mdSoon:'скоро',mdSoonT:'Хайлайты этой игры скоро появятся',mdFull:'Полная запись эфира',mdHlD:'Лучшие моменты',mdYT:'Открыть на YouTube',mdBox:'Протокол',
      mdAdm:'🎬 Видео игр',mdAdmHow:'После игры вставьте ссылку на запись эфира (YouTube Studio → Контент → Трансляции → ссылка), а позже — на хайлайты. Видео появится на главной под фото команды.',mdDay:'День игры',mdStreamU:'Запись эфира (ссылка YouTube)',mdHlU:'Хайлайты (ссылка YouTube)',mdSave:'Сохранить',mdSaved:'Сохранено',mdBad:'Не похоже на ссылку YouTube',mdOff:'Сначала выполните SQL «6t. Видео игр» в Supabase',mdDel:'Удалить',mdWait:'Запись эфира скоро появится здесь',mdWaitS:'А пока её можно посмотреть на нашем YouTube-канале →'},
    az:{mdKick:'Keçən oyun',mdStream:'Canlı yayım',mdHl:'Ən yaxşı anlar',mdSoon:'tezliklə',mdSoonT:'Bu oyunun ən yaxşı anları tezliklə',mdFull:'Yayımın tam yazısı',mdHlD:'Ən yaxşı anlar',mdYT:'YouTube-da aç',mdBox:'Protokol',
      mdAdm:'🎬 Oyun videoları',mdAdmHow:'Oyundan sonra yayımın yazısının linkini, sonra isə ən yaxşı anların linkini yapışdırın. Video ana səhifədə komanda şəklinin altında görünəcək.',mdDay:'Oyun günü',mdStreamU:'Yayımın yazısı (YouTube linki)',mdHlU:'Ən yaxşı anlar (YouTube linki)',mdSave:'Yadda saxla',mdSaved:'Saxlanıldı',mdBad:'Bu YouTube linkinə oxşamır',mdOff:'Əvvəlcə Supabase-də «6t» SQL-ni icra edin',mdDel:'Sil',mdWait:'Yayımın yazısı tezliklə burada olacaq',mdWaitS:'Hələlik onu YouTube kanalımızda izləyə bilərsiniz →'},
    en:{mdKick:'Last game',mdStream:'Live stream',mdHl:'Highlights',mdSoon:'soon',mdSoonT:'Highlights of this game are coming soon',mdFull:'Full stream recording',mdHlD:'Best moments',mdYT:'Open on YouTube',mdBox:'Box score',
      mdAdm:'🎬 Game videos',mdAdmHow:'After the game paste the stream recording link (YouTube Studio → Content → Live → link), and later the highlights link. The video appears on the home page under the team photo.',mdDay:'Game day',mdStreamU:'Stream recording (YouTube link)',mdHlU:'Highlights (YouTube link)',mdSave:'Save',mdSaved:'Saved',mdBad:'This doesn’t look like a YouTube link',mdOff:'Run the SQL “6t. Game videos” in Supabase first',mdDel:'Delete',mdWait:'The stream recording will appear here soon',mdWaitS:'Meanwhile, watch it on our YouTube channel →'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const M={rows:null,off:false,tab:null,play:false,busy:false,file:{}};
  // ссылки из файла data/media.json — работают и без таблицы в Supabase
  fetch('data/media.json?t='+Math.floor(Date.now()/600e3),{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(d=>{ M.file=d||{}; draw(); }).catch(()=>{});
  const ytId=u=>{ u=String(u||'').trim(); const m=u.match(/(?:youtu\.be\/|[?&]v=|\/(?:live|embed|shorts)\/)([\w-]{11})/); return m?m[1]:(/^[\w-]{11}$/.test(u)?u:''); };
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } };
  const AZ_W=['bazar','bazar ertəsi','çərşənbə axşamı','çərşənbə','cümə axşamı','cümə','şənbə'];
  const fmtD=d=>LANG==='az'?`${fmtDate(d,{day:'numeric',month:'long'})}, ${AZ_W[new Date(d+'T12:00').getDay()]}`:new Date(d+'T12:00').toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'numeric',month:'long',weekday:'long'});

  async function load(){
    const c=ctx(); if(!c||!c.C.sb||M.busy) return false; M.busy=true;
    const {data,error}=await c.C.sb.from('game_media').select('day,stream_url,highlights_url,updated_at').order('day',{ascending:false}).limit(12);
    M.busy=false;
    if(error){ M.off=/game_media|relation|schema cache/i.test(error.message||''); M.rows=[]; }
    else { M.off=false; M.rows=data||[]; }
    draw(); if(document.getElementById('adm-media')) adm(); return true;
  }
  // самая свежая игра, у которой есть хоть одно видео (из Supabase или из JSON игры)
  function latest(){
    const by={};
    for(const g of S.games||[]) if(g.video) by[g.date]={day:g.date,hl:g.video};
    for(const [d,f] of Object.entries(M.file||{})){ if(!/^\d{4}-\d\d-\d\d$/.test(d)||!f) continue; const x=by[d]=by[d]||{day:d}; if(f.stream) x.st=f.stream; if(f.highlights) x.hl=f.highlights; }
    for(const r of M.rows||[]){ const x=by[r.day]=by[r.day]||{day:r.day}; if(r.stream_url) x.st=r.stream_url; if(r.highlights_url) x.hl=r.highlights_url; }
    let k=Object.keys(by).filter(d=>by[d].st||by[d].hl).sort().pop();
    // последний эфир (из «Видеоэфира») новее — показываем его день, даже если ссылки ещё не вставлены
    const v=ctx()&&ctx().C.video, vd=v&&v.updated_at?new Date(v.updated_at).toLocaleDateString('en-CA',{timeZone:'Asia/Baku'}):null;
    if(vd&&new Date(vd+'T12:00').getDay()===0&&(!k||vd>k)){ // только воскресенье — день игры (кнопки «Видеоэфир» в другие дни не в счёт) by[vd]=by[vd]||{day:vd}; by[vd].pending=true; k=vd; }
    return k?by[k]:null;
  }
  function html(){
    const x=latest(); if(!x) return '';
    const g=(S.games||[]).find(z=>z.date===x.day);
    const tab=M.tab&&x[M.tab]?M.tab:(x.st||x.pending?'st':'hl'), url=tab==='st'?x.st:x.hl, id=ytId(url);
    const score=g&&g.teams&&g.score?`<span class="md-sc"><i style="--c:${g.teams.A.color}"></i>${esc(g.teams.A.name)} <b>${g.score.A}:${g.score.B}</b> ${esc(g.teams.B.name)}<i style="--c:${g.teams.B.color}"></i></span>`:'';
    const has=k=>k==='st'?!!(x.st||x.pending):!!x.hl;
    const tb=(k,ic,label,ok)=>`<button type="button" class="md-tab${tab===k?' on':''}${ok?'':' dis'}" ${ok?`onclick="mdTab('${k}')"`:`disabled title="${T('mdSoonT')}"`}>${ic} ${label}${ok?'':` <small>${T('mdSoon')}</small>`}</button>`;
    const player=!id?`<a class="md-wait" href="https://www.youtube.com/channel/UCFOyaVkJQDyZHFOzL22C1GA/streams" target="_blank" rel="noopener"><span class="md-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><b>${T('mdWait')}</b><small>${T('mdWaitS')}</small></a>`:M.play===id
      ?`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
      :`<button type="button" class="md-poster" onclick="mdPlay('${id}')" aria-label="▶"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onload="if(this.naturalWidth<200)this.style.display='none'" onerror="this.style.display='none'"><span class="md-shade"></span><span class="md-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="md-cap">${tab==='st'?`<i class="md-live"></i>${T('mdFull')}`:`⚡ ${T('mdHlD')}`}</span></button>`;
    return `<section class="card md-sec"><div class="md-head"><div><span class="md-kick">${T('mdKick')}</span><h2>${esc(fmtD(x.day))}</h2>${score}</div>
        <div class="md-tabs">${x.st||x.pending?tb('st','<i class="md-dot"></i>',T('mdStream'),true):''}${tb('hl','⚡',T('mdHl'),!!x.hl)}</div></div>
      <div class="md-frame">${player}</div>
      <div class="md-foot">${g?`<a href="#game-${esc(g.id)}">📋 ${T('mdBox')} →</a>`:'<span></span>'}${id?`<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">▶ ${T('mdYT')}</a>`:''}</div></section>`;
  }
  window.mdTab=k=>{ M.tab=k; M.play=false; draw(); };
  window.mdPlay=id=>{ M.play=id; draw(); };
  function isHome(){ const h=(location.hash||'').slice(1), page=h.split('-')[0], FR=window.FEATURE_ROUTES||{}; return !page||page==='rating'||(!['player','game','games'].includes(page)&&!FR[page]); }
  function draw(){
    const a=document.getElementById('app'); if(!a||!isHome()||!S.league) return;
    let box=a.querySelector('.md-box'); const h=html();
    if(!h){ if(box) box.remove(); return; }
    if(!box){ box=document.createElement('div'); box.className='md-box'; }
    const hb=a.querySelector('.cd-box')||a.querySelector('.gl-hero-box'), gs=a.querySelector('.gallery-sec'); // под отсчётом до сезона, если он есть
    if(hb) hb.after(box); else if(gs) gs.before(box); else a.prepend(box);
    if(box.dataset.h!==h){ box.innerHTML=h; box.dataset.h=h; }
  }

  /* ---------- админка ---------- */
  function adm(){
    const host=document.getElementById('adm-live'); if(!host) return;
    let el=document.getElementById('adm-media'); if(!el){ el=document.createElement('div'); el.id='adm-media'; host.after(el); }
    const t=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Baku'})); t.setDate(t.getDate()-t.getDay()); // последнее воскресенье (день игры)
    const today=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
    const day=el.dataset.day||today, r=(M.rows||[]).find(x=>x.day===day)||{};
    el.innerHTML=`<div class="card adm-live md-adm"><b>${T('mdAdm')}</b><p class="cl-p">${T('mdAdmHow')}</p>
      <label class="adm-vlab">${T('mdDay')}<input id="md-day" type="date" value="${day}" onchange="mdAdmDay(this.value)"></label>
      <label class="adm-vlab">${T('mdStreamU')}<input id="md-st" type="url" inputmode="url" placeholder="https://youtube.com/live/…" value="${esc(r.stream_url||'')}"></label>
      <label class="adm-vlab">${T('mdHlU')}<input id="md-hl" type="url" inputmode="url" placeholder="https://youtu.be/…" value="${esc(r.highlights_url||'')}"></label>
      <div class="adm-live-row"><button class="btn sm pri" onclick="mdSave()">${T('mdSave')}</button>${r.day?`<button class="btn sm" onclick="mdDel()">🗑 ${T('mdDel')}</button>`:''}</div>
      ${M.off?`<p class="muted">${T('mdOff')}</p>`:''}</div>`;
  }
  window.mdAdmDay=d=>{ const el=document.getElementById('adm-media'); if(el){ el.dataset.day=d; adm(); } };
  window.mdSave=async()=>{
    const c=ctx(); if(!c||M.rows===null) return; const day=document.getElementById('md-day').value, st=document.getElementById('md-st').value.trim(), hl=document.getElementById('md-hl').value.trim();
    if((st&&!ytId(st))||(hl&&!ytId(hl))){ c.toast(T('mdBad')); return; }
    const {error}=await c.C.sb.from('game_media').upsert({day,stream_url:st||null,highlights_url:hl||null,updated_at:new Date().toISOString()});
    if(error){ c.toast(/game_media|relation|schema cache/i.test(error.message||'')?T('mdOff'):error.message); return; }
    c.toast('✓ '+T('mdSaved')); M.tab=null; M.play=false; load();
  };
  window.mdDel=async()=>{ const c=ctx(); if(!c) return; const day=document.getElementById('md-day').value; if(!confirm(T('mdDel')+'?')) return;
    const {error}=await c.C.sb.from('game_media').delete().eq('day',day); if(error){ c.toast(error.message); return; } load(); };
  window.MEDIA={adm,load,draw};

  // загрузка, как только готов вход в Supabase; перерисовка при переходах
  (function wait(n){ const c=ctx(); if(c&&c.C.sb) load(); else if(n<60) setTimeout(()=>wait(n+1),500); })(0);
  const _route=route; route=function(){ _route(); if(isHome()) draw(); else M.play=false;
    if((location.hash||'').slice(1)==='admin') setTimeout(adm,300); };
  window.addEventListener('langchange',draw);
})();
