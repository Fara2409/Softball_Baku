"""Нарезка клипов «скачать момент» (23.11.2026).
Для каждой игры с готовым смонтированным роликом пишет .bat, который на компьютере пользователя режет каждый эпизод
в отдельный mp4 (720p, ~10–15 с): Desktop\\Baseball_games\\clips\\<id>\\<id>_NNN.mp4 (NNN — номер розыгрыша n в g.plays).
Время в ролике = время эпизода в монтаже + OFF (заставка). Клип v2: весь эпизод — от конца предыдущего (до 45 с) до конца эпизода + 1.2 с; обычно файл <id>_NNN.mp4 и g.clips=true; ver=2 (файл *_v2, g.clips=2) — только у 15.11 и 22.11, перенарезанных 23.11.2026, чтобы не мешал кеш старых коротких клипов."""
import json,os
ROOT=r'C:\Users\Administrator\Desktop\Baseball_games'
GAMES={
 '2026-11-15':dict(ev='/home/claude/g1511/events.json',off=5.3,ver=2,src=ROOT+r'\Game 15.11.2026\Gilavar Baku vs Bina Warriors - Condensed Game 15.11.2026.mp4'),
 '2026-11-22':dict(ev='/home/claude/g2211/events.json',off=5.3,ver=2,src=ROOT+r'\Game 22.11.2026\Gilavar Baku vs Bina Warriors - Condensed Game 22.11.2026.mp4'),
 # 29.11: интро с составами 12.8 с + пауза 9.25 с на смене в низ 1-го (78.4 с монтажа)
 '2026-11-29':dict(ev='/home/claude/g2911/events.json',off=12.8,hold=(78.4,9.25),ver=2,src=ROOT+r'\Game 29.11.2026\Gilavar Baku vs Bina Warriors - Condensed Game 29.11.2026.mp4'),
  # 13.12: интро 12.8 с + пауза 9.25 с на смене в низ 1-го (33.4 с монтажа); первая игра с прямой трансляцией
 '2026-12-13':dict(ev='/home/claude/g1312/events.json',off=12.8,hold=(33.4,9.25),src=ROOT+r'\Game 13.12.2026\Gilavar Baku vs Bina Warriors - Condensed Game 13.12.2026.mp4'),
  # 20.12: тайминги из CapCut; эп. 35 (фол-свеча) слит с эп. 36 → 86 розыгрышей
 '2026-12-20':dict(ev='/home/claude/g2012/events_site.json',off=12.8,hold=(78.067,9.25),src=ROOT+r'\Game 20.12.2026\Gilavar Baku vs Bina Warriors - Condensed Game 20.12.2026.mp4'),
}
GAMES={k:v for k,v in GAMES.items() if k in (__import__('sys').argv[1:] or GAMES)}
os.makedirs('/mnt/user-data/outputs/clips',exist_ok=True)
for gid,c in GAMES.items():
    g=json.load(open(f'data/games/{gid}.json')); E=json.load(open(c['ev']))['events']
    P=[x for x in g['plays'] if x.get('t') is not None]; assert len(P)==len(E)
    L=['@echo off','chcp 65001 >nul',f'set "SRC={c["src"]}"',f'set "OUT={ROOT}\\clips\\{gid}"','if not exist "%OUT%" mkdir "%OUT%"',
       f'echo Нарезка {len(P)} клипов игры {gid}. Это займёт 5-15 минут, не закрывайте окно.','echo.']
    prev=None
    for x,e in zip(P,E):
        end=e['t']+1.2; st=e['t']-14 if prev is None else max(e['t']-45,prev-0.3)   # v2: весь эпизод с удара (23.11.2026)
        st=max(st,0.0)
        if c.get('hold'):
            cut,hd=c['hold']
            if e['t']>cut and st<cut: st=cut          # не захватываем заставку составов
        prev=e['t']; a=st+c['off']+(c['hold'][1] if c.get('hold') and st>=c['hold'][0] else 0); d=end-st
        fn=f'{gid}_{x["n"]:03d}'+(f'_v{c["ver"]}' if c.get('ver',1)>1 else '')+'.mp4'
        L.append(f'if not exist "%OUT%\\{fn}" ffmpeg -hide_banner -loglevel error -y -ss {a:.2f} -i "%SRC%" -t {d:.2f} -vf "scale=-2:720,fps=30" -c:v libx264 -preset veryfast -crf 27 -c:a aac -b:a 96k -movflags +faststart "%OUT%\\{fn}" && echo {fn}')
    L+=['echo.','echo ГОТОВО. Теперь запустите 06_upload_clips.bat в папке Baseball_games.','pause']
    open(f'/mnt/user-data/outputs/clips/05_clips_{gid}.bat','w',encoding='utf-8',newline='\r\n').write('\n'.join(L)+'\n')
    print(gid,len(P))
