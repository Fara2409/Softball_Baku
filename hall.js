/* Зал славы #hall (22.12.2026): итоги каждого года (чемпион, MVP, награды, рекорды) и рекорды клуба за всё время.
   Всё считается из протоколов само. Год = календарный: 2026 — «Межсезонье», с 2027 — «Сезон». Текущий год помечен «идёт». */
(function(){
  'use strict';
  const L={
    ru:{haNav:'Зал славы',haNavD:'чемпионы, MVP, рекорды',haT:'Зал славы',haSub:'Чемпионы, лучшие игроки и рекорды клуба. Страница пополняется каждый год.',haOff:y=>`Межсезонье ${y}`,haSea:y=>`Сезон ${y}`,haLive:'идёт · итоги предварительные',haDone:'завершён',
      haChamp:'Чемпион',haLead:'Лидирует',haTie:'Ничья по победам',haTies:n=>`${n} вничью`,haRuns:'ранов',haMvp:'MVP · лучшие по рейтингу',haAll:'За всё время',haAllS:'сумма по всем играм клуба',haRec:'Рекорды одной игры',haRecS:'за всю историю',
      haBat:'Лучший бьющий',haHR:'Король хоум-ранов',haRBI:'Король RBI',haGl:'Золотая перчатка',haIron:'Железный человек',haH:'Больше всех хитов',haG:n=>`${n} ${n%10===1&&n%100!==11?'игра':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'игры':'игр'}`,
      haLg:'Игры',haLh:'Хиты',haLhr:'Хоум-раны',haLrbi:'RBI',haLr:'Раны',haLpo:'Ауты в защите',haRt:'Рейтинг за игру',haNew:y=>`Сезон ${y} ещё не начался. Первое имя здесь может быть твоим.`,haTot:'Год в цифрах',haOpen:'Открыть Зал славы',haMin:'от 3 игр'},
    az:{haNav:'Şöhrət zalı',haNavD:'çempionlar, MVP, rekordlar',haT:'Şöhrət zalı',haSub:'Klubun çempionları, ən yaxşı oyunçuları və rekordları. Səhifə hər il yenilənir.',haOff:y=>`Mövsümlərarası ${y}`,haSea:y=>`${y} mövsümü`,haLive:'davam edir · ilkin yekun',haDone:'başa çatıb',
      haChamp:'Çempion',haLead:'Liderdir',haTie:'Qələbələr bərabərdir',haTies:n=>`${n} heç-heçə`,haRuns:'ran',haMvp:'MVP · reytinqə görə ən yaxşılar',haAll:'Bütün dövr üzrə',haAllS:'klubun bütün oyunları üzrə cəm',haRec:'Bir oyunun rekordları',haRecS:'bütün tarix üzrə',
      haBat:'Ən yaxşı vuruşçu',haHR:'Homeran kralı',haRBI:'RBI kralı',haGl:'Qızıl əlcək',haIron:'Dəmir adam',haH:'Ən çox hit',haG:n=>`${n} oyun`,
      haLg:'Oyunlar',haLh:'Hitlər',haLhr:'Homeranlar',haLrbi:'RBI',haLr:'Ranlar',haLpo:'Müdafiədə autlar',haRt:'Bir oyunda reytinq',haNew:y=>`${y} mövsümü hələ başlamayıb. Buradakı ilk ad səninki ola bilər.`,haTot:'İl rəqəmlərdə',haOpen:'Şöhrət zalını aç',haMin:'ən azı 3 oyun'},
    en:{haNav:'Hall of Fame',haNavD:'champions, MVPs, records',haT:'Hall of Fame',haSub:'Champions, top players and club records. A new page every year.',haOff:y=>`Off-season ${y}`,haSea:y=>`Season ${y}`,haLive:'in progress · not final yet',haDone:'final',
      haChamp:'Champion',haLead:'Leading',haTie:'Level on wins',haTies:n=>`${n} tied`,haRuns:'runs',haMvp:'MVP · best average rating',haAll:'All time',haAllS:'totals across every club game',haRec:'Single-game records',haRecS:'all time',
      haBat:'Best hitter',haHR:'Home run king',haRBI:'RBI king',haGl:'Golden glove',haIron:'Iron man',haH:'Most hits',haG:n=>`${n} ${n===1?'game':'games'}`,
      haLg:'Games',haLh:'Hits',haLhr:'Home runs',haLrbi:'RBI',haLr:'Runs',haLpo:'Defensive outs',haRt:'Game rating',haNew:y=>`Season ${y} hasn’t started yet. The first name here could be yours.`,haTot:'The year in numbers',haOpen:'Open the Hall of Fame',haMin:'3+ games'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);
  const yr=g=>+String(g.date).slice(0,4), KEYS=['G','AB','H','2B','3B','HR','BB','ROE','SAC','R','RBI','PO','A','E'];
  function agg(ok){
    return Object.values(S.players).map(p=>{ const t={G:0,rt:0,def:0}; for(const k of KEYS) t[k]=0;
      for(const {game,b} of p.logAll||[]) if(ok(game)){ t.G++; for(const k of KEYS) if(k!=='G') t[k]+=b[k]||0; t.rt+=b.rating||0; t.def+=(b.FPO??b.PO??0)+(b.A||0)*.8+(b.PK||0)*.5-(b.E||0)*1.5; }
      if(!t.G) return null; const tb=t.H+t['2B']+2*t['3B']+3*t.HR, d=t.AB+t.BB+t.ROE+t.SAC;
      t.RAT=t.rt/t.G; t.OPS=t.AB&&d?(t.H+t.BB+t.ROE)/d+tb/t.AB:0; t.DEF=t.def/t.G; return {p,t}; }).filter(Boolean); }
  const best=(a,f,n=1)=>a.filter(x=>f(x.t)>0).sort((x,y)=>f(y.t)-f(x.t)||x.t.G-y.t.G).slice(0,n);
  // при равенстве показываем всех, у кого столько же (до 3)
  const leaders=(a,f)=>{ const s=a.filter(x=>f(x.t)>0).sort((x,y)=>f(y.t)-f(x.t)); return s.filter(x=>Math.abs(f(x.t)-f(s[0].t))<1e-9); };
  const who=x=>`<a class="ha-who" href="#player-${x.p.id}">${av(x.p)}<b>${esc(pname(x.p))}</b></a>`;
  function teams(gs){ const m={}; let tie=0; for(const g of gs){ for(const k of ['A','B']){ const o=k==='A'?'B':'A', r=m[g.teams[k].name]=m[g.teams[k].name]||{n:g.teams[k].name,c:g.teams[k].color,w:0,r:0}; r.r+=g.score[k]; if(g.score[k]>g.score[o]) r.w++; } if(g.score.A===g.score.B) tie++; }
    return {t:Object.values(m).sort((a,b)=>b.w-a.w||b.r-a.r),tie}; }
  function year(y){
    const gs=S.games.filter(g=>g.stats&&yr(g)===y), live=y>=new Date().getFullYear(), a=agg(g=>yr(g)===y), q=a.filter(x=>x.t.G>=3), {t,tie}=teams(gs), even=t[1]&&t[0].w===t[1].w;
    const nm=y<2027?T('haOff')(y):T('haSea')(y), top=best(q,t=>t.RAT,3), sum=k=>a.reduce((s,x)=>s+x.t[k],0);
    const aw=[['🏏',T('haBat'),leaders(q,t=>t.OPS),v=>'OPS '+avg3(v),t=>t.OPS],['🚀',T('haHR'),leaders(a,t=>t.HR),v=>v+' HR',t=>t.HR],['🎯',T('haRBI'),leaders(a,t=>t.RBI),v=>v+' RBI',t=>t.RBI],['✋',T('haGl'),leaders(q,t=>t.DEF),(v,x)=>'PO+A '+(x.t.PO+x.t.A),t=>t.DEF],['💪',T('haH'),leaders(a,t=>t.H),v=>v+' H',t=>t.H]];
    return `<section class="ha-y"><div class="ha-yh"><h2>${nm}</h2><span class="ha-st${live?' live':''}">${live?T('haLive'):T('haDone')}</span></div>
      <div class="ha-top"><div class="ha-champ" style="--c:${even?'#1F5FBF':t[0].c}"><span class="ha-cup" aria-hidden="true">🏆</span><div class="ha-ct"><span>${even?T('haTie'):live?T('haLead'):T('haChamp')}</span><b>${even?t.map(x=>esc(x.n)).join(' · '):esc(t[0].n)}</b></div>
        <div class="ha-sc">${t.map(x=>`<div><i style="background:${x.c}"></i><span>${esc(x.n)}</span><b>${x.w}</b><em>${x.r} ${T('haRuns')}</em></div>`).join('')}${tie?`<small>🤝 ${T('haTies')(tie)}</small>`:''}</div></div>
      <div class="card ha-mvp"><span class="eyebrow">${T('haMvp')}</span><div class="ha-pod">${[1,0,2].filter(i=>top[i]).map(i=>`<a class="ha-p p${i+1}" href="#player-${top[i].p.id}">${av(top[i].p,'m')}<b>${esc(first(top[i].p))}<br>${esc(last(top[i].p))}</b>${rt(Math.round(top[i].t.RAT*100)/100,'')}<span class="ha-step">${i+1}</span></a>`).join('')}</div></div></div>
      <div class="ha-aw">${aw.filter(x=>x[2].length).map(([ic,l,w,f,k])=>`<div class="card ha-a"><span class="ha-ic">${ic}</span><div class="ha-al"><span>${l}</span>${w.slice(0,3).map(who).join('')}</div><b class="ha-v">${f(k(w[0].t),w[0])}</b></div>`).join('')}</div>
      <div class="ha-tot"><span>${T('haTot')}</span>${[[gs.length,T('haLg')],[sum('R'),T('haLr')],[sum('H'),T('haLh')],[sum('HR'),T('haLhr')],[a.length,T('haPl')]].map(([v,l])=>`<div><b>${v}</b><i>${l}</i></div>`).join('')}</div></section>`;
  }
  Object.assign(I18N.ru,{haPl:'Игроков',haMore:n=>`и ещё ${n} с таким же результатом`}); Object.assign(I18N.az,{haPl:'Oyunçu',haMore:n=>`eyni nəticə ilə daha ${n} nəfər`}); Object.assign(I18N.en,{haPl:'Players',haMore:n=>`and ${n} more with the same total`});
  function allTime(){
    const a=agg(()=>true), lists=[['haLhr','HR'],['haLh','H'],['haLrbi','RBI'],['haLr','R'],['haLpo','PO'],['haLg','G']];
    const rec=[]; for(const [k,l,f] of [['H','haLh'],['HR','haLhr'],['RBI','haLrbi'],['R','haLr'],['PO','haLpo'],['rating','haRt',v=>v.toFixed(2)]]){ let m=null;
      for(const g of S.games) if(g.stats) for(const b of g.box){ const v=b[k]||0; if(v>0&&S.players[b.player]&&(!m||v>m.v)) m={v,g,p:S.players[b.player]}; }
      if(m) rec.push(`<a class="rec" href="#game-${m.g.id}"><span class="rl">${T(l)}</span><b class="rv">${f?f(m.v):m.v}</b>${av(m.p)}<span class="rp">${esc(pname(m.p))}<i>${fmtDate(m.g.date,{day:'numeric',month:'short',year:'numeric'})}</i></span></a>`); }
    return `<div class="section-title"><h2>${T('haAll')}</h2><span class="hint">${T('haAllS')}</span></div><div class="ha-lists">${lists.map(([l,k])=>{ const r=best(a,t=>t[k],5), mx=r[0]?r[0].t[k]:1, more=r[4]?a.filter(x=>x.t[k]===r[4].t[k]).length-r.filter(x=>x.t[k]===r[4].t[k]).length:0; return `<div class="card ha-l"><h3>${T(l)}</h3>${r.map((x,i)=>`<a href="#player-${x.p.id}"><em>${i&&x.t[k]===r[i-1].t[k]?'':r.findIndex(z=>z.t[k]===x.t[k])+1}</em>${av(x.p)}<span><b>${esc(pname(x.p))}</b><i style="width:${Math.round(100*x.t[k]/mx)}%"></i></span><strong>${x.t[k]}</strong></a>`).join('')}${more?`<small class="muted">${T('haMore')(more)}</small>`:''}</div>`; }).join('')}</div>
      <div class="section-title"><h2>${T('haRec')}</h2><span class="hint">${T('haRecS')}</span></div><div class="card reclist">${rec.join('')}</div>`;
  }
  function page(){
    const ys=[...new Set(S.games.filter(g=>g.stats).map(yr))].sort((a,b)=>b-a), nxt=S.start?+S.start.slice(0,4):0;
    app().innerHTML=`<div class="ha-hero"><span aria-hidden="true">🏆</span><div><h1>${T('haT')}</h1><p>${T('haSub')}</p></div></div>
      ${nxt&&!ys.includes(nxt)?`<div class="ha-new">✨ ${T('haNew')(nxt)}</div>`:''}${ys.map(year).join('')}${ys.length?allTime():''}`;
  }
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).hall=page;
  window.HALL={ico:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/></svg>'};
  // вход со страницы «Рекорды»
  const _r=recordsPage; FEATURE_ROUTES.records=recordsPage=function(id){ _r(id); const h=app().querySelector('.pagehead'); if(h) h.insertAdjacentHTML('afterend',`<a class="ha-link" href="#hall"><span>🏆</span><b>${T('haT')}</b><i>${T('haNavD')}</i><em>›</em></a>`); };
})();
