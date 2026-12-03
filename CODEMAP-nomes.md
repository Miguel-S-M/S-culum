# CODEMAP: nomes por arquivo

Gerado por tools/gerar_codemap.py. Veja o CODEMAP.md para o guia.

Lista automática: funções e variáveis globais definidas no início de linha, ações (`NA.`) e funções que o arquivo embrulha. Nomes que começam com `_` são cópias internas de embrulho e ficam de fora.

### `js/01-dados-estado.js`

- Funções: `lvl`, `nt`, `qok`, `qtx`, `useSk`, `foe`, `cbHtml`, `cbEnd`, `cbAct`, `ob`, `lm`, `af`, `fa`, `lo`, `gn`, `EV`, `oppEv`, `stf`, `initActs`, `selAct`, `setCat`, `renderActs`, `lordChk`, `wild0`, `jpool`, `ht`, `chance`, `rnd`, `ri`, `pk`, `msg`, `lg`, `byId`, `lv`, `pr`, `mk`, `newGame`, `cm`
- Variáveis e tabelas: `KEY`, `SP`, `JOBS`, `JT`, `TG`, `SK`, `BZ`, `AC`, `FOES`, `TI`, `RK`, `ORD`, `OPP`, `ACTS`, `CT`, `CR`, `JX`, `JEV`, `CL`, `S1`, `S`

### `js/02-semana.js`

- Funções: `step`

### `js/03-caminhos-combate-antigo.js`

- Funções: `alive`, `cbHtml`, `cbAct`, `MST`, `myPaths`, `pdm`, `pdf`, `pimp`, `rule`, `techQ`, `mkTech`, `foeN`, `pw`
- Variáveis e tabelas: `CP`, `PA`, `MSN`, `TQQ`, `NM`

### `js/04-economia-energias-expedicoes.js`

- Funções: `initActs`, `ec`, `atWar`, `pxm`, `livx`, `jw`, `rentc`, `foodc`, `npcCosts`, `harvest`, `ecoNotes`, `PX`, `jg`, `jx`, `hot`, `econ`, `renderEco`, `src`, `emax`, `ee`, `spend`, `erec`, `capR`, `renderTq`, `ruins`, `wild`, `infVal`, `infB`, `useInf`, `hasRa`, `giveRa`, `pdm`, `pdf`, `petp`, `petc`, `pimp`, `rare`
- Variáveis e tabelas: `DC`, `GJ`, `BG`, `SZN`, `AFN`, `FN`, `INF`, `LAWN`, `BMA`, `RA`, `PP`, `RR`

### `js/05-pessoas-heranca-cards.js`

- Funções: `kid`, `hrs`, `succ`, `rm`, `nm`, `gl`, `ng`, `newOp`, `npcStep`, `nlg`, `takeSides`, `jsc`, `jobPick`, `popCap`, `rtm`, `popb`, `ritb`, `im`, `mlabel`, `mundo`, `inherit`, `notaHtml`, `notable`, `stc`, `repHtml`, `report`, `cvPush`, `cvPeople`, `cvEvent`, `hh`, `icon`, `keff`, `pathFx`, `nextCard`, `showCards`, `allKeys`, `mkCard`, `chkNew`
- Variáveis e tabelas: `PLN`, `JF`, `STK`, `EI`, `cardQ`

### `js/06-painel-vida-npcs-eventos.js`

- Funções: `srow`, `stHtml`, `stTab`, `stat`, `kin`, `npcHelp`, `npcLoan`, `npcDebt`, `feud`, `npcNeeds`, `nsit`, `nplan`, `npcLife`, `newcomers`, `npcR`, `dispSide`, `dispMed`, `choose`, `pick`, `pj`, `draw`, `save`, `exp`, `imp`, `nw`, `auto`
- Variáveis e tabelas: `stab`, `EVS`

### `js/07-mundo-vivo.js`

- Funções: `W`, `bias`, `fnd`, `disc`, `imm`, `arrive`, `aliveN`, `av`, `snap`, `cons`, `genQ`, `crisis`, `tick`
- Variáveis e tabelas: `XP`, `RV`, `KG0`, `PL0`, `NACT`, `AV`, `QT`
- Ações (`NA.`): `travel`, `seek`, `diplo`, `talk`, `racea`
- Embrulha: `renderActs`, `chance`, `choose`, `step`, `draw`

### `js/08-passivas-reino-mapa.js`

- Funções: `mini`, `revM`, `ac`, `chkP`, `hum`, `exp1`, `newRk`, `adj`, `cap`, `mv`, `rkTick`, `rkc`, `rkm`
- Variáveis e tabelas: `MJ`, `MG`, `PS`, `RGN`
- Ações (`NA.`): `minij`, `master`, `seek`, `move`, `kcoup`, `kwar`
- Embrulha: `W`, `disc`, `mkTech`, `pdm`, `cbEnd`, `step`, `renderActs`, `draw`, `tick`

### `js/09-minigames-instituicoes-masmorras.js`

- Funções: `openGame`, `insL`, `insS`, `auSet`, `auOff`, `autoRes`, `sm6`, `grant`, `revD`, `dgFight`, `dgEnd`, `dgNext`
- Variáveis e tabelas: `GJOB`, `GK`, `INS`, `JOBG`, `PK`, `SPELLS`, `DN`, `EVX`
- Ações (`NA.`): `minij`, `master`, `found`, `teach`, `upins`, `invent`, `challenge`, `dungeon`
- Embrulha: `cbEnd`, `infVal`, `renderActs`, `step`, `draw`, `tick`, `openGame`, `pdm`, `disc`

### `js/10-casas-orfaos.js`

- Funções: `fxr`, `rdesc`, `eqv`, `giveRelic`, `giveTech`, `revH`, `hm`, `mkWard`, `growEv`, `m1`
- Variáveis e tabelas: `FD`, `FXT`, `EZ`
- Ações (`NA.`): `casa`, `orfao`
- Embrulha: `W`, `disc`, `pdm`, `cbEnd`, `renderActs`, `step`, `tick`, `draw`

### `js/11-combate-tela-cheia.js`

- Funções: `eln`, `modT`, `tgs`, `mon`, `hsh`, `drawSpr`, `fxp`, `dmgNum`, `cbDraw`, `moves`, `mvTip`, `cbUpd`, `cbo`, `cbHtml`, `hnb`, `hd`, `ustr`, `hmult`, `hmv`, `hwTick`, `rkh`, `rkut`
- Variáveis e tabelas: `TAGN`, `EL`, `ENT`, `DEF_EL`, `WP`, `FXE`, `SPR`, `CV`, `MGN`, `UT`, `UA`, `UEN`, `RS`, `HX`, `HD`
- Ações (`NA.`): `arma`, `torre`, `kwar`
- Embrulha: `draw`, `infVal`, `tick`

### `js/12-origens-subsistencia-edificios.js`

- Funções: `card`, `bw`, `revM`, `loseK`, `coupH`, `wAuto`
- Variáveis e tabelas: `RC`, `BLD`, `FREE`, `FEV`
- Ações (`NA.`): `quit`, `potion`, `pescar`, `cacar`, `plantar`, `edif`, `ensinar`, `buscar`, `master`, `travel`, `seek`, `dungeon`
- Embrulha: `lg`, `openGame`, `renderActs`, `step`, `newGame`, `cbEnd`, `tick`, `draw`

### `js/13-tecnicas-energias-eras.js`

- Funções: `aspEv`, `chr`, `kgWar`, `houseGrow`, `houseSplit`, `newKing`, `npcMaster`, `townGrow`, `wAuto`, `hyOk`, `hrank`, `hmis`, `eraI`
- Variáveis e tabelas: `CBB`, `ET`, `ASP`, `HY`, `HRN`, `ERA`
- Embrulha: `moves`, `pdm`, `cbAct`, `hm`, `tick`, `draw`, `cbEnd`, `cbUpd`

### `js/14-comercio-contratos.js`

- Funções: `isMerc`, `blv`, `rgx`, `dpx`, `destList`, `dest`, `exTar`, `exRisk`, `excap`, `regHtml`, `rgDrift`, `hist`, `histHtml`, `bestHtml`, `ctHtml`, `ctTick`, `ctDone`, `npcTrade`
- Variáveis e tabelas: `EXB`
- Ações (`NA.`): `treat`, `export`
- Embrulha: `econ`, `renderActs`, `rule`

### `js/15-heranca-dinastia.js`

- Funções: `lgShares`, `heirBtn`, `ldN`, `dbtN`, `dbtOk`, `achv`, `dynHtml`, `pc`, `lrate`, `lopts`, `wardsL`, `insB`, `bqOk`, `bqN`
- Variáveis e tabelas: `CR1`
- Ações (`NA.`): `will`, `loan`, `payloan`, `bequest`
- Embrulha: `succ`, `renderActs`, `tick`, `stat`

### `data/historias-missoes.js`

- Variáveis e tabelas: `MQ`, `ST`

### `js/16-missoes.js`

- Funções: `qopen`, `qdesc`, `qrel`, `qch`, `qnew`, `misHtml`, `qn`, `gkey`, `qk`, `gname`, `gmu`, `qtier`, `qwin`, `qlose`, `stg`, `endStory`, `qriv`
- Variáveis e tabelas: `HB`, `BD`
- Ações (`NA.`): `qacc`, `qrej`, `qdo`
- Embrulha: `renderActs`, `tick`, `stat`, `cbEnd`, `misHtml`, `draw`, `qwin`

### `data/registro-base.js`

- Variáveis e tabelas: `REG`, `MRW`, `SR`, `STG`, `GID`

### `js/17-recompensas-dons-tecnicas.js`

- Funções: `fxTxt`, `rollG`, `cn`, `cnu`, `owns`, `rwCard`, `give`, `tcl`, `tcUse`, `FXs`, `chkU`, `bornCards`, `rrow`, `tecHtml`, `itnHtml`, `wuc`
- Variáveis e tabelas: `RN`, `FXL`, `KL`, `HU`
- Embrulha: `mkCard`, `mk`, `newGame`, `succ`, `qwin`, `endStory`, `pdm`, `tick`, `stat`, `step`

### `data/ambiente-combate.js`

- Variáveis e tabelas: `OBJ`, `ENV`, `DL`, `TCM`

### `js/18-combate-tatico.js`

- Funções: `byd`, `isRg`, `liv`, `vis`, `shadow`, `burn`, `ensureField`, `hasFire`, `rgOf`, `dmgTo`, `killX`, `exec`, `sweep`, `killMain`, `eAct`, `defeat`, `phoenix`, `ePhase`, `doUt`
- Embrulha: `moves`, `mvTip`, `cbAct`, `cbEnd`, `cbDraw`, `cbUpd`

### `data/forja-reliquias.js`

- Funções: `addR`
- Variáveis e tabelas: `MATS`, `DROP`, `PETMAT`, `SETS`

### `data/consumiveis-mascotes.js`

- Variáveis e tabelas: `CSM`, `BOMB`, `PETM`

### `js/19-forja-pessoas-itens.js`

- Funções: `addMat`, `dropMat`, `stockPot`, `holds`, `wear`, `forgeOk`, `fq`, `matTxt`, `hasMat`, `spendMat`, `relRep`, `sexOf`, `npcAb`, `nThought`, `npcX`
- Variáveis e tabelas: `FAMJ`
- Ações (`NA.`): `fcraft`, `frep`, `fup`, `fbomb`
- Embrulha: `renderActs`, `tick`, `endStory`, `draw`

### `js/20-combate-interface.js`

- Funções: `catOf`, `cbTab`
- Variáveis e tabelas: `CATB`
- Embrulha: `moves`, `doUt`, `cbUpd`, `cbAct`, `cbEnd`, `killX`, `ensureField`

### `data/guerra-dados.js`

- Variáveis e tabelas: `WPS`, `WPEN`, `WPTS`, `WROLE`, `WEV`, `WCAL`, `WCALM`, `WENM`, `WLUTA`, `WSK`, `WMED`, `WCST`

### `js/21-eventos-mundiais.js`

- Funções: `wevAtivo`, `wmilNovo`, `wmil`, `wpais`, `wconv`, `wpen`, `wrole`, `wmodo`, `wpatente`, `wnpcs`, `wevStatus`, `wevInimigo`, `wevIniciar`, `wevTalvez`, `wevAvanca`, `wevFim`, `wevDesmobilizar`, `wevChamado`, `wevConvocacao`, `wevContrato`, `wevRequisicao`, `wevGoverno`, `wevAlistar`, `wevRecusar`, `wevExilio`, `wevPrender`, `wevCondecora`, `wevFinal`, `wevBarra`, `guerraHtml`
- Embrulha: `pdm`, `tick`, `av`, `renderActs`, `draw`, `stat`

### `js/22-guerra-campo.js`

- Funções: `wevEmGuerra`, `wcls`, `wevHonra`, `wevPromo`, `wevMedalhas`, `wevPergaminho`, `wevDesonra`, `wevPatria`, `wev0`, `wact`, `wchk`, `wCamp`, `wCmb`, `wApo`, `wCivil`, `wCalam`, `wFogueira`, `wPilhagem`, `wComando`, `wMissao`, `wluta`, `wevFimLuta`, `wd`, `wSkill`
- Embrulha: `ensureField`, `cbEnd`, `doUt`

### `data/metamorfo-dados.js`

- Variáveis e tabelas: `MMS`, `MMXP`, `MMLN`, `MMLIB`, `MMFER`, `MMSOC`, `MMLOJA`, `MMF`, `MMFU`, `MMQN`

### `js/23-metamorfo.js`

- Funções: `mmM`, `mmF`, `mmFormas`, `mmLv`, `mmFxTxt`, `mmMatch`, `mmEstado`, `mmXp`, `mmDespertar`, `mmAceitar`, `mmAprender`, `mmVinc`, `mmBloq`, `mmRestr`, `mmPerder`, `mmRetorno`, `mmTick`, `mmLeg`, `mmMaxGx`, `mmSet`, `mmReverter`, `mmNomeCur`, `mmCustom`, `mmFusaoCusto`, `mmFusao`, `mmMenuForma`, `mmMenuLista`, `mmMenuParte`, `mmQuimera`, `mmQuimeraFim`, `mmMenuDevorar`, `mmMenuComprar`, `mmMenuVinculo`, `mmMenuFundir`, `mact`, `mmBarra`, `mmHtml`
- Embrulha: `dropMat`, `av`, `tick`, `draw`, `stat`

### `js/24-metamorfo-combate.js`

- Funções: `mmFx`, `mmSkMove`, `mmMovesMenu`, `mmMenu`, `mmExec`, `mmTurno`
- Embrulha: `FXs`, `catOf`, `moves`, `doUt`, `ePhase`, `cbAct`, `cbEnd`

### `data/metamorfo-expansao.js`

- Variáveis e tabelas: `MMNEW`, `MMFUH`, `MMNS`, `MMGT`, `MMCP`, `MMSN`, `MMEST`, `MMHB`, `MMENV`, `MMX`, `MMEV`, `MMLEND`, `MMIN`, `MMSP`

### `js/25-metamorfo-biologia.js`

- Funções: `mmEstacao`, `mmWev`, `mmFam`, `mmRar`, `mmHabAtual`, `mmEvE`, `mmNome`, `mmEvFx`, `mmEvXp`, `mmAff`, `mmEvReq`, `mmEvProx`, `mmEvoluir`, `mmEvSugere`, `mmGeneTags`, `mmGenes`, `mmTemSin`, `mmSpec`, `mmEstab`, `mmAssin`, `mmPrevia`, `mmDescobre`, `mmSinFx`, `mmCaps`, `mmEco`, `mmPres`, `mmEcoCaca`, `mmAbund`, `mmEcoTick`, `mmEcoEvento`, `mmCondOk`, `mmCondTxt`, `mmRegistra`, `mmTentaForma`, `mmKill`, `mmMenuEstudar`, `mmPct`, `mmCompat`, `mmFicha`, `mmCatHtml`
- Variáveis e tabelas: `MMXT`, `MMRN`, `MMFAMN`
- Embrulha: `hum`, `mon`, `wevIniciar`, `wevFim`

### `js/26-metamorfo-instinto.js`

- Funções: `mmEsp`, `mmEspBase`, `mmIn`, `mmInstFx`, `mmFamAdd`, `mmDom`, `mmUsoSet`, `mmUsoSemana`, `mmUsoTurno`, `mmAffSkill`, `mmFerRate`, `mmNode`, `mmNodeCusto`, `mmNodeMotivo`, `mmMenuFoco`, `mmMenuEspec`, `mmFocoTick`, `mmComport`, `mmCede`, `mmMenuExplorar`, `mmExplora`, `mmRaro`, `mmLenda`, `mmSkMove3`, `mmMenuEnxerto`, `mmMenuEvoluir`, `mmMenuEcologia`
- Embrulha: `cbEnd`, `step`, `moves`, `mmBarra`, `mmHtml`, `stat`

### `js/99-inicio.js`

- (só instruções soltas)

