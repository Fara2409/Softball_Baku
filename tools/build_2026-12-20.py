"""Игра 20.12.2026: Gilavar Baku (A, бьёт первым) 10:19 Bina Warriors (B), 6 иннингов.
Протокол — диктовка пользователя 21.12 (claude/game-2026-12-20-protocol.txt). Время эпизодов — из проекта CapCut (/home/claude/g2012/events.json, 87 эпизодов).
Эп. 35 (фол-свеча, ошибка Мушфига, Видади бьёт дальше) объединён с эп. 36 в один выход Видади → 86 розыгрышей на сайте.
Время на YouTube = t + 12.8 (+ 9.25 после 78.067 с). Позиции — как в 1-м иннинге (решение пользователя)."""
import json,sys
OFF=12.8; HOLD=9.25; CUT=78.067; VIDEO='https://youtu.be/S-2j-KTRRBk'
DA,IG,AL,AN,MO,PA,MU,IL,HK,DM,RN='danylo-shapovalov','ilgar','alim','sergey-antipov','sergey-molchanov','parviz-ismayilov','mushfig-ibrahimov','ilham','hikmat','dima','ramiz-2'
RS,SB,EM,RA,FA,VI,RZ,RD,IS,FK='rasul-4','sabir-talibov','emilien','rasul-21','farhad-eyvazov','vidadi','ramiz-ismayilov','rashid','isgandar-talibov','fakhri-eyvazov'
A_ord=[DA,IG,AL,AN,MO,PA,MU,IL,HK,DM,RN]; B_ord=[RS,SB,EM,RA,FA,VI,RZ,RD,IS,FK]
POS={DA:'LF',IG:'3B',AL:'2B',AN:'P',MO:'SS',PA:'LCF',MU:'1B',IL:'RCF',HK:'RF',DM:'C',RN:'EH',
     RS:'RCF',SB:'RF',EM:'LCF',RA:'LF',FA:'2B',VI:'SS',RZ:'1B',RD:'3B',IS:'P',FK:'C'}
TEAM={**{p:'A' for p in A_ord},**{p:'B' for p in B_ord}}
PIT={'A':AN,'B':IS}
PIT_FROM={}
OF={'LF','CF','RF','LCF','RCF','SF'}
def p(b,r,d=None,bt=None,epos=None,f=(),fpo=None,po=(),a=(),e=(),eb=None,sc=(),rbi=0,o=None,dp=0,note=None,hl=None,bre=None,ofb=None,fpo2=None):
    return dict(b=b,r=r,d=d,bt=bt,epos=epos,f=list(f),fpo=fpo,po=list(po),a=list(a),e=list(e),eb=eb,sc=list(sc),rbi=rbi,o=o,dp=dp,note=note,hl=hl,bre=bre,ofb=ofb,fpo2=fpo2)
H=[
 ('A',[
  p(DA,'BB'),
  p(IG,'BB'),
  p(AL,'GO','SS','g',f=[VI,RZ],po=[RZ],a=[VI]),
  p(AN,'1B','RF','f',sc=[DA],rbi=1),
  p(MO,'FC','SS','f',f=[VI,FA],po=[FA],a=[VI],sc=[IG],rbi=1,note='флай между SS и LF, Видади бросил на 2-ю — форс-аут Антипову'),
  p(PA,'FO','C','f',fpo=FK),
 ]),
 ('B',[
  p(RS,'FO','2B','f',fpo=AL),
  p(SB,'1B','2B','f'),
  p(EM,'1B','LCF','g',e=[PA],note='ошибка Пярвиза — бегуны +1 база'),
  p(RA,'3B','RCF','f',sc=[SB,EM],rbi=2,hl='3B'),
  p(FA,'1B','SS','g',sc=[RA],rbi=1),
  p(VI,'1B','2B','g'),
  p(RZ,'1B','SS','f'),
  p(RD,'SAC','LCF','f',fpo=DA,sc=[FA],rbi=1,note='жертвенный флай'),
  p(IS,'FC','3B','g',fpo=IG,note='Ильгар сам наступил на 3-ю — форс-аут Видади'),
 ]),
 ('A',[
  p(MU,'BB'),
  p(IL,'BB'),
  p(HK,'FO','2B','f',fpo=VI),
  p(DM,'1B','2B','g'),
  p(RN,'BB',sc=[MU],rbi=1,note='уок при полных базах'),
  p(DA,'FC','3B','g',fpo=RD,sc=[IL],rbi=1,note='Рашид сам наступил на 3-ю — форс-аут Диме'),
  p(IG,'BB'),
  p(AL,'GO','P','g',f=[IS,RZ],po=[RZ],a=[IS],note='3-й аут на бьющем у 1-й — ран не засчитан'),
 ]),
 ('B',[
  p(FK,'GO','P','g',f=[AN,MU],po=[MU],a=[AN]),
  p(RS,'ROE','SS','g',e=[MO]),
  p(SB,'K'),
  p(EM,'FC','2B','g',f=[AL,MO],po=[MO],a=[AL],note='форс-аут Расулу Шукюрову на 2-й'),
 ]),
 ('A',[
  p(AN,'GO','P','g',f=[IS,RZ],po=[RZ],a=[IS]),
  p(MO,'1B','SS','f'),
  p(PA,'FO','3B','f',fpo=RD),
  p(MU,'ROE','3B','g',e=[RD]),
  p(IL,'FO','SS','l',fpo=VI,note='лайн-аут'),
 ]),
 ('B',[
  p(RA,'1B','RCF','f',e=[AL,MO,IG],sc=[RA],note='три ошибки подряд: Алим в ловле на 2-й, Молчанов на броске на 3-ю, Ильгар на броске — Расул Алиев забежал домой (без RBI)'),
  p(FA,'1B','SS','g'),
  'SKIP',
  p(VI,'2B',None,'f',e=[MU],sc=[FA],rbi=1,hl='2B',note='сначала фол-свеча: Мушфиг не поймал (ошибка), Видади бил дальше и выбил дабл; на броске домой — на 3-ю'),
  p(RZ,'1B','LF','l',sc=[VI],rbi=1),
  p(RD,'FC','3B','g',f=[IG,AL],po=[AL],a=[IG],note='форс-аут Рамизу Исмайлову на 2-й'),
  p(IS,'1B','SS','l',note='Молчанов коснулся мяча — трудный мяч, без ошибки'),
  p(FK,'FC','2B','f',f=[DA,MO],po=[MO],a=[DA],note='флай за 2B упал, Данил бросил на 2-ю — форс-аут Искендеру'),
  p(RS,'GO','P','g',f=[AN,MU],po=[MU],a=[AN]),
 ]),
 ('A',[
  p(HK,'GO','1B','g',f=[RZ,FA],po=[FA],a=[RZ],note='Фархад накрыл 1-ю'),
  p(DM,'ROE','RF','f',e=[SB],eb=[2]),
  p(DA,'1B','SS','g'),
  p(IG,'FC','3B','g',fpo=RD,note='Рашид осалил Диму'),
  p(AL,'FO','RCF','f',fpo=RS),
 ]),
 ('B',[
  p(SB,'1B','LCF','f'),
  p(EM,'1B','2B','g'),
  p(RA,'FC','SS','g',f=[MO,AL],po=[AL],a=[MO],sc=[SB],rbi=1),
  p(FA,'FC','SS','g',f=[MO,AL],po=[AL],a=[MO]),
  p(VI,'1B','RF','f'),
  p(RZ,'1B','SS','f',sc=[FA,VI],rbi=2,e=[HK],note='на броске домой ошибка Хикмята в ловле — Рамиз на 3-й'),
  p(RD,'GO','P','g',f=[AN,MU],po=[MU],a=[AN]),
 ]),
 ('A',[
  p(AN,'1B','LCF','f'),
  p(MO,'BB'),
  p(PA,'1B','3B','g'),
  p(MU,'ROE','3B','g',e=[RD],sc=[AN],note='ран без RBI'),
  p(IL,'FO','SS','f',fpo=VI,f=[VI,FA],po=[FA],a=[VI],o=2,dp=1,bre=PA,hl='DP',note='двойная игра: Видади поймал флай и бросил на 2-ю — Пярвиз рано стартовал и не вернулся (ошибка бегуна)'),
  p(HK,'BB'),
  p(DM,'FO','LF','f',fpo=RS),
 ]),
 ('B',[
  p(IS,'FO','LF','f',fpo=DA),
  p(FK,'ROE','2B','g',e=[MU],note='Молчанов точно бросил, Мушфиг не поймал'),
  p(RS,'1B','LF','f'),
  p(SB,'GO','2B','g',f=[AL,MU],po=[MU],a=[AL]),
  p(EM,'ROE','SS','g',e=[MO],sc=[FK],note='ошибка Молчанова на броске; ран без RBI'),
  p(RA,'BB'),
  p(FA,'2B','LCF','f',sc=[RS,EM,RA],rbi=3,hl='2B'),
  p(VI,'2B','RF','f',sc=[FA],rbi=1),
  p(RZ,'1B','RCF','f',sc=[VI],rbi=1),
  p(RD,'1B','RF','g'),
  p(IS,'FC','3B','g',fpo=IG,note='Ильгар сам наступил на 3-ю — форс-аут Рамизу Исмайлову'),
 ]),
 ('A',[
  p(DA,'ROE','3B','g',e=[RZ],note='ошибка Рамиза Исмайлова на броске — Данил на 2-й'),
  p(IG,'ROE','SS','g',epos={RA:'SS'},e=[RA],note='Расул Алиев бросил на 3-ю на Данила неточно — аута нет, Ильгар на 1-й'),
  p(AL,'BB'),
  p(AN,'1B','SS','g',epos={RA:'SS'},sc=[DA,IG],rbi=1,e=[RA],note='ошибка Расула Алиева в ловле на 2-й — второй ран без RBI'),
  p(MO,'FC','3B','g',f=[RZ,RA],po=[RA],a=[RZ],note='форс-аут Алиму на 3-й'),
  p(PA,'1B','3B','g',sc=[AN],e=[SB,RZ],note='Фархад точно бросил домой, Сабир не поймал — ран без RBI; Молчанов на 3-й по ошибке Рамиза Исмайлова на броске'),
  p(MU,'FO','1B','f',fpo=RD),
  p(IL,'1B','2B','g',sc=[MO],rbi=1,e=[RS],note='инфилд-хит; Расул Шукюров неточно бросил на 1-ю'),
  p(HK,'1B','RF','l',sc=[PA],rbi=1),
  p(DM,'FO','1B','f',fpo=RD),
 ]),
 ('B',[
  p(RS,'1B','LF','f'),
  p(SB,'1B','3B','g'),
  p(EM,'1B','RF','f',sc=[RS],rbi=1),
  p(RA,'SAC','SS','f',fpo=MO,sc=[SB,EM],rbi=1,e=[IG],o=2,note='жертвенный флай; Эмильен по ошибке Ильгара побежал домой — на поле засчитали аут, но ран тоже засчитан (решение пользователя)'),
  p(FA,'1B','SS','g'),
  p(VI,'FO','RF','f',fpo=DM),
 ]),
]
EV=[e for e in json.load(open('/home/claude/g2012/events.json'))['events'] if e['n']!=35]
H=[(t,[x for x in pl if x!='SKIP']) for t,pl in H]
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
            if x['epos'] and q in x['epos']:
                ea=box[q].setdefault('EALT',{}); pz=x['epos'][q]; ea[pz]=ea.get(pz,0)+(1.5 if v>=3 else 1.25 if v==2 else 1)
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
        if x['epos']: y['epos']=x['epos']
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
G={'id':'2026-12-20','date':'2026-12-20','venue':'Amirajan, Baku','video':VIDEO,
   'teams':{'A':{'name':'Gilavar Baku','color':'#1f6fc0'},'B':{'name':'Bina Warriors','color':'#D85A30'}},
   'linescore':line,'score':score,'box':list(box.values()),
   'note':'Протокол по видео (диктовка 21.12.2026). Bina 19:10, 6 иннингов. Gilavar бьёт первым.',
   'highlights':hl,'plays':pbp,'clips':True}
if VIDEO: G['video']=VIDEO
else: G.pop('video',None)
json.dump(G,open('data/games/2026-12-20.json','w'),ensure_ascii=False,indent=1)
