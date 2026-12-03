# CODEMAP: mapa do código do Aldeburgo

Leia este arquivo antes de mexer no código. Ele diz onde fica cada coisa, para você abrir só o arquivo certo em vez do jogo inteiro.

## Como funciona

- O jogo abre com **clique duplo no `index.html`**, sem servidor. O `index.html` só tem a página (HTML) e a lista de `<script src>`; o estilo está em `css/estilo.css`.
- Os scripts são **clássicos, não módulos**: tudo é global, e **a ordem de carga importa**. Ela está abaixo e é a mesma ordem das tags no `index.html`. Arquivos de `data/` (só tabelas) vêm antes do código que os usa. `js/99-inicio.js` é sempre o último.
- O código cresceu em **camadas** (v3, v4... v13). Muitas funções são redefinidas mais adiante, em geral com o padrão de **embrulho**: `var _x=f; f=function(){_x(); ...}`. Vale a versão carregada por último. Para achar todas as versões de um nome: `grep -n "nome" js/*.js data/*.js`.

## Ordem de carga e conteúdo

| # | Arquivo | KB | Linhas | O que tem |
|---|---|---|---|---|
| 1 | `js/01-dados-estado.js` | 25 | 142 | Base do jogo: tabelas (espécies SP, ofícios JOBS, habilidades SK, bens), combate antigo v1 (foe, cbEnd, cbAct), eventos EV, lista de ações ACTS/CT/renderActs, estado S, utilitários (rnd, ri, pk, $, msg, lg, byId), criação de NPC (mk) e newGame. |
| 2 | `js/02-semana.js` | 23 | 96 | step(): executa a ação escolhida e avança a semana (trabalho, treino, vida social, viagens, doenças...). Quase toda ação nova passa por aqui ou por um embrulho de step mais adiante. |
| 3 | `js/03-caminhos-combate-antigo.js` | 13 | 88 | Caminhos (PA, myPaths), técnicas (mkTech), pdm/pdf (multiplicadores de dano), foeN (combate contra NPC), versões antigas de cbHtml/cbAct. |
| 4 | `js/04-economia-energias-expedicoes.js` | 18 | 97 | Economia da vila (econ, renderEco), energias (emax, ee, spend), informações (INF), artefatos (RA, giveRa), mascotes (BMA, petp), expedições e criaturas raras (RR, rare, wild, ruins). |
| 5 | `js/05-pessoas-heranca-cards.js` | 18 | 92 | Filhos e herdeiros v1 (kid, hrs, succ, ng), NPCs (newOp, npcStep), relatórios, cards da tela (cardQ, nextCard, showCards, allKeys, mkCard, chkNew). |
| 6 | `js/06-painel-vida-npcs-eventos.js` | 26 | 127 | Painel Status e abas (stab, srow, stHtml, stat), vida dos NPCs (npcNeeds, npcLife), eventos (EVS, choose), desenho da tela (draw), save/exportar/importar, auto. |
| 7 | `js/07-mundo-vivo.js` | 19 | 103 | Camada v3: viagens, diplomacia, ações de mundo (NACT), metas fixas (QT, genQ), crises, tick semanal (tick). |
| 8 | `js/08-passivas-reino-mapa.js` | 16 | 83 | Camada v4: passivas (PS, chkP, ac), minigames iniciais, mestres, reino (golpe, guerra, rkTick) e mapa. |
| 9 | `js/09-minigames-instituicoes-masmorras.js` | 28 | 118 | Camadas v5 e v6: openGame e minigames por ofício, instituições (INS, NA.found), auto-escolha, masmorras (dgFight), magias (SPELLS) e eventos extras. |
| 10 | `js/10-casas-orfaos.js` | 10 | 56 | Camada v7: grandes casas (hm, NA.casa), órfãos e protegidos (mkWard, NA.orfao), relíquias e técnicas antigas. |
| 11 | `js/11-combate-tela-cheia.js` | 25 | 145 | Camada v8: combate em tela cheia (EL elementos, WP armas, FXE efeitos, SPR sprites, cbDraw, moves, cbUpd, cbo, cbAct), torre de magos, guerra hexagonal. |
| 12 | `js/12-origens-subsistencia-edificios.js` | 17 | 79 | Camada v9: origens, subsistência (pescar, caçar, plantar), edifícios (BLD), minigames de ação, receitas de poção (RC, NA.potion), eventos de reino. |
| 13 | `js/13-tecnicas-energias-eras.js` | 11 | 69 | Camadas v10 e v11: técnicas e energias (CBB, ET), casas que crescem, reis (newKing), ressonância (HY), eras (ERA). |
| 14 | `js/14-comercio-contratos.js` | 8 | 38 | Comércio entre vilas e reinos, decretos de preço, comerciantes NPC, histórico de preços e contratos de entrega. |
| 15 | `js/15-heranca-dinastia.js` | 15 | 102 | Legado e herança: escolha do herdeiro, divisão do patrimônio, testamento e legado, dívidas (empréstimos, cobrança), aba Dinastia e disputa de herança. |
| 16 | `data/historias-missoes.js` | 3 | 19 | DADOS: tipos de missão (MQ: escolta, investigação, caça, mediação) e histórias especiais em etapas (ST). |
| 17 | `js/16-missoes.js` | 18 | 117 | Missões espontâneas: ofertas, aceitar/recusar, cumprir, cadeias de confiança, histórias, rival de missões, aba Missões. |
| 18 | `data/registro-base.js` | 15 | 81 | DADOS: registro REG (dons genéticos, técnicas, passivas ocultas, itens e status de missão), tabelas de recompensa (MRW, SR, STG) e sorteio de dons (GID). |
| 19 | `js/17-recompensas-dons-tecnicas.js` | 12 | 69 | Raridades (RN), efeitos (FXs), conquistas ocultas (HU, chkU), cards de recompensa (rwCard, give, nextCard), genética (rollG, herança de dons), abas Técnicas e Itens. |
| 20 | `data/ambiente-combate.js` | 1 | 4 | DADOS: objetos do cenário (OBJ), lugares de combate (ENV), distâncias (DL) e técnicas no combate (TCM). |
| 21 | `js/18-combate-tatico.js` | 18 | 133 | Campo de batalha: distância, vários inimigos, ambiente, técnicas e efeitos das relíquias (ensureField, moves, eAct, ePhase, doUt, cbAct, cbEnd, cbDraw). |
| 22 | `data/forja-reliquias.js` | 8 | 37 | DADOS: relíquias únicas, passivas novas e itens forjados (addR), materiais (MATS), queda de materiais (DROP), mascotes que dão material (PETMAT) e conjuntos (SETS). |
| 23 | `data/consumiveis-mascotes.js` | 1 | 3 | DADOS: consumíveis de batalha (CSM), bombas (BOMB) e poderes dos mascotes (PETM). |
| 24 | `js/19-forja-pessoas-itens.js` | 15 | 82 | Forja (criar, consertar, aprimorar), durabilidade, conjuntos, materiais, relíquias do mundo, sexo e informações das pessoas (Olho que Tudo Vê), minigame de poções guardáveis, aba Itens. |
| 25 | `js/20-combate-interface.js` | 7 | 62 | Interface de combate com 4 botões (Consumíveis, Habilidades, Cenário, Mascotes), uso de consumíveis, mascotes e itens forjados, queda de materiais e desgaste de relíquias ao fim do combate. |
| 26 | `data/guerra-dados.js` | 15 | 167 | DADOS dos eventos mundiais: perfil de cada país (WPS, WPEN, patentes WPTS), papel de cada profissão (WROLE), tipos de evento (WEV, WCAL), inimigos e lutas de guerra (WENM, WLUTA), habilidades e passivas exclusivas de guerra (WSK), medalhas e honras (WMED) e castigos (WCST). |
| 27 | `js/21-eventos-mundiais.js` | 20 | 181 | Eventos mundiais (guerra, epidemia, fome, horda): início, andamento e fim (wevIniciar, wevAvanca, wevFim), convocação por profissão e país (wevChamado, wevRecusar), rotina restrita em campanha (av, renderActs), prisão, cerimônia de fim de guerra, aba Guerra do Status. Registra no REG as habilidades, medalhas e honras de guerra. |
| 28 | `js/22-guerra-campo.js` | 23 | 178 | Guerra no campo: ações de campanha (g_*), de calamidade (e_*) e de prisão (p_*), combate de guerra (wluta, ensureField, cbEnd), habilidades exclusivas (wSkill, doUt), honra e desonra (wevHonra), patentes, medalhas e pergaminhos de guerra. |
| 29 | `data/metamorfo-dados.js` | 15 | 143 | DADOS da classe Metamorfo: partes do corpo (MMS), níveis (MMXP, MMLN, MMLIB), faixas de feralização (MMFER) e o que ela bloqueia (MMSOC, MMLOJA), as 17 formas de animais com status, partes, habilidades e passivas (MMF), fusões (MMFU) e Quimeras Lendárias (MMQN). |
| 30 | `js/23-metamorfo.js` | 22 | 205 | Classe Metamorfo: despertar (mmDespertar), formas e como aprendê-las (mmAprender, derrotar, devorar, mercado negro, vínculo), feralização (mmTick, mmBloq, mmPerder), transformações (mmSet), fusão (mmFusao) e quimeras (mmQuimera), ações mm_*, aba Metamorfo e faixa de feralização. |
| 31 | `js/24-metamorfo-combate.js` | 9 | 95 | Metamorfo em combate: status das formas somados em FXs (mmFx), botão e menu Transformação, habilidades das formas e partes (mmSkMove, mmExec), feralização por turno (mmTurno) e perda de controle ao fim da luta. |
| 32 | `data/metamorfo-expansao.js` | 35 | 259 | DADOS da expansão do Metamorfo: espécies novas (MMNEW) e fusões escondidas (MMFUH), espaços novos (MMNS), compatibilidade e sinergias genéticas (MMCP, MMSN), habitats e estações (MMHB, MMEST, MMENV), ecologia e catálogo de cada espécie (MMX), linhagens evolutivas e lendas (MMEV, MMLEND), instintos (MMIN) e árvores de especialização (MMSP). |
| 33 | `js/25-metamorfo-biologia.js` | 19 | 184 | Biologia do Metamorfo: catálogo (mmFicha, mmCatHtml), aquisição com condições (mmTentaForma, mmKill, estudo de amostras), ecologia (mmEco, mmEcoTick, mmEcoCaca), evolução das espécies (mmEvoluir, mmEvProx) e genética (mmEstab, mmGenes, sinergias, descoberta). |
| 34 | `js/26-metamorfo-instinto.js` | 19 | 151 | Instinto, especialização e exploração do Metamorfo: instintos e domínio (mmFamAdd, mmDom), árvores de especialização (mmMenuEspec), exploração por habitat (mmExplora), encontros raros e lendários, comportamento feral por espécie (mmComport), habilidades derivadas e abas Catálogo e Metamorfo. |
| 35 | `js/99-inicio.js` | 0 | 1 | Inicialização: carrega o save ou cria um jogo novo. Tem de ser o último arquivo. |

## Onde mexer para...

| Quero... | Arquivo(s) |
|---|---|
| Adicionar uma **relíquia única** | `data/forja-reliquias.js` (linha em `addR`), condição `HU.id` em `js/19-forja-pessoas-itens.js`, efeito (busque `owns('id')`) em `js/18` ou `js/19`, depois `python3 tools/gerar_readme.py` |
| Adicionar **item, técnica, passiva ou dom** | `data/registro-base.js` (REG), condição em `HU` (`js/17`), efeito/golpe em `js/18-combate-tatico.js` (técnicas: `TCM` em `data/ambiente-combate.js` e o ramo em `doUt`) |
| Adicionar **item forjado ou material** | `data/forja-reliquias.js` (`addR` com `mat`, `sk`, `fn`; `MATS`, `DROP`) e o ramo `fn` em `doUt` de `js/20-combate-interface.js` |
| Adicionar **consumível, bomba ou poder de mascote** | `data/consumiveis-mascotes.js` e o ramo em `doUt` de `js/20-combate-interface.js` |
| Adicionar **objeto ou lugar de combate** | `data/ambiente-combate.js` (OBJ, ENV) e o movimento correspondente em `moves`/`doUt` de `js/18-combate-tatico.js` |
| Mudar a **tela de combate** (botões, painéis) | `js/20-combate-interface.js` (`cbUpd`, `catOf`, `cbTab`); o canvas está em `js/11` e `js/18` (`cbDraw`) |
| Mudar **dano, alcance, inimigos, fuga** | `js/18-combate-tatico.js` (`eAct`, `ePhase`, `cbAct`, `isRg`) e `js/11-combate-tela-cheia.js` (golpes e elementos) |
| Adicionar **missão ou história** | `data/historias-missoes.js` (MQ, ST) e `js/16-missoes.js`; recompensas em `data/registro-base.js` (MRW, SR, STG) |
| Mexer em **herança, testamento, dívidas** | `js/15-heranca-dinastia.js` (sucessão original em `js/05`) |
| Mexer no **painel da pessoa** (sexo, habilidades, Olho) | `npcX` em `js/19-forja-pessoas-itens.js`; o painel original é desenhado em `draw` (`js/06`) |
| Mexer nos **cards** da tela | `nextCard`, `rwCard`, `give` em `js/17`; `showCards`/`mkCard` originais em `js/05` |
| Adicionar uma **ação do menu** | `ACTS.push(...)` + `NA.id=function(){...}` (+ `FREE.id=1` se não passar a semana, `AV.id` para a disponibilidade); veja exemplos em `js/16` e `js/19`; categorias em `CT` |
| Mexer no **minigame de poções** | `RC` e `NA.potion` em `js/12`; a opção Guardar para batalha usa `stockPot` (`js/19`) |
| Mexer na **economia, preços ou comércio** | `js/04` e `js/14` |
| Mexer em **save, carga ou novo jogo** | `save/exp/imp` em `js/06`; `newGame` em `js/01`; início em `js/99` |

## Convenções e armadilhas

- **Estado do jogo:** `S` (mundo) e `S.me` (personagem). Campos novos são opcionais: sempre trate `undefined` (saves antigos).
- **Contadores de feitos:** `cnu('nome')` soma 1 em `S.me.cn.nome`; `cn(m,'nome')` lê. As conquistas ocultas ficam em `HU` (`chkU` confere).
- **Efeitos numéricos** (relíquias, itens, técnicas, passivas, dons) somam em `FXs()` (`js/19`): dm, df, rd, ob, ev, gd, fm, bd, fire, sh, rn. Poderes únicos são ramos de código que testam `owns('id')`.
- **Relíquia quebrada:** `holds(id)` diz se você tem; `owns(id)` diz se tem **e** não está quebrada. Use `owns` para efeitos e `holds` para não conceder duas vezes.
- **Nomes já usados** (não reaproveite): `alive`, `insL`, `QT`, `RT`, `pc`, `cn`, `hp`, `wp`. Antes de criar um nome global, rode `python3 tools/checar_colisoes.py nome1 nome2`. Colisões já causaram erros difíceis de ver.
- **Ordem de execução no carregamento:** uma função declarada num arquivo **posterior** não existe ainda quando um arquivo anterior roda instruções soltas (fora de funções). Chamadas dentro de funções são seguras.
- **Textos do jogo** ficam em português, com acentos. Mantenha `’` e aspas retas como estão no resto do código.
- **Não grave** números de cartão nem dados pessoais nos saves de teste.

## Testes

- `node tests/rodar.js` roda tudo e mostra um resumo (`-v` mostra a saída completa). Precisa só do Node.
- `tests/_carregar.js` carrega o jogo **como o navegador**: cada arquivo do `index.html`, na ordem, como script separado. Os testes usam um `document` falso e chamam `__('expr')` para ler ou chamar qualquer coisa global do jogo.
- Os arquivos `*.test.js` imprimem linhas `OK ...` e `FAIL ...`. Alguns mostram só informação (sem OK/FAIL): `fenix-pena`, `heranca-itens-dons` e `missoes-taxa-de-ofertas`. Testes de missões usam sorteio e podem variar o número de OK, mas não devem dar FAIL.
- Para testar uma coisa nova: copie o início de um teste existente (o `document` falso e a linha `require('./_carregar.js')();`) e escreva os `ok(condição, texto)`.

## Ferramentas (`tools/`)

- `python3 tools/gerar_readme.py` regenera do jogo (via `exportar-registro.js`) as tabelas do README a partir de "Habilidades especiais" até o fim. `--teste` só compara com o README atual.
- `python3 tools/gerar_codemap.py` regenera este arquivo.
- `python3 tools/checar_colisoes.py nome...` diz se os nomes já existem como global em algum arquivo.
- `node tools/exportar-registro.js <pasta>` grava `reg.json` e `aux.json` com o registro do jogo.

## Publicar (GitHub Pages)

Suba a pasta inteira (`index.html`, `css/`, `js/`, `data/`). `tests/` e `tools/` são só para desenvolvimento e podem ficar de fora.

## Lista completa de nomes

Todas as funções, tabelas e ações de cada arquivo estão em `CODEMAP-nomes.md` (gerado junto). Abra só quando precisar achar um nome.

