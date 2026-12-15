/* «Взносы» (04.12.2026) — учёт месячных взносов для Сергея Молчанова (казначей) и админа.
   Месяц ◀ ▶, список игроков, оплата одним нажатием (+20 / +30 / своя сумма), отмена ошибочной записи,
   итог за месяц, текст для WhatsApp в его привычном формате («Пярвиз +20 ➕») и таблица за год.
   Данные — таблица dues в Supabase (schema.sql 6n): видят и меняют только казначей и админ; игрок видит только свои взносы. */
(function(){
  const TREASURERS=['sergey-molchanov'];
  // никогда не сдают взносы (дети и др., просьба Сергея 13.12.2026) — в списках не показываем, если за ними нет записи
  const NO_DUES=['farhad-eyvazov','rasul-4','rasul-21','emilien','sabir-talibov','emil'];
  const L={
    ru:{duNav:'Взносы',duEyebrow:'Казна',duTitle:'Взносы',duLead:'Отмечайте, кто заплатил за месяц. Нажмите на сумму — запись сохранится сразу. Ошибочную запись можно удалить нажатием на неё.',
      duPaid:(n,t)=>`Оплатили <b>${n}</b> из ${t}`,duSum:s=>`Собрано <b>${s} ₼</b>`,duSearch:'Поиск игрока',duOnlyDebt:'Только кто не платил',duOther:'Другая сумма',duOtherQ:'Сумма взноса, ₼',duDelQ:(n,a)=>`Удалить запись: ${n} — ${a} ₼?`,
      duWa:'📋 Текст для WhatsApp',duCopied:'Скопировано — вставьте в WhatsApp',duWaHead:m=>`Взносы за ${m}:`,duWaTotal:(s,n)=>`Итого: ${s} ₼ (${n} чел.)`,duWaDebt:'Ещё не оплатили:',
      duYear:'Год',duMonth:'Месяц',duTotal:'Итого',duOnly:'Эта страница — для казначея.',duLogin:'Войдите, чтобы открыть страницу.',duOff:'Учёт взносов ещё не включён: админ должен выполнить SQL (раздел 6n).',duErr:'Не удалось сохранить. Проверьте интернет и попробуйте ещё раз.',
      duAmounts:'Кнопки сумм',duAmountsQ:'Суммы для быстрых кнопок через запятую, ₼',duBank:'В кассе сейчас',duBankEdit:'Изменить сумму',duBankQ:'Сколько сейчас денег в кассе, ₼?',duBankNoteQ:'Комментарий (необязательно), например: купили мячи',duBankNone:'Сумма ещё не указана',duBankUpd:(d,n)=>`обновлено ${d}${n?' · '+n:''}`,duBankHist:'История',duBankGroup:'Касса группы',duExp:'Расходы',duExpAdd:'− Расход',duExpAmtQ:'Сколько потратили, ₼?',duExpWhatQ:'На что? Например: мячи, аренда поля',duExpDelQ:(w,a)=>`Удалить расход: ${w} — ${a} ₼?`,duExpNone:'Расходов пока нет.',duExpLast:'Последние расходы',duCalc:(a,d,i,o,b)=>`${a} ₼ на ${d} + ${i} ₼ взносы − ${o} ₼ расходы = <b>${b} ₼</b>`,duSpentY:s=>`Потрачено за год: <b>${s} ₼</b>`,duMine:'Мои взносы',duMineNone:'Пока нет записей о взносах.',duDay:'День',duDayLead:'Взносы за игру: выберите день и отметьте, кто сдал. Здесь же видно всё, что отметили в этот день во вкладке «Месяц». Всё сразу попадает и в месяц, и в кассу.',duDayPaid:(n)=>`Сдали <b>${n}</b>`,duDayGames:'Игры',duDayOnlyPl:'Только кто играл в этот день',duWaHeadDay:d=>`Взносы за игру ${d}:`,duDayOff:'Чтобы отмечать взносы по дням, админ должен выполнить SQL (раздел 6s).',duDayTag:'за игру',duMonTag:m=>`за ${m}`},
    az:{duNav:'Üzvlük haqları',duEyebrow:'Xəzinə',duTitle:'Üzvlük haqları',duLead:'Ay üzrə kimin ödədiyini qeyd edin. Məbləğə basın — qeyd dərhal saxlanılır. Səhv qeydi üzərinə basaraq silmək olar.',
      duPaid:(n,t)=>`Ödəyib: <b>${n}</b> / ${t}`,duSum:s=>`Toplanıb <b>${s} ₼</b>`,duSearch:'Oyunçu axtar',duOnlyDebt:'Yalnız ödəməyənlər',duOther:'Başqa məbləğ',duOtherQ:'Məbləğ, ₼',duDelQ:(n,a)=>`Qeyd silinsin: ${n} — ${a} ₼?`,
      duWa:'📋 WhatsApp üçün mətn',duCopied:'Kopyalandı — WhatsApp-a yapışdırın',duWaHead:m=>`${m} üzvlük haqları:`,duWaTotal:(s,n)=>`Cəmi: ${s} ₼ (${n} nəfər)`,duWaDebt:'Hələ ödəməyənlər:',
      duYear:'İl',duMonth:'Ay',duTotal:'Cəmi',duOnly:'Bu səhifə xəzinədar üçündür.',duLogin:'Səhifəni açmaq üçün daxil olun.',duOff:'Hələ aktiv deyil: admin SQL-i (6n bölməsi) icra etməlidir.',duErr:'Saxlamaq alınmadı. İnterneti yoxlayıb yenidən cəhd edin.',
      duAmounts:'Məbləğ düymələri',duAmountsQ:'Sürətli düymələr üçün məbləğlər vergüllə, ₼',duBank:'Kassada indi',duBankEdit:'Məbləği dəyiş',duBankQ:'Kassada indi nə qədər pul var, ₼?',duBankNoteQ:'Şərh (istəyə görə), məsələn: top alındı',duBankNone:'Məbləğ hələ göstərilməyib',duBankUpd:(d,n)=>`yenilənib ${d}${n?' · '+n:''}`,duBankHist:'Tarixçə',duBankGroup:'Qrupun kassası',duExp:'Xərclər',duExpAdd:'− Xərc',duExpAmtQ:'Nə qədər xərcləndi, ₼?',duExpWhatQ:'Nəyə? Məsələn: top, meydan icarəsi',duExpDelQ:(w,a)=>`Xərc silinsin: ${w} — ${a} ₼?`,duExpNone:'Hələ xərc yoxdur.',duExpLast:'Son xərclər',duCalc:(a,d,i,o,b)=>`${d} tarixinə ${a} ₼ + ${i} ₼ ödəniş − ${o} ₼ xərc = <b>${b} ₼</b>`,duSpentY:s=>`İl üzrə xərc: <b>${s} ₼</b>`,duMine:'Mənim ödənişlərim',duMineNone:'Hələ ödəniş qeydi yoxdur.',duDay:'Gün',duDayLead:'Oyun üzrə ödənişlər: günü seçin və kimin verdiyini qeyd edin. Bu ödənişlər həm aya, həm kassaya düşür.',duDayPaid:(n)=>`Ödəyib: <b>${n}</b>`,duDayGames:'Oyunlar',duDayOnlyPl:'Yalnız həmin gün oynayanlar',duWaHeadDay:d=>`${d} oyunu üzrə ödənişlər:`,duDayOff:'Gün üzrə qeyd üçün admin SQL-i (6s bölməsi) icra etməlidir.',duDayTag:'oyun üçün',duMonTag:m=>`${m} üçün`},
    en:{duNav:'Dues',duEyebrow:'Treasury',duTitle:'Monthly dues',duLead:'Mark who paid for the month. Tap an amount — it is saved at once. Tap a record to delete a mistake.',
      duPaid:(n,t)=>`Paid: <b>${n}</b> of ${t}`,duSum:s=>`Collected <b>${s} ₼</b>`,duSearch:'Search player',duOnlyDebt:'Only unpaid',duOther:'Other amount',duOtherQ:'Amount, ₼',duDelQ:(n,a)=>`Delete record: ${n} — ${a} ₼?`,
      duWa:'📋 Text for WhatsApp',duCopied:'Copied — paste it into WhatsApp',duWaHead:m=>`Dues for ${m}:`,duWaTotal:(s,n)=>`Total: ${s} ₼ (${n} players)`,duWaDebt:'Not paid yet:',
      duYear:'Year',duMonth:'Month',duTotal:'Total',duOnly:'This page is for the treasurer.',duLogin:'Sign in to open this page.',duOff:'Dues are not enabled yet: the admin must run the SQL (section 6n).',duErr:'Could not save. Check the connection and try again.',
      duAmounts:'Amount buttons',duAmountsQ:'Quick button amounts, comma-separated, ₼',duBank:'In the kitty now',duBankEdit:'Change amount',duBankQ:'How much money is in the kitty now, ₼?',duBankNoteQ:'Comment (optional), e.g. bought balls',duBankNone:'Amount not set yet',duBankUpd:(d,n)=>`updated ${d}${n?' · '+n:''}`,duBankHist:'History',duBankGroup:'Group kitty',duExp:'Expenses',duExpAdd:'− Expense',duExpAmtQ:'How much was spent, ₼?',duExpWhatQ:'On what? E.g. balls, field rent',duExpDelQ:(w,a)=>`Delete expense: ${w} — ${a} ₼?`,duExpNone:'No expenses yet.',duExpLast:'Latest expenses',duCalc:(a,d,i,o,b)=>`${a} ₼ on ${d} + ${i} ₼ dues − ${o} ₼ spent = <b>${b} ₼</b>`,duSpentY:s=>`Spent this year: <b>${s} ₼</b>`,duMine:'My dues',duMineNone:'No dues records yet.',duDay:'Day',duDayLead:'Per-game dues: pick the day and mark who paid. These also count toward the month and the kitty.',duDayPaid:(n)=>`Paid: <b>${n}</b>`,duDayGames:'Games',duDayOnlyPl:'Only who played that day',duWaHeadDay:d=>`Dues for the game on ${d}:`,duDayOff:'To record dues by day, the admin must run the SQL (section 6s).',duDayTag:'per game',duMonTag:m=>`for ${m}`}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const ctx=()=>CL.ctx(), esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
  function can(){ try{ const c=ctx(); return !!c.C.user&&(c.isAdmin()||TREASURERS.includes((c.C.profile||{}).player_id)); }catch(e){ return false; } }
  window.DUES_OK=can;

  const now=new Date(); let M={y:now.getFullYear(),m:now.getMonth()}, view=ls.get('sb.dues.view','month'), q='', onlyDebt=false;
  let rows=[], loadedY=null, off=false, bank=[], K=null, exps=[], noDay=false, onlyPl=true;
  const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  let D=iso(now);
  const AM=()=>ls.get('sb.dues.amounts',[20,30]);
  const mKey=(y,m)=>`${y}-${String(m+1).padStart(2,'0')}-01`;
  const mName=(y,m)=>new Date(y,m,1).toLocaleDateString(LANG==='az'?'az-Latn-AZ':LANG==='en'?'en-GB':'ru-RU',{month:'long',year:'numeric'});
  const mShortY=k=>new Date(+k.slice(0,4),+k.slice(5,7)-1,1).toLocaleDateString(LANG==='az'?'az-Latn-AZ':LANG==='en'?'en-GB':'ru-RU',{month:'long'});
  const mShort=m=>new Date(2026,m,1).toLocaleDateString(LANG==='az'?'az-Latn-AZ':LANG==='en'?'en-GB':'ru-RU',{month:'short'}).replace('.','');
  const fmt=n=>(Math.round(n*100)/100).toString().replace('.',',');
  const plist=(keep)=>Object.values(S.players||{}).filter(p=>!p.hidden&&(!NO_DUES.includes(p.id)||(keep&&keep[p.id]))).sort((a,b)=>(first(a)+' '+last(a)).localeCompare(first(b)+' '+last(b),LANG));
  const pname=p=>(first(p)+' '+last(p)).trim();

  async function load(y,force){
    if(!force&&loadedY===y) return; const {C}=ctx();
    let {data,error}=await C.sb.from('dues').select('id,player_id,month,day,amount,created_at').gte('month',`${y}-01-01`).lte('month',`${y}-12-01`).order('created_at');
    if(error&&/day/.test(error.message||'')){ noDay=true; ({data,error}=await C.sb.from('dues').select('id,player_id,month,amount,created_at').gte('month',`${y}-01-01`).lte('month',`${y}-12-01`).order('created_at')); }
    if(error){ console.warn('[dues]',error); off=/relation|does not exist|schema cache/i.test(error.message||''); rows=[]; loadedY=null; return; }
    off=false; rows=data||[]; loadedY=y;
  }
  // касса: каждая правка суммы — новая строка treasury_log, текущая сумма = последняя строка (история видна)
  // касса = последняя сумма, вписанная казначеем, + взносы после неё − расходы после неё (функция kitty() в базе, 6p)
  async function loadBank(){ const {C}=ctx();
    const [h,k,e]=await Promise.all([
      C.sb.from('treasury_log').select('id,amount,note,created_at,created_by').order('created_at',{ascending:false}).limit(6),
      C.sb.rpc('kitty'),
      C.sb.from('expenses').select('id,amount,what,spent_on,created_at,created_by').order('spent_on',{ascending:false}).order('created_at',{ascending:false}).limit(200)]);
    bank=h.error?null:(h.data||[]); K=k.error?null:((k.data&&k.data[0])||k.data||null); exps=e.error?[]:(e.data||[]); return bank; }
  const dmy=d=>new Date(d).toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'2-digit',month:'2-digit',year:'numeric'});
  const dm=d=>new Date(d).toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'2-digit',month:'2-digit'});
  const who=id=>{ try{ const pr=ctx().C.profiles[id]; return pr?pr.display_name:''; }catch(e){ return ''; } };
  function bankHTML(edit){
    if(bank===null) return '';
    const cur=bank[0], bal=K&&K.balance!=null?+K.balance:(cur?+cur.amount:null);
    const calc=K&&cur&&(+K.dues_in||+K.spent)?`<span class="muted du-bank-u">${T('duCalc')(fmt(+cur.amount),dm(cur.created_at),fmt(+K.dues_in||0),fmt(+K.spent||0),fmt((+cur.amount)+(+K.dues_in||0)-(+K.spent||0)))}</span>`:'';
    const last=!edit&&exps.length?`<div class="du-bank-h du-exp-last"><b>${T('duExpLast')}</b>${exps.slice(0,3).map(x=>`<div>−${fmt(+x.amount)} ₼ · ${esc(x.what)} · ${dm(x.spent_on)}</div>`).join('')}</div>`:'';
    return `<div class="card du-bank"><div class="du-bank-t"><span class="du-bank-l">💰 ${T(edit?'duBank':'duBankGroup')}</span>
      <b class="du-bank-v">${bal!=null?fmt(bal)+' ₼':`<small class="muted">${T('duBankNone')}</small>`}</b>
      ${cur?`<span class="muted du-bank-u">${T('duBankUpd')(dmy(cur.created_at),esc(cur.note||''))}</span>`:''}${calc}</div>
      ${edit?`<div class="du-bank-b"><button class="btn sm" onclick="DUES.exp()">${T('duExpAdd')}</button><button class="btn sm pri" onclick="DUES.bank()">${T('duBankEdit')}</button></div>`:''}
      ${edit&&bank.length>1?`<details class="du-bank-h"><summary>${T('duBankHist')}</summary>${bank.slice(1).map(r=>`<div><b>${fmt(+r.amount)} ₼</b> · ${dmy(r.created_at)}${r.note?' · '+esc(r.note):''}${who(r.created_by)?' · '+esc(who(r.created_by)):''}</div>`).join('')}</details>`:''}${last}</div>`;
  }
  function expHTML(){
    const y=exps.filter(x=>x.spent_on.slice(0,4)===String(M.y)), tot=y.reduce((a,x)=>a+(+x.amount),0);
    return `<div class="card du-card"><div class="du-mon"><button class="btn sm" onclick="DUES.yr(-1)">‹</button><h2>${M.y}</h2><button class="btn sm" onclick="DUES.yr(1)">›</button></div>
      <div class="du-sum"><span>${T('duSpentY')(fmt(tot))}</span><button class="btn sm pri" onclick="DUES.exp()">${T('duExpAdd')}</button></div>
      ${y.length?`<div class="du-list du-exps">${y.map(x=>`<div class="du-erow"><span class="du-edate">${dm(x.spent_on)}</span><span class="du-ewhat">${esc(x.what)}${who(x.created_by)?` <small class="muted">· ${esc(who(x.created_by))}</small>`:''}</span><b class="du-eamt">−${fmt(+x.amount)} ₼</b><button class="du-edel" onclick="DUES.expDel(${x.id})" aria-label="✕">✕</button></div>`).join('')}</div>`:`<p class="muted">${T('duExpNone')}</p>`}</div>`;
  }
  const monthRows=()=>rows.filter(r=>r.month===mKey(M.y,M.m));
  const sumBy=(list)=>{ const o={}; for(const r of list) o[r.player_id]=(o[r.player_id]||0)+(+r.amount); return o; };

  async function page(){
    const c=ctx(); c.C.page='dues';
    if(!c.C.ready&&!c.C.failed){ app().innerHTML='<div class="loading">…</div>'; return; }
    if(!c.C.user){ app().innerHTML=`<div class="card empty"><h2>${T('duTitle')}</h2><p>${T('duLogin')}</p><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button></div>`; return; }
    if(!can()){ app().innerHTML=`<div class="card empty"><h2>${T('duTitle')}</h2><p>${T('duOnly')}</p></div>`; return; }
    await Promise.all([load(M.y),loadBank()]); draw();
  }
  function draw(){
    if(location.hash.slice(1)!=='dues') return;
    const head=`<div class="pagehead"><span class="eyebrow">${T('duEyebrow')}</span><h1>${T('duTitle')}</h1><p class="muted">${T('duLead')}</p></div>`;
    if(off){ app().innerHTML=head+`<div class="card empty"><p>${T('duOff')}</p></div>`; return; }
    const tabs=`<div class="du-tabs"><button class="${view==='day'?'on':''}" onclick="DUES.view('day')">${T('duDay')}</button><button class="${view==='month'?'on':''}" onclick="DUES.view('month')">${T('duMonth')}</button><button class="${view==='year'?'on':''}" onclick="DUES.view('year')">${T('duYear')}</button><button class="${view==='exp'?'on':''}" onclick="DUES.view('exp')">${T('duExp')}</button></div>`;
    app().innerHTML=head+bankHTML(true)+tabs+(view==='day'?dayHTML():view==='month'?monthHTML():view==='year'?yearHTML():expHTML());
  }
  function monthHTML(){
    const mr=monthRows(), by=sumBy(mr), P=plist(by), paid=P.filter(p=>by[p.id]).length, total=mr.reduce((a,r)=>a+(+r.amount),0);
    const k=q.trim().toLowerCase();
    const list=P.filter(p=>(!k||pname(p).toLowerCase().includes(k)||(p.first+' '+p.last).toLowerCase().includes(k))&&(!onlyDebt||!by[p.id]));
    const am=AM();
    return `<div class="card du-card">
      <div class="du-mon"><button class="btn sm" onclick="DUES.mon(-1)" aria-label="‹">‹</button><h2>${esc(mName(M.y,M.m))}</h2><button class="btn sm" onclick="DUES.mon(1)" aria-label="›">›</button></div>
      <div class="du-sum"><span>${T('duPaid')(paid,P.length)}</span><span>${T('duSum')(fmt(total))}</span></div>
      <div class="du-bar"><i style="width:${P.length?Math.round(paid/P.length*100):0}%"></i></div>
      <div class="du-tools"><input type="search" placeholder="${T('duSearch')}" value="${esc(q)}" oninput="DUES.q(this.value)">
        <label class="du-chk"><input type="checkbox" ${onlyDebt?'checked':''} onchange="DUES.debt(this.checked)"> ${T('duOnlyDebt')}</label>
        <button class="btn sm pri" onclick="DUES.wa()">${T('duWa')}</button><button class="btn sm" onclick="DUES.amounts()" title="${T('duAmounts')}">⚙︎</button></div>
      <div class="du-list">${list.map(p=>{ const mine=mr.filter(r=>r.player_id===p.id);
        return `<div class="du-row${by[p.id]?' paid':''}">${av(p,'s')}<div class="du-nm"><b>${esc(pname(p))}</b>${mine.length?`<div class="du-recs">${mine.map(r=>`<button class="du-rec${r.day?' d':''}" onclick="DUES.del(${r.id})" title="${r.day?T('duDayTag'):''}">+${fmt(+r.amount)} ₼ <small>${r.day?'⚾ '+dm(r.day+'T12:00'):new Date(r.created_at).toLocaleDateString(LANG==='en'?'en-GB':'ru-RU',{day:'2-digit',month:'2-digit'})}</small> ✕</button>`).join('')}</div>`:''}</div>
          <div class="du-btns">${am.map(a=>`<button class="btn sm" onclick="DUES.pay('${p.id}',${a})">+${a}</button>`).join('')}<button class="btn sm" onclick="DUES.payQ('${p.id}')">…</button></div>
          <span class="du-mark">${by[p.id]?'✓':''}</span></div>`; }).join('')}</div></div>`;
  }
  // ---- День (взносы за игру) ----
  const gameDays=()=>[...new Set((S.games||[]).map(g=>g.date).filter(Boolean))].sort().reverse();
  // за день: взносы за игру этого дня + обычные (месячные) взносы, отмеченные в этот день
  const dayRows=()=>rows.filter(r=>r.day?r.day===D:iso(new Date(r.created_at))===D);
  function dayHTML(){
    if(noDay) return `<div class="card empty"><p>${T('duDayOff')}</p></div>`;
    const dr=dayRows(), by=sumBy(dr), total=dr.reduce((a,r)=>a+(+r.amount),0);
    const g=(S.games||[]).find(x=>x.date===D), played=new Set(g?(g.box||[]).map(b=>b.player):[]);
    let P=plist(by); if(g&&onlyPl) P=P.filter(p=>played.has(p.id)||by[p.id]);
    const k=q.trim().toLowerCase(); const list=P.filter(p=>!k||pname(p).toLowerCase().includes(k)||(p.first+' '+p.last).toLowerCase().includes(k));
    const chips=gameDays().slice(0,5).map(d=>`<button class="du-dchip${d===D?' on':''}" onclick="DUES.day('${d}')">${dm(d+'T12:00')}</button>`).join('');
    const am=AM();
    return `<div class="card du-card"><p class="muted du-dlead">${T('duDayLead')}</p>
      <div class="du-mon"><button class="btn sm" onclick="DUES.dstep(-1)" aria-label="‹">‹</button><input type="date" class="du-date" value="${D}" onchange="DUES.day(this.value)"><button class="btn sm" onclick="DUES.dstep(1)" aria-label="›">›</button></div>
      ${chips?`<div class="du-dchips"><span class="muted">${T('duDayGames')}:</span>${chips}</div>`:''}
      <div class="du-sum"><span>${T('duDayPaid')(Object.keys(by).length)}</span><span>${T('duSum')(fmt(total))}</span></div>
      <div class="du-tools"><input type="search" placeholder="${T('duSearch')}" value="${esc(q)}" oninput="DUES.q(this.value)">
        ${g?`<label class="du-chk"><input type="checkbox" ${onlyPl?'checked':''} onchange="DUES.onlyPl(this.checked)"> ${T('duDayOnlyPl')}</label>`:''}
        <button class="btn sm pri" onclick="DUES.wa(true)">${T('duWa')}</button><button class="btn sm" onclick="DUES.amounts()" title="${T('duAmounts')}">⚙︎</button></div>
      <div class="du-list">${list.map(p=>{ const mine=dr.filter(r=>r.player_id===p.id);
        return `<div class="du-row${by[p.id]?' paid':''}">${av(p,'s')}<div class="du-nm"><b>${esc(pname(p))}</b>${mine.length?`<div class="du-recs">${mine.map(r=>`<button class="du-rec${r.day?'':' m'}" onclick="DUES.del(${r.id})">+${fmt(+r.amount)} ₼${r.day?'':` <small>${T('duMonTag')(esc(mShortY(r.month)))}</small>`} ✕</button>`).join('')}</div>`:''}</div>
          <div class="du-btns">${am.map(a=>`<button class="btn sm" onclick="DUES.pay('${p.id}',${a},true)">+${a}</button>`).join('')}<button class="btn sm" onclick="DUES.payQ('${p.id}',true)">…</button></div>
          <span class="du-mark">${by[p.id]?'✓':''}</span></div>`; }).join('')}</div></div>`;
  }
  async function setDay(d){ if(!/^\d{4}-\d\d-\d\d$/.test(d||'')) return; D=d; const y=+d.slice(0,4); if(y!==M.y){ M.y=y; await load(y); } M.m=+d.slice(5,7)-1; draw(); }
  function yearHTML(){
    const P=plist(sumBy(rows)), cell={}; for(const r of rows){ const m=+r.month.slice(5,7)-1; cell[r.player_id+'|'+m]=(cell[r.player_id+'|'+m]||0)+(+r.amount); }
    const colT=Array(12).fill(0); let all=0;
    const body=P.map(p=>{ let t=0; const tds=Array.from({length:12},(_,m)=>{ const v=cell[p.id+'|'+m]||0; t+=v; colT[m]+=v; return `<td class="${v?'y':''}">${v?fmt(v):''}</td>`; }).join(''); all+=t;
      return `<tr><th>${esc(pname(p))}</th>${tds}<td class="t">${t?fmt(t):''}</td></tr>`; }).join('');
    return `<div class="card du-card"><div class="du-mon"><button class="btn sm" onclick="DUES.yr(-1)">‹</button><h2>${M.y}</h2><button class="btn sm" onclick="DUES.yr(1)">›</button></div>
      <div class="du-scroll"><table class="du-y"><thead><tr><th></th>${Array.from({length:12},(_,m)=>`<th>${esc(mShort(m))}</th>`).join('')}<th>${T('duTotal')}</th></tr></thead><tbody>${body}</tbody>
      <tfoot><tr><th>${T('duTotal')}</th>${colT.map(v=>`<td>${v?fmt(v):''}</td>`).join('')}<td class="t">${fmt(all)}</td></tr></tfoot></table></div></div>`;
  }

  async function pay(pid,amount,byDay){
    const {C,toast}=ctx(); amount=Math.round(+amount*100)/100; if(!(amount>0&&amount<=1000)) return;
    const rec=byDay?{player_id:pid,month:D.slice(0,8)+'01',day:D,amount}:{player_id:pid,month:mKey(M.y,M.m),amount};
    const {data,error}=await C.sb.from('dues').insert(rec).select(byDay?'id,player_id,month,day,amount,created_at':'id,player_id,month,amount,created_at').single();
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    rows.push(data); await loadBank(); draw();
  }
  async function del(id){
    const r=rows.find(x=>x.id===id); if(!r) return; const p=S.players[r.player_id];
    if(!confirm(T('duDelQ')(p?pname(p):r.player_id,fmt(+r.amount)))) return;
    const {C,toast}=ctx(); const {error}=await C.sb.from('dues').delete().eq('id',id);
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    rows=rows.filter(x=>x.id!==id); await loadBank(); draw();
  }
  async function wa(byDay){
    const mr=byDay?dayRows():monthRows(), by=sumBy(mr), P=plist(by), paidP=P.filter(p=>by[p.id]), total=mr.reduce((a,r)=>a+(+r.amount),0);
    const short=p=>first(p)+(P.filter(x=>first(x)===first(p)).length>1&&last(p)?' '+last(p)[0]+'.':'');
    const txt=[byDay?T('duWaHeadDay')(dmy(D+'T12:00')):T('duWaHead')(mName(M.y,M.m)),...paidP.map(p=>`${short(p)} +${fmt(by[p.id])} ➕`),'',T('duWaTotal')(fmt(total),paidP.length)].join('\n');
    try{ await navigator.clipboard.writeText(txt); ctx().toast(T('duCopied')); }catch(e){ prompt('',txt); }
  }
  async function setBank(){
    const cur=bank&&bank[0]; const v=prompt(T('duBankQ'),cur?String(+cur.amount):''); if(v==null||!v.trim()) return;
    const amount=Math.round(parseFloat(v.replace(',','.').replace(/[^\d.-]/g,''))*100)/100; if(!isFinite(amount)||amount<0||amount>1000000) return;
    const note=(prompt(T('duBankNoteQ'),'')||'').trim().slice(0,120);
    const {C,toast}=ctx(); const {error}=await C.sb.from('treasury_log').insert({amount,note:note||null});
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    await loadBank(); draw();
  }
  async function addExp(){
    const v=prompt(T('duExpAmtQ'),''); if(v==null||!v.trim()) return;
    const amount=Math.round(parseFloat(v.replace(',','.').replace(/[^\d.]/g,''))*100)/100; if(!(amount>0&&amount<=1000000)) return;
    const what=(prompt(T('duExpWhatQ'),'')||'').trim().slice(0,120); if(!what) return;
    const {C,toast}=ctx(); const {error}=await C.sb.from('expenses').insert({amount,what});
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    await loadBank(); draw();
  }
  async function delExp(id){
    const x=exps.find(e=>e.id===id); if(!x||!confirm(T('duExpDelQ')(x.what,fmt(+x.amount)))) return;
    const {C,toast}=ctx(); const {error}=await C.sb.from('expenses').delete().eq('id',id);
    if(error){ console.warn('[dues]',error); toast(T('duErr')); return; }
    await loadBank(); draw();
  }
  async function mon(d){ let m=M.m+d, y=M.y; if(m<0){m=11;y--;} if(m>11){m=0;y++;} M={y,m}; await load(y); draw(); }
  async function yr(d){ M.y+=d; await load(M.y); draw(); }

  // «Мои взносы» в профиле игрока (видно только ему самому)
  async function mine(){
    const c=ctx(), pid=c.C.profile&&c.C.profile.player_id; if(!pid) return '';
    let kitty='';
    const {data,error}=await c.C.sb.from('dues').select('month,amount').eq('player_id',pid).order('month',{ascending:false}).limit(12);
    if(error) return '';
    // касса видна казначею/админу и игрокам, за которых уже отмечен хотя бы один взнос (так же ограничено в базе)
    if(can()||(data||[]).length){ await loadBank(); kitty=bankHTML(false); }
    const by={}; for(const r of data||[]) by[r.month]=(by[r.month]||0)+(+r.amount);
    const ks=Object.keys(by);
    return kitty+`<div class="card me-card du-mine"><h3>${T('duMine')}</h3>${ks.length?`<div class="du-mine-list">${ks.map(k=>`<span><b>${esc(mName(+k.slice(0,4),+k.slice(5,7)-1))}</b> ${fmt(by[k])} ₼ ✓</span>`).join('')}</div>`:`<p class="muted">${T('duMineNone')}</p>`}</div>`;
  }

  window.DUES={pay,del,wa,mon,yr,mine,bank:setBank,exp:addExp,expDel:delExp,
    payQ:(pid,byDay)=>{ const v=prompt(T('duOtherQ'),''); if(v!=null&&v.trim()) pay(pid,parseFloat(v.replace(',','.')),byDay); },
    day:setDay, dstep:d=>{ const x=new Date(D+'T12:00'); x.setDate(x.getDate()+d); setDay(iso(x)); }, onlyPl:v=>{ onlyPl=v; draw(); },
    view:v=>{ view=v; ls.set('sb.dues.view',v); draw(); }, q:v=>{ q=v; const pos=document.activeElement&&document.activeElement.selectionStart; draw(); const i=document.querySelector('.du-tools input[type=search]'); if(i){ i.focus(); try{ i.setSelectionRange(pos,pos); }catch(e){} } },
    debt:v=>{ onlyDebt=v; draw(); },
    amounts:()=>{ const v=prompt(T('duAmountsQ'),AM().join(', ')); if(v==null) return; const a=v.split(/[,; ]+/).map(x=>parseFloat(x.replace(',','.'))).filter(x=>x>0&&x<=1000).slice(0,4); if(a.length){ ls.set('sb.dues.amounts',a); draw(); } }};
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).dues=page;
})();
