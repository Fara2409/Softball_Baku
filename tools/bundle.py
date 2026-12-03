#!/usr/bin/env python3
"""Собирает все стили и скрипты сайта в bundle.css и bundle.js (меньше запросов — быстрее первая загрузка).

Исходные файлы (app.js, club.js, styles.css …) правятся как раньше; порядок — в bundle.json.
После правки: python3 tools/bundle.py  (GitHub Action .github/workflows/bundle.yml делает то же самое сам при push).
Скрипт проверяет каждый .js через `node --check` (если node есть) и при ошибке ничего не меняет.
В index.html обновляется ?v=<хэш> у bundle.css / bundle.js, поэтому ручная смена ?v= больше не нужна.
"""
import json, hashlib, re, os, sys, shutil, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(R)
M = json.load(open('bundle.json', encoding='utf-8'))

def read(f):
    with open(f, encoding='utf-8') as fh:
        return fh.read()

if shutil.which('node'):
    bad = [f for f in M['js'] if subprocess.run(['node', '--check', f], capture_output=True).returncode]
    if bad:
        sys.exit('Синтаксическая ошибка, сборка не обновлена: ' + ', '.join(bad))

css = ''.join(f'/* ==== {f} ==== */\n{read(f).rstrip()}\n' for f in M['css'])
js = ''.join(f'/* ==== {f} ==== */\n{read(f).rstrip()}\n;\n' for f in M['js'])
changed = False
for name, body in (('bundle.css', css), ('bundle.js', js)):
    old = read(name) if os.path.exists(name) else None
    if old != body:
        open(name, 'w', encoding='utf-8').write(body); changed = True
    h = hashlib.sha1(body.encode()).hexdigest()[:10]
    html = read('index.html')
    new = re.sub(re.escape(name) + r'\?v=[0-9a-z]+', f'{name}?v={h}', html)
    if new != html:
        open('index.html', 'w', encoding='utf-8').write(new); changed = True
print('bundle: обновлено' if changed else 'bundle: без изменений')
