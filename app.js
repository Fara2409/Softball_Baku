// Softball Baku — статистика игроков.
// Данные: data/index.json (сезон и список игр), data/players.json (состав), data/games/*.json (протоколы игр).

/* ---------- Языки ---------- */
const I18N={
  ru:{rating:'Рейтинг',games:'Игры',players:'Игроки',lastGame:'Последняя игра',potg:'Игрок матча',leaders:'Лидеры сезона',perSeason:y=>`Сезон ${y}`,perOff:y=>`Межсезонье ${y}`,leadersOff:y=>`Лидеры межсезонья ${y}`,offChip:'межсезонье',seasonNoGames:'Сезон ещё не начался — статистика тестовых игр во вкладке «Межсезонье».',avgPerGame:'средний рейтинг за игру',
    table:'Рейтинг игроков',qualSep:n=>`Для попадания в рейтинг нужно минимум ${n} ${plural('ru',n)}`,fewG:(g,n)=>`мало игр: ${g} из ${n}`,podWait:n=>`Подиум появится, когда кто-то сыграет ${n} ${plural('ru',n)}.`,qualHint:n=>`в рейтинге — от ${n} ${plural('ru',n)} · нажмите на столбец для сортировки`,player:'Игрок',position:'Позиция',pos:'Поз.',
    youtube:'Смотреть на YouTube',boxscore:'Протокол игры',season:'Сезон',avgRating:'Средний рейтинг',rOff:'Нападение',rDef:'Защита',rOffS:'Нап.',rDefS:'Защ.',rSplit:b=>`старт ${b} + очки за нападение и защиту в среднем за игру`,noRating:'Рейтинг появится после первой игры',
    G:'Игры',W:'Победы',WL:'В-П',R:'Раны',PO:'Ауты в защите',pitching:'Подача',pitchHint:'очки питчера за подачу',pG:'Игр на подаче',pK:'Страйк-ауты',pBB:'BB отбивающим',pFO:'Флай-ауты после подачи',pGO:'Граунд-ауты после подачи',pTQ:'Быстрых иннингов (меньше 6 отбивающих)',pTE:'Очки за темп иннингов',pTH:'темп: +0.03 за отбивающего меньше 6, −0.03 за каждого больше (попавшие по ошибке защиты не считаются)',pPts:'Очки за подачу',byGame:'Рейтинг по играм',dashed:'пунктир — среднее за сезон',avgLbl:'среднее',allGames:'Все игры',
    date:'Дата',team:'Команда',result:'Итог',win:'Победа',loss:'Поражение',tie:'Ничья',winL:'победа',lossL:'поражение',tieL:'ничья',runs:'ран',
    seasonStarts:d=>`Сезон ${d.season} стартует ${d.start}`,daysLeft:n=>`До старта ${n} ${pluralDays('ru',n)}`,seasonGames:'Игры сезона',
    noGames:'Игр пока нет. Первая игра сезона появится здесь.',noStats:'Статистика появится после первой игры сезона.',mainPos:'основная позиция',rookie:'Новичок',rookieHint:(n,k)=>`Новичок: станет игроком после ${k} игр · сыграно ${n} из ${k}`,
    roster:'Состав',openProfile:'Открыть профиль',title:'софтбол и бейсбол в Баку | Baseball Baku',tagline:'Любительский софтбол в Баку. Рейтинг игроков, статистика и ролики каждой игры.',site:'Сайт',watch:'Смотреть',where:'Где играем',mapOpen:'Открыть в Google Maps',lastVideo:'Последняя игра на YouTube',channel:'Наш YouTube-канал',tiktok:'Мы в TikTok',place:'Амирджан, Баку, Азербайджан',seasonPill:d=>`Сезон ${d.season} · старт ${d.start}`,language:'Язык',firstGame:'Первая игра',videoSoon:'Видео скоро',final:'Итог',notFound:'Не найдено',loadErr:'Не удалось загрузить данные',footer:'рейтинг считается автоматически после каждой игры',mvp:'MVP',city:'Баку'},
  az:{rating:'Reytinq',games:'Oyunlar',players:'Oyunçular',lastGame:'Son oyun',potg:'Oyunun ən yaxşısı',leaders:'Mövsümün liderləri',perSeason:y=>`${y} mövsümü`,perOff:y=>`Mövsümlərarası ${y}`,leadersOff:y=>`Mövsümlərarası liderlər ${y}`,offChip:'mövsümlərarası',seasonNoGames:'Mövsüm hələ başlamayıb — sınaq oyunlarının statistikası «Mövsümlərarası» bölməsindədir.',avgPerGame:'oyun başına orta reytinq',
    table:'Oyunçuların reytinqi',qualSep:n=>`Reytinqə düşmək üçün ən azı ${n} oyun lazımdır`,fewG:(g,n)=>`az oyun: ${g} / ${n}`,podWait:n=>`Kimsə ${n} oyun oynayanda podium görünəcək.`,qualHint:n=>`reytinqdə — ən azı ${n} oyun · sıralamaq üçün sütuna toxunun`,player:'Oyunçu',position:'Mövqe',pos:'Mövqe',
    youtube:'YouTube-da izlə',boxscore:'Oyun protokolu',season:'Mövsüm',avgRating:'Orta reytinq',rOff:'Hücum',rDef:'Müdafiə',rOffS:'Hüc.',rDefS:'Müd.',rSplit:b=>`başlanğıc ${b} + oyun başına orta hücum və müdafiə balları`,noRating:'Reytinq ilk oyundan sonra görünəcək',
    G:'Oyunlar',W:'Qələbələr',WL:'Q-M',R:'Ranlar',PO:'Müdafiədə autlar',pitching:'Atış',pitchHint:'pitçerin atış xalları',pG:'Atışda oyunlar',pK:'Strayk-autlar',pBB:'Vuruşçuya BB',pFO:'Atışdan sonra flay-autlar',pGO:'Atışdan sonra qraund-autlar',pTQ:'Sürətli inninqlər (6-dan az vuruşçu)',pTE:'İnninq tempi xalları',pTH:'temp: 6-dan az hər vuruşçu +0.03, artıq hər biri −0.03 (müdafiə səhvi ilə çıxanlar sayılmır)',pPts:'Atış xalları',byGame:'Oyunlar üzrə reytinq',dashed:'qırıq xətt — mövsüm ortalaması',avgLbl:'orta',allGames:'Bütün oyunlar',
    date:'Tarix',team:'Komanda',result:'Nəticə',win:'Qələbə',loss:'Məğlubiyyət',tie:'Heç-heçə',winL:'qələbə',lossL:'məğlubiyyət',tieL:'heç-heçə',runs:'ran',
    seasonStarts:d=>`${d.season} mövsümü ${d.start} başlayır`,daysLeft:n=>`Başlanğıca ${n} gün qalıb`,seasonGames:'Mövsümün oyunları',
    noGames:'Hələ oyun yoxdur. Mövsümün ilk oyunu burada görünəcək.',noStats:'Statistika mövsümün ilk oyunundan sonra görünəcək.',mainPos:'əsas mövqe',rookie:'Yeni oyunçu',rookieHint:(n,k)=>`Yeni oyunçu: ${k} oyundan sonra əsas heyətə keçəcək · oynanılıb ${n} / ${k}`,
    roster:'Heyət',openProfile:'Profilə bax',title:'Bakıda softbol və beysbol | Baseball Baku',tagline:'Bakıda həvəskar softbol. Oyunçuların reytinqi, statistika və hər oyunun videosu.',site:'Sayt',watch:'İzlə',where:'Harada oynayırıq',mapOpen:'Google Maps-də aç',lastVideo:'Son oyun YouTube-da',channel:'YouTube kanalımız',tiktok:'TikTok-da biz',place:'Əmircan, Bakı, Azərbaycan',seasonPill:d=>`${d.season} mövsümü · ${d.start}`,language:'Dil',firstGame:'İlk oyun',videoSoon:'Video tezliklə',final:'Yekun',notFound:'Tapılmadı',loadErr:'Məlumatları yükləmək alınmadı',footer:'reytinq hər oyundan sonra avtomatik hesablanır',mvp:'MVP',city:'Bakı'},
  en:{rating:'Ratings',games:'Games',players:'Players',lastGame:'Last game',potg:'Player of the game',leaders:'Season leaders',perSeason:y=>`Season ${y}`,perOff:y=>`Off-season ${y}`,leadersOff:y=>`Off-season leaders ${y}`,offChip:'off-season',seasonNoGames:'The season hasn’t started yet — test games are under “Off-season”.',avgPerGame:'average rating per game',
    table:'Player ratings',qualSep:n=>`At least ${n} games are needed to enter the rating`,fewG:(g,n)=>`few games: ${g} of ${n}`,podWait:n=>`The podium appears once someone has played ${n} ${plural('en',n)}.`,qualHint:n=>`qualified — ${n}+ ${plural('en',n)} · click a column to sort`,player:'Player',position:'Position',pos:'Pos',
    youtube:'Watch on YouTube',boxscore:'Box score',season:'Season',avgRating:'Average rating',rOff:'Offense',rDef:'Defense',rOffS:'Off.',rDefS:'Def.',rSplit:b=>`start ${b} + average offense and defense points per game`,noRating:'Rating appears after the first game',
    G:'Games',W:'Wins',WL:'W-L',R:'Runs',PO:'Putouts',pitching:'Pitching',pitchHint:'pitcher points for pitching',pG:'Games pitched',pK:'Strikeouts',pBB:'Walks allowed',pFO:'Flyouts off his pitch',pGO:'Groundouts off his pitch',pTQ:'Quick innings (fewer than 6 batters)',pTE:'Inning tempo points',pTH:'tempo: +0.03 per batter under 6, −0.03 per batter over (reached on error not counted)',pPts:'Pitching points',byGame:'Rating by game',dashed:'dashed line — season average',avgLbl:'avg',allGames:'Game log',
    date:'Date',team:'Team',result:'Result',win:'Win',loss:'Loss',tie:'Tie',winL:'win',lossL:'loss',tieL:'tie',runs:'runs',
    seasonStarts:d=>`Season ${d.season} starts ${d.start}`,daysLeft:n=>`${n} ${n===1?'day':'days'} to go`,seasonGames:'Season games',
    noGames:'No games yet. The first game of the season will appear here.',noStats:'Stats will appear after the first game of the season.',mainPos:'primary position',rookie:'Rookie',rookieHint:(n,k)=>`Rookie: becomes a full player after ${k} games · played ${n} of ${k}`,
    roster:'Roster',openProfile:'View profile',title:'softball & baseball in Baku',tagline:'Amateur softball in Baku. Player ratings, stats and a video of every game.',site:'Site',watch:'Watch',where:'Where we play',mapOpen:'Open in Google Maps',lastVideo:'Latest game on YouTube',channel:'Our YouTube channel',tiktok:'Follow us on TikTok',place:'Amirajan, Baku, Azerbaijan',seasonPill:d=>`Season ${d.season} · from ${d.start}`,language:'Language',firstGame:'First game',videoSoon:'Video coming soon',final:'Final',notFound:'Not found',loadErr:'Could not load data',footer:'ratings are calculated automatically after every game',mvp:'MVP',city:'Baku'}
};
const POS_NAMES={
  ru:{P:'Питчер',C:'Кэтчер','1B':'1-я база','2B':'2-я база','3B':'3-я база',SS:'Шортстоп',LF:'Левый аутфилд',LCF:'Левый центр',CF:'Центральный аутфилд',SF:'Шорт-филдер (между полем и квадратом)',RCF:'Правый центр',RF:'Правый аутфилд'},
  az:{P:'Pitçer',C:'Ketçer','1B':'1-ci baza','2B':'2-ci baza','3B':'3-cü baza',SS:'Şortstop',LF:'Sol autfild',LCF:'Sol-mərkəz autfild',CF:'Mərkəzi autfild',SF:'Şort-filder (autfild ilə kvadrat arası)',RCF:'Sağ-mərkəz autfild',RF:'Sağ autfild'},
  en:{P:'Pitcher',C:'Catcher','1B':'First base','2B':'Second base','3B':'Third base',SS:'Shortstop',LF:'Left field',LCF:'Left-center field',CF:'Center field',SF:'Short fielder',RCF:'Right-center field',RF:'Right field'}
};
const LOCALE={ru:'ru-RU',az:'az-Latn-AZ',en:'en-GB'};
function plural(l,n){ if(l==='en') return n===1?'game':'games'; if(l==='az') return 'oyun';
  const m10=n%10,m100=n%100; return m10===1&&m100!==11?'игра':m10>=2&&m10<=4&&(m100<12||m100>14)?'игры':'игр'; }
function pluralDays(l,n){const m10=n%10,m100=n%100; return m10===1&&m100!==11?'день':m10>=2&&m10<=4&&(m100<12||m100>14)?'дня':'дней';}
let LANG='az';
try{ const s=localStorage.getItem('lang'); if(I18N[s]) LANG=s; }catch(e){}
const T=k=>I18N[LANG][k];

/* ---------- Логотип: бейсбольный мяч (крутится при наведении) ---------- */
const BALL_SEAM='M19 16C39 34 39 66 19 84 M81 16C61 34 61 66 81 84', BALL_ST='M19.3 22.2L23.3 22.3M25.8 16.9L25.1 20.8M22.9 26.9L26.8 27.5M30.1 22.5L28.9 26.3M25.8 31.9L29.5 33.1M33.5 28.6L31.7 32.1M27.9 37.2L31.4 38.9M36.0 35.0L33.8 38.3M29.2 42.7L32.5 44.9M37.5 41.6L34.9 44.6M29.8 48.4L32.8 51.0M38.2 48.4L35.2 51.0M29.6 54.1L32.3 57.1M38.0 55.2L34.6 57.4M28.7 59.7L30.9 63.0M36.8 61.9L33.2 63.7M27.0 65.2L28.8 68.8M34.7 68.5L31.0 69.7M24.6 70.4L25.8 74.2M31.8 74.8L27.8 75.4M21.4 75.3L22.0 79.2M27.8 80.7L23.9 80.8M74.2 16.9L74.9 20.8M80.7 22.2L76.7 22.3M69.9 22.5L71.1 26.3M77.1 26.9L73.2 27.5M66.5 28.6L68.3 32.1M74.2 31.9L70.5 33.1M64.0 35.0L66.2 38.3M72.1 37.2L68.6 38.9M62.5 41.6L65.1 44.6M70.8 42.7L67.5 44.9M61.8 48.4L64.8 51.0M70.2 48.4L67.2 51.0M62.0 55.2L65.4 57.4M70.4 54.1L67.7 57.1M63.2 61.9L66.8 63.7M71.3 59.7L69.1 63.0M65.3 68.5L69.0 69.7M73.0 65.2L71.2 68.8M68.2 74.8L72.2 75.4M75.4 70.4L74.2 74.2M72.2 80.7L76.1 80.8M78.6 75.3L78.0 79.2';
let _ballN=0;
function ballSVG(){ const i='b'+(++_ballN);
  return `<svg class="ball" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${i}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#f1ede4"/><stop offset="1" stop-color="#c9c2b3"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#${i})"/><g fill="none" stroke-linecap="round"><path d="${BALL_SEAM}" stroke="#c9302c" stroke-width="2.4" opacity=".55"/><path d="${BALL_ST}" stroke="#d2312b" stroke-width="3.6"/></g></svg>`; }
/* ---------- Performance score (0–10) ---------- */
// Формула v3 (07.11.2026). Абсолютная шкала: BASE + бита + защита (без бонуса за победу), предел 3–10.
// Ноябрь–декабрь 2026: тестовые игры, калибруем BASE и веса (цель: средний игрок ≈ 6.5).
// С 1 января 2027 формула заморожена на весь сезон.
// Защита: PO делится по типу розыгрыша:
//   FPO: сам сделал аут (поймал флай или аут по земле без передачи, напр. 1B сам наступил на базу)
//   PO кэтчера за страйк-аут (KPO) в рейтинг не идёт
//   остальные PO: принял бросок в цепочке (6-3 → PO первому бейсмену)
// PK: страйк-аут, пока этот игрок подавал (питчер), +0.25 (с 24.11.2026, было +0.2); PBB: уок, пока подавал, −0.05 (14.12.2026; было −0.1 с 09.11 — уок и так ухудшает темп иннинга)
// ROE: бьющий попал на базу по ошибке защиты, +0.15 (как уок), аутом не считается
// Кражи баз в нашей игре нет, в рейтинг не идут.
const BASE=6.0;
const W={'1B':.2,'2B':.4,'3B':.6,HR:.8,BB:.15,ROE:.15,FC:-.1,SAC:.05,R:.07,RBI:.1,OUT:-.25,K:-.35,
  FPO:.2,A:.1,RPO:.07,PK:.25,PBB:-.05,E:-.2,E2:-.25,E3:-.3,OFPO:.2,OFF2:.25,OFF3:.3,OFA:.2,OFPOS:.15,CPOS:.2,RA:.07,HA:.03,HPO:.2,BRE:-.2,PFO:0,PGO:0,TUP:.03,TDN:-.03,TNORM:6,TMIN:-.3}; // ТЕМП ИННИНГА питчеру (03.12.2026): отбивающих в полуиннинге без попавших по ошибке защиты (ROE) меньше 6 — +0.03 за каждого, больше 6 — −0.03 за каждого (03.12: +0.1/−0.05 → ±0.05 → ±0.02 → ±0.04 → +0.04/−0.03; 14.12: ±0.03); не меньше −0.3 за иннинг; незаконченный иннинг — только минус; // PFO/PGO (флай-/граунд-аут после подачи) — 0 с 03.12.2026: убраны решением пользователя, питчера награждает темп иннинга (было +0.02 с 01.12 / 03.12); поля в box остаются как статистика; // 01.12.2026: R .1→.07, RBI .15→.1 (раны/RBI зависят от команды, в 20:19 перекос), бонус кэтчеру CPOS .15→.25 (03.12: .25→.2); // BRE: явная ошибка бегуна на базах −0.2, только виновнику (01.12.2026, решение пользователя); // 26.11.2026: передача на аут A +0.1 (во всех играх, было +0.13); если мяч получил от партнёра — RA +0.07, а помощнику (первым обработал и отдал, в т.ч. филдеру) — HA +0.03; // CPOS: бонус кэтчеру за позицию +0.15 за игру (16.11.2026); HPO: кэтчер поймал бросок и выбил бегуна на доме +0.2 вместо +0.07 (26.11.2026); // 16.11.2026 баланс аутфилда: филдер (LF/CF/RF/LCF/RCF) — флай-аут по самому дальнему бегуну: пусто или 1-я база +0.2, 2-я +0.25 (OFF2 в box), 3-я +0.3 (OFF3), передача на аут +0.2, бонус за позицию +0.15 за игру; // 13.11.2026: ошибка по числу баз, отданных самому дальнему бегуну: 1 база −0.2, 2 базы −0.25, 3+ базы −0.3 (E2/E3 в box; остальные E — по 1 базе) // 12.11.2026: R .1, RBI .15 (меньше зависимость от команды), FPO .2, A .13, принятый бросок .07 (защита весомее) // E −0.2 с 09.11.2026 (было −0.4) // бонуса за победу нет (убран 07.11.2026)
const OF_POS=new Set(['LF','CF','RF','LCF','RCF','SF']);   // SF — между полем и квадратом, считается полевым (22.11.2026)
// Цена ошибки по позициям (26.11.2026): ошибка = EK × средняя цена удачного розыгрыша своей позиции,
// ×1.25 за 2 базы, ×1.5 за 3+. EK подбирается так, чтобы общий штраф по лиге был как при −0.2/−0.25/−0.3.
// Считается сама по играм межсезонья (до S.start): после каждой такой игры цены уточняются, с 1 января — заморожены.
// Позиции с малым числом розыгрышей (< 10, напр. C) — обычная цена −0.2.
const EPOS={};
const posGrp=pos=>{const p=String(pos||'').split(/[\/,\s]/)[0];return OF_POS.has(p)?'OF':p};
function calibrateErr(games,start){
  const G={};let cur=0;
  for(const g of games){ if(start&&g.date>=start) continue;
    for(const b of g.box||[]){ const k=posGrp(b.pos),of=k==='OF',x=G[k]=G[k]||{pl:0,pts:0,eu:0};
      const fpo=b.FPO||0,rpo=Math.max(0,(b.PO||0)-fpo-(b.KPO||0)),A=b.A||0,o2=b.OFF2||0,o3=b.OFF3||0;
      x.pl+=fpo+rpo+A; x.pts+=(of?W.OFPO*(fpo-o2-o3)+W.OFF2*o2+W.OFF3*o3+W.OFA*A:W.FPO*fpo+W.A*A)+W.RPO*rpo;
      const e1=(b.E||0)-(b.E2||0)-(b.E3||0),e2=b.E2||0,e3=b.E3||0; x.eu+=e1+1.25*e2+1.5*e3; cur+=W.E*e1+W.E2*e2+W.E3*e3; } }
  let units=0; for(const k in G){ const x=G[k]; x.avg=x.pl>=10?x.pts/x.pl:null; units+=x.eu*(x.avg??-W.E); }
  const EK=units>0?-cur/units:0;
  for(const k in EPOS) delete EPOS[k];
  for(const k in G) if(G[k].avg!=null&&EK>0) EPOS[k]=Math.round(EK*G[k].avg*100)/100;
  EPOS._k=Math.round(EK*100)/100; return EPOS;
}
const errUnit=pos=>EPOS[posGrp(pos)]??-W.E; // цена ошибки на 1 базу (положительное число)
/* b.EALT {позиция: единицы ошибок} — ошибки, сделанные не на основной позиции (play.epos), считаются по цене той позиции (21.12.2026) */
function errCost(b){ const u=((b.E||0)-(b.E2||0)-(b.E3||0))+1.25*(b.E2||0)+1.5*(b.E3||0); let a=0,c=0; for(const [p,v] of Object.entries(b.EALT||{})){a+=v;c+=errUnit(p)*v;} return errUnit(b.pos)*(u-a)+c; }
// Вклад в нападение и защиту (очки сверх BASE), без округления
function ratingParts(b){
  const roe=b.ROE||0, fc=b.FC||0, outs=Math.max(0,b.AB-b.H-b.K-roe-fc);  /* FC (выбор полевого): −0.1 (с 03.12.2026; было +0.1, затем +0.05) — бегун выбит, отбивающий на базе: хуже хита, мягче аута (−0.25); SAC (жертвенный) +0.05 + RBI, не аут (29.11.2026); в AVG/OBP — AB без хита, как в MLB */
  const off=W['1B']*b['1B']+W['2B']*b['2B']+W['3B']*b['3B']+W.HR*b.HR+W.BB*b.BB+W.ROE*roe+W.FC*fc+W.SAC*(b.SAC||0)+W.R*b.R+W.RBI*b.RBI+W.OUT*outs+W.K*b.K+W.BRE*(b.BRE||0);
  const fpo=b.FPO||0,kpo=b.KPO||0,rpo=Math.max(0,(b.PO||0)-fpo-kpo); // в старых протоколах без FPO/KPO все PO считаются принятыми бросками
  const of=OF_POS.has(String(b.pos||'').split(/[\/,\s]/)[0]); // аутфилд: реже получает мяч → ловля и передача дороже + бонус за позицию (16.11.2026)
  const def=(of?W.OFPO*(fpo-(b.OFF2||0)-(b.OFF3||0))+W.OFF2*(b.OFF2||0)+W.OFF3*(b.OFF3||0):W.FPO*fpo)+W.RPO*Math.max(0,rpo-(b.HPO||0))+W.HPO*(b.HPO||0)+((of?W.OFA:W.A)*Math.max(0,(b.A||0)-(b.RA||0)-(b.HA||0))+W.RA*(b.RA||0)+W.HA*(b.HA||0))+(of?W.OFPOS:0)+(String(b.pos||'').split(/[\/,\s]/)[0]==='C'?W.CPOS:0)+W.PFO*(b.PFO||0)+W.PGO*(b.PGO||0)+(b.PTE||0)+W.PK*(b.PK||0)+W.PBB*(b.PBB||0)-errCost(b); // ошибка — по цене своей позиции (26.11.2026); EALT — ошибки на другой позиции (21.12.2026)
  return {off,def};
}
function rating(b,won){
  const {off,def}=ratingParts(b);
  return Math.round(Math.min(10,Math.max(3,BASE+off+def+(won&&W.WIN?W.WIN:0)))*100)/100; // 2 знака после запятой (16.11.2026)
}
function rclass(r){return r==null?'na':r>=9?'elite':r>=8?'great':r>=7?'good':r>=6?'mid':r>=5?'avg':'low'}
const RCOL={low:'var(--r-low)',mid:'var(--r-mid)',avg:'var(--r-avg)',good:'var(--r-good)',great:'var(--r-great)',elite:'var(--r-elite)'}; // 9+ — бирюзово-фиолетовый градиент (12.11.2026)
const RFILL=c=>c==='elite'?'url(#rElite)':RCOL[c]; // для SVG
function rt(r,size=''){const c=rclass(r);return `<span class="rt ${size} ${c==='na'?'na':''}" style="${c!=='na'?`--rc:${RCOL[c]}`:''}">${r==null?'–':r.toFixed(2)}</span>`}
const avg3=x=>isFinite(x)?x.toFixed(3).replace(/^0/,''):'–';
const AZ_M=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
const AZ_ABL=['yanvardan','fevraldan','martdan','apreldən','maydan','iyundan','iyuldan','avqustdan','sentyabrdan','oktyabrdan','noyabrdan','dekabrdan'];
// HR с хоум-ранами за забор — особая карточка: мяч улетает за забор, вспышка, счётчик (15.12.2026)
function owKpi(v,n,ow){
  return `<div class="card kpi kpi-ow-card" title="${T('owHint')}"><svg class="ow-scene" viewBox="0 0 120 70" aria-hidden="true">
    <path class="ow-trail" d="M8 64 Q60 -18 128 24" pathLength="1"/><g class="ow-wall"><g class="ow-rail">${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<rect x="${71.5+i*3.7}" y="41" width=".9" height="9"/>`).join('')}<rect x="68" y="41" width="52" height="1"/></g>
      <rect class="ow-w" x="66" y="49" width="56" height="17" rx="1"/><path class="ow-stain" d="M74 57 q4 -2 8 1 t9 0 M96 62 q5 -3 10 0 M108 54 q4 2 8 0"/>
      ${[66,84,102,118].map(x=>`<rect class="ow-pil" x="${x-1}" y="38" width="6" height="28" rx=".8"/><rect class="ow-cap" x="${x-2}" y="36.5" width="8" height="2.6" rx=".8"/>`).join('')}</g>
    <g class="ow-ball"><circle r="5.2"/><path d="M-3 -3.6 Q-.6 0 -3 3.6 M3 -3.6 Q.6 0 3 3.6"/></g>
    <g class="ow-boom" transform="translate(128 24)">${[0,1,2,3,4,5,6,7].map(i=>`<line x1="0" y1="-7" x2="0" y2="-14" transform="rotate(${i*45})"/>`).join('')}</g></svg>
    <div class="v">${v}</div><div class="k">${n}</div><span class="kpi-ow"><b>💥 ${ow}</b> ${T('owShort')}</span></div>`;
}
function fmtDate(d,opt={day:'numeric',month:'long',year:'numeric'}){
  const dt=new Date(d+'T12:00:00');
  if(LANG==='az'){ const m=AZ_M[dt.getMonth()]; return `${dt.getDate()} ${opt.month==='short'?m.slice(0,3):m}${opt.year?' '+dt.getFullYear():''}`; }
  return dt.toLocaleDateString(LOCALE[LANG],opt);
}
const fromDate=d=>{const dt=new Date(d+'T12:00:00'); return LANG==='az'?`${dt.getDate()} ${AZ_ABL[dt.getMonth()]}`:fmtDate(d,{day:'numeric',month:'long'});};
const first=p=>p['first_'+LANG]||p.first, last=p=>p['last_'+LANG]||p.last||'';
const pname=p=>`${first(p)} ${last(p)}`.trim();
const initials=p=>(first(p)[0]+(last(p)[0]||'')).toUpperCase();
// маленькие аватарки — уменьшенные копии из players/sm/ (192 px, ~8 КБ вместо ~70 КБ); если копии нет — берём полное фото
const avSrc=(ph,size)=>size==='xl'||!/^players\/[^/]+$/.test(ph.split('?')[0])?ph:ph.replace(/^players\//,'players/sm/');
const av=(p,size='s')=>`<span class="av ${size} ${p.photo?'':'nophoto'}">${p.photo?`<img src="${avSrc(p.photo,size)}" alt="${pname(p)}" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${p.photo}'}">`:p.number}</span>`;
const S={players:{},games:[]};
/* Новичок (players.json: "rookie": true) — до ROOKIE_GAMES сыгранных игр (за всё время). Статистика и рейтинг считаются как у всех. */
const ROOKIE_GAMES=3;
const QUAL_GAMES=3; // столько игр за период нужно, чтобы попасть в рейтинг (место, подиум, награды)
const isRookie=p=>!!(p&&p.rookie&&(p.logAll||p.log||[]).length<ROOKIE_GAMES);
const rkBadge=(p,full)=>isRookie(p)?`<span class="rk" title="${T('rookieHint')((p.logAll||[]).length,ROOKIE_GAMES)}">${T('rookie')}${full?'':` ${(p.logAll||[]).length}/${ROOKIE_GAMES}`}</span>`:'';

/* ---------- Загрузка и расчёт ---------- */
async function load(){
  const get=u=>{ const p=window.PRE&&PRE[u]; if(p){ delete PRE[u]; return p.catch(()=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok) throw new Error(u); return r.json();})); } return fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok) throw new Error(u); return r.json();}); }; // PRE — ранняя загрузка из index.html
  const [idx,pl]=await Promise.all([get('data/index.json'),get('data/players.json')]);
  Object.assign(S,{clips:idx.clips_base||null,analytics:idx.analytics||{},links:idx.links||{},league:idx.league,season:idx.season,start:idx.season_start,demo:!!(idx.demo||pl.demo),scorer:idx.scorer!==false}); // scorer:false в index.json — счётчик временно отключён, кнопки на сайте скрыты
  pl.players.forEach(p=>S.players[p.id]={...p,number:p.number??'—',log:[]}); // номера ещё нет — показываем «—»
  if(window.DEMO_MODE&&window.makeDemoGames){ S.demo=true; S.games=makeDemoGames(Object.values(S.players)); }
  else S.games=await Promise.all((idx.games||[]).map(id=>get(`data/games/${id}.json`)));
  S.games.sort((a,b)=>a.date.localeCompare(b.date));
  // PFO (флай-ауты после подачи) — если в протоколе их нет (файл пересобран без поля), считаем по эпизодам FO
  for(const [F,R] of [['PFO','FO'],['PGO','GO']]) for(const g of S.games){ if(!g.plays||!g.plays.length||g.box.some(b=>b[F]!=null)) continue;
    const TM={},PT={}; g.box.forEach(b=>{TM[b.player]=b.team; if(String(b.pos||'').split(/[\/,\s]/)[0]==='P') PT[b.team]=b; });
    for(const x of g.plays) if(x.r===R&&TM[x.b]){ const pb=PT[TM[x.b]==='A'?'B':'A']; if(pb) pb[F]=(pb[F]||0)+1; } }
  // темп иннинга питчера — считается по протоколу (plays) каждой игры
  for(const g of S.games){ g.tempo={}; if(!g.plays||!g.plays.length) continue;
    const TM={},PT={}; g.box.forEach(b=>{TM[b.player]=b.team; b.PTE=0; b.PTI=0; b.PTQ=0; if(String(b.pos||'').split(/[\/,\s]/)[0]==='P') PT[b.team]=b; });
    // ошибка защиты не идёт против питчера: попавший по ошибке защиты не считается, остальные — как обычно;
    // когда «заработанных» аутов набралось 3, следующие отбивающие этого иннинга питчеру тоже не считаются (как незаработанные раны в бейсболе)
    for(const x of g.plays){ if(!TM[x.b]) continue; const k=x.i+x.h, pb=(x.pit&&g.box.find(b=>b.player===x.pit))||PT[TM[x.b]==='A'?'B':'A']; /* x.pit — смена питчера по ходу игры (13.12.2026) */ const t=g.tempo[k]||(g.tempo[k]={pit:pb?pb.player:null,n:0,o:0,last:0,eo:0,ue:0});
      if(x.r==='ROE') t.ue++; else t.n++; // попавший по ошибке защиты питчеру просто не считается (пример: 2 отбивающих, третий — ROE → на счету питчера по-прежнему 2)
      t.o=Math.max(t.o,x.o||0); t.last=x.n; }
    for(const k in g.tempo){ const t=g.tempo[k]; let v=t.n<W.TNORM?(W.TNORM-t.n)*W.TUP:-(t.n-W.TNORM)*-W.TDN; if(t.o+t.eo<3) v=Math.min(0,v); v=Math.max(W.TMIN,v); t.pts=Math.round(v*100)/100;
      const pb=g.box.find(b=>b.player===t.pit); if(pb){ pb.PTE+=t.pts; pb.PTI++; if(t.n<W.TNORM) pb.PTQ++; } } }
  calibrateErr(S.games,S.start); // цены ошибок по позициям — по играм межсезонья
  for(const g of S.games){
    g.winner=g.score.A>g.score.B?'A':g.score.B>g.score.A?'B':null;
    for(const b of g.box) b.OW=g.plays?g.plays.filter(x=>x.b===b.player&&x.r==='HR'&&x.ow).length:0; // хоум-раны за забор (play.ow, 15.12.2026)
    for(const b of g.box){ b.rating=rating(b,g.winner===b.team); const rp=ratingParts(b); b.rOff=rp.off; b.rDef=rp.def; S.players[b.player]?.log.push({game:g,b}); }
    g.stats=g.box.length>0; g.mvp=g.stats?[...g.box].sort((x,y)=>y.rating-x.rating)[0]:null;
  }
  // Межсезонье: игры до старта сезона (S.start) считаются отдельно от сезона
  for(const g of S.games) g.off=!!S.start&&g.date<S.start;
  for(const p of Object.values(S.players)) p.logAll=p.log;
  const hasSeason=S.games.some(g=>g.stats&&!g.off), hasOff=S.games.some(g=>g.stats&&g.off);
  applyPeriod(hasSeason||!hasOff?'season':'off');
}
const inPer=g=>S.period==='off'?g.off:!g.off;
const offYear=()=>S.start?String(+S.start.slice(0,4)-1):'';
const periodName=()=>S.period==='off'?T('perOff')(offYear()):T('perSeason')(S.season);
function periodTabs(){
  if(!S.games.some(g=>g.off&&g.stats)) return '';
  const b=(k,l)=>`<button class="per-b ${S.period===k?'on':''}" onclick="setPeriod('${k}')">${l}</button>`;
  return `<div class="per-tabs">${b('season',T('perSeason')(S.season))}${b('off',T('perOff')(offYear()))}</div>`;
}
function setPeriod(k){ if(S.period===k) return; applyPeriod(k); route(); }
function applyPeriod(per){
  S.period=per;
  S.qual=QUAL_GAMES; // в таблицу рейтинга — от 3 сыгранных игр за период (решение пользователя 23.11.2026; раньше 40% игр)
  for(const p of Object.values(S.players)){
    p.log=p.logAll.filter(x=>inPer(x.game));
    const t={G:0,PA:0,AB:0,H:0,'1B':0,'2B':0,'3B':0,HR:0,OW:0,BB:0,K:0,R:0,RBI:0,ROE:0,SAC:0,PO:0,A:0,E:0,W:0,L:0}, pos={};
    for(const {game,b} of p.log){ t.G++; for(const k in t) if(k in b) t[k]+=b[k];
      if(game.winner===b.team) t.W++; else if(game.winner) t.L++; pos[b.pos]=(pos[b.pos]||0)+1; }
    const TB=t['1B']+2*t['2B']+3*t['3B']+4*t.HR;
    t.AVG=t.H/t.AB; t.OBP=(t.H+t.BB+t.ROE)/(t.AB+t.BB+t.ROE+t.SAC); /* правило лиги (11.11.2026): как в бейсболе (H+BB+HBP)/(AB+BB+HBP+SF), вместо HBP — ROE (ошибка добавляется и в числитель, и в знаменатель сверх AB); SAC — сакрифайс, не входит в AB */ t.SLG=TB/t.AB; t.OPS=t.OBP+t.SLG;
    t.OFF=t.G?p.log.reduce((s,x)=>s+x.b.rOff,0)/t.G:null; t.DEF=t.G?p.log.reduce((s,x)=>s+x.b.rDef,0)/t.G:null;
    t.RAT=t.G?Math.round(p.log.reduce((s,x)=>s+x.b.rating,0)/t.G*100)/100:null;
    t.qual=p.logAll.length>=S.qual; p.t=t; // место в рейтинге — от 3 игр за всё время (с первой игры 01.11.2026); показатели — по периоду
    p.pos=Object.entries(pos).sort((a,b)=>b[1]-a[1]);
    if(!p.pos.length) p.pos=(p.positions||[]).map(x=>[x,0]);
  }
}

/* ---------- Общие куски ---------- */
const app=()=>document.getElementById('app');
const posChip=(x,i)=>`<span class="chip ${i?'':'main'}" title="${POS_NAMES[LANG][x[0]]||x[0]}">${x[0]}${x[1]?` · ${x[1]} ${plural(LANG,x[1])}`:''}</span>`;
function linescore(g){
  const n=Math.max(g.linescore.A.length,g.linescore.B.length);
  let h=`<table class="ls"><tr><th></th>${Array.from({length:n},(_,i)=>`<th>${i+1}</th>`).join('')}<th>R</th></tr>`;
  for(const k of ['A','B']) h+=`<tr class="${g.winner===k?'win':''}"><td class="tn"><i style="background:${g.teams[k].color}"></i>${g.teams[k].name}</td>${g.linescore[k].map(x=>`<td class="${x?'':'z'}">${x}</td>`).join('')}<td class="R">${g.score[k]}</td></tr>`;
  return h+'</table>';
}
function statLine(b){
  const p=[`${b.H}/${b.AB}`]; if(b.HR) p.push(`${b.HR} HR`); if(b['2B']) p.push(`${b['2B']} 2B`); if(b['3B']) p.push(`${b['3B']} 3B`);
  if(b.RBI) p.push(`${b.RBI} RBI`); if(b.R) p.push(`${b.R} R`); if(b.BB) p.push(`${b.BB} BB`); return p.join(' · ');
}
function seasonBanner(){
  const days=Math.ceil((new Date(S.start+'T00:00:00')-new Date())/864e5);
  return `<div class="card season"><div><span class="eyebrow">${S.league}</span>
    <h1>${T('seasonStarts')({season:S.season,start:fromDate(S.start)})}</h1>
    ${days>0?`<p class="muted">${T('daysLeft')(days)}</p>`:''}</div><div class="season-num">${S.season}</div></div>`;
}
function rosterGrid(){
  const ps=Object.values(S.players).sort((a,b)=>a.number-b.number);
  return `<div class="section-title"><h2>${T('roster')}</h2><span class="hint">${ps.length}</span></div><div class="roster">`+
    ps.map(p=>`<a class="card pcard" href="#player-${p.id}" data-peek="${p.id}"><span class="pc-num">${p.number}</span>${av(p,'m')}
      <div class="pc-txt"><div class="nm">${first(p)}${last(p)?`<br>${last(p)}`:''}</div><div class="sub">#${p.number} · ${p.pos[0]?.[0]||''}${rkBadge(p)}</div></div>
      ${p.t.RAT==null?'':rt(Math.round(p.t.RAT*100)/100,'lg')}</a>`).join('')+'</div>';
}
function ytId(u){ const m=(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m?m[1]:null; }
function ytThumbCheck(el){ if(el.naturalWidth<=120) ytThumbFail(el); }
function ytThumbFail(el){
  if(el.src.includes('maxresdefault')) el.src=`https://i.ytimg.com/vi/${el.dataset.yt}/hqdefault.jpg`;
  else if(el.dataset.local && !el.src.endsWith(el.dataset.local)){ el.onerror=null; el.src=el.dataset.local; }
}
function featureGame(g){
  const yt=ytId(g.video), alt=`${g.teams.A.name} vs ${g.teams.B.name}`;
  // обложка с YouTube; если нет HD-обложки — обычная; если YouTube недоступен — своя картинка
  const img=yt?`<img src="https://i.ytimg.com/vi/${yt}/maxresdefault.jpg" alt="${alt}" data-yt="${yt}" data-local="${g.image||''}" onload="ytThumbCheck(this)" onerror="ytThumbFail(this)">`
    :g.image?`<img src="${g.image}" alt="${alt}">`:'';
  const media=g.video?`<a class="gmedia" href="${g.video}" target="_blank" rel="noopener">${img}<span class="play">▶</span></a>`:`<div class="gmedia">${img}</div>`;
  return `<div class="card feature">${media}<div class="fbody"><div class="meta"><span class="eyebrow">${S.games.length===1?T('firstGame'):T('lastGame')}</span><span>${fmtDate(g.date)} · ${g.venue}</span></div>
    ${linescore(g)}<div class="btns">${g.video?`<a class="btn yt" href="${g.video}" target="_blank" rel="noopener">▶ ${T('youtube')}</a>`:`<span class="btn muted">${T('videoSoon')}</span>`}</div></div></div>`;
}

/* ---------- Страницы ---------- */
let sortKey='RAT', sortDir=-1;
function home(){
  const last=S.games[S.games.length-1];
  const ps=Object.values(S.players).filter(p=>p.t.G);
  let h='';
  if(!last||!last.stats){ app().innerHTML=(last?featureGame(last):'')+seasonBanner()+rosterGrid(); return; }
  const mvp=S.players[last.mvp.player], m=last.mvp, I=window.SBI||(()=>'');
  const res=k=>last.winner===k?T('winW')||T('win'):last.winner?T('lossW')||T('loss'):T('tieW')||T('tie');
  const bsTeam=(k,r)=>`<div class="bs-t${r?' r':''}"><i style="background:${last.teams[k].color}"></i><div><b>${last.teams[k].name}</b><span class="${last.winner===k?'w':''}">${res(k)}</span></div></div>`;
  h+=`<div class="sb-tag">${I('ball',16)}<b>${T('sbTag')||''}</b><span>${T('sbWhen')||''}</span></div>`;
  h+=`<div class="hero">
    <div class="card lastgame" style="cursor:pointer" onclick="location.hash='#game-${last.id}'"><div class="meta"><span class="eyebrow">${T('lastGame')}</span><span>${fmtDate(last.date)} · ${last.venue}</span></div>
      <div class="bigscore">${bsTeam('A')}<div class="bs-n"><em class="${last.winner==='A'?'w':''}">${last.score.A}</em><span>:</span><em class="${last.winner==='B'?'w':''}">${last.score.B}</em></div>${bsTeam('B',1)}</div>
      ${linescore(last)}<div class="btns">${last.video?`<a class="btn yt" href="${last.video}" target="_blank" rel="noopener" onclick="event.stopPropagation()">▶ ${T('youtube')}</a>`:''}<span class="btn">${T('boxscore')} →</span></div></div>
    <a class="card mvp mvp3" href="#player-${mvp.id}"><span class="mvp-ghost">${window.SB_BATS?SB_BATS('currentColor'):''}</span>
      <div class="mvp-top"><span class="eyebrow">${T('potg')}</span>${rt(m.rating,'lg')}</div>
      <div class="mvp-body">${mvp.photo?`<img class="mvp-ph" src="${mvp.photo}" alt="${pname(mvp)}">`:`<span class="mvp-ph nophoto">${mvp.number}</span>`}
        <div class="mvp-txt"><div class="mvp-pos">#${mvp.number} · ${POS_NAMES[LANG][m.pos]||m.pos}</div><div class="mvp-name ${(()=>{const L=Math.max(...pname(mvp).split(/\s+/).map(w=>w.length));return L>9?'l':L>7?'m':''})()}">${first(mvp)}${(mvp['last_'+LANG]||mvp.last)?`<br>${mvp['last_'+LANG]||mvp.last}`:''}</div></div></div>
      <div class="mvp-stats"><div><b>${m.H}/${m.AB}</b><span>${T('sbHits')||'H'}</span></div><div><b>${m.RBI}</b><span>RBI</span></div><div><b>${m.R}</b><span>${T('sbRuns')||'R'}</span></div><div><b>${m.HR}</b><span>HR</span></div></div></a></div>`;
  const top=ps.filter(p=>p.t.qual).sort((a,b)=>b.t.RAT-a.t.RAT).slice(0,3);
  h+=periodTabs();
  if(!ps.length){ app().innerHTML=h+`<div class="card empty">${T('seasonNoGames')}</div>`+seasonBanner(); return; }
  h+=`<div class="section-title"><h2>${S.period==='off'?T('leadersOff')(offYear()):`${T('leaders')} ${S.season}`}</h2><span class="hint">${T('avgPerGame')}</span></div><div class="podium">`;
  if(!top.length) h+=`<div class="card empty pod-wait">${T('podWait')(S.qual)}</div>`;
  top.forEach((p,i)=>h+=`<a class="card pod pod${i+1}" href="#player-${p.id}"><span class="pod-av">${av(p,'m')}<span class="medal md${i+1}" aria-label="${i+1}">${i+1}</span></span><div><div class="nm">${pname(p)}</div><div class="sub">#${p.number} · ${p.pos[0]?.[0]||''} · ${p.t.G} ${plural(LANG,p.t.G)}</div></div>${rt(p.t.RAT,'lg')}</a>`);
  h+=`</div><div class="section-title"><h2>${T('table')}</h2><span class="hint">${T('qualHint')(S.qual)}</span></div><div class="card tablewrap"><table class="lb" id="lb"></table></div>`;
  app().innerHTML=h; drawLB(ps);
}
function drawLB(ps){
  const COLS=[['RAT',T('rating')],['OFF',T('rOffS')],['DEF',T('rDefS')],['G',T('G')],['W',T('WL')],['AVG','AVG'],['OBP','OBP'],['OPS','OPS'],['HR','HR'],['RBI','RBI'],['R','R'],['E','E']];
  const val=(p,k)=>{const v=p.t[k];return v==null||!isFinite(v)?-1:v};
  ps.sort((a,b)=>(b.t.qual-a.t.qual)||sortDir*(val(a,sortKey)-val(b,sortKey))||(b.t.G-a.t.G));
  let h=`<thead><tr><th class="l">#</th><th class="l">${T('player')}</th><th class="l">${T('position')}</th>${COLS.map(([k,n])=>`<th data-k="${k}" class="${k===sortKey?'sorted':''}">${n}${k===sortKey?(sortDir<0?' ↓':' ↑'):''}</th>`).join('')}</tr></thead><tbody>`;
  let rank=0;
  let sep=false;
  for(const p of ps){ const t=p.t; if(t.qual) rank++;
    if(!t.qual&&!sep){ sep=true; h+=`<tr class="lb-sep"><td colspan="${COLS.length+3}"><span>ⓘ ${T('qualSep')(S.qual)}</span></td></tr>`; } // разделитель: ниже — те, у кого мало игр (25.11.2026)
    h+=`<tr data-peek="${p.id}" onclick="location.hash='#player-${p.id}'" style="${t.qual?'':'opacity:.55'}"><td class="l rank">${t.qual?rank:'–'}</td>
      <td class="l"><div class="pl"><span class="tr-wrap">${av(p)}${window.trendBadge?trendBadge(p):''}</span><div><div class="nm">${pname(p)}${rkBadge(p)}</div><div class="no">#${p.number}</div>${t.qual?'':`<div class="no few">${T('fewG')(p.logAll.length,S.qual)}</div>`}</div></div></td>
      <td class="l">${p.pos.slice(0,2).map((x,i)=>`<span class="chip ${i?'':'main'}">${x[0]}</span>`).join(' ')}</td>
      <td>${rt(t.RAT)}</td><td>${pts(t.OFF)}</td><td>${pts(t.DEF)}</td><td>${t.G}</td><td class="wl">${t.W}–${t.L}</td><td>${avg3(t.AVG)}</td><td>${avg3(t.OBP)}</td><td>${avg3(t.OPS)}</td><td>${t.HR}</td><td>${t.RBI}</td><td>${t.R}</td><td>${t.E}</td></tr>`; }
  const el=document.getElementById('lb'); el.innerHTML=h+'</tbody>';
  el.querySelectorAll('th[data-k]').forEach(th=>th.onclick=()=>{const k=th.dataset.k; if(k===sortKey) sortDir*=-1; else {sortKey=k; sortDir=-1;} drawLB(ps);});
}
function chart(p){
  const mob=innerWidth<700, L=mob?p.log.slice(-8):p.log, n=L.length; if(!n) return ''; // на телефоне — последние 8 игр, чтобы подписи читались
  const W0=mob?Math.max(360,n*50+92):1000,H0=mob?240:260,pad=mob?46:64,bw=Math.min(64,(W0-pad*2)/n*0.62),step=(W0-pad*2)/n, y=v=>H0-40-((v-3)/7)*(H0-70);
  let s=`<svg viewBox="0 0 ${W0} ${H0}" role="img" aria-label="${T('byGame')}"><defs><linearGradient id="rElite" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B4BE0"/><stop offset="1" stop-color="#6B4BE0"/></linearGradient></defs>`;
  for(const g of [4,6,8,10]) s+=`<line x1="${pad}" x2="${W0-pad}" y1="${y(g)}" y2="${y(g)}" stroke="var(--line)"/><text x="${pad-10}" y="${y(g)+4}" fill="var(--dim)" font-size="12" text-anchor="end">${g}</text>`;
  L.forEach(({game,b},i)=>{const x=pad+step*i+(step-bw)/2;
    s+=`<g class="bar-go" role="button" tabindex="0" onclick="rbOpen('${game.id}','${p.id}')" onkeydown="if(event.key==='Enter')rbOpen('${game.id}','${p.id}')"><title>${T('rbOpen')}</title><rect x="${pad+step*i}" y="0" width="${step}" height="${H0}" fill="transparent"/><rect class="bar-r" x="${x}" y="${y(b.rating)}" width="${bw}" height="${y(3)-y(b.rating)}" rx="6" fill="${RFILL(rclass(b.rating))}"/>
    <text x="${x+bw/2}" y="${y(b.rating)-8}" fill="var(--text)" font-size="15" font-weight="700" text-anchor="middle" stroke="var(--panel,#fff)" stroke-width="5" paint-order="stroke">${b.rating.toFixed(2)}</text>
    <text x="${x+bw/2}" y="${H0-16}" fill="var(--muted)" font-size="12" text-anchor="middle">${mob?game.date.slice(8,10)+'.'+game.date.slice(5,7):fmtDate(game.date,{day:'numeric',month:'short'})}</text></g>`;});
  if(p.t.RAT!=null){ const ay=y(p.t.RAT), ln=`<line x1="${pad}" x2="${W0-pad+4}" y1="${ay}" y2="${ay}" stroke="var(--dim)" stroke-dasharray="4 5" stroke-width="1.500"/>`;
    s=s.replace('<g class="bar-go"',ln+'<g class="bar-go"')+`<text x="${W0-pad+10}" y="${ay-1}" fill="var(--muted)" font-size="12">${mob?'':`<tspan x="${W0-pad+10}">${T('avgLbl')}</tspan>`}<tspan x="${W0-pad+10}" dy="${mob?5:15}" font-weight="700" fill="var(--text)">${p.t.RAT.toFixed(2)}</tspan></text>`; }
  return s+'</svg>';
}
// ±очки (вклад) и разбивка рейтинга на нападение и защиту
function pts(v){ if(v==null) return '–'; const r=Math.round(v*100)/100; return `<span class="pts ${r>0?'pos':r<0?'neg':''}">${r>0?'+':r<0?'−':'±'}${Math.abs(r).toFixed(2)}</span>`; }
function rsplit(t){
  const cell=(lbl,ic,v)=>`<div class="rs-i"><span class="rs-l">${ic}${lbl}</span>${rt(Math.round(Math.min(10,Math.max(3,BASE+v))*100)/100)}${pts(v)}</div>`;
  return `<div class="rsplit">${cell(T('rOff'),'<svg viewBox="0 0 24 24"><path d="M4 20 18 6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="19.5" cy="4.5" r="2.5" fill="currentColor"/></svg>',t.OFF)}${cell(T('rDef'),'<svg viewBox="0 0 24 24"><path d="M7 21c-2-1-3-3-3-6V9a1.5 1.5 0 013 0V5a1.5 1.5 0 013 0V4a1.5 1.5 0 013 0v1a1.5 1.5 0 013 0v5l1-1a1.6 1.6 0 012.3 2.2L15 17c-1 2-3 4-6 4z" fill="currentColor"/></svg>',t.DEF)}</div>
    <div class="rs-hint">${T('rSplit')(BASE.toFixed(1))}</div>`;
}
function player(id){
  const p=S.players[id]; if(!p){app().innerHTML=`<p class="muted">${T('notFound')}</p>`;return;}
  const t=p.t, has=t.G>0, d=v=>has?v:'–';
  let h=periodTabs()+`<div class="card phead"><span class="bignum">${p.number}</span>${av(p,'xl')}
    <div><span class="eyebrow">#${p.number} · ${periodName()}</span><h1>${first(p)}<span>${last(p).toUpperCase()}</span></h1>
    <div class="posname">${POS_NAMES[LANG][p.pos[0]?.[0]]||''}${!has&&p.pos.length?` · <span class="muted">${T('mainPos')}</span>`:''}</div>
    <div class="chips">${p.pos.map(posChip).join('')}</div>${window.achTop?achTop(p):''}${isRookie(p)?`<div class="rk-line">${rkBadge(p,1)}<span>${T('rookieHint')(p.logAll.length,ROOKIE_GAMES).split(': ')[1]||''}</span><i style="--k:${p.logAll.length/ROOKIE_GAMES}"></i></div>`:''}</div>
    <div class="rbox">${rt(t.RAT==null?null:Math.round(t.RAT*100)/100,'xl')}<div class="lbl">${has?T('avgRating'):T('noRating')}</div>${has?rsplit(t):''}</div></div>
    <div class="kpis">${[[T('G'),t.G],[T('W'),d(`${t.W}-${t.L}`)],['AVG',d(avg3(t.AVG))],['OBP',d(avg3(t.OBP))],['SLG',d(avg3(t.SLG))],['OPS',d(avg3(t.OPS))],['HR',d(t.HR),t.OW],['RBI',d(t.RBI)],[T('R'),d(t.R)],[T('PO'),d(t.PO)]]
      .map(([n,v,ow])=>ow?owKpi(v,n,ow):`<div class="card kpi"><div class="v">${v}</div><div class="k">${n}</div></div>`).join('')}</div>`;
  const X=window.playerExtras||(()=>({top:'',bottom:''})), ex=X(p);
  h+=ex.top;
  if(!has){ app().innerHTML=h+`<div class="card empty">${T('noStats')}</div>`+ex.bottom; return; }
  { // подача: страйк-ауты, BB отбивающим, флай-ауты после подачи и очки за них (02.12.2026)
    const L=p.log.filter(({b})=>String(b.pos||'').split(/[\/,\s]/)[0]==='P'||b.PK||b.PBB||b.PFO||b.PGO);
    if(L.length){ const sum=k=>L.reduce((s,{b})=>s+(b[k]||0),0), pts=L.reduce((s,{b})=>s+W.PK*(b.PK||0)+W.PBB*(b.PBB||0)+W.PFO*(b.PFO||0)+W.PGO*(b.PGO||0)+(b.PTE||0),0), tmp=L.reduce((s,{b})=>s+(b.PTE||0),0);
      const sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(2);
      h+=`<div class="section-title"><h2>${T('pitching')}</h2><span class="hint">${T('pitchHint')}: K ${sg(W.PK)} · BB ${sg(W.PBB)} · ${T('pTH')}</span></div>
      <div class="kpis">${[[T('pG'),L.length],[T('pK'),sum('PK')],[T('pBB'),sum('PBB')],[T('pFO'),sum('PFO')],[T('pGO'),sum('PGO')],[T('pTQ'),`${sum('PTQ')} / ${sum('PTI')}`],[T('pTE'),sg(tmp)],[T('pPts'),sg(pts)]].map(([n,v])=>`<div class="card kpi"><div class="v">${v}</div><div class="k">${n}</div></div>`).join('')}</div>`; } }
  h+=`<div class="section-title"><h2>${T('byGame')}</h2><span class="hint">${T('dashed')}</span></div><div class="card chart">${chart(p)}</div>
    <div class="section-title"><h2>${T('allGames')}</h2><span class="hint">${window.rbOpen?`<span class="rb-tip">👆 ${T('rbTapHint')}</span>`:''}</span></div><div class="card tablewrap pg-log"><table class="lb"><thead><tr><th class="l">${T('date')}</th><th class="l">${T('team')}</th><th class="l">${T('pos')}</th><th>${T('rating')}</th><th title="${T('rOff')}">${T('rOffS')}</th><th title="${T('rDef')}">${T('rDefS')}</th><th>AB</th><th>R</th><th>H</th><th>1B</th><th>2B</th><th>3B</th><th>HR</th><th>RBI</th><th>BB</th><th>K</th><th>PO</th><th>A</th><th>E</th><th class="l">${T('result')}</th></tr></thead><tbody>`;
  for(const {game:g,b} of [...p.log].reverse()){
    const tm=g.teams[b.team], res=g.winner===b.team?`<b style="color:var(--r-good)">${T('win')}</b>`:g.winner?`<b style="color:var(--r-low)">${T('loss')}</b>`:T('tie');
    h+=`<tr onclick="location.hash='#game-${g.id}'"><td class="l nw">${fmtDate(g.date,innerWidth<700?{day:'numeric',month:'short'}:undefined)}</td><td class="l"><span class="chip" style="background:${tm.color}22;color:${tm.color}">${tm.name}</span></td><td class="l">${b.pos}</td><td><button type="button" class="rt-btn" title="${T('rbOpen')}" onclick="event.stopPropagation();rbOpen('${g.id}','${p.id}')">${rt(b.rating)}<span class="rt-go">${T('rbGo')}</span></button></td><td>${pts(b.rOff)}</td><td>${pts(b.rDef)}</td><td>${b.AB}</td><td>${b.R}</td><td>${b.H}</td><td>${b['1B']??(b.H-b['2B']-b['3B']-b.HR)}</td><td>${b['2B']}</td><td>${b['3B']}</td><td>${b.HR}</td><td>${b.RBI}</td><td>${b.BB}</td><td>${b.K}</td><td>${b.PO}</td><td>${b.A}</td><td>${b.E}</td><td class="l">${res} ${g.score[b.team]}:${g.score[b.team==='A'?'B':'A']}</td></tr>`;
  }
  app().innerHTML=h+'</tbody></table></div>'+ex.bottom;
}
function games(){
  let h=`<div class="section-title" style="margin-top:0"><h2>${T('games')}</h2><span class="hint">${S.games.length} ${plural(LANG,S.games.length)}</span></div>`;
  if(!S.games.length){ app().innerHTML=h+`<div class="card empty">${T('noGames')}</div>`; return; }
  h+=`<div class="${S.games.some(g=>g.stats)?'glist':'gstack'}">`;
  for(const g of [...S.games].reverse()) h+=!g.stats?featureGame(g):`<a class="card gcard" href="#game-${g.id}"><div class="d">${fmtDate(g.date)} · ${g.venue}${g.off?` <span class="off-chip">${T('offChip')}</span>`:''}</div>
      ${['A','B'].map(k=>`<div class="t ${g.winner===k?'win':''}"><span><i class="tbar" style="background:${g.teams[k].color}"></i>${g.teams[k].name}</span><b>${g.score[k]}</b></div>`).join('')}
      <div class="d" style="margin:10px 0 0">${T('potg')}: <b style="color:var(--text)">${pname(S.players[g.mvp.player])}</b> ${rt(g.mvp.rating)}</div></a>`;
  app().innerHTML=h+'</div>';
}
function game(id){
  const g=S.games.find(x=>x.id===id); if(g&&!g.stats){ app().innerHTML=featureGame(g); return; } if(!g){app().innerHTML=`<p class="muted">${T('notFound')}</p>`;return;}
  let h=`<span class="eyebrow">${fmtDate(g.date)} · ${g.venue}${g.off?` · ${T('offChip')}`:''}</span><div class="card lastgame" style="margin-top:12px">${linescore(g)}
    <div class="btns">${g.video?`<a class="btn yt" href="${g.video}" target="_blank" rel="noopener">▶ ${T('youtube')}</a>`:''}${window.shareGame?`<button class="btn" onclick="shareGame('${g.id}')">🖼 ${T('shGame')}</button>`:''}</div></div>`;
  if(window.gamePlays) h+=gamePlays(g);
  for(const k of ['A','B']){
    h+=`<div class="section-title"><h2 style="color:${g.teams[k].color}">${g.teams[k].name}</h2><span class="hint">${g.winner===k?T('winL'):g.winner?T('lossL'):T('tieL')} · ${g.score[k]} ${T('runs')}${k==='A'&&window.rbOpen&&g.plays?` · ${T('rbTapHint')}`:''}</span></div>
    <div class="card tablewrap" id="gbox-${k}">${gameBox(g,k)}</div>`;
  }
  if(window.gameHighlights) h+=gameHighlights(g);
  app().innerHTML=h; bindGameBox(g);
}
/* Таблицы команд на странице игры: сортировка по нажатию на столбец (как в рейтинге на главной). По умолчанию — рейтинг ↓. */
let gSortKey='rating', gSortDir=-1;
const GCOLS=[['rating',()=>T('rating')],['AB'],['R'],['H'],['1B'],['2B'],['3B'],['HR'],['RBI'],['BB'],['ROE'],['K'],['PO'],['A'],['E']];
function gameBox(g,k){
  const rows=g.box.filter(b=>b.team===k).map((b,i)=>({b,i}));
  if(gSortKey) rows.sort((x,y)=>gSortDir*(((x.b[gSortKey]||0)-(y.b[gSortKey]||0)))||(y.b.rating-x.b.rating)||(x.i-y.i));
  let h=`<table class="lb"><thead><tr><th class="l">${T('player')}</th><th class="l">${T('pos')}</th>${GCOLS.map(([c,n])=>`<th data-gk="${c}" class="${c===gSortKey?'sorted':''}" style="cursor:pointer">${n?n():c}${c===gSortKey?(gSortDir<0?' ↓':' ↑'):''}</th>`).join('')}</tr></thead><tbody>`;
  for(const {b} of rows){const p=S.players[b.player];
    h+=`<tr onclick="location.hash='#player-${p.id}'"><td class="l"><div class="pl">${av(p)}<div><div class="nm">${pname(p)}${g.mvp===b?` <span class="chip main">${T('mvp')}</span>`:''}${rkBadge(p)}</div><div class="no">#${p.number}</div></div></div></td><td class="l">${b.pos}</td><td><button type="button" class="rt-btn" title="${T('rbOpen')}" onclick="event.stopPropagation();rbOpen('${g.id}','${p.id}')">${rt(b.rating)}<span class="rt-go">${T('rbGo')}</span></button></td>${GCOLS.slice(1).map(([c])=>`<td>${b[c]||0}</td>`).join('')}</tr>`;}
  return h+'</tbody></table>';
}
function bindGameBox(g){
  for(const k of ['A','B']){ const el=document.getElementById('gbox-'+k); if(!el) continue;
    el.querySelectorAll('th[data-gk]').forEach(th=>th.onclick=e=>{ e.stopPropagation(); const c=th.dataset.gk;
      if(c===gSortKey) gSortDir*=-1; else { gSortKey=c; gSortDir=-1; }
      for(const kk of ['A','B']){ const x=document.getElementById('gbox-'+kk); if(x){ x.innerHTML=gameBox(g,kk); } }
      bindGameBox(g); if(window.sbDecorate) try{sbDecorate()}catch(_){}
      if(window.tipsBind) try{tipsBind()}catch(_){}
    }); }
}

/* ---------- Мини-превью игрока при наведении ---------- */
function peekHTML(p){
  const t=p.t, has=t.G>0, main=p.pos[0]?.[0];
  const big=p.photo?`<img src="${p.photo}" alt="">`:`<span>${p.number}</span>`;
  return `<div class="pk-top"><div class="pk-photo ${p.photo?'':'nophoto'}">${big}</div>
    <div class="pk-num">${p.number}</div></div>
    <div class="pk-body"><div class="pk-name">${first(p)}${last(p)?` <b>${last(p)}</b>`:''}</div>
    <div class="pk-pos">${main?`${POS_NAMES[LANG][main]||main}`:''}</div>
    <div class="pk-chips">${p.pos.map(posChip).join('')}</div>
    <div class="pk-rt">${rt(t.RAT==null?null:Math.round(t.RAT*100)/100,'lg')}<span>${has?T('avgRating'):T('noRating')}</span></div>
    ${has?`<div class="pk-split"><span>${T('rOff')} ${pts(t.OFF)}</span><span>${T('rDef')} ${pts(t.DEF)}</span></div>`:''}
    ${has?`<div class="pk-stats">${[[T('G'),t.G],['AVG',avg3(t.AVG)],['OPS',avg3(t.OPS)],['HR',t.HR],['RBI',t.RBI]].map(([k,v])=>`<div><b>${v}</b><i>${k}</i></div>`).join('')}</div>`:''}
    <div class="pk-go">${T('openProfile')} →</div></div>`;
}
const PEEK={el:null,timer:null,cur:null};
function initPeek(){
  if(!window.matchMedia||!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  PEEK.el=document.createElement('div'); PEEK.el.className='peek'; document.body.appendChild(PEEK.el);
  document.addEventListener('mouseover',e=>{
    if(e.target.closest('.tr-b')){ PEEK.cur=null; clearTimeout(PEEK.timer); PEEK.el.classList.remove('on'); return; } // над стрелкой тренда мини-профиль не нужен
    const a=e.target.closest('[data-peek]'); if(!a||a===PEEK.cur) return;
    PEEK.cur=a; clearTimeout(PEEK.timer);
    PEEK.timer=setTimeout(()=>showPeek(a),180);
  });
  document.addEventListener('mouseout',e=>{
    const a=e.target.closest('[data-peek]'); if(!a||a.contains(e.relatedTarget)) return;
    PEEK.cur=null; clearTimeout(PEEK.timer); PEEK.el.classList.remove('on');
  });
  window.addEventListener('scroll',()=>{PEEK.el.classList.remove('on');PEEK.cur=null;},{passive:true});
  window.addEventListener('hashchange',()=>{PEEK.el.classList.remove('on');PEEK.cur=null;});
}
function showPeek(a){
  const p=S.players[a.dataset.peek]; if(!p||PEEK.cur!==a) return;
  const el=PEEK.el; el.innerHTML=peekHTML(p); el.classList.add('measure');
  // строка таблицы рейтинга широкая — карточку ставим справа от имени игрока, а не поверх аватара и стрелки тренда (04.12.2026)
  const anc=a.tagName==='TR'?(a.querySelector('.pl')||a):a, r=anc.getBoundingClientRect(), W=el.offsetWidth, H=el.offsetHeight, gap=14, vw=innerWidth, vh=innerHeight;
  let x=r.right+gap; if(x+W>vw-8) x=r.left-gap-W; if(x<8) x=Math.min(vw-W-8,Math.max(8,r.left));
  let y=r.top+r.height/2-H/2; y=Math.max(8,Math.min(vh-H-8,y));
  el.style.left=(x+scrollX)+'px'; el.style.top=(y+scrollY)+'px';
  el.classList.remove('measure'); requestAnimationFrame(()=>el.classList.add('on'));
}

/* ---------- Навигация и язык ---------- */
function chrome(){
  document.documentElement.lang=LANG;
  document.title=`${S.league||'Softball Baku'} — ${T('title')}`; // ключевые слова для поиска (23.11.2026)
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=T(el.dataset.t));
  document.querySelectorAll('.top .lang button').forEach(b=>b.classList.toggle('active',b.dataset.lang===LANG));
  document.getElementById('foot').innerHTML=footer();
  mapLazy(); // карта Google тяжёлая — грузим, только когда футер на экране
  if(window.CL&&CL.redraw) CL.redraw(); // заполнить «Следующую игру» в футере
  document.querySelectorAll('.foot .lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
}
const SOC_ICON={youtube:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="#c4302b"/><path d="M10 9l5 3-5 3z" fill="#fff"/></svg>',
    tiktok:'<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#010101"/><g transform="translate(5.2 4.6) scale(.58)"><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#25F4EE" transform="translate(-.9 -.7)"/><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#FE2C55" transform="translate(.9 .7)"/><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#fff"/></g></svg>',
    whatsapp:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#25D366"/><path d="M8.5 7.5c.3-.4.8-.4 1 0l.9 1.9c.1.3 0 .6-.2.8l-.6.6c.6 1.3 1.7 2.4 3 3l.6-.6c.2-.2.5-.3.8-.2l1.9.9c.4.2.4.7 0 1-1 1.1-2.4 1.3-3.7.6-2-1-3.6-2.6-4.6-4.6-.7-1.3-.5-2.7.9-3.4z" fill="#fff"/></svg>'};
window.SOC_ICON=SOC_ICON;
Object.assign(I18N.ru,{qrT:'Наведи камеру',qrS:'сайт на телефоне',qrTm:'Покажи другу',qrSm:'пусть наведёт камеру — откроется наш сайт',qrShare:'Поделиться',qrBigT:'Наведи камеру телефона',qrCopied:'Ссылка скопирована',qrShareTxt:'Softball Baku — любительский софтбол в Баку: рейтинг игроков, статистика и видео игр'});
Object.assign(I18N.az,{qrT:'Kameranı yönəlt',qrS:'sayt telefonda',qrTm:'Dostuna göstər',qrSm:'kameranı yönəltsin — saytımız açılacaq',qrShare:'Paylaş',qrBigT:'Telefonun kamerasını yönəlt',qrCopied:'Link kopyalandı',qrShareTxt:'Softball Baku — Bakıda həvəskar softbol: oyunçu reytinqi, statistika və oyun videoları'});
Object.assign(I18N.en,{qrT:'Scan with camera',qrS:'site on your phone',qrTm:'Show a friend',qrSm:'they scan it — our site opens',qrShare:'Share',qrBigT:'Point your phone camera',qrCopied:'Link copied',qrShareTxt:'Softball Baku — amateur softball in Baku: player ratings, stats and game videos'});
// QR крупно на весь экран (удобно показать другу) и «Поделиться» (15.12.2026)
window.qrBig=function(){
  const svg=document.querySelector('.foot-qr .fq-code svg'); if(!svg) return;
  const d=document.createElement('div'); d.className='qr-big'; d.innerHTML=`<div class="qr-big-in"><b>${T('qrBigT')}</b>${svg.outerHTML}<span>softball.az</span><button type="button" class="fq-share" onclick="qrShare()">${T('qrShare')}</button></div>`;
  const close=()=>{ d.remove(); document.removeEventListener('keydown',k); }, k=e=>{ if(e.key==='Escape') close(); };
  d.onclick=e=>{ if(!e.target.closest('.fq-share')) close(); }; document.addEventListener('keydown',k); document.body.appendChild(d);
};
window.qrShare=async function(){
  const url='https://softball.az', data={title:'Softball Baku',text:T('qrShareTxt'),url};
  try{ if(navigator.share){ await navigator.share(data); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
  try{ await navigator.clipboard.writeText(url); }catch(e){}
  if(window.toast) toast('✓ '+T('qrCopied')); else alert(T('qrCopied'));
};
function mapLazy(){
  const f=document.querySelector('#foot .foot-map iframe[data-src]'); if(!f) return;
  const go=()=>{ if(f.dataset.src){ f.src=f.dataset.src; f.removeAttribute('data-src'); } };
  if(!('IntersectionObserver' in window)) return go();
  const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); go(); } },{rootMargin:'100px'}); io.observe(f);
}
function footer(){
  const lg=S.league||'Softball Baku', vid=[...(S.games||[])].reverse().find(g=>g.video)?.video;
  const startTxt=S.start?(LANG==='en'?fmtDate(S.start,{day:'numeric',month:'long'}):fromDate(S.start)):'';
  const L=S.links||{};
  const ICON=SOC_ICON;
  const socials=Object.entries(ICON).filter(([k])=>L[k]).map(([k,svg])=>`<a class="soc" href="${L[k]}" target="_blank" rel="noopener" aria-label="${k}" title="${k==='youtube'?T('channel'):k==='tiktok'?T('tiktok'):'WhatsApp'}">${svg}</a>`).join('');
  const langs=['az','ru','en'].map(l=>`<button data-lang="${l}" class="${l===LANG?'active':''}">${l.toUpperCase()}</button>`).join('');
  return `<div class="foot-stripe"><i style="background:var(--bina)"></i><i style="background:var(--amber)"></i><i style="background:var(--flames)"></i></div>
  <div class="foot-inner">
    <div class="foot-brand">
      <a class="brand" href="#rating"><span class="brand-mark">${ballSVG()}</span><span class="brand-text">SOFTBALL <b>BAKU</b></span></a>
      <p>${T('tagline')}</p>
      ${socials?`<div class="socials">${socials}</div>`:''}
      ${window.installBtnHTML?installBtnHTML():''}
      ${S.season?`<span class="foot-pill">${T('seasonPill')({season:S.season,start:startTxt})}</span>`:''}
    </div>
    <div class="foot-col"><h4>${T('watch')}</h4>${L.youtube?`<a href="${L.youtube}" target="_blank" rel="noopener"><span class="ft-ic">${SOC_ICON.youtube}</span>${T('channel')}</a>`:''}${L.tiktok?`<a href="${L.tiktok}" target="_blank" rel="noopener"><span class="ft-ic">${SOC_ICON.tiktok}</span>${T('tiktok')}</a>`:''}${vid?`<a href="${vid}" target="_blank" rel="noopener"><span class="ft-ic">${SOC_ICON.youtube}</span>${T('lastVideo')}</a>`:(L.youtube?'':`<span class="muted">${T('videoSoon')}</span>`)}</div>
    <div class="foot-col"><h4>${T('where')}</h4>${I18N[LANG].jnNav?`<a class="foot-join" href="#join">⚾ ${T('jnNav')}</a>`:''}${I18N[LANG].guNav?`<a class="foot-join" href="#guide">🧭 ${T('guNav')}</a>`:''}<a class="foot-loc" href="https://maps.google.com/?q=40.4306275,49.9843899" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>${T('place')}</span></a></div>
    <div class="foot-map"><iframe data-src="https://maps.google.com/maps?q=40.4306275,49.9843899&t=k&z=17&hl=${LANG}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="${T('where')}" tabindex="-1"></iframe>
      <a class="foot-map-open" href="https://www.google.com/maps?q=40.4306275,49.9843899&z=17" target="_blank" rel="noopener">${T('mapOpen')} ↗</a></div>
    <div class="foot-side"><div id="foot-next"></div>
      <div class="foot-qr"><button type="button" class="fq-code" onclick="qrBig()" aria-label="QR"><svg viewBox="-2 -2 29 29" shape-rendering="crispEdges" aria-hidden="true"><rect x="-2" y="-2" width="29" height="29" rx="2" fill="#fff"/><path d="M0 0h7v1h-7zM8 0h1v1h-1zM11 0h4v1h-4zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h6v1h-6zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h2v1h-2zM13 3h3v1h-3zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM12 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM12 8h3v1h-3zM16 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM0 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM12 9h2v1h-2zM15 9h2v1h-2zM18 9h2v1h-2zM21 9h1v1h-1zM23 9h2v1h-2zM2 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM11 10h1v1h-1zM15 10h2v1h-2zM21 10h2v1h-2zM24 10h1v1h-1zM0 11h2v1h-2zM3 11h1v1h-1zM5 11h1v1h-1zM8 11h2v1h-2zM11 11h3v1h-3zM16 11h3v1h-3zM21 11h1v1h-1zM1 12h1v1h-1zM3 12h4v1h-4zM8 12h2v1h-2zM12 12h2v1h-2zM16 12h1v1h-1zM18 12h1v1h-1zM24 12h1v1h-1zM1 13h1v1h-1zM3 13h2v1h-2zM7 13h1v1h-1zM10 13h1v1h-1zM12 13h1v1h-1zM15 13h2v1h-2zM18 13h2v1h-2zM23 13h2v1h-2zM0 14h3v1h-3zM4 14h3v1h-3zM12 14h4v1h-4zM18 14h1v1h-1zM21 14h2v1h-2zM24 14h1v1h-1zM3 15h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM9 15h1v1h-1zM11 15h2v1h-2zM14 15h1v1h-1zM18 15h4v1h-4zM0 16h5v1h-5zM6 16h3v1h-3zM13 16h8v1h-8zM23 16h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM13 17h2v1h-2zM16 17h1v1h-1zM20 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h1v1h-1zM11 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM10 19h1v1h-1zM13 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM23 19h2v1h-2zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM9 20h5v1h-5zM15 20h6v1h-6zM23 20h2v1h-2zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM9 21h1v1h-1zM12 21h1v1h-1zM16 21h2v1h-2zM20 21h1v1h-1zM22 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM10 22h1v1h-1zM12 22h5v1h-5zM19 22h3v1h-3zM23 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM11 23h2v1h-2zM14 23h1v1h-1zM16 23h2v1h-2zM19 23h2v1h-2zM0 24h7v1h-7zM8 24h1v1h-1zM10 24h1v1h-1zM13 24h2v1h-2zM16 24h3v1h-3zM21 24h1v1h-1zM24 24h1v1h-1z" fill="#0B1626"/></svg></button>
        <span class="fq-txt"><b class="fq-pc">${T('qrT')}</b><b class="fq-ph">${T('qrTm')}</b><i class="fq-pc">${T('qrS')}</i><i class="fq-ph">${T('qrSm')}</i>
        <button type="button" class="fq-share" onclick="qrShare()"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>${T('qrShare')}</button></span></div></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${lg} · ${T('footer')}</span>
    <span class="foot-set"><button type="button" class="thm-btn thm-foot up-btn" onclick="sbUp()" aria-label="Up"></button><button type="button" class="thm-btn thm-foot" onclick="sbTheme()" aria-label="Theme"></button><span class="lang" role="group" aria-label="${T('language')}">${langs}</span></span></div>`;
}
/* ---------- Счётчик посещений (GoatCounter, без cookies) ---------- */
function countView(){ try{ if(window.goatcounter&&window.goatcounter.count) window.goatcounter.count({path:'/'+((location.hash||'').slice(1)||'rating')}); }catch(e){} }
function initAnalytics(){
  const code=S.analytics&&S.analytics.goatcounter; if(!code) return;
  window.goatcounter={no_onload:true};
  const sc=document.createElement('script'); sc.async=true; sc.src='https://gc.zgo.at/count.js';
  sc.dataset.goatcounter=`https://${code}.goatcounter.com/count`; sc.onload=countView; document.head.appendChild(sc);
}
function setLang(l){ LANG=l; try{localStorage.setItem('lang',LANG);}catch(e){} if(S.demo&&I18N[LANG].demoBanner) document.getElementById('demo-banner').innerHTML=T('demoBanner'); chrome(); route(); }
function route(){
  const h=(location.hash||'').slice(1), i=h.indexOf('-');
  const page=i<0?h:h.slice(0,i), id=i<0?'':h.slice(i+1);
  const navKey={games:'games',game:'games',teams:'teams',records:'records',rules:'rules',compare:'compare'}[page]||'home';
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.nav===navKey));
  const FR=window.FEATURE_ROUTES||{};
  if(page==='player') player(id); else if(page==='game') game(id); else if(page==='games') games(); else if(FR[page]) FR[page](id); else home();
}
document.querySelectorAll('.top .lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
function start(){ load().then(()=>{const db=document.getElementById('demo-banner'); db.hidden=!S.demo; if(S.demo&&I18N[LANG].demoBanner) db.innerHTML=T('demoBanner'); chrome(); route(); initAnalytics(); initPeek(); window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0);countView();});})
  .catch(e=>{chrome(); app().innerHTML=`<p class="muted">${T('loadErr')}: ${e.message}</p>`;}); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
