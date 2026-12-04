/* Стрелки тренда в таблице рейтинга (04.12.2026).
   Над аватаром игрока: ▲ / ▲▲ зелёные — средний рейтинг вырос после последней игры (немного / заметно),
   ▼ / ▼▼ красные — упал, = серый — почти не изменился (|Δ| < 0.05). Нажатие — отчёт: было → стало, рейтинг в этой игре против его прежнего среднего,
   нападение и защита, строка статистики и кнопка «Подробный разбор игры» (rbOpen).
   Считается по последней игре периода, если игрок в ней играл и у него была хотя бы одна игра до неё. */
(function(){
  const SMALL=0.05, BIG=0.25;   // |Δ| < 0.05 — без стрелки; 0.05–0.25 — одна; ≥ 0.25 — две
  const L={
    ru:{trUp:'Рейтинг вырос',trDown:'Рейтинг снизился',trWas:'было',trNow:'стало',trGame:d=>`Игра ${d}`,trThis:'рейтинг в игре',trAvgBefore:'среднее до игры',
      trWhyUp:(r,a)=>`В прошлой игре рейтинг <b>${r}</b> — выше вашего прежнего среднего <b>${a}</b>, поэтому средний рейтинг вырос.`,
      trWhyDown:(r,a)=>`В прошлой игре рейтинг <b>${r}</b> — ниже вашего прежнего среднего <b>${a}</b>, поэтому средний рейтинг снизился.`,
      trOff:'Нападение',trDef:'Защита',trVs:a=>`обычно ${a}`,trBetter:'лучше обычного',trWorse:'хуже обычного',trSame:'как обычно',trWin:'Победа',trLoss:'Поражение',trDraw:'Ничья',
      trMore:'Подробный разбор игры',trSame0:'Рейтинг почти не изменился',trWhySame:(r,a)=>`В прошлой игре рейтинг <b>${r}</b> — почти как ваше прежнее среднее <b>${a}</b>, поэтому средний рейтинг остался прежним.`,trTip:'Изменение рейтинга после последней игры — нажмите, чтобы увидеть причины'},
    az:{trUp:'Reytinq artdı',trDown:'Reytinq düşdü',trWas:'idi',trNow:'oldu',trGame:d=>`Oyun ${d}`,trThis:'oyunda reytinq',trAvgBefore:'oyundan əvvəl orta',
      trWhyUp:(r,a)=>`Son oyunda reytinq <b>${r}</b> — əvvəlki ortanızdan <b>${a}</b> yüksəkdir, ona görə orta reytinq artdı.`,
      trWhyDown:(r,a)=>`Son oyunda reytinq <b>${r}</b> — əvvəlki ortanızdan <b>${a}</b> aşağıdır, ona görə orta reytinq düşdü.`,
      trOff:'Hücum',trDef:'Müdafiə',trVs:a=>`adətən ${a}`,trBetter:'adətdən yaxşı',trWorse:'adətdən zəif',trSame:'adət üzrə',trWin:'Qələbə',trLoss:'Məğlubiyyət',trDraw:'Heç-heçə',
      trMore:'Oyunun ətraflı təhlili',trSame0:'Reytinq demək olar ki, dəyişmədi',trWhySame:(r,a)=>`Son oyunda reytinq <b>${r}</b> — əvvəlki ortanıza <b>${a}</b> yaxındır, ona görə orta reytinq dəyişmədi.`,trTip:'Son oyundan sonra reytinqin dəyişməsi — səbəbləri görmək üçün basın'},
    en:{trUp:'Rating went up',trDown:'Rating went down',trWas:'was',trNow:'now',trGame:d=>`Game ${d}`,trThis:'game rating',trAvgBefore:'average before',
      trWhyUp:(r,a)=>`In the last game the rating was <b>${r}</b> — above the previous average <b>${a}</b>, so the average went up.`,
      trWhyDown:(r,a)=>`In the last game the rating was <b>${r}</b> — below the previous average <b>${a}</b>, so the average went down.`,
      trOff:'Offense',trDef:'Defense',trVs:a=>`usually ${a}`,trBetter:'better than usual',trWorse:'worse than usual',trSame:'as usual',trWin:'Win',trLoss:'Loss',trDraw:'Draw',
      trMore:'Full game breakdown',trSame0:'Rating barely changed',trWhySame:(r,a)=>`In the last game the rating was <b>${r}</b> — close to the previous average <b>${a}</b>, so the average stayed the same.`,trTip:'Rating change after the last game — tap to see why'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const f2=v=>(Math.round(v*100)/100).toFixed(2), sg=v=>(v>0?'+':v<0?'−':'±')+f2(Math.abs(v));
  function info(p){
    if(!p||!p.log||p.log.length<2||!p.t||p.t.RAT==null) return null;
    const games=S.games.filter(g=>g.box&&inPer(g)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0), last=games[games.length-1];
    const cur=p.log.find(x=>x.game===last); if(!cur) return null;
    const prev=p.log.filter(x=>x.game!==last); if(!prev.length) return null;
    const avg=k=>prev.reduce((s,x)=>s+x.b[k],0)/prev.length;
    const before=Math.round(avg('rating')*100)/100, d=Math.round((p.t.RAT-before)*100)/100;
    return {g:last,b:cur.b,before,now:p.t.RAT,d,offAvg:avg('rOff'),defAvg:avg('rDef'),lvl:Math.abs(d)<SMALL?0:Math.abs(d)<BIG?1:2};
  }
  window.trendBadge=function(p){
    const x=info(p); if(!x) return '';
    const k=!x.lvl?'eq':x.d>0?'up':'dn', ch=k==='eq'?'=':(k==='up'?'▲':'▼').repeat(x.lvl);
    return `<button type="button" class="tr-b ${k} l${x.lvl}" title="${T('trTip')}" aria-label="${T(k==='eq'?'trSame0':k==='up'?'trUp':'trDown')} ${sg(x.d)}" onclick="event.stopPropagation();trendOpen('${p.id}')">${ch}</button>`;
  };
  window.trendOpen=function(pid){
    const p=S.players[pid], x=info(p); if(!x) return;
    const up=x.d>0, k=!x.lvl?'eq':up?'up':'dn', g=x.g, b=x.b, res=g.winner?(g.winner===b.team?T('trWin'):T('trLoss')):T('trDraw');
    const part=(k,v,a)=>{ const dd=v-a, cls=dd>0.05?'up':dd<-0.05?'dn':'eq'; return `<div class="tr-part ${cls}"><span>${T(k)}</span><b>${v>=0?'+':''}${f2(v)}</b><small>${T('trVs')((a>=0?'+':'')+f2(a))} · ${T(cls==='up'?'trBetter':cls==='dn'?'trWorse':'trSame')}</small></div>`; };
    const date=fmtDate(g.date,{day:'numeric',month:'long'});
    const body=`<div class="tr-rep">
      <div class="tr-head ${k}"><span>${T(k==='eq'?'trSame0':up?'trUp':'trDown')}</span><b>${f2(x.before)} → ${f2(x.now)}</b><i>${sg(x.d)}</i></div>
      <p class="tr-why">${T(k==='eq'?'trWhySame':up?'trWhyUp':'trWhyDown')(f2(b.rating),f2(x.before))}</p>
      <div class="tr-game"><b>${T('trGame')(date)}</b> · ${res} · ${statLine(b)||'—'}</div>
      <div class="tr-parts">${part('trOff',b.rOff,x.offAvg)}${part('trDef',b.rDef,x.defAvg)}</div>
      ${window.rbOpen?`<button class="btn pri big" onclick="${window.CL&&CL.ctx?'CL.ctx().closeModal();':''}rbOpen('${g.id}','${pid}')">${T('trMore')}</button>`:''}</div>`;
    if(window.CL&&CL.ctx){ const c=CL.ctx(); c.openModal(c.sheetHead(pname(p))+body); }
  };
})();
