"""Игра 13.12.2026: Gilavar Baku (A, бьёт первым) 19:8 Bina Warriors (B), 7 иннингов. Первая игра с прямой трансляцией (PRISM Live).
Протокол — диктовка пользователя 14.12 (claude/game-2026-12-13-protocol.txt). Время эпизодов — концы склеек ролика (/home/claude/g1312/events.json).
В видео перед игрой 12.8 с заставки, на смене в низ 1-го видео стоит HOLD=9.25 с (составы): время на YouTube = t + 12.8 (+ 9.25 после 33.4 с).
Позиции — как в 1-м иннинге (решение пользователя). С 7 BOT у Gilavar подаёт Искендер (поле pit в plays)."""
import json,sys
OFF=12.8; HOLD=9.25; CUT=33.4; VIDEO='https://youtu.be/geYmof2aMVE'
RS,FK,AN,RA,AL,IS,MO,FA,HK='rasul-4','fakhri-eyvazov','sergey-antipov','rasul-21','alim','isgandar-talibov','sergey-molchanov','farhad-eyvazov','hikmat'
DA,SB,IG,RD,RZ,VI,PA,MU,NA='danylo-shapovalov','sabir-talibov','ilgar','rashid','ramiz-ismayilov','vidadi','parviz-ismayilov','mushfig-ibrahimov','nariman'
A_ord=[RS,FK,AN,RA,AL,IS,MO,FA,HK]; B_ord=[DA,SB,IG,RD,RZ,VI,PA,MU,NA]
POS={RS:'CF',FK:'2B',AN:'P',RA:'RF',AL:'3B',IS:'C',MO:'SS',FA:'LF',HK:'1B',DA:'RF',SB:'P',IG:'LF',RD:'CF',RZ:'3B',VI:'SS',PA:'2B',MU:'1B',NA:'C'}
TEAM={**{p:'A' for p in A_ord},**{p:'B' for p in B_ord}}
PIT={'A':AN,'B':SB}
PIT_FROM={('A',7):IS}  # (защищающаяся команда, иннинг) → питчер с этого иннинга
OF={'LF','CF','RF','LCF','RCF','SF'}
def p(b,r,d=None,bt=None,f=(),fpo=None,po=(),a=(),e=(),eb=None,sc=(),rbi=0,o=None,dp=0,note=None,hl=None,bre=None,ofb=None,fpo2=None):
    return dict(b=b,r=r,d=d,bt=bt,f=list(f),fpo=fpo,po=list(po),a=list(a),e=list(e),eb=eb,sc=list(sc),rbi=rbi,o=o,dp=dp,note=note,hl=hl,bre=bre,ofb=ofb,fpo2=fpo2)
H=[
 ('A',[
  p(RS,'FO','1B','f',fpo=MU),
  p(FK,'FO','LF','f',fpo=IG),
  p(AN,'GO','3B','g',f=[RZ,MU],po=[MU],a=[RZ]),
 ]),
 ('B',[
  p(DA,'FO','CF','f',fpo=RS),
  p(SB,'ROE','SS','g',e=[HK],eb=[2],note='Молчанов точно бросил, Хикмят не поймал — Сабир на 2-й'),
  p(IG,'ROE','SS','g',e=[MO],note='ошибка Молчанова в ловле (исправлено 17.12)'),
  p(RD,'1B','RCF','l'),
  p(RZ,'SAC','CF','f',fpo=RS,sc=[SB],rbi=1,note='жертвенный флай'),
  p(VI,'GO','P','g',f=[AN,HK],po=[HK],a=[AN]),
 ]),
 ('A',[
  p(RA,'2B','LCF','f',hl='2B'),
  p(AL,'1B','P','g'),
  p(IS,'FO','P','f',fpo=SB,f=[SB,VI],po=[VI],a=[SB],o=2,dp=1,bre=RA,note='двойная игра: Сабир поймал флай и бросил на 2-ю — Расул Алиев не вернулся (ошибка бегуна)',hl='DP'),
  p(MO,'FO','RF','f',fpo=DA),
 ]),
 ('B',[
  p(PA,'GO','P','g',f=[AN,HK],po=[HK],a=[AN]),
  p(MU,'GO','P','g',f=[AN,HK],po=[HK],a=[AN],note='бант'),
  p(NA,'BB'),
  p(DA,'FO','SS','f',fpo=MO),
 ]),
 ('A',[
  p(FA,'1B','3B','g'),
  p(HK,'GO','2B','g',f=[VI,MU],po=[MU],a=[VI]),
  p(RS,'BB'),
  p(FK,'1B','RCF','f',sc=[FA],rbi=1),
  p(AN,'FO','SS','f',fpo=VI),
  p(RA,'1B','RCF','f',sc=[RS],rbi=1),
  p(AL,'1B','2B','g'),
  p(IS,'BB',sc=[FK],rbi=1),
  p(MO,'FO','SS','f',fpo=VI),
 ]),
 ('B',[
  p(SB,'1B','3B','g'),
  p(IG,'FC','LCF','f',f=[FA,FK],po=[FK],a=[FA],note='Фархад не поймал с лёту (трудный мяч, без ошибки) и бросил на 2-ю — форс-аут Сабиру'),
  p(RD,'FO','LF','f',fpo=FA),
  p(RZ,'FO','C','f',fpo=IS),
 ]),
 ('A',[
  p(FA,'FO','1B','f',fpo=MU),
  p(HK,'ROE','P','g',e=[SB],note='ошибка Сабира на броске; за Хикмята бегает Фархад'),
  p(RS,'1B','2B','l'),
  p(FK,'GO','1B','g',fpo=MU,note='бегуны продвинулись'),
  p(AN,'1B','2B','l',sc=[HK],rbi=1,note='забежал Фархад (бегун за Хикмята) — ран Хикмяту'),
  p(RA,'1B','3B','g',sc=[RS],rbi=1),
  p(AL,'ROE','2B','g',e=[PA],note='ошибка Пярвиза; за Алима бегает Расул Шукюров'),
  p(IS,'ROE','3B','g',e=[RZ],sc=[AN,RA],note='Рамиз замешкался и поздно бросил на 1-ю; раны на ошибке при 2 аутах — без RBI; за Искендера бегает Хикмят'),
  p(MO,'FO','3B','l',fpo=RZ,note='лайн-драйв'),
 ]),
 ('B',[
  p(VI,'GO','2B','g',f=[FK,HK],po=[HK],a=[FK]),
  p(PA,'1B','3B','f'),
  p(MU,'ROE','P','g',e=[AN],note='бант; ошибка Антипова в ловле (исправлено 17.12)'),
  p(NA,'FC','SS','g',f=[MO,AL],po=[AL],a=[MO],note='форс-аут Пярвизу на 3-й'),
  p(DA,'1B','CF','f',sc=[MU],rbi=1),
  p(SB,'FC','3B','g',fpo=AL,note='Алим сам наступил на 3-ю — форс-аут Нариману'),
 ]),
 ('A',[
  p(FA,'BB'),
  p(HK,'1B','RCF','f'),
  p(RS,'1B','RF','l'),
  p(FK,'BB',sc=[FA],rbi=1),
  p(AN,'1B','SS','g',e=[IG],sc=[HK,RS],rbi=2,note='неточный бросок Ильгара: Фахри на 3-ю, Антипов на 2-ю',hl='1B'),
  p(RA,'1B','3B','g',sc=[FK],rbi=1),
  p(AL,'ROE','P','f',e=[SB],note='свеча над питчером, Сабир не поймал; за Алима бегает Расул Шукюров'),
  p(IS,'FO','SS','f',fpo=VI),
  p(MO,'1B','LF','f',sc=[AN],rbi=1,note='Ильгар не дотянулся — без ошибки'),
  p(FA,'BB',sc=[RA],rbi=1),
  p(HK,'FO','3B','f',fpo=RZ),
  p(RS,'FO','1B','f',fpo=MU),
 ]),
 ('B',[
  p(IG,'FO','3B','f',fpo=MO,note='поймал Молчанов, подстраховав'),
  p(RD,'ROE','3B','g',e=[HK],eb=[2],note='Алим точно бросил, Хикмят не поймал — Рашид на 2-й'),
  p(RZ,'ROE','3B','g',e=[AL],note='ошибка Алима на броске (исправлено 17.12); Рашид на 3-ю'),
  p(VI,'1B','RCF','f',sc=[RD],rbi=1),
  p(PA,'1B','2B','l',sc=[RZ],rbi=1),
  p(MU,'ROE','2B','g',e=[FK],sc=[VI],note='ошибка Фахри на броске (исправлено 17.12); Видади забежал — без RBI'),
  p(NA,'FC','P','g',f=[AN,AL],po=[AL],a=[AN],note='форс-аут Пярвизу на 3-й'),
  p(DA,'FC','SS','g',f=[MO,AL],po=[AL],a=[MO],note='форс-аут Мушфигу на 3-й'),
 ]),
 ('A',[
  p(FK,'1B','RCF','l'),
  p(AN,'FO','SS','l',fpo=VI,e=[VI],note='Видади поймал лайн-драйв, затем неточно бросил на 1-ю — Фахри на 2-ю'),
  p(RA,'ROE','2B','f',e=[DA],eb=[2],note='свеча, Данил не поймал — Расул Алиев на 2-й'),
  p(AL,'1B','SS','g',sc=[FK],rbi=1),
  p(IS,'1B','LF','l',sc=[RA],rbi=1),
  p(MO,'1B','SS','g'),
  p(FA,'FC','3B','g',fpo=RD,sc=[AL],rbi=1,note='Рашид сам наступил на 3-ю — форс-аут Искендеру'),
  p(HK,'GO','1B','g',f=[MU,VI],po=[VI],a=[MU],note='Видади накрыл 1-ю'),
 ]),
 ('B',[
  p(SB,'ROE','3B','g',e=[AL]),
  p(IG,'ROE','P','g',e=[AN]),
  p(RD,'ROE','CF','f',e=[RA],note='Расул Алиев в этом иннинге в CF'),
  p(RZ,'FC','2B','g',fpo=FK,sc=[SB,IG],rbi=1,note='RBI только за Сабира (исправлено 17.12); Фахри сам наступил на 2-ю — форс-аут Рашиду; Рамиз дошёл до 2-й на продолжении'),
  p(VI,'2B','LCF','f',sc=[RZ],rbi=1,hl='2B'),
  p(PA,'GO','P','g',f=[AN,HK],po=[HK],a=[AN]),
  p(MU,'GO','2B','g',f=[FK,HK],po=[HK],a=[FK]),
 ]),
 ('A',[
  p(RS,'1B','1B','f'),
  p(FK,'FO','RCF','f',fpo=RZ),
  p(AN,'1B','P','g'),
  p(RA,'BB'),
  p(AL,'2B','LF','f',sc=[RS,AN,RA],rbi=3,note='за Алима бегает Фархад',hl='2B'),
  p(IS,'BB'),
  p(MO,'FO','CF','f',fpo=RZ),
  p(FA,'FC','3B','g',fpo=RD,note='Рашид сам наступил на 3-ю — форс-аут бегуну за Алима'),
 ]),
 ('B',[
  p(NA,'K'),
  p(DA,'GO','SS','g',f=[AN,HK],po=[HK],a=[AN],note='Антипов на SS'),
  p(SB,'GO','3B','g',f=[MO,HK],po=[HK],a=[MO]),
 ]),
]
# базы до каждого розыгрыша — из протокола (events.json монтажа)
EV=json.load(open('/home/claude/g1312/events.json'))['events']
flat=[x for _,pl in H for x in pl]
assert len(flat)==len(EV),(len(flat),len(EV))
F_=['PA','AB','H','1B','2B','3B','HR','BB','K','R','RBI','ROE','FC','SAC','PO','FPO','KPO','PK','PBB','A','E','E2','E3','OFF2','OFF3','BRE','HPO','RA','HA']
box={q:{'player':q,'team':TEAM[q],'pos':POS[q],'AV':2,**{k:0 for k in F_}} for q in TEAM}  # AV 2: правила передач/аута на доме с игр после 22.11
pbp=[]; score={'A':0,'B':0}; inn={'A':0,'B':0}; line={'A':[],'B':[]}; n=0; last_t=0; hl=[]; k=0
for t,plays in H:
    inn[t]+=1; outs=0; runs=0; bases=[]
    for x in plays:
        ev=EV[k]; k+=1
        n+=1; b=x['b']; r=x['r']; X=box[b]
        X['PA']+=1
        if r not in('BB','SAC'): X['AB']+=1
        if r in('1B','2B','3B','HR'): X['H']+=1; X[r]+=1
        if r in('BB','K','ROE','FC','SAC'): X[r]+=1
        X['RBI']+=x['rbi']
        for s in x['sc']: box[s]['R']+=1; runs+=1; score[t]+=1
        po=list(x['po'])+([x['fpo']] if x['fpo'] and x['fpo'] not in x['po'] else [])
        if x['fpo2']: po.append(x['fpo2'])
        for q in po: box[q]['PO']+=1
        if x['fpo']: box[x['fpo']]['FPO']+=1
        if x['fpo2']: box[x['fpo2']]['FPO']+=1
        if x['bre']: box[x['bre']]['BRE']+=1
        for q in x['a']: box[q]['A']+=1
        ch=list(dict.fromkeys(x['f']))
        if len(ch)>=3:
            for q in x['a']: box[q]['HA' if ch.index(q)==0 else 'RA']+=1
        if len(set(x['f']))>1:
            for q in po:
                if POS[q]=='C' and q!=x['fpo']: box[q]['HPO']+=1
        eb=x['eb'] or [1]*len(x['e'])
        for q,v in zip(x['e'],eb):
            box[q]['E']+=1
            if v==2: box[q]['E2']+=1
            if v>=3: box[q]['E3']+=1
        D='B' if t=='A' else 'A'
        PD=max([v for (dd,i0),v in PIT_FROM.items() if dd==D and inn[t]>=i0] or [PIT[D]])
        if r=='K': box[PD]['PK']+=1
        if r=='BB': box[PD]['PBB']+=1
        o=x['o'] if x['o'] is not None else (1 if r in('GO','FO','K','SAC','FC') else 0)
        outs+=o
        assert outs==ev['outs'],(n,b,outs,ev['outs'])
        assert [score['A'],score['B']]==ev['score'],(n,b,score,ev['score'])
        ofb=None
        if x['fpo'] and r in('FO','SAC') and POS[x['fpo']] in OF and bases:
            far=x['ofb'] if x['ofb'] else max(bases)
            if far>=2: ofb=far; box[x['fpo']]['OFF3' if far==3 else 'OFF2']+=1
        tt=ev['t']+OFF+(HOLD if ev['t']>CUT+1e-6 else 0)
        y={'n':n,'i':inn[t],'h':'T' if t=='A' else 'B','b':b,'r':r,'o':outs,'s':[score['A'],score['B']],'t':int(last_t) if last_t and tt-last_t<45 else int(max(0,tt-15))}  # с начала эпизода (конец предыдущего), чтобы был виден удар (23.11.2026)
        y['t']=max(y['t'],int(OFF)+(int(CUT+OFF+HOLD) - int(OFF) if ev['t']>CUT+1e-6 else 0))  # не начинаем с заставок
        if x['d']: y['d']=x['d']
        if x['bt']: y['bt']=x['bt']
        fl=list(dict.fromkeys(([x['fpo']] if x['fpo'] else [])+x['f']))
        if fl: y['f']=fl
        if x['e']: y['e']=x['e']
        if x['eb'] and any(v>1 for v in x['eb']): y['eb']=x['eb']
        if x['sc']: y['sc']=x['sc']
        if x['dp']: y['dp']=1
        if x['note']: y['note']=x['note']
        if po: y['po']=po
        if x['a']: y['a']=x['a']
        if x['fpo']: y['fpo']=x['fpo']
        if x['fpo2']: y['fpo']=[x['fpo'],x['fpo2']] if x['fpo']!=x['fpo2'] else x['fpo']; y['fpo2']=1
        if x['bre']: y['bre']=x['bre']
        if x['rbi']: y['rbi']=x['rbi']
        if r=='K': y['pk']=PD
        if r=='BB': y['pbb']=PD
        if ofb: y['ofb']={x['fpo']:ofb}
        if PD!=PIT[D]: y['pit']=PD
        pbp.append(y)
        if x['hl']: hl.append({'player':b if x['hl'] not in('catch','DP') else (x['fpo'] or b),'t':y['t'],'type':x['hl']})
        last_t=tt
        bases=ev['bases']
    assert outs==3,(t,inn[t],outs)
    line[t].append(runs)
print(line,score)
G={'id':'2026-12-13','date':'2026-12-13','venue':'Amirajan, Baku','video':VIDEO,
   'teams':{'A':{'name':'Gilavar Baku','color':'#1f6fc0'},'B':{'name':'Bina Warriors','color':'#D85A30'}},
   'linescore':line,'score':score,'box':list(box.values()),
   'note':'Протокол по видео (диктовка 14.12.2026). Gilavar 19:8, 7 иннингов. Gilavar бьёт первым. Первая игра с прямой трансляцией.',
   'highlights':hl,'plays':pbp,'clips':True}
if VIDEO: G['video']=VIDEO
else: G.pop('video',None)
json.dump(G,open('data/games/2026-12-13.json','w'),ensure_ascii=False,indent=1)
