#!/usr/bin/env python3
"""Regenera a parte do README que vem do registro do jogo (tabelas de relíquias, itens, técnicas etc.).
Uso: python3 tools/gerar_readme.py
Substitui tudo a partir do título '## Habilidades especiais' até o fim do README.md.
Textos fixos desta parte ficam neste arquivo; as tabelas saem de data/*.js (via tools/exportar-registro.js)."""
import json,os,subprocess,sys,tempfile
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tmp=tempfile.mkdtemp()
subprocess.run(['node',os.path.join(RAIZ,'tools','exportar-registro.js'),tmp],check=True,capture_output=True)
R=json.load(open(os.path.join(tmp,'reg.json'),encoding='utf8'));A=json.load(open(os.path.join(tmp,'aux.json'),encoding='utf8'))
RN=['','Comum','Incomum','Raro','Épico','Lendário']
FXL={'dm':lambda v:f'+{round(v*100)}% de dano','df':lambda v:f'-{round(v*100)}% de dano recebido','rd':lambda v:f'+{round(v*100)}% de dano à distância','ob':lambda v:f'+{round(v*100)}% de dano de objetos','ev':lambda v:f'{"+" if v>=0 else ""}{round(v*100)}% de esquiva','bd':lambda v:f'+{round(v*100)}% de dano contra feras','fire':lambda v:f'+{round(v*100)}% de dano de fogo','sh':lambda v:f'+{round(v*100)}% de esquiva nas sombras','gd':lambda v:f'{"+" if v>=0 else ""}{v} de renda por semana','fm':lambda v:f'{"+" if v>=0 else ""}{v} de fama a cada 4 semanas','rg':lambda v:f'+{round(v*10)/10} de saúde por turno de combate','hd':lambda v:f'+{round(v*100)}% de dano contra humanos','rn':lambda v:f'+{v} de energia por semana'}
def fxt(f): return '; '.join(FXL[k](v) for k,v in f.items() if k in FXL) or '—'
fx=lambda x:'; '.join(x['fxt']) or '—'
def items(kind,cond=lambda x:True): return [x for x in R.values() if x['k']==kind and cond(x)]
MAT=A['MATS']
def mt(d): return ', '.join(f"{n}× {MAT[k][0]}" for k,n in d.items())
L=['','## Habilidades especiais, relíquias, forja, consumíveis e combate tático','',
'Todo item abaixo aparece num **card na tela** ao ser conquistado, com a raridade (Comum, Incomum, Raro, Épico ou Lendário), **como foi obtido**, a descrição e os efeitos. Técnicas, passivas ocultas, itens, relíquias, itens forjados, materiais e consumíveis ficam nas abas **Técnicas** e **Itens** do painel Status. As técnicas, passivas e relíquias únicas só aparecem com nome depois de conseguidas: antes disso, a aba mostra só quantas faltam descobrir. Os efeitos somam com os de caminhos, artefatos e companheiros.','',
'Efeitos numéricos usados: dano em combate, dano recebido (redução), dano à distância, dano de objetos do ambiente, esquiva, esquiva nas sombras, dano contra feras, dano de fogo, renda por semana, fama a cada 4 semanas e energia por semana.','',
'**Mudanças:** a passiva antiga "Passos Sombrios" (reduz o quanto você é procurado) passou a se chamar **Pés de Veludo**, com as mesmas condições, para liberar o nome à nova técnica de combate. Também passou a valer em combate a redução de dano dos caminhos e do Amuleto do Dragão, que antes não era aplicada. O minigame de poções ganhou uma terceira opção, **Guardar para batalha**.','']
L+=['### Relíquias únicas','','São 23 relíquias, cada uma com um **poder único** (além dos efeitos numéricos) e um feito diferente para ser conquistada. Elas se desbloqueiam sozinhas ao cumprir o feito, passam ao herdeiro da família e (exceto a Pena da Fênix) **gastam e podem ser consertadas e aprimoradas na Forja**.','',
'| Relíquia | Raridade | Poder único | Efeitos numéricos | Como obter |','|---|---|---|---|---|']
for x in sorted(items('rel',lambda x:x.get('uq') or x['id']=='fenix'),key=lambda x:(-x['r'],x['n'])):
    L.append(f"| {x['e']} **{x['n']}** | {RN[x['r']]} | {x['mv']} | {fx(x)} | {x['src']} |")
L+=['','**Pena da Fênix:** a pena uma vez usada se queima, não tem durabilidade e **não pode ser consertada**. Ela só vem de uma Fênix: derrotando uma (a pena cai dela), fazendo amizade com uma (domesticar numa expedição) ou completando a missão lendária **O Ninho da Fênix**, que o Oráculo das Cinzas oferece a quem tem fama 30 ou mais (3 etapas com escolhas; pontuação 6 ou mais dá a pena, de 3 a 5 dá cinzas, menos que isso é fracasso). Se você já tem uma pena, derrotar uma Fênix dá Cinzas de Fênix.','']
L+=['### Conjuntos de relíquias e itens','','Reunir peças do mesmo tema dá bônus extras. Só contam peças que não estão quebradas.','','| Conjunto | Peças | Bônus |','|---|---|---|']
def nm(i):return f"{R[i]['e']} {R[i]['n']}"
for s in A['SETS']:
    L.append(f"| **{s['n']}** | {', '.join(nm(i) for i in s['p'])} | "+'; '.join(f"{b[0]} peças: {fxt(b[1])}" for b in s['b'])+' |')
L+=['','### Forja: consertar, aprimorar e criar','','Na categoria **Forja** (exige a técnica Metalurgia, ofício de ferreiro ou artesão, ou uma ferraria; as ações são instantâneas):','',
'- **Durabilidade:** toda relíquia consertável começa com 100% e perde de 2 a 5% ao fim de cada combate. Em 0% ela **quebra**: os efeitos e poderes se desligam, mas ela continua no inventário (e não é concedida de novo).',
'- As relíquias de missão (Lâmina do Salteador, Coração de Fera e outras) também gastam e podem ser consertadas e aprimoradas. A durabilidade cai ao fim de qualquer combate, inclusive quando você foge.',
'- **Consertar relíquia:** restaura 100% de durabilidade. Custa 30 de ouro e 1 Minério de Ferro por nível de raridade da relíquia (Comum 1, Incomum 2, Raro 3, Épico 4, Lendário 5).',
'- **Aprimorar relíquia:** sobe do nível 1 ao 3. Cada nível soma 25% aos efeitos numéricos. Custa 100 de ouro e 4 Minérios por nível atual (o nível 1 para o 2 custa 100 e 4; o 2 para o 3, 200 e 8).',
'- **Forjar item com materiais de criaturas:** veja a tabela abaixo.',
'- **Fabricar bombas:** cada fabricação rende 2 bombas.',
'- O **Martelo do Mestre Forjador** reduz em 30% o ouro e os materiais de tudo na Forja.','']
L+=['### Materiais e criaturas','','Criaturas derrotadas largam materiais. Dragões, Wyverns, Fênix, Unicórnios e Grifos (os raros que aparecem em expedições) sempre largam. Missões também podem render Minério de Ferro. Quem tem um desses mascotes ganha 1 material dele com 4% de chance por semana.','','| Criatura | Material | Quantidade | Chance |','|---|---|---|---|']
for k,v in A['DROP'].items():
    L.append(f"| {k} | {MAT[v[0]][1]} {MAT[v[0]][0]} | {v[1]}{'' if v[1]==v[2] else ' a '+str(v[2])} | {round(v[3]*100)}% |")
L+=['','O Troféu do Caçador de Lendas aumenta em 50% a quantidade de todos os materiais.','']
L+=['### Itens forjados (cada um com habilidade e passiva próprias)','','A passiva vale o tempo todo. A habilidade aparece no combate, em **Habilidades > Itens forjados**, e tem recarga.','','| Item | Raridade | Criatura | Passiva | Habilidade em combate | Materiais e custo |','|---|---|---|---|---|---|']
for x in sorted(items('crf'),key=lambda x:(-x['r'],x['n'])):
    L.append(f"| {x['e']} **{x['n']}** | {RN[x['r']]} | {x['spc']} | {fx(x)} | **{x['sk']}**: {x['mv'].split(': ',1)[1]} | {mt(x['mat'])} e {x['gold']} de ouro |")
L+=['']
L+=['### Consumíveis de batalha','','Ficam guardados no inventário e aparecem no combate em **Consumíveis**, separados por tipo.','','| Consumível | Tipo | Efeito | Como obter |','|---|---|---|---|']
SRC={'pcura':'Minigame de alquimia (Poção de Cura), opção Guardar para batalha','pener':'Minigame de alquimia (Poção de Energia), opção Guardar para batalha','pant':'Minigame de alquimia (Antídoto), opção Guardar para batalha','pfur':'Minigame de alquimia (Poção de Fúria), opção Guardar para batalha','pvis':'Minigame de alquimia (Elixir da Visão), opção Guardar para batalha'}
for k,v in A['CSM'].items():
    sr=('Forja: '+mt(A['BOMB'][k]['mat'])+' e '+str(A['BOMB'][k]['gold'])+' de ouro por 2 bombas') if k in A['BOMB'] else SRC[k]
    L.append(f"| {v[1]} **{v[0]}** | {v[2]} | {v[3]} | {sr} |")
L+=['','Ao terminar o minigame de alquimia, a poção tem agora **3 opções**: vender, usar agora ou **guardar para batalha**. A pureza (o desempenho no minigame) vale também em combate. O **Frasco do Alquimista Eterno** deixa as poções 25% mais fortes e faz 20% dos frascos não se gastarem.','']
L+=['### Dons genéticos (raros, de nascença)','','| Dom | Raridade | Efeitos | O que faz | Como conseguir |','|---|---|---|---|---|']
for x in items('gen'): L.append(f"| {x['e']} **{x['n']}** | {RN[x['r']]} | {fx(x)} | {x['d']} | {x['src']} |")
L+=['','Cada pessoa tem cerca de 6% de chance de nascer com um dom. Os dons de Épico e Lendário saem menos, e há dons que só nascem em certas espécies (Elfos, Anões, Povo-fera e Humanos). Quem nasce de um casal herda cada dom dos pais com 40% de chance. O personagem novo e o herdeiro mostram o card do dom na hora. Sangue das Sombras ensina Passos Sombrios de nascença, e Forja no Sangue ensina Metalurgia.','']
def tec(title,cond):
    out=['### '+title,'','| Técnica | Raridade | Efeito passivo | O que faz em combate | Como desbloquear |','|---|---|---|---|---|']
    for x in items('tec',cond): out.append(f"| {x['e']} **{x['n']}** | {RN[x['r']]} | {fx(x)} | {x['mv']} | {x['src']} |")
    return out+['']
arma=lambda x:bool(x.get('wp'));energ=lambda x:x['id'] in('ondaki','escarc','sopro','furia')
L+=tec('Técnicas especiais (ocultas até serem conquistadas)',lambda x:not arma(x) and not energ(x))
L+=tec('Técnicas de arma (só funcionam com a arma equipada)',arma)
L+=tec('Técnicas de energia',energ)
L+=['**Evolução:** cada técnica sobe de nível com o uso em combate: nível 2 com 12 usos e nível 3 com 30 usos. Cada nível soma 25% aos efeitos passivos, e um card avisa a evolução. Algumas técnicas também podem ser ensinadas por missões especiais, sem precisar da condição.','']
L+=['### Passivas ocultas','','| Passiva | Raridade | Efeitos | O que faz | Como desbloquear |','|---|---|---|---|---|']
for x in items('hpa'): L.append(f"| {x['e']} **{x['n']}** | {RN[x['r']]} | {fx(x)} | {x['d']} | {x['src']} |")
L+=['','**Herança:** só os dons genéticos e os itens e relíquias passam ao herdeiro da família (herdeiros de fora não levam os itens). Técnicas, passivas ocultas, itens forjados, materiais, consumíveis e status recomeçam do zero.','',
'Os contadores (vitórias, derrotas, ataques à distância, objetos usados, arremessados e incendiados, fugas, duelos vencidos, poções criadas, itens forjados, relíquias consertadas, bombas usadas, materiais coletados, semanas como senhor da vila, missões de mediação e de escolta cumpridas, e assim por diante) são do personagem atual e recomeçam com um herdeiro.','']
L+=['### Recompensas por escolha nas missões','','Quando você cumpre uma missão, a abordagem escolhida pode render um item, uma relíquia ou um status único. A chance é de 25%, mais 10 pontos por nível de confiança e mais 10 se o prêmio foi multiplicado acima de ×1 (limite de 70%). Cada abordagem rende uma recompensa diferente.','','| Missão | Abordagem | Recompensa | Raridade | Efeitos |','|---|---|---|---|---|']
M={'escolta':['Estrada principal','Atalho pela floresta','Guarda contratado'],'invest':['Interrogar testemunhas','Seguir o suspeito à noite','Pagar informantes'],'caca':['Preparar uma emboscada','Usar armadilhas','Caçada direta'],'media':['Ouvir as duas partes','Impor uma solução','Subornar um dos lados']}
N={'escolta':'Escolta','invest':'Investigação','caca':'Caça','media':'Mediação'}
MR={'escolta':['selo','bussola','brasao'],'invest':['caderno','capa','inform'],'caca':['presa','armad','corfera'],'media':['selarb','cetro','bolsa']}
for t in MR:
    for i,idn in enumerate(MR[t]):
        x=R[idn];tp={'itm':'item','rel':'relíquia','stt':'status'+(f" ({x['ex']} semanas)" if x.get('ex') else '')}[x['k']]
        L.append(f"| {N[t]} | {M[t][i]} | {x['e']} **{x['n']}** ({tp}) | {RN[x['r']]} | {fx(x)} |")
L+=['','### Recompensas das missões especiais (histórias)','','O final de cada história (pontuação 3 ou mais) dá uma recompensa conforme o **estilo** das suas escolhas: força, astúcia, misericórdia ou ganância. Vale o estilo mais escolhido, e, em empate, a ordem é força, astúcia, misericórdia, ganância. A história lendária O Ninho da Fênix não segue esta tabela (veja a Pena da Fênix).','','| História | Força | Astúcia | Misericórdia | Ganância |','|---|---|---|---|---|']
ST=['O comboio desaparecido','O segredo do cofre','A disputa dos pastos']
SR=[{'f':'lamina','a':'sombra','m':'medalh','g':'saque'},{'f':'chavem','a':'ambi','m':'selesc','g':'ouro'},{'f':'cajado','a':'salto','m':'coroa','g':'favor'}]
def nm2(i):
    x=R[i];t={'itm':'item','rel':'relíquia','stt':'status','tec':'habilidade'}[x['k']]
    return f"{x['e']} {x['n']} ({t}, {RN[x['r']]})"
for i,s in enumerate(ST): L.append(f"| {s} | "+' | '.join(nm2(SR[i][k]) for k in 'famg')+' |')
L+=['','### Itens, relíquias de missão e status','','| Nome | Tipo | Raridade | Efeitos | Como conseguir |','|---|---|---|---|---|']
for x in R.values():
    if x['k'] in('itm','rel','stt') and not x.get('uq') and x['id']!='fenix':
        tp={'itm':'Item','rel':'Relíquia','stt':'Status'+(f" ({x['ex']} semanas)" if x.get('ex') else '')}[x['k']]
        L.append(f"| {x['e']} **{x['n']}** | {tp} | {RN[x['r']]} | {fx(x)} | {x['src']} |")
L+=['','## Pessoas: sexo, habilidades e o Olho que Tudo Vê','',
'Ao clicar numa pessoa da vila você vê, além do que já via:','',
'- **Sexo:** sempre visível (masculino ou feminino, fixo para cada pessoa).',
'- **Habilidades:** só aparecem se a pessoa for **famosa por elas** (magos, guardas, artistas marciais, curandeiros e ferreiros), se vocês tiverem **afeto 60 ou mais** (aí também aparecem os dons de nascença), ou se você tiver o **Olho que Tudo Vê**. Para os outros ofícios, o jogo mostra "desconhecidas".',
'- **Olho que Tudo Vê** (relíquia lendária): mostra também o status (idade, posses, situação), os **pensamentos** (conforme os traços e o afeto) e **o que a pessoa acha de você**, junto com a última lembrança que ela tem de você.','',
'| Ofício | Habilidades |','|---|---|','| Mago (famoso) | Magia de um elemento (fogo, gelo, raio ou arcano), escudo arcano |','| Guarda (famoso) | Combate com uma arma, voz de comando |','| Artista Marcial (famoso) | Técnicas de Ki, golpes de punho |','| Curandeiro (famoso) | Cura, preparo de poções |','| Ferreiro (famoso) | Metalurgia, forja de armas |','| Sacerdote, Estudioso, Agricultor, Pescador, Artesão, Comerciante, Avaliador, Mensageiro | Ocultas até haver relacionamento ou o Olho |','']
L+=['## Combate tático','','### Interface: 4 botões','',
'Em tela cheia, ficam sempre visíveis as ações básicas (**Atacar** ou **Soco**, **Defender** e **Fugir**) e 4 botões que abrem listas **separadas por tipo**. Cada botão mostra quantas opções tem, e o botão da lista aberta fica destacado. Usar qualquer ação fecha a lista.','',
'| Botão | O que lista | Tipos |','|---|---|---|',
'| 🎒 **Consumíveis** | Poções e bombas guardadas | Poções de cura, poções de energia, poções de proteção, poções de combate e bombas |',
'| ✨ **Habilidades** | Tudo o que usa energia ou é técnica | Golpes de arma, Poderes de Ki, Mana, Espírito e Vital, cura, técnicas especiais, técnicas de arma, técnicas de energia, relíquias (Manto) e itens forjados |',
'| 🌲 **Cenário** | Movimento e objetos do lugar | Posição (aproximar, recuar, trocar alvo), objetos do cenário (arremessar, barril, capim, lustre, estante, brasas) e proteção (cobertura, armadura velha) |',
'| 🐾 **Mascotes** | Poderes dos seus mascotes (só aparece se você tiver algum) | Um grupo por mascote |','',
'### Mascotes em combate','','Cada mascote tem um poder próprio, com recarga em turnos. O **Cinto do Domador** reduz a recarga em 1 e aumenta o dano em 25%. O bônus de dano que os mascotes já davam continua valendo.','','| Mascote | Poder | O que faz | Recarga |','|---|---|---|---|']
for k,v in A['PETM'].items(): L.append(f"| **{k}** | {v[0]} | {v[1]} | {v[2]} turnos |")
L+=['',
'### Distância, inimigos e ambiente','',
'- **Distância:** cada inimigo está a uma distância do seu alvo: corpo a corpo, perto ou longe. Ataques corpo a corpo (soco e armas, exceto Lança e Arco) só funcionam colados no alvo. A Lança e a Técnica de Ki chegam a perto, e Arco, magias e técnicas de longe funcionam em qualquer distância. Golpes fora de alcance aparecem com ✖ e não gastam o turno. Use **Aproximar** ou **Recuar**.',
'- **Inimigos corpo a corpo** gastam o turno se aproximando quando estão longe. **Inimigos de longe** (cultistas, arqueiros, magos, corujas, grifos, wyverns, dragões, fênix e espectros) atacam de qualquer distância, com 80% do dano.',
'- **Vários inimigos espalhados:** emboscadas e bandos de feras trazem de 2 a 3 inimigos, cada um com sua distância e com 70% da vida e 80% do dano do líder. Só o alvo recebe golpes comuns. Use **Trocar alvo** para mirar o mais próximo. Quando o alvo cai, o próximo assume a luta, sem contra-ataque nesse turno. Cada inimigo derrotado paga 60% da recompensa normal. Ataques em área atingem todos de uma vez.',
'- **Ambiente:** cada combate acontece num lugar com objetos sorteados. Lugares: floresta, estrada, taverna, praça, masmorra, salão nobre, pântano, castelo, ruínas, acampamento e caverna. Cerca de 1 em 4 objetos está escondido; percepção, Visão Noturna, Lanterna da Alma e Mestre do Ambiente revelam todos.',
'','| Objeto | Onde aparece | O que dá para fazer |','|---|---|---|',
'| 🪑 Cadeira, 🪑 banco, 🪨 pedra, 📦 caixote | Quase todos os lugares | **Arremessar**: dano (7 + 2 por nível de Ki), 25% de atordoar o alvo. O objeto é gasto. |',
'| 🔥 Tocha | Floresta, taverna, masmorra, salão, castelo, caverna | Arremessar com queimadura por 2 turnos. Também é fonte de fogo para barris e capim. |',
'| 🏕️ Fogueira | Acampamento | Fonte de fogo. **Chutar as brasas**: 10 de dano e queimadura por 3 turnos. |',
'| 🛢️ Barril de óleo | Estrada, taverna, praça, masmorra, salão, castelo, acampamento | Com fonte de fogo (tocha ou fogueira no ambiente, magia de fogo, Chama Controlada, Mestre do Ambiente, Sangue de Dragão ou Coração de Magma): **Incendiar** causa explosão em todos os inimigos (24 de dano) e os queima por 3 turnos. Sem fogo: **Rolar** o barril causa dano ao alvo e empurra todos os inimigos para longe. |',
'| 🌾 Capim seco | Floresta, pântano, ruínas, caverna | Com fonte de fogo: **Atear fogo** queima todos os inimigos (16 de dano e queimadura por 3 turnos). |',
'| 🕯️ Lustre | Taverna, salão nobre, castelo | **Derrubar o lustre**: 20 de dano em todos os inimigos e o alvo fica atordoado. |',
'| 📚 Estante | Salão nobre, castelo | **Derrubar a estante**: 14 de dano nos 2 inimigos mais próximos e todos recuam. |',
'| 🛡️ Armadura velha | Masmorra, castelo | **Vestir**: 35% menos dano por 3 turnos. |',
'| 🌳 Árvore, 🏛️ pilar, 🛒 carroça | Floresta, pântano, estrada, masmorra, salão, castelo, ruínas, caverna, acampamento | **Proteger-se** por 2 turnos (3 com o Elmo do Guardião): os inimigos acertam bem menos, e muito menos ainda à distância. |',
'| 💧 Poça de água | Praça, masmorra, pântano, ruínas, caverna | Qualquer ataque de raio causa mais dano: o Raio em Cadeia fica ×1,6 e raios comuns espalham 8 de dano a todos. |',
'| 🌑 Sombra | Todos os lugares, com chance variável (quase sempre na caverna e na masmorra, às vezes na praça) | Necessária para **Passos Sombrios**, que teleporta você até o alvo. Também dá esquiva a quem tem Passos Sombrios, Capa de Sombras, Manto da Invisibilidade ou Visão Noturna. |',
'','- **Passos Sombrios:** com sombra no ambiente, você surge colado no alvo (a distância vira corpo a corpo), o alvo perde a vez e o seu próximo golpe causa ×1,6 de dano (×1,8 no nível 2 e ×2 no nível 3). Sem sombra, a técnica fica travada.',
'- **Metalurgia:** Aço Temperado dá +35% de dano por 4 turnos, e a técnica soma dano e resistência passivos.',
'- **Técnicas de arma:** só aparecem no combate com a arma equipada. As de corpo a corpo travam à distância, e as de área só funcionam com algum inimigo a até 1 de distância.',
'- **Efeitos de status no combate:** atordoado (perde a vez), queimadura ou veneno (dano por turno), invisível (ninguém acerta), cobertura e protegido (inimigos acertam menos ou causam menos dano).',
'- **Contadores que desbloqueiam técnicas, passivas e relíquias:** vitórias, derrotas, feras e humanos derrotados, inimigos de longe derrotados, ataques à distância, objetos usados, arremessados e incendiados, teleportes pelas sombras, fugas, duelos vencidos, bombas usadas, dragões derrotados e missões de escolta e mediação cumpridas.','']
caminho=os.path.join(RAIZ,'README.md');t=open(caminho,encoding='utf8').read()
i=t.index('\n## Habilidades especiais')
novo=t[:i].rstrip('\n')+'\n'+'\n'.join(L)+'\n'
if '--teste' in sys.argv:
    print('IGUAL ao README atual' if novo==t else 'DIFERENTE do README atual');sys.exit(0 if novo==t else 1)
open(caminho,'w',encoding='utf8').write(novo);print('README atualizado:',len(novo),'caracteres')
