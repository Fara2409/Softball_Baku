/* Сравнение игроков и советы «Что улучшить» (03.12.2026).
   1) Страница #compare-<id>~<id>: выбор двух игроков вручную, разделы-переключатели
      (по умолчанию включён только «Итог»; выбор запоминается в браузере).
   2) Профиль игрока: кнопка «Сравнить» и блок «Что улучшить» — 2–3 самых слабых места
      против топ-5 рейтинга, с цифрами в очках за игру.
   Очки по категориям считаются теми же весами W, что и рейтинг: сумма категорий = нападение + защита. */
(function(){
  const L3={
    ru:{navCompare:'Сравнение',cmpTitle:'Сравнение игроков',cmpHint:'выберите двух игроков и что сравнить',cmpPick:'Выберите игрока',cmpSwap:'Поменять местами',
      cmpSecSum:'Итог',cmpSecCat:'Откуда очки',cmpSecStat:'Статистика',cmpSecChart:'По играм',cmpEmpty:'Выберите двух игроков, чтобы сравнить.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: разница ${d} за игру.`,cmpEq:'Рейтинги равны.',cmpWhy:'Больше всего разница здесь:',cmpPerGame:'очков за игру',
      cmpCat:'Категория',cmpStat:'Показатель',cmpBtn:'Сравнить',cmpGames:'игр',cmpNoGames:'нет игр за период',
      cHits:'Хиты',cOnb:'На базе без хита (BB, ROE, FC, SAC)',cRuns:'Раны и RBI',cOuts:'Ауты на бите, страйк-ауты, ошибки бегуна',cPlays:'Розыгрыши в защите',cErr:'Ошибки в защите',cBonus:'Бонус за позицию',cPitch:'Подача',
      sPlaysG:'Розыгрышей за игру',sErrG:'Ошибок за игру',sRel:'Надёжность в защите',sRat:'Рейтинг',
      impTitle:'Что улучшить',impHint:'сравнение с топ-5 рейтинга, очки за игру',impNone:'Ни в одной категории не отстаёт от лучших заметно — так держать.',impTop:'Игрок в топ-5 — сравнение с остальными из топ-5.',
      impYou:'у него',impBest:'у лучших',impStrong:'Сильная сторона',impCmp:'Сравнить с лидером',
      tip:{hits:'Больше чистых хитов и экстра-баз: дабл стоит как два сингла, HR — как четыре.',onb:'Терпение на бите: не бить по неудобной подаче, чаще выходить на базу.',
        runs:'Активнее бегать с базы на базу и бить в поле, когда на базах есть бегуны.',outs:'Меньше лёгких флаев и слабых ударов: бить по линии и в промежутки между защитниками.',
        err:'Чище в защите: одна ошибка отнимает около полутора удачных розыгрышей своей позиции.'}},
    az:{navCompare:'Müqayisə',cmpTitle:'Oyunçuların müqayisəsi',cmpHint:'iki oyunçu və nəyi müqayisə edəcəyinizi seçin',cmpPick:'Oyunçu seçin',cmpSwap:'Yerlərini dəyiş',
      cmpSecSum:'Nəticə',cmpSecCat:'Xallar haradan',cmpSecStat:'Statistika',cmpSecChart:'Oyunlar üzrə',cmpEmpty:'Müqayisə üçün iki oyunçu seçin.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: fərq oyun başına ${d}.`,cmpEq:'Reytinqlər bərabərdir.',cmpWhy:'Ən böyük fərq buradadır:',cmpPerGame:'xal oyun başına',
      cmpCat:'Kateqoriya',cmpStat:'Göstərici',cmpBtn:'Müqayisə et',cmpGames:'oyun',cmpNoGames:'dövr üzrə oyun yoxdur',
      cHits:'Hitlər',cOnb:'Hitsiz bazaya (BB, ROE, FC, SAC)',cRuns:'Ranlar və RBI',cOuts:'Vuruşda autlar, strayk-autlar, qaçış səhvləri',cPlays:'Müdafiədə oyunlar',cErr:'Müdafiə səhvləri',cBonus:'Mövqe bonusu',cPitch:'Atış',
      sPlaysG:'Oyun başına oyunlar',sErrG:'Oyun başına səhv',sRel:'Müdafiədə etibarlılıq',sRat:'Reytinq',
      impTitle:'Nəyi yaxşılaşdırmalı',impHint:'top-5 reytinqlə müqayisə, oyun başına xal',impNone:'Heç bir kateqoriyada liderlərdən nəzərəçarpacaq geri qalmır — belə davam.',impTop:'Oyunçu top-5-dədir — top-5-in qalanları ilə müqayisə.',
      impYou:'onda',impBest:'liderlərdə',impStrong:'Güclü tərəf',impCmp:'Liderlə müqayisə et',
      tip:{hits:'Daha çox təmiz hit və əlavə baza: dabl iki sinql, HR dörd sinql dəyərindədir.',onb:'Vuruşda səbir: narahat atışa vurmamaq, bazaya daha tez-tez çıxmaq.',
        runs:'Bazadan bazaya daha fəal qaçmaq, bazalarda qaçışçı olanda sahəyə vurmaq.',outs:'Daha az asan flay və zəif vuruş: xətt üzrə və müdafiəçilər arasına vurmaq.',
        err:'Müdafiədə təmiz oyun: bir səhv öz mövqeyinin təxminən bir yarım uğurlu oyununu aparır.'}},
    en:{navCompare:'Compare',cmpTitle:'Compare players',cmpHint:'pick two players and what to compare',cmpPick:'Pick a player',cmpSwap:'Swap',
      cmpSecSum:'Summary',cmpSecCat:'Where points come from',cmpSecStat:'Stats',cmpSecChart:'By game',cmpEmpty:'Pick two players to compare.',
      cmpDiff:(a,b,d,ra,rb)=>`${a} — ${ra}, ${b} — ${rb}: a gap of ${d} per game.`,cmpEq:'Ratings are equal.',cmpWhy:'The biggest gaps are here:',cmpPerGame:'points per game',
      cmpCat:'Category',cmpStat:'Stat',cmpBtn:'Compare',cmpGames:'games',cmpNoGames:'no games this period',
      cHits:'Hits',cOnb:'On base without a hit (BB, ROE, FC, SAC)',cRuns:'Runs and RBI',cOuts:'Outs at bat, strikeouts, baserunning errors',cPlays:'Defensive plays',cErr:'Fielding errors',cBonus:'Position bonus',cPitch:'Pitching',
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
      onb:W.BB*b.BB+W.ROE*roe+W.FC*fc+W.SAC*(b.SAC||0),
      runs:W.R*b.R+W.RBI*b.RBI,
      outs:W.OUT*outs+W.K*b.K+W.BRE*(b.BRE||0),
      plays:(of?W.OFPO*(fpo-(b.OFF2||0)-(b.OFF3||0))+W.OFF2*(b.OFF2||0)+W.OFF3*(b.OFF3||0):W.FPO*fpo)+W.RPO*Math.max(0,rpo-(b.HPO||0))+W.HPO*(b.HPO||0)
        +(of?W.OFA:W.A)*Math.max(0,(b.A||0)-(b.RA||0)-(b.HA||0))+W.RA*(b.RA||0)+W.HA*(b.HA||0),
      err:-errUnit(b.pos)*(((b.E||0)-(b.E2||0)-(b.E3||0))+1.25*(b.E2||0)+1.5*(b.E3||0)),
      bonus:(of?W.OFPOS:0)+(pos==='C'?W.CPOS:0),
      pitch:W.PFO*(b.PFO||0)+W.PK*(b.PK||0)+W.PBB*(b.PBB||0)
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

  // ---------- страница сравнения ----------
  const SEC=[['sum','cmpSecSum'],['cat','cmpSecCat'],['stat','cmpSecStat'],['chart','cmpSecChart']];
  function secOn(){ try{ const v=JSON.parse(localStorage.getItem('sb.cmp')||'null'); if(v&&typeof v==='object') return v; }catch(e){} return {sum:1}; }
  window.cmpSec=k=>{ const v=secOn(); v[k]=v[k]?0:1; try{localStorage.setItem('sb.cmp',JSON.stringify(v))}catch(e){} comparePage(cur()); };
  const cur=()=>{ const h=(location.hash||'').slice(1); return h.startsWith('compare-')?h.slice(8):''; };
  window.cmpSet=(i,id)=>{ const [a,b]=(cur()||'').split('~'); const v=[a||'',b||'']; v[i]=id; location.hash='#compare-'+v.join('~'); };
  window.cmpSwap=()=>{ const [a,b]=(cur()||'').split('~'); location.hash='#compare-'+(b||'')+'~'+(a||''); };

  function comparePage(id){
    const [ia,ib]=(id||'').split('~'), A=S.players[ia], B=S.players[ib], on=secOn(), ps=players();
    const sel=(i,v)=>`<select class="cmp-sel" onchange="cmpSet(${i},this.value)"><option value="">${TT('cmpPick')}</option>${ps.map(p=>`<option value="${p.id}"${p.id===v?' selected':''}>${nm(p)} · #${p.number}</option>`).join('')}</select>`;
    let h=periodTabs()+`<div class="section-title" style="margin-top:0"><h2>${TT('cmpTitle')}</h2><span class="hint">${TT('cmpHint')}</span></div>
      <div class="card cmp-pick">${sel(0,ia)}<button type="button" class="btn cmp-swap" onclick="cmpSwap()" title="${TT('cmpSwap')}" aria-label="${TT('cmpSwap')}">⇄</button>${sel(1,ib)}</div>
      <div class="cmp-secs">${SEC.map(([k,t])=>`<button type="button" class="chip cmp-chip${on[k]?' on':''}" onclick="cmpSec('${k}')">${TT(t)}</button>`).join('')}</div>`;
    if(!A||!B){ app().innerHTML=h+`<div class="card empty">${TT('cmpEmpty')}</div>`; return; }
    const pa=prof(A), pb=prof(B), ra=A.t.RAT, rb=B.t.RAT;
    const head=p=>`<a class="cmp-hd" href="#player-${p.id}">${av(p)}<span><b>${nm(p)}</b><small>#${p.number} · ${(p.log||[]).length} ${TT('cmpGames')}</small></span>${rt(p.t.RAT==null?null:Math.round(p.t.RAT*100)/100,'lg')}</a>`;
    h+=`<div class="card cmp-heads">${head(A)}<span class="cmp-vs">vs</span>${head(B)}</div>`;
    if(!pa.n||!pb.n){ app().innerHTML=h+`<div class="card empty">${TT('cmpNoGames')}</div>`; return; }
    const diffs=CATS.map(([k,t])=>({k,t,a:pa.avg[k],b:pb.avg[k],d:pa.avg[k]-pb.avg[k]}));
    if(on.sum){
      const d=(ra??0)-(rb??0), hi=d>=0?A:B, lo=d>=0?B:A;
      const top=diffs.filter(x=>Math.abs(x.d)>=0.05).sort((x,y)=>Math.abs(y.d)-Math.abs(x.d)).slice(0,3);
      h+=`<div class="section-title"><h2>${TT('cmpSecSum')}</h2></div><div class="card cmp-sum"><p class="cmp-big">${Math.abs(d)<0.005?TT('cmpEq'):TT('cmpDiff')(nm(hi),nm(lo),Math.abs(d).toFixed(2),(hi.t.RAT??0).toFixed(2),(lo.t.RAT??0).toFixed(2))}</p>
        ${top.length?`<p class="muted">${TT('cmpWhy')}</p><ul class="cmp-why">${top.map(x=>`<li><b>${TT(x.t)}</b>: ${nm(A)} ${sg(x.a)}, ${nm(B)} ${sg(x.b)} <span class="${x.d>=0?'pos':'neg'}">(${sg(x.d)})</span></li>`).join('')}</ul>`:''}</div>`;
    }
    if(on.cat){
      const mx=Math.max(0.3,...diffs.map(x=>Math.max(Math.abs(x.a),Math.abs(x.b))));
      const bar=(v,c)=>`<span class="cmp-bar"><i style="width:${Math.min(100,Math.abs(v)/mx*100)}%;background:${v<0?'var(--r-low)':c}"></i></span>`;
      h+=`<div class="section-title"><h2>${TT('cmpSecCat')}</h2><span class="hint">${TT('cmpPerGame')}</span></div><div class="card tablewrap"><table class="lb cmp-t"><thead><tr><th class="l">${TT('cmpCat')}</th><th>${nm(A)}</th><th>${nm(B)}</th><th>Δ</th></tr></thead><tbody>
        ${diffs.filter(x=>Math.abs(x.a)>0.004||Math.abs(x.b)>0.004).map(x=>`<tr><td class="l">${TT(x.t)}</td><td>${sg(x.a)}${bar(x.a,'var(--r-great)')}</td><td>${sg(x.b)}${bar(x.b,'var(--r-mid)')}</td><td class="${x.d>=0?'pos':'neg'}"><b>${sg(x.d)}</b></td></tr>`).join('')}
        <tr class="cmp-tot"><td class="l"><b>${TT('sRat')}</b></td><td><b>${ra!=null?ra.toFixed(2):'–'}</b></td><td><b>${rb!=null?rb.toFixed(2):'–'}</b></td><td><b>${ra!=null&&rb!=null?sg(ra-rb):''}</b></td></tr></tbody></table></div>`;
    }
    if(on.stat){
      const ta=A.t, tb=B.t, f3=v=>avg3(v), pct=v=>v==null?'–':Math.round(v*100)+'%';
      const rows=[['AVG',f3(ta.AVG),f3(tb.AVG),ta.AVG,tb.AVG],['OBP',f3(ta.OBP),f3(tb.OBP),ta.OBP,tb.OBP],['SLG',f3(ta.SLG),f3(tb.SLG),ta.SLG,tb.SLG],['OPS',f3(ta.OPS),f3(tb.OPS),ta.OPS,tb.OPS],
        ['HR',ta.HR,tb.HR,ta.HR,tb.HR],['RBI',ta.RBI,tb.RBI,ta.RBI,tb.RBI],[T('R'),ta.R,tb.R,ta.R,tb.R],
        [TT('sPlaysG'),pa.plays.toFixed(1),pb.plays.toFixed(1),pa.plays,pb.plays],[TT('sErrG'),pa.errs.toFixed(2),pb.errs.toFixed(2),-pa.errs,-pb.errs],[TT('sRel'),pct(pa.rel),pct(pb.rel),pa.rel??0,pb.rel??0]];
      h+=`<div class="section-title"><h2>${TT('cmpSecStat')}</h2></div><div class="card tablewrap"><table class="lb cmp-t"><thead><tr><th class="l">${TT('cmpStat')}</th><th>${nm(A)}</th><th>${nm(B)}</th></tr></thead><tbody>
        ${rows.map(([n,a,b,va,vb])=>`<tr><td class="l">${n}</td><td class="${va>vb?'win':''}">${a}</td><td class="${vb>va?'win':''}">${b}</td></tr>`).join('')}</tbody></table></div>`;
    }
    if(on.chart){
      const ids=[...new Set([...A.log,...B.log].map(x=>x.game.id))].sort(), n=ids.length, W0=Math.max(innerWidth<700?360:900,n*90+80),H0=260,pad=40, x=i=>n<2?W0/2:pad+i*(W0-2*pad)/(n-1), y=v=>H0-34-((v-3)/7)*(H0-60);
      const line=(p,c)=>{ const pts=ids.map((g,i)=>{const e=p.log.find(z=>z.game.id===g);return e?[x(i),y(e.b.rating),e.b.rating]:null}).filter(Boolean);
        return `<polyline fill="none" stroke="${c}" stroke-width="3" points="${pts.map(q=>q[0]+','+q[1]).join(' ')}"/>`+pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="${c}"/><text x="${q[0]}" y="${q[1]-10}" font-size="12" text-anchor="middle" fill="${c}" font-weight="700">${q[2].toFixed(2)}</text>`).join(''); };
      let s=`<svg viewBox="0 0 ${W0} ${H0}" role="img" aria-label="${TT('cmpSecChart')}">`;
      for(const g of [4,6,8,10]) s+=`<line x1="${pad}" x2="${W0-pad}" y1="${y(g)}" y2="${y(g)}" stroke="#D9E1EC"/><text x="${pad-10}" y="${y(g)+4}" fill="#66758C" font-size="12" text-anchor="end">${g}</text>`;
      ids.forEach((g,i)=>{ const gm=S.games.find(z=>z.id===g); s+=`<text x="${x(i)}" y="${H0-10}" fill="#66758C" font-size="12" text-anchor="middle">${fmtDate(gm.date,{day:'numeric',month:'short'})}</text>`; });
      s+=line(A,'#2f80ed')+line(B,'#e8912d')+'</svg>';
      h+=`<div class="section-title"><h2>${TT('cmpSecChart')}</h2><span class="hint"><span style="color:#2f80ed">●</span> ${nm(A)} &nbsp; <span style="color:#e8912d">●</span> ${nm(B)}</span></div><div class="card chart">${s}</div>`;
    }
    app().innerHTML=h;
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
    let h=`<div class="section-title"><h2>${TT('impTitle')}</h2><span class="hint">${TT('impHint')}</span></div><div class="card imp">`;
    if(inTop) h+=`<p class="muted small">${TT('impTop')}</p>`;
    h+=weak.length?`<ol class="imp-l">${weak.map(g=>`<li><b>${TT(names[g.k])}</b> <span class="neg">${sg(-g.d)}</span><div class="muted small">${TT('impYou')} ${sg(g.me)} · ${TT('impBest')} ${sg(g.best)}</div><div>${tip(g.k)}</div></li>`).join('')}</ol>`:`<p>${TT('impNone')}</p>`;
    if(strong) h+=`<p class="imp-s">💪 <b>${TT('impStrong')}:</b> ${TT(names[strong.k])} — ${TT('impYou')} ${sg(strong.me)}, ${TT('impBest')} ${sg(strong.best)}</p>`;
    if(leader) h+=`<div class="btns"><a class="btn" href="#compare-${p.id}~${leader.id}">⇄ ${TT('impCmp')}</a></div>`;
    return h+'</div>';
  }
  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''};
    const btn=`<div class="btns pextra"><a class="btn" href="#compare-${p.id}~">⇄ ${TT('cmpBtn')}</a></div>`;
    let imp=''; try{ imp=improve(p); }catch(e){ console.warn('[compare]',e); }
    return {top:r.top+btn, bottom:imp+r.bottom}; };

  const st=document.createElement('style'); st.textContent=`
  .cmp-pick{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.cmp-sel{flex:1;min-width:200px;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#D9E1EC);background:var(--card,#fff);color:inherit;font:inherit}
  .cmp-swap{padding:8px 14px}.cmp-secs{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.cmp-chip{cursor:pointer;border:1px solid var(--line,#D9E1EC);background:transparent;padding:6px 12px;border-radius:999px;font:inherit;color:inherit}
  .cmp-chip.on{background:var(--r-great,#2f80ed);border-color:var(--r-great,#2f80ed);color:#fff}
  .cmp-heads{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.cmp-hd{flex:1;display:flex;align-items:center;gap:10px;min-width:220px;color:inherit;text-decoration:none}.cmp-hd>.av{flex:0 0 auto}.cmp-hd>span:not(.av):not(.rt){flex:1;display:flex;flex-direction:column}.cmp-hd small{opacity:.65}.cmp-vs{font-weight:800;opacity:.5}
  .cmp-big{font-size:18px;font-weight:700;margin:0 0 8px}.cmp-why{margin:6px 0 0 18px;padding:0}.cmp-why li{margin:4px 0}.pos{color:var(--r-good)}.neg{color:var(--r-low)}
  table.lb.cmp-t{min-width:0}.cmp-t th{white-space:normal}.cmp-t td{white-space:nowrap}.cmp-t td.l{white-space:normal;min-width:120px}.cmp-bar{display:inline-block;width:60px;height:6px;margin-left:8px;border-radius:3px;background:rgba(127,140,160,.18);vertical-align:middle;overflow:hidden}.cmp-bar i{display:block;height:100%}
  .cmp-t td.win{font-weight:800;color:var(--r-good)}.cmp-tot td{border-top:2px solid var(--line,#D9E1EC)}
  .imp-l{margin:0 0 6px 20px;padding:0}.imp-l li{margin:0 0 12px}.imp-l .neg{font-weight:800;margin-left:6px}.imp-s{margin:6px 0 10px}@media(max-width:700px){.cmp-bar,.cmp-vs{display:none}.cmp-t{font-size:13px}.cmp-t td.l{min-width:0}.cmp-t td,.cmp-t th{padding:8px 5px}}`;
  document.head.appendChild(st);
})();
