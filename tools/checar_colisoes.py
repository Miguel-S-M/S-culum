#!/usr/bin/env python3
"""Diz se nomes já existem como globais no jogo. Uso: python3 tools/checar_colisoes.py nome1 nome2 ...
Sem argumentos: lista nomes definidos em mais de um arquivo (redefinições, intencionais ou não)."""
import os,re,sys,collections
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html=open(os.path.join(RAIZ,'index.html'),encoding='utf8').read()
arqs=re.findall(r'<script src="([^"]+)"></script>',html)
defs=collections.defaultdict(list)
for f in arqs:
    txt=open(os.path.join(RAIZ,f),encoding='utf8').read()
    for i,l in enumerate(txt.split('\n'),1):
        for m in re.finditer(r'(?:^|[;{}])\s*(?:function ([A-Za-z_$][\w$]*)\(|var ([A-Za-z_$][\w$]*)\s*=)',l):
            defs[m.group(1) or m.group(2)].append(f'{f}:{i}')
if len(sys.argv)>1:
    for n in sys.argv[1:]:
        print(('JÁ EXISTE  ' if n in defs else 'livre      ')+n+('  -> '+', '.join(defs[n][:4]) if n in defs else ''))
else:
    for n,v in sorted(defs.items()):
        fs={x.split(':')[0] for x in v}
        if len(v)>1 and not n.startswith('_'):print(n.ljust(18),' | '.join(v[:5]))
