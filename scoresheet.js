/* «Бланк → Excel» (01.12.2026) — для Сергея Молчанова и админа.
   1) фото бумажного бланка → Edge Function scoresheet (Claude) → клетки «игрок × иннинг» (1B, F7, K, e6, пробежка, RBI);
   2) сетка для проверки: любая клетка правится нажатием, статистика пересчитывается сама (считает сайт, не ИИ);
   3) Excel в его формате: берём его текущий Stat.xlsx, добавляем лист игры (например 22-Nov-26) сразу после Total
      и прибавляем цифры в Total; новые игроки — новой строкой. Оформление и формулы (AVG/OBP/SLG/OPS) — как у него.
   Черновик, имена «бланк → Excel» и последний файл хранятся в браузере (localStorage). */
(function(){
  const ALLOWED=['sergey-molchanov'];
  const COLS=['G','AB','R','H','2B','3B','HR','RBI','BB','SAC','E','SO'];   // B..M; H — только синглы, как у Сергея
  const RES=['1B','2B','3B','HR','BB','SAC','E','FC','K','OUT'];
  const L={
    ru:{ssNav:'Бланк → Excel',ssEyebrow:'Статистика',ssTitle:'Бланк → Excel',ssLead:'Сфотографируйте бланк после игры — сайт перепишет клетки, посчитает статистику и соберёт Excel в вашем формате. Проверьте сетку и поправьте, если что-то распознано неверно.',
      ssStep1:'1. Фото бланка',ssPhoto:'📷 Сфотографировать или выбрать фото',ssDate:'Дата игры',ssBusy:'Распознаю бланк… это занимает около 30–60 секунд',ssDone:'Готово! Проверьте клетки ниже — жёлтые ИИ прочитал неуверенно.',
      ssStep2:'2. Проверьте клетки',ssHint:'Нажмите на клетку, чтобы исправить. ● — пробежка, | — RBI.',ssPlayer:'Игрок на бланке',ssXl:'Имя в Excel',ssAddP:'+ игрок',ssAddI:'+ иннинг',ssClear:'Очистить',ssClearQ:'Очистить сетку?',ssDelP:'Удалить игрока?',
      ssStep3:'3. Статистика игры',ssStep4:'4. Excel',ssBase:'Ваш файл Stat.xlsx',ssBaseNone:'Загрузите ваш текущий Stat.xlsx — сайт добавит в него лист этой игры и обновит Total. Дальше сайт запомнит новый файл сам.',ssBaseHas:(n,d)=>`Текущий файл: <b>${n}</b> (обновлён ${d})`,ssUpload:'Загрузить Stat.xlsx',ssReplace:'Заменить файл',
      ssMake:'⬇ Скачать Excel',ssMade:'Файл готов. Он же сохранён здесь как текущий — в следующий раз загружать не нужно.',ssExists:n=>`Лист «${n}» уже есть в файле — эта игра уже добавлена. Поменяйте дату или удалите лист в Excel.`,ssNoRows:'Сначала заполните сетку.',
      ssEdit:'Клетка',ssInn:'иннинг',ssRun:'Добежал до дома (пробежка)',ssRbi:'RBI',ssNone:'Пусто',ssSave:'Сохранить',ssSeen:'ИИ увидел:',
      ssErr:{forbidden:'Эта функция доступна только Сергею и админу.',limit:'Лимит на сегодня исчерпан (20 фото). Попробуйте завтра.',no_key:'Распознавание ещё не настроено: админ должен добавить ключ ANTHROPIC_API_KEY в Supabase.',nofn:'Распознавание ещё не подключено (Edge Function scoresheet). Напишите админу.',bad_image:'Не получилось прочитать фото. Попробуйте другое.',ai:'ИИ сейчас недоступен. Попробуйте через минуту.',parse:'ИИ ответил непонятно. Попробуйте ещё раз или сделайте фото ровнее.',def:'Не получилось распознать. Попробуйте ещё раз.'},
      ssOnly:'Эта страница — для ведущего статистику.',ssLogin:'Войдите, чтобы открыть страницу.',ssXlErr:'Не получилось прочитать Excel. Это точно файл .xlsx?',ssTip:'Совет: снимайте прямо на сайте камерой телефона, сверху и при хорошем свете, чтобы бланк был целиком и ровно. Фото, пересланные через WhatsApp, сжаты — мелкие кружки 1B/2B/3B на них не видны.'},
    az:{ssNav:'Blank → Excel',ssEyebrow:'Statistika',ssTitle:'Blank → Excel',ssLead:'Oyundan sonra blankın şəklini çəkin — sayt xanaları köçürəcək, statistikanı hesablayacaq və Excel-i sizin formatda hazırlayacaq. Şəbəkəni yoxlayın və səhv varsa düzəldin.',
      ssStep1:'1. Blankın şəkli',ssPhoto:'📷 Şəkil çək və ya seç',ssDate:'Oyunun tarixi',ssBusy:'Blank oxunur… təxminən 30–60 saniyə',ssDone:'Hazırdır! Aşağıdakı xanaları yoxlayın — sarılar şübhəlidir.',
      ssStep2:'2. Xanaları yoxlayın',ssHint:'Düzəltmək üçün xanaya basın. ● — ran, | — RBI.',ssPlayer:'Blankda oyunçu',ssXl:'Excel-də ad',ssAddP:'+ oyunçu',ssAddI:'+ inninq',ssClear:'Təmizlə',ssClearQ:'Şəbəkə təmizlənsin?',ssDelP:'Oyunçu silinsin?',
      ssStep3:'3. Oyunun statistikası',ssStep4:'4. Excel',ssBase:'Sizin Stat.xlsx faylınız',ssBaseNone:'Cari Stat.xlsx faylınızı yükləyin — sayt ona bu oyunun vərəqini əlavə edəcək və Total-ı yeniləyəcək. Sonra yeni faylı özü yadda saxlayacaq.',ssBaseHas:(n,d)=>`Cari fayl: <b>${n}</b> (${d} yenilənib)`,ssUpload:'Stat.xlsx yüklə',ssReplace:'Faylı dəyiş',
      ssMake:'⬇ Excel-i yüklə',ssMade:'Fayl hazırdır. O, burada cari fayl kimi saxlanıldı — növbəti dəfə yükləmək lazım deyil.',ssExists:n=>`«${n}» vərəqi faylda artıq var — bu oyun artıq əlavə olunub. Tarixi dəyişin və ya vərəqi Excel-də silin.`,ssNoRows:'Əvvəlcə şəbəkəni doldurun.',
      ssEdit:'Xana',ssInn:'inninq',ssRun:'Evə çatdı (ran)',ssRbi:'RBI',ssNone:'Boş',ssSave:'Yadda saxla',ssSeen:'Süni intellekt gördü:',
      ssErr:{forbidden:'Bu funksiya yalnız Sergey və admin üçündür.',limit:'Bugünkü limit bitib (20 şəkil). Sabah yoxlayın.',no_key:'Tanıma hələ qurulmayıb: admin Supabase-ə ANTHROPIC_API_KEY əlavə etməlidir.',nofn:'Tanıma hələ qoşulmayıb (Edge Function scoresheet). Adminə yazın.',bad_image:'Şəkli oxumaq alınmadı. Başqasını yoxlayın.',ai:'Süni intellekt hazırda əlçatan deyil. Bir dəqiqədən sonra yoxlayın.',parse:'Cavab aydın deyil. Yenidən cəhd edin və ya şəkli düz çəkin.',def:'Tanımaq alınmadı. Yenidən cəhd edin.'},
      ssOnly:'Bu səhifə statistikanı aparan üçündür.',ssLogin:'Səhifəni açmaq üçün daxil olun.',ssXlErr:'Excel-i oxumaq alınmadı. Bu .xlsx faylıdır?',ssTip:'Məsləhət: birbaşa saytda telefon kamerası ilə, yuxarıdan və yaxşı işıqda çəkin. WhatsApp ilə göndərilən şəkillər sıxılır — kiçik 1B/2B/3B dairələri görünmür.'},
    en:{ssNav:'Scoresheet → Excel',ssEyebrow:'Stats',ssTitle:'Scoresheet → Excel',ssLead:'Take a photo of the scoresheet after the game — the site transcribes the cells, computes the stats and builds the Excel in your format. Check the grid and fix anything misread.',
      ssStep1:'1. Scoresheet photo',ssPhoto:'📷 Take or choose a photo',ssDate:'Game date',ssBusy:'Reading the scoresheet… about 30–60 seconds',ssDone:'Done! Check the cells below — yellow ones are uncertain.',
      ssStep2:'2. Check the cells',ssHint:'Tap a cell to fix it. ● — run, | — RBI.',ssPlayer:'Player on sheet',ssXl:'Name in Excel',ssAddP:'+ player',ssAddI:'+ inning',ssClear:'Clear',ssClearQ:'Clear the grid?',ssDelP:'Remove player?',
      ssStep3:'3. Game stats',ssStep4:'4. Excel',ssBase:'Your Stat.xlsx',ssBaseNone:'Upload your current Stat.xlsx — the site adds this game\'s sheet and updates Total. Afterwards it remembers the new file.',ssBaseHas:(n,d)=>`Current file: <b>${n}</b> (updated ${d})`,ssUpload:'Upload Stat.xlsx',ssReplace:'Replace file',
      ssMake:'⬇ Download Excel',ssMade:'The file is ready and saved here as the current one — no need to upload it next time.',ssExists:n=>`Sheet “${n}” already exists — this game was already added. Change the date or delete the sheet in Excel.`,ssNoRows:'Fill in the grid first.',
      ssEdit:'Cell',ssInn:'inning',ssRun:'Scored a run',ssRbi:'RBI',ssNone:'Empty',ssSave:'Save',ssSeen:'AI saw:',
      ssErr:{forbidden:'This tool is only for Sergey and the admin.',limit:'Daily limit reached (20 photos). Try tomorrow.',no_key:'Recognition is not set up: the admin must add ANTHROPIC_API_KEY in Supabase.',nofn:'Recognition is not connected yet (Edge Function scoresheet). Message the admin.',bad_image:'Could not read the photo. Try another one.',ai:'The AI is unavailable right now. Try again in a minute.',parse:'The AI answer was unclear. Try again or take a straighter photo.',def:'Recognition failed. Try again.'},
      ssOnly:'This page is for the stats keeper.',ssLogin:'Sign in to open this page.',ssXlErr:'Could not read the Excel. Is it an .xlsx file?',ssTip:'Tip: shoot right here with the phone camera, from above in good light. Photos forwarded via WhatsApp are compressed and the small 1B/2B/3B circles get lost.'}};
  for(const l of ['ru','az','en']) Object.assign(I18N[l],L[l]);

  const ctx=()=>CL.ctx(), esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}};
  function can(){ try{ const c=ctx(); return !!c.C.user&&(c.isAdmin()||ALLOWED.includes((c.C.profile||{}).player_id)); }catch(e){ return false; } }
  window.SHEET_OK=can;

  const lastSunday=()=>{ const d=new Date(); d.setDate(d.getDate()-((d.getDay()+7)%7)); return d.toISOString().slice(0,10); };
  let D=ls.get('sb.sheet.draft',null)||{date:lastSunday(),innings:9,players:[]};
  const NAMES=ls.get('sb.sheet.names',{});
  const save=()=>ls.set('sb.sheet.draft',D);

  /* ---------- статистика из клеток ---------- */
  function stat(p){
    const s={G:1,AB:0,R:0,H:0,'2B':0,'3B':0,HR:0,RBI:0,BB:0,SAC:0,E:0,SO:0};
    for(const c of Object.values(p.cells||{})){ if(!c||!c.res) continue;
      if(['1B','2B','3B','HR','E','FC','K','OUT'].includes(c.res)) s.AB++;
      if(c.res==='1B') s.H++; else if(c.res==='2B'||c.res==='3B'||c.res==='HR') s[c.res]++;
      else if(c.res==='BB') s.BB++; else if(c.res==='SAC') s.SAC++; else if(c.res==='E') s.E++; else if(c.res==='K') s.SO++;
      if(c.run) s.R++; s.RBI+=(+c.rbi||0); }
    return s;
  }
  const rate=(a,b)=>b?Math.round(a/b*1000)/1000:0;
  function rates(s){ const h=s.H+s['2B']+s['3B']+s.HR, avg=rate(h,s.AB), obp=rate(h+s.BB+s.E,s.AB+s.BB+s.SAC+s.E), slg=rate(s.H+2*s['2B']+3*s['3B']+4*s.HR,s.AB);
    return {AVG:avg,OBP:obp,SLG:slg,OPS:Math.round((obp+slg)*1000)/1000}; }
  const f3=v=>v.toFixed(3).replace('.',',');

  /* ---------- страница ---------- */
  function page(){
    const c=ctx(); c.C.page='sheet';
    if(!c.C.ready&&!c.C.failed){ app().innerHTML='<div class="loading">…</div>'; return; }
    if(!c.C.user){ app().innerHTML=`<div class="card empty"><h2>${T('ssTitle')}</h2><p>${T('ssLogin')}</p><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button></div>`; return; }
    if(!can()){ app().innerHTML=`<div class="card empty"><h2>${T('ssTitle')}</h2><p>${T('ssOnly')}</p></div>`; return; }
    const base=ls.get('sb.sheet.xlsx',null);
    app().innerHTML=`<div class="pagehead"><span class="eyebrow">${T('ssEyebrow')}</span><h1>${T('ssTitle')}</h1><p class="muted">${T('ssLead')}</p></div>
      <div class="card ss-card"><h3>${T('ssStep1')}</h3>
        <div class="ss-row"><label class="btn pri ss-photo"><input type="file" accept="image/*" hidden onchange="SHEET.photo(this)">${T('ssPhoto')}</label>
          <label class="ss-date">${T('ssDate')} <input type="date" value="${esc(D.date)}" onchange="SHEET.date(this.value)"></label></div>
        <div class="ss-st" id="ss-st"><span class="muted">${T('ssTip')}</span></div></div>
      <div class="card ss-card"><div class="ss-h"><h3>${T('ssStep2')}</h3><div class="ss-tools"><button class="btn sm" onclick="SHEET.addP()">${T('ssAddP')}</button><button class="btn sm" onclick="SHEET.addI()">${T('ssAddI')}</button>${D.players.length?`<button class="btn sm" onclick="SHEET.clear()">${T('ssClear')}</button>`:''}</div></div>
        <p class="muted ss-hint">${T('ssHint')}</p><div class="ss-scroll" id="ss-grid">${grid()}</div></div>
      <div class="card ss-card"><h3>${T('ssStep3')}</h3><div class="ss-scroll" id="ss-sum">${summary()}</div></div>
      <div class="card ss-card"><h3>${T('ssStep4')}</h3>
        <p class="ss-base">${base?T('ssBaseHas')(esc(base.name),new Date(base.at).toLocaleDateString()):T('ssBaseNone')}</p>
        <div class="ss-row"><label class="btn sm"><input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden onchange="SHEET.base(this)">${T(base?'ssReplace':'ssUpload')}</label>
          <button class="btn pri" onclick="SHEET.make()" ${base?'':'disabled'}>${T('ssMake')}</button></div>
        <div class="ss-st" id="ss-xl"></div></div>`;
    names();
  }
  function cellHTML(p,pi,i){
    const c=(p.cells||{})[i]; const k=c&&c.res;
    const cls=!k?'':['1B','2B','3B','HR'].includes(k)?'hit':k==='BB'||k==='SAC'?'bb':k==='E'||k==='FC'?'fc':'out';
    return `<button class="ss-c ${cls}${c&&c.unsure?' uns':''}" onclick="SHEET.edit(${pi},${i})" title="${esc(c&&c.txt||'')}">${k?`<b>${esc(k)}</b>${c.run?'<i class="ss-run">●</i>':''}${c.rbi?`<i class="ss-rbi">${'|'.repeat(Math.min(4,c.rbi))}</i>`:''}`:''}</button>`;
  }
  function grid(){
    // одна колонка: имя как в Excel (подсказки из вкладки Total), можно исправить; имя с бланка — во всплывающей подсказке (17.12.2026)
    let h=`<table class="ss-g"><thead><tr><th class="ss-n">${T('ssXl')}</th>${Array.from({length:D.innings},(_,i)=>`<th>${i+1}</th>`).join('')}</tr></thead><tbody>`;
    D.players.forEach((p,pi)=>{ h+=`<tr><td class="ss-n" title="${esc(T('ssPlayer')+': '+p.name)}"><input list="ss-names" value="${esc(p.xl||p.name)}" onchange="SHEET.px(${pi},this.value)"><button class="ss-del" onclick="SHEET.delP(${pi})" aria-label="×">×</button></td>
      ${Array.from({length:D.innings},(_,i)=>`<td>${cellHTML(p,pi,i+1)}</td>`).join('')}</tr>`; });
    return h+'</tbody></table><datalist id="ss-names"></datalist>';
  }
  function summary(){
    if(!D.players.length) return `<p class="muted">—</p>`;
    let h=`<table class="ss-s"><thead><tr><th>Player</th>${COLS.map(k=>`<th>${k}</th>`).join('')}<th>AVG</th><th>OBP</th><th>SLG</th><th>OPS</th></tr></thead><tbody>`;
    for(const p of D.players){ const s=stat(p), r=rates(s); h+=`<tr><td>${esc(p.xl||p.name)}</td>${COLS.map(k=>`<td>${s[k]||''}</td>`).join('')}<td>${f3(r.AVG)}</td><td>${f3(r.OBP)}</td><td>${f3(r.SLG)}</td><td>${f3(r.OPS)}</td></tr>`; }
    return h+'</tbody></table>';
  }
  function redraw(){ const g=document.getElementById('ss-grid'), s=document.getElementById('ss-sum'); if(g) g.innerHTML=grid(); if(s) s.innerHTML=summary(); names(); save(); }
  async function names(){ const dl=document.getElementById('ss-names'); if(!dl) return; const list=await totalNames(); dl.innerHTML=list.map(n=>`<option value="${esc(n)}">`).join(''); }
  const st=(id,html,cls)=>{ const e=document.getElementById(id); if(e){ e.className='ss-st'+(cls?' '+cls:''); e.innerHTML=html; } };

  /* ---------- редактор клетки ---------- */
  function edit(pi,inn){
    const p=D.players[pi]; if(!p) return; const c=Object.assign({res:'',run:false,rbi:0},(p.cells||{})[inn]||{});
    const {openModal,sheetHead}=ctx();
    openModal(sheetHead(`${esc(p.xl||p.name)} · ${inn} ${T('ssInn')}`)+`<form class="cl-form ss-ed" onsubmit="return SHEET.put(event,${pi},${inn})">
      ${c.txt?`<p class="muted">${T('ssSeen')} <b>${esc(c.txt)}</b></p>`:''}
      <div class="ss-chips">${['',...RES].map(r=>`<label><input type="radio" name="res" value="${r}" ${c.res===r?'checked':''}><span>${r||T('ssNone')}</span></label>`).join('')}</div>
      <label class="ss-chk"><input type="checkbox" name="run" ${c.run?'checked':''}> ${T('ssRun')}</label>
      <label class="ss-rbiin">${T('ssRbi')} <input type="number" name="rbi" min="0" max="4" value="${+c.rbi||0}"></label>
      <button class="btn pri big" type="submit">${T('ssSave')}</button></form>`);
  }
  function put(ev,pi,inn){
    ev.preventDefault(); const f=ev.target, p=D.players[pi]; p.cells=p.cells||{};
    const res=(f.querySelector('input[name=res]:checked')||{}).value||'';
    if(!res) delete p.cells[inn]; else p.cells[inn]={...(p.cells[inn]||{}),res,run:f.run.checked,rbi:Math.max(0,Math.min(4,+f.rbi.value||0)),unsure:false};
    ctx().closeModal(); redraw(); return false;
  }

  /* ---------- распознавание ---------- */
  // обзор всего бланка + 4 увеличенные четверти (с перекрытием) — ИИ уменьшает каждую картинку примерно до 1568 px,
  // и на целом бланке мелкие подписи «1B 2B 3B HR SAC BB» с кружками не читаются (01.12.2026)
  async function shrink(file){
    let img; try{ img=await createImageBitmap(file,{imageOrientation:'from-image'}); }
    catch(e){ img=await new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=URL.createObjectURL(file); }); }
    const W=img.width||img.naturalWidth, H=img.height||img.naturalHeight, MAX=1568;
    const cut=(x,y,w,h,up)=>{ const k=up?MAX/Math.max(w,h):Math.min(1,MAX/Math.max(w,h)), cv=document.createElement('canvas'); cv.width=Math.round(w*k); cv.height=Math.round(h*k);
      const c=cv.getContext('2d'); c.imageSmoothingQuality='high'; c.drawImage(img,x,y,w,h,0,0,cv.width,cv.height); return {data:cv.toDataURL('image/jpeg',.9).split(',')[1],mime:'image/jpeg'}; };
    const out=[cut(0,0,W,H)];
    // четверти отправляем всегда; маленькие фото (например из WhatsApp) увеличиваем — ИИ видит кружки крупнее
    const cw=Math.round(W*.56), ch=Math.round(H*.56);
    for(const [x,y] of [[0,0],[W-cw,0],[0,H-ch],[W-cw,H-ch]]) out.push(cut(x,y,cw,ch,true));
    return out;
  }
  async function photo(inp){
    const f=inp.files&&inp.files[0]; inp.value=''; if(!f) return;
    st('ss-st',`<span class="ss-spin"></span> ${T('ssBusy')}`);
    try{
      const images=await shrink(f), {C}=ctx();
      const {data,error}=await C.sb.functions.invoke('scoresheet',{body:{images}});
      if(error){ let code='def'; try{ const r=error.context; if(r&&r.status===404) code='nofn'; else { const j=await r.json(); code=j.error||'def'; console.warn('[sheet] server',j); if(j.detail||j.stop) window.__ssDetail=(j.stop||'')+' '+(j.detail||''); } }catch(e){ if(/Failed to send|fetch/i.test(error.message||'')) code='nofn'; } throw Object.assign(new Error(code),{code}); }
      if(!data||!data.ok||!data.sheet) throw Object.assign(new Error('parse'),{code:'parse'});
      fill(data.sheet); st('ss-st',T('ssDone'),'ok');
    }catch(e){ console.warn('[sheet]',e); const E=T('ssErr'); st('ss-st',(E[e.code]||E.def)+(window.__ssDetail?`<br><small class="muted">${esc(window.__ssDetail)}</small>`:''),'err'); window.__ssDetail=''; }
  }
  const norm=n=>String(n||'').toLowerCase().replace(/[^a-zа-яёəğıöşüç]/g,'');
  function guessWith(tn){ const N=tn.map(norm);
    return n=>{ const k=norm(n); if(!k) return ''; const saved=NAMES[String(n).trim().toLowerCase()]; if(saved) return saved;
      let i=N.indexOf(k); if(i>=0) return tn[i];
      const pre=N.map((x,j)=>x.startsWith(k)?j:-1).filter(j=>j>=0); if(pre.length===1) return tn[pre[0]];
      return String(n).trim(); }; }
  async function regroup(){ const g=guessWith(await totalNames()); D.players.forEach(p=>{ if(!p.xl||p.xl===p.name.trim()) p.xl=g(p.name); }); save(); }
  async function fill(sh){
    const guess=guessWith(await totalNames());
    D.players=(sh.players||[]).filter(p=>p&&p.name).map(p=>{ const cells={};
      for(const c of p.cells||[]){ const i=+c.inn; if(!i||!RES.includes(c.res)) continue; cells[i]={res:c.res,run:!!c.run,rbi:Math.max(0,Math.min(4,+c.rbi||0)),txt:String(c.txt||'').slice(0,60),unsure:!!c.unsure}; }
      const name=String(p.name).trim(); return {name,xl:guess(name),cells}; });
    D.innings=Math.max(9,+sh.innings||0,...D.players.flatMap(p=>Object.keys(p.cells).map(Number)));
    page();
  }

  /* ---------- Excel (JSZip, правка XML его файла) ---------- */
  const NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main', RNS='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const b64ToBuf=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)), bufToB64=u=>{ let s=''; for(let i=0;i<u.length;i+=32768) s+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); return btoa(s); };
  let jszipP=null; const loadZip=()=>jszipP||(jszipP=window.JSZip?Promise.resolve(window.JSZip):new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='vendor/jszip.min.js'; s.onload=()=>ok(window.JSZip); s.onerror=no; document.head.appendChild(s); }));
  const parse=x=>new DOMParser().parseFromString(x,'application/xml'), ser=d=>new XMLSerializer().serializeToString(d);
  const colIdx=a=>{ let n=0; for(const ch of a.replace(/\d+/g,'')) n=n*26+ch.charCodeAt(0)-64; return n; }, colName=n=>{ let s=''; while(n){ const m=(n-1)%26; s=String.fromCharCode(65+m)+s; n=(n-1-m)/26|0; } return s; };
  async function openBook(buf){
    const JSZip=await loadZip(), zip=await JSZip.loadAsync(buf);
    const wb=parse(await zip.file('xl/workbook.xml').async('string')), rels=parse(await zip.file('xl/_rels/workbook.xml.rels').async('string'));
    const relT={}; for(const r of rels.getElementsByTagName('Relationship')) relT[r.getAttribute('Id')]=r.getAttribute('Target');
    const sheets=[...wb.getElementsByTagNameNS(NS,'sheet')].map(s=>({name:s.getAttribute('name'),rid:s.getAttributeNS(RNS,'id')||s.getAttribute('r:id'),el:s})).map(s=>({...s,path:'xl/'+relT[s.rid].replace(/^\/?xl\//,'')}));
    let ss=[]; const sf=zip.file('xl/sharedStrings.xml');
    if(sf){ const d=parse(await sf.async('string')); ss=[...d.getElementsByTagNameNS(NS,'si')].map(si=>[...si.getElementsByTagNameNS(NS,'t')].map(t=>t.textContent).join('')); }
    return {zip,wb,rels,sheets,ss};
  }
  function cellText(c,ss){ if(!c) return ''; const t=c.getAttribute('t'), v=c.getElementsByTagNameNS(NS,'v')[0];
    if(t==='s') return ss[+(v&&v.textContent)]||''; if(t==='inlineStr') return [...c.getElementsByTagNameNS(NS,'t')].map(x=>x.textContent).join(''); return v?v.textContent:''; }
  const rowsOf=d=>[...d.getElementsByTagNameNS(NS,'row')];
  const cellOf=(row,ref)=>[...row.getElementsByTagNameNS(NS,'c')].find(c=>c.getAttribute('r')===ref);
  async function totalNames(){
    const base=ls.get('sb.sheet.xlsx',null); if(!base) return [];
    if(totalNames.cache&&totalNames.cache.at===base.at) return totalNames.cache.list;
    try{ const B=await openBook(b64ToBuf(base.b64)), T0=B.sheets.find(s=>s.name.toLowerCase()==='total')||B.sheets[0];
      const d=parse(await B.zip.file(T0.path).async('string'));
      const list=rowsOf(d).slice(1).map(r=>cellText(cellOf(r,'A'+r.getAttribute('r')),B.ss).trim()).filter(Boolean);
      totalNames.cache={at:base.at,list}; return list; }catch(e){ return []; }
  }
  const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const sheetName=iso=>{ const [y,m,d]=iso.split('-').map(Number); return `${d}-${MON[m-1]}-${String(y).slice(2)}`; };
  const xesc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const FORM=r=>[`ROUND((E${r}+F${r}+G${r}+H${r})/C${r},3)`,`ROUND((SUM(E${r}:H${r})+J${r}+L${r})/(C${r}+J${r}+K${r}+L${r}),3)`,`ROUND(SUM(E${r},F${r}*2,G${r}*3,H${r}*4)/C${r},3)`,`SUM(O${r}:P${r})`];

  async function build(base,rows,name){
    const B=await openBook(base), {zip,wb,rels,sheets}=B;
    if(sheets.some(s=>s.name===name)) throw Object.assign(new Error('exists'),{code:'exists'});
    const tot=sheets.find(s=>s.name.toLowerCase()==='total')||sheets[0], tpl=sheets.find(s=>s!==tot)||tot;
    // стили берём с листа-образца: заголовок (A1), имя (A2), число (B2), формула (N2)
    const tplX=await zip.file(tpl.path).async('string'), tplD=parse(tplX), tr=rowsOf(tplD);
    const sOf=(ref,def)=>{ const r=tr.find(x=>x.getAttribute('r')===ref.replace(/\D/g,'')); const c=r&&cellOf(r,ref); return c&&c.getAttribute('s')||def; };
    const S={hd:sOf('A1','0'),nm:sOf('A2','0'),num:sOf('B2','0'),fm:sOf('N2','0')};
    const cols=(tplX.match(/<cols>[\s\S]*?<\/cols>/)||[''])[0], hr=(tplX.match(/<row r="1"[^>]*\sht="([\d.]+)"/)||[])[1]||'18';
    const HEAD=['Player',...COLS,'AVG','OBP','SLG','OPS'];
    let sd=`<row r="1" spans="1:17" ht="${hr}" customHeight="1">`+HEAD.map((h,i)=>`<c r="${colName(i+1)}1" s="${S.hd}" t="inlineStr"><is><t>${h}</t></is></c>`).join('')+'</row>';
    rows.forEach((p,i)=>{ const r=i+2, s=p.s; sd+=`<row r="${r}" spans="1:17"><c r="A${r}" s="${S.nm}" t="inlineStr"><is><t>${xesc(p.xl)}</t></is></c>`+
      COLS.map((k,j)=>`<c r="${colName(j+2)}${r}" s="${S.num}"${s[k]?`><v>${s[k]}</v></c>`:'/>'}`).join('')+FORM(r).map((f,j)=>`<c r="${colName(j+14)}${r}" s="${S.fm}"><f>${f}</f></c>`).join('')+'</row>'; });
    const newX=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="${NS}" xmlns:r="${RNS}"><sheetPr><tabColor rgb="FFFF0000"/></sheetPr><dimension ref="A1:Q${rows.length+1}"/><sheetViews><sheetView tabSelected="1" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/>${cols}<sheetData>${sd}</sheetData><pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>`;
    // Total: прибавить цифры; новые игроки — новые строки со стилем строки 2
    const tX=await zip.file(tot.path).async('string'), tD=parse(tX), sdEl=tD.getElementsByTagNameNS(NS,'sheetData')[0];
    let trs=rowsOf(tD); const r2=trs.find(x=>x.getAttribute('r')==='2'), st2={};
    if(r2) for(const c of r2.getElementsByTagNameNS(NS,'c')) st2[colIdx(c.getAttribute('r'))]=c.getAttribute('s');
    const byName={}; let last=1;
    for(const r of trs){ const n=+r.getAttribute('r'), nm=cellText(cellOf(r,'A'+n),B.ss).trim(); if(nm&&n>1){ byName[nm.toLowerCase()]=r; last=Math.max(last,n); } }
    const mk=(tag)=>tD.createElementNS(NS,tag);
    const setNum=(row,ref,val,s)=>{ let c=cellOf(row,ref); if(!c){ c=mk('c'); c.setAttribute('r',ref); if(s) c.setAttribute('s',s); insertCell(row,c); }
      c.removeAttribute('t'); while(c.firstChild) c.removeChild(c.firstChild); if(val){ const v=mk('v'); v.textContent=String(val); c.appendChild(v); } };
    const insertCell=(row,c)=>{ const n=colIdx(c.getAttribute('r')); const after=[...row.getElementsByTagNameNS(NS,'c')].find(x=>colIdx(x.getAttribute('r'))>n); row.insertBefore(c,after||null); };
    const dropCache=row=>{ for(const c of row.getElementsByTagNameNS(NS,'c')){ if(c.getElementsByTagNameNS(NS,'f')[0]){ const v=c.getElementsByTagNameNS(NS,'v')[0]; if(v) c.removeChild(v); } } };
    for(const p of rows){
      let row=byName[p.xl.trim().toLowerCase()];
      if(row){ const n=row.getAttribute('r'); COLS.forEach((k,j)=>{ const ref=colName(j+2)+n, old=+cellText(cellOf(row,ref),B.ss)||0; setNum(row,ref,old+(p.s[k]||0),st2[j+2]); }); dropCache(row); continue; }
      last++; const n=String(last); row=trs.find(x=>x.getAttribute('r')===n);
      if(!row){ row=mk('row'); row.setAttribute('r',n); const after=trs.find(x=>+x.getAttribute('r')>last); sdEl.insertBefore(row,after||null); trs=rowsOf(tD); }
      while(row.firstChild) row.removeChild(row.firstChild); row.setAttribute('spans','1:17');
      const a=mk('c'); a.setAttribute('r','A'+n); a.setAttribute('s',st2[1]||S.nm); a.setAttribute('t','inlineStr'); const is=mk('is'), t=mk('t'); t.textContent=p.xl; is.appendChild(t); a.appendChild(is); row.appendChild(a);
      COLS.forEach((k,j)=>{ const c=mk('c'); c.setAttribute('r',colName(j+2)+n); c.setAttribute('s',st2[j+2]||S.num); if(p.s[k]){ const v=mk('v'); v.textContent=String(p.s[k]); c.appendChild(v); } row.appendChild(c); });
      FORM(n).forEach((f,j)=>{ const c=mk('c'); c.setAttribute('r',colName(j+14)+n); c.setAttribute('s',st2[j+14]||S.fm); const fe=mk('f'); fe.textContent=f; c.appendChild(fe); row.appendChild(c); });
      byName[p.xl.trim().toLowerCase()]=row;
    }
    const dim=tD.getElementsByTagNameNS(NS,'dimension')[0]; if(dim){ const m=/:([A-Z]+)(\d+)/.exec(dim.getAttribute('ref')||''); const lc=m?Math.max(colIdx(m[1]),17):17, lr=Math.max(m?+m[2]:1,last); dim.setAttribute('ref',`A1:${colName(lc)}${lr}`); }
    zip.file(tot.path,ser(tD).replace(/ tabSelected="1"/g,''));
    for(const s of sheets) if(s!==tot){ const x=await zip.file(s.path).async('string'); zip.file(s.path,x.replace(/ tabSelected="1"/g,'')); }
    // новый лист: файл, связь, тип, место сразу после Total, активная вкладка, пересчёт формул при открытии
    let k=1; while(zip.file(`xl/worksheets/sheet${k}.xml`)) k++; const path=`xl/worksheets/sheet${k}.xml`; zip.file(path,newX);
    const R=rels.documentElement, ids=[...rels.getElementsByTagName('Relationship')].map(r=>+(r.getAttribute('Id')||'').replace(/\D/g,'')||0);
    const rid='rId'+(Math.max(0,...ids)+1), rel=rels.createElementNS(R.namespaceURI,'Relationship');
    rel.setAttribute('Id',rid); rel.setAttribute('Type','http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet'); rel.setAttribute('Target',`worksheets/sheet${k}.xml`); R.appendChild(rel);
    for(const r of [...rels.getElementsByTagName('Relationship')]) if(/calcChain/.test(r.getAttribute('Type'))) R.removeChild(r);
    zip.remove('xl/calcChain.xml'); zip.file('xl/_rels/workbook.xml.rels',ser(rels));
    const ct=parse(await zip.file('[Content_Types].xml').async('string')), CT=ct.documentElement, ov=ct.createElementNS(CT.namespaceURI,'Override');
    ov.setAttribute('PartName','/'+path); ov.setAttribute('ContentType','application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml'); CT.appendChild(ov);
    for(const o of [...ct.getElementsByTagName('Override')]) if(/calcChain/.test(o.getAttribute('PartName'))) CT.removeChild(o);
    zip.file('[Content_Types].xml',ser(ct));
    const sh=wb.createElementNS(NS,'sheet'), maxId=Math.max(0,...sheets.map(s=>+s.el.getAttribute('sheetId')||0));
    sh.setAttribute('name',name); sh.setAttribute('sheetId',String(maxId+1)); sh.setAttributeNS(RNS,'r:id',rid);
    tot.el.parentNode.insertBefore(sh,tot.el.nextSibling);
    const pos=[...wb.getElementsByTagNameNS(NS,'sheet')].indexOf(sh), bv=wb.getElementsByTagNameNS(NS,'workbookView')[0]; if(bv){ bv.setAttribute('activeTab',String(pos)); bv.removeAttribute('firstSheet'); }
    let cp=wb.getElementsByTagNameNS(NS,'calcPr')[0]; if(!cp){ cp=wb.createElementNS(NS,'calcPr'); const ext=wb.getElementsByTagNameNS(NS,'extLst')[0]; wb.documentElement.insertBefore(cp,ext||null); } cp.setAttribute('fullCalcOnLoad','1');
    zip.file('xl/workbook.xml',ser(wb));
    return await zip.generateAsync({type:'uint8array',compression:'DEFLATE'});
  }
  async function base(inp){
    const f=inp.files&&inp.files[0]; inp.value=''; if(!f) return;
    try{ const buf=new Uint8Array(await f.arrayBuffer()); await openBook(buf);
      if(!ls.set('sb.sheet.xlsx',{name:f.name,at:Date.now(),b64:bufToB64(buf)})) throw new Error('storage');
      totalNames.cache=null; await regroup(); page(); }
    catch(e){ console.warn('[sheet]',e); st('ss-xl',T('ssXlErr'),'err'); }
  }
  async function make(){
    const b=ls.get('sb.sheet.xlsx',null); if(!b) return;
    const rows=D.players.filter(p=>Object.keys(p.cells||{}).length).map(p=>({xl:(p.xl||p.name).trim(),s:stat(p)}));
    if(!rows.length){ st('ss-xl',T('ssNoRows'),'err'); return; }
    const name=sheetName(D.date);
    try{
      const out=await build(b64ToBuf(b.b64),rows,name);
      D.players.forEach(p=>{ if(p.xl&&p.name.trim()) NAMES[p.name.trim().toLowerCase()]=p.xl.trim(); }); ls.set('sb.sheet.names',NAMES);
      ls.set('sb.sheet.xlsx.prev',b); ls.set('sb.sheet.xlsx',{name:b.name,at:Date.now(),b64:bufToB64(out)}); totalNames.cache=null;
      const url=URL.createObjectURL(new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
      const a=document.createElement('a'); a.href=url; a.download=b.name||'Stat.xlsx'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
      st('ss-xl',T('ssMade'),'ok');
    }catch(e){ console.warn('[sheet]',e); st('ss-xl',e.code==='exists'?T('ssExists')(name):T('ssXlErr'),'err'); }
  }

  window.SHEET={photo,edit,put,base,make,
    date:v=>{ D.date=v||lastSunday(); save(); },
    pn:(i,v)=>{ D.players[i].name=v; save(); }, px:(i,v)=>{ const q=D.players[i]; q.xl=v; if(!q.name.trim()) q.name=v; redraw(); },
    addP:()=>{ D.players.push({name:'',xl:'',cells:{}}); redraw(); }, addI:()=>{ D.innings=Math.min(15,D.innings+1); redraw(); },
    delP:i=>{ if(confirm(T('ssDelP'))){ D.players.splice(i,1); redraw(); } },
    clear:()=>{ if(confirm(T('ssClearQ'))){ D={date:lastSunday(),innings:9,players:[]}; save(); page(); } },
    _build:build,_stat:stat};
  (window.FEATURE_ROUTES=window.FEATURE_ROUTES||{}).sheet=page;
})();
