/* Скаутинг отбивающего (23.11.2026): куда и как бьёт игрок — по всем играм с подробным протоколом (plays: d — зона, bt — тип удара).
   1) Страница игрока: под «Картой ударов» блок «Как защищаться против него» — проценты и советы.
   2) «Составы» (админ): под делением — «Скаутинг соперника»: по каждому отбивающему одна строка.
   Нужны extras.js (XY, SIDE, HITS, posOf, trajOf). Считаем по p.logAll — за всё время, чтобы данных было больше. */
(function(){
  if(!window.SPRAY) return;
  const {SIDE,HITS,posOf,trajOf}=window.SPRAY;
  const MIN=5; // меньше мячей в игре — выводы не делаем
  Object.assign(I18N.ru,{scTitle:'Как защищаться против него',scHint:n=>`по ${n} мячам в игре за все игры`,scFew:n=>`Пока мало данных: ${n} мячей в игре, нужно хотя бы ${MIN}.`,
    scL:'влево',scC:'в центр',scR:'вправо',scG:'по земле',scLn:'лайн-драйв',scF:'флай',scIn:'в инфилд',scOut:'в аутфилд',
    scDir:'Направление',scType:'Тип удара',scDepth:'Дальность',scTips:'Совет защите',scHitG:'хитов по земле',scHitF:'хитов по воздуху',
    tPullL:'Чаще всего бьёт влево — сдвиньте 3B и SS к третьей базе, LF ближе к линии.',tPullR:'Чаще бьёт вправо — 2B и 1B шире к первой, RF ближе к линии.',
    tCenter:'Бьёт в основном в центр — закройте середину: SS и 2B ближе к второй базе, CF по центру.',tSpray:'Бьёт во все стороны — стандартная расстановка.',
    tGround:'В основном по земле — главное надёжный инфилд; аутфилд может стоять ближе.',tFly:'Много флаев — аутфилд глубже, ловите в воздухе.',tLine:'Много лайн-драйвов — следите за промежутками между аутфилдерами.',
    tDeep:'Часто бьёт далеко — аутфилд на шаг-два глубже.',tShort:'Мяч редко уходит из инфилда — аутфилд ближе, страхуйте инфилдеров.',
    tWeakF:(h,n)=>`Слабое место — флаи: хитов ${h} из ${n}.`,tWeakG:(h,n)=>`Слабое место — мячи по земле: хитов ${h} из ${n}.`,
    tTop:z=>`Любимая зона: ${z}.`,
    scTeam:'Скаутинг соперника',scTeamHint:'как бьют игроки этой команды — подсказка защите другой',scTeamFew:'мало данных',scBat:'бьют',scDefFor:t=>`подсказки защите ${t}`,scWhole:'Команда в целом',scFewList:'Мало данных',scOpen:'куда бьёт каждый игрок и где стоять защите',scBalls:n=>`${n} мячей`});
  Object.assign(I18N.az,{scTitle:'Ona qarşı necə müdafiə olunmalı',scHint:n=>`bütün oyunlarda ${n} oyuna düşən topa görə`,scFew:n=>`Hələ məlumat azdır: ${n} top, ən azı ${MIN} lazımdır.`,
    scL:'sola',scC:'mərkəzə',scR:'sağa',scG:'yerlə',scLn:'layn-drayv',scF:'flay',scIn:'infilde',scOut:'autfilde',
    scDir:'İstiqamət',scType:'Zərbənin növü',scDepth:'Məsafə',scTips:'Müdafiəyə məsləhət',scHitG:'yerlə hit',scHitF:'havadan hit',
    tPullL:'Daha çox sola vurur — 3B və SS-i üçüncü bazaya, LF-i xəttə yaxın çəkin.',tPullR:'Daha çox sağa vurur — 2B və 1B birinciyə tərəf, RF xəttə yaxın.',
    tCenter:'Əsasən mərkəzə vurur — ortanı bağlayın: SS və 2B ikinci bazaya yaxın, CF mərkəzdə.',tSpray:'Hər tərəfə vurur — standart düzülüş.',
    tGround:'Əsasən yerlə — əsas etibarlı infilddir; autfild yaxında dura bilər.',tFly:'Çox flay — autfild daha dərində, havada tutun.',tLine:'Çox layn-drayv — autfilderlər arasındakı boşluqlara diqqət.',
    tDeep:'Tez-tez uzağa vurur — autfild bir-iki addım dərinə.',tShort:'Top nadir hallarda infilddən çıxır — autfild yaxına, infilderləri sığortalayın.',
    tWeakF:(h,n)=>`Zəif yeri — flaylar: hit ${h} / ${n}.`,tWeakG:(h,n)=>`Zəif yeri — yerlə toplar: hit ${h} / ${n}.`,
    tTop:z=>`Sevimli zona: ${z}.`,
    scTeam:'Rəqibin skautinqi',scTeamHint:'bu komandanın oyunçuları necə vurur — o biri komandanın müdafiəsinə ipucu',scTeamFew:'məlumat azdır',scBat:'vurur',scDefFor:t=>`${t} müdafiəsinə ipucları`,scWhole:'Bütün komanda',scFewList:'Məlumat azdır',scOpen:'hər oyunçu hara vurur və müdafiə harada dayanmalı',scBalls:n=>`${n} top`});
  Object.assign(I18N.en,{scTitle:'How to defend against him',scHint:n=>`based on ${n} balls in play across all games`,scFew:n=>`Not enough data yet: ${n} balls in play, at least ${MIN} needed.`,
    scL:'left',scC:'center',scR:'right',scG:'ground',scLn:'line drive',scF:'fly',scIn:'infield',scOut:'outfield',
    scDir:'Direction',scType:'Ball type',scDepth:'Depth',scTips:'Defensive tips',scHitG:'hits on the ground',scHitF:'hits in the air',
    tPullL:'Mostly hits to the left — shift 3B and SS toward third, LF toward the line.',tPullR:'Mostly hits to the right — 2B and 1B wider toward first, RF toward the line.',
    tCenter:'Mostly up the middle — close the middle: SS and 2B near second, CF centered.',tSpray:'Sprays the ball everywhere — standard alignment.',
    tGround:'Mostly ground balls — a solid infield matters most; the outfield can play shallower.',tFly:'Lots of fly balls — play the outfield deeper.',tLine:'Lots of line drives — watch the gaps between outfielders.',
    tDeep:'Often hits it far — outfield a step or two deeper.',tShort:'Rarely leaves the infield — bring the outfield in and back up the infielders.',
    tWeakF:(h,n)=>`Weak spot — fly balls: ${h} hits out of ${n}.`,tWeakG:(h,n)=>`Weak spot — ground balls: ${h} hits out of ${n}.`,
    tTop:z=>`Favorite zone: ${z}.`,
    scTeam:'Scouting the opponent',scTeamHint:'how this team’s batters hit — a hint for the other team’s defense',scTeamFew:'not enough data',scBat:'at the plate',scDefFor:t=>`tips for ${t}’s defense`,scWhole:'Team overall',scFewList:'Not enough data',scOpen:'where each batter hits and where the defense should stand',scBalls:n=>`${n} balls`});

  const INFP=['P','C','1B','2B','3B','SS'];
  function balls(p){
    const out=[];
    for(const {game:g} of (p.logAll||p.log||[])){ if(!g.plays) continue;
      for(const x of g.plays){ if(x.b!==p.id) continue;
        let pos=null;
        if(HITS.includes(x.r)) pos=x.d||(x.f&&x.f[0]?posOf(g,x.f[0]):null);
        else if(['GO','FO','FC','SAC'].includes(x.r)) pos=x.d||(x.f&&x.f[0]?posOf(g,x.f[0]):null);
        else if(x.r==='ROE') pos=x.d||(x.e&&x.e[0]?posOf(g,x.e[0]):null);
        if(!pos||!SIDE[pos]) continue;
        out.push({pos,hit:HITS.includes(x.r),tr:trajOf(x.r,pos,x.bt),side:SIDE[pos],inf:INFP.includes(pos)});
      } }
    return out;
  }
  function analyze(p){ return analyzeB(balls(p)); }
  function analyzeB(B){
    const n=B.length; if(n<MIN) return {n};
    const pc=f=>Math.round(B.filter(f).length/n*100);
    const s={L:pc(b=>b.side==='L'),C:pc(b=>b.side==='C'),R:pc(b=>b.side==='R'),g:pc(b=>b.tr==='g'),l:pc(b=>b.tr==='l'),f:pc(b=>b.tr==='f'),out:pc(b=>!b.inf)};
    const tips=[];
    if(s.L>=55) tips.push(T('tPullL')); else if(s.R>=45) tips.push(T('tPullR')); else if(s.C>=50) tips.push(T('tCenter')); else tips.push(T('tSpray'));
    if(s.g>=55) tips.push(T('tGround')); else if(s.f>=45) tips.push(T('tFly')); else if(s.l>=35) tips.push(T('tLine'));
    if(s.out>=65) tips.push(T('tDeep')); else if(s.out<=25&&s.g<55) tips.push(T('tShort'));
    const fl=B.filter(b=>b.tr==='f'), gr=B.filter(b=>b.tr==='g'), hr=a=>a.filter(b=>b.hit).length;
    if(fl.length>=3&&hr(fl)/fl.length<=0.2) tips.push(T('tWeakF')(hr(fl),fl.length));
    else if(gr.length>=4&&hr(gr)/gr.length<=0.2) tips.push(T('tWeakG')(hr(gr),gr.length));
    const z={}; B.forEach(b=>z[b.pos]=(z[b.pos]||0)+1); const top=Object.entries(z).sort((a,b)=>b[1]-a[1]);
    if(top[0]&&top[0][1]/n>=0.25) tips.push(T('tTop')(`${top[0][0]} (${Math.round(top[0][1]/n*100)}%)`));
    return {n,s,tips,top};
  }
  // короткая строка для скаутинга команды
  function brief(a){
    if(!a.s) return `<span class="muted">${T('scTeamFew')} (${a.n})</span>`;
    const s=a.s, dir=[['L','scL'],['C','scC'],['R','scR']].sort((x,y)=>s[y[0]]-s[x[0]])[0], typ=[['g','scG'],['l','scLn'],['f','scF']].sort((x,y)=>s[y[0]]-s[x[0]])[0];
    return `<b>${s[dir[0]]}% ${T(dir[1])}</b> · ${s[typ[0]]}% ${T(typ[1])} · ${s.out}% ${T('scOut')}`;
  }
  const bar=(l,v)=>`<div class="sc-b"><span>${l}</span><i><b style="width:${v}%"></b></i><em>${v}%</em></div>`;
  function block(p){
    if(!(p.logAll||[]).some(l=>l.game.plays)) return '';
    const a=analyze(p);
    let h=`<div class="section-title"><h2>${T('scTitle')}</h2><span class="hint">${a.s?T('scHint')(a.n):''}</span></div><div class="card sc-card">`;
    if(!a.s) return h+`<p class="muted">${T('scFew')(a.n)}</p></div>`;
    const s=a.s;
    h+=`<div class="sc-grid"><div><h4>${T('scDir')}</h4>${bar(T('scL'),s.L)}${bar(T('scC'),s.C)}${bar(T('scR'),s.R)}</div>
      <div><h4>${T('scType')}</h4>${bar(T('scG'),s.g)}${bar(T('scLn'),s.l)}${bar(T('scF'),s.f)}</div>
      <div><h4>${T('scDepth')}</h4>${bar(T('scIn'),100-s.out)}${bar(T('scOut'),s.out)}</div></div>
      <h4 class="sc-th">🛡 ${T('scTips')}</h4><ul class="sc-tips">${a.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`;
    return h;
  }
  // страница игрока: сразу после «Карты ударов»
  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''}; const b=block(p);
    if(!b) return r;
    const i=r.bottom.indexOf('<div class="section-title"',r.bottom.indexOf('class="card spray"'));
    return {top:r.top,bottom:i>0?r.bottom.slice(0,i)+b+r.bottom.slice(i):b+r.bottom}; };

  /* ---------- Красивый скаутинг двух команд (11.12.2026) ----------
     Веер поля: три сектора (влево / центр / вправо), чем насыщеннее — тем чаще туда бьёт. Полоска — тип удара.
     Видят все в утверждённых составах (lineupvote.js), админ — ещё и под делением на «Составах». */
  const FAN_A={L:[105,135],C:[75,105],R:[45,75]};
  const pt=(r,deg)=>[50+r*Math.cos(deg*Math.PI/180),56-r*Math.sin(deg*Math.PI/180)];
  function fan(st,big){
    const R=48, mx=Math.max(st.L,st.C,st.R); let h='';
    for(const k of ['L','C','R']){ const [a0,a1]=FAN_A[k], [x0,y0]=pt(R,a0), [x1,y1]=pt(R,a1), v=st[k];
      h+=`<path d="M50 56 L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" class="scf-w${v===mx?' top':''}" style="--o:${(0.12+v/100*0.88).toFixed(2)}"/>`;
      if(big){ const [tx,ty]=pt(R*0.8,(a0+a1)/2); h+=`<text x="${tx.toFixed(1)}" y="${(ty+3).toFixed(1)}" class="scf-t">${v}%</text>`; } }
    const [ix0,iy0]=pt(22,135),[ix1,iy1]=pt(22,45);
    h+=`<path d="M${ix0.toFixed(1)} ${iy0.toFixed(1)} A22 22 0 0 1 ${ix1.toFixed(1)} ${iy1.toFixed(1)}" class="scf-in"/><path d="M50 56 L${pt(R,135).map(v=>v.toFixed(1)).join(' ')} M50 56 L${pt(R,45).map(v=>v.toFixed(1)).join(' ')}" class="scf-l"/><rect x="47.2" y="53.2" width="5.6" height="5.6" transform="rotate(45 50 56)" class="scf-hp"/>`;
    return `<svg class="scf${big?' big':''}" viewBox="0 0 100 60" aria-hidden="true">${h}</svg>`;
  }
  const tbar=st=>`<span class="sct" title="${T('scG')} ${st.g}% · ${T('scLn')} ${st.l}% · ${T('scF')} ${st.f}%"><i class="g" style="flex:${st.g||0.01}"></i><i class="l" style="flex:${st.l||0.01}"></i><i class="f" style="flex:${st.f||0.01}"></i></span>`;
  function mainLine(st){
    const dir=[['L','scL'],['C','scC'],['R','scR']].sort((x,y)=>st[y[0]]-st[x[0]])[0], typ=[['g','scG'],['l','scLn'],['f','scF']].sort((x,y)=>st[y[0]]-st[x[0]])[0];
    return `<b>${st[dir[0]]}% ${T(dir[1])}</b> · ${st[typ[0]]}% ${T(typ[1])} · ${st.out}% ${T('scOut')}`;
  }
  function teamCol(team,oppName){
    const ps=team.ids.map(id=>S.players[id]).filter(Boolean), A=ps.map(p=>({p,a:analyze(p)}));
    const ok=A.filter(x=>x.a.s), few=A.filter(x=>!x.a.s), all=analyzeB(ps.flatMap(balls));
    let h=`<div class="scx-col" style="--tc:${team.color}"><div class="scx-h"><i></i><div><b>${esc(team.name)}</b> <span>${T('scBat')}</span><em>🛡 ${esc(T('scDefFor')(oppName))}</em></div></div>`;
    if(all.s) h+=`<div class="scx-all">${fan(all.s,true)}<div><span class="scx-k">${T('scWhole')} · ${T('scBalls')(all.n)}</span><div class="scx-m">${mainLine(all.s)}</div>${tbar(all.s)}<div class="scx-lg"><span class="g">${T('scG')}</span><span class="l">${T('scLn')}</span><span class="f">${T('scF')}</span></div></div></div>`;
    h+=ok.map(({p,a})=>`<a class="scx-p" href="#player-${p.id}">${fan(a.s,false)}<div class="scx-b"><div class="scx-n">${av(p)}<b>${esc(pname(p))}</b><span class="scx-c">${T('scBalls')(a.n)}</span></div>
      <div class="scx-m">${mainLine(a.s)}</div>${tbar(a.s)}${a.tips[0]?`<div class="scx-tip">${esc(a.tips[0])}</div>`:''}</div></a>`).join('');
    if(few.length) h+=`<div class="scx-few"><span>${T('scFewList')}:</span> ${few.map(x=>`<span class="scx-fp">${av(x.p)}${esc(first?first(x.p):pname(x.p))}</span>`).join('')}</div>`;
    return h+'</div>';
  }
  // teams: [{name,color,ids},{…}] → <details> со скаутингом обеих команд
  function scoutHtml(teams,open){
    if(!teams.some(t=>t.ids.some(id=>{ const p=S.players[id]; return p&&(p.logAll||[]).some(l=>l.game.plays); }))) return '';
    return `<details class="scx"${open?' open':''}><summary><span class="scx-ic">🔎</span><span><b>${T('scTeam')}</b><small>${T('scOpen')}</small></span><span class="scx-ch">▾</span></summary>
      <div class="scx-cols">${teamCol(teams[0],teams[1].name)}${teamCol(teams[1],teams[0].name)}</div></details>`;
  }
  // «Составы» (админ): под результатом деления
  function teamBox(){
    const res=document.querySelector('#tmOut .tm-res'); if(!res||typeof tmTeams!=='function') return;
    const was=res.querySelector('.sc-team details'), open=was?was.open:false; res.querySelectorAll('.sc-team').forEach(e=>e.remove());
    const t=tmTeams(), D=typeof TEAM_DEF!=='undefined'?TEAM_DEF:[{name:'A',color:'#D85A30'},{name:'B',color:'#1f6fc0'}];
    const html=scoutHtml(t.map((team,i)=>({name:(typeof tmTeamName==='function'&&tmTeamName(i))||D[i].name,color:D[i].color,ids:team.map(x=>x.p.id)})),open);
    if(!html) return; const w=document.createElement('div'); w.className='card sc-team'; w.innerHTML=html;
    const anchor=res.querySelector('.tr-check')||res.querySelector('.tm-bal'); anchor?anchor.after(w):res.appendChild(w);
  }
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  if(typeof tmRender==='function'){ const _tr=tmRender; tmRender=function(){ _tr.apply(this,arguments); try{ teamBox(); }catch(e){ console.warn('[scout]',e); } }; }
  window.SCOUT={analyze,html:scoutHtml};
})();
