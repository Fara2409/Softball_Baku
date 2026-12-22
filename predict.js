/* Прогнозы на игру #predict (22.12.2026): до начала игры каждый вошедший угадывает счёт и игрока матча.
   Очки (22.12.2026, по сложности; доли — оценка по первым 6 играм): победитель 10 (~47%) · ничья 50 (~5%) · игрок матча 40 (один из ~20)
   · раны каждой команды: точно 50 (~8%), ошибка 1 — 20 (~15%), ошибка 2–3 — 5 (~27%) · точный счёт игры ещё +100 (<1%). Менять — в PT.
   Таблица predictions и функции pred_* — schema.sql 6v. Чужие прогнозы сервер отдаёт только после начала игры. */
(function(){
  'use strict';
  const L={
    ru:{prNav:'Прогнозы',prNavD:'угадай счёт и игрока матча',prT:'Прогнозы на игру',prSub:'Угадай счёт и игрока матча до начала игры. За точность — очки, лучший прогнозист — в таблице.',prGo:'Сделать прогноз',prEdit:'Изменить',prCard:'Кто победит?',prMy:'Твой прогноз',prN:n=>`прогнозов: ${n}`,prFirst:'пока никто не угадывал — будь первым',
      prWho:'Кто победит?',prScore:'Счёт',prMvp:'Игрок матча',prMvpAny:'— выбери игрока —',prGoing:'Идут на игру',prAll:'Все игроки',prSave:'Сохранить прогноз',prSaved:'Прогноз принят',prErr:'Не получилось сохранить прогноз',prClosed:'Игра уже началась, прогнозы закрыты',prNoT:'Прогнозы ещё не настроены на сервере',prPick:'Сначала выбери победителя',prTie:'Ничья',
      prLogin:'Войди на сайт, чтобы сделать прогноз. Можно и болельщикам.',prNoEv:'Следующая игра ещё не назначена. Как только она появится в расписании, здесь откроются прогнозы.',prUntil:d=>`принимаем до ${d}`,prHid:'Прогнозы других откроются, когда начнётся игра.',prOpen:'Прогнозы на эту игру',prWait:'Очки появятся, когда выйдет протокол.',
      prLast:'Прошлая игра',prTop:y=>`Лучшие прогнозисты ${y}`,prPts:'очки',prAvg:'в среднем',prNone:'Таблица появится после первой игры с прогнозами.',prHow:'Как считаются очки',prR:[['Раны команды: ошибка 2–3','+5'],['Угадал победителя','+10'],['Раны команды: ошибка 1','+20'],['Угадал игрока матча','+40'],['Раны команды точно','+50'],['Угадал ничью','+50'],['Точный счёт игры — бонус','+100']],prRm:'Чем труднее угадать, тем больше очков. Раны считаются отдельно для каждой команды, всё угаданное складывается. Точный счёт, победитель и игрок матча вместе — 250 очков. Игрок матча — у кого лучший рейтинг в протоколе.'},
    az:{prNav:'Proqnozlar',prNavD:'hesabı və oyunun ən yaxşısını tap',prT:'Oyun proqnozları',prSub:'Oyun başlayana qədər hesabı və oyunun ən yaxşısını tap. Dəqiqliyə görə xal, ən yaxşı proqnozçu cədvəldə.',prGo:'Proqnoz ver',prEdit:'Dəyiş',prCard:'Kim qalib gələcək?',prMy:'Sənin proqnozun',prN:n=>`proqnoz: ${n}`,prFirst:'hələ heç kim proqnoz verməyib — birinci ol',
      prWho:'Kim qalib gələcək?',prScore:'Hesab',prMvp:'Oyunun ən yaxşısı',prMvpAny:'— oyunçu seç —',prGoing:'Oyuna gələnlər',prAll:'Bütün oyunçular',prSave:'Proqnozu saxla',prSaved:'Proqnoz qəbul olundu',prErr:'Proqnozu saxlamaq alınmadı',prClosed:'Oyun artıq başlayıb, proqnozlar bağlıdır',prNoT:'Proqnozlar serverdə hələ qurulmayıb',prPick:'Əvvəlcə qalibi seç',prTie:'Heç-heçə',
      prLogin:'Proqnoz vermək üçün sayta daxil ol. Azarkeşlər də verə bilər.',prNoEv:'Növbəti oyun hələ təyin olunmayıb. Cədvələ əlavə olunan kimi proqnozlar burada açılacaq.',prUntil:d=>`${d}-dək qəbul edirik`,prHid:'Başqalarının proqnozları oyun başlayanda açılacaq.',prOpen:'Bu oyuna proqnozlar',prWait:'Xallar protokol çıxandan sonra görünəcək.',
      prLast:'Keçən oyun',prTop:y=>`${y}: ən yaxşı proqnozçular`,prPts:'xal',prAvg:'orta',prNone:'Cədvəl proqnozlu ilk oyundan sonra görünəcək.',prHow:'Xallar necə hesablanır',prR:[['Komandanın ranları: 2–3 səhv','+5'],['Qalibi tapdın','+10'],['Komandanın ranları: 1 səhv','+20'],['Oyunun ən yaxşısını tapdın','+40'],['Komandanın ranları dəqiq','+50'],['Heç-heçəni tapdın','+50'],['Oyunun dəqiq hesabı — bonus','+100']],prRm:'Tapmaq nə qədər çətindirsə, xal da o qədər çoxdur. Ranlar hər komanda üçün ayrıca sayılır, tapdıqlarının hamısı toplanır. Dəqiq hesab, qalib və oyunun ən yaxşısı birlikdə — 250 xal. Oyunun ən yaxşısı — protokolda reytinqi ən yüksək olan oyunçu.'},
    en:{prNav:'Predictions',prNavD:'call the score and the MVP',prT:'Game predictions',prSub:'Call the score and the player of the game before first pitch. Earn points and climb the table.',prGo:'Make a prediction',prEdit:'Edit',prCard:'Who will win?',prMy:'Your prediction',prN:n=>`predictions: ${n}`,prFirst:'nobody has predicted yet — be the first',
      prWho:'Who will win?',prScore:'Score',prMvp:'Player of the game',prMvpAny:'— pick a player —',prGoing:'Coming to the game',prAll:'All players',prSave:'Save prediction',prSaved:'Prediction saved',prErr:'Couldn’t save your prediction',prClosed:'The game has started, predictions are closed',prNoT:'Predictions aren’t set up on the server yet',prPick:'Pick a winner first',prTie:'Tie',
      prLogin:'Sign in to make a prediction. Fans are welcome too.',prNoEv:'The next game isn’t scheduled yet. Predictions open here as soon as it is.',prUntil:d=>`open until ${d}`,prHid:'Other predictions are revealed when the game starts.',prOpen:'Predictions for this game',prWait:'Points appear once the box score is out.',
      prLast:'Last game',prTop:y=>`Best predictors ${y}`,prPts:'points',prAvg:'average',prNone:'The table appears after the first game with predictions.',prHow:'How points work',prR:[['A team’s runs, off by 2–3','+5'],['Correct winner','+10'],['A team’s runs, off by 1','+20'],['Correct player of the game','+40'],['A team’s runs exactly','+50'],['Correct tie','+50'],['Exact final score — bonus','+100']],prRm:'The harder the call, the more points. Runs are scored separately for each team, and everything you get right adds up. Exact score, winner and player of the game together make 250 points. The player of the game is whoever has the best rating in the box score.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);
  const TM=[{k:'bina',n:'Bina Warriors',c:'#D85A30'},{k:'gilavar',n:'Gilavar Baku',c:'#1f6fc0'}];
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } }, page=()=>(location.hash||'').slice(1).split('-')[0];
  const dayOf=iso=>new Date(new Date(iso).getTime()+4*3600e3).toISOString().slice(0,10);
  const nextEv=()=>{ const c=ctx(); return c&&c.C&&(c.C.events||[]).filter(e=>e.status==='planned').sort((a,b)=>a.starts_at<b.starts_at?-1:1)[0]||null; };
  const D={rows:null,cnt:{},at:0,busy:null,F:null};
  function load(force){ const c=ctx(); if(!c||!c.C||!c.C.sb) return Promise.resolve(); if(D.busy) return D.busy; if(!force&&D.rows&&Date.now()-D.at<45000) return Promise.resolve();
    return D.busy=(async()=>{ const sb=c.C.sb, {data,error}=await sb.rpc('pred_list'); if(error) throw error; D.rows=data||[]; const e=nextEv(); if(e){ const d=dayOf(e.starts_at), r=await sb.rpc('pred_count',{p_day:d}); if(!r.error&&typeof r.data==='number') D.cnt[d]=r.data; } D.at=Date.now(); })().catch(e=>{ console.warn('[predict]',e); }).finally(()=>{ D.busy=null; }); }
  const nameOf=r=>{ const p=r.player_id&&S.players[r.player_id]; return p?pname(p):(r.name||'—'); };
  function result(day){ const g=S.games.find(g=>g.date===day&&g.stats); if(!g) return null; const o={g,mvp:g.mvp&&g.mvp.player}; for(const k of ['A','B']) o[/bina/i.test(g.teams[k].name)?'bina':'gilavar']=g.score[k]; return o; }
  const PT={win:10,tie:50,mvp:40,exact:50,near:20,close:5,full:100};
  function pts(r,o){ const s=x=>Math.sign(x.bina-x.gilavar), run=k=>{ const d=Math.abs(r[k]-o[k]); return d===0?PT.exact:d===1?PT.near:d<=3?PT.close:0; };
    return (s(r)===s(o)?(s(o)===0?PT.tie:PT.win):0)+(r.mvp&&r.mvp===o.mvp?PT.mvp:0)+run('bina')+run('gilavar')+(r.bina===o.bina&&r.gilavar===o.gilavar?PT.full:0); }
  const scr=r=>`<span class="pr-s"><i style="background:${TM[0].c}"></i>${TM[0].n.split(' ')[0]} <b>${r.bina}:${r.gilavar}</b> ${TM[1].n.split(' ')[0]}<i style="background:${TM[1].c}"></i></span>`;
  const mv=id=>id&&S.players[id]?`<span class="pr-m">⭐ ${esc(pname(S.players[id]))}</span>`:'';
  const when=e=>new Date(e.starts_at).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Baku'});
  const evDate=e=>fmtDate(dayOf(e.starts_at),{day:'numeric',month:'long'})+' · '+when(e);

  /* ---------- форма ---------- */
  function formHTML(){
    const e=nextEv(), c=ctx(); if(!e) return `<div class="card empty">${T('prNoEv')}</div>`;
    const day=dayOf(e.starts_at), me=(D.rows||[]).find(r=>r.mine&&r.day===day), open=Date.now()<new Date(e.starts_at), n=D.cnt[day]||0;
    const head=`<div class="pr-h"><div><span class="eyebrow">${T('cNextOne')}</span><b>${evDate(e)}</b></div><span class="pr-n">🔮 ${T('prN')(n)}</span></div>`;
    if(!open){ const rs=(D.rows||[]).filter(r=>r.day===day); return `<div class="card pr-c">${head}<p class="muted">${T('prClosed')}. ${T('prWait')}</p>${list(rs,null)}</div>`; }
    if(!c.C.user) return `<div class="card pr-c">${head}<p>${T('prLogin')}</p><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button></div>`;
    if(!D.F||D.F.ev!==e.id) D.F={ev:e.id,bina:me?me.bina:null,gilavar:me?me.gilavar:null,mvp:me?me.mvp||'':'',edit:!me,had:!!me}; else if(me&&!D.F.had){ Object.assign(D.F,{had:true}); if(D.F.bina==null) Object.assign(D.F,{bina:me.bina,gilavar:me.gilavar,mvp:me.mvp||'',edit:false}); }
    const F=D.F; if(!F.edit&&me) return `<div class="card pr-c">${head}<div class="pr-mine"><span class="eyebrow">${T('prMy')}</span>${scr(me)}${mv(me.mvp)}</div><div class="pr-b"><button class="btn" onclick="PRED.edit()">${T('prEdit')}</button><small>${T('prUntil')(when(e))}</small></div><p class="cl-p muted">${T('prHid')}</p></div>`;
    const yes=new Set([...(c.C.rsvps||[]).filter(r=>r.event_id===e.id&&r.status==='yes').map(r=>{ const pr=(c.C.profiles||{})[r.user_id]; return pr&&pr.player_id; }),...(c.C.wa||[]).filter(w=>w.event_id===e.id).map(w=>w.player_id)].filter(Boolean));
    const ps=playersArr().slice().sort((a,b)=>pname(a).localeCompare(pname(b))), op=p=>`<option value="${p.id}" ${F.mvp===p.id?'selected':''}>${esc(pname(p))}${p.number!=null&&p.number!==''?' · #'+esc(String(p.number)):''}</option>`, going=ps.filter(p=>yes.has(p.id));
    const st=t=>`<div class="pr-t${F.bina!=null&&(t.k==='bina'?F.bina>F.gilavar:F.gilavar>F.bina)?' on':''}" style="--c:${t.c}"><button type="button" class="pr-w" onclick="PRED.win('${t.k}')">${t.n}</button><div class="pr-st"><button type="button" aria-label="−1" onclick="PRED.step('${t.k}',-1)">−</button><output>${F[t.k]??'–'}</output><button type="button" aria-label="+1" onclick="PRED.step('${t.k}',1)">+</button></div></div>`;
    return `<div class="card pr-c">${head}<h3>${T('prWho')}</h3><div class="pr-ts">${st(TM[0])}<span class="pr-v">${F.bina!=null&&F.bina===F.gilavar?T('prTie'):':'}</span>${st(TM[1])}</div>
      <label class="pr-l">${T('prMvp')}<select onchange="PRED.mvp(this.value)"><option value="">${T('prMvpAny')}</option>${going.length?`<optgroup label="${T('prGoing')}">${going.map(op).join('')}</optgroup><optgroup label="${T('prAll')}">${ps.filter(p=>!yes.has(p.id)).map(op).join('')}</optgroup>`:ps.map(op).join('')}</select></label>
      <div class="pr-b"><button class="btn pri" onclick="PRED.save()">🔮 ${T('prSave')}</button><small>${T('prUntil')(when(e))}</small></div></div>`;
  }
  function list(rs,o){ const a=rs.map(r=>({r,p:o?pts(r,o):null})).sort((x,y)=>(y.p||0)-(x.p||0)); if(!a.length) return '';
    return `<div class="pr-list">${a.map(({r,p})=>`<div class="pr-r${r.mine?' me':''}">${r.player_id&&S.players[r.player_id]?av(S.players[r.player_id]):`<span class="av s">${esc((r.name||'?').slice(0,1).toUpperCase())}</span>`}<div><b>${esc(nameOf(r))}</b><span>${scr(r)}${mv(r.mvp)}</span></div>${p!=null?`<strong>+${p}</strong>`:''}</div>`).join('')}</div>`; }
  function table(){
    const rows=(D.rows||[]).map(r=>({r,o:result(r.day)})).filter(x=>x.o); if(!rows.length) return `<div class="card empty">${T('prNone')}</div>`;
    const days=[...new Set(rows.map(x=>x.r.day))].sort(), last=days[days.length-1], y=last.slice(0,4), m={};
    for(const {r,o} of rows) if(r.day.slice(0,4)===y){ const k=r.who, t=m[k]=m[k]||{r,p:0,g:0}; t.p+=pts(r,o); t.g++; if(r.mine) t.r=r; }
    const o=result(last), a=Object.values(m).sort((x,z)=>z.p-x.p||x.g-z.g);
    return `<div class="section-title"><h2>${T('prTop')(y)}</h2></div><div class="card pr-top">${a.map((t,i)=>`<div class="pr-r${t.r.mine?' me':''}"><em>${['🥇','🥈','🥉'][i]||i+1}</em>${t.r.player_id&&S.players[t.r.player_id]?av(S.players[t.r.player_id]):`<span class="av s">${esc((t.r.name||'?').slice(0,1).toUpperCase())}</span>`}<div><b>${esc(nameOf(t.r))}</b><span>${T('haG')(t.g)} · ${T('prAvg')} ${Math.round(t.p/t.g)}</span></div><strong>${t.p}</strong></div>`).join('')}</div>
      <div class="section-title"><h2>${T('prLast')}</h2><a class="hint" href="#game-${o.g.id}">${fmtDate(last,{day:'numeric',month:'long'})} · ${scr(o)} ›</a></div><div class="card">${list(rows.filter(x=>x.r.day===last).map(x=>x.r),o)}</div>`;
  }
  const html=()=>`<div class="pagehead"><span class="eyebrow">Softball Baku</span><h1>${T('prT')}</h1><p>${T('prSub')}</p></div><div id="pr-form">${formHTML()}</div><div id="pr-table">${table()}</div>
      <div class="section-title"><h2>${T('prHow')}</h2></div><div class="card pr-how">${T('prR').map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}<p class="muted">${T('prRm')}</p></div>`;
  function predPage(){ app().innerHTML=html(); wait(); }
  function drawForm(){ const f=document.getElementById('pr-form'); if(f) f.innerHTML=formHTML(); }
  function draw(){ if(page()==='predict'){ drawForm(); const t=document.getElementById('pr-table'); if(t) t.innerHTML=table(); } card(); }

  /* ---------- карточка на главной ---------- */
  function card(){
    const a=document.getElementById('cl-next'); let el=document.getElementById('pr-card'); const e=nextEv(), c=ctx();
    if(!a||!e||!D.rows||Date.now()>new Date(e.starts_at).getTime()+3*3600e3){ if(el) el.remove(); return; }
    const day=dayOf(e.starts_at), me=D.rows.find(r=>r.mine&&r.day===day), open=Date.now()<new Date(e.starts_at), n=D.cnt[day]||0; if(!open&&!n){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('a'); el.id='pr-card'; el.className='card pr-card'; el.href='#predict'; } if(el.previousElementSibling!==a) a.after(el);
    el.innerHTML=`<span class="pr-ball" aria-hidden="true">🔮</span><div><b>${me?T('prMy'):open?T('prCard'):T('prOpen')}</b><span>${me?scr(me)+mv(me.mvp):n?T('prN')(n):T('prFirst')}</span></div><em>${me||!open?'›':T('prGo')+' ›'}</em>`;
  }
  window.PRED={pts,load,draw,ico:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="7"/><path d="M7 20h10l-1.5-3.6h-7zM9 8.5A3.4 3.4 0 0 1 12 6.4"/></svg>',
    edit:()=>{ D.F.edit=true; drawForm(); },mvp:v=>{ D.F.mvp=v; },
    win:k=>{ const F=D.F, o=k==='bina'?'gilavar':'bina'; if(F.bina==null){ F[k]=15; F[o]=10; } else if(F[k]<=F[o]){ if(F[k]===F[o]) F[k]++; else [F[k],F[o]]=[F[o],F[k]]; } drawForm(); },
    step:(k,d)=>{ const F=D.F; if(F.bina==null){ F.bina=F.gilavar=10; } F[k]=Math.max(0,Math.min(60,F[k]+d)); drawForm(); },
    save:async()=>{ const F=D.F, c=ctx(); if(!c||F.busy) return; if(F.bina==null){ toast(T('prPick')); return; } F.busy=true;
      try{ const {error}=await c.C.sb.rpc('pred_save',{p_event:F.ev,p_bina:F.bina,p_gilavar:F.gilavar,p_mvp:F.mvp||''}); if(error) throw error; await load(true); F.edit=false; F.had=true; toast(T('prSaved')); draw(); }
      catch(e){ console.warn('[predict]',e); const m=e.code+' '+e.message; toast(/PGRST202|42883|schema cache/.test(m)?T('prNoT'):/closed/.test(m)?T('prClosed'):T('prErr')); } F.busy=false; }};
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).predict=predPage;
  const _route=route; route=function(){ _route(); if(document.getElementById('cl-next')){ card(); wait(); } };
  let wt=0; function wait(){ clearInterval(wt); let n=0; wt=setInterval(()=>{ n++; const c=ctx(); if(!c||!c.C||c.C.events==null||!c.C.ready){ if(n>30) clearInterval(wt); return; } clearInterval(wt); load().then(draw); },400); }
  wait();
})();
