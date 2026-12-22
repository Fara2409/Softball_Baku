/* Push-уведомления (22.12.2026): «Завтра игра — ты идёшь?», «Составы опубликованы», «Эфир начался», «Новое достижение!».
   Каждый тип включается отдельно. Подписка хранится в Supabase (push_subs) через Edge Function push — ключи VAPID там же.
   iPhone/iPad: только если сайт установлен на экран «Домой» (iOS 16.4+). Android / компьютер — прямо в браузере.
   Где включить: меню → «🔔 Уведомления», страница «Мой профиль», полоска на главной (можно скрыть).
   Админ: в админке карточка «📣 Уведомления» — разослать новые достижения после игры и своё сообщение всем. */
(function(){
  'use strict';
  const L={
    ru:{puNav:'Уведомления',puNavD:'игра, составы, эфир, достижения',puT:'🔔 Уведомления',puSub:'Сообщим о главном — без спама. Каждый тип можно выключить.',
      puOn:'Включить уведомления',puOff:'Выключить все',puTest:'Прислать тестовое',puTestOk:'Отправили — проверь уведомления',puSaved:'Сохранено',
      puGame:'Завтра игра — ты идёшь?',puGameD:'накануне в 18:00, если ты ещё не отметился',puLineup:'Составы опубликованы',puLineupD:'в какой ты команде и на какой позиции',
      puLive:'Эфир начался',puLiveD:'когда игра пошла в прямой эфир',puAch:'Новое достижение!',puAchD:'когда после игры у тебя открылась награда',
      puNo:'Этот браузер не поддерживает уведомления. Попробуй Chrome или Safari.',puIos:'На iPhone уведомления работают, только если сайт добавлен на экран «Домой» (iOS 16.4 и новее). Добавь иконку и открой сайт с неё.',puIosBtn:'Как добавить на экран',
      puDenied:'Уведомления запрещены в настройках браузера. Разреши их для softball.az в настройках сайта (значок 🔒 в адресной строке) или в настройках телефона, потом вернись сюда.',
      puErr:'Не получилось включить уведомления',puNoFn:'Уведомления ещё не настроены на сервере',puIsOn:'Уведомления включены',puIsOff:'Уведомления выключены',puAchLogin:'Достижения приходят, если ты вошёл на сайт как игрок',
      puBar:'Включи уведомления — узнаешь о составах, эфире и своих наградах',puBarGo:'Включить',
      puAdm:'📣 Уведомления',puAdmAch:g=>`Разослать новые достижения за игру ${g}`,puAdmAchN:n=>`${n} игроков с новыми наградами`,puAdmNone:'В последней игре новых достижений нет',puAdmSent:(s,g)=>`Отправлено: ${s}${g?`, удалено старых подписок: ${g}`:''}`,puAdmSkip:'Уже отправляли за эту игру',
      puAdmMsg:'Сообщение всем подписчикам',puAdmTitle:'Заголовок',puAdmBody:'Текст',puAdmSend:'Отправить всем',puAdmConfirm:'Отправить это уведомление всем подписчикам?',puAdmHint:'Приходит всем, у кого включено «Завтра игра». Например: «Игра отменена из-за дождя».'},
    az:{puNav:'Bildirişlər',puNavD:'oyun, heyətlər, yayım, nailiyyətlər',puT:'🔔 Bildirişlər',puSub:'Yalnız vacib şeylər — spam yoxdur. Hər növü ayrıca söndürmək olar.',
      puOn:'Bildirişləri aç',puOff:'Hamısını söndür',puTest:'Test bildirişi göndər',puTestOk:'Göndərdik — bildirişlərə bax',puSaved:'Yadda saxlandı',
      puGame:'Sabah oyun — gəlirsən?',puGameD:'bir gün əvvəl saat 18:00-da, hələ qeyd etməmisənsə',puLineup:'Heyətlər açıqlandı',puLineupD:'hansı komandada və hansı mövqedəsən',
      puLive:'Canlı yayım başladı',puLiveD:'oyun canlı yayıma çıxanda',puAch:'Yeni nailiyyət!',puAchD:'oyundan sonra yeni mükafat açılanda',
      puNo:'Bu brauzer bildirişləri dəstəkləmir. Chrome və ya Safari ilə yoxla.',puIos:'iPhone-da bildirişlər yalnız sayt «Əsas ekrana» əlavə olunanda işləyir (iOS 16.4 və yeni). İkonu əlavə et və saytı ondan aç.',puIosBtn:'Ekrana necə əlavə etmək',
      puDenied:'Bildirişlər brauzer ayarlarında qadağandır. softball.az üçün sayt ayarlarında (ünvan sətrində 🔒) və ya telefon ayarlarında icazə ver, sonra bura qayıt.',
      puErr:'Bildirişləri açmaq alınmadı',puNoFn:'Bildirişlər serverdə hələ qurulmayıb',puIsOn:'Bildirişlər açıqdır',puIsOff:'Bildirişlər söndürülüb',puAchLogin:'Nailiyyətlər sayta oyunçu kimi daxil olanda gəlir',
      puBar:'Bildirişləri aç — heyətlər, yayım və mükafatların barədə xəbər tut',puBarGo:'Aç',
      puAdm:'📣 Bildirişlər',puAdmAch:g=>`${g} oyununun yeni nailiyyətlərini göndər`,puAdmAchN:n=>`yeni mükafatlı ${n} oyunçu`,puAdmNone:'Son oyunda yeni nailiyyət yoxdur',puAdmSent:(s,g)=>`Göndərildi: ${s}${g?`, köhnə abunə silindi: ${g}`:''}`,puAdmSkip:'Bu oyun üçün artıq göndərilib',
      puAdmMsg:'Bütün abunəçilərə mesaj',puAdmTitle:'Başlıq',puAdmBody:'Mətn',puAdmSend:'Hamıya göndər',puAdmConfirm:'Bu bildiriş bütün abunəçilərə göndərilsin?',puAdmHint:'«Sabah oyun» açıq olan hər kəsə gedir. Məsələn: «Yağışa görə oyun ləğv olundu».'},
    en:{puNav:'Notifications',puNavD:'games, lineups, live, achievements',puT:'🔔 Notifications',puSub:'Only what matters — no spam. Each type can be turned off.',
      puOn:'Turn on notifications',puOff:'Turn all off',puTest:'Send a test',puTestOk:'Sent — check your notifications',puSaved:'Saved',
      puGame:'Game tomorrow — coming?',puGameD:'the day before at 18:00, if you haven’t answered yet',puLineup:'Lineups are out',puLineupD:'which team and position you’re playing',
      puLive:'We’re live',puLiveD:'when the game starts streaming',puAch:'New achievement!',puAchD:'when you unlock an award after a game',
      puNo:'This browser doesn’t support notifications. Try Chrome or Safari.',puIos:'On iPhone, notifications work only when the site is added to the Home Screen (iOS 16.4+). Add the icon and open the site from it.',puIosBtn:'How to add it',
      puDenied:'Notifications are blocked in your browser settings. Allow them for softball.az in the site settings (🔒 in the address bar) or in your phone settings, then come back.',
      puErr:'Couldn’t turn on notifications',puNoFn:'Notifications aren’t set up on the server yet',puIsOn:'Notifications are on',puIsOff:'Notifications are off',puAchLogin:'Achievements arrive when you’re signed in as a player',
      puBar:'Turn on notifications — lineups, live games and your awards',puBarGo:'Turn on',
      puAdm:'📣 Notifications',puAdmAch:g=>`Send new achievements for the ${g} game`,puAdmAchN:n=>`${n} players with new awards`,puAdmNone:'No new achievements in the last game',puAdmSent:(s,g)=>`Sent: ${s}${g?`, stale subscriptions removed: ${g}`:''}`,puAdmSkip:'Already sent for this game',
      puAdmMsg:'Message to all subscribers',puAdmTitle:'Title',puAdmBody:'Text',puAdmSend:'Send to all',puAdmConfirm:'Send this notification to all subscribers?',puAdmHint:'Goes to everyone with “Game tomorrow” on. E.g. “Game cancelled due to rain”.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const TYPES=[['game','puGame','puGameD','⚾'],['lineup','puLineup','puLineupD','📋'],['live','puLive','puLiveD','🔴'],['ach','puAch','puAchD','🏅']];
  const ok=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
  const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const ls=(k,v)=>{ try{ if(v===undefined) return JSON.parse(localStorage.getItem(k)||'null'); localStorage.setItem(k,JSON.stringify(v)); }catch(e){ return null; } };
  const ctx=()=>{ try{ return CL.ctx(); }catch(e){ return null; } };
  const sb=()=>{ const c=ctx(); return c&&c.C&&c.C.sb; };
  const ICO=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/></svg>`;

  let reg=null;
  const ready=(async()=>{ if(!('serviceWorker' in navigator)) return null;
    try{ reg=await navigator.serviceWorker.register('sw.js',{scope:'./'}); return reg; }catch(e){ console.warn('[push] sw',e); return null; } })();
  if('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message',e=>{ if(e.data&&e.data.nav){ const u=new URL(e.data.nav); location.hash=u.hash; } });

  async function call(body){ const s=sb(); if(!s) throw new Error('no supabase');
    const {data,error}=await s.functions.invoke('push',{body}); if(error){ let m=''; try{ m=(await error.context.json()).error||''; }catch(e){} throw new Error(m||error.message); } if(data&&data.error) throw new Error(data.error); return data; }
  const b64=s=>{ const p='='.repeat((4-s.length%4)%4), r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/')); return Uint8Array.from(r,c=>c.charCodeAt(0)); };
  async function current(){ const r=await ready; if(!r||!ok()) return null; try{ return await r.pushManager.getSubscription(); }catch(e){ return null; } }

  const P={sub:null,prefs:ls('sb.push.prefs')||{game:true,lineup:true,live:true,ach:true},busy:false};
  async function subscribe(){
    const perm=await Notification.requestPermission(); if(perm!=='granted'){ draw(); return; }
    const r=await ready; if(!r) throw new Error('sw');
    const {key}=await call({action:'key'});
    let s=await r.pushManager.getSubscription();
    if(!s) s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(key)});
    const res=await call({action:'subscribe',sub:s.toJSON(),prefs:P.prefs,lang:LANG});
    P.sub=s; if(res&&res.prefs){ P.prefs=res.prefs; ls('sb.push.prefs',P.prefs); }
  }
  async function unsubscribe(){ const s=await current(); if(s){ try{ await call({action:'unsubscribe',endpoint:s.endpoint}); }catch(e){} try{ await s.unsubscribe(); }catch(e){} } P.sub=null; }

  /* ---------- окно настроек ---------- */
  function body(){
    if(ios()&&!standalone()) return `<p class="cl-p">${T('puIos')}</p><div class="pu-acts"><button class="btn pri" onclick="CL.close();openInstall&&openInstall('ios')">📲 ${T('puIosBtn')}</button></div>`;
    if(!ok()) return `<p class="cl-p">${T('puNo')}</p>`;
    if(Notification.permission==='denied') return `<p class="cl-p">${T('puDenied')}</p>`;
    const on=!!P.sub, logged=!!(ctx()&&ctx().C&&ctx().C.profile&&ctx().C.profile.player_id);
    return `<p class="cl-p">${T('puSub')}</p>
      <div class="pu-list ${on?'':'off'}">${TYPES.map(([k,t,d,ic])=>`<label class="pu-row"><span class="pu-ic">${ic}</span><span class="pu-tx"><b>${T(t)}</b><i>${T(d)}${k==='ach'&&!logged?` · ${T('puAchLogin')}`:''}</i></span>
        <input type="checkbox" class="pu-sw" ${P.prefs[k]!==false?'checked':''} ${on?'':'disabled'} onchange="PUSH.pref('${k}',this.checked)"></label>`).join('')}</div>
      <div class="pu-acts">${on?`<button class="btn" onclick="PUSH.test()">🧪 ${T('puTest')}</button><button class="btn" onclick="PUSH.off()">${T('puOff')}</button>`:`<button class="btn pri pu-big" onclick="PUSH.on()">🔔 ${T('puOn')}</button>`}</div>
      <div class="pu-st ${on?'on':''}">${on?'● '+T('puIsOn'):'○ '+T('puIsOff')}</div>`;
  }
  function draw(){ const el=document.getElementById('pu-body'); if(el) el.innerHTML=body(); drawMe(); drawBar(); }
  async function open(){ const c=ctx(); if(!c) return;
    P.sub=await current();
    c.openModal(c.sheetHead(T('puT'))+`<div id="pu-body" class="pu">${body()}</div>`);
    if(P.sub) try{ const r=await call({action:'status',endpoint:P.sub.endpoint}); if(r&&r.found&&r.prefs){ P.prefs=r.prefs; ls('sb.push.prefs',P.prefs); } else if(r&&r.found===false) await call({action:'subscribe',sub:P.sub.toJSON(),prefs:P.prefs,lang:LANG}); draw(); }catch(e){} }
  const busy=async f=>{ if(P.busy) return; P.busy=true; try{ await f(); }catch(e){ console.warn('[push]',e); toast((/push_config|not found|404|Failed to send/i.test(String(e&&e.message))?T('puNoFn'):T('puErr')+(e&&e.message?': '+String(e.message).slice(0,120):''))); } P.busy=false; draw(); };
  window.PUSH={ok:()=>ok()||ios(),ico:ICO,open,
    on:()=>busy(async()=>{ await subscribe(); if(P.sub) toast(T('puIsOn')); }),
    off:()=>busy(async()=>{ await unsubscribe(); toast(T('puIsOff')); }),
    pref:(k,v)=>busy(async()=>{ P.prefs={...P.prefs,[k]:v}; ls('sb.push.prefs',P.prefs); const s=await current(); if(s) await call({action:'prefs',endpoint:s.endpoint,prefs:P.prefs,lang:LANG}); toast(T('puSaved')); }),
    test:()=>busy(async()=>{ const s=await current(); if(s){ await call({action:'test',endpoint:s.endpoint}); toast(T('puTestOk')); } })};

  /* ---------- «Мой профиль»: карточка; главная: полоска-приглашение ---------- */
  function drawMe(){ if(!/^#me\b/.test(location.hash)) return; const a=document.getElementById('app'); if(!a||!a.querySelector('.me-head')||!PUSH.ok()) return;
    let el=a.querySelector('.pu-me'); if(!el){ el=document.createElement('div'); el.className='card pu-me'; a.querySelector('.me-head').after(el); }
    el.innerHTML=`<span class="pu-me-ic">${ICO}</span><span class="pu-me-tx"><b>${T('puNav')}</b><i>${P.sub?'● '+T('puIsOn'):T('puNavD')}</i></span><button class="btn sm ${P.sub?'':'pri'}" onclick="PUSH.open()">${P.sub?'⚙':T('puBarGo')}</button>`; }
  function drawBar(){ const a=document.getElementById('app'); if(!a) return; const h=(location.hash||'').slice(1).split('-')[0];
    const show=(!h||h==='home'||h==='rating')&&PUSH.ok()&&!P.sub&&!ls('sb.push.hide')&&!(ok()&&Notification.permission==='denied')&&ctx()&&ctx().C&&ctx().C.user;
    let el=a.querySelector('.pu-bar'); if(!show){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('div'); el.className='pu-bar'; const wr=a.querySelector('.wr-ban'), md=a.querySelector('.md-box'), after=a.querySelector('.cd-box')||a.querySelector('.gl-hero-box'); if(wr) wr.after(el); else if(md) md.before(el); else if(after) after.after(el); else a.prepend(el); }
    el.innerHTML=`<span class="pu-bar-ic">${ICO}</span><span class="pu-bar-tx">${T('puBar')}</span><button class="btn sm pri" onclick="PUSH.open()">${T('puBarGo')}</button><button class="pu-bar-x" aria-label="✕" onclick="localStorage.setItem('sb.push.hide','true');this.parentNode.remove()">✕</button>`; }

  /* ---------- админка ---------- */
  function lastGame(){ return [...S.games].filter(g=>g.stats).sort((a,b)=>a.date<b.date?1:-1)[0]; }
  function achItems(g){ const items=[]; if(!g||typeof achOf!=='function') return items;
    for(const p of Object.values(S.players)){ let A; try{ A=achOf(p); }catch(e){ continue; }
      for(const e of A.ev) if(e.g===g||e.g.id===g.id){ const d=ACH_BY[e.id]; if(!d) continue;
        const lv=d.lv?` · ${['','I','II','III','IV'][e.level]}`:''; items.push({player_id:p.id,text:{ru:(d.t.ru||d.t.en)+lv,az:(d.t.az||d.t.en)+lv,en:d.t.en+lv}}); } }
    return items; }
  function drawAdm(){ if(!/^#admin\b/.test(location.hash)) return; const host=document.getElementById('adm-media')||document.getElementById('adm-live'); if(!host) return;
    let el=document.getElementById('adm-push'); if(!el){ el=document.createElement('div'); el.id='adm-push'; host.after(el); }
    const g=lastGame(), items=achItems(g), n=new Set(items.map(i=>i.player_id)).size, gd=g?fmtDate(g.date,{day:'numeric',month:'long'}):'';
    el.innerHTML=`<div class="card adm-live pu-adm"><b>${T('puAdm')}</b>
      <div class="adm-live-row">${n?`<button class="btn sm pri" onclick="PUSH.admAch()">🏅 ${T('puAdmAch')(gd)}</button><span class="muted">${T('puAdmAchN')(n)}</span>`:`<span class="muted">${T('puAdmNone')}</span>`}</div>
      <label class="adm-vlab">${T('puAdmMsg')}<input id="pu-t" maxlength="80" placeholder="${T('puAdmTitle')}"></label>
      <textarea id="pu-b" maxlength="240" rows="2" placeholder="${T('puAdmBody')}"></textarea>
      <p class="cl-p muted">${T('puAdmHint')}</p><div class="adm-live-row"><button class="btn sm" onclick="PUSH.admMsg()">📣 ${T('puAdmSend')}</button></div></div>`; }
  PUSH.admAch=()=>busy(async()=>{ const g=lastGame(); const r=await call({action:'ach',game:g.id,items:achItems(g)}); toast(r.skipped?T('puAdmSkip'):T('puAdmSent')(r.sent||0,r.gone||0)); });
  PUSH.admMsg=()=>{ const t=(document.getElementById('pu-t')||{}).value||'', b=(document.getElementById('pu-b')||{}).value||''; if(!t.trim()) return;
    if(!confirm(T('puAdmConfirm'))) return;
    busy(async()=>{ const r=await call({action:'broadcast',title:t.trim(),body:b.trim()}); toast(T('puAdmSent')(r.sent||0,r.gone||0)); document.getElementById('pu-t').value=''; document.getElementById('pu-b').value=''; }); };

  const _route=route; route=function(){ _route(); setTimeout(()=>{ try{ drawMe(); drawBar(); drawAdm(); }catch(e){ console.warn('[push]',e); } },350); };
  ready.then(async()=>{ P.sub=await current(); setTimeout(()=>{ try{ drawMe(); drawBar(); drawAdm(); }catch(e){} },1500); });
  // при входе на сайт привязываем уже существующую подписку к игроку (чтобы приходили личные составы и награды)
  let linked=false; setInterval(async()=>{ if(linked) return; const c=ctx(); if(!c||!c.C||!c.C.profile||!c.C.profile.player_id) return; linked=true;
    const s=await current(); if(s) try{ await call({action:'prefs',endpoint:s.endpoint,prefs:P.prefs,lang:LANG}); }catch(e){} drawBar(); },3000);
})();
