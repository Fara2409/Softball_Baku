/* Сравнение игроков и советы «Что улучшить» (03.12.2026).
   1) Страница #compare-<id>~<id>: выбор двух игроков вручную, разделы-переключатели
      (по умолчанию включён только «Итог»; выбор запоминается в браузере).
   2) Профиль игрока: кнопка «Сравнить» и блок «Что улучшить» — 2–3 самых слабых места
      против топ-5 рейтинга, с цифрами в очках за игру.
   Очки по категориям считаются теми же весами W, что и рейтинг: сумма категорий = нападение + защита. */
(function(){
  const L3={
    ru:{navCompare:'Сравнение',cmpAddMore:'Добавить игрока',cmpHint2:n=>`до ${n} игроков · лучшее значение выделено`,cmpLeader:'лучший рейтинг в сравнении',cmpBehind:'Отставание остальных и где больше всего теряют (очки за игру):',cmpTitle:'Сравнение игроков',cmpHint:'выберите двух игроков и что сравнить',cmpPick:'Выберите игрока',cmpSwap:'Поменять местами',
      cmpSecSum:'Итог',cmpSecCat:'Откуда очки',cmpSecStat:'Статистика',cmpSecChart:'По играм',cmpEmpty:'Выберите двух игроков, чтобы сравнить.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: разница ${d} за игру.`,cmpEq:'без заметной разницы',cmpWhy:'Больше всего разница здесь:',cmpPerGame:'очков за игру',
      cmpCat:'Категория',cmpStat:'Показатель',cmpBtn:'Сравнить',cmpGames:'игр',cmpNoGames:'нет игр за период',
      cHits:'Хиты',cOnb:'На базе без хита (BB, ROE, SAC)',cRuns:'Раны и RBI',cOuts:'Ауты на бите, FC, страйк-ауты, ошибки бегуна',cPlays:'Розыгрыши в защите',cErr:'Ошибки в защите',cBonus:'Бонус за позицию',cPitch:'Подача',
      sPlaysG:'Розыгрышей за игру',sErrG:'Ошибок за игру',sRel:'Надёжность в защите',sRat:'Рейтинг',
      impTitle:'Что улучшить',impHint:'сравнение с топ-5 рейтинга, очки за игру',impNone:'Ни в одной категории не отстаёт от лучших заметно — так держать.',impTop:'Игрок в топ-5 — сравнение с остальными из топ-5.',
      impYou:'у него',impBest:'у лучших',impStrong:'Сильная сторона',impCmp:'Сравнить с лидером',
      tip:{hits:'Больше чистых хитов и экстра-баз: дабл стоит как два сингла, HR — как четыре.',onb:'Терпение на бите: не бить по неудобной подаче, чаще выходить на базу.',
        runs:'Активнее бегать с базы на базу и бить в поле, когда на базах есть бегуны.',outs:'Меньше лёгких флаев и слабых ударов: бить по линии и в промежутки между защитниками.',
        err:'Чище в защите: одна ошибка отнимает около полутора удачных розыгрышей своей позиции.'}},
    az:{navCompare:'Müqayisə',cmpAddMore:'Oyunçu əlavə et',cmpHint2:n=>`${n} oyunçuya qədər · ən yaxşı dəyər seçilib`,cmpLeader:'müqayisədə ən yüksək reytinq',cmpBehind:'Digərlərinin geriliyi və ən çox harada itirirlər (oyun başına xal):',cmpTitle:'Oyunçuların müqayisəsi',cmpHint:'iki oyunçu və nəyi müqayisə edəcəyinizi seçin',cmpPick:'Oyunçu seçin',cmpSwap:'Yerlərini dəyiş',
      cmpSecSum:'Nəticə',cmpSecCat:'Xallar haradan',cmpSecStat:'Statistika',cmpSecChart:'Oyunlar üzrə',cmpEmpty:'Müqayisə üçün iki oyunçu seçin.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: fərq oyun başına ${d}.`,cmpEq:'nəzərəçarpan fərq yoxdur',cmpWhy:'Ən böyük fərq buradadır:',cmpPerGame:'xal oyun başına',
      cmpCat:'Kateqoriya',cmpStat:'Göstərici',cmpBtn:'Müqayisə et',cmpGames:'oyun',cmpNoGames:'dövr üzrə oyun yoxdur',
      cHits:'Hitlər',cOnb:'Hitsiz bazaya (BB, ROE, SAC)',cRuns:'Ranlar və RBI',cOuts:'Vuruşda autlar, FC, strayk-autlar, qaçış səhvləri',cPlays:'Müdafiədə oyunlar',cErr:'Müdafiə səhvləri',cBonus:'Mövqe bonusu',cPitch:'Atış',
      sPlaysG:'Oyun başına oyunlar',sErrG:'Oyun başına səhv',sRel:'Müdafiədə etibarlılıq',sRat:'Reytinq',
      impTitle:'Nəyi yaxşılaşdırmalı',impHint:'top-5 reytinqlə müqayisə, oyun başına xal',impNone:'Heç bir kateqoriyada liderlərdən nəzərəçarpacaq geri qalmır — belə davam.',impTop:'Oyunçu top-5-dədir — top-5-in qalanları ilə müqayisə.',
      impYou:'onda',impBest:'liderlərdə',impStrong:'Güclü tərəf',impCmp:'Liderlə müqayisə et',
      tip:{hits:'Daha çox təmiz hit və əlavə baza: dabl iki sinql, HR dörd sinql dəyərindədir.',onb:'Vuruşda səbir: narahat atışa vurmamaq, bazaya daha tez-tez çıxmaq.',
        runs:'Bazadan bazaya daha fəal qaçmaq, bazalarda qaçışçı olanda sahəyə vurmaq.',outs:'Daha az asan flay və zəif vuruş: xətt üzrə və müdafiəçilər arasına vurmaq.',
        err:'Müdafiədə təmiz oyun: bir səhv öz mövqeyinin təxminən bir yarım uğurlu oyununu aparır.'}},
    en:{navCompare:'Compare',cmpAddMore:'Add a player',cmpHint2:n=>`up to ${n} players · best value highlighted`,cmpLeader:'top rating in this comparison',cmpBehind:'How far the others trail and where they lose most (points per game):',cmpTitle:'Compare players',cmpHint:'pick two players and what to compare',cmpPick:'Pick a player',cmpSwap:'Swap',
      cmpSecSum:'Summary',cmpSecCat:'Where points come from',cmpSecStat:'Stats',cmpSecChart:'By game',cmpEmpty:'Pick two players to compare.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: a gap of ${d} per game.`,cmpEq:'no notable gap',cmpWhy:'The biggest gaps are here:',cmpPerGame:'points per game',
      cmpCat:'Category',cmpStat:'Stat',cmpBtn:'Compare',cmpGames:'games',cmpNoGames:'no games this period',
      cHits:'Hits',cOnb:'On base without a hit (BB, ROE, SAC)',cRuns:'Runs and RBI',cOuts:'Outs at bat, FC, strikeouts, baserunning errors',cPlays:'Defensive plays',cErr:'Fielding errors',cBonus:'Position bonus',cPitch:'Pitching',
      sPlaysG:'Plays per game',sErrG:'Errors per game',sRel:'Fielding reliability',sRat:'Rating',
      impTitle:'What to improve',impHint:'compared with the top 5, points per game',impNone:'Not noticeably behind the best in any category — keep it up.',impTop:'Player is in the top 5 — compared with the rest of the top 5.',
      impYou:'his',impBest:'top 5',impStrong:'Strength',impCmp:'Compare with the leader',
      tip:{hits:'More clean hits and extra bases: a double is worth two singles, a HR four.',onb:'Patience at the plate: skip awkward pitches, get on base more often.',
        runs:'Run the bases more aggressively and put the ball in play with runners on.',outs:'Fewer easy flies and weak contact: hit line drives and into the gaps.',
        err:'Cleaner defense: one error costs about one and a half good plays at your position.'}}
  };
  for(const l in L3) Object.assign(I18N[l],L3[l]);
  const TT=k=>T(k), tip=k=>(I18N[LANG].tip||I18N.ru.tip)[k];
  const P0=b=>String(b.pos||'').split(/[\/,\s]/)[0];

  // очки по категориям для одной игры — те же формулы, что в ratingParts()
  function cats(b){
    const roe=b.ROE||0, fc=b.FC||0, outs=Math.max(0,b.AB-b.H-b.K-roe-fc), pos=P0(b), of=OF_POS.has(pos);
    const fpo=b.FPO||0,kpo=b.KPO||0,rpo=Math.max(0,(b.PO||0)-fpo-kpo);
    return {
      hits:W['1B']*b['1B']+W['2B']*b['2B']+W['3B']*b['3B']+W.HR*b.HR,
      onb:W.BB*b.BB+W.ROE*roe+W.SAC*(b.SAC||0),
      runs:W.R*b.R+W.RBI*b.RBI,
      outs:W.OUT*outs+W.FC*fc+W.K*b.K+W.BRE*(b.BRE||0),
      plays:(of?W.OFPO*(fpo-(b.OFF2||0)-(b.OFF3||0))+W.OFF2*(b.OFF2||0)+W.OFF3*(b.OFF3||0):W.FPO*fpo)+W.RPO*Math.max(0,rpo-(b.HPO||0))+W.HPO*(b.HPO||0)
        +(of?W.OFA:W.A)*Math.max(0,(b.A||0)-(b.RA||0)-(b.HA||0))+W.RA*(b.RA||0)+W.HA*(b.HA||0),
      err:-errUnit(b.pos)*(((b.E||0)-(b.E2||0)-(b.E3||0))+1.25*(b.E2||0)+1.5*(b.E3||0)),
      bonus:(of?W.OFPOS:0)+(pos==='C'?W.CPOS:0),
      pitch:W.PFO*(b.PFO||0)+W.PGO*(b.PGO||0)+(b.PTE||0)+W.PK*(b.PK||0)+W.PBB*(b.PBB||0)
    };
  }
  const CATS=[['hits','cHits'],['onb','cOnb'],['runs','cRuns'],['outs','cOuts'],['plays','cPlays'],['err','cErr'],['bonus','cBonus'],['pitch','cPitch']];
  // средние за игру по периоду (p.log)
  function prof(p){
    const L=p.log||[], n=L.length, s={}; CATS.forEach(([k])=>s[k]=0);
    let pl=0,E=0; for(const {b} of L){ const c=cats(b); for(const k in c) s[k]+=c[k]; pl+=(b.FPO||0)+(b.A||0)+Math.max(0,(b.PO||0)-(b.FPO||0)-(b.KPO||0)); E+=b.E||0; }
    const a={}; for(const k in s) a[k]=n?s[k]/n:0;
    return {n,avg:a,plays:n?pl/n:0,errs:n?E/n:0,rel:pl+E?pl/(pl+E):null};
  }
  const sg=v=>(v>0.004?'+':v<-0.004?'−':'')+Math.abs(v).toFixed(2);
  const nm=p=>pname(p);
  const players=()=>Object.values(S.players).filter(p=>(p.log||[]).length).sort((a,b)=>nm(a).localeCompare(nm(b)));

  // ---------- страница сравнения (2–5 игроков, все разделы сразу) ----------
  const MAXP=5, PAL=['#2f80ed','#e8912d','#2fae66','#8b5cf6','#d9534f'];
  const cur=()=>{ const h=(location.hash||'').slice(1); return h.startsWith('compare-')?h.slice(8):''; };
  const ids=()=>[...new Set(cur().split('~').filter(id=>id&&S.players[id]))].slice(0,MAXP);
  const go=v=>{ location.hash='#compare-'+v.join('~'); };
  window.cmpAdd=id=>{ if(!id) return; const v=ids(); if(!v.includes(id)&&v.length<MAXP) v.push(id); go(v); };
  window.cmpDel=id=>go(ids().filter(x=>x!==id));
  const best=(vals,hi=true)=>{ const f=vals.filter(v=>v!=null&&isFinite(v)); if(f.length<2) return null; const m=hi?Math.max(...f):Math.min(...f); return f.filter(v=>v===m).length===f.length?null:m; };
  const dot=i=>`<i class="cm-dot" style="background:${PAL[i]}"></i>`;

  function comparePage(){
    const v=ids(), Ps=v.map(id=>S.players[id]), ps=players().filter(p=>!v.includes(p.id));
    const rk=Ps.map(p=>p.t.RAT??-1), top=Math.max(...rk);
    const tile=(p,i)=>`<div class="cm-tile${Ps.length>1&&p.t.RAT===top?' lead':''}" style="--pc:${PAL[i]}"><a href="#player-${p.id}" class="cm-who">${av(p)}<span><b>${nm(p)}</b><small>#${p.number} · ${(p.log||[]).length} ${TT('cmpGames')}</small></span></a>
      ${rt(p.t.RAT==null?null:Math.round(p.t.RAT*100)/100,'lg')}<button type="button" class="cm-x" onclick="cmpDel('${p.id}')" aria-label="✕">✕</button></div>`;
    const add=v.length<MAXP?`<label class="cm-tile cm-add"><span class="cm-plus">+</span><select onchange="cmpAdd(this.value)"><option value="">${v.length?TT('cmpAddMore'):TT('cmpPick')}</option>${ps.map(p=>`<option value="${p.id}">${nm(p)} · #${p.number}</option>`).join('')}</select></label>`:'';
    let h=periodTabs()+`<div class="cm"><div class="cm-head"><h2>${TT('cmpTitle')}</h2><span>${TT('cmpHint2')(MAXP)}</span></div>
      <div class="cm-tiles">${Ps.map(tile).join('')}${add}</div>`;
    const P=Ps.map(prof);
    if(Ps.length<2||P.some(x=>!x.n)){ app().innerHTML=h+`<div class="cm-card cm-empty">${Ps.length<2?TT('cmpEmpty'):TT('cmpNoGames')}</div></div>`; return; }
    const th=`<tr><th class="l"></th>${Ps.map((p,i)=>`<th><span class="cm-nm">${dot(i)}${nm(p)}</span></th>`).join('')}</tr>`;
    const row=(label,vals,fmt,hi=true,cls='',nob=false)=>{ const b=nob?null:best(vals,hi); return `<tr class="${cls}"><td class="l">${label}</td>${vals.map(x=>`<td class="${b!=null&&x===b?'win':''}">${fmt(x)}</td>`).join('')}</tr>`; };
    const card=(t,hint,body)=>`<section class="cm-card"><div class="cm-ct"><h3>${t}</h3>${hint?`<span>${hint}</span>`:''}</div>${body}</section>`;
    // 1. статистика
    const f3=x=>avg3(x), pct=x=>x==null?'–':Math.round(x*100)+'%', T_=Ps.map(p=>p.t);
    const stat=`<div class="cm-tw"><table class="cm-t"><thead>${th}</thead><tbody>
      ${row('AVG',T_.map(t=>t.AVG),f3)}${row('OBP',T_.map(t=>t.OBP),f3)}${row('SLG',T_.map(t=>t.SLG),f3)}${row('OPS',T_.map(t=>t.OPS),f3)}
      ${row('HR',T_.map(t=>t.HR),x=>x)}${row('RBI',T_.map(t=>t.RBI),x=>x)}${row(T('R'),T_.map(t=>t.R),x=>x)}
      ${row(TT('sPlaysG'),P.map(x=>x.plays),x=>x.toFixed(1),true,'sep')}${row(TT('sErrG'),P.map(x=>x.errs),x=>x.toFixed(2),false)}${row(TT('sRel'),P.map(x=>x.rel),pct)}</tbody></table></div>`;
    h+=card(TT('cmpSecStat'),'',stat);
    // 2. откуда очки
    const used=CATS.filter(([k])=>P.some(x=>Math.abs(x.avg[k])>0.004));
    const cat=`<div class="cm-tw"><table class="cm-t"><thead>${th}</thead><tbody>
      ${used.map(([k,t])=>row(TT(t),P.map(x=>x.avg[k]),sg,true,'',k==='bonus'||k==='pitch')).join('')}
      ${row(`<b>${TT('sRat')}</b>`,Ps.map(p=>p.t.RAT),x=>x==null?'–':`<b>${x.toFixed(2)}</b>`,true,'tot')}</tbody></table></div>`;
    h+=card(TT('cmpSecCat'),TT('cmpPerGame'),cat);
    // 3. по играм
    const gid=[...new Set(Ps.flatMap(p=>p.log.map(x=>x.game.id)))].sort(), n=gid.length, mob=innerWidth<700, W0=mob?420:760,H0=mob?280:240,pl=30,pr=34, x=i=>n<2?W0/2:pl+i*(W0-pl-pr)/(n-1), y=r=>H0-30-((r-3)/7)*(H0-48);
    let sv=`<svg viewBox="0 0 ${W0} ${H0}" class="cm-svg" role="img" aria-label="${TT('cmpSecChart')}">`;
    for(const g of [4,6,8,10]) sv+=`<line x1="${pl}" x2="${W0-pr}" y1="${y(g)}" y2="${y(g)}" class="cm-grid"/><text x="${pl-8}" y="${y(g)+4}" class="cm-ax" text-anchor="end">${g}</text>`;
    gid.forEach((g,i)=>{ const gm=S.games.find(z=>z.id===g); sv+=`<text x="${x(i)}" y="${H0-8}" class="cm-ax" text-anchor="middle">${fmtDate(gm.date,{day:'numeric',month:'short'})}</text>`; });
    Ps.forEach((p,k)=>{ const pts=gid.map((g,i)=>{const e=p.log.find(z=>z.game.id===g);return e?[x(i),y(e.b.rating),e.b.rating]:null}).filter(Boolean);
      sv+=`<polyline fill="none" stroke="${PAL[k]}" stroke-width="2.5" stroke-linejoin="round" points="${pts.map(q=>q[0]+','+q[1]).join(' ')}"/>`+pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="${PAL[k]}"><title>${nm(p)}: ${q[2].toFixed(2)}</title></circle>`).join('')+(Ps.length<=2?pts.map(q=>`<text x="${q[0]}" y="${q[1]-9}" class="cm-lb" text-anchor="middle" fill="${PAL[k]}">${q[2].toFixed(2)}</text>`).join(''):''); });
    sv+='</svg>';
    h+=card(TT('cmpSecChart'),'',`<div class="cm-leg">${Ps.map((p,i)=>`<span>${dot(i)}${nm(p)}</span>`).join('')}</div>`+sv);
    // 4. итог: каждый против лидера сравнения
    const L0=Ps.reduce((a,p,i)=>(p.t.RAT??-1)>(Ps[a].t.RAT??-1)?i:a,0), LP=P[L0];
    const lines=Ps.map((p,i)=>{ if(i===L0) return ''; const d=(Ps[L0].t.RAT??0)-(p.t.RAT??0);
      const gaps=CATS.filter(([k])=>k!=='bonus'&&k!=='pitch').map(([k,t])=>({t,d:P[i].avg[k]-LP.avg[k]})).filter(g=>g.d<=-0.05).sort((a,b)=>a.d-b.d).slice(0,3);
      return `<li>${dot(i)}<div><b>${nm(p)}</b> <span class="neg">−${d.toFixed(2)}</span><div class="cm-gaps">${gaps.map(g=>`${TT(g.t)} <span class="neg">${sg(g.d)}</span>`).join(' · ')||TT('cmpEq')}</div></div></li>`; }).join('');
    h+=card(TT('cmpSecSum'),'',`<p class="cm-lead">${dot(L0)}<b>${nm(Ps[L0])}</b> — ${TT('cmpLeader')} (${(Ps[L0].t.RAT??0).toFixed(2)}). ${TT('cmpBehind')}</p><ul class="cm-sum">${lines}</ul>`);
    app().innerHTML=h+'</div>';
  }
  window.comparePage=comparePage;
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).compare=comparePage;

  // ---------- «Что улучшить» в профиле ----------
  function improve(p){
    if(!(p.log||[]).length) return '';
    const me=prof(p);
    let pool=Object.values(S.players).filter(q=>q.t&&q.t.qual&&q.t.RAT!=null).sort((a,b)=>b.t.RAT-a.t.RAT);
    const inTop=pool.slice(0,5).some(q=>q.id===p.id);
    pool=pool.filter(q=>q.id!==p.id).slice(0,5); if(!pool.length) return '';
    const best={}; for(const k of ['hits','onb','runs','outs','err']) best[k]=pool.reduce((s,q)=>s+prof(q).avg[k],0)/pool.length;
    const names={hits:'cHits',onb:'cOnb',runs:'cRuns',outs:'cOuts',err:'cErr'};
    const gaps=Object.keys(best).map(k=>({k,me:me.avg[k],best:best[k],d:best[k]-me.avg[k]}));
    const weak=gaps.filter(g=>g.d>=0.1).sort((a,b)=>b.d-a.d).slice(0,3);
    const strong=gaps.filter(g=>g.d<=-0.1).sort((a,b)=>a.d-b.d)[0];
    const leader=Object.values(S.players).filter(q=>q.t&&q.t.qual&&q.t.RAT!=null&&q.id!==p.id).sort((a,b)=>b.t.RAT-a.t.RAT)[0];
    let h=`<div class="section-title"><h2 data-ic="target">${TT('impTitle')}</h2><span class="hint">${TT('impHint')}</span></div><div class="card imp">`;
    if(inTop) h+=`<p class="muted small">${TT('impTop')}</p>`;
    h+=weak.length?`<ol class="imp-l">${weak.map(g=>`<li><b>${TT(names[g.k])}</b> <span class="neg">${sg(-g.d)}</span><div class="muted small">${TT('impYou')} ${sg(g.me)} · ${TT('impBest')} ${sg(g.best)}</div><div>${tip(g.k)}</div></li>`).join('')}</ol>`:`<p class="imp-ok">${TT('impNone')}</p>`;
    if(strong) h+=`<p class="imp-s"><span class="ic" aria-hidden="true">💪</span><span><b>${TT('impStrong')}:</b> ${TT(names[strong.k])} — ${TT('impYou')} ${sg(strong.me)}, ${TT('impBest')} ${sg(strong.best)}</span></p>`;
    if(leader) h+=`<div class="btns"><a class="btn" href="#compare-${p.id}~${leader.id}">⇄ ${TT('impCmp')}</a></div>`;
    return h+'</div>';
  }
  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''};
    const btn=`<div class="btns pextra"><a class="btn" href="#compare-${p.id}">⇄ ${TT('cmpBtn')}</a></div>`;
    let imp=''; try{ imp=improve(p); }catch(e){ console.warn('[compare]',e); }
    const top=/<\/div>\s*$/.test(r.top)?r.top.replace(/<\/div>\s*$/,`<a class="btn" href="#compare-${p.id}">⇄ ${TT('cmpBtn')}</a></div>`):r.top+btn;
    return {top, bottom:imp+r.bottom}; };

  const st=document.createElement('style'); st.textContent=`
  .cm{--pad:16px}.cm-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:4px 0 12px}.cm-head h2{font-size:22px;font-weight:800;font-style:italic;letter-spacing:.5px;margin:0}.cm-head span{color:var(--muted);font-size:13px}
  .cm-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-bottom:14px}
  .cm-tile{position:relative;min-width:0;display:flex;align-items:center;gap:10px;padding:10px 34px 10px 12px;background:var(--panel);border:1px solid var(--line);border-left:4px solid var(--pc,var(--line));border-radius:var(--radius);min-height:68px}
  .cm-tile.lead{box-shadow:0 0 0 2px var(--pc) inset}.cm-who{display:flex;align-items:center;gap:10px;flex:1;min-width:0;color:inherit;text-decoration:none}.cm-who>span:not(.av){display:flex;flex-direction:column;min-width:0}.cm-who b{line-height:1.2;overflow-wrap:anywhere}.cm-who small{color:var(--muted);font-size:12px}
  .cm-who .av{flex:0 0 auto}.cm-tile .rt.lg{flex:0 0 auto;min-width:58px;height:38px;font-size:19px}.cm-x{position:absolute;top:6px;right:6px;width:24px;height:24px;border:0;border-radius:50%;background:transparent;color:var(--muted);cursor:pointer;font-size:12px}.cm-x:hover{background:var(--panel2)}
  .cm-add{border-style:dashed;border-left-width:1px;cursor:pointer;color:var(--muted);padding-right:12px}.cm-plus{font-size:24px;font-weight:300;width:40px;text-align:center}.cm-add select{flex:1;min-width:0;border:0;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:8px 0}
  .cm-card{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:var(--pad);margin-bottom:12px}.cm-ct{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}
  .cm-ct h3{margin:0;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.8px;color:var(--muted)}.cm-ct>span{color:var(--muted);font-size:12px}.cm-empty{text-align:center;color:var(--muted);padding:28px}
  .cm-tw{overflow-x:auto;margin:0 calc(-1*var(--pad))}.cm-t{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;font-size:14px}
  .cm-t th,.cm-t td{padding:8px 10px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}.cm-t th:first-child,.cm-t td:first-child{padding-left:var(--pad)}.cm-t th:last-child,.cm-t td:last-child{padding-right:var(--pad)}
  .cm-t th{font-size:12px;font-weight:700;color:var(--muted);vertical-align:bottom}.cm-t .l{text-align:left;white-space:normal;color:var(--text,inherit)}.cm-t tbody tr:last-child td{border-bottom:0}
  .cm-t td.win{color:var(--r-good);font-weight:800}.cm-t tr.sep td{border-top:2px solid var(--line)}.cm-t tr.tot td{border-top:2px solid var(--line);font-size:15px}
  .cm-nm{display:inline-block;max-width:130px;white-space:normal;word-break:normal;overflow-wrap:normal;hyphens:none;text-align:right;line-height:1.25}.cm-t td:first-child,.cm-t th:first-child{position:sticky;left:0;background:var(--panel);z-index:1}
  .cm-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:middle;flex:0 0 auto}.cm-nm .cm-dot{display:block;margin:0 0 4px auto}
  .cm-svg{width:100%;height:auto;display:block;max-height:320px}.cm-grid{stroke:var(--line)}.cm-ax{fill:var(--muted);font-size:11px}.cm-lb{font-size:11px;font-weight:800}.cm-leg{display:flex;gap:6px 16px;flex-wrap:wrap;font-size:13px;margin-bottom:6px}.cm-leg span{display:inline-flex;align-items:center}
  .cm-lead{margin:0 0 8px;font-size:15px;line-height:1.5}.cm-sum{list-style:none;margin:0;padding:0}.cm-sum li{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line)}.cm-sum li .cm-dot{margin-top:6px}
  .cm-gaps{color:var(--muted);font-size:13px;margin-top:2px;line-height:1.5}.pos{color:var(--r-good)}.neg{color:var(--r-low)}
  @media(max-width:700px){.cm{--pad:12px}.cm-head h2{font-size:20px}.cm-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cm-tile{padding:8px 24px 8px 8px;gap:6px;min-height:58px}.cm-who{gap:0}.cm-who .av{display:none}.cm-who b{font-size:14px}.cm-tile .rt.lg{min-width:48px;height:32px;font-size:16px}.cm-add{padding:8px}.cm-plus{width:24px;font-size:20px}.cm-add select{font-size:13px}.cm-t{font-size:13px}.cm-t th,.cm-t td{padding:7px 6px}.cm-t .l{min-width:118px}.cm-nm{max-width:96px}.cm-add{grid-column:1/-1;min-height:46px}.cm-ax,.cm-lb{font-size:13px}}
  .card.imp{padding:var(--pad,18px 20px);display:flex;flex-direction:column;gap:12px}.card.imp>*{margin:0}
  .card.imp>.muted.small{font-size:12px;letter-spacing:.01em}
  .imp-l{margin:0;padding:0 0 0 20px;display:flex;flex-direction:column;gap:12px}.imp-l li{margin:0;line-height:1.45}.imp-l li::marker{font-weight:800;color:var(--muted)}.imp-l .neg{font-weight:800;margin-left:6px}.imp-l .muted.small{margin:2px 0 4px}
  .imp-ok{font-size:15px;line-height:1.5}
  .imp-s{display:flex;align-items:flex-start;gap:10px;padding:10px 14px;border-radius:12px;background:color-mix(in srgb,var(--r-good,#1E7F4C) 9%,transparent);border:1px solid color-mix(in srgb,var(--r-good,#1E7F4C) 22%,transparent);line-height:1.45}
  .imp-s .ic{font-size:18px;line-height:1.2}
  .card.imp .btns{margin:2px 0 0;display:flex;flex-wrap:wrap;gap:8px}
  @media(max-width:600px){.card.imp{padding:14px 14px}}`;
  document.head.appendChild(st);
})();
