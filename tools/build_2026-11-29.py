"""Игра 29.11.2026: Gilavar Baku (A, бьёт первым) 20:19 Bina Warriors (B), 8 иннингов. Протокол — диктовка пользователя 01.12 (claude/game-2026-11-29-timings.txt).
Время эпизодов — концы склеек ролика (/home/claude/g2911/events.json). В итоговом видео перед игрой 12.8 с заставки (титул + составы),
а на смене в низ 1-го видео стоит HOLD=9.25 с (заставка составов Gilavar/Bina): время на YouTube = t + 12.8 (+ 9.25 после 78.4 с).
Новое (01.12.2026): ошибка бегуна BRE −0.2 (bre в plays); бегун-замена — ран тому, кого заменяет."""
import json,sys
# 01.12: эпизоды 11 и 12 раздельно, эп. 39 = две склейки (39+40)
OFF=12.8; HOLD=9.25; CUT=78.4; VIDEO='https://youtu.be/cTAxer5odPs'
EM,FK,AN,DA,FA,RZ,MO,NA,SD='emilien','fakhri-eyvazov','sergey-antipov','danylo-shapovalov','farhad-eyvazov','ramiz-ismayilov','sergey-molchanov','nariman','sediyar-aliyev'
MU,RD,RA,HK,VI,PA,RS,AL,RM,IH='mushfig-ibrahimov','rashid','rasul-21','hikmat','vidadi','parviz-ismayilov','rasul-4','alim','rasim','ilham'
A_ord=[EM,FK,AN,DA,FA,RZ,MO,NA,SD]; B_ord=[MU,RD,RA,HK,VI,PA,RS,AL,RM,IH]
POS={EM:'CF',FK:'3B',AN:'P',DA:'LF',FA:'2B',RZ:'1B',MO:'SS',NA:'RF',SD:'C',MU:'1B',RD:'LF',RA:'CF',HK:'2B',VI:'SS',PA:'RF',RS:'SF',AL:'3B',RM:'P',IH:'C'}
TEAM={**{p:'A' for p in A_ord},**{p:'B' for p in B_ord}}
PIT={'A':AN,'B':RM}
OF={'LF','CF','RF','LCF','RCF','SF'}
def p(b,r,d=None,bt=None,f=(),fpo=None,po=(),a=(),e=(),eb=None,sc=(),rbi=0,o=None,dp=0,note=None,hl=None,bre=None,ofb=None,fpo2=None):
    return dict(b=b,r=r,d=d,bt=bt,f=list(f),fpo=fpo,po=list(po),a=list(a),e=list(e),eb=eb,sc=list(sc),rbi=rbi,o=o,dp=dp,note=note,hl=hl,bre=bre,ofb=ofb,fpo2=fpo2)
H=[
 ('A',[
  p(EM,'BB'),
  p(FK,'2B','RF','f'),
  p(AN,'SAC','LCF','f',fpo=RD,sc=[EM],rbi=1,ofb=2,note='жертвенный флай; ловля засчитана как при бегуне на 2-й (решение пользователя)'),
  p(DA,'2B','LF','f'),
  p(FA,'FC','3B','g',f=[RM],fpo=RM,fpo2=RM,o=2,bre=DA,note='FC (03.12): Данил побежал на 3-ю, где стоял Фахри: Расим осалил обоих (ошибка бегуна Данила)'),
 ]),
 ('B',[
  p(MU,'BB'),
  p(RD,'1B','LF','f'),
  p(RA,'HR','CF','f',sc=[MU,RD,RA],rbi=3,hl='HR'),
  p(HK,'1B','SS','f'),
  p(VI,'FC','P','l',f=[AN,MO],po=[MO],a=[AN],note='Антипов уронил лайн-драйв и бросил на 2-ю'),
  p(PA,'K'),
  p(RS,'FC','SS','g',f=[MO,FA],po=[FA],a=[MO]),
 ]),
 ('A',[
  p(RZ,'1B','SS','g'),
  p(MO,'FO','LF','f',fpo=RD),
  p(NA,'1B','3B','g'),
  p(SD,'K'),
  p(EM,'1B','SS','g',e=[RM],sc=[RZ],rbi=1,note='ошибка Расима в ловле: Нариман с 1-й на 3-ю'),
  p(FK,'2B','RF','f',sc=[NA],rbi=1,hl='2B'),
  p(AN,'1B','3B','g',sc=[EM,FK],rbi=2),
  p(DA,'1B','CF','l'),
  p(FA,'1B','3B','g'),
  p(RZ,'K'),
 ]),
 ('B',[
  p(AL,'1B','2B','g'),
  p(RM,'FO','SS','f',fpo=MO),
  p(IH,'FO','SS','f',fpo=MO),
  p(MU,'1B','3B','g'),
  p(RD,'1B','SS','g',sc=[AL],rbi=1),
  p(RA,'GO','P','g',f=[AN,RZ],po=[RZ],a=[AN]),
 ]),
 ('A',[
  p(MO,'1B','LF','f'),
  p(NA,'2B','SS','f',sc=[MO],rbi=1),
  p(SD,'BB',note='вместо Седияра бегает Рамиз'),
  p(EM,'FC','P','g',f=[RM,AL],po=[AL],a=[RM]),
  p(FK,'FO','CF','f',fpo=RA,ofb=1,note='бегуны продвинулись после ловли; ловля +0.2 (решение пользователя)'),
  p(AN,'FO','SF','f',fpo=RS),
 ]),
 ('B',[
  p(HK,'FO','2B','f',fpo=DA,note='Данил (LF) сместился под левшу'),
  p(VI,'1B','SS','g'),
  p(PA,'FO','3B','f',fpo=FK),
  p(RS,'GO','P','g',f=[AN,RZ],po=[RZ],a=[AN]),
 ]),
 ('A',[
  p(DA,'1B','SS','g',e=[VI],note='ошибка Видади на броске, Данил на 2-ю'),
  p(FA,'FO','LF','f',fpo=RD),
  p(RZ,'FO','SF','f',fpo=RS),
  p(MO,'3B','CF','f',sc=[DA],rbi=1,hl='3B'),
  p(NA,'GO','SS','g',f=[VI,MU],po=[MU],a=[VI]),
 ]),
 ('B',[
  p(AL,'1B','2B','g',e=[NA],note='ошибка Наримана, Алим на 2-ю'),
  p(RM,'FO','CF','f',fpo=EM),
  p(IH,'1B','SS','g',e=[EM],sc=[AL],note='Алим на 3-ю по хиту, домой — из-за ошибки Эмильена (RBI нет)'),
  p(MU,'FC','3B','g',f=[FK,FA],po=[FA],a=[FK]),
  p(RD,'1B','RCF','f',e=[EM],note='ошибка Эмильена на броске, Рашид на 2-ю'),
  p(RA,'FO','SS','f',fpo=MO),
 ]),
 ('A',[
  p(SD,'FO','SS','f',fpo=VI),
  p(EM,'1B','2B','g'),
  p(FK,'3B',None,'f',f=[VI,RM],po=[RM],a=[VI],sc=[EM],rbi=1,o=1,bre=FK,note='побежал с 3-й домой — аут у дома (Видади → Расим), ошибка бегуна',hl='3B'),
  p(AN,'HR','2B','f',sc=[AN],rbi=1,hl='HR'),
  p(DA,'FO','CF','f',fpo=RA),
 ]),
 ('B',[
  p(HK,'1B','2B','f'),
  p(VI,'FO','3B','f',fpo=FK),
  p(PA,'FC','SS','g',f=[MO,FA],po=[FA],a=[MO]),
  p(RS,'1B','2B','f'),
  p(AL,'FO','3B','f',fpo=FK),
 ]),
 ('A',[
  p(FA,'GO','SS','g',f=[VI,MU],po=[MU],a=[VI]),
  p(RZ,'1B','2B','g'),
  p(MO,'1B','LF','f'),
  p(NA,'FC','2B','g',f=[HK,VI],po=[VI],a=[HK]),
  p(SD,'GO','SS','g',f=[VI,MU],po=[MU],a=[VI]),
 ]),
 ('B',[
  p(RM,'3B','2B','f',hl='3B'),
  p(IH,'GO','P','g',f=[AN,RZ],po=[RZ],a=[AN],sc=[RM],rbi=1),
  p(MU,'1B','2B','g'),
  p(RD,'1B','3B','g'),
  p(RA,'HR','CF','f',sc=[MU,RD,RA],rbi=3,hl='HR'),
  p(HK,'GO','2B','g',f=[FA,RZ],po=[RZ],a=[FA]),
  p(VI,'1B','RF','l'),
  p(PA,'3B','CF','f',sc=[VI],rbi=1,hl='3B'),
  p(RS,'1B','SS','g',sc=[PA],rbi=1),
  p(AL,'1B','SS','l'),
  p(RM,'GO','2B','g',f=[FA,RZ],po=[RZ],a=[FA]),
 ]),
 ('A',[
  p(EM,'1B','RCF','l'),
  p(FK,'BB'),
  p(AN,'1B','RF','l',sc=[EM],rbi=1),
  p(DA,'2B','SF','l',sc=[FK],rbi=1),
  p(FA,'1B','P','g',sc=[AN],rbi=1),
  p(RZ,'ROE','2B','g',e=[HK],sc=[DA]),
  p(MO,'FC','SS','g',f=[VI,AL],po=[AL],a=[VI]),
  p(NA,'ROE','P','g',e=[RM]),
  p(SD,'BB',sc=[RZ],rbi=1),
  p(EM,'FC','P','g',f=[RA,HK],po=[HK],a=[RA],sc=[MO],rbi=1,note='Седияр аут на 2-й (Расул Алиев → Хикмят)'),
  p(FK,'FO','C','f',fpo=IH),
 ]),
 ('B',[
  p(IH,'BB'),
  p(MU,'FO','1B','f',fpo=RZ),
  p(RD,'1B','3B','f'),
  p(RA,'2B','CF','f',sc=[IH],rbi=1),
  p(HK,'1B','2B','l',sc=[RD],rbi=1),
  p(VI,'2B','RF','f',sc=[RA],rbi=1),
  p(PA,'GO','P','g',f=[AN,RZ],po=[RZ],a=[AN],sc=[HK],rbi=1),
  p(RS,'FO','LF','f',fpo=DA),
 ]),
 ('A',[
  p(AN,'2B','RF','f'),
  p(DA,'ROE','SS','g',f=[VI],e=[MU],note='точный пас Видади, Мушфиг не поймал'),
  p(FA,'2B','SF','l',sc=[AN],rbi=1),
  p(RZ,'BB'),
  p(MO,'1B','SS','g',sc=[DA],rbi=1),
  p(NA,'1B','P','g',sc=[FA],rbi=1),
  p(SD,'FO','SS','f',fpo=VI,note='инфилд-флай: Видади специально уронил, мяч мёртвый, бьющий в ауте'),
  p(EM,'FC','P','g',f=[RM,IH],po=[IH],a=[RM],note='форс-аут у дома (Расим → Ильхам)'),
  p(FK,'ROE','2B','f',e=[HK],sc=[MO]),
  p(AN,'ROE','C','g',e=[IH],sc=[NA],note='кэтчер Ильхам подобрал отскок и не осалил Наримана'),
  p(DA,'FO','CF','f',fpo=RA),
 ]),
 ('B',[
  p(AL,'1B','SS','g'),
  p(RM,'FC','SS','g',fpo=MO,note='Молчанов сам наступил на 2-ю'),
  p(IH,'ROE','2B','g',e=[FA],note='ошибка Фархада в ловле, Расим на 2-ю'),
  p(MU,'BB'),
  p(RD,'FC','P','g',f=[AN,SD],po=[SD],a=[AN],note='форс-аут у дома (Антипов → Седияр)'),
  p(RA,'1B',None,'f',e=[DA],sc=[IH,MU],rbi=1,note='Ильхам домой по хиту (RBI); ошибка Данила — Расул на 2-ю, Мушфиг домой'),
  p(HK,'ROE','2B','g',e=[FA],eb=[2],sc=[RD,RA],note='ошибка Фархада: Расул Алиев со 2-й домой'),
  p(VI,'1B','RF','f'),
  p(PA,'FC','SS','g',fpo=MO,note='Молчанов сам наступил на 2-ю — конец игры'),
 ]),
]
# базы до каждого розыгрыша — из протокола (events.json монтажа)
EV=json.load(open('/home/claude/g2911/events.json'))['events']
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
        if r=='K': box[PIT[D]]['PK']+=1
        if r=='BB': box[PIT[D]]['PBB']+=1
        o=x['o'] if x['o'] is not None else (1 if r in('GO','FO','K','SAC','FC') else 0)
        outs+=o
        assert outs==ev['outs'],(n,b,outs,ev['outs'])
        assert [score['A'],score['B']]==ev['score'],(n,b,score,ev['score'])
        ofb=None
        if x['fpo'] and r in('FO','SAC') and POS[x['fpo']] in OF and bases:
            far=x['ofb'] if x['ofb'] else max(bases)
            if far>=2: ofb=far; box[x['fpo']]['OFF3' if far==3 else 'OFF2']+=1
        tt=ev['t']+OFF+(HOLD if ev['t']>CUT else 0)
        y={'n':n,'i':inn[t],'h':'T' if t=='A' else 'B','b':b,'r':r,'o':outs,'s':[score['A'],score['B']],'t':int(last_t) if last_t and tt-last_t<45 else int(max(0,tt-15))}  # с начала эпизода (конец предыдущего), чтобы был виден удар (23.11.2026)
        y['t']=max(y['t'],int(OFF)+(int(CUT+OFF+HOLD) - int(OFF) if ev['t']>CUT else 0))  # не начинаем с заставок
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
        if r=='K': y['pk']=PIT[D]
        if r=='BB': y['pbb']=PIT[D]
        if ofb: y['ofb']={x['fpo']:ofb}
        pbp.append(y)
        if x['hl']: hl.append({'player':b if x['hl'] not in('catch','DP') else (x['fpo'] or b),'t':y['t'],'type':x['hl']})
        last_t=tt
        bases=ev['bases']
    assert outs==3,(t,inn[t],outs)
    line[t].append(runs)
print(line,score)
G={'id':'2026-11-29','date':'2026-11-29','venue':'Amirajan, Baku','video':VIDEO,
   'teams':{'A':{'name':'Gilavar Baku','color':'#1f6fc0'},'B':{'name':'Bina Warriors','color':'#D85A30'}},
   'linescore':line,'score':score,'box':list(box.values()),
   'note':'Протокол по видео (диктовка 01.12.2026). Gilavar 20:19, 8 иннингов. Gilavar бьёт первым.',
   'highlights':hl,'plays':pbp,'clips':2}
if VIDEO: G['video']=VIDEO
else: G.pop('video',None)
json.dump(G,open('data/games/2026-11-29.json','w'),ensure_ascii=False,indent=1)
