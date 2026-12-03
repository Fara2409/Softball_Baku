// Softball Baku — страница «Правила»: основы софтбола, позиции, термины статистики, как считается рейтинг.
'use strict';
const RULES={
 ru:{title:'Правила софтбола',sub:'Коротко и понятно: для новичков и для тех, кто хочет разобраться в статистике.',
  sec:[
   ['Коротко об игре',`<p>Две команды по очереди нападают и защищаются. Нападающая команда бьёт по мячу и бежит по базам против часовой стрелки: <b>1-я → 2-я → 3-я → дом</b>. Каждый игрок, добежавший до дома, приносит команде <b>ран</b> (очко).</p>
    <p>Защита старается сделать <b>три аута</b>, после этого команды меняются. Когда обе команды отбили, заканчивается <b>иннинг</b>. Побеждает тот, кто набрал больше ранов.</p>`],
   ['Отбивание',`<ul><li><b>Страйк</b>: питчер подаёт мяч по дуге, и мяч упал на пластину (если бэттер не отбил) или бэттер промахнулся. 3 страйка — <b>страйк-аут</b>.</li>
    <li><b>Бол</b>: мяч упал мимо пластины, и бэттер не бил. 4 бола — бэттер идёт на 1-ю базу (<b>BB</b>).</li>
    <li><b>Фол</b>: мяч улетел за линии поля. Считается страйком, но третьим страйком быть не может.</li>
    <li><b>Хит</b>: удар, после которого бэттер сам добежал до базы. Сингл, дабл, трипл, а <b>хоум-ран</b> — когда он обежал все базы.</li></ul>`],
   ['Как делают аут',`<ul><li><b>Страйк-аут</b>: три страйка.</li><li><b>Флай-аут</b>: защитник поймал мяч с лёту.</li>
    <li><b>Форс-аут</b>: бегун обязан бежать на следующую базу, а мяч оказался там раньше.</li><li><b>Тэг-аут</b>: бегуна коснулись мячом, когда он не на базе.</li></ul>
    <p>Если флай поймали, бегун должен сначала вернуться на свою базу и только потом бежать дальше.</p>`],
   ['Наши правила',`<p class="muted">Количество иннингов, счёт на подаче, правило досрочного окончания при большом разрыве — этот раздел заполним вместе с организаторами.</p>`]
  ]},
 az:{title:'Softbol qaydaları',sub:'Qısa və aydın: yeni başlayanlar və statistikanı anlamaq istəyənlər üçün.',
  sec:[
   ['Oyun haqqında qısaca',`<p>İki komanda növbə ilə hücum və müdafiə edir. Hücum edən komanda topu vurur və bazalar üzrə saat əqrəbinin əksinə qaçır: <b>1-ci → 2-ci → 3-cü → ev</b>. Evə çatan hər oyunçu komandaya <b>ran</b> (xal) qazandırır.</p>
    <p>Müdafiə <b>üç aut</b> etməyə çalışır, bundan sonra komandalar yerlərini dəyişir. Hər iki komanda vurduqdan sonra <b>inninq</b> bitir. Daha çox ran toplayan qalib gəlir.</p>`],
   ['Vuruş',`<ul><li><b>Strayk</b>: pitçer topu qövslə atır və top lövhənin üstünə düşdü (vuruşçu vurmadısa) və ya vuran yayındı. 3 strayk — <b>strayk-aut</b>.</li>
    <li><b>Bol</b>: top lövhədən kənara düşdü və vuruşçu vurmadı. 4 bol — vuran 1-ci bazaya gedir (<b>BB</b>).</li>
    <li><b>Faul</b>: top meydanın xətlərindən kənara uçdu. Strayk sayılır, amma üçüncü strayk ola bilməz.</li>
    <li><b>Hit</b>: vurandan sonra oyunçu özü bazaya çatır. Sinql, dabl, tripl, <b>homeran</b> isə bütün bazaları dolananda.</li></ul>`],
   ['Aut necə edilir',`<ul><li><b>Strayk-aut</b>: üç strayk.</li><li><b>Flay-aut</b>: müdafiəçi topu havada tutdu.</li>
    <li><b>Fors-aut</b>: qaçan növbəti bazaya qaçmalıdır, top isə ora daha tez çatdı.</li><li><b>Teq-aut</b>: qaçana baza üzərində olmayanda topla toxundular.</li></ul>
    <p>Flay tutulubsa, qaçan əvvəlcə öz bazasına qayıtmalı, sonra irəli qaça bilər.</p>`],
   ['Bizim qaydalar',`<p class="muted">İnninqlərin sayı, atışda hesab, böyük fərqdə oyunun vaxtından əvvəl bitməsi — bu bölməni təşkilatçılarla birlikdə dolduracağıq.</p>`]
  ]},
 en:{title:'Softball rules',sub:'Short and clear: for newcomers and for anyone who wants to understand the stats.',
  sec:[
   ['The game in brief',`<p>Two teams take turns batting and fielding. The batting team hits the ball and runs the bases counter-clockwise: <b>1st → 2nd → 3rd → home</b>. Every player who reaches home scores a <b>run</b>.</p>
    <p>The fielding team tries to make <b>three outs</b>, then the teams switch. When both teams have batted, the <b>inning</b> is over. The team with more runs wins.</p>`],
   ['Batting',`<ul><li><b>Strike</b>: the pitch is thrown in an arc and lands on the plate (if the batter doesn't hit it), or the batter swings and misses. 3 strikes — <b>strikeout</b>.</li>
    <li><b>Ball</b>: the pitch lands off the plate and the batter doesn't swing. 4 balls — the batter walks to first base (<b>walk</b>).</li>
    <li><b>Foul</b>: the ball goes outside the foul lines. It counts as a strike, but can't be the third one.</li>
    <li><b>Hit</b>: the batter reaches base on his own. Single, double, triple — and a <b>home run</b> when he rounds all the bases.</li></ul>`],
   ['How outs are made',`<ul><li><b>Strikeout</b>: three strikes.</li><li><b>Fly out</b>: a fielder catches the ball in the air.</li>
    <li><b>Force out</b>: the runner has to advance, and the ball gets to the base first.</li><li><b>Tag out</b>: the runner is touched with the ball while off a base.</li></ul>
    <p>After a caught fly ball, runners must go back to their base before advancing.</p>`],
   ['Our house rules',`<p class="muted">Number of innings, pitch count, mercy rule for big leads — we'll fill this in together with the organizers.</p>`]
  ]}
};
const GLOSS={
 ru:{t:'Термины статистики',items:[['AB','выходы на биту без BB'],['H','хиты'],['1B / 2B / 3B','сингл / дабл / трипл'],['HR','хоум-раны'],['BB','4 бола — бэттер проходит на 1-ю базу'],['K','страйк-ауты'],['R','раны — сколько раз игрок дошёл до дома'],['RBI','раны, принесённые ударом этого игрока'],['ROE','попал на базу по ошибке защиты'],['AVG','H ÷ AB — доля хитов'],['OBP','(H + BB + ROE) ÷ (AB + BB + ROE + SAC) — как часто попадает на базу; ROE — попал на базу из-за ошибки защиты'],['SAC','сакрифайс (жертвенный удар): бьющий выбыл, но продвинул бегуна; в AB не входит, RBI засчитывается'],['SLG','базы за удары ÷ AB — сила ударов'],['OPS','OBP + SLG — общий показатель бэттера'],['PO','ауты, сделанные в защите'],['A','передачи, после которых сделан аут'],['E','ошибки в защите']]},
 az:{t:'Statistika terminləri',items:[['AB','BB olmadan vuruşa çıxışlar'],['H','hitlər'],['1B / 2B / 3B','sinql / dabl / tripl'],['HR','homeranlar'],['BB','4 bol — vuran 1-ci bazaya keçir'],['K','strayk-autlar'],['R','ranlar — oyunçu neçə dəfə evə çatıb'],['RBI','bu oyunçunun vuruşu ilə gələn ranlar'],['ROE','müdafiə səhvi ilə bazaya çıxdı'],['AVG','H ÷ AB — hit payı'],['OBP','(H + BB + ROE) ÷ (AB + BB + ROE + SAC) — bazaya nə qədər tez-tez çıxır; ROE — müdafiənin səhvi ilə bazaya çıxış'],['SAC','sakrifays: vuran aut olur, amma qaçışçını irəlilədir; AB-yə daxil deyil, RBI sayılır'],['SLG','vuruşlarla qazanılan bazalar ÷ AB — vuruş gücü'],['OPS','OBP + SLG — vuranın ümumi göstəricisi'],['PO','müdafiədə edilən autlar'],['A','autla nəticələnən ötürmələr'],['E','müdafiədə səhvlər']]},
 en:{t:'Stat glossary',items:[['AB','at-bats, not counting walks'],['H','hits'],['1B / 2B / 3B','single / double / triple'],['HR','home runs'],['BB','walks'],['K','strikeouts'],['R','runs — times the player crossed home'],['RBI','runs driven in by this player\'s hit'],['ROE','reached base on a fielding error'],['AVG','H ÷ AB — share of hits'],['OBP','(H + BB + ROE) ÷ (AB + BB + ROE + SAC) — how often he gets on base; ROE — reached on a fielding error'],['SAC','sacrifice: the batter is out but advances a runner; not an at-bat, RBI counts'],['SLG','total bases ÷ AB — hitting power'],['OPS','OBP + SLG — overall hitting'],['PO','putouts on defense'],['A','assists — throws that led to an out'],['E','fielding errors']]}
};
const RT_TXT={
 ru:{t:'Как считается рейтинг',intro:b=>`Каждый игрок начинает игру с <b>${b.toFixed(1)}</b>. Дальше за каждое действие добавляются или снимаются баллы. Итог за игру — от 3 до 10, рейтинг сезона — среднее по играм.`,
   bat:'Бита',def:'Защита',win:'Победа команды',
   n:{'1B':'Сингл','2B':'Дабл','3B':'Трипл',HR:'Хоум-ран',BB:'BB',ROE:'Попал на базу по ошибке защиты',FC:'Выбор полевого (FC)',SAC:'Жертвенный удар (SAC), RBI — отдельно',R:'Ран',RBI:'RBI',OUT:'Аут при выходе на биту (по земле, флай…)',K:'Страйк-аут',BRE:'Явная ошибка бегуна на базах (побежал на занятую базу и т. п.)',FPO:'Сам сделал аут (флай или сам на базе)',A:'Передача на аут',A2:'Передача на аут',RA:'Передача на аут, мяч получил от партнёра',HA:'Помог: первым обработал мяч и отдал партнёру (в т.ч. филдер)',RPO:'Принял бросок на аут',KPO:'Кэтчер принял третий страйк',PBB:'BB отбивающему, пока подавал (питчер)',PK:'Страйк-аут на подаче (питчер)',E:'Ошибка (отдала 1 базу)',EP:'Ошибка',EX:'ошибка на 2 базы — ×1.25, на 3+ — ×1.5; цена зависит от позиции: ≈1.4 средних розыгрыша этой позиции',E2:'Ошибка (2 базы)',E3:'Ошибка (3+ базы)',OFPO:'Филдер (LF/CF/RF): флай-аут, базы пусты или бегун на 1-й',OFF2:'Филдер: флай-аут, бегун на 2-й базе',OFF3:'Филдер: флай-аут, бегун на 3-й базе',OFA:'Филдер: передача на аут',OFPOS:'Филдер: бонус за позицию (за игру)',CPOS:'Кэтчер: бонус за позицию (за игру)',PFO:'Питчер: флай-аут после его подачи',PGO:'Питчер: граунд-аут после его подачи',TUP:'Питчер: каждый отбивающий меньше 6 в иннинге (темп)',TDN:'Питчер: каждый отбивающий больше 6 в иннинге (до −0.3 за иннинг)',HPO:'Кэтчер: поймал бросок и выбил бегуна на доме',WIN:'Бонус за победу'}},
 az:{t:'Reytinq necə hesablanır',intro:b=>`Hər oyunçu oyuna <b>${b.toFixed(1)}</b> ilə başlayır. Sonra hər hərəkət üçün bal əlavə olunur və ya çıxılır. Oyunun nəticəsi 3-dən 10-a qədər, mövsüm reytinqi — oyunlar üzrə ortalama.`,
   bat:'Vuruş',def:'Müdafiə',win:'Komandanın qələbəsi',
   n:{'1B':'Sinql','2B':'Dabl','3B':'Tripl',HR:'Homeran',BB:'BB',ROE:'Müdafiə səhvi ilə bazaya çıxdı',FC:'Müdafiəçinin seçimi (FC)',SAC:'Qurban vuruşu (SAC), RBI ayrıca',R:'Ran',RBI:'RBI',OUT:'Vuruşda aut',K:'Strayk-aut',BRE:'Bazalarda aşkar qaçış səhvi (dolu bazaya qaçdı və s.)',FPO:'Özü aut etdi (flay və ya özü bazada)',A:'Auta ötürmə',A2:'Auta ötürmə',RA:'Auta ötürmə, topu yoldaşdan aldı',HA:'Kömək etdi: topu ilk işlədi və yoldaşa verdi (autfilder də)',RPO:'Auta atışı qəbul etdi',KPO:'Ketçer üçüncü straykı tutdu',PBB:'Atıcı olarkən vuruşçuya BB',PK:'Atışda strayk-aut (pitçer)',E:'Səhv (1 baza)',EP:'Səhv',EX:'2 baza verən səhv — ×1.25, 3+ — ×1.5; qiymət mövqedən asılıdır: bu mövqenin ≈1.4 orta oyunu',E2:'Səhv (2 baza)',E3:'Səhv (3+ baza)',OFPO:'Autfilder (LF/CF/RF): flay-aut, bazalar boş və ya qaçış 1-ci bazada',OFF2:'Autfilder: flay-aut, qaçış 2-ci bazada',OFF3:'Autfilder: flay-aut, qaçış 3-cü bazada',OFA:'Autfilder: auta ötürmə',OFPOS:'Autfilder: mövqe bonusu (oyun başına)',CPOS:'Ketçer: mövqe bonusu (oyun başına)',PFO:'Pitçer: atışından sonra flay-aut',PGO:'Pitçer: atışından sonra qraund-aut',TUP:'Pitçer: inninqdə 6-dan az hər vuruşçu (temp)',TDN:'Pitçer: inninqdə 6-dan artıq hər vuruşçu (inninqə −0.3-ə qədər)',HPO:'Ketçer: atışı tutdu və qaçışı evdə aut etdi',WIN:'Qələbə bonusu'}},
 en:{t:'How the rating works',intro:b=>`Every player starts a game at <b>${b.toFixed(1)}</b>. Points are then added or taken away for each action. A game score is 3 to 10; the season rating is the average across games.`,
   bat:'Batting',def:'Defense',win:'Team win',
   n:{'1B':'Single','2B':'Double','3B':'Triple',HR:'Home run',BB:'Walk',ROE:'Reached on error',FC:'Fielder\'s choice (FC)',SAC:'Sacrifice (SAC), RBI counted separately',R:'Run',RBI:'RBI',OUT:'Out while batting (groundout, flyout…)',K:'Strikeout',BRE:'Obvious baserunning blunder (ran to an occupied base, etc.)',FPO:'Made the out himself (fly or unassisted)',A:'Assist',A2:'Assist',RA:'Assist, got the ball from a teammate',HA:'Helped: fielded first and passed to a teammate (outfielders too)',RPO:'Took a throw for an out',KPO:'Catcher caught strike three',PBB:'Walk allowed while pitching',PK:'Strikeout while pitching',E:'Error (1 base given)',EP:'Error',EX:'error giving 2 bases — ×1.25, 3+ — ×1.5; price depends on the position: ≈1.4 average plays at that position',E2:'Error (2 bases)',E3:'Error (3+ bases)',OFPO:'Outfielder (LF/CF/RF): flyout, bases empty or runner on 1st',OFF2:'Outfielder: flyout, runner on 2nd',OFF3:'Outfielder: flyout, runner on 3rd',OFA:'Outfielder: assist',OFPOS:'Outfielder: position bonus (per game)',CPOS:'Catcher: position bonus (per game)',PFO:'Pitcher: flyout off his pitch',PGO:'Pitcher: groundout off his pitch',TUP:'Pitcher: each batter under 6 in an inning (tempo)',TDN:'Pitcher: each batter over 6 in an inning (down to −0.3 per inning)',HPO:'Catcher: caught the throw and got the runner out at home',WIN:'Win bonus'}}
};
function fieldSVG(){
  // схема для 10 игроков в защите: четыре аутфилдера
  const FXY={LF:[14,27],LCF:[35,13],RCF:[65,13],RF:[86,27],SS:[34,44],'2B':[66,44],P:[50,62],'3B':[20,63],'1B':[80,63],C:[50,90]};
  let s=`<svg viewBox="0 0 100 100" class="field"><path d="M50 96 L4 50 A64 64 0 0 1 96 50 Z" fill="#CFE8D6" stroke="#7FB894" stroke-width=".6"/>
    <path d="M50 92 L24 66 L50 40 L76 66 Z" fill="#E6D3BC"/><path d="M50 86 L30 66 L50 46 L70 66 Z" fill="#DCEFE2"/>`;
  for(const [x,y] of [[76,66],[50,40],[24,66]]) s+=`<rect x="${x-1.6}" y="${y-1.6}" width="3.2" height="3.2" transform="rotate(45 ${x} ${y})" fill="#FFFFFF" stroke="#8A99B0" stroke-width=".3"/>`;
  s+=`<path d="M48.2 91 h3.6 v1.6 l-1.8 1.6 l-1.8 -1.6 z" fill="#1F5FBF"/>`;
  // дорожка бега (рисуется во время анимации) — дом → 1B → 2B → 3B → дом
  s+=`<path class="fa-trail" d="M50 92 L76 66 L50 40 L24 66 Z" fill="none" stroke="#F5A524" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="147.1" stroke-dashoffset="147.1"/>`;
  s+=`<g class="fa-bases">${[[76,66],[50,40],[24,66]].map(([x,y],i)=>`<rect data-b="${i}" x="${x-1.6}" y="${y-1.6}" width="3.2" height="3.2" transform="rotate(45 ${x} ${y})" fill="#FFFFFF" stroke="#8A99B0" stroke-width=".3"/>`).join('')}</g>`;
  for(const [p,[x,y]] of Object.entries(FXY)) s+=`<g><circle cx="${x}" cy="${y}" r="4.6" fill="#FFFFFF" stroke="#1F5FBF" stroke-width=".7"/><text x="${x}" y="${y+1.3}" font-size="3.6" font-weight="800" fill="#10233F" text-anchor="middle">${p}</text></g>`;
  // бэттер-бегун, мяч с тенью, вспышка удара, «+1»
  s+=`<ellipse class="fa-shadow" cx="50" cy="62" rx="1.3" ry=".6" fill="rgba(0,0,0,.25)" opacity="0"/>
    <g class="fa-hit" opacity="0"><circle cx="50" cy="88" r="4" fill="none" stroke="#F5A524" stroke-width=".8"/></g>
    <g class="fa-run"><circle r="3.4" fill="#F5A524" stroke="#FFFFFF" stroke-width=".9"/><text y="1.2" font-size="3.2" font-weight="900" fill="#10233F" text-anchor="middle">B</text></g>
    <circle class="fa-ball" cx="50" cy="62" r="1.3" fill="#FFFFFF" stroke="#C0392B" stroke-width=".35"/>
    <text class="fa-plus" x="50" y="84" font-size="7" font-weight="900" fill="#1E9E5A" text-anchor="middle" opacity="0">+1</text>`;
  return s+'</svg>';
}
// анимация розыгрыша для новичков: подача → удар → бег по базам → ран (25.11.2026)
const FA_TXT={
  ru:{s:['Подача','Удар','Бег','Ран'],c:['Питчер подаёт мяч бэттеру','Удар! Мяч летит далеко, бэттер бросает биту и бежит','Бег по базам против часовой стрелки','Ран! Бегун коснулся дома — команде +1 очко'],b:['1-я база','2-я база','3-я база','Дом'],r:'Бегун (B) должен коснуться каждой базы по порядку'},
  az:{s:['Atış','Vuruş','Qaçış','Ran'],c:['Pitçer topu vuruşçuya atır','Vuruş! Top uzağa uçur, vuruşçu bitanı atıb qaçır','Bazalar üzrə saat əqrəbinin əksinə qaçış','Ran! Qaçışçı evə toxundu — komandaya +1 xal'],b:['1-ci baza','2-ci baza','3-cü baza','Ev'],r:'Qaçışçı (B) hər bazaya ardıcıllıqla toxunmalıdır'},
  en:{s:['Pitch','Hit','Run','Score'],c:['The pitcher throws the ball to the batter','Hit! The ball flies far, the batter drops the bat and runs','Running the bases counter-clockwise','Run scored! The runner touched home — +1 for the team'],b:['1st base','2nd base','3rd base','Home'],r:'The runner (B) must touch every base in order'}
};
function faBlock(){
  const L=FA_TXT[LANG]||FA_TXT.en;
  return `<div class="fa-box"><div class="fa-steps">${L.s.map((x,i)=>`<span data-s="${i}"><i>${i+1}</i>${x}</span>`).join('')}</div><div class="fa-cap">${L.c[0]}</div><div class="fa-note">${L.r}</div></div>`;
}
function fieldAnim(){
  const svg=document.querySelector('.field-card svg.field'), box=document.querySelector('.field-card .fa-box'); if(!svg||!box) return;
  if(window._faRaf) cancelAnimationFrame(window._faRaf);
  const L=FA_TXT[LANG]||FA_TXT.en, q=c=>svg.querySelector(c);
  const ball=q('.fa-ball'), sh=q('.fa-shadow'), run=q('.fa-run'), trail=q('.fa-trail'), hit=q('.fa-hit'), plus=q('.fa-plus'), bases=[...svg.querySelectorAll('.fa-bases rect')];
  const cap=box.querySelector('.fa-cap'), steps=[...box.querySelectorAll('.fa-steps span')];
  const P=[54.5,60.5], H=[50,92], BOX=[43.5,93], B=[[76,66],[50,40],[24,66],[50,92]], FAR=[31,0];
  const lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k], cl=k=>Math.max(0,Math.min(1,k)), ez=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const D=11.5, LEG=1.5, RUN0=2.0, LEN=147.1;
  let lastCap=-1, lastTxt='';
  const at=(el,[x,y])=>el.setAttribute('transform',`translate(${x} ${y})`);
  function frame(t){
    // мяч: пауза у питчера → подача → удар и полёт за поле
    let bp=P, br=1.3, bo=1, shp=null;
    if(t<0.7){ bp=P; }
    else if(t<1.5){ bp=lerp(P,[50,88],ez(cl((t-0.7)/0.8))); }
    else if(t<3.2){ const k=cl((t-1.5)/1.7); shp=lerp([50,88],FAR,k); bp=[shp[0],shp[1]-Math.sin(Math.PI*k)*9]; br=1.3+Math.sin(Math.PI*k)*1.4; bo=k>.85?(1-k)/.15:1; }
    else bo=0;
    ball.setAttribute('cx',bp[0]); ball.setAttribute('cy',bp[1]); ball.setAttribute('r',br); ball.setAttribute('opacity',bo);
    sh.setAttribute('opacity',shp?0.8*bo:0); if(shp){ sh.setAttribute('cx',shp[0]); sh.setAttribute('cy',shp[1]); }
    // вспышка удара
    const hk=cl((t-1.5)/0.5); hit.setAttribute('opacity',t>=1.5&&t<2?1-hk:0); hit.firstElementChild.setAttribute('r',3+hk*6);
    // бегун по квадрату
    let rp=BOX, dist=0, reached=-1;
    if(t>=RUN0){
      const u=(t-RUN0)/LEG, leg=Math.min(3,Math.floor(u)), k=u>=4?1:ez(u-leg), from=leg===0?BOX:B[leg-1];
      if(u>=4){ rp=H; dist=LEN; reached=3; } else { rp=lerp(from,B[leg],k); dist=36.77*(leg+k); reached=leg-1; }
    }
    at(run,rp); trail.setAttribute('stroke-dashoffset',LEN-dist);
    bases.forEach((r,i)=>{ const on=reached>=i; r.setAttribute('fill',on?'#F5A524':'#FFFFFF'); r.setAttribute('stroke',on?'#C77F0A':'#8A99B0'); });
    // «+1» над домом
    const pk=cl((t-(RUN0+4*LEG))/1.6); plus.setAttribute('opacity',t>=RUN0+4*LEG?(pk<.75?1:(1-pk)/.25):0); plus.setAttribute('y',84-pk*8);
    // подписи
    const sIdx=t<1.5?0:t<RUN0+0.6?1:t<RUN0+4*LEG?2:3;
    let txt=L.c[sIdx]; if(sIdx===2){ const leg=Math.min(3,Math.floor((t-RUN0)/LEG)); txt+=`: <b>${L.b.map((x,i)=>i===leg?`<u>${x}</u>`:x).join(' → ')}</b>`; }
    if(sIdx!==lastCap){ steps.forEach((e,i)=>e.classList.toggle('on',i===sIdx)); steps.forEach((e,i)=>e.classList.toggle('done',i<sIdx)); lastCap=sIdx; }
    if(txt!==lastTxt){ cap.innerHTML=txt; lastTxt=txt; }
  }
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){ frame(RUN0+4*LEG+0.3); return; }
  let t0=null, vis=true;
  if('IntersectionObserver' in window){ const io=new IntersectionObserver(es=>{ vis=es[0].isIntersecting; }); io.observe(svg); }
  const tick=now=>{
    if(!svg.isConnected){ window._faRaf=null; return; }
    if(t0===null) t0=now;
    if(vis) frame(((now-t0)/1000)%D);
    window._faRaf=requestAnimationFrame(tick);
  };
  window._faRaf=requestAnimationFrame(tick);
}
// пример (без имени и фото): цифры лучшего игрока периода — общий рейтинг и разбивка «нападение / защита»
function rateExample(){
  if(typeof rsplit!=='function'||!S.players) return '';
  const P=Object.values(S.players).filter(p=>p.t&&p.t.G&&p.t.RAT!=null&&p.t.OFF!=null).sort((a,b)=>b.t.RAT-a.t.RAT)[0];
  if(!P) return '';
  const t=P.t, B=typeof BASE!=='undefined'?BASE:6, sum=Math.round((B+t.OFF+t.DEF)*10)/10;
  const L={ru:{h:'Пример',tot:'Общий рейтинг',sub:'так он выглядит в профиле игрока',eq:'старт',o:'нападение',d:'защита'},
           az:{h:'Nümunə',tot:'Ümumi reytinq',sub:'oyunçu profilində belə görünür',eq:'başlanğıc',o:'hücum',d:'müdafiə'},
           en:{h:'Example',tot:'Overall rating',sub:'this is how it looks in a player profile',eq:'start',o:'offense',d:'defense'}}[LANG]||{};
  const n=v=>`${v>=0?'+':'−'}${Math.abs(Math.round(v*100)/100).toFixed(2)}`;
  const eq=Math.abs(sum-t.RAT)<0.06?`<div class="rx-eq"><b>${B.toFixed(1)}</b> ${L.eq} <span class="${t.OFF>=0?'pos':'neg'}">${n(t.OFF)}</span> ${L.o} <span class="${t.DEF>=0?'pos':'neg'}">${n(t.DEF)}</span> ${L.d} = ${rt(t.RAT)}</div>`:'';
  return `<div class="rx"><h4>${L.h}</h4><div class="rx-p"><span><b>${L.tot}</b><small>${L.sub}</small></span>${rt(t.RAT,'lg')}</div>${rsplit(t)}${eq}</div>`;
}
window.rulesPage=function(){
  const R=RULES[LANG]||RULES.en, G=GLOSS[LANG]||GLOSS.en, X=RT_TXT[LANG]||RT_TXT.en;
  const NUM={P:1,C:2,'1B':3,'2B':4,'3B':5,SS:6,LF:7,LCF:8,RCF:9,RF:10};
  let h=`<div class="pagehead"><span class="eyebrow">${S.league}</span><h1>${R.title}</h1><p class="muted">${R.sub}</p></div>`;
  h+=`<div class="rules-top"><div class="card rule">${'<h3>'+R.sec[0][0]+'</h3>'+R.sec[0][1]}</div>
     <div class="card rule field-card"><div class="fa-wrap">${fieldSVG()}${faBlock()}</div><div class="poslist">${Object.entries(NUM).map(([p,n])=>`<div><b>${p}</b><span>${POS_NAMES[LANG][p]}</span><i>${n}</i></div>`).join('')}</div></div></div>`;
  h+=`<div class="rules-grid">${R.sec.slice(1,3).map(([t,b])=>`<div class="card rule"><h3>${t}</h3>${b}</div>`).join('')}</div>`;
  // рейтинг — веса берутся прямо из формулы в app.js
  const fmt=v=>(v>0?'+':v<0?'−':'±')+Math.abs(v).toFixed(2).replace(/0$/,'');
  const bat=['1B','2B','3B','HR','BB','ROE','FC','SAC','R','RBI','OUT','K','BRE'], def=['FPO','A','RA','HA','OFPO','OFF2','OFF3','OFA','OFPOS','CPOS','HPO','RPO','PK','PFO','PGO','TUP','TDN','PBB'];
  const errRows=()=>{ const ps=['SS','3B','2B','1B','P','OF','C'];
    return ps.map(p=>{const v=-(typeof errUnit==='function'?errUnit(p==='OF'?'LF':p):0.2);return `<div class="w-row"><span>${X.n.EP} · ${p}</span><b class="neg">${fmt(v)}</b></div>`}).join('')+`<div class="w-row muted small"><span>${X.n.EX}</span></div>`; };
  const row=k=>(k in W)?`<div class="w-row"><span>${X.n[k]}</span><b class="${W[k]>0?'pos':W[k]<0?'neg':''}">${fmt(W[k])}</b></div>`:'';
  h+=`<div class="section-title"><h2 data-ic="chart">${X.t}</h2></div><div class="card rule"><p>${X.intro(typeof BASE!=='undefined'?BASE:6)}</p>
     <div class="w-cols"><div><h4>${X.bat}</h4>${bat.map(row).join('')}</div><div><h4>${X.def}</h4>${def.map(row).join('')}${errRows()}</div><div>${'WIN' in W?`<h4>${X.win}</h4>${row('WIN')}`:''}
     <div class="r-scale">${[['low','< 5'],['avg','5–5.9'],['mid','6–6.9'],['good','7–7.9'],['great','8–8.9'],['elite','9–10']].map(([c,l])=>`<span style="background:${RCOL[c]}">${l}</span>`).join('')}</div>${rateExample()}</div></div></div>`;
  h+=`<div class="section-title"><h2 data-ic="book">${G.t}</h2></div><div class="card gloss">${G.items.map(([k,v])=>`<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>`;
  h+=`<div class="section-title"><h2 data-ic="shield">${R.sec[3][0]}</h2></div><div class="card rule">${R.sec[3][1]}</div>`;
  app().innerHTML=h;
  fieldAnim(); if(window.rulesViz) rulesViz();
};
