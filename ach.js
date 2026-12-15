// Softball Baku — достижения в стиле игр (10.12.2026).
// Щиты-эмблемы с уровнями (бронза → серебро → золото → платина), блеск, покачивание, 3D-наклон при наведении,
// анимация открытия нового достижения (лучи + конфетти), закрытые — серые с замком и полоской прогресса.
// Считается за всё время (p.logAll), по играм в хронологическом порядке.
// Где показывается: «Рекорды» (галерея + щиты у наград сезона), страница игрока (витрина), лента событий (новые уровни).
// Что уже видел посетитель — localStorage sb.ach.seen: {игрок: {достижение: уровень}}.
'use strict';

Object.assign(I18N.ru,{achTopT:'Главные достижения',achT:'Достижения',achAll:'за всё время',achOf:(a,b)=>`${a} из ${b}`,achLv:['Закрыто','Бронза','Серебро','Золото','Платина'],
  achNew:'Новое достижение!',achNewTag:'НОВОЕ',achNext:(v,n,t)=>`${v} / ${n} до уровня «${t}»`,achMax:'Максимальный уровень',achGot:'получено',
  achOwners:n=>`получили: ${n}`,achNobody:'пока ни у кого',achTop:'Лидеры',achFeat:'за одну игру',achLevels:'Уровни',achLocked:'ещё не получено',
  achTimes:n=>`раз: ${n}`,achFd:(n,a,l)=>`${n} — достижение «${a}»${l?`, уровень «${l}»`:''}`,achGallery:'Все достижения',achGalHint:'нажмите на щит — подробности и лидеры'});
Object.assign(I18N.az,{achTopT:'Əsas nailiyyətlər',achT:'Nailiyyətlər',achAll:'bütün dövr',achOf:(a,b)=>`${b}-dən ${a}`,achLv:['Bağlı','Bürünc','Gümüş','Qızıl','Platin'],
  achNew:'Yeni nailiyyət!',achNewTag:'YENİ',achNext:(v,n,t)=>`${v} / ${n} — «${t}» səviyyəsinə qədər`,achMax:'Ən yüksək səviyyə',achGot:'alınıb',
  achOwners:n=>`alanlar: ${n}`,achNobody:'hələ heç kim',achTop:'Liderlər',achFeat:'bir oyunda',achLevels:'Səviyyələr',achLocked:'hələ alınmayıb',
  achTimes:n=>`dəfə: ${n}`,achFd:(n,a,l)=>`${n} — «${a}» nailiyyəti${l?`, «${l}» səviyyəsi`:''}`,achGallery:'Bütün nailiyyətlər',achGalHint:'qalxana basın — təfərrüatlar və liderlər'});
Object.assign(I18N.en,{achTopT:'Top achievements',achT:'Achievements',achAll:'all time',achOf:(a,b)=>`${a} of ${b}`,achLv:['Locked','Bronze','Silver','Gold','Platinum'],
  achNew:'New achievement!',achNewTag:'NEW',achNext:(v,n,t)=>`${v} / ${n} to ${t}`,achMax:'Max level',achGot:'earned',
  achOwners:n=>`earned by ${n}`,achNobody:'nobody yet',achTop:'Leaders',achFeat:'in one game',achLevels:'Levels',achLocked:'not earned yet',
  achTimes:n=>`times: ${n}`,achFd:(n,a,l)=>`${n} — achievement “${a}”${l?`, ${l} level`:''}`,achGallery:'All achievements',achGalHint:'tap a shield for details and leaders'});

/* ---------- значки внутри щита (координаты щита 100×118, центр ~50,54) ---------- */
const ACH_STAR=(cx,cy,R,r)=>{ let s=''; for(let i=0;i<10;i++){ const a=Math.PI/5*i-Math.PI/2, q=i%2?r:R; s+=`${(cx+q*Math.cos(a)).toFixed(1)},${(cy+q*Math.sin(a)).toFixed(1)} `; } return s.trim(); };
const achTxt=(t,fs)=>`<text x="50" y="${54+fs*.36}" text-anchor="middle" font-size="${fs}" font-weight="900" font-family="Inter,system-ui,sans-serif" letter-spacing="-.5">${t}</text>`;
const ACH_G={
  bat:`<path class="s" d="M41 69 L66 38" stroke-width="9" stroke-linecap="round"/><path class="s" d="M33 79 L41 69" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="80" r="3.6"/><circle class="s" cx="66" cy="68" r="6" stroke-width="3.2"/>`,
  ball:`<circle class="s" cx="50" cy="54" r="17" stroke-width="4"/><path class="s" d="M39 42 Q46 54 39 66 M61 42 Q54 54 61 66" stroke-width="2.6" stroke-dasharray="3 2.4"/>`,
  bolt:`<polygon points="55,31 36,58 48,58 44,79 65,50 53,50 59,31"/>`,
  target:`<circle class="s" cx="50" cy="54" r="18" stroke-width="3.6"/><circle class="s" cx="50" cy="54" r="10.5" stroke-width="3.6"/><circle cx="50" cy="54" r="4"/>`,
  home:`<path class="s" d="M35 38 H65 V56 L50 72 L35 56 Z" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="51" r="4"/>`,
  double:`<circle class="s" cx="43" cy="48" r="11" stroke-width="3.4"/><circle cx="58" cy="62" r="12"/><path class="s hl2" d="M52 55 Q57 62 52 69 M64 55 Q59 62 64 69" stroke-width="2"/>`,
  flame:`<path d="M50 29 C57 41 67 46 65 61 C63 72 57 79 50 79 C42 79 35 72 35.5 62 C36 53 43 50 44 41 C48 47 49 52 52 54 C54.5 46 53.5 37 50 29 Z"/>`,
  crown:`<path d="M33 67 L30 40 L41.5 51 L50 34 L58.5 51 L70 40 L67 67 Z"/><rect x="33" y="70" width="34" height="5.5" rx="1.5"/>`,
  trophy:`<path d="M38 33 H62 V46 C62 55 57 60 50 60 C43 60 38 55 38 46 Z"/><path class="s" d="M38 37 H31 C31 46 35 50 39 50 M62 37 H69 C69 46 65 50 61 50" stroke-width="3.2"/><rect x="47" y="59" width="6" height="9"/><rect x="39" y="68" width="22" height="6" rx="1.5"/>`,
  jersey:`<path d="M40 33 L31 37 L27 50 L35 53 L36 79 H64 L65 53 L73 50 L69 37 L60 33 C57 39 43 39 40 33 Z"/>`,
  wall:`<g><rect x="29" y="37" width="13" height="9" rx="1"/><rect x="44" y="37" width="13" height="9" rx="1"/><rect x="59" y="37" width="12" height="9" rx="1"/><rect x="29" y="49" width="6" height="9" rx="1"/><rect x="37" y="49" width="13" height="9" rx="1"/><rect x="52" y="49" width="13" height="9" rx="1"/><rect x="67" y="49" width="4" height="9" rx="1"/><rect x="29" y="61" width="13" height="9" rx="1"/><rect x="44" y="61" width="13" height="9" rx="1"/><rect x="59" y="61" width="12" height="9" rx="1"/></g>`,
  eye:`<path class="s" d="M27 54 Q50 31 73 54 Q50 77 27 54 Z" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="54" r="8"/>`,
  star:`<polygon points="${ACH_STAR(50,55,21,9)}"/>`,
  check:`<circle class="s" cx="50" cy="54" r="18" stroke-width="4"/><path class="s" d="M41 54.5 L47.5 61 L60 47" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  cycle:`<path class="s" d="M66 47 A17 17 0 1 0 67 59" stroke-width="5" stroke-linecap="round"/><polygon points="61,40 72,43 68,54"/>`,
  up:`<path d="M50 31 L67 50 H57 V77 H43 V50 H33 Z"/>`,
  fence:`<path class="s" d="M28 78 V62 M38 78 V62 M48 78 V62 M58 78 V62 M68 78 V62 M72 78 V62" stroke-width="3.2" stroke-linecap="round"/><path class="s" d="M26 66 H74 M26 74 H74" stroke-width="2.6"/><path class="s" d="M30 58 Q46 22 66 36" stroke-width="2.6" stroke-dasharray="3 3"/><circle cx="68" cy="38" r="6.5"/>`,
  t3h:achTxt('3H',24),t100:achTxt('100',22),t2hr:achTxt('2HR',20),t5:achTxt('5',34),tk:achTxt('K',32),tops:achTxt('OPS',21),
};

/* ---------- список достижений ----------
   lv — пороги уровней (бронза, серебро, золото, платина); v — показатель из накопленной статистики.
   Без lv — «подвиг за одну игру»: один уровень, цвет tier, считается сколько раз. feed — показывать в ленте. */
const ACH_DEFS=[
  {id:'hits',g:'bat',lv:[1,10,25,50],v:s=>s.H,t:{ru:'Мастер биты',az:'Vuruş ustası',en:'Hit machine'},m:{ru:'Хиты',az:'Hitlər',en:'Hits'}},
  {id:'hr',g:'ball',lv:[1,3,7,15],v:s=>s.HR,t:{ru:'Дальнобойщик',az:'Uzaq vuruşçu',en:'Slugger'},m:{ru:'Хоум-раны',az:'Homeranlar',en:'Home runs'}},
  {id:'fence',g:'fence',lv:[1,3,7,15],v:s=>s.OW,t:{ru:'Через забор',az:'Hasardan o yana',en:'Over the fence'},m:{ru:'HR за забор',az:'Hasardan aşan HR',en:'HR over the fence'}},
  {id:'xbh',g:'bolt',lv:[3,10,20,40],v:s=>s.XBH,t:{ru:'Экстра-базы',az:'Ekstra bazalar',en:'Extra bases'},m:{ru:'Даблы, триплы и HR',az:'Dabl, tripl və HR',en:'Doubles, triples and HR'}},
  {id:'rbi',g:'target',lv:[5,15,35,70],v:s=>s.RBI,t:{ru:'Добытчик ранов',az:'Ran gətirən',en:'Run producer'},m:{ru:'RBI',az:'RBI',en:'RBI'}},
  {id:'runs',g:'home',lv:[5,15,35,70],v:s=>s.R,t:{ru:'Домой!',az:'Evə!',en:'Coming home'},m:{ru:'Раны',az:'Ranlar',en:'Runs scored'}},
  {id:'multi',g:'double',lv:[1,3,7,15],v:s=>s.MULTI,t:{ru:'Мульти-хит',az:'Multi-hit',en:'Multi-hit'},m:{ru:'Игры с 2+ хитами',az:'2+ hitli oyunlar',en:'Games with 2+ hits'}},
  {id:'streak',g:'flame',lv:[2,3,5,8],v:s=>s.STRK,t:{ru:'В огне',az:'Alovda',en:'On fire'},m:{ru:'Игр подряд с хитом',az:'Ardıcıl hitli oyun',en:'Straight games with a hit'}},
  {id:'mvp',g:'crown',lv:[1,2,4,8],v:s=>s.MVP,t:{ru:'Игрок матча',az:'Oyunun ən yaxşısı',en:'Player of the game'},m:{ru:'Лучший рейтинг в игре',az:'Oyunda ən yüksək reytinq',en:'Top rating in a game'}},
  {id:'wins',g:'trophy',lv:[1,3,7,15],v:s=>s.W,t:{ru:'Победитель',az:'Qalib',en:'Winner'},m:{ru:'Победы',az:'Qələbələr',en:'Wins'}},
  {id:'games',g:'jersey',lv:[1,5,10,20],v:s=>s.G,t:{ru:'Ветеран',az:'Veteran',en:'Veteran'},m:{ru:'Сыграно игр',az:'Oynanılan oyunlar',en:'Games played'}},
  {id:'wall',g:'wall',lv:[5,15,35,70],v:s=>s.DEF,t:{ru:'Стена',az:'Divar',en:'The Wall'},m:{ru:'Ауты в защите',az:'Müdafiədə autlar',en:'Outs on defense'}},
  {id:'eye',g:'eye',lv:[3,8,15,30],v:s=>s.BB,t:{ru:'Зоркий глаз',az:'İti göz',en:'Good eye'},m:{ru:'Уоки (BB)',az:'Uoklar (BB)',en:'Walks'}},
  {id:'three',g:'t3h',tier:2,feed:1,f:b=>b.H>=3,t:{ru:'Три хита',az:'Üç hit',en:'Three hits'},m:{ru:'3+ хита за игру',az:'Bir oyunda 3+ hit',en:'3+ hits in a game'}},
  {id:'clean',g:'check',tier:2,feed:1,f:b=>(b.PO||0)+(b.A||0)>=5&&!(b.E||0),t:{ru:'Надёжная перчатка',az:'Etibarlı əlcək',en:'Sure hands'},m:{ru:'5+ аутов в защите без ошибок',az:'Səhvsiz 5+ müdafiə autu',en:'5+ defensive outs, no errors'}},
  {id:'kmaster',g:'tk',tier:2,feed:1,f:b=>(b.PK||0)>=3,t:{ru:'Мастер страйк-аутов',az:'Strayk-aut ustası',en:'Strikeout artist'},m:{ru:'3+ страйк-аута на подаче',az:'Pitçer kimi 3+ strayk-aut',en:'3+ strikeouts pitching'}},
  {id:'rbi5',g:'t5',tier:3,feed:1,f:b=>b.RBI>=5,t:{ru:'Пять RBI',az:'Beş RBI',en:'Five RBI'},m:{ru:'5+ RBI за игру',az:'Bir oyunda 5+ RBI',en:'5+ RBI in a game'}},
  {id:'perfect',g:'t100',tier:3,f:b=>b.AB>=3&&b.H===b.AB,t:{ru:'Идеальная бита',az:'Mükəmməl vuruş',en:'Perfect at the plate'},m:{ru:'Хит в каждом выходе (от 3)',az:'Hər çıxışda hit (3+)',en:'A hit every at-bat (3+)'}},
  {id:'twohr',g:'t2hr',tier:3,f:b=>b.HR>=2,t:{ru:'Дубль хоум-ранов',az:'Qoşa homeran',en:'Two homers'},m:{ru:'2+ HR за игру',az:'Bir oyunda 2+ HR',en:'2+ HR in a game'}},
  {id:'star',g:'star',tier:3,f:b=>b.rating>=9,t:{ru:'Звёздная игра',az:'Ulduz oyun',en:'Star game'},m:{ru:'Рейтинг 9.0+',az:'Reytinq 9.0+',en:'Rating 9.0+'}},
  {id:'cycle',g:'cycle',tier:4,feed:1,f:b=>b['1B']&&b['2B']&&b['3B']&&b.HR,t:{ru:'Сайкл',az:'Dövrə',en:'Hit for the cycle'},m:{ru:'Сингл, дабл, трипл и HR в одной игре',az:'Bir oyunda sinql, dabl, tripl və HR',en:'Single, double, triple and HR in one game'}},
];
const ACH_BY=Object.fromEntries(ACH_DEFS.map(d=>[d.id,d]));
const achL=x=>x[LANG]||x.en;
const achLvName=i=>T('achLv')[i];

/* ---------- расчёт по игроку ---------- */
function achOf(p){
  const log=[...(p.logAll||p.log||[])].sort((a,b)=>a.game.date<b.game.date?-1:a.game.date>b.game.date?1:0);
  const key=log.length+'|'+(log.length?log[log.length-1].game.id:'');
  if(p._ach&&p._ach.key===key) return p._ach;
  const s={G:0,H:0,HR:0,OW:0,XBH:0,RBI:0,R:0,BB:0,W:0,DEF:0,MULTI:0,MVP:0,STRK:0,cur:0};
  const st={}, ev=[];
  for(const d of ACH_DEFS) st[d.id]={level:0,value:0,count:0,dates:[]};
  for(const {game:g,b} of log){
    s.G++; s.H+=b.H||0; s.HR+=b.HR||0; s.OW+=b.OW||0; s.XBH+=(b['2B']||0)+(b['3B']||0)+(b.HR||0); s.RBI+=b.RBI||0; s.R+=b.R||0; s.BB+=b.BB||0;
    s.DEF+=(b.PO||0)+(b.A||0); if(g.winner&&g.winner===b.team) s.W++; if((b.H||0)>=2) s.MULTI++; if(g.mvp===b) s.MVP++;
    s.cur=(b.H||0)>0?s.cur+1:0; s.STRK=Math.max(s.STRK,s.cur);
    for(const d of ACH_DEFS){ const x=st[d.id];
      if(d.lv){ x.value=d.v(s); let L=0; while(L<4&&x.value>=d.lv[L]) L++;
        if(L>x.level){ for(let k=x.level+1;k<=L;k++) x.dates[k]=g.date; x.level=L; ev.push({g,p,id:d.id,level:L}); } }
      else if(d.f(b,g)){ x.count++; x.value=x.count; x.dates.push(g.date); if(x.count===1){ x.level=1; ev.push({g,p,id:d.id,level:1}); } }
    }
  }
  return p._ach={key,st,ev,last:log.length?log[log.length-1].game.date:null};
}
const achTier=(d,x)=>d.lv?x.level:(x.level?d.tier:0);

/* ---------- SVG-щит ---------- */
const ACH_SH='M50 3 L93 16 V56 C93 84 74 103 50 115 C26 103 7 84 7 56 V16 Z';
const ACH_IN='M50 11 L85 22 V56 C85 79 70 95 50 106 C30 95 15 79 15 56 V22 Z';
function achDefs(){
  if(document.getElementById('ach-defs')) return;
  const C=[ // [обод светлый, обод тёмный, поле светлое, поле тёмное]
    ['#aab1bb','#5f6772','#bcc2cb','#858d99'],['#f6c894','#6e3612','#eaa86c','#a35a27'],['#ffffff','#717f92','#f1f4f8','#a4afbe'],
    ['#fff3b8','#9a5a06','#ffdb6a','#df9414'],['#f0fcff','#5640c4','#bff4ff','#9a7bff']];
  let h='';
  C.forEach((c,i)=>{ h+=`<linearGradient id="achO${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`;
    h+=i===4?`<linearGradient id="achI4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3f6ff"/><stop offset=".5" stop-color="#d4c2ff"/><stop offset="1" stop-color="#8eead6"/></linearGradient>`
      :`<linearGradient id="achI${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>`; });
  h+=`<linearGradient id="achShine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="achClip" clipPathUnits="userSpaceOnUse"><path d="${ACH_IN}"/></clipPath>`;
  const d=document.createElement('div'); d.id='ach-defs'; d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML=`<svg width="0" height="0" aria-hidden="true"><defs>${h}</defs></svg>`; document.body.appendChild(d);
}
let achN=0;
function achSvg(glyph,tier,stars){
  achDefs(); const dl=((achN++*1.37)%6).toFixed(2), g=ACH_G[glyph]||'';
  let st='';
  if(stars) for(let i=0;i<4;i++){ const on=i<stars; st+=`<polygon class="ash-st ${on?'on':''}" style="--i:${i}" points="${ACH_STAR(35+i*10,94.5,5.2,2.2)}"/>`; }
  return `<svg class="ash t${tier}" viewBox="0 0 100 118" aria-hidden="true"><path d="${ACH_SH}" fill="url(#achO${tier})"/><path class="ash-in" d="${ACH_IN}" fill="url(#achI${tier})"/>
    <path d="${ACH_IN}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2" transform="translate(0 1)"/>
    <g clip-path="url(#achClip)"><polygon class="ash-shine" style="animation-delay:${dl}s" points="-40,-10 -14,-10 -34,130 -60,130" fill="url(#achShine)"/></g>
    <g class="ash-g"><g class="ash-hl" transform="translate(0 1.4)">${g}</g><g class="ash-gl">${g}</g></g>${st}</svg>`;
}
const ACH_LOCK=`<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7.5" rx="1.6"/><path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;

/* ---------- карточка одного достижения ---------- */
function achItem(d,x,pid,isNew){
  const tier=achTier(d,x), off=!tier;
  let sub, bar='';
  if(d.lv){ const nx=x.level<4?d.lv[x.level]:null;
    sub=off?T('achLocked'):achLvName(x.level);
    if(nx!=null){ const prev=x.level?d.lv[x.level-1]:0, pc=Math.max(0,Math.min(1,(x.value-prev)/(nx-prev)));
      bar=`<span class="ach-bar" title="${esc(T('achNext')(x.value,nx,achLvName(x.level+1)))}"><i style="width:${(pc*100).toFixed(0)}%"></i></span><span class="ach-pg">${x.value} / ${nx}</span>`; }
    else bar=`<span class="ach-pg max">★ ${T('achMax')}</span>`; }
  else sub=off?achL(d.m):achL(d.m);
  return `<button type="button" class="ach ${off?'off':''} ${isNew?'pend':''}" data-ach="${d.id}" onclick="achOpen(${pid?`'${pid}'`:'null'},'${d.id}')">
    <span class="ach-sh">${achSvg(d.g,tier,d.lv?x.level:0)}${!d.lv&&x.count>1?`<i class="ach-n">×${x.count}</i>`:''}${off?`<i class="ach-lock">${ACH_LOCK}</i>`:''}${isNew?`<i class="ach-new">${T('achNewTag')}</i>`:''}</span>
    <b class="ach-t">${esc(achL(d.t))}</b><span class="ach-s">${esc(sub)}</span>${bar}</button>`;
}

/* ---------- витрина игрока ---------- */
function achSeen(){ try{ return JSON.parse(localStorage.getItem('sb.ach.seen')||'{}'); }catch(e){ return {}; } }
function achBlock(p){
  if(!p||!(p.logAll||p.log||[]).length) return '';
  const A=achOf(p), seen=achSeen(), mine=seen[p.id]||{}, upd={};
  const list=ACH_DEFS.map(d=>({d,x:A.st[d.id]})).map(o=>({...o,tier:achTier(o.d,o.x)}));
  const got=list.filter(o=>o.tier).length;
  list.sort((a,b)=>(b.tier>0)-(a.tier>0)||b.tier-a.tier||(a.tier?0:prog(b)-prog(a)));
  function prog(o){ const d=o.d,x=o.x; return d.lv?x.value/d.lv[0]:0; }
  let h=`<div class="section-title"><h2>${T('achT')}</h2><span class="hint">${T('achOf')(got,ACH_DEFS.length)} · ${T('achAll')}</span></div><div class="card ach-grid">`;
  for(const {d,x} of list){
    const date=d.lv?x.dates[x.level]:x.dates[0];
    const isNew=x.level>0&&date&&date===A.last&&(mine[d.id]||0)<x.level;
    upd[d.id]=x.level; h+=achItem(d,x,p.id,isNew);
  }
  try{ seen[p.id]={...mine,...upd}; localStorage.setItem('sb.ach.seen',JSON.stringify(seen)); }catch(e){}
  setTimeout(achWire,0);
  return h+'</div>';
}

/* ---------- галерея на «Рекордах» ---------- */
function achGallery(){
  const ps=Object.values(S.players).filter(p=>(p.logAll||[]).length);
  let h=`<div class="section-title"><h2>${T('achGallery')}</h2><span class="hint">${T('achGalHint')}</span></div><div class="card ach-gal">`;
  for(const d of ACH_DEFS){
    const own=ps.map(p=>({p,x:achOf(p).st[d.id]})).filter(o=>o.x.level).sort((a,b)=>achTier(d,b.x)-achTier(d,a.x)||b.x.value-a.x.value);
    const best=own.length?own[0].x:{level:0,value:0,count:0,dates:[]}, tier=achTier(d,best);
    h+=`<button type="button" class="ach-gi ${tier?'':'off'}" onclick="achOpen(null,'${d.id}')"><span class="ach-sh">${achSvg(d.g,tier,d.lv?best.level:0)}</span>
      <span class="ach-gt"><b>${esc(achL(d.t))}</b><span>${esc(achL(d.m))}${d.lv?'':` · ${T('achFeat')}`}</span>
      <span class="ach-own">${own.length?own.slice(0,6).map(o=>`<span class="ach-av t${achTier(d,o.x)}">${av(o.p)}</span>`).join('')+(own.length>6?`<i>+${own.length-6}</i>`:''):`<em>${T('achNobody')}</em>`}</span></span></button>`;
  }
  setTimeout(achWire,0);
  return h+'</div>';
}

/* ---------- щит для наград сезона ---------- */
const ACH_AW={'★':'crown','OPS':'tops','HR':'ball','RBI':'target','✋':'wall','G':'jersey','W':'trophy','↑':'up'};
window.achAward=ic=>`<span class="aw-ic aw-sh">${achSvg(ACH_AW[ic]||'star',3,0)}</span>`;
window.achMini=(id,level)=>{ const d=ACH_BY[id]; return d?`<span class="ach-mini">${achSvg(d.g,d.lv?level:d.tier,0)}</span>`:''; };

/* ---------- подробности ---------- */
function achOpen(pid,id){
  const d=ACH_BY[id]; if(!d) return;
  const p=pid&&S.players[pid], x=p?achOf(p).st[id]:null, tier=x?achTier(d,x):(d.lv?4:d.tier);
  let body=`<div class="ach-big ${x&&!tier?'off':''}"><span class="ach-sh">${achSvg(d.g,tier,d.lv?(x?x.level:4):0)}</span>
    <div><b>${esc(achL(d.t))}</b><span>${esc(achL(d.m))}${d.lv?'':` · ${T('achFeat')}`}</span>${p?`<em>${esc(pname(p))} · ${x.level?(d.lv?achLvName(x.level):T('achTimes')(x.count)):T('achLocked')}</em>`:''}</div></div>`;
  if(d.lv){
    body+=`<div class="ach-lvls"><h4>${T('achLevels')}</h4>`+d.lv.map((n,i)=>{ const L=i+1, ok=x&&x.level>=L;
      return `<div class="ach-lv ${ok?'ok':''}">${achMini(id,L)}<b>${achLvName(L)}</b><span>${esc(achL(d.m))}: ${n}</span><i>${ok?`✓ ${fmtDate(x.dates[L],{day:'numeric',month:'short'})}`:x?`${x.value} / ${n}`:''}</i></div>`; }).join('')+'</div>';
  } else if(x&&x.count){
    body+=`<div class="ach-lvls"><h4>${T('achGot')}</h4><p class="ach-dates">${x.dates.map(dt=>fmtDate(dt,{day:'numeric',month:'short'})).join(' · ')}</p></div>`;
  }
  const ps=Object.values(S.players).filter(q=>(q.logAll||[]).length).map(q=>({q,y:achOf(q).st[id]})).filter(o=>o.y.value>0)
    .sort((a,b)=>b.y.value-a.y.value).slice(0,6);
  body+=`<div class="ach-lvls"><h4>${T('achTop')}</h4>${ps.length?ps.map((o,i)=>`<a class="ach-ld ${p&&o.q.id===p.id?'me':''}" href="#player-${o.q.id}" onclick="this.closest('.modal').remove()"><span class="n">${i+1}</span>${achMini(id,d.lv?o.y.level:1)}${av(o.q)}<span class="nm">${esc(pname(o.q))}</span><b>${o.y.value}</b></a>`).join(''):`<p class="muted">${T('achNobody')}</p>`}</div>`;
  const m=document.createElement('div'); m.className='modal ach-modal';
  m.innerHTML=`<div class="sheet"><div class="sh-h"><b>${T('achT')}</b><button class="x" onclick="this.closest('.modal').remove()">×</button></div>${body}</div>`;
  m.onclick=e=>{ if(e.target===m) m.remove(); }; document.body.appendChild(m);
  achTilt(m);
}
window.achOpen=achOpen;
window.addEventListener('hashchange',()=>document.querySelectorAll('.ach-modal').forEach(m=>m.remove()));

/* ---------- живость: наклон за курсором, открытие новых при прокрутке ---------- */
const achRM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function achTilt(root){
  if(!matchMedia('(hover: hover) and (pointer: fine)').matches||achRM()) return;
  root.querySelectorAll('.ach-sh:not([data-tl])').forEach(el=>{ el.dataset.tl=1; const host=el.closest('button')||el;
    host.addEventListener('pointermove',e=>{ const r=el.getBoundingClientRect(), dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(420px) rotateY(${(dx*26).toFixed(1)}deg) rotateX(${(-dy*20).toFixed(1)}deg) translateY(-3px) scale(1.07)`; });
    host.addEventListener('pointerleave',()=>{ el.style.transform=''; }); });
}
function achBurst(el){
  const cols=['#ffd23f','#ff6b6b','#4dabf7','#51cf66','#cc5de8','#fff'];
  for(let i=0;i<22;i++){ const c=document.createElement('i'); c.className='ach-cf';
    const a=Math.random()*Math.PI*2, r=46+Math.random()*52;
    c.style.cssText=`--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r-20).toFixed(0)}px;--r:${(Math.random()*540-270).toFixed(0)}deg;background:${cols[i%cols.length]};animation-delay:${(Math.random()*.15).toFixed(2)}s`;
    el.appendChild(c); setTimeout(()=>c.remove(),1700); }
}
let achIO=null;
function achWire(){
  achTilt(document);
  const pend=[...document.querySelectorAll('.ach.pend')]; if(!pend.length) return;
  const go=(el,i)=>setTimeout(()=>{ el.classList.remove('pend'); el.classList.add('new'); if(!achRM()) achBurst(el.querySelector('.ach-sh'));
    if(i===0) toast(`🏆 ${T('achNew')} ${el.querySelector('.ach-t').textContent}`); },250+i*420);
  if(!('IntersectionObserver' in window)){ pend.forEach(go); return; }
  if(achIO) achIO.disconnect();
  let k=0; achIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ achIO.unobserve(e.target); go(e.target,k++); } }),{threshold:.6});
  pend.forEach(el=>achIO.observe(el));
}

/* ---------- для ленты событий: новые уровни по играм ---------- */
window.achFeed=function(){
  const out=[];
  for(const p of Object.values(S.players)){ if(!(p.logAll||[]).length) continue;
    for(const e of achOf(p).ev){ const d=ACH_BY[e.id];
      if(d.lv?e.level<2:!d.feed) continue;
      out.push({g:e.g,pid:p.id,id:e.id,level:e.level,w:d.lv?(e.level>=4?1.5:e.level===3?3.5:7):(d.tier>=4?1.5:6),
        txt:achMini(e.id,e.level)+T('achFd')(esc(pname(p)),esc(achL(d.t)),d.lv?achLvName(e.level):'')}); } }
  return out;
};
window.achBlock=achBlock; window.achGallery=achGallery;
/* ---------- главные достижения — в шапке профиля (15.12.2026) ---------- */
window.achTop=function(p){
  if(!p||!(p.logAll||[]).length) return '';
  const A=achOf(p), L=ACH_DEFS.map(d=>({d,x:A.st[d.id],t:achTier(d,A.st[d.id])})).filter(o=>o.t);
  if(!L.length) return '';
  const score=o=>o.t*10+(o.d.lv?0:3)+(o.d.id==='fence'?25:0)+(o.d.id==='cycle'?20:0); // «Через забор» и «Сайкл» — всегда первыми
  const top=L.sort((a,b)=>score(b)-score(a)).slice(0,5);
  setTimeout(()=>achTilt(document),0);
  return `<div class="ach-top"><span class="ach-top-l">★ ${T('achTopT')}</span><div class="ach-top-r">${top.map((o,i)=>`<button type="button" class="ach-tp t${o.t}${o.d.id==='fence'?' ow':''}" style="--i:${i}" onclick="achOpen('${p.id}','${o.d.id}')" title="${esc(achL(o.d.t))}">
    <span class="ach-sh">${achSvg(o.d.g,o.t,o.d.lv?o.x.level:0)}</span><span class="ach-tp-t"><b>${esc(achL(o.d.t))}</b><i>${o.d.lv?achLvName(o.x.level):(o.x.count>1?'×'+o.x.count:achLvName(o.t))}</i></span></button>`).join('')}
    ${L.length>top.length?`<a class="ach-more" href="javascript:void 0" onclick="const g=document.querySelector('.ach-grid');g&&g.scrollIntoView({behavior:'smooth',block:'center'})">+${L.length-top.length}</a>`:''}</div></div>`;
};
