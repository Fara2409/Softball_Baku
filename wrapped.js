/* «Мой 2026» — итоги года игрока в формате сторис (22.12.2026).
   Открывается: #wrapped-<id> (ссылкой можно делиться), кнопкой «🎁 Мой 2026» в профиле, баннером на главной (15.12 — 31.01).
   Управление: тап справа — дальше, слева — назад, удержание — пауза, ←/→/Esc, свайп вниз — закрыть.
   Последний экран — карточка 1080×1920 (canvas) для Instagram / WhatsApp-статуса: «Поделиться» (Web Share с файлом) или «Скачать». */
(function(){
  'use strict';
  const YEAR=2026, DUR=6500;
  const L={
    ru:{wrBtn:`Мой ${YEAR}`,wrIntro:`Твой ${YEAR} в софтболе`,wrIntroS:'Нажми, чтобы начать →',wrGames:'игр сыграно',wrGamesS:(g,t)=>`${g} из ${t} игр года`,wrWins:'побед',wrWinPct:'процент побед',wrTies:n=>`${n} ${n%10===1&&n%100!==11?'ничья':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'ничьи':'ничьих'} — не в счёт процента`,
      wrHits:'хитов',wrAvg:'средний % отбивания',wrRank:(k,n)=>`#${k} в клубе по хитам из ${n}`,wrPower:'Сила',wrHR:'хоум-ранов',wrOW:n=>`из них ${n} за забор 💥`,wrXBH:'экстра-бейс хитов',wrRBI:'RBI',wrNoHR:'Хоум-ран ещё впереди — в 2027 точно!',
      wrBest:'Лучшая игра года',wrRating:'рейтинг',wrDir:'Куда ты бьёшь',wrLeft:'Влево',wrCenter:'Центр',wrRight:'Вправо',wrDirS:k=>({l:'Тянешь мяч влево — классический пулл-хиттер',c:'Бьёшь по центру — прямо в сердце поля',r:'Посылаешь мяч вправо — неудобно для защиты'})[k],wrGround:'по земле',wrFly:'в воздух',
      wrAch:'Достижения года',wrAchN:n=>`${n} открыто`,wrFacts:'Факты',wrPct:(p,w)=>`Лучше <b>${p}%</b> игроков по ${w}`,wrByRt:'среднему рейтингу',wrByH:'хитам',wrByRBI:'RBI',wrFavP:(n,h,ab)=>`Любимый питчер — <b>${n}</b>: ${h} из ${ab}`,wrMaxRBI:n=>`Рекорд за игру — <b>${n} RBI</b>`,wrStreak:n=>`Серия <b>${n}</b> игр подряд с хитом`,wrDef:n=>`<b>${n}</b> аутов в защите (PO+A)`,
      wrShare:'Поделиться',wrSave:'Скачать картинку',wrAgain:'Смотреть заново',wrEnd:'Увидимся в 2027! ⚾',wrNone:`У игрока нет игр в ${YEAR}.`,wrBanner:`🎁 Твой ${YEAR} готов`,wrBannerS:'Итоги года: хиты, лучшая игра, достижения — и карточка для сторис',wrBannerG:`🎁 Итоги ${YEAR} для каждого игрока`,wrBannerGS:'Открой профиль игрока и нажми «Мой 2026»',wrOpen:'Смотреть',
      cG:'Игры',cH:'Хиты',cHR:'HR',cRBI:'RBI',cAVG:'AVG',cRT:'Рейтинг',cBest:'Лучшая игра',cMy:'МОЙ'},
    az:{wrBtn:`Mənim ${YEAR}`,wrIntro:`Sənin softbol ${YEAR}-in`,wrIntroS:'Başlamaq üçün toxun →',wrGames:'oyun oynadın',wrGamesS:(g,t)=>`ilin ${t} oyunundan ${g}`,wrWins:'qələbə',wrWinPct:'qələbə faizi',wrTies:n=>`${n} heç-heçə — faizə daxil deyil`,
      wrHits:'hit',wrAvg:'vuruş ortalaması',wrRank:(k,n)=>`hitlərə görə klubda #${k} (${n} oyunçu)`,wrPower:'Güc',wrHR:'homeran',wrOW:n=>`${n} hasardan o yana 💥`,wrXBH:'əlavə baza hiti',wrRBI:'RBI',wrNoHR:'Homeran hələ qabaqdadır — 2027-də mütləq!',
      wrBest:'İlin ən yaxşı oyunu',wrRating:'reytinq',wrDir:'Hara vurursan',wrLeft:'Sola',wrCenter:'Mərkəz',wrRight:'Sağa',wrDirS:k=>({l:'Topu sola çəkirsən — klassik pull-hitter',c:'Mərkəzə vurursan — düz meydanın ürəyinə',r:'Topu sağa göndərirsən — müdafiə üçün çətin'})[k],wrGround:'yerdən',wrFly:'havadan',
      wrAch:'İlin nailiyyətləri',wrAchN:n=>`${n} açıldı`,wrFacts:'Faktlar',wrPct:(p,w)=>`${w} oyunçuların <b>${p}%</b>-dən yaxşı`,wrByRt:'Orta reytinqə görə',wrByH:'Hitlərə görə',wrByRBI:'RBI-a görə',wrFavP:(n,h,ab)=>`Sevimli pitçer — <b>${n}</b>: ${ab}-dən ${h}`,wrMaxRBI:n=>`Bir oyunda rekord — <b>${n} RBI</b>`,wrStreak:n=>`Ardıcıl <b>${n}</b> oyunda hit`,wrDef:n=>`Müdafiədə <b>${n}</b> aut (PO+A)`,
      wrShare:'Paylaş',wrSave:'Şəkli yüklə',wrAgain:'Yenidən bax',wrEnd:'2027-də görüşərik! ⚾',wrNone:`Oyunçunun ${YEAR}-də oyunu yoxdur.`,wrBanner:`🎁 Sənin ${YEAR}-in hazırdır`,wrBannerS:'İlin yekunu: hitlər, ən yaxşı oyun, nailiyyətlər — və story üçün kart',wrBannerG:`🎁 Hər oyunçu üçün ${YEAR} yekunu`,wrBannerGS:'Oyunçu profilini aç və «Mənim 2026» bas',wrOpen:'Bax',
      cG:'Oyun',cH:'Hit',cHR:'HR',cRBI:'RBI',cAVG:'AVG',cRT:'Reytinq',cBest:'Ən yaxşı oyun',cMy:'MƏNİM'},
    en:{wrBtn:`My ${YEAR}`,wrIntro:`Your ${YEAR} in softball`,wrIntroS:'Tap to start →',wrGames:'games played',wrGamesS:(g,t)=>`${g} of ${t} games this year`,wrWins:'wins',wrWinPct:'win rate',wrTies:n=>`${n} ${n===1?'tie':'ties'} — not counted in win rate`,
      wrHits:'hits',wrAvg:'batting average',wrRank:(k,n)=>`#${k} in the club for hits (of ${n})`,wrPower:'Power',wrHR:'home runs',wrOW:n=>`${n} over the fence 💥`,wrXBH:'extra-base hits',wrRBI:'RBI',wrNoHR:'The first homer is coming — 2027 for sure!',
      wrBest:'Best game of the year',wrRating:'rating',wrDir:'Where you hit',wrLeft:'Left',wrCenter:'Center',wrRight:'Right',wrDirS:k=>({l:'You pull the ball — a classic pull hitter',c:'Right up the middle',r:'You go the other way — tough to defend'})[k],wrGround:'on the ground',wrFly:'in the air',
      wrAch:'Achievements of the year',wrAchN:n=>`${n} unlocked`,wrFacts:'Facts',wrPct:(p,w)=>`Better than <b>${p}%</b> of players by ${w}`,wrByRt:'average rating',wrByH:'hits',wrByRBI:'RBI',wrFavP:(n,h,ab)=>`Favourite pitcher — <b>${n}</b>: ${h} for ${ab}`,wrMaxRBI:n=>`Single-game best — <b>${n} RBI</b>`,wrStreak:n=>`<b>${n}</b>-game hitting streak`,wrDef:n=>`<b>${n}</b> defensive outs (PO+A)`,
      wrShare:'Share',wrSave:'Download image',wrAgain:'Watch again',wrEnd:'See you in 2027! ⚾',wrNone:`No ${YEAR} games for this player.`,wrBanner:`🎁 Your ${YEAR} is ready`,wrBannerS:'Year recap: hits, best game, achievements — and a story card',wrBannerG:`🎁 ${YEAR} recap for every player`,wrBannerGS:'Open a player profile and tap “My 2026”',wrOpen:'Watch',
      cG:'Games',cH:'Hits',cHR:'HR',cRBI:'RBI',cAVG:'AVG',cRT:'Rating',cBest:'Best game',cMy:'MY'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const inYear=g=>String(g.date).slice(0,4)===String(YEAR);
  const LEFT=['LF','3B','SS','LCF'], RIGHT=['RF','1B','2B','RCF'];
  const avg=(h,ab)=>ab?(h/ab).toFixed(3).replace(/^0/,''):'.000';

  function base(p){
    const log=(p.logAll||p.log||[]).filter(x=>inYear(x.game));
    const s={G:log.length,W:0,L:0,AB:0,H:0,HR:0,OW:0,XBH:0,RBI:0,BB:0,DEF:0,rt:0,maxRBI:0,strk:0};
    let cur=0, best=null;
    for(const {game:g,b} of [...log].sort((a,c)=>a.game.date<c.game.date?-1:1)){
      if(g.winner===b.team) s.W++; else if(g.winner) s.L++;
      s.AB+=b.AB||0; s.H+=b.H||0; s.HR+=b.HR||0; s.OW+=b.OW||0; s.XBH+=(b['2B']||0)+(b['3B']||0)+(b.HR||0); s.RBI+=b.RBI||0; s.BB+=b.BB||0; s.DEF+=(b.PO||0)+(b.A||0); s.rt+=b.rating||0;
      s.maxRBI=Math.max(s.maxRBI,b.RBI||0); cur=(b.H||0)>0?cur+1:0; s.strk=Math.max(s.strk,cur);
      if(!best||(b.rating||0)>(best.b.rating||0)) best={g,b};
    }
    s.avgRt=s.G?s.rt/s.G:0; s.best=best; return s;
  }
  function stats(p){
    const s=base(p), total=S.games.filter(inYear).length;
    const others=Object.values(S.players).map(q=>({q,s:q===p?s:base(q)})).filter(o=>o.s.G>=3);
    const rankBy=k=>1+others.filter(o=>o.s[k]>s[k]).length;
    const pct=k=>others.length>1?Math.round(100*others.filter(o=>o.q!==p&&o.s[k]<s[k]).length/(others.length-1)):0;
    // направление хитов
    const dir={l:0,c:0,r:0}, bt={g:0,f:0};
    for(const {game:g} of (p.logAll||[]).filter(x=>inYear(x.game))) for(const x of g.plays||[]) if(x.b===p.id&&['1B','2B','3B','HR'].includes(x.r)){
      const d=x.d||''; if(d) dir[LEFT.includes(d)?'l':RIGHT.includes(d)?'r':'c']++;
      if(x.bt==='g') bt.g++; else if(x.bt) bt.f++; }
    // достижения, открытые в этом году
    let ach=[]; try{ const A=achOf(p); ach=ACH_DEFS.map(d=>({d,x:A.st[d.id],t:achTier(d,A.st[d.id])})).filter(o=>o.t&&(o.x.dates||[]).some(dt=>dt&&inYear({date:dt})))
      .sort((a,b)=>b.t-a.t||(b.d.id==='fence')-(a.d.id==='fence')); }catch(e){}
    // любимый питчер
    let fav=null; try{ for(const [id,v] of Object.entries(window.MYP?MYP.duels(p).vsP:{})) if(v.AB>=3&&S.players[id]&&(!fav||v.H/v.AB>fav.v.H/fav.v.AB||v.H/v.AB===fav.v.H/fav.v.AB&&v.AB>fav.v.AB)) fav={id,v}; }catch(e){}
    return {...s,total,n:others.length,rankH:rankBy('H'),pctRt:pct('avgRt'),pctH:pct('H'),pctRBI:pct('RBI'),dir,bt,ach,fav,qual:s.G>=3};
  }

  /* ---------- экраны ---------- */
  const big=(v,cls='')=>`<div class="wr-big ${cls}" data-n="${v}">${v}</div>`;
  function slides(p,s){
    const nm=esc(pname(p)), out=[];
    out.push({bg:'a',h:`<div class="wr-av">${av(p,'xl')}</div><div class="wr-k">SOFTBALL BAKU</div><h1 class="wr-h">${T('wrIntro')}</h1><div class="wr-nm">${nm}${p.number!=null&&p.number!==''?` · #${esc(String(p.number))}`:''}</div><div class="wr-hint">${T('wrIntroS')}</div>`});
    out.push({bg:'b',h:`<div class="wr-ic">📅</div>${big(s.G)}<div class="wr-l">${T('wrGames')}</div><div class="wr-sub">${T('wrGamesS')(s.G,s.total)}</div>
      <div class="wr-row"><div><b>${s.W}</b><i>${T('wrWins')}</i></div><div><b>${s.W+s.L?Math.round(100*s.W/(s.W+s.L))+'%':'—'}</b><i>${T('wrWinPct')}</i></div></div>${s.G-s.W-s.L>0?`<div class="wr-pill">🤝 ${T('wrTies')(s.G-s.W-s.L)}</div>`:''}`});
    out.push({bg:'c',h:`<div class="wr-ic">🏏</div>${big(s.H)}<div class="wr-l">${T('wrHits')}</div><div class="wr-avg">${avg(s.H,s.AB)}<i>${T('wrAvg')}</i></div>${s.qual?`<div class="wr-pill">${T('wrRank')(s.rankH,s.n)}</div>`:''}`});
    out.push({bg:'d',h:`<div class="wr-k">${T('wrPower')}</div>${s.HR?`<div class="wr-ic">🚀</div>${big(s.HR)}<div class="wr-l">${T('wrHR')}</div>${s.OW?`<div class="wr-pill ow">${T('wrOW')(s.OW)}</div>`:''}`:`<div class="wr-ic">💪</div><div class="wr-sub">${T('wrNoHR')}</div>`}
      <div class="wr-row"><div><b>${s.XBH}</b><i>${T('wrXBH')}</i></div><div><b>${s.RBI}</b><i>${T('wrRBI')}</i></div></div>`});
    if(s.best){ const {g,b}=s.best, me=g.teams[b.team], op=g.teams[b.team==='A'?'B':'A'], won=g.winner===b.team;
      out.push({bg:'e',h:`<div class="wr-k">${T('wrBest')}</div><div class="wr-ic">🔥</div>${big(b.rating.toFixed(2),'dec')}<div class="wr-l">${T('wrRating')}</div>
        <div class="wr-game"><div class="wr-gd">${fmtDate(g.date)}</div><div class="wr-gs"><span style="--c:${me.color}">${esc(me.name)}</span> <b>${g.score[b.team]}:${g.score[b.team==='A'?'B':'A']}</b> <span style="--c:${op.color}">${esc(op.name)}</span></div>
        <div class="wr-gl">${b.H}/${b.AB} H${b.HR?` · ${b.HR} HR`:''}${b.RBI?` · ${b.RBI} RBI`:''}${b.R?` · ${b.R} R`:''}${won?' · 🏆':''}</div></div>
        <a class="wr-btn ghost" href="#game-${g.id}" onclick="wrClose(true)">▶ ${T('wrOpen')}</a>`}); }
    const dn=s.dir.l+s.dir.c+s.dir.r;
    if(dn>=3){ const pc=k=>Math.round(100*s.dir[k]/dn), top=['l','c','r'].sort((a,b)=>s.dir[b]-s.dir[a])[0], btn=s.bt.g+s.bt.f;
      const op=k=>(.18+.82*s.dir[k]/Math.max(s.dir.l,s.dir.c,s.dir.r)).toFixed(2);
      out.push({bg:'f',h:`<div class="wr-k">${T('wrDir')}</div>
        <svg class="wr-field" viewBox="0 0 200 150"><path d="M100 140 L14 54 A122 122 0 0 1 58 24 Z" style="opacity:${op('l')}"/><path d="M100 140 L58 24 A122 122 0 0 1 142 24 Z" style="opacity:${op('c')}"/><path d="M100 140 L142 24 A122 122 0 0 1 186 54 Z" style="opacity:${op('r')}"/>
        <path class="wr-dia" d="M100 140 L78 118 L100 96 L122 118 Z"/><text x="56" y="76">${pc('l')}%</text><text x="100" y="48">${pc('c')}%</text><text x="144" y="76">${pc('r')}%</text></svg>
        <div class="wr-row three"><div class="${top==='l'?'on':''}"><b>${pc('l')}%</b><i>${T('wrLeft')}</i></div><div class="${top==='c'?'on':''}"><b>${pc('c')}%</b><i>${T('wrCenter')}</i></div><div class="${top==='r'?'on':''}"><b>${pc('r')}%</b><i>${T('wrRight')}</i></div></div>
        <div class="wr-sub">${T('wrDirS')(top)}</div>${btn>=3?`<div class="wr-pill">${Math.round(100*s.bt.g/btn)}% ${T('wrGround')} · ${Math.round(100*s.bt.f/btn)}% ${T('wrFly')}</div>`:''}`}); }
    if(s.ach.length) out.push({bg:'g',h:`<div class="wr-k">${T('wrAch')}</div>${big(s.ach.length)}<div class="wr-l">${T('wrAchN')(s.ach.length).replace(/^\d+\s*/,'')}</div>
      <div class="wr-ach">${s.ach.slice(0,6).map((o,i)=>`<div class="wr-a" style="--i:${i}">${achSvg(o.d.g,o.t,o.d.lv?o.x.level:0)}<span>${esc(achL(o.d.t))}</span></div>`).join('')}</div>`});
    const facts=[]; if(s.qual){ facts.push(T('wrPct')(s.pctRt,T('wrByRt'))); if(s.pctRBI>s.pctH) facts.push(T('wrPct')(s.pctRBI,T('wrByRBI'))); else facts.push(T('wrPct')(s.pctH,T('wrByH'))); }
    if(s.fav) facts.push(T('wrFavP')(esc(pname(S.players[s.fav.id])),s.fav.v.H,s.fav.v.AB));
    if(s.strk>=2) facts.push(T('wrStreak')(s.strk)); if(s.maxRBI>=3) facts.push(T('wrMaxRBI')(s.maxRBI)); if(s.DEF>=10) facts.push(T('wrDef')(s.DEF));
    if(facts.length) out.push({bg:'h',h:`<div class="wr-k">${T('wrFacts')}</div><div class="wr-facts">${facts.slice(0,4).map((f,i)=>`<div class="wr-f" style="--i:${i}">${f}</div>`).join('')}</div>`});
    out.push({bg:'z',end:1,h:`<div class="wr-card"><canvas id="wr-cv" width="1080" height="1920"></canvas></div><div class="wr-end">${T('wrEnd')}</div>
      <div class="wr-acts"><button class="wr-btn" onclick="wrShare()">📤 ${T('wrShare')}</button><button class="wr-btn ghost" onclick="wrSave()">⬇ ${T('wrSave')}</button><button class="wr-btn ghost" onclick="wrGo(0)">↺ ${T('wrAgain')}</button></div>`});
    return out;
  }

  /* ---------- проигрыватель ---------- */
  let W=null;
  function open(pid){
    const p=S.players[pid]; if(!p) return;
    if(W&&W.p.id===pid) return; // страница перерисовалась (вход, данные) — уже открыто, не сбрасываем
    const s=stats(p); if(!s.G){ toast(T('wrNone')); return; }
    close(true); const sl=slides(p,s);
    const el=document.createElement('div'); el.className='wr'; el.setAttribute('role','dialog');
    el.innerHTML=`<div class="wr-bars">${sl.map(()=>'<i><b></b></i>').join('')}</div><button class="wr-x" aria-label="×" onclick="wrClose()">✕</button><div class="wr-stage"></div>`;
    document.body.appendChild(el); document.documentElement.classList.add('wr-on');
    W={p,s,sl,el,i:-1,t0:0,el0:0,paused:false,raf:0};
    const st=el.querySelector('.wr-stage'); let sx=0, sy=0, tDown=0, pressT=0;
    st.addEventListener('pointerdown',e=>{ if(e.target.closest('a,button')) return; sx=e.clientX; sy=e.clientY; tDown=Date.now(); pressT=setTimeout(()=>pause(true),220); });
    st.addEventListener('pointerup',e=>{ clearTimeout(pressT); if(!tDown) return; const dt=Date.now()-tDown, dy=e.clientY-sy, dx=e.clientX-sx; tDown=0;
      if(W.paused){ pause(false); if(dt>220) return; }
      if(dy>90&&Math.abs(dy)>Math.abs(dx)) return close();
      if(Math.abs(dx)>60) return go(W.i+(dx<0?1:-1));
      go(W.i+(e.clientX<innerWidth*.33?-1:1)); });
    st.addEventListener('pointercancel',()=>{ clearTimeout(pressT); tDown=0; if(W&&W.paused) pause(false); });
    document.addEventListener('keydown',key);
    go(0); loop();
  }
  function key(e){ if(!W) return; if(e.key==='Escape') close(); else if(e.key==='ArrowRight') go(W.i+1); else if(e.key==='ArrowLeft') go(W.i-1); }
  function go(i){
    if(!W) return; i=Math.max(0,Math.min(W.sl.length-1,i)); if(i===W.i&&i!==0) return;
    W.i=i; W.t0=performance.now(); W.el0=0; const s=W.sl[i], st=W.el.querySelector('.wr-stage');
    st.className=`wr-stage bg-${s.bg}`; st.innerHTML=`<div class="wr-sl">${s.h}</div>`;
    W.el.querySelectorAll('.wr-bars i').forEach((b,k)=>{ b.className=k<i?'done':''; b.firstChild.style.width=k<i?'100%':'0'; });
    st.querySelectorAll('.wr-big').forEach(countUp);
    try{ achTilt&&achTilt(st); }catch(e){}
    if(s.end) setTimeout(card,30);
  }
  function countUp(el){ const raw=el.dataset.n, n=parseFloat(raw), dec=(raw.split('.')[1]||'').length; if(!isFinite(n)||n===0) return;
    const t0=performance.now(), D=900; const f=t=>{ const k=Math.min(1,(t-t0)/D), e=1-Math.pow(1-k,3); el.textContent=(n*e).toFixed(dec); if(k<1&&el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  function pause(v){ if(!W) return; if(v){ W.paused=true; W.el0+=performance.now()-W.t0; } else { W.paused=false; W.t0=performance.now(); } W.el.classList.toggle('paused',v); }
  function loop(){ if(!W) return; W.raf=requestAnimationFrame(loop); if(W.paused) return;
    const s=W.sl[W.i], k=Math.min(1,(W.el0+performance.now()-W.t0)/DUR), bar=W.el.querySelectorAll('.wr-bars i')[W.i];
    if(bar) bar.firstChild.style.width=(s.end?100:k*100)+'%';
    if(!s.end&&k>=1) go(W.i+1); }
  function close(nav){ if(!W) return; cancelAnimationFrame(W.raf); document.removeEventListener('keydown',key); const pid=W.p.id; W.el.remove(); W=null; document.documentElement.classList.remove('wr-on');
    if(!nav&&/^#wrapped-/.test(location.hash)) { history.replaceState(history.state,'','#player-'+pid); if(window.NAVB) NAVB.sync(); } }

  /* ---------- карточка для сторис ---------- */
  function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
  async function card(){
    const cv=document.getElementById('wr-cv'); if(!cv||!W) return; const c=cv.getContext('2d'), {p,s}=W, F='"Inter Display","Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
    try{ await document.fonts.ready; }catch(e){}
    const g=c.createLinearGradient(0,0,1080,1920); g.addColorStop(0,'#0b1f4d'); g.addColorStop(.55,'#1F5FBF'); g.addColorStop(1,'#D85A30'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    c.globalAlpha=.08; c.strokeStyle='#fff'; c.lineWidth=3; for(let r=300;r<1900;r+=140){ c.beginPath(); c.arc(540,2150,r,Math.PI*1.15,Math.PI*1.85); c.stroke(); } c.globalAlpha=1;
    c.fillStyle='#fff'; c.textAlign='center';
    c.font=`800 44px ${F}`; c.globalAlpha=.85; c.fillText('⚾  SOFTBALL BAKU',540,150); c.globalAlpha=1;
    c.font=`900 italic 150px ${F}`; c.fillText(`${T('cMy')} ${YEAR}`,540,330);
    // фото
    const ph=p.photo; let img=null; if(ph){ img=new Image(); img.src=ph; try{ await img.decode(); }catch(e){ img=null; } }
    c.save(); c.beginPath(); c.arc(540,560,170,0,Math.PI*2); c.closePath(); c.fillStyle='rgba(255,255,255,.18)'; c.fill(); c.clip();
    if(img){ const k=Math.max(340/img.width,340/img.height), w=img.width*k, h=img.height*k; c.drawImage(img,540-w/2,560-h/2,w,h); }
    else { c.fillStyle='#fff'; c.font=`900 150px ${F}`; c.textBaseline='middle'; c.fillText(p.number!=null&&p.number!==''?String(p.number):'⚾',540,566); c.textBaseline='alphabetic'; }
    c.restore(); c.lineWidth=10; c.strokeStyle='#fff'; c.beginPath(); c.arc(540,560,172,0,Math.PI*2); c.stroke();
    c.font=`900 78px ${F}`; let nm=pname(p); while(c.measureText(nm).width>960&&nm.length>4) nm=nm.slice(0,-2)+'…'; c.fillText(nm,540,830);
    c.font=`600 40px ${F}`; c.globalAlpha=.8; c.fillText([p.number!=null&&p.number!==''?'#'+p.number:'',String(p.pos||'').split(/[,\/\s]/)[0]].filter(Boolean).join(' · '),540,895); c.globalAlpha=1;
    const cells=[[T('cG'),s.G],[T('cH'),s.H],[T('cHR'),s.HR],[T('cRBI'),s.RBI],[T('cAVG'),avg(s.H,s.AB)],[T('cRT'),s.avgRt.toFixed(2)]];
    cells.forEach(([l,v],i)=>{ const x=90+(i%3)*310, y=970+Math.floor(i/3)*250; c.fillStyle='rgba(255,255,255,.14)'; rr(c,x,y,280,220,32); c.fill();
      c.fillStyle='#fff'; c.font=`900 92px ${F}`; c.fillText(String(v),x+140,y+120); c.font=`700 34px ${F}`; c.globalAlpha=.8; c.fillText(l.toUpperCase(),x+140,y+180); c.globalAlpha=1; });
    let y=1530;
    if(s.best){ const {g,b}=s.best; c.fillStyle='rgba(0,0,0,.22)'; rr(c,90,y-70,900,170,32); c.fill(); c.fillStyle='#fff';
      c.font=`700 34px ${F}`; c.globalAlpha=.8; c.fillText(`🔥 ${T('cBest')} · ${fmtDate(g.date,{day:'numeric',month:'long'})}`,540,y-10); c.globalAlpha=1;
      c.font=`800 46px ${F}`; c.fillText(`${b.rating.toFixed(2)} · ${b.H}/${b.AB} H${b.HR?` · ${b.HR} HR`:''}${b.RBI?` · ${b.RBI} RBI`:''}`,540,y+55); y+=180; }
    if(s.ach.length){ c.font=`700 36px ${F}`; c.fillText('🏅 '+s.ach.slice(0,3).map(o=>achL(o.d.t)).join(' · '),540,y+20,960); }
    c.font=`800 50px ${F}`; c.fillText('softball.az',540,1850);
  }
  const fileName=()=>`softball-${YEAR}-${W?W.p.id:'me'}.png`;
  function blob(){ const cv=document.getElementById('wr-cv'); return new Promise(r=>cv?cv.toBlob(r,'image/png'):r(null)); }
  window.wrShare=async()=>{ const b=await blob(); if(!b) return; const f=new File([b],fileName(),{type:'image/png'}), url=`https://softball.az/#wrapped-${W.p.id}`;
    try{ if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],text:`${T('wrIntro')} — ${url}`}); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
    wrSave(); };
  window.wrSave=async()=>{ const b=await blob(); if(!b) return; const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=fileName(); document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1500); };
  window.wrGo=i=>go(i);
  window.wrClose=close; window.wrOpen=open;

  /* ---------- точки входа ---------- */
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).wrapped=id=>{ if(!S.players[id]){ home(); return; } player(id); setTimeout(()=>{ if(location.hash==='#wrapped-'+id) open(id); },60); };
  const hasYear=p=>(p.logAll||[]).some(x=>inYear(x.game));
  const _pe=window.playerExtras;
  window.playerExtras=function(p){ const r=_pe?_pe(p):{top:'',bottom:''}; if(!hasYear(p)) return r;
    const btn=`<a class="btn wr-open" href="#wrapped-${p.id}">🎁 ${T('wrBtn')}</a>`;
    const top=/<\/div>\s*$/.test(r.top)?r.top.replace(/<\/div>\s*$/,btn+'</div>'):r.top+`<div class="btns pextra">${btn}</div>`;
    return {top,bottom:r.bottom}; };
  const season=()=>{ const d=new Date(), m=d.getMonth()+1, dd=d.getDate(), y=d.getFullYear(); return (y===YEAR&&m===12&&dd>=15)||(y===YEAR+1&&m===1); };
  const myPid=()=>{ try{ const C=CL.ctx().C; return C&&C.profile&&C.profile.player_id||null; }catch(e){ return null; } };
  function banner(){
    const a=document.getElementById('app'); if(!a||!season()||!S.league) return;
    const h=(location.hash||'').slice(1).split('-')[0]; if(h&&h!=='home') return;
    a.querySelector('.wr-ban')?.remove();
    const pid=myPid(), me=pid&&S.players[pid]&&hasYear(S.players[pid])?pid:null;
    const el=document.createElement('a'); el.className='wr-ban'; el.href=me?`#wrapped-${me}`:'#records';
    el.innerHTML=`<span class="wr-ban-g">🎁</span><span class="wr-ban-t"><b>${me?T('wrBanner'):T('wrBannerG')}</b><i>${me?T('wrBannerS'):T('wrBannerGS')}</i></span>${me?`<span class="wr-ban-go">${T('wrOpen')} ›</span>`:''}`;
    if(!me){ el.removeAttribute('href'); el.classList.add('static'); }
    const md=a.querySelector('.md-box'), after=a.querySelector('.cd-box')||a.querySelector('.gl-hero-box'); if(md) md.before(el); else if(after) after.after(el); else a.prepend(el);
  }
  const _route=route; route=function(){ _route(); try{ banner(); }catch(e){ console.warn('[wrapped]',e); } };
  let tries=0; const iv=setInterval(()=>{ tries++; if(myPid()||tries>20){ clearInterval(iv); try{ banner(); }catch(e){} } },700);
  window.addEventListener('hashchange',()=>{ if(W&&!/^#wrapped-/.test(location.hash)) close(true); });
})();
