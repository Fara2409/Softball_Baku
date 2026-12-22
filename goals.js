/* Цели игрока на сезон (22.12.2026): до 3 целей, прогресс в профиле и в «Моём профиле», салют при выполнении.
   Таблица goals (schema.sql 6v): видят все, меняет сам игрок (или админ). Прогресс считается из протоколов этого года. */
(function(){
  'use strict';
  const L={
    ru:{goT:y=>`Цели на ${y}`,goAdd:'Поставить цель',goEdit:'Изменить',goHint:'видно всем · до 3 целей',goEmpty:y=>`Чего хочешь добиться в ${y}? Поставь цель — сайт сам будет считать прогресс после каждой игры.`,goSave:'Сохранить',goMore:'+ Ещё цель',goDel:'Убрать',goSaved:'Цели сохранены',goErr:'Не получилось сохранить цели',goNoT:'Цели ещё не настроены на сервере',
      goDone:'Выполнено!',goLeft:n=>`осталось ${n}`,goPace:(n,u)=>`такими темпами к концу года: ~${n}`,goNow:'сейчас',goOk:'держишь планку',goBelow:v=>`не хватает ${v}`,goWait:'засчитывается от 3 игр',goStart:y=>`отсчёт с 1 января ${y}`,goPrev:(v,g,m)=>`В 2026: ${v} (${g})`,goBad:'Проверь числа',
      goM:{H:'Хиты',HR:'Хоум-раны',RBI:'RBI',R:'Раны',G:'Игры',W:'Победы',PO:'Ауты в защите',XBH:'Дабл + трипл + HR',AVG:'AVG',OPS:'OPS',RAT:'Средний рейтинг'}},
    az:{goT:y=>`${y} hədəfləri`,goAdd:'Hədəf qoy',goEdit:'Dəyiş',goHint:'hamı görür · ən çoxu 3 hədəf',goEmpty:y=>`${y}-də nəyə nail olmaq istəyirsən? Hədəf qoy — sayt hər oyundan sonra irəliləyişi özü hesablayacaq.`,goSave:'Yadda saxla',goMore:'+ Daha bir hədəf',goDel:'Sil',goSaved:'Hədəflər yadda saxlandı',goErr:'Hədəfləri saxlamaq alınmadı',goNoT:'Hədəflər serverdə hələ qurulmayıb',
      goDone:'Yerinə yetirildi!',goLeft:n=>`${n} qalıb`,goPace:n=>`bu templə ilin sonunda: ~${n}`,goNow:'indi',goOk:'səviyyəni saxlayırsan',goBelow:v=>`${v} çatmır`,goWait:'ən azı 3 oyundan sonra sayılır',goStart:y=>`hesablama 1 yanvar ${y}-dən`,goPrev:(v,g)=>`2026-da: ${v} (${g})`,goBad:'Rəqəmləri yoxla',
      goM:{H:'Hitlər',HR:'Homeranlar',RBI:'RBI',R:'Ranlar',G:'Oyunlar',W:'Qələbələr',PO:'Müdafiədə autlar',XBH:'Dabl + tripl + HR',AVG:'AVG',OPS:'OPS',RAT:'Orta reytinq'}},
    en:{goT:y=>`${y} goals`,goAdd:'Set a goal',goEdit:'Edit',goHint:'visible to everyone · up to 3',goEmpty:y=>`What do you want to achieve in ${y}? Set a goal and the site will track it after every game.`,goSave:'Save',goMore:'+ Another goal',goDel:'Remove',goSaved:'Goals saved',goErr:'Couldn’t save goals',goNoT:'Goals aren’t set up on the server yet',
      goDone:'Done!',goLeft:n=>`${n} to go`,goPace:n=>`on pace for ~${n} by year end`,goNow:'now',goOk:'on target',goBelow:v=>`${v} short`,goWait:'counts from 3 games',goStart:y=>`starts January 1, ${y}`,goPrev:(v,g)=>`In 2026: ${v} (${g})`,goBad:'Check the numbers',
      goM:{H:'Hits',HR:'Home runs',RBI:'RBI',R:'Runs',G:'Games',W:'Wins',PO:'Defensive outs',XBH:'Extra-base hits',AVG:'AVG',OPS:'OPS',RAT:'Average rating'}}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);
  const RATE={AVG:[.01,1,3],OPS:[.01,5,3],RAT:[1,10,2]}, KEYS=['H','HR','RBI','R','XBH','G','W','PO','AVG','OPS','RAT'];
  const year=()=>S.start?+S.start.slice(0,4):new Date().getFullYear();
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } };
  const mine=()=>{ const c=ctx(); return c&&c.C&&c.C.profile&&c.C.profile.player_id||null; };
  const can=id=>{ const c=ctx(); return !!c&&(mine()===id||c.isAdmin()); };
  function val(p,k,y){
    const log=(p.logAll||[]).filter(x=>+String(x.game.date).slice(0,4)===y), s=f=>log.reduce((a,x)=>a+(f(x.b,x.game)||0),0), G=log.length;
    if(k==='G') return {v:G,G}; if(k==='W') return {v:s((b,g)=>g.winner===b.team?1:0),G}; if(k==='XBH') return {v:s(b=>(b['2B']||0)+(b['3B']||0)+(b.HR||0)),G};
    if(k==='RAT') return {v:G?s(b=>b.rating)/G:0,G}; const AB=s(b=>b.AB), H=s(b=>b.H);
    if(k==='AVG') return {v:AB?H/AB:0,G};
    if(k==='OPS'){ const on=H+s(b=>b.BB)+s(b=>b.ROE), d=AB+s(b=>b.BB)+s(b=>b.ROE)+s(b=>b.SAC), tb=H+s(b=>b['2B'])+2*s(b=>b['3B'])+3*s(b=>b.HR); return {v:(d?on/d:0)+(AB?tb/AB:0),G}; }
    return {v:s(b=>b[k]),G};
  }
  const fmt=(k,v)=>RATE[k]?Number(v).toFixed(RATE[k][2]).replace(/^0\./,'.'):String(Math.round(v));
  const D={rows:null,at:0,busy:null,err:false};
  function load(force){ const c=ctx(); if(!c||!c.C||!c.C.sb) return Promise.resolve(); if(D.busy) return D.busy; if(!force&&D.rows&&Date.now()-D.at<60000) return Promise.resolve();
    return D.busy=(async()=>{ const {data,error}=await c.C.sb.from('goals').select('player_id,season,metric,target').eq('season',year()); if(error){ D.err=true; throw error; } D.err=false; D.rows=data||[]; D.at=Date.now(); })().catch(e=>console.warn('[goals]',e)).finally(()=>{ D.busy=null; }); }
  const of=id=>(D.rows||[]).filter(r=>r.player_id===id&&r.season===year()&&KEYS.includes(r.metric)).sort((a,b)=>KEYS.indexOf(a.metric)-KEYS.indexOf(b.metric));
  function goal(p,r){
    const y=year(), k=r.metric, tg=+r.target, {v,G}=val(p,k,y), rate=!!RATE[k], ok=rate?G>=3&&v+1e-9>=tg:v>=tg, pc=Math.max(0,Math.min(100,100*v/tg)), now=new Date(), st=new Date(y,0,1), days=(now-st)/864e5; let sub;
    if(now<st) sub=T('goStart')(y); else if(rate) sub=G<3?T('goWait'):ok?T('goOk'):T('goBelow')(fmt(k,tg-v)); else if(ok) sub='🎉 '+T('goDone'); else { sub=T('goLeft')(Math.ceil(tg-v)); if(G>=3&&days>=20) sub+=' · '+T('goPace')(Math.round(v/days*365)); }
    return `<div class="go-g${ok?' ok':''}" data-k="${k}"><div class="go-h"><b>${T('goM')[k]}</b><span><strong>${G||!rate?fmt(k,v):'–'}</strong> / ${fmt(k,tg)}</span></div><div class="go-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc)}"><i style="width:${pc}%"></i></div><small>${sub}</small></div>`;
  }
  function html(p){
    if(!D.rows) return ''; const rs=of(p.id), ed=can(p.id), y=year(); if(!rs.length&&mine()!==p.id) return '';
    return `<div class="section-title"><h2>🎯 ${T('goT')(y)}</h2>${rs.length&&ed?`<button class="btn sm" onclick="GOALS.edit('${p.id}')">${T('goEdit')}</button>`:''}</div>
      <div class="card go-c">${rs.length?`<div class="go-l">${rs.map(r=>goal(p,r)).join('')}</div>`:`<div class="go-e"><p>${T('goEmpty')(y)}</p><button class="btn pri" onclick="GOALS.edit('${p.id}')">${T('goAdd')}</button></div>`}</div>`;
  }
  function party(el,p){ // салют один раз на устройство
    el.querySelectorAll('.go-g.ok').forEach(g=>{ if(RATE[g.dataset.k]||mine()!==p.id) return; const r=of(p.id).find(x=>x.metric===g.dataset.k), key=`sb.goal.${p.id}.${year()}.${g.dataset.k}.${r&&r.target}`; try{ if(localStorage.getItem(key)) return; localStorage.setItem(key,'1'); }catch(e){ return; }
      if(matchMedia('(prefers-reduced-motion:reduce)').matches) return; g.insertAdjacentHTML('beforeend',`<div class="go-cf">${Array.from({length:26},(_,i)=>`<i style="--x:${Math.round(Math.cos(i*2.4)*(60+i*5))}px;--y:${Math.round(-40-Math.abs(Math.sin(i*1.7))*90)}px;--h:${i*47%360};--d:${i%6*40}ms"></i>`).join('')}</div>`); setTimeout(()=>{ const c=g.querySelector('.go-cf'); c&&c.remove(); },2200); }); }
  function draw(){ document.querySelectorAll('.goals-box').forEach(el=>{ const p=S.players[el.dataset.p]; if(!p) return; const h=html(p); if(el._h!==h){ el._h=h; el.innerHTML=h; party(el,p); } }); }

  /* ---------- окно ---------- */
  let E=null;
  const row=(r,i)=>{ const p=S.players[E.id], v=val(p,r.metric,2026), rt=RATE[r.metric]; return `<div class="go-r"><select aria-label="${T('goT')(year())}" onchange="GOALS.set(${i},'metric',this.value)">${KEYS.map(k=>`<option value="${k}" ${k===r.metric?'selected':''} ${k!==r.metric&&E.rows.some(x=>x.metric===k)?'disabled':''}>${T('goM')[k]}</option>`).join('')}</select>
    <input type="number" inputmode="decimal" min="${rt?rt[0]:1}" max="${rt?rt[1]:999}" step="${rt?'any':1}" value="${r.target??''}" aria-label="${T('goM')[r.metric]}" oninput="GOALS.set(${i},'target',this.value)"><button type="button" class="go-x" aria-label="${T('goDel')}" onclick="GOALS.del(${i})">✕</button>${v.G?`<small>${T('goPrev')(fmt(r.metric,v.v),T('haG')(v.G))}</small>`:''}</div>`; };
  function form(){ return `<div class="go-f">${E.rows.map(row).join('')}${E.rows.length<3?`<button type="button" class="btn sm" onclick="GOALS.add()">${T('goMore')}</button>`:''}<button type="button" class="btn pri go-s" onclick="GOALS.save()">${T('goSave')}</button><p class="cl-p muted">${T('goHint')}</p></div>`; }
  const redraw=()=>{ const el=document.getElementById('go-form'); if(el) el.innerHTML=form(); };
  function edit(id){ const c=ctx(); if(!c||!can(id)) return; const rs=of(id).map(r=>({metric:r.metric,target:RATE[r.metric]?Number(r.target).toFixed(RATE[r.metric][2]):+r.target})); E={id,rows:rs.length?rs:[{metric:'H',target:''}]}; c.openModal(c.sheetHead('🎯 '+T('goT')(year()))+`<div id="go-form">${form()}</div>`); }
  async function save(){ const c=ctx(); if(!c||!E||E.busy) return; const rows=E.rows.filter(r=>String(r.target).trim()!=='').map(r=>({metric:r.metric,target:parseFloat(String(r.target).replace(',','.'))}));
    if(rows.some(r=>{ const t=RATE[r.metric]; return !isFinite(r.target)||r.target<(t?t[0]:1)||r.target>(t?t[1]:999)||(!t&&r.target%1); })){ toast(T('goBad')); return; }
    E.busy=true; const y=year(), sb=c.C.sb, id=E.id;
    try{ const gone=of(id).map(r=>r.metric).filter(m=>!rows.some(r=>r.metric===m));
      for(const m of gone){ const {error}=await sb.from('goals').delete().eq('player_id',id).eq('season',y).eq('metric',m); if(error) throw error; }
      if(rows.length){ const {error}=await sb.from('goals').upsert(rows.map(r=>({player_id:id,season:y,...r})),{onConflict:'player_id,season,metric'}); if(error) throw error; }
      D.rows=(D.rows||[]).filter(r=>!(r.player_id===id&&r.season===y)).concat(rows.map(r=>({player_id:id,season:y,...r}))); D.at=Date.now(); c.closeModal(); toast(T('goSaved')); draw();
    }catch(e){ console.warn('[goals]',e); toast(/PGRST205|42P01|schema cache/.test(e.code+' '+e.message)?T('goNoT'):T('goErr')); if(E) E.busy=false; } }
  window.GOALS={edit,save,draw,load,add:()=>{ const k=KEYS.find(k=>!E.rows.some(r=>r.metric===k)); E.rows.push({metric:k,target:''}); redraw(); },del:i=>{ E.rows.splice(i,1); redraw(); },set:(i,f,v)=>{ E.rows[i][f]=v; if(f==='metric'){ E.rows[i].target=''; redraw(); } }};

  /* ---------- где показываем ---------- */
  const _pe=window.playerExtras; window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''}; return {top:r.top+`<div class="goals-box" data-p="${p.id}">${html(p)}</div>`,bottom:r.bottom}; };
  function sync(){ const h=(location.hash||'').slice(1).split('-')[0]; if(h!=='player'&&h!=='me') return;
    if(h==='me'){ const g=document.querySelector('#app .me-grid'), id=mine(); if(g&&id&&S.players[id]&&!document.querySelector('.goals-box')) g.insertAdjacentHTML('beforebegin',`<div class="goals-box" data-p="${id}"></div>`); }
    load().then(draw); }
  const _route=route; route=function(){ _route(); try{ sync(); }catch(e){ console.warn('[goals]',e); } };
  let n=0; const iv=setInterval(()=>{ n++; const c=ctx(); if((c&&c.C&&c.C.ready)||n>25){ clearInterval(iv); try{ sync(); }catch(e){} } },600);
})();
