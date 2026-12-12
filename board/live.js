// Табло → онлайн-счёт на сайте (12.12.2026).
// Подключается в board/index.html после основного скрипта. После каждого нажатия (save) отправляет
// счёт, иннинг и названия/цвета команд в таблицу live_games (та же, что у полной записи игры) —
// зрители видят счёт на странице «Онлайн», а оверлей ../overlay/ показывает его поверх видео в PRISM.
// Вход общий с сайтом (тот же адрес softball.az): если на этом iPad сайт открыт под админом — всё работает само.
// Без интернета табло работает как раньше; при появлении сети отправит последний счёт.
(function(){
'use strict';
const SB_URL='https://walqgchpwehlaqgizwxj.supabase.co';
const SB_KEY='sb_publishable_p4odhSPoZi-rvOKZ9-9Ngg_P6lA9ehM';
const ON='sbBoard.live';
const X={sb:null,user:null,role:null,state:'load',err:'',last:'',lastAt:0,timer:null,retry:null};
let enabled=localStorage.getItem(ON)==='1';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hm=t=>new Date(t).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'});

const st=document.createElement('style');
st.textContent=`.lvb{display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:var(--pan);border:1px solid var(--line);font-size:12px;color:var(--mut);white-space:nowrap}
.lvb i{width:8px;height:8px;border-radius:50%;background:var(--mut)}
.lvb.ok{color:#ffb4b4;border-color:var(--red)}.lvb.ok i{background:var(--red);animation:bl 1.2s infinite}
.lvb.wait i{background:#E0A030;animation:none}.lvb.err{color:#ffcf8a;border-color:#E0A030}.lvb.err i{background:#E0A030}
.lvbig{width:100%;padding:15px;border-radius:14px;background:var(--pan2);font-weight:800;font-size:17px;margin-top:6px}
.lvbig.on{background:var(--red);color:#fff}
.lvp a{color:#8fc1ff}.lvp code{background:var(--bg);padding:2px 6px;border-radius:6px;font-size:13px;user-select:all;-webkit-user-select:all}`;
document.head.appendChild(st);

const pill=document.createElement('button'); pill.className='lvb'; pill.onclick=panel;
function mount(){ const top=document.querySelector('#app .top'); if(top&&pill.parentNode!==top) top.insertBefore(pill,top.querySelector('.ic')); }
new MutationObserver(mount).observe(document.getElementById('app'),{childList:true}); mount();
function badge(){
  let c='',t='';
  if(X.state==='load') t='…';
  else if(X.state==='nosdk') t='нет связи', c='err';
  else if(!enabled) t='на сайт: выкл';
  else if(!X.user) t='войти';
  else if(X.role!=='admin') t='нет прав', c='err';
  else if(X.state==='err') t='нет сети', c='err';
  else if(X.state==='send') t='отправка…', c='ok wait';
  else t=X.lastAt?'НА САЙТЕ':'готово', c='ok';
  pill.className='lvb '+c; pill.innerHTML=`<i></i>${t}`;
}

function panel(){
  const ov=location.origin+location.pathname.replace(/board\/.*$/,'overlay/');
  let h=`<div class="lvp"><h3>Счёт на сайте и в видео</h3>`;
  if(X.state==='nosdk') h+=`<p class="err">Нет связи с сервером. Проверьте интернет и перезагрузите страницу.</p>`;
  else if(!X.user) h+=`<p>Чтобы счёт уходил на сайт, на этом устройстве нужно войти на сайте под аккаунтом <b>админа</b> (вход общий с softball.az).</p>
    <div class="row"><button class="pri" onclick="location.href='../#me'">Войти на сайте</button><button onclick="closeM()">Закрыть</button></div>`;
  else if(X.role!=='admin') h+=`<p>Вы вошли как <b>${e(X.user.email)}</b>. Отправлять счёт может только админ.</p><div class="row"><button onclick="closeM()">Закрыть</button></div>`;
  else h+=`<p>Вход: <b>${e(X.user.email)}</b> (админ).</p>
    <button class="lvbig ${enabled?'on':''}" onclick="BLIVE.toggle()">${enabled?'● Счёт отправляется на сайт':'Включить отправку счёта на сайт'}</button>
    <p class="${X.state==='err'?'err':''}">${X.state==='err'?`Нет связи: ${e(X.err)}. Повторю сам.`:X.lastAt?`Последняя отправка: ${hm(X.lastAt)}`:enabled?'Счёт уйдёт после первого нажатия.':''}</p>
    <div class="row"><button onclick="BLIVE.finish()" ${enabled?'':'disabled'}>🏁 Игра окончена</button><button onclick="window.open('../#live','_blank')">Страница зрителей</button></div>
    <p>Для видео (PRISM → Widget → Web) вставьте адрес:<br><code>${e(ov)}</code></p>
    <div class="row"><button onclick="closeM()">Закрыть</button></div>`;
  modal(h+'</div>');
}

function snapshot(fin){
  const sum=t=>(G.line[t]||[]).reduce((a,b)=>a+(+b||0),0);
  return {id:G.id,status:fin?'final':'live',data:{v:1,src:'board',
    teams:{A:{name:G.A.name,color:G.A.color},B:{name:G.B.name,color:G.B.color}},
    score:{A:sum('A'),B:sum('B')},line:{A:G.line.A.slice(),B:G.line.B.slice()},inning:G.inning,over:!!fin}};
}
function schedule(){ clearTimeout(X.timer); X.timer=setTimeout(()=>push(false),600); }
async function push(force,fin){
  if(!X.sb||!X.user||X.role!=='admin'||!enabled) return;
  const s=snapshot(fin), body=JSON.stringify(s); if(!force&&body===X.last) return;
  X.state='send'; badge();
  const {error}=await X.sb.from('live_games').upsert({id:s.id,status:s.status,data:s.data,updated_at:new Date().toISOString(),updated_by:X.user.id});
  clearTimeout(X.retry);
  if(error){ X.state='err'; X.err=error.message||String(error); X.retry=setTimeout(()=>push(true,fin),8000); }
  else { X.state='ok'; X.last=body; X.lastAt=Date.now(); }
  badge(); if(document.querySelector('.lvp')) panel();
}
async function refresh(){
  const {data}=await X.sb.auth.getSession(); X.user=data&&data.session?data.session.user:null; X.role=null;
  if(X.user){ const r=await X.sb.from('profiles').select('role').eq('id',X.user.id).maybeSingle(); X.role=r.data?r.data.role:null; }
  X.state='ok'; badge();
}
window.BLIVE={
  toggle(){ enabled=!enabled; localStorage.setItem(ON,enabled?'1':'0'); badge(); panel(); if(enabled) push(true); },
  finish(){ if(!confirm('Отметить игру оконченной? На сайте будет «Финал».')) return; push(true,true).then(()=>toast('Финал отправлен')); },
  push
};
// каждое нажатие на табло → отправка (с задержкой, чтобы серия нажатий ушла одним запросом)
const _save=window.save;
if(typeof _save==='function') window.save=function(){ const r=_save.apply(this,arguments); schedule(); return r; };
window.addEventListener('online',()=>push(true));
// раз в 4 минуты подтверждаем, что эфир жив (сайт считает игру идущей, пока есть обновления)
setInterval(()=>{ if(document.visibilityState==='visible') push(true); },240e3);

function init(){
  X.sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
  X.sb.auth.onAuthStateChange(()=>setTimeout(()=>refresh().then(()=>{ if(enabled) schedule(); }),0));
}
badge();
const src=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4','https://unpkg.com/@supabase/supabase-js@2.45.4'];
const ok=()=>{ try{ if(!(window.supabase&&window.supabase.createClient)) return false; init(); return true; }catch(err){ console.warn('[board-live]',err); return false; } };
if(!ok()) (function next(i){
  if(i>=src.length){ X.state='nosdk'; badge(); return; }
  try{ window.supabase=undefined; }catch(err){}
  const sc=document.createElement('script'); sc.src=src[i]; sc.async=true;
  sc.onload=()=>{ if(!ok()) next(i+1); }; sc.onerror=()=>next(i+1); document.head.appendChild(sc);
})(0);
})();
