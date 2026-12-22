// Softball Baku — аккаунты и онлайн-функции (Supabase).
// Вход и регистрация (или «продолжить как гость»), роли гость / игрок / админ,
// расписание и «буду / не буду», онлайн-счёт из приложения для записи игры,
// комментарии, профиль, страница админа.
// Сайт работает и без этого файла: если Supabase недоступен, статистика открывается как обычно.
'use strict';
(function(){

const SB_URL='https://walqgchpwehlaqgizwxj.supabase.co';
const SB_KEY='sb_publishable_p4odhSPoZi-rvOKZ9-9Ngg_P6lA9ehM'; // публичный ключ (publishable), его можно держать на сайте
const SITE='https://softball.az/';

/* ---------- Переводы ---------- */
const PL_RU={'1B':'Сингл','2B':'Дабл','3B':'Трипл',HR:'Хоум-ран',BB:'BB',K:'Страйк-аут',GO:'Аут по земле',FO:'Аут в воздухе',FC:'Выбор полевого',E:'Ошибка защиты',SB:'Кража базы',ADV:'Продвижение',RO:'Аут бегуна',EH:'Конец половины иннинга',END:'Конец игры'};
const PL_AZ={'1B':'Sinql','2B':'Dabl','3B':'Tripl',HR:'Homeran',BB:'BB',K:'Strayk-aut',GO:'Yerdən aut',FO:'Havada aut',FC:'Müdafiəçinin seçimi',E:'Müdafiə səhvi',SB:'Baza oğurluğu',ADV:'İrəliləmə',RO:'Qaçışçı autu',EH:'Yarım innin bitdi',END:'Oyun bitdi'};
const PL_EN={'1B':'Single','2B':'Double','3B':'Triple',HR:'Home run',BB:'Walk',K:'Strikeout',GO:'Groundout',FO:'Flyout',FC:"Fielder's choice",E:'Error',SB:'Stolen base',ADV:'Advance',RO:'Runner out',EH:'Half-inning ended',END:'Game over'};
Object.assign(I18N.ru,{
  cInnL:'иннинг',
  cVideo:'Видеоэфир',cVideoHow:'Когда эфир на YouTube запущен (PRISM / Larix), нажмите «Показать на сайте» — видео появится на странице «Онлайн» над счётом. Ссылку можно не указывать: сайт сам найдёт эфир канала. Если видео не находится (например, эфир по ссылке, а не публичный), вставьте ссылку на эфир.',cVideoUrl:'Ссылка на эфир (необязательно)',cVideoShow:'🎥 Показать на сайте',cVideoHide:'Убрать с сайта',cVideoIsOn:'Видео показывается на сайте',cVideoIsOff:'Видео не показывается',cOnYT:'Открыть на YouTube',cVideoNoTbl:'Сначала выполните SQL «6r. Видеоэфир» в Supabase',cVideoBadUrl:'Не похоже на ссылку YouTube',
  cGoogle:'Войти через Google',cOr:'или по почте',cGoogleErr:'Не получилось войти через Google. Попробуйте ещё раз.',cGooglePick:'Добро пожаловать! Выберите себя из состава, чтобы отмечаться на игры.',cLogin:'Войти',cSignup:'Регистрация',cGuest:'Продолжить как гость',cWelcome:'Добро пожаловать!',
  cWelcomeTxt:'Смотреть сайт можно без регистрации. С аккаунтом можно писать комментарии, а игроки отмечают, придут ли на игру.',
  cName:'Ваше имя',cEmail:'Эл. почта',cPass:'Пароль',cPass2:'Повторите пароль',cErrMismatch:'Пароли не совпадают',cPassHint:'минимум 6 символов',cIAm:'Вы играете в команде?',cFan:'— Нет, я болельщик —',
  cIAmHint:'Когда админ подтвердит, сможете отмечать «буду / не буду».',cForgot:'Забыли пароль?',cRstTxt:'Введите почту, с которой регистрировались, — пришлём ссылку для нового пароля.',cRstBtn:'Прислать ссылку',cRstSentP:e=>`Если аккаунт с почтой <b>${e}</b> есть, мы отправили на неё ссылку. Откройте письмо и нажмите ссылку — сайт попросит придумать новый пароль. Письма нет пару минут — загляните в «Спам».`,cRstAlt:'Вошли через Google? Пароль не нужен — просто нажмите «Войти через Google».',cRstNoMail:'Не приходит письмо? Напишите админу:',cNewPassT:'Новый пароль',cNewPassTxt:'Придумайте новый пароль для входа.',cNewPassBtn:'Сохранить пароль',
  cForgotTxt:'Напишите админу — он задаст вам временный пароль. После входа поменяйте его в профиле.',cBack:'Назад',cTakenSfx:'уже зарегистрирован',
  cErrCreds:'Неверная почта или пароль',cErrExists:'Эта почта уже зарегистрирована — войдите',cErrShort:'Пароль должен быть не короче 6 символов',
  cErrEmail:'Проверьте адрес почты',cErrName:'Укажите имя',cErrNet:'Нет связи. Попробуйте чуть позже.',cErrRate:'Слишком много попыток — подождите несколько минут',
  cErrTaken:'Этот игрок уже привязан к другому аккаунту',cErrPerm:'Нет прав на это действие',cErrGeneric:'Ошибка',
  cConfirmNeeded:'Аккаунт создан, но сайт требует подтверждение почты. Напишите админу.',cSentT:'Проверьте почту',cSentP:e=>`Мы отправили письмо на <b>${e}</b>. Откройте его и нажмите ссылку — после этого почта будет подтверждена. Если письма нет пару минут, загляните в папку «Спам».`,cConfirmedOk:'Почта подтверждена — добро пожаловать!',cConfirmedLogin:'Почта подтверждена. Теперь войдите с вашей почтой и паролем.',cLinkBad:'Ссылка устарела или уже использована. Попробуйте войти с почтой и паролем.',cHello:n=>`Здравствуйте, ${n}!`,cReqSent:'Заявка игрока отправлена админу',
  cRole_guest:'Гость',cRole_player:'Игрок',cRole_admin:'Админ',cProfile:'Профиль',cLogout:'Выйти',cAdmin:'Админка',
  cPhoto:'Фото профиля',cPhotoPick:'Загрузить фото',cPhotoChange:'Сменить фото',cPhotoDel:'Удалить фото',cPhotoHint:'JPG или PNG с телефона или компьютера. Сайт сам обрежет его по кругу и уменьшит.',cPhotoBusy:'Загружаю…',cPhotoErr:'Не удалось загрузить фото. Попробуйте другое (JPG или PNG).',cPhotoOff:'Загрузка фото пока не включена — напишите админу.',cPhotoDelQ:'Удалить фото профиля?',cSave:'Сохранить',cSaved:'Сохранено',cBday:'Дата рождения',cBdayHint:'День и месяц, год не нужен. В этот день на сайте появится поздравление.',cBdayAsk:'Когда у вас день рождения?',cBdayAskTxt:'Укажите день и месяц — в этот день команда поздравит вас на сайте 🎉',cLater:'Позже',cErrBday:'Укажите день и месяц рождения',cDay:'День',cMonth:'Месяц',cMonths:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],cLinked:'Вы подтверждены как игрок',cPending:p=>`Заявка отправлена: ${p}. Ждёт подтверждения админа.`,
  cRequest:'Я игрок команды',cSendReq:'Отправить заявку',cCancelReq:'Отменить заявку',cChangePass:'Сменить пароль',cNewPass:'Новый пароль',cPassChanged:'Пароль изменён',
  cNotLogged:'Вы не вошли',cNotLoggedTxt:'Войдите или зарегистрируйтесь, чтобы писать комментарии и отмечаться на игры.',
  cNext:'Ближайшие игры',cNextOne:'Следующая игра',cYes:'Буду',cNo:'Не буду',cMaybe:'Может быть',cComing:'будут',
  cCountNo:n=>`не будут: ${n}`,cYesL:'Будут',cMaybeL:'Может быть',cNoL:'Не будут',cOnlyPlayers:'Отмечаться могут только игроки',cPlayerLogin:'Вы игрок? Войдите',cWaitApproval:'Ваша заявка игрока ждёт подтверждения админа',
  cLineups:'Составы на игру',cNoLineups:'Составы ещё не опубликованы. Как только админ разделит команды, они появятся здесь и на главной.',
  waIn:'Из WhatsApp',waOut:'Список для WhatsApp',waT:'Список из WhatsApp',waHow:'Скопируйте сообщение со списком из группы целиком и вставьте сюда. Те, кто записался на сайте, останутся как есть.',waParse:'Дальше',waNone:'В тексте не нашлось имён. Нужен нумерованный список: «1. Сергей М.»',waDate:(a,b)=>`⚠ В списке дата ${a}, а игра — ${b}. Проверьте, тот ли это список.`,waPick:'— кто это? —',waSkip:'не записывать',waOnSite:'уже записан на сайте',waNew:'новый',waHas:'уже в списке',waRemove:'Нет в новом списке — убрать?',waSave:'Сохранить',waSaved:(a,r)=>`Готово: добавлено ${a}${r?`, убрано ${r}`:''}`,waCopied:'Список скопирован — вставьте его в группу WhatsApp',waOff:'Нужно выполнить SQL для списка из WhatsApp (раздел 6q).',waMark:'из WhatsApp',cCancelled:'Отменена',cNoEvents:'⏳ Ждём подтверждения следующей игры',cAwait:'Ждём подтверждения игры',cAwaitAdm:'Назначить игру',cToTeams:'Разделить пришедших на команды',
  cAdminTitle:'Панель админа',cRequests:'Заявки игроков',cNoRequests:'Новых заявок нет',cApprove:'Подтвердить',cReject:'Отклонить',cWants:'хочет быть',
  cMailNo:d=>`Почты на домене «${d}» не существует — проверьте адрес.`,cMailMean:s=>`Может быть, вы имели в виду ${s}?`,cMailFix:'Исправить',cMailKeep:'Нет, адрес верный',cMailBtn:'Почта',cMailQ:n=>`Новая почта для ${n}:`,cMailDone:'Почта изменена. Теперь вход по новому адресу (пароль прежний).',cMailNeedSQL:'Сначала обновите базу: запустите supabase/schema.sql в Supabase → SQL Editor.',
  cUsers:'Пользователи',cDel:'Удалить',cDelUQ:(n,e)=>`Удалить аккаунт ${n} (${e})?\n\nВместе с ним удалятся его отметки «буду», комментарии и голоса. Игрок из состава и статистика останутся. Отменить нельзя.`,cDelDone:'Аккаунт удалён',cDelNeedSQL:'Сначала выполните в Supabase SQL для удаления аккаунтов (раздел 6e)',cDelNoAdm:'Админа удалить нельзя — сначала смените роль',cPlayerL:'Игрок',cReset:'Сбросить пароль',cResetQ:n=>`Задать ${n} новый временный пароль?`,cTempPass:'Временный пароль',
  cTempHint:'Отправьте этот пароль человеку. После входа пусть поменяет его в профиле.',cCopy:'Скопировать',cSendWA:'Отправить в WhatsApp',
  cWAtext:(e,p)=>`Softball Baku: ваш временный пароль для входа на сайт\n${SITE}\nПочта: ${e}\nПароль: ${p}\nПосле входа поменяйте его в профиле.`,
  cSchedule:'Расписание игр',cAddEvent:'Добавить игру',cDate:'Дата',cTime:'Время',cPlace:'Место',cNote:'Примечание',cNotePh:'например: берём свои перчатки',
  cCancelEv:'Отменить',cRestoreEv:'Вернуть',cDelete:'Удалить',cDelQ:'Удалить?',cPast:'прошла',cLiveAdmin:'Онлайн-счёт',
  cScorerOff:'Счётчик игры временно отключён. Вернуть: в data/index.json поставить "scorer": true.',
  cLiveHow:'Откройте на телефоне приложение для записи игры, войдя под аккаунтом админа, — счёт будет транслироваться на сайт автоматически.',
  cOpenBoard:'Табло',cBoardHow:'Табло — крупный счёт и иннинг. Если на этом устройстве вы вошли как админ, в табло нажмите значок вверху и включите «отправку счёта на сайт»: счёт появится на странице «Онлайн» и в видео (адрес для PRISM: softball.az/overlay/). Без интернета табло тоже работает.',cOpenScorer:'Открыть запись игры',cEndLive:'Завершить трансляцию',cDelLive:'Удалить',cDelLiveQ:'Удалить этот онлайн-счёт вместе с комментариями? Отменить будет нельзя.',cNoLiveRow:'Трансляций пока не было',cYou:'вы',cLastSeen:'вход',cNever:'не входил',cSeen:'на сайте',cVisits:n=>`визитов: ${n}`,cSeenSum:(d,w,a)=>`Сегодня заходили: ${d} · за 7 дней: ${w} · всего аккаунтов: ${a}`,
  cLive:'Онлайн',cLivePill:'ОНЛАЙН',cNoLive:'Сейчас игра не идёт',cNoLiveTxt:'Когда начнётся игра, счёт появится здесь в реальном времени.',
  cFinal:'Игра окончена',cFinalShort:'Итог',cPaused:'Нет обновлений',cAtBat:'Отбивает',cOnDeck:'Следующий',cFirstPA:'первый выход сегодня',cTodayL:'сегодня',
  cPlays:'Последние розыгрыши',cLiveBox:'Статистика по ходу игры',cLiveRt:'рейтинг по ходу игры',cUpdated:'обновлено',cWatchLive:'Смотреть онлайн',cRuns:'ран',
  cErrCaptcha:'Не прошла проверка на робота. Обновите страницу и попробуйте ещё раз',cmSlow:'Слишком много комментариев подряд — подождите несколько минут',cmNoLinks:'Гостям нельзя оставлять ссылки в комментариях',cPl:PL_RU,cComments:'Комментарии',cWrite:'Напишите комментарий…',cSend:'Отправить',cLoginToComment:'Войдите, чтобы комментировать',cNoComments:'Комментариев пока нет',
  cOffline:'Онлайн-функции сейчас недоступны',cOldBrowser:'На этом устройстве вход не работает: браузер слишком старый для онлайн-функций (вход, «буду / не буду», онлайн-счёт). Статистику, игры и рейтинг можно смотреть как обычно. Войти можно с телефона или компьютера с более новой системой.',cTeamsOnly:'Деление на команды — только для игроков',cTeamsOnlyTxt:'Войдите под аккаунтом игрока. Если вы в команде, но ещё не подтверждены, отправьте заявку в профиле.',cPendingN:n=>`Новых заявок: ${n}`,cNow:'сейчас'
});
Object.assign(I18N.az,{
  cInnL:'inninq',
  cVideo:'Video yayım',cVideoHow:'YouTube-da yayım başlayanda (PRISM / Larix) «Saytda göstər» düyməsini basın — video «Canlı» səhifəsində hesabın üstündə görünəcək. Linki yazmaq vacib deyil: sayt kanalın yayımını özü tapacaq. Video tapılmasa (məsələn, yayım ictimai deyil, linklədir), yayımın linkini yapışdırın.',cVideoUrl:'Yayımın linki (vacib deyil)',cVideoShow:'🎥 Saytda göstər',cVideoHide:'Saytdan götür',cVideoIsOn:'Video saytda göstərilir',cVideoIsOff:'Video göstərilmir',cOnYT:'YouTube-da aç',cVideoNoTbl:'Əvvəlcə Supabase-də «6r» SQL-ni icra edin',cVideoBadUrl:'Bu YouTube linkinə oxşamır',
  cGoogle:'Google ilə daxil ol',cOr:'və ya e-poçtla',cGoogleErr:'Google ilə daxil olmaq alınmadı. Yenidən cəhd edin.',cGooglePick:'Xoş gəlmisiniz! Oyunlara qeyd olunmaq üçün heyətdən özünüzü seçin.',cLogin:'Daxil ol',cSignup:'Qeydiyyat',cGuest:'Qonaq kimi davam et',cWelcome:'Xoş gəlmisiniz!',
  cWelcomeTxt:'Saytı izləmək üçün qeydiyyat lazım deyil. Hesabla şərh yaza bilərsiniz, oyunçular isə oyuna gəlib-gəlməyəcəklərini qeyd edir.',
  cName:'Adınız',cEmail:'E-poçt',cPass:'Şifrə',cPass2:'Şifrəni təkrarlayın',cErrMismatch:'Şifrələr eyni deyil',cPassHint:'ən azı 6 simvol',cIAm:'Komandada oynayırsınız?',cFan:'— Xeyr, mən azarkeşəm —',
  cIAmHint:'Admin təsdiq edəndən sonra «gələcəyəm / gəlməyəcəyəm» qeyd edə biləcəksiniz.',cForgot:'Şifrəni unutmusunuz?',cRstTxt:'Qeydiyyatdan keçdiyiniz e-poçtu yazın — yeni şifrə üçün link göndərəcəyik.',cRstBtn:'Link göndər',cRstSentP:e=>`<b>${e}</b> ilə hesab varsa, ora link göndərdik. Məktubu açıb linkə klikləyin — sayt yeni şifrə istəyəcək. Bir neçə dəqiqəyə gəlməsə, «Spam» qovluğuna baxın.`,cRstAlt:'Google ilə daxil olmusunuz? Şifrə lazım deyil — sadəcə «Google ilə daxil ol» düyməsini basın.',cRstNoMail:'Məktub gəlmir? Adminə yazın:',cNewPassT:'Yeni şifrə',cNewPassTxt:'Daxil olmaq üçün yeni şifrə yaradın.',cNewPassBtn:'Şifrəni saxla',
  cForgotTxt:'Adminə yazın — o sizə müvəqqəti şifrə verəcək. Daxil olandan sonra onu profilinizdə dəyişin.',cBack:'Geri',cTakenSfx:'artıq qeydiyyatdadır',
  cErrCreds:'E-poçt və ya şifrə səhvdir',cErrExists:'Bu e-poçt artıq qeydiyyatdadır — daxil olun',cErrShort:'Şifrə ən azı 6 simvol olmalıdır',
  cErrEmail:'E-poçtu yoxlayın',cErrName:'Adınızı yazın',cErrNet:'Bağlantı yoxdur. Bir az sonra yenidən cəhd edin.',cErrRate:'Çox cəhd — bir neçə dəqiqə gözləyin',
  cErrTaken:'Bu oyunçu artıq başqa hesaba bağlıdır',cErrPerm:'Bunun üçün icazəniz yoxdur',cErrGeneric:'Xəta',
  cConfirmNeeded:'Hesab yaradıldı, amma sayt e-poçt təsdiqi tələb edir. Adminə yazın.',cSentT:'E-poçtunuzu yoxlayın',cSentP:e=>`<b>${e}</b> ünvanına məktub göndərdik. Onu açıb linkə klikləyin — bundan sonra e-poçt təsdiqlənəcək. Bir neçə dəqiqəyə məktub gəlməsə, «Spam» qovluğuna baxın.`,cConfirmedOk:'E-poçt təsdiqləndi — xoş gəlmisiniz!',cConfirmedLogin:'E-poçt təsdiqləndi. İndi e-poçt və şifrənizlə daxil olun.',cLinkBad:'Link köhnəlib və ya artıq istifadə olunub. E-poçt və şifrə ilə daxil olmağa çalışın.',cHello:n=>`Salam, ${n}!`,cReqSent:'Oyunçu sorğusu adminə göndərildi',
  cRole_guest:'Qonaq',cRole_player:'Oyunçu',cRole_admin:'Admin',cProfile:'Profil',cLogout:'Çıxış',cAdmin:'Admin paneli',
  cPhoto:'Profil şəkli',cPhotoPick:'Şəkil yüklə',cPhotoChange:'Şəkli dəyiş',cPhotoDel:'Şəkli sil',cPhotoHint:'Telefondan və ya kompüterdən JPG və ya PNG. Sayt onu dairəvi kəsib kiçildəcək.',cPhotoBusy:'Yüklənir…',cPhotoErr:'Şəkli yükləmək alınmadı. Başqasını yoxlayın (JPG və ya PNG).',cPhotoOff:'Şəkil yükləmə hələ aktiv deyil — adminə yazın.',cPhotoDelQ:'Profil şəkli silinsin?',cSave:'Yadda saxla',cSaved:'Yadda saxlanıldı',cBday:'Doğum tarixi',cBdayHint:'Gün və ay, il lazım deyil. Həmin gün saytda təbrik görünəcək.',cBdayAsk:'Ad gününüz nə vaxtdır?',cBdayAskTxt:'Gün və ayı qeyd edin — həmin gün komanda sizi saytda təbrik edəcək 🎉',cLater:'Sonra',cErrBday:'Doğum günü və ayını qeyd edin',cDay:'Gün',cMonth:'Ay',cMonths:['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'],cLinked:'Siz oyunçu kimi təsdiqlənmisiniz',cPending:p=>`Sorğu göndərilib: ${p}. Admin təsdiqini gözləyir.`,
  cRequest:'Mən komandanın oyunçusuyam',cSendReq:'Sorğu göndər',cCancelReq:'Sorğunu ləğv et',cChangePass:'Şifrəni dəyiş',cNewPass:'Yeni şifrə',cPassChanged:'Şifrə dəyişdirildi',
  cNotLogged:'Daxil olmamısınız',cNotLoggedTxt:'Şərh yazmaq və oyunlara qeyd olunmaq üçün daxil olun və ya qeydiyyatdan keçin.',
  cNext:'Növbəti oyunlar',cNextOne:'Növbəti oyun',cYes:'Gələcəyəm',cNo:'Gəlməyəcəyəm',cMaybe:'Bəlkə',cComing:'gəlir',
  cCountNo:n=>`gəlmir: ${n}`,cYesL:'Gələcəklər',cMaybeL:'Bəlkə',cNoL:'Gəlməyəcəklər',cOnlyPlayers:'Qeyd olunmaq yalnız oyunçular üçündür',cPlayerLogin:'Oyunçusunuz? Daxil olun',cWaitApproval:'Oyunçu sorğunuz admin təsdiqini gözləyir',
  cLineups:'Oyun üçün heyətlər',cNoLineups:'Heyətlər hələ dərc olunmayıb. Admin komandaları böləndə burada və ana səhifədə görünəcək.',
  waIn:'WhatsApp-dan',waOut:'WhatsApp üçün siyahı',waT:'WhatsApp siyahısı',waHow:'Qrupdakı siyahını tam kopyalayıb bura yapışdırın. Saytda yazılanlar olduğu kimi qalır.',waParse:'Davam',waNone:'Mətndə ad tapılmadı. Nömrəli siyahı lazımdır: «1. Sergey M.»',waDate:(a,b)=>`⚠ Siyahıda tarix ${a}, oyun isə ${b}. Düzgün siyahı olduğunu yoxlayın.`,waPick:'— bu kimdir? —',waSkip:'yazma',waOnSite:'saytda artıq yazılıb',waNew:'yeni',waHas:'artıq siyahıda',waRemove:'Yeni siyahıda yoxdur — çıxarılsın?',waSave:'Yadda saxla',waSaved:(a,r)=>`Hazırdır: ${a} əlavə${r?`, ${r} çıxarıldı`:''}`,waCopied:'Siyahı kopyalandı — WhatsApp qrupuna yapışdırın',waOff:'WhatsApp siyahısı üçün SQL icra olunmalıdır (6q bölməsi).',waMark:'WhatsApp-dan',cCancelled:'Ləğv edildi',cNoEvents:'⏳ Növbəti oyunun təsdiqi gözlənilir',cAwait:'Oyunun təsdiqi gözlənilir',cAwaitAdm:'Oyun təyin et',cToTeams:'Gələnləri komandalara böl',
  cAdminTitle:'Admin paneli',cRequests:'Oyunçu sorğuları',cNoRequests:'Yeni sorğu yoxdur',cApprove:'Təsdiq et',cReject:'Rədd et',cWants:'olmaq istəyir',
  cMailNo:d=>`«${d}» domenində e-poçt yoxdur — ünvanı yoxlayın.`,cMailMean:s=>`Bəlkə ${s} nəzərdə tutursunuz?`,cMailFix:'Düzəlt',cMailKeep:'Xeyr, ünvan düzgündür',cMailBtn:'E-poçt',cMailQ:n=>`${n} üçün yeni e-poçt:`,cMailDone:'E-poçt dəyişdirildi. İndi giriş yeni ünvanla (şifrə əvvəlki).',cMailNeedSQL:'Əvvəlcə bazanı yeniləyin: supabase/schema.sql faylını Supabase → SQL Editor-da işə salın.',
  cUsers:'İstifadəçilər',cDel:'Sil',cDelUQ:(n,e)=>`${n} (${e}) hesabı silinsin?\n\nOnunla birlikdə «gələcəyəm» qeydləri, şərhləri və səsləri silinəcək. Heyətdəki oyunçu və statistika qalacaq. Geri qaytarmaq olmaz.`,cDelDone:'Hesab silindi',cDelNeedSQL:'Əvvəlcə Supabase-də hesabların silinməsi üçün SQL-i icra edin (bölmə 6e)',cDelNoAdm:'Admini silmək olmaz — əvvəlcə rolu dəyişin',cPlayerL:'Oyunçu',cReset:'Şifrəni sıfırla',cResetQ:n=>`${n} üçün yeni müvəqqəti şifrə yaradılsın?`,cTempPass:'Müvəqqəti şifrə',
  cTempHint:'Bu şifrəni həmin şəxsə göndərin. Daxil olandan sonra onu profilində dəyişsin.',cCopy:'Kopyala',cSendWA:'WhatsApp-da göndər',
  cWAtext:(e,p)=>`Softball Baku: sayta giriş üçün müvəqqəti şifrəniz\n${SITE}\nE-poçt: ${e}\nŞifrə: ${p}\nDaxil olandan sonra şifrəni profilinizdə dəyişin.`,
  cSchedule:'Oyun cədvəli',cAddEvent:'Oyun əlavə et',cDate:'Tarix',cTime:'Saat',cPlace:'Yer',cNote:'Qeyd',cNotePh:'məsələn: əlcəklərinizi götürün',
  cCancelEv:'Ləğv et',cRestoreEv:'Bərpa et',cDelete:'Sil',cDelQ:'Silinsin?',cPast:'keçib',cLiveAdmin:'Canlı hesab',
  cScorerOff:'Oyun hesablayıcısı müvəqqəti söndürülüb. Qaytarmaq üçün: data/index.json faylında "scorer": true.',
  cLiveHow:'Telefonda oyun qeydi tətbiqini admin hesabı ilə açın — hesab sayta avtomatik canlı ötürüləcək.',
  cOpenBoard:'Tablo (meydançada hesab)',cBoardHow:'Tablo — böyük hesab və inninq. Bu cihazda admin kimi daxil olmusunuzsa, tabloda yuxarıdakı nişanı basıb «hesabı sayta göndər»i yandırın: hesab «Canlı» səhifəsində və videoda görünəcək (PRISM üçün ünvan: softball.az/overlay/). İnternetsiz də işləyir.',cOpenScorer:'Oyun qeydini aç',cEndLive:'Yayımı bitir',cDelLive:'Sil',cDelLiveQ:'Bu canlı hesab şərhləri ilə birlikdə silinsin? Geri qaytarmaq olmayacaq.',cNoLiveRow:'Hələ canlı yayım olmayıb',cYou:'siz',cLastSeen:'giriş',cNever:'daxil olmayıb',cSeen:'saytda',cVisits:n=>`ziyarət: ${n}`,cSeenSum:(d,w,a)=>`Bu gün girənlər: ${d} · 7 gündə: ${w} · cəmi hesab: ${a}`,
  cLive:'Canlı',cLivePill:'CANLI',cNoLive:'Hazırda oyun getmir',cNoLiveTxt:'Oyun başlayanda hesab burada canlı göstəriləcək.',
  cFinal:'Oyun bitdi',cFinalShort:'Yekun',cPaused:'Yenilənmə yoxdur',cAtBat:'Vuruşda',cOnDeck:'Növbəti',cFirstPA:'bu gün ilk çıxışı',cTodayL:'bu gün',
  cPlays:'Son anlar',cLiveBox:'Oyun boyu statistika',cLiveRt:'oyun boyu reytinq',cUpdated:'yeniləndi',cWatchLive:'Canlı izlə',cRuns:'ran',
  cErrCaptcha:'Robot yoxlaması keçmədi. Səhifəni yeniləyib yenidən cəhd edin',cmSlow:'Ardıcıl çox şərh — bir neçə dəqiqə gözləyin',cmNoLinks:'Qonaqlar şərhlərdə link paylaşa bilməz',cPl:PL_AZ,cComments:'Şərhlər',cWrite:'Şərh yazın…',cSend:'Göndər',cLoginToComment:'Şərh yazmaq üçün daxil olun',cNoComments:'Hələ şərh yoxdur',
  cOffline:'Onlayn funksiyalar hazırda əlçatan deyil',cOldBrowser:'Bu cihazda giriş işləmir: brauzer onlayn funksiyalar (giriş, «gələcəyəm / gəlməyəcəyəm», canlı hesab) üçün çox köhnədir. Statistikaya, oyunlara və reytinqə adi qaydada baxmaq olar. Daha yeni sistemli telefondan və ya kompüterdən daxil ola bilərsiniz.',cTeamsOnly:'Komandalara bölmə yalnız oyunçular üçündür',cTeamsOnlyTxt:'Oyunçu hesabı ilə daxil olun. Komandadasınızsa, amma hələ təsdiqlənməmisinizsə, profildə sorğu göndərin.',cPendingN:n=>`Yeni sorğular: ${n}`,cNow:'indi'
});
Object.assign(I18N.en,{
  cInnL:'inning',
  cVideo:'Video stream',cVideoHow:'Once the YouTube stream is running (PRISM / Larix), press “Show on site” — the video appears on the Live page above the score. The link is optional: the site finds the channel’s live stream itself. If the video isn’t found (e.g. the stream is unlisted), paste the stream link.',cVideoUrl:'Stream link (optional)',cVideoShow:'🎥 Show on site',cVideoHide:'Remove from site',cVideoIsOn:'Video is shown on the site',cVideoIsOff:'Video is not shown',cOnYT:'Open on YouTube',cVideoNoTbl:'Run the SQL “6r. Video stream” in Supabase first',cVideoBadUrl:'This doesn’t look like a YouTube link',
  cGoogle:'Continue with Google',cOr:'or with email',cGoogleErr:'Could not sign in with Google. Please try again.',cGooglePick:'Welcome! Pick yourself from the roster to reply to games.',cLogin:'Log in',cSignup:'Sign up',cGuest:'Continue as guest',cWelcome:'Welcome!',
  cWelcomeTxt:'You can browse without an account. With one you can comment, and players mark whether they are coming to games.',
  cName:'Your name',cEmail:'Email',cPass:'Password',cPass2:'Repeat password',cErrMismatch:"Passwords don't match",cPassHint:'at least 6 characters',cIAm:'Do you play on the team?',cFan:"— No, I'm a fan —",
  cIAmHint:"Once the admin confirms, you can mark whether you're coming.",cForgot:'Forgot password?',cRstTxt:'Enter the email you signed up with — we will send a link to set a new password.',cRstBtn:'Send link',cRstSentP:e=>`If there is an account for <b>${e}</b>, we sent a link to it. Open the email and click the link — the site will ask for a new password. Nothing after a couple of minutes? Check Spam.`,cRstAlt:'Signed in with Google? No password needed — just tap “Sign in with Google”.',cRstNoMail:'No email? Message the admin:',cNewPassT:'New password',cNewPassTxt:'Choose a new password for signing in.',cNewPassBtn:'Save password',
  cForgotTxt:'Message the admin — they will set a temporary password for you. Change it in your profile after logging in.',cBack:'Back',cTakenSfx:'already registered',
  cErrCreds:'Wrong email or password',cErrExists:'This email is already registered — log in',cErrShort:'Password must be at least 6 characters',
  cErrEmail:'Check the email address',cErrName:'Enter your name',cErrNet:'No connection. Try again a bit later.',cErrRate:'Too many attempts — wait a few minutes',
  cErrTaken:'This player is already linked to another account',cErrPerm:"You don't have permission for this",cErrGeneric:'Error',
  cConfirmNeeded:'Account created, but the site requires email confirmation. Message the admin.',cSentT:'Check your email',cSentP:e=>`We sent an email to <b>${e}</b>. Open it and click the link to confirm your address. If it doesn't arrive in a couple of minutes, check your Spam folder.`,cConfirmedOk:'Email confirmed — welcome!',cConfirmedLogin:'Email confirmed. Now sign in with your email and password.',cLinkBad:'The link has expired or was already used. Try signing in with your email and password.',cHello:n=>`Hi, ${n}!`,cReqSent:'Player request sent to the admin',
  cRole_guest:'Guest',cRole_player:'Player',cRole_admin:'Admin',cProfile:'Profile',cLogout:'Log out',cAdmin:'Admin',
  cPhoto:'Profile photo',cPhotoPick:'Upload photo',cPhotoChange:'Change photo',cPhotoDel:'Remove photo',cPhotoHint:'JPG or PNG from your phone or computer. The site crops it to a circle and resizes it.',cPhotoBusy:'Uploading…',cPhotoErr:'Could not upload the photo. Try another one (JPG or PNG).',cPhotoOff:'Photo upload is not enabled yet — please message the admin.',cPhotoDelQ:'Remove your profile photo?',cSave:'Save',cSaved:'Saved',cBday:'Birthday',cBdayHint:'Day and month, no year needed. On that day the site will congratulate you.',cBdayAsk:'When is your birthday?',cBdayAskTxt:'Add the day and month — the team will congratulate you on the site 🎉',cLater:'Later',cErrBday:'Choose the day and month of your birthday',cDay:'Day',cMonth:'Month',cMonths:['January','February','March','April','May','June','July','August','September','October','November','December'],cLinked:'You are confirmed as a player',cPending:p=>`Request sent: ${p}. Waiting for admin approval.`,
  cRequest:"I'm on the team",cSendReq:'Send request',cCancelReq:'Cancel request',cChangePass:'Change password',cNewPass:'New password',cPassChanged:'Password changed',
  cNotLogged:'You are not logged in',cNotLoggedTxt:'Log in or sign up to comment and respond to games.',
  cNext:'Upcoming games',cNextOne:'Next game',cYes:"I'm in",cNo:"Can't make it",cMaybe:'Maybe',cComing:'coming',
  cCountNo:n=>`out: ${n}`,cYesL:'Coming',cMaybeL:'Maybe',cNoL:'Not coming',cOnlyPlayers:'Only players can respond',cPlayerLogin:'Are you a player? Log in',cWaitApproval:'Your player request is waiting for admin approval',
  cLineups:'Game lineups',cNoLineups:'Lineups are not published yet. Once the admin splits the teams, they will appear here and on the home page.',
  waIn:'From WhatsApp',waOut:'List for WhatsApp',waT:'List from WhatsApp',waHow:'Copy the whole list message from the group and paste it here. People who signed up on the site stay as they are.',waParse:'Next',waNone:'No names found. A numbered list is needed: “1. Sergey M.”',waDate:(a,b)=>`⚠ The list says ${a}, but the game is on ${b}. Check it is the right list.`,waPick:'— who is it? —',waSkip:'skip',waOnSite:'already signed up on the site',waNew:'new',waHas:'already listed',waRemove:'Not in the new list — remove?',waSave:'Save',waSaved:(a,r)=>`Done: ${a} added${r?`, ${r} removed`:''}`,waCopied:'List copied — paste it into the WhatsApp group',waOff:'Run the SQL for the WhatsApp list first (section 6q).',waMark:'from WhatsApp',cCancelled:'Cancelled',cNoEvents:'⏳ Awaiting confirmation of the next game',cAwait:'Awaiting game confirmation',cAwaitAdm:'Schedule a game',cToTeams:'Split those coming into teams',
  cAdminTitle:'Admin panel',cRequests:'Player requests',cNoRequests:'No new requests',cApprove:'Approve',cReject:'Reject',cWants:'wants to be',
  cMailNo:d=>`There is no email on the domain “${d}” — check the address.`,cMailMean:s=>`Did you mean ${s}?`,cMailFix:'Fix it',cMailKeep:'No, it is correct',cMailBtn:'Email',cMailQ:n=>`New email for ${n}:`,cMailDone:'Email changed. Log in with the new address (same password).',cMailNeedSQL:'Update the database first: run supabase/schema.sql in Supabase → SQL Editor.',
  cUsers:'Users',cDel:'Delete',cDelUQ:(n,e)=>`Delete the account ${n} (${e})?\n\nTheir RSVPs, comments and votes will be deleted too. The roster player and stats stay. This cannot be undone.`,cDelDone:'Account deleted',cDelNeedSQL:'First run the account-deletion SQL in Supabase (section 6e)',cDelNoAdm:'Admins can’t be deleted — change the role first',cPlayerL:'Player',cReset:'Reset password',cResetQ:n=>`Set a new temporary password for ${n}?`,cTempPass:'Temporary password',
  cTempHint:'Send this password to the person. After logging in they should change it in their profile.',cCopy:'Copy',cSendWA:'Send via WhatsApp',
  cWAtext:(e,p)=>`Softball Baku: your temporary password for the site\n${SITE}\nEmail: ${e}\nPassword: ${p}\nPlease change it in your profile after logging in.`,
  cSchedule:'Game schedule',cAddEvent:'Add game',cDate:'Date',cTime:'Time',cPlace:'Place',cNote:'Note',cNotePh:'e.g. bring your own gloves',
  cCancelEv:'Cancel',cRestoreEv:'Restore',cDelete:'Delete',cDelQ:'Delete?',cPast:'past',cLiveAdmin:'Live score',
  cScorerOff:'The game scorer is temporarily turned off. To bring it back, set "scorer": true in data/index.json.',
  cLiveHow:'Open the game scorer on your phone while logged in as admin — the score will stream to the site automatically.',
  cOpenBoard:'Scoreboard (on the field)',cBoardHow:'The scoreboard shows the score and inning in large type. If you are signed in as admin on this device, tap the badge at the top of the scoreboard and turn on “send score to the site”: the score appears on the Live page and in the video (PRISM address: softball.az/overlay/). It also works offline.',cOpenScorer:'Open the scorer',cEndLive:'End broadcast',cDelLive:'Delete',cDelLiveQ:'Delete this live score together with its comments? This cannot be undone.',cNoLiveRow:'No broadcasts yet',cYou:'you',cLastSeen:'login',cNever:'never',cSeen:'on site',cVisits:n=>`visits: ${n}`,cSeenSum:(d,w,a)=>`Visited today: ${d} · last 7 days: ${w} · accounts: ${a}`,
  cLive:'Live',cLivePill:'LIVE',cNoLive:'No game in progress',cNoLiveTxt:'When a game starts, the score will appear here in real time.',
  cFinal:'Final',cFinalShort:'Final',cPaused:'No updates',cAtBat:'At bat',cOnDeck:'On deck',cFirstPA:'first time up today',cTodayL:'today',
  cPlays:'Latest plays',cLiveBox:'Live box score',cLiveRt:'live rating',cUpdated:'updated',cWatchLive:'Watch live',cRuns:'runs',
  cErrCaptcha:'The robot check failed. Reload the page and try again',cmSlow:'Too many comments in a row — please wait a few minutes',cmNoLinks:'Guests can’t post links in comments',cPl:PL_EN,cComments:'Comments',cWrite:'Write a comment…',cSend:'Send',cLoginToComment:'Log in to comment',cNoComments:'No comments yet',
  cOffline:'Online features are unavailable right now',cOldBrowser:'Logging in does not work on this device: the browser is too old for the online features (login, responses, live score). Stats, games and ratings work as usual. You can log in from a phone or computer with a newer system.',cTeamsOnly:'Team split is for players only',cTeamsOnlyTxt:"Log in with a player account. If you're on the team but not confirmed yet, send a request in your profile.",cPendingN:n=>`New requests: ${n}`,cNow:'now'
});

/* ---------- Состояние ---------- */
const C={sb:null,ok:false,ready:false,user:null,profile:null,profiles:{},profAt:0,
  events:null,rsvps:[],live:null,video:null,rt:'',page:'',welcomed:false,cm:{}};
const WD_AZ=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'];
const $id=id=>document.getElementById(id);
const role=()=>C.profile?C.profile.role:null;
const isAdmin=()=>role()==='admin';
const canRsvp=()=>role()==='player'||role()==='admin';
const okColor=c=>/^#[0-9a-f]{3,8}$/i.test(c||'')?c:'#8fa0b8';
const hm=d=>d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
function evWhen(iso){
  const d=new Date(iso);
  if(LANG==='az') return `${WD_AZ[d.getDay()]}, ${d.getDate()} ${AZ_M[d.getMonth()]} · ${hm(d)}`;
  const s=d.toLocaleDateString(LOCALE[LANG],{weekday:'long',day:'numeric',month:'long'});
  return `${s[0].toUpperCase()+s.slice(1)} · ${hm(d)}`;
}
function whenShort(iso){
  const d=new Date(iso), now=new Date();
  if(d.toDateString()===now.toDateString()) return hm(d);
  const ymd=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  return `${fmtDate(ymd,{day:'numeric',month:'short',year:d.getFullYear()!==now.getFullYear()?'numeric':undefined})} ${hm(d)}`;
}
const plOf=pr=>pr&&pr.player_id&&S.players?S.players[pr.player_id]:null;
function personAv(pr,size){
  const p=plOf(pr); if(p) return av(p,size||'s');
  if(pr&&pr.avatar_url) return `<span class="av ${size||'s'} cl-photo"><img src="${esc(pr.avatar_url)}" alt="" loading="lazy" decoding="async"></span>`;
  const n=((pr&&pr.display_name)||'?').trim(), ini=n.split(/\s+/).map(x=>x[0]||'').join('').slice(0,2).toUpperCase()||'?';
  return `<span class="av ${size||'s'} nophoto cl-ini">${esc(ini)}</span>`;
}
const personName=pr=>{const p=plOf(pr); return p?pname(p):((pr&&pr.display_name)||'—');};
const shortName=pr=>{const p=plOf(pr); return p?first(p):((pr&&pr.display_name)||'—').split(/\s+/)[0];};
const roleBadge=r=>r?`<span class="cl-role r-${esc(r)}">${T('cRole_'+r)||esc(r)}</span>`:'';
const plName=id=>{const p=S.players&&S.players[id]; return p?pname(p):String(id||'—');};
const plShort=id=>{const p=S.players&&S.players[id]; return p?`${first(p)} ${last(p)?last(p)[0]+'.':''}`.trim():String(id||'—');};
const sortedPlayers=()=>Object.values(S.players||{}).sort((a,b)=>a.number-b.number);

function errText(e){
  const m=`${(e&&e.code)||''} ${(e&&e.message)||e||''}`.toLowerCase();
  if(/invalid_credentials|invalid login/.test(m)) return T('cErrCreds');
  if(/user_already_exists|already registered|already been registered|already exists/.test(m)) return T('cErrExists');
  if(/weak_password|at least 6|password should/.test(m)) return T('cErrShort');
  if(/email_address_invalid|invalid format|unable to validate email|invalid email/.test(m)) return T('cErrEmail');
  if(/captcha/.test(m)) return T('cErrCaptcha');
  if(/rate limit|too many|429|over_request/.test(m)||(e&&e.status===429)) return T('cErrRate');
  if(/failed to fetch|networkerror|load failed|network request/.test(m)) return T('cErrNet');
  if(/23505|duplicate key/.test(m)) return T('cErrTaken');
  if(/row-level security|42501|permission denied|только для админа/.test(m)) return T('cErrPerm');
  return `${T('cErrGeneric')}: ${(e&&e.message)||e}`;
}
const fail=e=>{console.warn('[club]',e); toast(errText(e));};

/* ---------- Данные ---------- */
// отметка «был на сайте» (для админа): не чаще раза в 5 минут
function touchSeen(){
  if(!C.ok||!C.user) return;
  const k='sb.seen.'+C.user.id; let t=0; try{ t=+localStorage.getItem(k)||0; }catch(e){}
  if(Date.now()-t<5*60e3) return;
  try{ localStorage.setItem(k,String(Date.now())); }catch(e){}
  C.sb.rpc('touch_seen').then(({error})=>{ if(error) console.warn('[club] touch_seen',error.message); });
}
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') touchSeen(); });
async function loadProfile(){
  if(!C.user){ C.profile=null; return; }
  const {data,error}=await C.sb.from('profiles').select('*').eq('id',C.user.id).maybeSingle();
  if(error) console.warn('[club] profile',error);
  C.profile=data||{id:C.user.id,role:'guest',display_name:(C.user.user_metadata||{}).display_name||''};
  C.profiles[C.profile.id]=C.profile;
  touchSeen();
}
async function loadProfiles(force){
  if(!force&&Date.now()-C.profAt<60e3) return;
  let {data,error}=await C.sb.from('profiles').select('id,display_name,role,player_id,requested_player_id,avatar_url');
  if(error){ C.noAvatar=true; ({data,error}=await C.sb.from('profiles').select('id,display_name,role,player_id,requested_player_id')); }
  if(error){ console.warn('[club] profiles',error); return; }
  C.profiles={}; (data||[]).forEach(p=>C.profiles[p.id]=p); C.profAt=Date.now();
  if(C.user&&C.profiles[C.user.id]) C.profile={...C.profile,...C.profiles[C.user.id]};
}
let evBusy=null;
function loadEvents(){
  if(evBusy) return evBusy;
  evBusy=(async()=>{
    const since=new Date(Date.now()-4*3600e3).toISOString();
    const {data,error}=await C.sb.from('events').select('*').gte('starts_at',since).order('starts_at',{ascending:true}).limit(8);
    if(error) throw error;
    C.events=data||[];
    const ids=C.events.map(e=>e.id);
    if(ids.length){ const r=await C.sb.from('rsvps').select('event_id,user_id,status').in('event_id',ids); if(r.error) throw r.error; C.rsvps=r.data||[]; }
    else C.rsvps=[];
    C.wa=[]; if(ids.length){ const w=await C.sb.from('wa_rsvps').select('event_id,player_id,created_at').in('event_id',ids).order('created_at'); if(!w.error) C.wa=w.data||[]; }
    await loadProfiles();
  })().catch(e=>{console.warn('[club] events',e); if(!C.events) C.events=[];}).finally(()=>{evBusy=null;});
  return evBusy;
}
const isLiveNow=r=>!!r&&r.status==='live'&&Date.now()-new Date(r.updated_at).getTime()<5*3600e3;
const isRecentFinal=r=>!!r&&r.status==='final'&&Date.now()-new Date(r.updated_at).getTime()<8*3600e3;
async function loadLive(){
  const {data,error}=await C.sb.from('live_games').select('*').order('updated_at',{ascending:false}).limit(1);
  if(error){ console.warn('[club] live',error); return; }
  setLive((data&&data[0])||null);
}
function setLive(row){
  C.live=row; renderPill();
  if(C.page==='live') drawLive();
  const lc=$id('cl-livecard'); if(lc) lc.innerHTML=liveCard();
  if(C.page==='admin') drawAdminLive();
}
/* ---------- Видеоэфир YouTube ---------- */
const YT_CH='UCFOyaVkJQDyZHFOzL22C1GA'; // канал @softball_baku
const videoOn=()=>{ const v=C.video; return !!v&&v.on_air&&Date.now()-new Date(v.updated_at).getTime()<6*3600e3; };
function ytId(u){
  u=String(u||'').trim(); if(!u) return '';
  const m=u.match(/(?:youtu\.be\/|[?&]v=|\/(?:live|embed|shorts)\/)([\w-]{11})/); return m?m[1]:(/^[\w-]{11}$/.test(u)?u:null);
}
async function loadVideo(){
  const {data,error}=await C.sb.from('live_video').select('*').eq('id',1).maybeSingle();
  if(error){ C.videoErr=true; return; } C.videoErr=false; setVideo(data||null);
}
function setVideo(row){
  C.video=row; renderPill(); drawVideo(); if(window.MEDIA) MEDIA.draw();
  const lc=$id('cl-livecard'); if(lc) lc.innerHTML=liveCard();
  if(C.page==='admin') drawAdminLive();
  if(C.page==='live') drawLive();
}
function drawVideo(){
  const el=$id('lv-video'); if(!el) return;
  if(!videoOn()){ el.innerHTML=''; el.dataset.src=''; return; }
  const id=ytId(C.video.url), q='autoplay=1&mute=1&playsinline=1&rel=0';
  const src=id?`https://www.youtube.com/embed/${id}?${q}`:`https://www.youtube.com/embed/live_stream?channel=${YT_CH}&${q}`;
  if(el.dataset.src===src) return; // не перезагружаем плеер при каждом обновлении счёта
  el.dataset.src=src;
  const link=id?`https://www.youtube.com/watch?v=${id}`:`https://www.youtube.com/channel/${YT_CH}/live`;
  el.innerHTML=`<div class="card lv-video"><div class="lv-vframe"><iframe src="${src}" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <div class="lv-vbar"><span class="lv-tag on"><i></i>${T('cLivePill')}</span><a href="${link}" target="_blank" rel="noopener">▶ ${T('cOnYT')}</a></div></div>`;
}
async function vidSet(on){
  let url=null;
  if(on){ const f=$id('adm-vurl'); url=(f&&f.value.trim())||null; if(url&&!ytId(url)){ toast(T('cVideoBadUrl')); return; } }
  else url=(C.video&&C.video.url)||null;
  const {error}=await C.sb.from('live_video').upsert({id:1,on_air:!!on,url,updated_at:new Date().toISOString()});
  if(error){ if(/live_video|relation|schema cache/i.test(error.message||'')) toast(T('cVideoNoTbl')); else fail(error); return; }
  toast('✓'); await loadVideo();
}
function subscribe(){
  try{
    C.sb.channel('club-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'live_video'},p=>{ if(p.new&&p.new.id===1) setVideo(p.new); else loadVideo(); })
      .on('postgres_changes',{event:'*',schema:'public',table:'live_games'},p=>{
        if(p.eventType==='DELETE'){ loadLive(); return; }
        const row=p.new; if(!row) return;
        if(!C.live||row.id===C.live.id||new Date(row.updated_at)>=new Date(C.live.updated_at)) setLive(row);
      })
      .subscribe(st=>{C.rt=st;});
  }catch(e){ console.warn('[club] realtime',e); }
}

/* ---------- Шапка: кнопка входа / меню, значок «онлайн» ---------- */
function pendingCount(){ return Object.values(C.profiles).filter(p=>p.requested_player_id&&!p.player_id).length; }
// «Составы» (деление на команды) видят только игроки и админ
function applyGates(){ const ok=C.ready&&canRsvp(); document.querySelectorAll('a[href="#teams"]').forEach(a=>{ a.hidden=!ok; }); }
function teamsGate(id){
  C.page='teams';
  if(isAdmin()) return TEAMS_PAGE(id);   // деление на команды и условия — только админ (23.11.2026)
  if(canRsvp()){ // игроки видят только опубликованные составы и голосования (lineupvote.js кладёт карточки после .pagehead)
    app().innerHTML=`<div class="pagehead"><span class="eyebrow">${S.league}</span><h1>${T('cLineups')}</h1></div><div class="card empty tm-nores">${T('cNoLineups')}</div>`; return; }
  if(!C.ready&&!C.failed){ app().innerHTML=`<div class="loading">…</div>`; return; }
  app().innerHTML=`<div class="card empty cl-out"><div class="lv-none-ic">⚖</div><h2>${T('cTeamsOnly')}</h2><p>${T('cTeamsOnlyTxt')}</p>
    <div class="cl-btns">${C.user?`<a class="btn pri" href="#me">${T('cRequest')}</a>`:`<button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button><button class="btn" onclick="CL.auth('signup')">${T('cSignup')}</button>`}</div></div>`;
}
function renderAcct(){
  applyGates();
  const box=$id('acct'); if(!box) return;
  if(C.failed){ box.innerHTML=`<button class="btn sm acct-in acct-off" onclick="CL.oldBrowser()">${T('cLogin')}</button>`; return; }
  if(!C.ok||!C.ready){ box.innerHTML=''; return; }
  if(!C.user){ box.innerHTML=`<button class="btn sm acct-in" onclick="CL.auth('login')">${T('cLogin')}</button>`; return; }
  const pr=C.profile||{}, n=isAdmin()?pendingCount():0;
  box.innerHTML=`<button class="acct-me" onclick="CL.menu(event)" aria-label="${T('cProfile')}">${personAv(pr,'s')}<span class="acct-nm">${esc(shortName(pr))}</span>${n?`<i class="acct-dot">${n}</i>`:''}</button>`;
}
function renderPill(){
  const el=$id('live-pill'); if(!el) return;
  const sc=isLiveNow(C.live), on=sc||videoOn(); el.hidden=!on;
  if(on){ const d=sc?C.live.data||{}:{}, s=d.score||{}; el.innerHTML=`<i></i>${T('cLivePill')} ${sc?`<b>${s.A??0}:${s.B??0}</b>`:''}${videoOn()?' 🎥':''}`; }
}
function menu(ev){
  ev&&ev.stopPropagation();
  const old=document.querySelector('.acct-menu'); if(old){ old.remove(); return; }
  const pr=C.profile||{}, n=isAdmin()?pendingCount():0;
  const m=document.createElement('div'); m.className='acct-menu';
  m.innerHTML=`<div class="am-who">${personAv(pr,'m')}<div><b>${esc(personName(pr))}</b><span>${esc(C.user.email||'')}</span>${roleBadge(pr.role)}</div></div>
    ${plOf(pr)?`<a href="#player-${esc(pr.player_id)}" onclick="CL.closeMenu()">${T('rating')}</a>`:''}
    <a href="#me" onclick="CL.closeMenu()">${T('cProfile')}</a>
    ${isAdmin()?`<a href="#admin" onclick="CL.closeMenu()">${T('cAdmin')}${n?` <i class="acct-dot">${n}</i>`:''}</a>`:''}
    ${isAdmin()?`<a href="board/">📟 ${T('cOpenBoard')}</a>`:''}
    ${window.SHEET_OK&&SHEET_OK()?`<a href="#sheet" onclick="CL.closeMenu()">📝 ${T('ssNav')}</a>`:''}
    ${window.DUES_OK&&DUES_OK()?`<a href="#dues" onclick="CL.closeMenu()">💰 ${T('duNav')}</a>`:''}
    <a href="#predict" onclick="CL.closeMenu()">🔮 ${T('prNav')}</a><a href="#hall" onclick="CL.closeMenu()">🏆 ${T('haNav')}</a><a href="#guide" onclick="CL.closeMenu()">🧭 ${T('guNav')}</a>
    ${window.PUSH&&PUSH.ok()?`<a href="javascript:void 0" onclick="CL.closeMenu();PUSH.open()">🔔 ${T('puNav')}</a>`:''}
    <button onclick="CL.logout()">${T('cLogout')}</button>`;
  $id('acct').appendChild(m);
  setTimeout(()=>document.addEventListener('click',closeMenuOut),0);
}
function closeMenuOut(e){ const m=document.querySelector('.acct-menu'); if(m&&!m.contains(e.target)){ m.remove(); document.removeEventListener('click',closeMenuOut); } }
function closeMenu(){ const m=document.querySelector('.acct-menu'); if(m) m.remove(); document.removeEventListener('click',closeMenuOut); }

/* ---------- Окно входа / регистрации ---------- */
function openModal(html,cls){
  closeModal();
  const m=document.createElement('div'); m.className='modal cl-modal '+(cls||''); m.id='cl-modal';
  m.innerHTML=`<div class="sheet">${html}</div>`;
  m.addEventListener('click',e=>{ if(e.target===m) closeModal(); });
  document.body.appendChild(m);
  /* Автофокус только на компьютере. На iPad/iPhone (в т.ч. iPad в «настольном» режиме, где hover: hover) программный focus()
     ставит курсор без клавиатуры, и потом нажатие на это поле клавиатуру уже не открывает (баг iOS, особенно в режиме приложения). */
  const touch=(navigator.maxTouchPoints||0)>0||'ontouchstart' in window;
  const f=m.querySelector('input:not([type=hidden])'); if(f&&!touch&&matchMedia('(hover: hover) and (pointer: fine)').matches) f.focus();
}
function closeModal(){ const m=$id('cl-modal'); if(m) m.remove(); }
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });
const sheetHead=t=>`<div class="sh-h"><b>${t}</b><button class="x" onclick="CL.close()" aria-label="×">×</button></div>`;
function playerOptions(sel){
  const taken=new Set(Object.values(C.profiles).filter(p=>p.player_id&&(!C.user||p.id!==C.user.id)).map(p=>p.player_id));
  return `<option value="">${T('cFan')}</option>`+sortedPlayers().map(p=>`<option value="${esc(p.id)}" ${taken.has(p.id)?'disabled':''} ${sel===p.id?'selected':''}>#${p.number} ${esc(pname(p))}${taken.has(p.id)?` — ${T('cTakenSfx')}`:''}</option>`).join('');
}
function auth(mode){
  closeMenu();
  if(!C.ok){ toast(C.failed?T('cOffline'):'…'); return; }
  const tabs=`<div class="cl-tabs"><button class="${mode==='login'?'on':''}" onclick="CL.auth('login')">${T('cLogin')}</button><button class="${mode==='signup'?'on':''}" onclick="CL.auth('signup')">${T('cSignup')}</button></div>`;
  const guest=`<button class="cl-guest" onclick="CL.close()">${T('cGuest')} →</button>`;
  const gBtn=`<button type="button" class="btn g-btn" onclick="CL.google()"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>${T('cGoogle')}</button>`;
  const gOr=`${gBtn}<div class="cl-or"><span>${T('cOr')}</span></div>`;
  let h;
  if(mode==='welcome'){
    h=`<div class="cl-hello"><div class="cl-logo"><span class="brand-mark">${ballSVG()}</span><span class="brand-text">SOFTBALL <b>BAKU</b></span></div>
      <h2>${T('cWelcome')}</h2><p>${T('cWelcomeTxt')}</p></div>
      ${gBtn}<div class="cl-btns"><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button><button class="btn" onclick="CL.auth('signup')">${T('cSignup')}</button></div>${guest}`;
  } else if(mode==='forgot'){
    h=sheetHead(T('cForgot'))+`<form class="cl-form" onsubmit="return CL.doReset(event)" novalidate><p class="cl-p">${T('cRstTxt')}</p>
      <label>${T('cEmail')}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
      <div class="cl-cap"></div><div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cRstBtn')}</button>
      <span class="cl-hint">${T('cRstAlt')}</span>
      ${S.links&&S.links.whatsapp?`<span class="cl-hint">${T('cRstNoMail')} <a href="${esc(S.links.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></span>`:''}</form>
      <button class="cl-guest" onclick="CL.auth('login')">← ${T('cBack')}</button>`;
  } else if(mode==='newpass'){
    h=sheetHead(T('cNewPassT'))+`<form class="cl-form" onsubmit="return CL.doNewPass(event)" novalidate><p class="cl-p">${T('cNewPassTxt')}</p>
      <label>${T('cPass')} <span class="muted">· ${T('cPassHint')}</span><input name="pass" type="password" autocomplete="new-password" minlength="6" required></label>
      <label>${T('cPass2')}<input name="pass2" type="password" autocomplete="new-password" minlength="6" required></label>
      <div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cNewPassBtn')}</button></form>`;
  } else if(mode==='signup'){
    h=sheetHead(T('cSignup'))+tabs+gOr+`<form class="cl-form" onsubmit="return CL.doSignup(event)" novalidate>
      <label>${T('cName')}<input name="name" autocomplete="name" maxlength="40" required></label>
      <label>${T('cEmail')}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
      <label><span>${T('cPass')} <span class="muted">· ${T('cPassHint')}</span></span><input name="pass" type="password" autocomplete="new-password" minlength="6" required></label>
      <label>${T('cPass2')}<input name="pass2" type="password" autocomplete="new-password" minlength="6" required></label>
      <label>${T('cBday')}${bdaySel('')}<span class="cl-hint">${T('cBdayHint')}</span></label>
      <label>${T('cIAm')}<select name="player">${playerOptions('')}</select><span class="cl-hint">${T('cIAmHint')}</span>${I18N[LANG].jnNotListed?`<a class="cl-hint cl-join" href="#join" onclick="CL.close()">${T('jnNotListed')}</a>`:''}</label>
      <div class="cl-cap"></div><div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cSignup')}</button></form>${guest}`;
  } else {
    h=sheetHead(T('cLogin'))+tabs+gOr+`<form class="cl-form" onsubmit="return CL.doLogin(event)" novalidate>
      <label>${T('cEmail')}<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
      <label>${T('cPass')}<input name="pass" type="password" autocomplete="current-password" required></label>
      <div class="cl-cap"></div><div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('cLogin')}</button>
      <button type="button" class="cl-link" onclick="CL.auth('forgot')">${T('cForgot')}</button></form>${guest}`;
  }
  openModal(h,mode==='welcome'?'welcome':'');
  if(window.CAPTCHA) document.querySelectorAll('#cl-modal .cl-cap').forEach(CAPTCHA.mount);
  if(mode==='signup'&&!C.profAt) loadProfiles().then(()=>{const s=document.querySelector('#cl-modal select[name=player]'); if(s){const v=s.value; s.innerHTML=playerOptions(v);}});
}
function formBusy(f,on){ const b=f.querySelector('button[type=submit]'); if(b){ b.disabled=on; b.classList.toggle('busy',on); } }
function formErr(msg){ const el=$id('cl-err'); if(el) el.textContent=msg||''; }
// сброс пароля по почте (27.11.2026): ссылка возвращает на сайт с ?reset=1, там задаётся новый пароль
async function doReset(ev){
  ev.preventDefault(); const f=ev.target, email=f.email.value.trim();
  if(!/^\S+@\S+\.\S+$/.test(email)){ formErr(T('cErrEmail')); return false; }
  formBusy(f,true); formErr('');
  try{
    const cap=f.querySelector('.cl-cap'), captchaToken=window.CAPTCHA?await CAPTCHA.token(cap):undefined;
    if(captchaToken===null) throw new Error('captcha');
    const {error}=await C.sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/?reset=1',...(captchaToken?{captchaToken}:{})});
    if(window.CAPTCHA) CAPTCHA.reset(cap);
    if(error) throw error;
    f.innerHTML=`<div class="cl-sent"><div class="cl-sent-ic">📩</div><h3>${T('cSentT')}</h3><p>${T('cRstSentP')(esc(email))}</p><button type="button" class="btn pri" onclick="CL.close()">OK</button></div>`;
    return false;
  }catch(e){ formErr(errText(e)); }
  formBusy(f,false); return false;
}
async function doNewPass(ev){
  ev.preventDefault(); const f=ev.target, v=f.pass.value;
  if(v.length<6){ formErr(T('cErrShort')); return false; }
  if(v!==f.pass2.value){ formErr(T('cErrMismatch')); return false; }
  formBusy(f,true); formErr('');
  const {error}=await C.sb.auth.updateUser({password:v});
  if(error){ formErr(errText(error)); formBusy(f,false); return false; }
  closeModal(); toast(T('cPassChanged')); return false;
}
async function doLogin(ev){
  ev.preventDefault(); const f=ev.target, email=f.email.value.trim(), pass=f.pass.value;
  if(!/^\S+@\S+\.\S+$/.test(email)){ formErr(T('cErrEmail')); return false; }
  formBusy(f,true); formErr('');
  try{
    const cap=f.querySelector('.cl-cap'), captchaToken=window.CAPTCHA?await CAPTCHA.token(cap):undefined;
    if(captchaToken===null) throw new Error('captcha');
    const {data,error}=await C.sb.auth.signInWithPassword({email,password:pass,options:captchaToken?{captchaToken}:undefined});
    if(window.CAPTCHA) CAPTCHA.reset(cap);
    if(error) throw error;
    closeModal(); await onSession(data.session,true);
    toast(T('cHello')(shortName(C.profile)));
  }catch(e){ formErr(errText(e)); }
  formBusy(f,false); return false;
}
// вход через Google (OAuth, PKCE): уходим на Google, возвращаемся на SITE?code=… — код меняем на сессию в init()
async function google(){
  if(!C.ok){ toast(C.failed?T('cOffline'):'…'); return; }
  lsSet('sb.ret',location.hash||'#rating');
  try{
    const {error}=await C.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
    if(error) throw error;
  }catch(e){ console.warn('[club]',e); toast(T('cGoogleErr')); }
}
async function finishOAuth(){
  const q=new URLSearchParams(location.search), code=q.get('code'), err=q.get('error'), conf=q.get('confirmed')||q.get('reset'), rst=q.get('reset');
  // ссылки из писем вида ?token_hash=…&type=recovery|signup|email работают в любом браузере и на любом устройстве (27.11.2026)
  const th=q.get('token_hash'), typ=q.get('type');
  if(th&&typ){
    C.welcomed=true; closeModal();
    try{ history.replaceState(null,'',location.pathname+(location.hash||'#rating')); }catch(e){}
    try{
      const {data,error}=await C.sb.auth.verifyOtp({token_hash:th,type:typ});
      if(error) throw error;
      if(data&&data.session) await onSession(data.session,true);
      // сброс пароля: тип recovery, либо (если в шаблоне письма указан другой тип) недавний запрос сброса у этого пользователя
      const u=(data&&data.user)||C.user||{}, rec=u.recovery_sent_at&&Date.now()-new Date(u.recovery_sent_at).getTime()<2*3600e3;
      if(typ==='recovery'||rec) auth('newpass');
      else if(typ==='email_change') toast(T('cSaved'));
      else toast(T('cConfirmedOk'));
    }catch(e){ console.warn('[club] verifyOtp',e); toast(T('cLinkBad')); rerender(); }
    return true;
  }
  if(!code&&!err) return false;
  C.welcomed=true; closeModal();
  const ret=lsGet('sb.ret','')||location.hash||'#rating'; lsSet('sb.ret','');
  try{ history.replaceState(null,'',location.pathname+ret); }catch(e){}
  if(err){ toast(conf?T('cLinkBad'):T('cGoogleErr')); rerender(); return true; }
  try{
    const {data,error}=await C.sb.auth.exchangeCodeForSession(code);
    if(error) throw error;
    await onSession(data.session,true);
    const pr=C.profile||{}, fresh=C.user&&C.user.created_at&&Date.now()-new Date(C.user.created_at).getTime()<10*60e3;
    if(rst){ auth('newpass'); return true; }
    if(conf) toast(T('cConfirmedOk'));
    else if(fresh&&!pr.player_id&&!pr.requested_player_id){ toast(T('cGooglePick')); location.hash='#me'; }
    else toast(T('cHello')(shortName(pr)));
  }catch(e){ console.warn('[club]',e); toast(conf?T('cConfirmedLogin'):T('cGoogleErr')); rerender(); }
  return true;
}
// ---- проверка почты при регистрации (12.11.2026: игрок написал …@olimpes.sz вместо .az) ----
const MAIL_DOMAINS=['gmail.com','mail.ru','yandex.ru','yandex.com','bk.ru','list.ru','inbox.ru','rambler.ru','outlook.com','hotmail.com','live.com','icloud.com','yahoo.com','box.az','mail.az','proton.me','protonmail.com'];
const MAIL_TLDS=['com','ru','az','net','org','ua','tr','de','uk','io','info','me','co','us','edu','gov','kz','ge','by','eu','biz','pro','app','dev','fr','it','es','pl','nl','ch','at','ca','au','in','cn','jp','kr','il','ae','sa','qa','uz','am','lt','lv','ee','fi','se','no','dk','cz','sk','hu','ro','bg','gr','pt','be','ie','tv','xyz','online','site','me'];
function lev(a,b){ const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]); for(let j=1;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[m][n]; }
function mailSuggest(email){
  const [u,dom]=email.toLowerCase().split('@'); if(!dom) return null;
  if(MAIL_DOMAINS.includes(dom)) return null;
  let best=null,bd=3; for(const d of MAIL_DOMAINS){ const x=lev(dom,d); if(x<bd){bd=x;best=d;} }
  if(best&&bd<=2) return u+'@'+best;
  const parts=dom.split('.'), tld=parts.pop();
  if(!MAIL_TLDS.includes(tld)&&lev(tld,'az')===1) return u+'@'+parts.join('.')+'.az';
  if(!MAIL_TLDS.includes(tld)&&lev(tld,'com')===1) return u+'@'+parts.join('.')+'.com';
  if(!MAIL_TLDS.includes(tld)&&lev(tld,'ru')===1) return u+'@'+parts.join('.')+'.ru';
  return null;
}
// существует ли домен почты: публичный DNS Google (DoH, без ключа). Нет связи / долго — не мешаем регистрации.
async function mailDomainExists(dom){
  try{
    const ctl=new AbortController(), tm=setTimeout(()=>ctl.abort(),3500);
    const q=t=>fetch(`https://dns.google/resolve?name=${encodeURIComponent(dom)}&type=${t}`,{signal:ctl.signal}).then(r=>r.json());
    const mx=await q('MX'); if(mx.Status===3){ clearTimeout(tm); return false; }
    if(mx.Status===0&&(mx.Answer||[]).length){ clearTimeout(tm); return true; }
    const a=await q('A'); clearTimeout(tm); return !(a.Status===3||!(a.Answer||[]).length);
  }catch(e){ return null; }
}
async function checkMail(f,email){
  if(f.dataset.mailOk===email) return true;
  const sug=mailSuggest(email), dom=email.split('@')[1];
  const exists=await mailDomainExists(dom);
  if(exists===false||sug){
    const el=$id('cl-err'); if(!el) return false;
    el.innerHTML=(exists===false?esc(T('cMailNo')(dom))+' ':'')+(sug?esc(T('cMailMean')(sug)):'')+
      `<span class="cl-mailfix">${sug?`<button type="button" class="btn sm pri" data-v="${esc(sug)}">${T('cMailFix')}</button>`:''}${exists===false?'':`<button type="button" class="btn sm" data-keep="1">${T('cMailKeep')}</button>`}</span>`;
    el.querySelectorAll('button').forEach(b=>b.onclick=()=>{ if(b.dataset.v){ f.email.value=b.dataset.v; f.dataset.mailOk=b.dataset.v; } else f.dataset.mailOk=email; el.textContent=''; f.requestSubmit?f.requestSubmit():f.querySelector('[type=submit]').click(); });
    return false;
  }
  f.dataset.mailOk=email; return true;
}
async function doSignup(ev){
  ev.preventDefault(); const f=ev.target, name=f.name.value.trim(), email=f.email.value.trim(), pass=f.pass.value, pid=f.player.value;
  if(!name){ formErr(T('cErrName')); return false; }
  if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)){ formErr(T('cErrEmail')); return false; }
  if(pass.length<6){ formErr(T('cErrShort')); return false; }
  if(pass!==f.pass2.value){ formErr(T('cErrMismatch')); return false; }
  const bday=bdayVal(f); if(!bday){ formErr(T('cErrBday')); return false; }
  formBusy(f,true); formErr('');
  if(!(await checkMail(f,email))){ formBusy(f,false); return false; }
  try{
    const cap=f.querySelector('.cl-cap'), captchaToken=window.CAPTCHA?await CAPTCHA.token(cap):undefined;
    if(captchaToken===null) throw new Error('captcha');
    const {data,error}=await C.sb.auth.signUp({email,password:pass,options:{emailRedirectTo:location.origin+'/?confirmed=1',data:{display_name:name,requested_player_id:pid||null,birthday:bday},...(captchaToken?{captchaToken}:{})}});
    if(window.CAPTCHA) CAPTCHA.reset(cap);
    if(error) throw error;
    if(!data.session){ f.innerHTML=`<div class="cl-sent"><div class="cl-sent-ic">📩</div><h3>${T('cSentT')}</h3><p>${T('cSentP')(esc(email))}</p><button type="button" class="btn pri" onclick="CL.close()">OK</button></div>`; return false; }
    closeModal(); await onSession(data.session,true);
    toast(pid?T('cReqSent'):T('cHello')(name.split(/\s+/)[0]));
  }catch(e){ formErr(errText(e)); }
  formBusy(f,false); return false;
}
async function logout(){
  closeMenu();
  try{ await C.sb.auth.signOut(); }catch(e){ console.warn(e); }
  await onSession(null,true);
  if(['me','admin'].includes(C.page)) location.hash='#rating';
}
async function onSession(session,force){
  const uid=session&&session.user?session.user.id:null, changed=uid!==(C.user?C.user.id:null);
  C.user=session?session.user:null;
  if(changed||force){ if(C.user){ await loadProfile(); await loadBday(); loadProfiles(true).then(renderAcct); } else { C.profile=null; C.bday=undefined; } }
  const wasFirst=!C.ready; C.ready=true; renderAcct();
  if(force||(changed&&(C.user||!wasFirst))||(wasFirst&&['me','admin','teams'].includes(C.page))) rerender();
  maybeWelcome(); setTimeout(maybeAskBday,1200);
}
function maybeWelcome(){
  if(C.welcomed||!C.ready||C.user||!siteLoaded()||S.demo||C.page==='live'||$id('cl-modal')) return;
  if(lsGet('sb.welcomed',false)){ C.welcomed=true; return; }
  C.welcomed=true; lsSet('sb.welcomed',true); auth('welcome');
}
/* ---------- День рождения (19.11.2026): таблица birthdays (ММ-ДД, без года), см. schema.sql 6f ---------- */
function bdaySel(md){
  const [m,d]=(md||'').split('-');
  return `<span class="bd-sel"><select name="bd_d" aria-label="${T('cDay')}"><option value="">${T('cDay')}</option>${[...Array(31)].map((_,i)=>{const v=String(i+1).padStart(2,'0');return `<option value="${v}" ${v===d?'selected':''}>${i+1}</option>`;}).join('')}</select>
    <select name="bd_m" aria-label="${T('cMonth')}"><option value="">${T('cMonth')}</option>${T('cMonths').map((n,i)=>{const v=String(i+1).padStart(2,'0');return `<option value="${v}" ${v===m?'selected':''}>${n}</option>`;}).join('')}</select></span>`;
}
function bdayVal(f){ const d=f.bd_d&&f.bd_d.value, m=f.bd_m&&f.bd_m.value; if(!d||!m) return null;
  const max=[31,29,31,30,31,30,31,31,30,31,30,31][+m-1]; return +d<=max?`${m}-${d}`:null; }
async function loadBday(){
  C.bday=undefined; if(!C.user) return;
  const {data,error}=await C.sb.from('birthdays').select('md').eq('user_id',C.user.id).maybeSingle();
  C.bday=error?'?':(data?data.md:null);   // '?' — таблицы ещё нет (SQL не выполнен): не спрашиваем
}
async function saveBday(ev){
  ev.preventDefault(); const f=ev.target, md=bdayVal(f);
  if(!md){ toast(T('cErrBday')); return false; }
  const {error}=await C.sb.from('birthdays').upsert({user_id:C.user.id,md,updated_at:new Date().toISOString()});
  if(error){ fail(error); return false; }
  C.bday=md; toast(T('cSaved')); if($id('cl-modal')&&f.closest('#cl-modal')) closeModal(); if(C.page==='me') mePage();
  if(window.glBdayRefresh) glBdayRefresh();
  return false;
}
function maybeAskBday(){
  if(!C.user||C.bday!==null||$id('cl-modal')||S.demo||C.page==='live') return;
  try{ if(sessionStorage.getItem('sb.bdAsked')) return; sessionStorage.setItem('sb.bdAsked','1'); }catch(e){}
  openModal(sheetHead(T('cBdayAsk'))+`<p class="cl-p">${T('cBdayAskTxt')}</p><form class="cl-form" onsubmit="return CL.saveBday(event)">${bdaySel('')}<span class="cl-hint">${T('cBdayHint')}</span>
    <div class="cl-btns"><button class="btn pri" type="submit">${T('cSave')}</button><button class="btn" type="button" onclick="CL.close()">${T('cLater')}</button></div></form>`);
}
const siteLoaded=()=>!!S.league&&Object.values(S.players||{}).length>0&&Object.values(S.players).every(p=>p.t);
function rerender(){ if(typeof route==='function'&&siteLoaded()){ const y=scrollY; route(); scrollTo(0,y); } }

/* ---------- Расписание и «буду / не буду» ---------- */
function whoChip(r,cls){ if(r.pid){ const p=S.players[r.pid]; return p?`<span class="who-chip ${cls} wa" title="${esc(pname(p))} · ${T('waMark')}">${av(p,'s')}<span>${esc(first(p))}</span></span>`:''; } const pr=C.profiles[r.user_id]||{}; return `<span class="who-chip ${cls}" title="${esc(personName(pr))}">${personAv(pr,'s')}<span>${esc(shortName(pr))}</span></span>`; }
// списки «будут / может быть / не будут»; имена отказавшихся видят игроки и админ, гости — только число
function whoGroups(yes,maybe,no){
  const g=(L,c,ic,lbl)=>L.length?`<div class="who-row ${c}"><span class="who-lbl">${ic} ${lbl} · ${L.length}</span><div class="who">${L.map(r=>whoChip(r,c)).join('')}</div></div>`:'';
  const noPart=canRsvp()?g(no,'n','✕',T('cNoL')):(no.length?`<span class="who-no">${T('cCountNo')(no.length)}</span>`:'');
  const h=g(yes,'y','✓',T('cYesL'))+g(maybe,'m','?',T('cMaybeL'))+noPart;
  return h?`<div class="who-groups">${h}</div>`:'';
}
// эмблема на карточке игры в особый день (дата по Баку → картинка)
const EV_BADGES={'2026-11-15':{src:'img/az-baseball-40.webp',alt:'Azərbaycanda beysbolun 40 ili · 1986–2026'}};
function evCard(e,compact){
  const R=C.rsvps.filter(r=>r.event_id===e.id), by=s=>R.filter(r=>r.status===s);
  // записанные админом из списка WhatsApp (без аккаунта) — к «будут», если игрок сам не отметился на сайте
  const sitePids=new Set(R.map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const waYes=(C.wa||[]).filter(w=>w.event_id===e.id&&!sitePids.has(w.player_id)&&S.players[w.player_id]).map(w=>({pid:w.player_id}));
  const yes=by('yes').concat(waYes), maybe=by('maybe'), no=by('no'), mine=C.user?(R.find(r=>r.user_id===C.user.id)||{}).status:null;
  const cx=e.status==='cancelled', can=!cx&&canRsvp(), pr=C.profile||{};
  const b=(s,l,c)=>`<button class="rsvp-b ${c} ${mine===s?'on':''}" ${can?'':'disabled'} onclick="CL.rsvp(${+e.id},'${s}')">${l}</button>`;
  // гости не решают, играть или нет: без кнопок, только кто придёт
  let hint='';
  if(!cx&&!can) hint=!C.user?`<button class="cl-link" onclick="CL.auth('login')">${T('cPlayerLogin')}</button>`
    :pr.requested_player_id&&!pr.player_id?T('cWaitApproval'):'';
  const badge=e.status==='cancelled'?null:EV_BADGES[new Date(e.starts_at).toLocaleDateString('sv-SE',{timeZone:'Asia/Baku'})];
  return `<div class="card ev ${cx?'cancelled':''} ${compact?'compact':''} ${badge?'ev-special':''}" data-ev="${+e.id}">${badge?`<div class="ev-in"><img class="ev-badge" src="${badge.src}" alt="${esc(badge.alt)}">`:''}<div class="ev-main">
    <div class="ev-head"><div class="ev-when">${compact?`<span class="eyebrow">${T('cNextOne')}</span>`:''}<b>${evWhen(e.starts_at)}</b>
      <span class="muted">${esc(e.place||'')}${e.note?` · ${esc(e.note)}`:''}</span>${!cx&&window.WX?WX.chip(e.starts_at):''}</div>
      ${cx?`<span class="ev-x">${T('cCancelled')}</span>`:`<div class="ev-count"><b>${yes.length}</b><span>${T('cComing')}</span></div>`}</div>
    ${cx?'':`${can?`<div class="rsvp">${b('yes','✓ '+T('cYes'),'y')}${b('maybe','? '+T('cMaybe'),'m')}${b('no','✕ '+T('cNo'),'n')}</div>`:''}
    ${hint?`<div class="ev-hint">${hint}</div>`:''}
    ${whoGroups(yes,maybe,no)}
    ${isAdmin()?`<div class="ev-adm">${yes.length>=4?`<button class="btn sm ev-teams" onclick="CL.toTeams(${+e.id})">⚖ ${T('cToTeams')}</button>`:''}<button class="btn sm" onclick="CL.waIn(${+e.id})">📥 ${T('waIn')}</button><button class="btn sm" onclick="CL.waOut(${+e.id})">📋 ${T('waOut')}</button></div>`:''}`}
  </div>${badge?'</div>':''}</div>`;
}
async function rsvp(eid,status){
  if(!canRsvp()) return;
  const uid=C.user.id, prev=C.rsvps.find(r=>r.event_id===eid&&r.user_id===uid);
  if(prev&&prev.status===status) return;
  const backup=C.rsvps.slice();
  C.rsvps=C.rsvps.filter(r=>!(r.event_id===eid&&r.user_id===uid)).concat([{event_id:eid,user_id:uid,status}]);
  drawWidgets();
  const {error}=await C.sb.from('rsvps').upsert({event_id:eid,user_id:uid,status,updated_at:new Date().toISOString()});
  if(error){ C.rsvps=backup; drawWidgets(); fail(error); }
}
function toTeams(eid){
  const ids=[...new Set(C.rsvps.filter(r=>r.event_id===eid&&r.status==='yes').map(r=>(C.profiles[r.user_id]||{}).player_id)
    .concat((C.wa||[]).filter(w=>w.event_id===eid&&!C.rsvps.some(r=>r.event_id===eid&&(C.profiles[r.user_id]||{}).player_id===w.player_id)).map(w=>w.player_id)))].filter(id=>id&&S.players[id]);
  lsSet(PRESENT_KEY,ids); try{ TM.sols=[]; }catch(e){} location.hash='#teams';
}

/* ---------- Список из WhatsApp ⇄ сайт (09.12.2026, только админ) ----------
   Вставка сообщения из группы («1. Сергей М.») → сопоставление имён с игроками (запоминаются в браузере)
   → записи в wa_rsvps (без аккаунтов). Отметки игроков на сайте не трогаются. Обратно — общий нумерованный список. */
const WA_ALIAS='sb.wa.alias', waNorm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-яəğıöşüç0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const WA_NICK={'даня':'данил','саша':'александр','серёжа':'сергей','сережа':'сергей','эмиль':'эмиль','эмилиен':'эмильен','эмилиан':'эмильен'};
function waMatch(raw){
  const k=waNorm(raw); if(!k) return null; const al=lsGet(WA_ALIAS,{}); if(al[k]) return al[k];
  const P=Object.values(S.players).filter(p=>!p.hidden), w=k.split(' '), f0=WA_NICK[w[0]]||w[0], li=(w[1]||'').replace(/\s/g,'');
  const nf=p=>[p.first_ru,p.first,p.first_az].map(waNorm), nl=p=>[p.last_ru,p.last,p.last_az].map(waNorm);
  let c=P.filter(p=>nf(p).includes(f0));
  if(li) { const byL=c.filter(p=>nl(p).some(l=>l&&l.startsWith(li))); if(byL.length) c=byL; }
  if(c.length===1) return c[0].id;
  if(!c.length){ const byLast=P.filter(p=>nl(p).includes(f0)); if(byLast.length===1) return byLast[0].id; }
  return null;
}
function waParseText(txt){
  const names=[]; for(const line of String(txt||'').split(/\r?\n/)){ const m=/^\s*\d{1,2}\s*[.)]\s*(.+?)\s*$/.exec(line); if(m&&m[1].replace(/[\s.\-–—_]/g,'')) names.push(m[1].replace(/[✅✔️☑️+]+$/u,'').trim()); }
  const d=/(\d{1,2})[./](\d{1,2})[./](\d{4})/.exec(txt||''); return {names,date:d?`${d[1].padStart(2,'0')}.${d[2].padStart(2,'0')}.${d[3]}`:null};
}
let WA_DRAFT=null;
function waIn(eid){
  if(!isAdmin()) return;
  openModal(sheetHead(T('waT'))+`<form class="cl-form wa-f" onsubmit="return CL.waParse(event,${+eid})"><p class="cl-p">${T('waHow')}</p>
    <textarea name="t" rows="12" class="wa-ta" placeholder="1. Сергей М.&#10;2. Фахри&#10;3. Фархад"></textarea><div class="cl-err" id="cl-err"></div>
    <button class="btn pri big" type="submit">${T('waParse')}</button></form>`);
  setTimeout(()=>{ const t=document.querySelector('.wa-ta'); if(t) t.focus(); },50);
}
function waParse(ev,eid){
  ev.preventDefault(); const {names,date}=waParseText(ev.target.t.value); if(!names.length){ formErr(T('waNone')); return false; }
  const e=(C.events||[]).find(x=>x.id===eid); const ed=e?new Date(e.starts_at).toLocaleDateString('ru-RU',{timeZone:'Asia/Baku',day:'2-digit',month:'2-digit',year:'numeric'}):'';
  const R=C.rsvps.filter(r=>r.event_id===eid), site=new Map(R.map(r=>[(C.profiles[r.user_id]||{}).player_id,r.status]));
  const cur=new Set((C.wa||[]).filter(w=>w.event_id===eid).map(w=>w.player_id));
  WA_DRAFT={eid,rows:names.map(n=>({raw:n,pid:waMatch(n)}))};
  const P=Object.values(S.players).filter(p=>!p.hidden).sort((a,b)=>pname(a).localeCompare(pname(b),'ru'));
  const opts=sel=>`<option value="">${T('waPick')}</option><option value="-" ${sel==='-'?'selected':''}>✕ ${T('waSkip')}</option>`+P.map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${esc(pname(p))}</option>`).join('');
  const st=pid=>!pid?'':site.has(pid)?`<span class="wa-st s">${T('waOnSite')}</span>`:cur.has(pid)?`<span class="wa-st h">${T('waHas')}</span>`:`<span class="wa-st n">${T('waNew')}</span>`;
  const gone=[...cur].filter(pid=>!WA_DRAFT.rows.some(r=>r.pid===pid));
  openModal(sheetHead(T('waT'))+`<form class="cl-form wa-f" onsubmit="return CL.waSave(event)">
    ${date&&ed&&date!==ed?`<p class="wa-warn">${T('waDate')(date,ed)}</p>`:''}
    <div class="wa-rows">${WA_DRAFT.rows.map((r,i)=>`<div class="wa-row"><span class="wa-raw">${i+1}. ${esc(r.raw)}</span><select name="p${i}" class="${r.pid?'':'need'}" onchange="this.className=this.value?'':'need'">${opts(r.pid)}</select>${st(r.pid)}</div>`).join('')}</div>
    ${gone.length?`<p class="cl-p wa-gone-h">${T('waRemove')}</p>${gone.map(pid=>`<label class="wa-gone"><input type="checkbox" name="g_${esc(pid)}" checked> ${esc(pname(S.players[pid]))}</label>`).join('')}`:''}
    <div class="cl-err" id="cl-err"></div><button class="btn pri big" type="submit">${T('waSave')}</button></form>`);
  return false;
}
async function waSave(ev){
  ev.preventDefault(); const f=ev.target, D=WA_DRAFT; if(!D||!isAdmin()) return false;
  const eid=D.eid, al=lsGet(WA_ALIAS,{}), want=new Set();
  D.rows.forEach((r,i)=>{ const v=f[`p${i}`].value; if(v&&v!=='-'){ want.add(v); al[waNorm(r.raw)]=v; } else if(v==='-') al[waNorm(r.raw)]=undefined; });
  lsSet(WA_ALIAS,JSON.parse(JSON.stringify(al)));
  const sitePids=new Set(C.rsvps.filter(r=>r.event_id===eid).map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const cur=new Set((C.wa||[]).filter(w=>w.event_id===eid).map(w=>w.player_id));
  const add=[...want].filter(p=>!cur.has(p)&&!sitePids.has(p));
  const del=[...f.querySelectorAll('input[type=checkbox][name^="g_"]')].filter(x=>x.checked).map(x=>x.name.slice(2));
  formBusy(f,true);
  if(add.length){ const {error}=await C.sb.from('wa_rsvps').upsert(add.map(player_id=>({event_id:eid,player_id})),{onConflict:'event_id,player_id',ignoreDuplicates:true});
    if(error){ formBusy(f,false); formErr(/relation|does not exist|schema cache/i.test(error.message||'')?T('waOff'):errText(error)); return false; } }
  if(del.length){ const {error}=await C.sb.from('wa_rsvps').delete().eq('event_id',eid).in('player_id',del); if(error){ formBusy(f,false); formErr(errText(error)); return false; } }
  const now=new Date().toISOString();
  C.wa=(C.wa||[]).filter(w=>!(w.event_id===eid&&del.includes(w.player_id))).concat(add.map(player_id=>({event_id:eid,player_id,created_at:now})));
  WA_DRAFT=null; closeModal(); drawWidgets(); toast(T('waSaved')(add.length,del.length)); return false;
}
async function waOut(eid){
  if(!isAdmin()) return; const e=(C.events||[]).find(x=>x.id===eid); if(!e) return;
  const R=C.rsvps.filter(r=>r.event_id===eid&&r.status==='yes').sort((a,b)=>String(a.updated_at||'').localeCompare(String(b.updated_at||'')));
  const sitePids=new Set(C.rsvps.filter(r=>r.event_id===eid).map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const ppl=R.map(r=>{ const pr=C.profiles[r.user_id]||{}; const p=plOf(pr); return p?{p}:{n:pr.display_name||'—'}; })
    .concat((C.wa||[]).filter(w=>w.event_id===eid&&!sitePids.has(w.player_id)&&S.players[w.player_id]).map(w=>({p:S.players[w.player_id]})));
  const ru=p=>p.first_ru||p.first, dup=p=>Object.values(S.players).filter(x=>ru(x)===ru(p)).length>1; // «Сергей М.» как в группе
  const nm=x=>x.p?ru(x.p)+(dup(x.p)&&(x.p.last_ru||x.p.last)?' '+(x.p.last_ru||x.p.last)[0]+'.':''):x.n;
  const d=new Date(e.starts_at), day=d.toLocaleDateString('ru-RU',{timeZone:'Asia/Baku',weekday:'long'}), date=d.toLocaleDateString('ru-RU',{timeZone:'Asia/Baku',day:'2-digit',month:'2-digit',year:'numeric'}), tm=d.toLocaleTimeString('ru-RU',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit'}).replace(':','.');
  const n=Math.max(20,ppl.length);
  const txt=['Salamlar','Softball Azerbaijan,',`${day[0].toUpperCase()+day.slice(1)}, ${date} в ${tm}`,`«${e.place||'Amiradjan Stadium'}»`,'',...Array.from({length:n},(_,i)=>`${i+1}. ${ppl[i]?nm(ppl[i]):''}`.trimEnd())].join('\n');
  try{ await navigator.clipboard.writeText(txt); toast(T('waCopied')); }catch(err){ prompt('',txt); }
}

/* ---------- Блоки на главной и на странице «Игры» ---------- */
function teamSpan(d,k){ const t=(d.teams||{})[k]||{}; return `<span class="lv-tn"><i style="background:${okColor(t.color)}"></i>${esc(t.name||k)}</span>`; }
const outsDots=n=>`<span class="lv-outs">${[0,1,2].map(i=>`<i class="${i<(n||0)?'on':''}"></i>`).join('')}</span>`;
function liveCard(){
  const r=C.live, vid=videoOn();
  if(vid&&!(r&&isLiveNow(r))) return `<a class="card lv-mini on" href="#live"><span class="lv-tag on"><i></i>${T('cLivePill')}</span><span class="lv-t">🎥 ${T('cVideo')}</span><span class="lv-go">${T('cWatchLive')} →</span></a>`;
  if(!r) return ''; const live=isLiveNow(r); if(!live&&!isRecentFinal(r)) return '';
  const d=r.data||{}, s=d.score||{};
  return `<a class="card lv-mini ${live?'on':''}" href="#live"><span class="lv-tag ${live?'on':''}">${live?`<i></i>${T('cLivePill')}`:T('cFinal')}</span>
    <span class="lv-t">${teamSpan(d,'A')}<b>${s.A??0}</b><em>:</em><b>${s.B??0}</b>${teamSpan(d,'B')}</span>
    ${live?`<span class="lv-inn">${d.top==null?T('cInnL'):d.top?'▲':'▼'} ${d.inning||1} ${d.outs==null?'':outsDots(d.outs)}</span>`:''}<span class="lv-go">${T('cWatchLive')} →</span></a>`;
}
// мини-карточка «Следующая игра» в футере (15.12.2026): дата, погода, сколько идут, кнопка «Буду»
function drawFootNext(){
  const el=$id('foot-next'); if(!el) return;
  if(C.events==null){ el.innerHTML=''; return; }
  const e=(C.events||[]).find(x=>x.status!=='cancelled');
  if(!e){ el.innerHTML=`<div class="fn-card fn-wait"><span class="fn-k">${T('cNextOne')}</span><b>⏳ ${T('cAwait')}</b></div>`; return; }
  const R=C.rsvps.filter(r=>r.event_id===e.id), sitePids=new Set(R.map(r=>(C.profiles[r.user_id]||{}).player_id).filter(Boolean));
  const yes=R.filter(r=>r.status==='yes').length+(C.wa||[]).filter(w=>w.event_id===e.id&&!sitePids.has(w.player_id)&&S.players[w.player_id]).length;
  const mine=C.user?(R.find(r=>r.user_id===C.user.id)||{}).status:null, can=canRsvp();
  el.innerHTML=`<div class="fn-card"><span class="fn-k">⚾ ${T('cNextOne')}</span><b class="fn-when">${evWhen(e.starts_at)}</b>
    <div class="fn-row">${window.WX?WX.chip(e.starts_at):''}<span class="fn-cnt"><b>${yes}</b> ${T('cComing')}</span></div>
    ${can?(mine==='yes'?`<span class="fn-on">✓ ${T('cYes')}</span>`:`<button class="fn-btn" onclick="CL.rsvp(${+e.id},'yes')">✓ ${T('cYes')}</button>`)
      :`<a class="fn-btn ghost" href="#rating" onclick="setTimeout(()=>{const n=document.getElementById('cl-next');n&&n.scrollIntoView({behavior:'smooth',block:'center'})},300)">${T('cNextOne')} →</a>`}</div>`;
}
function drawWidgets(){
  drawFootNext();
  const top=$id('cl-next'); if(top){ const e=(C.events||[]).find(x=>x.status!=='cancelled')||(C.events||[])[0];
    // игры пока нет — так и пишем: ждём подтверждения
    top.innerHTML=e?evCard(e,true):C.events==null?'':`<div class="card ev compact ev-wait"><div class="ev-when"><span class="eyebrow">${T('cNextOne')}</span><b>⏳ ${T('cAwait')}</b></div>${isAdmin()?`<a class="btn sm" href="#admin">+ ${T('cAwaitAdm')}</a>`:''}</div>`; }
  const sc=$id('cl-sched'); if(sc){
    sc.innerHTML=C.events==null?'':`<div class="section-title" style="margin-top:0"><h2>${T('cNext')}</h2></div>`+
      (C.events.length?`<div class="ev-list">${C.events.map(e=>evCard(e,false)).join('')}</div>`:`<div class="card empty" style="margin-top:0">${T('cNoEvents')}</div>`);
  }
  if(C.page==='admin'&&$id('adm-ev')) drawAdminEvents();
  if(window.WX&&WX.drawSec) WX.drawSec();
}
function afterRoute(){
  const h=(location.hash||'').slice(1), i=h.indexOf('-'), page=i<0?h:h.slice(0,i), id=i<0?'':decodeURIComponent(h.slice(i+1));
  const FR=window.FEATURE_ROUTES||{}, isHome=!['player','game','games'].includes(page)&&!FR[page];
  C.page=isHome?'home':page;
  document.querySelectorAll('nav a').forEach(a=>{ if(['me','admin','live'].includes(page)) a.classList.remove('active'); });
  if(!C.ok||!siteLoaded()) return;
  const A=app();
  if(isHome){ A.insertAdjacentHTML('afterbegin',`<div id="cl-livecard">${liveCard()}</div><div id="cl-next"></div>`); }
  if(page==='games'){ A.insertAdjacentHTML('afterbegin',`<div id="cl-sched" class="cl-sched"></div>`); }
  if(isHome||page==='games'){ drawWidgets(); loadEvents().then(drawWidgets); }
  else if(C.events==null) loadEvents().then(drawFootNext); else drawFootNext(); // «Следующая игра» в футере — на любой странице
  // кнопка «Назад» на страницах игрока и игры
  if(['player','game'].includes(page)) A.insertAdjacentHTML('afterbegin',`<button class="back-btn" onclick="CL.back('${page==='game'?'#games':'#rating'}')">← ${T('cBack')}</button>`);
  if(page==='game'&&id&&S.games.some(g=>g.id===id)) A.insertAdjacentHTML('beforeend',commentsBlock('game:'+id));
  if(page==='player'&&id&&S.players[id]) A.insertAdjacentHTML('beforeend',commentsBlock('player:'+id));
  A.querySelectorAll('[data-cm]').forEach(el=>loadComments(el.dataset.cm));
  maybeWelcome();
}

/* ---------- Онлайн-счёт ---------- */
function diamondSVG(bases){
  const pts=[[150,78],[100,28],[50,78]], lbl=[[150,108],[100,14],[50,108]];
  let s=`<svg class="lv-dia" viewBox="0 0 200 140" aria-hidden="true"><path d="M100 128 L150 78 L100 28 L50 78 Z" fill="rgba(31,95,191,.05)" stroke="#B9C6DA" stroke-width="2"/>
    <path d="M92 124 h16 v6 l-8 7 l-8 -7 z" fill="#10233F"/>`;
  pts.forEach(([x,y],i)=>{ const on=bases&&bases[i];
    s+=`<rect x="${x-10}" y="${y-10}" width="20" height="20" transform="rotate(45 ${x} ${y})" fill="${on?'#1F5FBF':'#FFFFFF'}" stroke="${on?'#1F5FBF':'#8A99B0'}" stroke-width="2"/>`;
    if(on) s+=`<text x="${lbl[i][0]}" y="${lbl[i][1]}" text-anchor="middle" fill="#10233F" font-size="12" font-weight="700">${esc(plShort(on))}</text>`; });
  return s+'</svg>';
}
function playLabel(p){
  const L=T('cPl');
  return p.type==='pa'?(L[p.result]||p.result):p.type==='sb'?L.SB:p.type==='adv'?L.ADV:p.type==='runout'?L.RO:p.type==='endhalf'?L.EH:p.type==='end'?L.END:'';
}
function lineToday(b){
  if(!b||!b.PA) return T('cFirstPA');
  const x=[`${b.H}/${b.AB}`]; if(b.HR) x.push(`${b.HR} HR`); if(b.RBI) x.push(`${b.RBI} RBI`); if(b.BB) x.push(`${b.BB} BB`); if(b.K) x.push(`${b.K} K`);
  return `${T('cTodayL')}: ${x.join(', ')}`;
}
function liveMain(){
  const r=C.live, d=r.data||{}, live=isLiveNow(r), fin=r.status==='final'||!!d.over;
  const s=d.score||{A:0,B:0}, tm=d.teams||{}, k=d.batting||(d.src==='board'?null:'A');
  const win=fin?(s.A>s.B?'A':s.B>s.A?'B':null):null;
  const tmBox=x=>{const t=tm[x]||{}; return `<div class="lv-tm ${live&&k===x?'bat':''} ${win===x?'win':''}"><i style="background:${okColor(t.color)}"></i><span>${esc(t.name||x)}</span><b>${s[x]??0}</b></div>`;};
  let h=`<div class="card lv-board"><div class="lv-status"><span class="lv-tag ${live?'on':''}">${live?`<i></i>${T('cLivePill')}`:fin?T('cFinal'):T('cPaused')}</span>
      <span class="muted">${/^\d{4}-\d\d-\d\d$/.test(r.id)?fmtDate(r.id):esc(r.id)}${d.venue?` · ${esc(d.venue)}`:''}</span></div>
    <div class="lv-score">${tmBox('A')}<div class="lv-mid">${live?`<b>${d.top==null?`<small class="lv-innl">${T('cInnL')}</small>`:d.top?'▲':'▼'} ${d.inning||1}</b>${d.outs==null?'':outsDots(d.outs)}`:`<b>${T('cFinalShort')}</b>`}</div>${tmBox('B')}</div></div>`;
  const box=d.box||[], bx=(id,t)=>box.find(b=>b.player===id&&b.team===t);
  if(live&&d.batter){
    const b=bx(d.batter,k), p=S.players[d.batter];
    h+=`<div class="lv-sit"><div class="card lv-field">${diamondSVG(d.bases)}</div>
      <div class="card lv-bat"><span class="eyebrow">${T('cAtBat')} · ${esc((tm[k]||{}).name||'')}</span>
        <div class="lv-who">${p?av(p,'m'):''}<div><b>${esc(plName(d.batter))}</b><span>${p?`#${p.number} · `:''}${esc(lineToday(b))}</span></div>${b&&b.PA?rt(rating(b,false)):''}</div>
        ${d.next?`<div class="lv-deck">${T('cOnDeck')}: <b>${esc(plName(d.next))}</b></div>`:''}</div></div>`;
  }
  else if(live&&d.bases&&d.bases.some(Boolean)) h+=`<div class="lv-sit"><div class="card lv-field">${diamondSVG(d.bases)}</div></div>`; // табло (board/): без отбивающего — только базы
  const n=Math.max((d.line&&d.line.A||[]).length,(d.line&&d.line.B||[]).length,1), pad=a=>Array.from({length:n},(_,i)=>(a||[])[i]??(i<(a||[]).length?0:''));
  const pg={teams:{A:{name:esc((tm.A||{}).name||'A'),color:okColor((tm.A||{}).color)},B:{name:esc((tm.B||{}).name||'B'),color:okColor((tm.B||{}).color)}},
    linescore:{A:pad(d.line&&d.line.A),B:pad(d.line&&d.line.B)},score:{A:s.A??0,B:s.B??0},winner:win};
  h+=`<div class="card lv-ls tablewrap">${linescore(pg)}</div>`;
  const plays=(d.plays||[]).filter(p=>p.type!=='mark').slice(-12).reverse();
  if(plays.length){
    h+=`<div class="section-title"><h2>${T('cPlays')}</h2><span class="hint">${T('cUpdated')} ${hm(new Date(r.updated_at))}</span></div><div class="card lv-plays">`+
      plays.map(p=>`<div class="lv-play ${p.runs?'run':''}"><span class="lp-inn">${p.top?'▲':'▼'}${p.inning}</span><span class="lp-what"><b>${esc(playLabel(p))}</b>${p.player?` · ${esc(plName(p.player))}`:''}${p.runs?` <em>+${p.runs} ${T('cRuns')}</em>`:''}</span><span class="lp-sc">${p.score?`${p.score.A}:${p.score.B}`:''}</span></div>`).join('')+'</div>';
  }
  if(box.some(b=>b.PA||b.PO||b.A)){
    h+=`<div class="section-title"><h2>${T('cLiveBox')}</h2><span class="hint">⚡ ${T('cLiveRt')}</span></div><div class="lv-boxes">`;
    for(const t of ['A','B']){
      const order=(d.lineup&&d.lineup[t])||[], rows=box.filter(b=>b.team===t).sort((a,b)=>order.indexOf(a.player)-order.indexOf(b.player));
      h+=`<div class="card tablewrap"><table class="lb lv-bx"><thead><tr><th class="l"><span class="tbar" style="background:${okColor((tm[t]||{}).color)}"></span>${esc((tm[t]||{}).name||t)}</th><th>AB</th><th>H</th><th>HR</th><th>RBI</th><th>R</th><th>BB</th><th>K</th><th>⚡</th></tr></thead><tbody>`+
        rows.map(b=>`<tr class="${live&&d.batter===b.player&&k===t?'atbat':''}"><td class="l">${esc(plShort(b.player))} <span class="muted">${esc(b.pos||'')}</span></td><td>${b.AB}</td><td>${b.H}</td><td>${b.HR}</td><td>${b.RBI}</td><td>${b.R}</td><td>${b.BB}</td><td>${b.K}</td><td>${b.PA||b.PO||b.A||b.E?rt(rating(b,fin&&win===t)):'–'}</td></tr>`).join('')+'</tbody></table></div>';
    }
    h+='</div>';
  }
  return h;
}
function drawLive(){
  const m=$id('lv-main'); if(!m) return;
  if(!C.live||(videoOn()&&!isLiveNow(C.live)&&!isRecentFinal(C.live))){ m.innerHTML=videoOn()?'':noLiveHTML(); return; }
  m.innerHTML=liveMain();
  const cm=$id('lv-cm'), t='live:'+C.live.id;
  if(cm&&cm.dataset.t!==t){ cm.dataset.t=t; cm.innerHTML=commentsBlock(t); loadComments(t); }
}
function noLiveHTML(){
  const e=(C.events||[]).find(x=>x.status!=='cancelled');
  return `<div class="card empty lv-none"><div class="lv-none-ic">⚾</div><h2>${T('cNoLive')}</h2><p>${T('cNoLiveTxt')}</p></div>${e?evCard(e,true):''}`;
}
function livePage(){
  C.page='live';
  if(!C.ok){ app().innerHTML=notReady(); return; }
  app().innerHTML=`<div class="pagehead"><span class="eyebrow">${S.league||''}</span><h1>${T('cLive')}</h1></div><div id="lv-video"></div><div id="lv-main"><div class="loading">…</div></div><div id="lv-cm"></div>`;
  drawVideo(); drawLive(); loadLive(); loadVideo(); if(C.events==null) loadEvents().then(()=>{ if(!C.live) drawLive(); });
}

const notReady=()=>C.failed?`<div class="card empty">${T('cOffline')}</div>`:`<div class="loading">…</div>`;

/* ---------- Комментарии ---------- */
function commentsBlock(t){
  return `<div class="section-title"><h2>${T('cComments')}</h2></div><div class="card cm" data-cm="${esc(t)}"><div class="cm-list"><div class="muted cm-empty">…</div></div>${commentForm(t)}</div>`;
}
function commentForm(t){
  if(!C.user) return `<div class="cm-login"><button class="btn sm" onclick="CL.auth('login')">${T('cLoginToComment')}</button></div>`;
  return `<form class="cm-form" onsubmit="return CL.sendComment(event,'${esc(t)}')">${personAv(C.profile,'s')}<textarea name="body" maxlength="1000" rows="1" placeholder="${T('cWrite')}" oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px'" onkeydown="if(event.key==='Enter'&&(event.ctrlKey||event.metaKey))this.form.requestSubmit()"></textarea><button class="btn pri sm" type="submit">${T('cSend')}</button></form>`;
}
async function loadComments(t){
  const {data,error}=await C.sb.from('comments').select('id,target,user_id,body,created_at').eq('target',t).order('created_at',{ascending:true}).limit(300);
  if(error){ console.warn('[club] comments',error); return; }
  C.cm[t]=data||[];
  const need=(data||[]).some(c=>!C.profiles[c.user_id]); if(need) await loadProfiles(true);
  drawComments(t);
}
function drawComments(t){
  document.querySelectorAll('[data-cm]').forEach(el=>{
    if(el.dataset.cm!==t) return; const L=C.cm[t]||[], list=el.querySelector('.cm-list');
    list.innerHTML=L.length?L.map(c=>{ const pr=C.profiles[c.user_id]||{}, mine=C.user&&c.user_id===C.user.id;
      return `<div class="cm-item">${personAv(pr,'s')}<div class="cm-b"><div class="cm-h"><b>${esc(personName(pr))}</b>${pr.role&&pr.role!=='guest'?roleBadge(pr.role):''}<span class="muted">${whenShort(c.created_at)}</span>
        ${mine||isAdmin()?`<button class="cm-del" onclick="CL.delComment(${+c.id},'${esc(t)}')" title="${T('cDelete')}">×</button>`:''}</div><div class="cm-t">${esc(c.body).replace(/\n/g,'<br>')}</div></div></div>`; }).join('')
      :`<div class="muted cm-empty">${T('cNoComments')}</div>`;
  });
}
async function sendComment(ev,t){
  ev.preventDefault(); const f=ev.target, body=f.body.value.trim(); if(!body||!C.user) return false;
  const btn=f.querySelector('button'); btn.disabled=true;
  const {error}=await C.sb.from('comments').insert({target:t,user_id:C.user.id,body});
  btn.disabled=false;
  if(error){ const m=String(error.message||''); if(/cm_slow/.test(m)) toast(T('cmSlow')); else if(/cm_links/.test(m)) toast(T('cmNoLinks')); else fail(error); return false; }
  f.body.value=''; f.body.style.height=''; loadComments(t); return false;
}
async function delComment(id,t){
  if(!confirm(T('cDelQ'))) return;
  const {error}=await C.sb.from('comments').delete().eq('id',id);
  if(error){ fail(error); return; } loadComments(t);
}

/* ---------- Профиль ---------- */
function mePage(){
  C.page='me';
  if(!C.ok){ app().innerHTML=notReady(); return; }
  if(!C.ready){ app().innerHTML=`<div class="loading">…</div>`; return; }
  if(!C.user){ app().innerHTML=`<div class="card empty cl-out"><h2>${T('cNotLogged')}</h2><p>${T('cNotLoggedTxt')}</p><div class="cl-btns"><button class="btn pri" onclick="CL.auth('login')">${T('cLogin')}</button><button class="btn" onclick="CL.auth('signup')">${T('cSignup')}</button></div></div>`; return; }
  const pr=C.profile||{}, p=plOf(pr), req=pr.requested_player_id&&S.players[pr.requested_player_id];
  let h=`<div class="card me-head">${personAv(pr,'xl')}<div><span class="eyebrow">${T('cProfile')}</span><h1>${esc(personName(pr))}</h1><div class="me-sub">${roleBadge(pr.role)}<span class="muted">${esc(C.user.email||'')}</span></div></div></div>
    <div class="me-grid">
    <div class="card me-card"><h3>${T('cName')}</h3><form class="cl-row" onsubmit="return CL.saveName(event)"><input name="name" maxlength="40" value="${esc(pr.display_name||'')}" required><button class="btn sm" type="submit">${T('cSave')}</button></form></div>
    ${C.bday!=='?'?`<div class="card me-card"><h3>${T('cBday')}</h3><form class="cl-row" onsubmit="return CL.saveBday(event)">${bdaySel(C.bday||'')}<button class="btn sm" type="submit">${T('cSave')}</button></form><span class="cl-hint">${T('cBdayHint')}</span></div>`:''}
    ${!p?`<div class="card me-card me-photo"><h3>${T('cPhoto')}</h3><div class="me-ph-row">${personAv(pr,'xl')}<div class="me-ph-btns"><label class="btn sm pri me-ph-up"><input type="file" accept="image/*" hidden onchange="CL.photo(this)"><span>${T(pr.avatar_url?'cPhotoChange':'cPhotoPick')}</span></label>${pr.avatar_url?`<button type="button" class="btn sm" onclick="CL.photoDel()">${T('cPhotoDel')}</button>`:''}</div></div><span class="cl-hint">${T('cPhotoHint')}</span></div>`:''}
    <div class="card me-card"><h3>${T('cPlayerL')}</h3>`;
  if(p) h+=`<a class="me-pl" href="#player-${esc(p.id)}">${av(p,'m')}<div><b>${esc(pname(p))}</b><span>#${p.number} · ${T('cLinked')}</span></div></a>`;
  else if(req) h+=`<p class="cl-p">${T('cPending')(`#${req.number} ${esc(pname(req))}`)}</p><button class="btn sm" onclick="CL.request(null)">${T('cCancelReq')}</button>`;
  else h+=`<form class="cl-row" onsubmit="return CL.request(this.player.value)"><select name="player">${playerOptions('')}</select><button class="btn sm" type="submit">${T('cSendReq')}</button></form><span class="cl-hint">${T('cIAmHint')}</span>${I18N[LANG].jnNotListed?`<a class="cl-hint cl-join" href="#join">${T('jnNotListed')}</a>`:''}`;
  h+=`</div><div class="card me-card"><h3>${T('cChangePass')}</h3><form class="cl-row cl-col" onsubmit="return CL.changePass(event)"><input name="pass" type="password" autocomplete="new-password" minlength="6" placeholder="${T('cNewPass')} · ${T('cPassHint')}" required><input name="pass2" type="password" autocomplete="new-password" minlength="6" placeholder="${T('cPass2')}" required><button class="btn sm" type="submit">${T('cSave')}</button></form></div>
    </div><button class="btn me-out" onclick="CL.logout()">${T('cLogout')}</button>`;
  app().innerHTML=h;
  if(window.DUES&&C.profile&&C.profile.player_id) DUES.mine().then(x=>{ const g=document.querySelector('.me-grid'); if(x&&g&&C.page==='me') g.insertAdjacentHTML('beforeend',x); });
  if(!C.profAt) loadProfiles().then(()=>{ if(C.page==='me'&&!p&&!req) { const s=app().querySelector('select[name=player]'); if(s) s.innerHTML=playerOptions(''); } });
}
// фото профиля гостя: квадрат 256×256 JPEG по центру, в хранилище avatars/<uid>/<время>.jpg (25.11.2026)
const AV_BUCKET='avatars';
function avPath(url){ const m=/\/object\/public\/avatars\/(.+)$/.exec(url||''); return m?decodeURIComponent(m[1]):null; }
async function shrink(file){
  let img; try{ img=await createImageBitmap(file,{imageOrientation:'from-image'}); }
  catch(e){ img=await new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=URL.createObjectURL(file); }); }
  const w=img.width||img.naturalWidth, h=img.height||img.naturalHeight, m=Math.min(w,h), S=256;
  const c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d');
  x.imageSmoothingQuality='high'; x.drawImage(img,(w-m)/2,(h-m)/2,m,m,0,0,S,S);
  return await new Promise(ok=>c.toBlob(ok,'image/jpeg',.86));
}
async function photo(inp){
  const f=inp.files&&inp.files[0]; inp.value=''; if(!f||!C.user) return;
  const lbl=document.querySelector('.me-ph-up span'), old=lbl&&lbl.textContent; if(lbl) lbl.textContent=T('cPhotoBusy');
  try{
    const blob=await shrink(f); if(!blob) throw new Error('canvas');
    const path=`${C.user.id}/${Date.now()}.jpg`;
    const up=await C.sb.storage.from(AV_BUCKET).upload(path,blob,{contentType:'image/jpeg',cacheControl:'31536000',upsert:false});
    if(up.error){ console.warn('[club] avatar',up.error); toast(/bucket|not found/i.test(up.error.message||'')?T('cPhotoOff'):T('cPhotoErr')); if(lbl) lbl.textContent=old; return; }
    const url=C.sb.storage.from(AV_BUCKET).getPublicUrl(path).data.publicUrl, prev=avPath(C.profile.avatar_url);
    const {error}=await C.sb.from('profiles').update({avatar_url:url}).eq('id',C.user.id);
    if(error){ await C.sb.storage.from(AV_BUCKET).remove([path]); console.warn('[club] avatar_url',error); toast(/avatar_url|column/i.test(error.message||'')?T('cPhotoOff'):T('cPhotoErr')); if(lbl) lbl.textContent=old; return; }
    if(prev) C.sb.storage.from(AV_BUCKET).remove([prev]).catch(()=>{});
    C.profile.avatar_url=url; C.profiles[C.user.id]=C.profile; renderAcct(); mePage(); toast(T('cSaved'));
  }catch(e){ console.warn('[club] avatar',e); toast(T('cPhotoErr')); if(lbl) lbl.textContent=old; }
}
async function admPhotoDel(uid){
  const pr=C.profiles[uid]; if(!isAdmin()||!pr||!pr.avatar_url||!confirm(T('cPhotoDelQ'))) return;
  const prev=avPath(pr.avatar_url);
  const {error}=await C.sb.from('profiles').update({avatar_url:null}).eq('id',uid);
  if(error){ fail(error); return; }
  if(prev) C.sb.storage.from(AV_BUCKET).remove([prev]).catch(()=>{});
  pr.avatar_url=null; drawAdminUsers(); toast(T('cSaved'));
}
async function photoDel(){
  if(!C.user||!C.profile.avatar_url||!confirm(T('cPhotoDelQ'))) return;
  const prev=avPath(C.profile.avatar_url);
  const {error}=await C.sb.from('profiles').update({avatar_url:null}).eq('id',C.user.id);
  if(error){ fail(error); return; }
  if(prev) C.sb.storage.from(AV_BUCKET).remove([prev]).catch(()=>{});
  C.profile.avatar_url=null; C.profiles[C.user.id]=C.profile; renderAcct(); mePage(); toast(T('cSaved'));
}
async function saveName(ev){
  ev.preventDefault(); const v=ev.target.name.value.trim(); if(!v) return false;
  const {error}=await C.sb.from('profiles').update({display_name:v}).eq('id',C.user.id);
  if(error){ fail(error); return false; }
  C.profile.display_name=v; C.profiles[C.user.id]=C.profile; renderAcct(); mePage(); toast(T('cSaved')); return false;
}
async function request(pid){
  const {error}=await C.sb.from('profiles').update({requested_player_id:pid||null}).eq('id',C.user.id);
  if(error){ fail(error); return false; }
  C.profile.requested_player_id=pid||null; C.profiles[C.user.id]=C.profile; mePage(); if(pid) toast(T('cReqSent')); return false;
}
async function changePass(ev){
  ev.preventDefault(); const f=ev.target, v=f.pass.value; if(v.length<6){ toast(T('cErrShort')); return false; }
  if(v!==f.pass2.value){ toast(T('cErrMismatch')); f.pass2.focus(); return false; }
  const {error}=await C.sb.auth.updateUser({password:v});
  if(error){ fail(error); return false; }
  f.pass.value=''; f.pass2.value=''; toast(T('cPassChanged')); return false;
}

/* ---------- Админка ---------- */
const ADM={users:null,events:null,rsvps:[]};
async function adminPage(){
  C.page='admin';
  if(!C.ok){ app().innerHTML=notReady(); return; }
  if(!C.ready){ app().innerHTML=`<div class="loading">…</div>`; return; }
  if(!isAdmin()){ app().innerHTML=`<div class="card empty">${T('cErrPerm')}</div>`; return; }
  const d=new Date(Date.now()+864e5), pre=lsGet('sb.prefillDate',null), ymd=pre||`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  if(pre) lsSet('sb.prefillDate',null);
  app().innerHTML=`<div class="pagehead"><span class="eyebrow">${S.league||''}</span><h1>${T('cAdminTitle')}</h1></div>
    <div class="section-title" style="margin-top:0"><h2>${T('cRequests')}</h2></div><div id="adm-req"><div class="loading">…</div></div>
    <div class="section-title"><h2>${T('cSchedule')}</h2></div>
    <form class="card adm-add" onsubmit="return CL.addEvent(event)">
      <label>${T('cDate')}<input type="date" name="date" value="${ymd}" required></label>
      <label>${T('cTime')}<input type="time" name="time" value="08:00" required></label>
      <label>${T('cPlace')}<input name="place" value="Əmircan" maxlength="80" required></label>
      <label class="wide">${T('cNote')}<input name="note" maxlength="200" placeholder="${T('cNotePh')}"></label>
      <button class="btn pri" type="submit">+ ${T('cAddEvent')}</button></form>
    <div id="adm-ev"></div>
    <div class="section-title"><h2>${T('cLiveAdmin')}</h2></div><div id="adm-live"></div>
    <div class="section-title"><h2>${T('cUsers')}</h2></div><div id="adm-users"><div class="loading">…</div></div>`;
  if(pre){ const f=document.querySelector('.adm-add'); if(f){ f.scrollIntoView({block:'center'}); f.classList.add('flash'); } }
  drawAdminLive(); loadVideo(); await Promise.all([admLoadUsers(),admLoadEvents()]);
}
async function admLoadUsers(){
  const {data,error}=await C.sb.rpc('admin_users');
  if(error){ fail(error); return; }
  ADM.users=data||[]; ADM.users.forEach(u=>{ C.profiles[u.id]={...(C.profiles[u.id]||{}),id:u.id,display_name:u.display_name,role:u.role,player_id:u.player_id,requested_player_id:u.requested_player_id}; });
  renderAcct(); drawAdminUsers();
}
async function admLoadEvents(){
  const since=new Date(Date.now()-21*864e5).toISOString();
  const {data,error}=await C.sb.from('events').select('*').gte('starts_at',since).order('starts_at',{ascending:false}).limit(40);
  if(error){ fail(error); return; }
  ADM.events=data||[];
  const ids=ADM.events.map(e=>e.id);
  ADM.rsvps=ids.length?((await C.sb.from('rsvps').select('event_id,user_id,status').in('event_id',ids)).data||[]):[];
  drawAdminEvents();
}
function drawAdminEvents(){
  const el=$id('adm-ev'); if(!el||!ADM.events) return;
  if(!ADM.events.length){ el.innerHTML=`<div class="card empty" style="margin-top:12px">${T('cNoEvents')}</div>`; return; }
  el.innerHTML=`<div class="card adm-list">`+ADM.events.map(e=>{
    const R=ADM.rsvps.filter(r=>r.event_id===e.id), c=s=>R.filter(r=>r.status===s).length, past=new Date(e.starts_at)<Date.now()-3*3600e3;
    const nm=st=>R.filter(r=>r.status===st).map(r=>esc(shortName(C.profiles[r.user_id]||{}))).join(', ');
    return `<div class="adm-ev ${e.status==='cancelled'?'cancelled':''} ${past?'past':''}"><div class="adm-ev-t"><b>${evWhen(e.starts_at)}</b><span class="muted">${esc(e.place||'')}${e.note?` · ${esc(e.note)}`:''}</span>${R.length?`<span class="adm-ev-who">${c('yes')?`<i class="y">✓ ${nm('yes')}</i>`:''}${c('maybe')?`<i class="m">? ${nm('maybe')}</i>`:''}${c('no')?`<i class="n">✕ ${nm('no')}</i>`:''}</span>`:''}</div>
      <div class="adm-ev-c"><span class="y">✓ ${c('yes')}</span><span class="m">? ${c('maybe')}</span><span class="n">✕ ${c('no')}</span>${e.status==='cancelled'?`<span class="ev-x">${T('cCancelled')}</span>`:past?`<span class="muted">${T('cPast')}</span>`:''}</div>
      <div class="adm-ev-a">${e.status==='cancelled'?`<button class="btn sm" onclick="CL.evStatus(${+e.id},'planned')">${T('cRestoreEv')}</button>`:past?'':`<button class="btn sm" onclick="CL.evStatus(${+e.id},'cancelled')">${T('cCancelEv')}</button>`}
        <button class="btn sm danger" onclick="CL.delEvent(${+e.id})">${T('cDelete')}</button></div></div>`; }).join('')+'</div>';
}
function drawAdminLive(){
  setTimeout(()=>window.MEDIA&&MEDIA.adm(),0);
  const el=$id('adm-live'); if(!el) return; const r=C.live, d=(r&&r.data)||{}, s=d.score||{};
  const off=S.scorer===false;
  el.innerHTML=`<div class="card adm-live"><p class="cl-p">${T(off?'cBoardHow':'cLiveHow')}</p><div class="cl-btns"><a class="btn pri" href="board/">📟 ${T('cOpenBoard')}</a>${off?'':`<a class="btn" href="scorer/" target="_blank" rel="noopener">📱 ${T('cOpenScorer')}</a>`}
    ${r?`<a class="btn" href="#live">${T('cWatchLive')}</a>`:''}</div>
    ${r?`<div class="adm-live-row"><span class="lv-tag ${isLiveNow(r)?'on':''}">${isLiveNow(r)?`<i></i>${T('cLivePill')}`:r.status==='final'?T('cFinal'):T('cPaused')}</span>
      <b>${esc(r.id)}</b><span>${esc(((d.teams||{}).A||{}).name||'A')} ${s.A??0} : ${s.B??0} ${esc(((d.teams||{}).B||{}).name||'B')}</span>
      <span class="muted">${T('cUpdated')} ${whenShort(r.updated_at)}</span>
      ${r.status==='live'?`<button class="btn sm" onclick="CL.endLive()">${T('cEndLive')}</button>`:''}<button class="btn sm danger" onclick="CL.delLive()">🗑 ${T('cDelLive')}</button></div>`:`<p class="muted">${T('cNoLiveRow')}</p>`}</div>
    <div class="card adm-live adm-video"><b>🎥 ${T('cVideo')}</b><p class="cl-p">${T('cVideoHow')}</p>
      <label class="adm-vlab">${T('cVideoUrl')}<input id="adm-vurl" type="url" inputmode="url" placeholder="https://youtube.com/live/…" value="${esc((C.video&&C.video.url)||'')}"></label>
      <div class="adm-live-row"><span class="lv-tag ${videoOn()?'on':''}">${videoOn()?`<i></i>${T('cVideoIsOn')}`:T('cVideoIsOff')}</span>
        <button class="btn sm pri" onclick="CL.vidSet(true)">${T('cVideoShow')}</button>${videoOn()?`<button class="btn sm" onclick="CL.vidSet(false)">${T('cVideoHide')}</button>`:''}${videoOn()?'<a class="btn sm" href="#live">→ #live</a>':''}</div>
      ${C.videoErr?`<p class="muted">${T('cVideoNoTbl')}</p>`:''}</div>`;
}
function drawAdminUsers(){
  const el=$id('adm-users'), rq=$id('adm-req'); if(!el||!ADM.users) return;
  const reqs=ADM.users.filter(u=>u.requested_player_id&&!u.player_id);
  if(rq) rq.innerHTML=reqs.length?`<div class="card adm-list">`+reqs.map(u=>{ const p=S.players[u.requested_player_id];
      return `<div class="adm-req">${p?av(p,'s'):''}<div class="adm-u-t"><b>${esc(u.display_name||'—')}</b><span class="muted">${esc(u.email||'')} · ${T('cWants')} <b>${p?`#${p.number} ${esc(pname(p))}`:esc(u.requested_player_id)}</b></span></div>
        <div class="adm-ev-a"><button class="btn sm pri" onclick="CL.approve('${esc(u.id)}')">✓ ${T('cApprove')}</button><button class="btn sm" onclick="CL.reject('${esc(u.id)}')">${T('cReject')}</button></div></div>`; }).join('')+'</div>'
    :`<div class="card empty" style="margin-top:0">${T('cNoRequests')}</div>`;
  const now=Date.now(), seenT=u=>u.last_seen_at?new Date(u.last_seen_at).getTime():0;
  const hasSeen=ADM.users.some(u=>'last_seen_at' in u);
  const dayStart=new Date(new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Baku'})+'T00:00:00+04:00').getTime();
  const sum=hasSeen?`<p class="muted adm-seen-sum">${T('cSeenSum')(ADM.users.filter(u=>seenT(u)>=dayStart).length,ADM.users.filter(u=>now-seenT(u)<7*864e5).length,ADM.users.length)}</p>`:'';
  const list=hasSeen?[...ADM.users].sort((a,b)=>seenT(b)-seenT(a)):ADM.users;
  el.innerHTML=sum+`<div class="card adm-list">`+list.map(u=>{ const self=C.user&&u.id===C.user.id, pr=C.profiles[u.id]||u;
    return `<div class="adm-user">${personAv(pr,'s')}<div class="adm-u-t"><b>${esc(u.display_name||'—')}${self?` <span class="muted">(${T('cYou')})</span>`:''}</b><span class="muted">${esc(u.email||'')} · ${T('cLastSeen')}: ${u.last_sign_in_at?whenShort(u.last_sign_in_at):T('cNever')}${u.last_seen_at?` · <b class="adm-seen ${now-seenT(u)<864e5?'fresh':''}">${T('cSeen')}: ${whenShort(u.last_seen_at)}</b>${u.visits?` · ${T('cVisits')(u.visits)}`:''}`:''}</span></div>
      <div class="adm-u-c"><select onchange="CL.setRole('${esc(u.id)}',this.value)" ${self?'disabled':''}>${['guest','player','admin'].map(r=>`<option value="${r}" ${u.role===r?'selected':''}>${T('cRole_'+r)}</option>`).join('')}</select>
        <select onchange="CL.setPlayer('${esc(u.id)}',this.value)"><option value="">${T('cPlayerL')}: —</option>${sortedPlayers().map(p=>`<option value="${esc(p.id)}" ${u.player_id===p.id?'selected':''}>#${p.number} ${esc(pname(p))}</option>`).join('')}</select>
        <button class="btn sm" onclick="CL.resetPass('${esc(u.id)}')">🔑 ${T('cReset')}</button><button class="btn sm" onclick="CL.setEmail('${esc(u.id)}')">✉️ ${T('cMailBtn')}</button>${pr&&pr.avatar_url?`<button class="btn sm" onclick="CL.admPhotoDel('${esc(u.id)}')">🖼 ${T('cPhotoDel')}</button>`:''}${self||u.role==='admin'?'':`<button class="btn sm danger" onclick="CL.delUser('${esc(u.id)}')">🗑 ${T('cDel')}</button>`}</div></div>`; }).join('')+'</div>';
}
async function admUpdate(uid,patch){
  const {error}=await C.sb.from('profiles').update(patch).eq('id',uid);
  if(error){ fail(error); await admLoadUsers(); return false; }
  await admLoadUsers(); C.profAt=0; return true;
}
function approve(uid){ const u=ADM.users.find(x=>x.id===uid); if(!u) return;
  admUpdate(uid,{role:u.role==='admin'?'admin':'player',player_id:u.requested_player_id,requested_player_id:null}).then(ok=>ok&&toast('✓')); }
function reject(uid){ admUpdate(uid,{requested_player_id:null}); }
function setRole(uid,r){ admUpdate(uid,{role:r}); }
function setPlayer(uid,pid){ admUpdate(uid,{player_id:pid||null,...(pid?{requested_player_id:null}:{})}); }
function tempPass(){ const a='abcdefghjkmnpqrstuvwxyz23456789'; let s=''; const r=new Uint32Array(6); crypto.getRandomValues(r); r.forEach(x=>s+=a[x%a.length]); return 'softball-'+s; }
async function resetPass(uid){
  const u=ADM.users.find(x=>x.id===uid); if(!u||!confirm(T('cResetQ')(u.display_name||u.email))) return;
  const pw=tempPass();
  const {error}=await C.sb.rpc('admin_reset_password',{target:uid,new_password:pw});
  if(error){ fail(error); return; }
  const msg=T('cWAtext')(u.email,pw);
  openModal(sheetHead(T('cTempPass'))+`<p class="cl-p"><b>${esc(u.display_name||'')}</b> · ${esc(u.email||'')}</p><div class="cl-temp">${esc(pw)}</div><p class="cl-p muted">${T('cTempHint')}</p>
    <div class="cl-btns"><button class="btn" onclick="CL.copy(${esc(JSON.stringify(msg))})">${T('cCopy')}</button><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${T('cSendWA')}</a></div>`);
}
async function setEmail(uid){
  const u=ADM.users.find(x=>x.id===uid); if(!u) return;
  let e=prompt(T('cMailQ')(u.display_name||u.email),u.email||''); if(e==null) return; e=e.trim().toLowerCase();
  if(!e||e===(u.email||'').toLowerCase()) return;
  if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e)){ toast(T('cErrEmail')); return; }
  const {error}=await C.sb.rpc('admin_set_email',{target:uid,new_email:e});
  if(error){ if(/admin_set_email|function|schema cache/i.test(error.message||'')) toast(T('cMailNeedSQL')); else fail(error); return; }
  u.email=e; toast(T("cMailDone")); drawAdminUsers();
}
async function delUser(uid){
  const u=ADM.users.find(x=>x.id===uid); if(!u) return;
  if(u.role==='admin'){ toast(T('cDelNoAdm')); return; }
  if(!confirm(T('cDelUQ')(u.display_name||'—',u.email||''))) return;
  const {error}=await C.sb.rpc('admin_delete_user',{target:uid});
  if(error){ if(/admin_delete_user|function|schema cache/i.test(error.message||'')) toast(T('cDelNeedSQL')); else fail(error); return; }
  toast(T('cDelDone')); delete C.profiles[uid]; C.profAt=0; await admLoadUsers();
}
function copy(t){ (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(T('tmCopied'))).catch(()=>prompt('',t)); }
async function addEvent(ev){
  ev.preventDefault(); const f=ev.target, dt=new Date(`${f.date.value}T${f.time.value}`);
  if(isNaN(dt)) return false;
  const btn=f.querySelector('button'); btn.disabled=true;
  const {error}=await C.sb.from('events').insert({starts_at:dt.toISOString(),place:f.place.value.trim()||'Əmircan',note:f.note.value.trim(),created_by:C.user.id});
  btn.disabled=false;
  if(error){ fail(error); return false; }
  f.note.value=''; toast('✓'); await admLoadEvents(); C.events=null; loadEvents(); return false;
}
async function evStatus(id,st){
  const {error}=await C.sb.from('events').update({status:st}).eq('id',id);
  if(error){ fail(error); return; } await admLoadEvents(); loadEvents();
}
async function delEvent(id){
  if(!confirm(T('cDelQ'))) return;
  const {error}=await C.sb.from('events').delete().eq('id',id);
  if(error){ fail(error); return; } await admLoadEvents(); loadEvents();
}
async function endLive(){
  if(!C.live) return;
  const {error}=await C.sb.from('live_games').update({status:'final',updated_at:new Date().toISOString()}).eq('id',C.live.id);
  if(error){ fail(error); return; } await loadLive(); drawAdminLive();
}

// удалить онлайн-счёт (например, тестовый) вместе с комментариями к нему
async function delLive(){
  if(!C.live||!confirm(T('cDelLiveQ'))) return;
  const id=C.live.id;
  const {error}=await C.sb.from('live_games').delete().eq('id',id);
  if(error){ fail(error); return; }
  await C.sb.from('comments').delete().eq('target','live:'+id);
  toast('✓'); await loadLive(); drawAdminLive();
}

// сколько переходов было внутри сайта — чтобы «Назад» не уводил с сайта
const NAV={n:-1}; window.addEventListener('hashchange',()=>{ NAV.n++; }); NAV.n=0;

/* ---------- Подключение к сайту ---------- */
window.CL={waIn,waParse,waSave,waOut,back:fb=>{ if(NAV.n>0) history.back(); else location.hash=fb; },oldBrowser:()=>openModal(sheetHead(T('cLogin'))+`<p class="cl-p">${T('cOldBrowser')}</p>`),redraw:()=>drawWidgets(),events:()=>C.events||[],isAdmin,canDecide:()=>C.ready&&canRsvp(),auth,google,close:closeModal,menu,closeMenu,logout,doLogin,doSignup,doReset,doNewPass,rsvp,toTeams,sendComment,delComment,saveName,photo,photoDel,admPhotoDel,request,changePass,
  saveBday,approve,reject,setRole,setPlayer,resetPass,setEmail,delUser,copy,addEvent,evStatus,delEvent,endLive,delLive,vidSet,
  ctx:()=>({C,role,isAdmin,canRsvp,fail,openModal,closeModal,sheetHead,toast})};  // для mvpvote.js и rbreak.js (16.11.2026)
const TEAMS_PAGE=(window.FEATURE_ROUTES||{}).teams||(()=>home());
Object.assign(window.FEATURE_ROUTES=window.FEATURE_ROUTES||{},{live:livePage,me:mePage,admin:adminPage,teams:teamsGate});
applyGates();
const _route=route; route=function(){ C.page=''; _route(); afterRoute(); };
const _chrome=chrome; chrome=function(){ _chrome(); renderAcct(); renderPill(); };

// supabase-js грузится асинхронно и не задерживает показ сайта.
// Свежие версии не запускаются в старом Safari (например, iPad mini 4 — максимум iPadOS 15),
// поэтому, если свежая не завелась, берём проверенную старую версию 2.45.4.
const SDK_NEW='@supabase/supabase-js@2', SDK_OLD='@supabase/supabase-js@2.45.4';
const SDK_SRC=[`https://cdn.jsdelivr.net/npm/${SDK_NEW}`,`https://cdn.jsdelivr.net/npm/${SDK_OLD}`,`https://unpkg.com/${SDK_NEW}`,`https://unpkg.com/${SDK_OLD}`];
function makeClient(){
  try{
    if(!(window.supabase&&typeof window.supabase.createClient==='function')) return false;
    const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,flowType:'pkce'}});
    if(!sb||typeof sb.from!=='function'||!sb.auth) return false;
    C.sb=sb; return true;
  }catch(e){ console.warn('[club]',e); return false; }
}
function loadSdk(){
  if(makeClient()){ init(); return; }
  const next=i=>{
    if(i>=SDK_SRC.length){ C.failed=true; console.warn('[club] supabase-js не загрузился'); renderAcct(); if(['live','me','admin','teams'].includes(C.page)) rerender(); return; }
    try{ window.supabase=undefined; }catch(e){}
    const sc=document.createElement('script'); sc.src=SDK_SRC[i]; sc.async=true;
    sc.onload=()=>{ if(makeClient()) init(); else next(i+1); }; sc.onerror=()=>next(i+1);
    document.head.appendChild(sc);
  };
  next(0);
}
function init(){
  C.ok=true;
  rerender();
  finishOAuth();
  C.sb.auth.onAuthStateChange((ev,session)=>{ setTimeout(()=>onSession(session,false),0); });
  loadLive(); loadVideo(); subscribe();
  setInterval(()=>{ if(document.visibilityState!=='visible') return;
    if(C.page==='live'&&C.rt!=='SUBSCRIBED') loadLive();
    if(C.page==='live'&&C.live) loadComments('live:'+C.live.id); },15e3);
  setInterval(()=>{ if(document.visibilityState==='visible'){ loadLive(); loadVideo(); if(['home','games'].includes(C.page)) loadEvents().then(drawWidgets); } },120e3);
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'){ loadLive(); if(['home','games'].includes(C.page)) loadEvents().then(drawWidgets); } });
}
loadSdk();
})();

/* iOS: если поле уже в фокусе, а клавиатуры нет (так бывает в режиме приложения на старых iPad/iPhone),
   нажатие на него клавиатуру не открывает. Тогда переставляем фокус внутри самого нажатия — так iOS клавиатуру показывает. */
(function(){
  const iOS=/iP(ad|hone|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&(navigator.maxTouchPoints||0)>1);
  if(!iOS) return;
  document.addEventListener('touchend',e=>{
    const t=e.target; if(!t||!t.matches||!t.matches('input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea')) return;
    if(document.activeElement!==t) return;
    const vv=window.visualViewport; if(vv&&vv.height<window.innerHeight*0.8) return; // клавиатура уже открыта
    t.blur(); t.focus();
  },{passive:true});
})();

