/* Разбор рейтинга игрока за игру по эпизодам (16.11.2026).
   Нажатие на рейтинг в «Все игры» на странице игрока или в таблице команды на странице игры →
   окно: старт BASE, каждый эпизод с участием игрока (бита, ран, защита, ошибки, подача) с изменением рейтинга
   и нарастающим итогом, кнопка ▶ — встроенный плеер (тот же, что у протокола: a.hl[data-yt] внутри .hls).
   Очки считаются по тем же весам W, что и ratingParts() в app.js; сумма сходится с итогом box
   (в plays для этого есть поля po, a, fpo, rbi, pk, pbb, ofb — см. tools/enrich_plays.py). */
(function(){
  Object.assign(I18N.ru,{rbTitle:'Разбор рейтинга',rbStart:'Старт',rbPos:'Бонус за позицию',rbTotal:'Итог за игру',rbHint:'нажмите ▶, чтобы посмотреть эпизод',
    rbBat:'на бите',rbRun:'ран',rbRBI:'RBI',rbFPO:'сам сделал аут',rbFPO2:'ловля при бегуне на 2-й',rbFPO3:'ловля при бегуне на 3-й',rbA:'передача на аут',rbRA:'передача на аут (мяч от партнёра)',rbHA:'помог в розыгрыше',rbHPO:'аут на доме',rbPO:'принял бросок',rbE:'ошибка',rbE2:'ошибка (2 базы)',rbE3:'ошибка (3+ базы)',rbPK:'страйк-аут на подаче',rbPFO:'флай-аут после подачи',rbPGO:'граунд-аут после подачи',rbTempo:n=>`темп иннинга: ${n} отбивающих`,rbTempoE:n=>` (+${n} не в счёт — ошибки защиты)`,rbPBB:'уок на подаче',rbBRE:'ошибка бегуна',rbOut:'аут на бите',rbNoPlays:'Для этой игры нет подробного протокола.',rbClamp:'рейтинг ограничен шкалой 3–10',rbOpen:'Разбор по эпизодам',rbGo:'Разбор',rbLock:'Разбор доступен зарегистрированным пользователям',rbLockTxt:'Зарегистрируйтесь или войдите в аккаунт, чтобы увидеть каждый эпизод с видео и изменение рейтинга.',rbLockBtn:'Войти / Регистрация',rbTapHint:'нажмите на рейтинг игры — откроется разбор каждого момента'});
  Object.assign(I18N.az,{rbTitle:'Reytinqin təhlili',rbStart:'Başlanğıc',rbPos:'Mövqe bonusu',rbTotal:'Oyun üzrə yekun',rbHint:'epizoda baxmaq üçün ▶ basın',
    rbBat:'vuruşda',rbRun:'qaçış',rbRBI:'RBI',rbFPO:'özü aut etdi',rbFPO2:'2-ci bazada qaçışçı ilə tutma',rbFPO3:'3-cü bazada qaçışçı ilə tutma',rbA:'auta ötürmə',rbRA:'auta ötürmə (top yoldaşdan)',rbHA:'oyunda kömək etdi',rbHPO:'evdə aut',rbPO:'ötürməni qəbul etdi',rbE:'səhv',rbE2:'səhv (2 baza)',rbE3:'səhv (3+ baza)',rbPK:'atışda strayk-aut',rbPFO:'atışdan sonra flay-aut',rbPGO:'atışdan sonra qraund-aut',rbTempo:n=>`inninq tempi: ${n} vuruşçu`,rbTempoE:n=>` (+${n} sayılmır — müdafiə səhvləri)`,rbPBB:'atışda uok',rbBRE:'qaçışda səhv',rbOut:'vuruşda aut',rbNoPlays:'Bu oyun üçün ətraflı protokol yoxdur.',rbClamp:'reytinq 3–10 şkalası ilə məhdudlaşır',rbOpen:'Epizodlar üzrə təhlil',rbGo:'Təhlil',rbLock:'Təhlil qeydiyyatdan keçmiş istifadəçilər üçündür',rbLockTxt:'Hər epizodu videosu və reytinq dəyişikliyi ilə görmək üçün qeydiyyatdan keçin və ya hesabınıza daxil olun.',rbLockBtn:'Daxil ol / Qeydiyyat',rbTapHint:'oyunun reytinqinə basın — hər epizodun təhlili açılacaq'});
  Object.assign(I18N.en,{rbTitle:'Rating breakdown',rbStart:'Start',rbPos:'Position bonus',rbTotal:'Game total',rbHint:'tap ▶ to watch the play',
    rbBat:'at bat',rbRun:'run scored',rbRBI:'RBI',rbFPO:'unassisted out',rbFPO2:'catch, runner on 2nd',rbFPO3:'catch, runner on 3rd',rbA:'assist',rbRA:'assist (ball from a teammate)',rbHA:'helped on the play',rbHPO:'out at home',rbPO:'caught the throw',rbE:'error',rbE2:'error (2 bases)',rbE3:'error (3+ bases)',rbPK:'strikeout pitching',rbPFO:'flyout off his pitch',rbPGO:'groundout off his pitch',rbTempo:n=>`inning tempo: ${n} batters`,rbTempoE:n=>` (+${n} not counted — fielding errors)`,rbPBB:'walk allowed',rbBRE:'baserunning error',rbOut:'out at bat',rbNoPlays:'No detailed play-by-play for this game.',rbClamp:'rating is capped to the 3–10 scale',rbOpen:'Play-by-play breakdown',rbGo:'Breakdown',rbLock:'The breakdown is for registered users',rbLockTxt:'Sign up or log in to see every play with video and how the rating changed.',rbLockBtn:'Log in / Sign up',rbTapHint:'tap a game rating to see every play broken down'});
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const HIT=['1B','2B','3B','HR'];
  function items(g,pid,b){
    const pos=String(b.pos||'').split(/[\/,\s]/)[0], of=OF_POS.has(pos), R=T('pbR'), out=[];
    const TM={}; (g.box||[]).forEach(z=>TM[z.player]=z.team);
    for(const x of g.plays||[]){
      const L=[];
      if(x.b===pid){ const r=x.r;
        if(HIT.includes(r)||['BB','ROE','K'].includes(r)) L.push([R[r]||r,W[r]]);
        else if(r==='FC'&&!x.dp) L.push([R.FC,W.FC]);
        else if(r==='SAC') L.push([R.SAC||'SAC',W.SAC||0]);
        else L.push([`${T('rbOut')} · ${R[r]||r}`,W.OUT]);
        if(x.rbi) L.push([`${T('rbRBI')}${x.rbi>1?' ×'+x.rbi:''}`,W.RBI*x.rbi]); }
      if((x.sc||[]).includes(pid)) L.push([T('rbRun'),W.R]);
      if(x.bre===pid) L.push([T('rbBRE'),W.BRE]);
      if(x.fpo===pid){ const k=(x.ofb||{})[pid]; L.push(of?[k===3?T('rbFPO3'):k===2?T('rbFPO2'):T('rbFPO'),k===3?W.OFF3:k===2?W.OFF2:W.OFPO]:[T('rbFPO'),W.FPO]); }
      if(x.fpo===pid&&x.fpo2) L.push(of?[T('rbFPO'),W.OFPO]:[T('rbFPO'),W.FPO]); // второй самостоятельный аут в том же розыгрыше
      const npo=(x.po||[]).filter(q=>q===pid).length-(x.fpo===pid?(x.fpo2?2:1):0); for(let k=0;k<npo;k++) L.push(b.AV>=2&&pos==='C'&&new Set(x.f||[]).size>1?[T('rbHPO'),W.HPO]:[T('rbPO'),W.RPO]);
      { const ch=[...new Set(x.f||[])]; // цепочка из 3+: первый помог (HA), средние получили и бросили (RA)
        for(const q of x.a||[]) if(q===pid){ const i=ch.indexOf(pid), nw=b.AV>=2; L.push(nw&&ch.length>=3&&i===0?[T('rbHA'),W.HA]:nw&&ch.length>=3&&i>0?[T('rbRA'),W.RA]:[T('rbA'),of?W.OFA:W.A]); } }
      (x.e||[]).forEach((q,k)=>{ if(q!==pid) return; const eb=x.eb?x.eb[k]:1, u=errUnit((x.epos&&x.epos[pid])||b.pos); /* x.epos — позиция, на которой сделана ошибка (21.12.2026) */ L.push(eb>=3?[T('rbE3'),-u*1.5]:eb===2?[T('rbE2'),-u*1.25]:[T('rbE'),-u]); });
      if(W.PFO&&x.r==='FO'&&pos==='P'&&(b.PFO||0)>0&&TM[x.b]&&TM[x.b]!==b.team) L.push([T('rbPFO'),W.PFO]); // флай-аут после подачи
      if(W.PGO&&x.r==='GO'&&pos==='P'&&(b.PGO||0)>0&&TM[x.b]&&TM[x.b]!==b.team) L.push([T('rbPGO'),W.PGO]); // граунд-аут после подачи
      { const tk=g.tempo&&g.tempo[x.i+x.h]; if(tk&&tk.last===x.n&&tk.pit===pid&&tk.pts) L.push([T('rbTempo')(tk.n)+(tk.ue?T('rbTempoE')(tk.ue):''),tk.pts]); } // темп иннинга — в конце полуиннинга
      if(x.pk===pid) L.push([T('rbPK'),W.PK]);
      if(x.pbb===pid) L.push([T('rbPBB'),W.PBB]);
      if(L.length) out.push({x,L,d:L.reduce((s,[,v])=>s+v,0)});
    }
    const posB=(of?W.OFPOS:0)+(pos==='C'?W.CPOS:0);
    return {out,posB};
  }
  const sg=v=>{ const r=Math.round(v*100)/100; return `<span class="pts ${r>0?'pos':r<0?'neg':''}">${r>0?'+':r<0?'−':'±'}${Math.abs(r).toFixed(2)}</span>`; };
  function spark(vals){
    const w=560,h=70,p=6,mn=Math.min(...vals)-.25,mx=Math.max(...vals)+.25;
    const X=i=>p+i*(w-2*p)/Math.max(1,vals.length-1), Y=v=>h-p-(v-mn)/(mx-mn)*(h-2*p);
    const pts=vals.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
    return `<svg class="rb-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="${w}" y1="${Y(BASE)}" y2="${Y(BASE)}" class="rb-base"/><polyline points="${pts}" class="rb-line"/>${vals.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="2.6" class="rb-dot"/>`).join('')}</svg>`;
  }
  window.rbOpen=function(gid,pid){
    const g=S.games.find(x=>x.id===gid), p=S.players[pid]; if(!g||!p) return;
    const b=g.box.find(x=>x.player===pid); if(!b) return;
    const yt=g.video?ytId(g.video):null, R=T('pbR'), nm=id=>{const q=S.players[id]; return q?esc(pname(q)):esc(id);};
    let body='';
    if(!g.plays||!g.plays.length){ body=`<div class="empty">${T('rbNoPlays')}</div>`; }
    else{
      const {out,posB}=items(g,pid,b); let cur=BASE; const vals=[BASE];
      let rows=`<div class="rb-row rb-start"><span class="rb-ep">${T('rbStart')}</span><span class="rb-d"></span><span class="rb-cur">${BASE.toFixed(2)}</span></div>`;
      if(posB){ cur+=posB; vals.push(cur); rows+=`<div class="rb-row"><span class="rb-ep">${T('rbPos')} · ${esc(b.pos)}</span><span class="rb-d">${sg(posB)}</span><span class="rb-cur">${cur.toFixed(2)}</span></div>`; }
      let lastInn='';
      for(const {x,L,d} of out){
        cur+=d; vals.push(cur);
        const inn=`${x.i}${x.h==='T'?'▲':'▼'}`;
        if(inn!==lastInn){ rows+=`<div class="rb-inn">${x.i} ${T('pbInn')} · ${x.h==='T'?T('pbTop'):T('pbBot')}</div>`; lastInn=inn; }
        const who=x.b===pid?'':`<span class="muted">${nm(x.b)} — ${R[x.r]||x.r} · </span>`;
        const play=yt&&x.t!=null?`<a class="hl pb-play" href="${ytAt(g.video,x.t)}" target="_blank" rel="noopener" data-yt="${yt}" data-t="${x.t}" data-clip="${window.clipUrl?clipUrl(g,x.n):''}" data-lbl="${inn} · ${nm(x.b)} — ${R[x.r]||x.r}">▶ ${fmtT(x.t)}</a>`:'<span class="pb-play rb-noplay">—</span>';
        rows+=`<div class="rb-row">${play}<span class="rb-ep">${who}${L.map(([n,v])=>`${esc(n)} <i>${sg(v)}</i>`).join(' · ')}</span><span class="rb-d">${sg(d)}</span><span class="rb-cur">${cur.toFixed(2)}</span></div>`;
      }
      const fin=b.rating, clamp=Math.abs(Math.min(10,Math.max(3,cur))-cur)>0.001;
      rows+=`<div class="rb-row rb-end"><span class="rb-ep">${T('rbTotal')}${clamp?` <span class="muted">(${T('rbClamp')})</span>`:''}</span><span class="rb-d">${sg(cur-BASE)}</span><span class="rb-cur">${rt(fin)}</span></div>`;
      const cx=window.CL&&CL.ctx?CL.ctx().C:null, locked=cx&&cx.ok&&!cx.user;  // гостю — первые 3 эпизода, остальное под «замком» (16.11.2026)
      if(locked){
        const tmp=document.createElement('div'); tmp.innerHTML=rows; const all=[...tmp.children]; let shown=0, cut=all.length;
        for(let k=0;k<all.length;k++){ if(all[k].classList.contains('rb-inn')||(all[k].classList.contains('rb-row')&&all[k].querySelector('.pb-play'))){ cut=k; break; } }  // гостю эпизоды не показываем (16.11.2026)
        const vis=all.slice(0,cut).map(e=>e.outerHTML).join(''), rest=all.slice(cut,cut+4).map(e=>e.outerHTML).join('');
        body=`<div class="rb-list hls">${vis}</div>${cut<all.length?`<div class="rb-lock"><div class="rb-blur" aria-hidden="true">${rest}</div><div class="rb-lock-c"><b>🔒 ${T('rbLock')}</b><span>${T('rbLockTxt')}</span><button class="btn pri" onclick="document.querySelector('.rb-m').remove();CL.auth('login')">${T('rbLockBtn')}</button></div></div>`:''}`;
      } else
      body=`${spark(vals)}<div class="rb-list hls">${rows}</div><div class="rb-hint muted">${T('rbHint')}</div>`;
    }
    const tm=g.teams[b.team];
    const m=document.createElement('div'); m.className='rb-m';
    m.innerHTML=`<div class="rb-box" role="dialog" aria-label="${T('rbTitle')}"><div class="rb-top"><div class="rb-who">${av(p)}<div><b>${esc(pname(p))}</b><div class="muted">${T('rbTitle')} · ${fmtDate(g.date)} · <span style="color:${tm.color}">${esc(tm.name)}</span> ${g.score.A}:${g.score.B}</div></div></div><button class="hlp-x rb-x" aria-label="×">×</button></div>${body}</div>`;
    const close=()=>{ m.remove(); document.removeEventListener('keydown',key,true); };
    const key=e=>{ if(e.key==='Escape'&&!document.querySelector('.hlp')) close(); };
    m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('.rb-x')) close(); });
    document.addEventListener('keydown',key,true); document.body.appendChild(m);
  };
})();
