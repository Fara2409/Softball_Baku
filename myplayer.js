/* Профиль игрока: «Мои хайлайты» и «Дуэли» (22.12.2026).
   Хайлайты — все моменты игрока из протоколов (g.plays), у которых есть секунда в видео (t): удары и игра в защите.
     Открываются встроенным плеером сайта (a.hl[data-yt] — features.js), листаются «Предыдущий / Следующий».
   Дуэли — как бьющий отбивает против каждого питчера и (если игрок подавал) как против него били.
     Питчер в розыгрыше: явный pk / pbb / pit, иначе последний известный питчер команды в защите, иначе игрок с позицией P в box. */
(function(){
  'use strict';
  const L={
    ru:{myHl:'Мои хайлайты',myHlHint:n=>`${n} моментов с видео · нажмите ▶`,myAll:'Все',myBat:'Удары',myDef:'Защита',myMore:n=>`Показать ещё ${n}`,myNone:'Пока нет моментов с видео.',
      duT:'Дуэли',duHint:'питчер против бьющего — по всем протоколам',duVsP:'Против питчеров',duVsB:'Против бьющих (на подаче)',duPA:'Выходы',duNone:'Пока мало данных для дуэлей.',
      dCatch:'поймал',dOut:'аут',dDP:'дабл-плей',inn:'ин.'},
    az:{myHl:'Mənim anlarım',myHlHint:n=>`videolu ${n} an · ▶ basın`,myAll:'Hamısı',myBat:'Vuruşlar',myDef:'Müdafiə',myMore:n=>`Daha ${n} göstər`,myNone:'Hələ videolu an yoxdur.',
      duT:'Duellər',duHint:'pitçer vuruşçuya qarşı — bütün protokollar üzrə',duVsP:'Pitçerlərə qarşı',duVsB:'Vuruşçulara qarşı (pitçer kimi)',duPA:'Çıxış',duNone:'Duellər üçün hələ məlumat azdır.',
      dCatch:'tutdu',dOut:'aut',dDP:'dabl-pley',inn:'inn.'},
    en:{myHl:'My highlights',myHlHint:n=>`${n} moments with video · tap ▶`,myAll:'All',myBat:'Batting',myDef:'Defense',myMore:n=>`Show ${n} more`,myNone:'No video moments yet.',
      duT:'Matchups',duHint:'pitcher vs batter — from all play-by-plays',duVsP:'Vs pitchers',duVsB:'Vs batters (pitching)',duPA:'PA',duNone:'Not enough data for matchups yet.',
      dCatch:'caught',dOut:'out',dDP:'double play',inn:'inn.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const HIT=['1B','2B','3B','HR'], NOTPA=['RUN','ADV'];
  const posOf=b=>String(b&&b.pos||'').split(/[\/,\s]/)[0];
  const ytIdOf=u=>{ const m=String(u||'').match(/(?:youtu\.be\/|[?&]v=|\/(?:live|embed|shorts)\/)([\w-]{11})/); return m?m[1]:''; };

  /* ---------- питчер каждого выхода на биту ---------- */
  function withPitchers(g){
    if(g._dp) return g._dp;
    const team={}, cur={}; for(const b of g.box||[]){ team[b.player]=b.team; if(posOf(b)==='P'&&!cur[b.team]) cur[b.team]=b.player; }
    const out=[];
    for(const x of g.plays||[]){
      const bt=team[x.b]; if(!bt) continue; const ft=bt==='A'?'B':'A';
      const exp=x.pk||x.pbb||x.pit; if(exp&&team[exp]===ft) cur[ft]=exp;
      out.push({x,bt,ft,p:cur[ft]||null});
    }
    return g._dp=out;
  }

  /* ---------- хайлайты ---------- */
  function moments(p){
    const out=[];
    for(const {game:g} of [...(p.logAll||p.log||[])].reverse()){
      const yt=ytIdOf(g.video); if(!yt||!g.plays) continue;
      for(const x of g.plays){ if(x.t==null) continue;
        const bat=x.b===p.id&&(HIT.includes(x.r)||(x.rbi||0)>=2||(x.sc||[]).length>=2&&x.r!=='BB');
        const f=x.f||[], def=x.b!==p.id&&(f[0]===p.id&&['FO','GO','FC'].includes(x.r)&&(x.r==='FO'||f.length===1||x.dp)||(x.dp&&f.includes(p.id)));
        if(!bat&&!def) continue;
        out.push({g,x,yt,kind:bat?'b':'d'});
      }
    }
    return out;
  }
  function label(m){
    const R=T('pbR')||{}, x=m.x, inn=`${x.i}${x.h==='T'?'▲':'▼'}`, d=fmtDate(m.g.date,{day:'numeric',month:'short'});
    if(m.kind==='b'){ const ow=x.r==='HR'&&x.ow; return {ic:x.r==='HR'?(ow?'💥':'🚀'):x.r==='3B'?'⚡':x.r==='2B'?'✌️':'🏏', t:ow?T('pbOW'):(R[x.r]||x.r), sub:`${d} · ${inn}${x.rbi?` · ${x.rbi} RBI`:''}`, cls:x.r==='HR'?'hr':''}; }
    return {ic:x.dp?'🔁':'🧤', t:x.dp?T('dDP'):x.r==='FO'?`${T('dCatch')}`:T('dOut'), sub:`${d} · ${inn} · ${esc(pname(S.players[x.b]||{first:x.b,last:''}))}`, cls:'def'};
  }
  let hlState={pid:null,f:'a',n:12};
  function hlHTML(p){
    const all=moments(p); if(!all.length) return '';
    if(hlState.pid!==p.id) hlState={pid:p.id,f:'a',n:12};
    const list=all.filter(m=>hlState.f==='a'||m.kind===hlState.f), shown=list.slice(0,hlState.n);
    const cnt=k=>all.filter(m=>m.kind===k).length;
    return `<div class="section-title" id="my-hl"><h2>${T('myHl')}</h2><span class="hint">${T('myHlHint')(all.length)}</span></div>
      <div class="card my-hl"><div class="my-tabs">${[['a',T('myAll'),all.length],['b',T('myBat'),cnt('b')],['d',T('myDef'),cnt('d')]].filter(t=>t[2]).map(([k,l,n])=>`<button type="button" class="${hlState.f===k?'on':''}" onclick="myHlF('${k}')">${l} <b>${n}</b></button>`).join('')}</div>
      <div class="hls my-list">${shown.map(m=>{ const l=label(m), x=m.x, nm=esc(pname(p));
        return `<a class="hl my-it ${l.cls}" href="https://youtu.be/${m.yt}?t=${Math.floor(x.t)}" target="_blank" rel="noopener" data-yt="${m.yt}" data-t="${Math.floor(x.t)}" data-clip="${window.clipUrl?clipUrl(m.g,x.n):''}" data-lbl="${l.ic} ${esc(l.t)} · ${nm} · ${esc(l.sub)}">
          <span class="my-ic">${l.ic}</span><span class="my-tx"><b>${esc(l.t)}</b><i>${l.sub}</i></span><span class="my-pl">▶</span></a>`; }).join('')}</div>
      ${list.length>shown.length?`<button type="button" class="btn my-more" onclick="myHlMore()">${T('myMore')(Math.min(12,list.length-shown.length))}</button>`:''}</div>`;
  }
  window.myHlF=k=>{ hlState.f=k; hlState.n=12; redraw(); };
  window.myHlMore=()=>{ hlState.n+=12; redraw(); };
  function redraw(){ const p=S.players[hlState.pid]; const el=document.getElementById('my-hl-box'); if(p&&el) el.innerHTML=hlHTML(p); }

  /* ---------- дуэли ---------- */
  function duels(p){
    const vsP={}, vsB={};
    const add=(M,k,x)=>{ const s=M[k]=M[k]||{PA:0,AB:0,H:0,HR:0,BB:0,K:0,RBI:0};
      s.PA++; if(!['BB','SAC'].includes(x.r)) s.AB++; if(HIT.includes(x.r)) s.H++; if(x.r==='HR') s.HR++; if(x.r==='BB') s.BB++; if(x.r==='K') s.K++; s.RBI+=x.rbi||0; };
    for(const {game:g} of p.logAll||p.log||[]){ if(!g.plays) continue;
      for(const {x,p:pit} of withPitchers(g)){ if(NOTPA.includes(x.r)||!pit) continue;
        if(x.b===p.id) add(vsP,pit,x); if(pit===p.id) add(vsB,x.b,x); } }
    return {vsP,vsB};
  }
  const avg=s=>s.AB?(s.H/s.AB).toFixed(3).replace(/^0/,''):'—';
  function duTable(M,title){
    const rows=Object.entries(M).filter(([id])=>S.players[id]).sort((a,b)=>b[1].PA-a[1].PA);
    if(!rows.length) return '';
    return `<div class="du-blk"><h3>${title}</h3><div class="tablewrap"><table class="lb du-tb"><thead><tr><th class="l"></th><th>${T('duPA')}</th><th>AVG</th><th>H</th><th>HR</th><th>BB</th><th>K</th><th>RBI</th></tr></thead><tbody>
      ${rows.map(([id,s])=>{ const q=S.players[id], a=s.AB?s.H/s.AB:0, hot=s.AB>=3&&a>=.5, cold=s.AB>=3&&a<.2;
        return `<tr onclick="location.hash='#player-${id}'"><td class="l"><div class="pl">${av(q)}<div><div class="nm">${esc(pname(q))}</div></div></div></td><td>${s.PA}</td><td class="${hot?'du-hot':cold?'du-cold':''}"><b>${avg(s)}</b></td><td>${s.H}</td><td>${s.HR}</td><td>${s.BB}</td><td>${s.K}</td><td>${s.RBI}</td></tr>`; }).join('')}</tbody></table></div></div>`;
  }
  function duHTML(p){
    const {vsP,vsB}=duels(p), a=duTable(vsP,T('duVsP')), b=duTable(vsB,T('duVsB'));
    if(!a&&!b) return '';
    return `<div class="section-title"><h2>${T('duT')}</h2><span class="hint">${T('duHint')}</span></div><div class="card du-card2">${a}${b}</div>`;
  }

  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''};
    let add=''; try{ add=`<div id="my-hl-box">${hlHTML(p)}</div>`+duHTML(p); }catch(e){ console.warn('[myplayer]',e); }
    return {top:r.top,bottom:add+r.bottom}; };
  window.MYP={moments,duels,withPitchers};
})();
