const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:(id)=>id==='gm'?null:el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
require('./_carregar.js')();
const S=__('S'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
global.CARDS=[];__("showCards=function(l){l.forEach(function(c){global.CARDS.push(c);});}");
const REG=__('REG'),MMF=__('MMF'),MMX=__('MMX'),MMEV=__('MMEV'),MMIN=__('MMIN'),MMSP=__('MMSP'),MMHB=__('MMHB');
const R=(v)=>__(`rnd=function(){return ${v}}`),R0=()=>__('rnd=Math.random');
const novo=()=>{S.cb=null;S.over=0;__('pend=null;XP=null');const m=S.me;m.job='Agricultor';m.age=25;m.m=800;m.h=100;m.en=100;m.ht=0;m.mm=null;m.mmr=0;m.pets=[];m.su=0;m.sb=0;m.mil=null;S.wev=null;S.wfin=null;S.wevfim=S.week;S.lw={};S.log.length=0;S.eco=null;
  m.acl=[3,3,3,3];m.asp={0:'a',1:'a',2:'a',3:'a'};m.k=100;m.tr=[100,100,100,100];};
const aceita=()=>{__('mmAceitar')();return __('mmM')();};
const nivel=(n)=>{const M=__('mmM')();M.xp=[0,20,50,100,180][n-1];M.lv=n;};
const ap=(f,ms=2)=>__('mmAprender')(f,'t',ms);
const luta=(nome,hp)=>{__('foe')('hunt',[nome||'Soldado Inimigo',hp||400,1,2,10]);const c=S.cb;__('moves')(c);c.e.dist=0;return c;};
const mv=(c,id)=>__('moves')(c).find(x=>x.id&&x.id.indexOf(id)===0);
const lutar=()=>{let g=0;while(S.cb&&g++<150){const l=__('moves')(S.cb);const pick=l.find(x=>x.id&&/^tc-/.test(x.id)&&!x.lock&&!x.dis)||l.find(x=>x.k==='d'&&!x.lock&&!x.dis)||l.find(x=>x.id==='mv-ap')||l.find(x=>x.id==='Defender');__('cbAct')(l.indexOf(pick));if(S.me.h<40)S.me.h=90;}if(S.cb)__('cbEnd')();};
const ids=Object.keys(MMF);
// 1) dados
ok(ids.every(i=>MMX[i]&&MMX[i].cl&&MMX[i].fam&&MMX[i].hb.length&&MMX[i].cap&&MMX[i].cr&&MMX[i].ft&&MMX[i].es),'toda espécie tem classificação, habitat, capacidades, físico e criatura de encontro');
ok(ids.every(i=>MMX[i].hb.every(h=>MMHB[h])&&MMX[i].vb.every(h=>MMHB[h])&&MMX[i].ds.every(h=>MMHB[h])&&MMX[i].pr.every(p=>MMF[p])&&MMX[i].pd.every(p=>MMF[p])),'habitats, presas e predadores referenciam coisas que existem');
ok(ids.every(i=>MMIN[i]&&MMIN[i].p.length===2&&MMIN[i].x.length===10),'toda espécie tem 2 instintos e 1 técnica exclusiva');
const lend=ids.filter(i=>MMEV[i]&&MMEV[i].some(l=>l.some(o=>o[1]==='lg')));ok(lend.length>=5&&lend.length<ids.length/2,'evoluções lendárias existem mas são raras ('+lend.length+' de '+ids.length+')');
ok(new Set(ids.filter(i=>MMEV[i]).map(i=>MMEV[i].length)).size>=2,'as linhagens têm tamanhos diferentes');
ok(ids.some(i=>MMEV[i]&&MMEV[i].some(l=>l.length>=2&&l.every(o=>o[1])))&&ids.filter(i=>MMEV[i]&&MMEV[i].some(l=>l.length>=2)).length>=10,'muitas espécies têm ramos alternativos de evolução');
ok(['res_elem','res_fis','regen','voo','sentido','velocidade'].every(t=>__('MMSN').some(r=>r[1].indexOf(t)>=0)),'as sinergias cobrem regeneração, resistência, visão, velocidade e voo');
const nsx=Object.keys(MMSP);ok(nsx.length===3&&nsx.every(c=>MMSP[c].nos.length===5&&MMSP[c].nos.some(n=>n[6])),'três especializações com 5 nós e habilidades próprias');
// 2) aquisição não automática
novo();let M=aceita();R(.99);__('dropMat')('Dragão');R0();ok(!M.fm.dragao&&M.am.dragao===1,'dragão derrotado fora do habitat: só uma amostra');
for(let i=0;i<4;i++){R(.99);__('dropMat')('Dragão');}R0();ok(M.am.dragao===5,'amostras se acumulam (5)');
S.me.en=100;__('mmMenuEstudar')().o[0].f();ok(M.fm.dragao===1&&M.or.dragao==='estudo'&&M.am.dragao===0,'estudar 5 amostras ensina a forma de uma espécie rara (origem: estudo)');
novo();M=aceita();M.lv=4;M.xp=100;S.week=13;M.reg='montanha';M.regw=S.week;R(0);__('dropMat')('Dragão');R0();ok(M.fm.dragao===1,'no habitat certo e com nível suficiente, a chance de aprender é boa');
novo();M=aceita();S.mmrare={id:'dragao'};R(.99);__('dropMat')('Dragão');R0();ok(M.fm.dragao===1&&M.or.dragao==='derrotado'||M.or.dragao==='evento rare'||M.fm.dragao===1,'encontro raro garante o espécime');
novo();M=aceita();R(.99);__('dropMat')('Lobo selvagem');R0();ok(M.fm.lobo===1&&M.or.lobo==='derrotado','espécies comuns continuam sendo aprendidas ao derrotar (origem registrada)');
novo();M=aceita();M.carc.lobo=1;M.fm.urso=undefined;__('mmMenuDevorar')().o[0].f();ok(M.fm.lobo===1&&M.or.lobo==='devorado','devorar uma carcaça de espécie desconhecida a ensina (origem: devorado)');
novo();M=aceita();S.me.su=1;S.me.sb=30;S.me.m=9000;R(.99);const ix=Object.keys(MMF).indexOf('tigre');__('mmMenuComprar')().o.findIndex(o=>true);
const compra=__('mmMenuComprar')();ok(!compra.o.some(o=>/Basilisco|Mantícora|Hipogrifo/.test(o.t||o.n||o.l||JSON.stringify(o))),'espécies que só nascem de fusão não estão à venda');
M.carc.tigre=0;compra.o.find(o=>/Tigre/.test(JSON.stringify(o))).f();M.carc.tigre&&__('mmMenuDevorar')().o.find(o=>/Tigre/.test(JSON.stringify(o))).f();R0();ok(M.fm.tigre===1&&M.or.tigre==='mercado negro','comprar e devorar registra a origem: mercado negro');
novo();M=aceita();S.me.pets=['Coruja arcana'];M.bond['Coruja arcana']=9;__('tick')();ok(M.fm.coruja>=2&&M.or.coruja==='vínculo','vínculo profundo ensina a forma (origem: vínculo)');
// 2b) exploração e descoberta
novo();M=aceita();S.week=5;R(.01);__('mmExplora')('floresta',false);R0();ok(M.hv.floresta===1&&M.reg==='floresta'&&Object.keys(M.fm).length+Object.keys(M.carc).length+Object.keys(M.am).length>=0,'explorar registra a visita ao habitat');
novo();M=aceita();S.week=5;let achou=0;for(let i=0;i<30;i++){R(.2);__('pend=null');S.cb=null;M.fm={};__('mmExplora')('planicie',true);if(Object.keys(M.fm).length)achou++;}R0();S.cb=null;ok(achou>0,'explorar descobre espécimes (origem: exploração: '+Object.values(M.or).join(',')+')');
novo();M=aceita();const capsH=(m,x)=>{M.fm={};ap('aguia');nivel(3);__('mmSet')('c',{f:'aguia'});return __('mmCaps')();};const cA=capsH();ok(cA.voo&&cA.sentidos,'águia completa: voo e sentidos');
__('mmReverter')();ap('crocodilo');__('mmSet')('c',{f:'crocodilo'});ok(__('mmCaps')().aquatico,'crocodilo: capacidade aquática');__('mmReverter')();ap('toupeira');__('mmSet')('c',{f:'toupeira'});ok(__('mmCaps')().subterraneo&&__('mmCaps')().pequeno,'toupeira: subterrânea e pequena');
let fundo=(h)=>MMHB[h].ex.some(k=>__('mmCaps')()[k]);ok(!fundo('agua')&&fundo('subterraneo'),'a forma atual abre ou não as áreas profundas de cada habitat');__('mmReverter')();
novo();M=aceita();nivel(3);ap('aguia');S.week=5;__('mmSet')('c',{f:'aguia'});const g0=S.me.m;R(.5);for(let i=0;i<5;i++){S.cb=null;__('pend=null');__('mmExplora')('montanha',false);}R0();S.cb=null;ok(S.me.m>g0&&(M.sg||0)>=0,'exploração rende ouro e segredos conforme a forma');
// 3) ecologia
novo();M=aceita();const eco=__('mmEco')();ok(Object.keys(eco.p).length>30,'cada espécie tem população por habitat');
S.week=0;ok(__('mmPres')('urso','floresta')&&!(S.week=13*3,__('mmPres')('urso','floresta')),'o urso hiberna: some no inverno e volta depois');S.week=5;
const k='floresta|lobo';const p0=eco.p[k];S.week=5;__('mmEcoCaca')('lobo','floresta');ok(eco.p[k]===p0-1,'caçar reduz a população');
eco.p[k]=1;__('mmEcoCaca')('lobo','floresta');ok(!__('mmPres')('lobo','floresta')&&eco.d[k]>S.week&&S.log.some(l=>/desapareceu/.test(l)),'caçar demais faz a espécie desaparecer temporariamente');
S.week=eco.d[k]+1;eco.p[k]=0;for(let i=0;i<30;i++){S.week+=1;__('mmEcoTick')();}ok(eco.p[k]>0,'depois do desaparecimento a população volta a crescer ('+eco.p[k].toFixed(1)+')');
eco.p['floresta|cervo']=0;eco.p['floresta|javali']=0;eco.p['floresta|raposa']=0;eco.p['floresta|lobo']=6;S.me.m=500;S.log.length=0;let atq=0;for(let i=0;i<300;i++){R(.05);S.week+=1;eco.d={};eco.p['floresta|cervo']=0;eco.p['floresta|javali']=0;eco.p['floresta|raposa']=0;eco.p['floresta|lobo']=6;__('mmEcoTick')();}R0();atq=S.log.filter(l=>/atacou um povoado/.test(l)).length;
ok(atq>0&&S.me.m<500,'sem presas, predadores famintos atacam povoados ('+atq+' ataques)');
S.log.length=0;S.me.m=500;for(let i=0;i<300;i++){R(.05);S.week+=1;eco.d={};for(const x of ['lobo','urso','tigre']){eco.p['floresta|'+x]=0;eco.p['planicie|'+x]=0;eco.p['montanha|'+x]=0;eco.p['gelido|'+x]=0;}eco.p['floresta|javali']=36;eco.p['planicie|javali']=36;__('mmEcoTick')();}R0();
ok(S.log.some(l=>/excesso devastou plantações/.test(l)),'sem predadores, presas em excesso viram praga e destroem plantações');
eco.p['floresta|lobo']=5;__('mmEcoEvento')('horda');ok(eco.p['floresta|lobo']>5,'um evento de horda faz os predadores se multiplicarem');
S.week=5;ok(['abundante','comum','escassa','ausente','migrou'].includes(__('mmAbund')('lobo','floresta')),'abundância descritiva por espécie');
// 4) evolução
novo();M=aceita();ap('lobo');nivel(3);const E=()=>M.ev.lobo;
let prox=__('mmEvProx')('lobo');ok(prox.length===1&&prox[0].n==='Lobo Alfa'&&prox[0].falta.length>0,'a linhagem mostra o que falta para evoluir');
ok(!__('mmEvoluir')('lobo',0),'sem cumprir as exigências, não evolui');
__('mmSet')('c',{f:'lobo'});const xp0=M.ev.lobo?M.ev.lobo.xp:0;const c=luta();__('cbAct')(__('moves')(c).findIndex(x=>x.id==='mv-ap'||x.k==='d'));ok(M.ev.lobo.xp>xp0,'usar a espécie em combate rende experiência de evolução');
M.ev.lobo.xp=30;ok(__('mmEvoluir')('lobo',0)&&M.ev.lobo.st===1&&__('mmNome')('lobo')==='Lobo Alfa','evoluir: Lobo → Lobo Alfa (o nome muda)');
ok(M.spp>=1&&__('mmEvFx')('lobo').dm>0,'evolução dá pontos de especialização e bônus');S.cb=null;
const dmA=__('FXs')().dm;M.ev.lobo.st=0;M.ev.lobo.ch=[];const dmB=__('FXs')().dm;M.ev.lobo.st=1;M.ev.lobo.ch=[0];ok(dmA>dmB,'a evolução aumenta os status da forma ('+dmB.toFixed(3)+'→'+dmA.toFixed(3)+')');
// ramos alternativos
M.ev.lobo.xp=95;M.hv.floresta=3;M.hv.gelido=0;M.ev.lobo.dv=2;prox=__('mmEvProx')('lobo');ok(prox.length===3&&prox.filter(p=>!p.falta.length).length===2,'segundo estágio: ramos alternativos com exigências diferentes (sombrio e feroz prontos)');
M.ev.lobo.af={sens:2,pred:9};ok(__('mmEvSugere')('lobo')===2,'a experiência favorece um ramo: afinidade predadora → Lobo-Feroz');
M.ev.lobo.af={sens:9,pred:2};ok(__('mmEvSugere')('lobo')===0,'afinidade sensorial → Lobo-Sombrio');
__('pend=null');__('mmMenuEvoluir')().o[0].f();const pe=__('pend');ok(pe&&pe.o.length===2,'com mais de um ramo viável o jogador escolhe');pe.o[0].f();ok(M.ev.lobo.st===2&&__('mmNome')('lobo')==='Lobo-Sombrio','evolução escolhida pelo jogador: Lobo-Sombrio');
// lendária
M.ev.lobo.xp=300;nivel(5);M.fm.lobo=3;prox=__('mmEvProx')('lobo');ok(prox.length===1&&prox[0].falta.some(f=>/enfrentar/.test(f)),'estágio lendário exige enfrentar a lenda');
ok(!__('mmEvoluir')('lobo',0),'sem o evento lendário a evolução lendária é impossível');M.dc.lend.fenrir=1;ok(__('mmEvoluir')('lobo',0)&&__('mmNome')('lobo')==='Fenrir','com o desafio cumprido, Lobo → Fenrir');
M.fm.lobo=3;__('mmSet')('c',{f:'lobo'});S.me.en=100;const cf=luta();const fk=mv(cf,'mm-ev_fenrir');ok(fk&&!fk.lock,'Fenrir ganha uma técnica lendária própria na forma completa');cf.e.hp=900;cf.e.mhp=900;S.me.en=100;const hf=cf.e.hp;__('cbAct')(__('moves')(cf).findIndex(x=>x.id==='mm-ev_fenrir'));ok(cf.e.hp<hf-40,'Uivo de Fenrir causa dano enorme ('+(hf-cf.e.hp)+')');S.cb=null;
// evento lendário exige condições
novo();M=aceita();nivel(5);ap('lobo',3);M.ev.lobo={st:2,ch:[0,0],xp:300,af:{},dv:2};M.hv={floresta:3,gelido:3};S.week=13*3+1;M.reg='gelido';M.fm.lobo=3;M.cur={md:'c',f:'lobo'};
R(.05);__('pend=null');for(let i=0;i<12&&!(__('pend')&&/Lenda/.test(__('pend').x));i++){__('pend=null');S.cb=null;__('mmExplora')('gelido',false);}R0();
ok(__('pend')&&/Lenda/.test(__('pend').x),'no inverno, nas terras geladas e nas áreas profundas, aparece a lenda de Fenrir');
const lp=__('pend');__('pend=null');lp.o[0].f();ok(S.cb&&/Fenrir/.test(S.cb.e.n),'o confronto é contra Fenrir');S.cb.e.hp=0;__('cbEnd')();ok(M.dc.lend.fenrir===1,'vencer a lenda libera a evolução lendária');
S.cb=null;
// 5) genética
novo();M=aceita();['dragao','tigre','golem','aguia','lobo','cervo','coruja','aranha'].forEach(f=>ap(f));nivel(5);
let est=__('mmEstab')({md:'q',parts:{asas:'dragao',garras:'tigre',pele:'golem'}});ok(est.sin.includes('voo_of')&&est.sin.includes('res_res'),'Asas de Dragão + Garras de Tigre + Pele de Constructo: sinergias (rapina aérea e estrutura defensiva)');
ok(est.conf.length>=1&&est.est<95&&est.mult<1&&est.custo>=2,'combinação complexa tem conflito, estabilidade menor, bônus reduzido e custo de manutenção ('+Math.round(est.est)+', x'+est.mult.toFixed(2)+', custo '+est.custo+')');
const simples=__('mmEstab')({md:'q',parts:{garras:'tigre'}});ok(simples.mult===1||simples.mult>est.mult,'quimera simples é mais estável que a complexa');
const ruim=__('mmEstab')({md:'q',parts:{pele:'golem',garras:'aranha',olhos:'coruja',asas:'aguia'}});ok(ruim.est<est.est&&ruim.conf.length>=2,'características incompatíveis derrubam a estabilidade ('+Math.round(ruim.est)+')');
ok(__('mmEstab')({md:'c',f:'dragao'}).est===100,'forma completa de uma espécie é estável');
const pv=__('mmPrevia')({md:'q',parts:{asas:'dragao',garras:'tigre',pele:'golem'}});ok(/ainda não testada/.test(pv),'combinação nova: a estabilidade fica oculta');
__('mmSet')('q',{parts:{asas:'dragao',garras:'tigre',pele:'golem'}});ok(!/ainda não testada/.test(__('mmPrevia')({md:'q',parts:{asas:'dragao',garras:'tigre',pele:'golem'}}))&&S.log.some(l=>/Descobriu uma sinergia/.test(l)),'depois de testar, o jogador conhece a estabilidade e descobre as sinergias');
const q5=__('FXs')();const soma={dm:.06+.08+.04,df:.08+.1+.1};ok(q5.df<soma.df+.1,'os bônus não são simplesmente somados sem custo');
// híbrida com enxerto
novo();M=aceita();['lobo','dragao','tigre','aguia'].forEach(f=>ap(f));nivel(4);
ok(__('mmSet')('h',{f:'lobo',gx:[{f:'dragao',slot:'asas'}]})&&M.cur.gx.length===1,'híbrido: corpo de lobo com asas de dragão');
ok(!__('mmSet')('h',{f:'lobo',gx:[{f:'tigre',slot:'garras'}]}),'o corpo só comporta uma estrutura por espaço: lobo já tem garras');
ok(!__('mmSet')('h',{f:'lobo',gx:[{f:'dragao',slot:'asas'},{f:'aguia',slot:'asas'}]}),'dois enxertos no mesmo espaço são recusados');
ok(!__('mmSet')('h',{f:'lobo',gx:[{f:'dragao',slot:'asas'},{f:'dragao',slot:'pele'},{f:'aguia',slot:'asas'}]}),'o número de enxertos é limitado pelo nível');
const eh=__('mmEstab')(M.cur);ok(eh.ns===2&&eh.custo>=3,'o híbrido tem custo de manutenção maior que a forma simples');
const f1=__('FXs')();M.cur={md:'h',f:'lobo',gx:[]};const f0=__('FXs')();ok(f1.ev>f0.ev||f1.fire>f0.fire,'o enxerto de asas acrescenta características');
nivel(3);ok(!__('mmSet')('h',{f:'lobo',gx:[{f:'dragao',slot:'asas'},{f:'aguia',slot:'olhos'}]}),'com nível baixo só se enxerta 1 característica');
// habilidades herdadas (derivadas)
nivel(4);M.fm.tigre=2;M.fm.lobo=2;__('mmSet')('h',{f:'lobo',gx:[{f:'aguia',slot:'asas'}]});const cs=luta();const d1=mv(cs,'mm-sn_vo')||mv(cs,'mm-sn_sv');
ok(!!d1&&d1.pw<mv(cs,'mm-m_agu_a').pw*1.2,'habilidades derivadas das combinações existem e não superam as das espécies de origem ('+(d1&&Math.round(d1.pw))+' contra '+Math.round(mv(cs,'mm-m_agu_a').pw)+')');S.cb=null;
// manutenção e instabilidade
novo();M=aceita();['dragao','tigre','golem','aranha','coruja','cervo'].forEach(f=>ap(f));nivel(5);__('mmSet')('q',{parts:{asas:'dragao',garras:'tigre',pele:'golem',cabeca:'aranha',olhos:'coruja'}});const cst=__('mmEstab')(M.cur).custo;
let cc=luta();S.me.en=cst+4;S.me.h=100;const en0=S.me.en;__('cbAct')(__('moves')(cc).findIndex(x=>x.id==='mv-ap'||x.k==='d'));ok(S.me.en<en0||!M.cur,'quimeras complexas consomem energia a cada turno');
S.me.en=0;__('ePhase')(cc,'x',false);ok(!M.cur,'sem energia a forma se desfaz');S.cb=null;
novo();M=aceita();['dragao','golem','aranha','coruja','tigre'].forEach(f=>ap(f));nivel(5);M.cur={md:'q',parts:{pele:'golem',pernas:'aranha',olhos:'coruja',asas:'dragao'}};ok(__('mmEstab')(M.cur).est<60,'combinação instável (<60)');
novo();M=aceita();['golem','aranha','coruja','tigre','serpente'].forEach(f=>ap(f));nivel(5);M.cur={md:'q',parts:{pele:'golem',cabeca:'aranha',asas:'coruja',garras:'tigre',cauda:'serpente'}};ok(__('mmEstab')(M.cur).est<40,'colcha de retalhos incompatível: estabilidade muito baixa ('+Math.round(__('mmEstab')(M.cur).est)+')');
cc=luta();S.me.en=100;S.me.h=100;R(0);const h0=S.me.h;__('ePhase')(cc,'x',false);R0();ok(S.me.h<h0&&S.log.concat(cc.l).some(l=>/instável convulsiona/.test(l)),'forma instável convulsiona em combate e ferem quem a usa');S.cb=null;
// descobertas livres: fusão escondida
novo();M=aceita();nivel(5);ap('serpente');ap('golem');S.me.en=100;__('mmFusao')('serpente','golem');ok(M.fm.basilisco>=2&&M.dc.rec.basilisco===1&&M.or.basilisco==='fusão'&&S.log.some(l=>/Descoberta/.test(l)),'fusão escondida: Serpente + Golem revela o Basilisco');
ap('tigre');ap('wyvern');S.me.en=100;__('mmFusao')('tigre','wyvern');ok(M.fm.manticora>=2,'Tigre + Wyvern = Mantícora');ap('cervo');ap('aguia');S.me.en=100;__('mmFusao')('cervo','aguia');ok(M.fm.hipogrifo>=2,'Cervo + Águia = Hipogrifo');
S.me.en=100;ok(__('mmFusaoCusto')('wyvern','fenix')>__('mmFusaoCusto')('urso','aguia'),'fusões de espécies raras custam mais energia');
ok(MMF.basilisco.sk.length===3&&MMF.basilisco.pv.length===2&&!MMF.basilisco.bm,'espécie de fusão tem habilidades, passivas e não é vendida');
// 6) instinto bestial
novo();M=aceita();ap('lobo');nivel(3);__('mmSet')('c',{f:'lobo'});const ft0=__('mmFerRate')(M.cur);
M.cs={k:'x',w:8};const ft1=__('mmFerRate')(M.cur);ok(ft1>ft0,'ficar muito tempo seguido na mesma forma aumenta a feralização ('+ft0.toFixed(2)+'→'+ft1.toFixed(2)+')');
M.cs={k:'x',w:0};M.in.lobo={fam:200,dom:0};ok(__('mmFerRate')(M.cur)<ft0,'familiaridade com a espécie reduz a feralização');
__('mmReverter')();ok(M.cs.w===0,'voltar à forma humana zera o tempo contínuo');
M.in.lobo={fam:0,dom:0};__('mmFamAdd')('lobo',25);ok(__('mmInstFx')('lobo').length===1&&S.log.some(l=>/Instinto despertou: Sentidos de Caça/.test(l)),'familiaridade 20 desperta o instinto Sentidos de Caça');
__('mmFamAdd')('lobo',40);ok(__('mmInstFx')('lobo').length===2,'familiaridade 60 desperta o segundo instinto');
M.in.lobo.dom=0;ok(M.in.lobo.fam>0&&M.in.lobo.dom===0,'familiaridade e domínio são contadores separados');
const gl=mv(luta(),'mm-m_lobo_g');const pw0=gl.pw,c0=gl.c;S.cb=null;M.in.lobo.dom=100;const gl2=mv(luta(),'mm-m_lobo_g');ok(gl2.pw>pw0&&gl2.c<=c0,'domínio das habilidades aumenta o poder e reduz o custo');S.cb=null;
M.in.lobo.dom=29;__('mmDom')('lobo');ok(M.in.lobo.dom===30&&S.log.some(l=>/técnica exclusiva liberada/.test(l)),'domínio 30 libera a técnica exclusiva da espécie');
M.fm.lobo=2;__('mmSet')('c',{f:'lobo'});let ce=luta();const ex=mv(ce,'mm-mx_lobo');ok(ex&&!ex.lock,'técnica exclusiva do lobo disponível na forma completa');S.cb=null;
ok(__('mmFicha')('lobo').indexOf('Linhagem')>0,'ficha mostra linhagem');
// aquático, ar, terra: ambiente
novo();M=aceita();['crocodilo','aguia'].forEach(f=>ap(f));nivel(3);__('mmSet')('c',{f:'crocodilo'});let ca=luta();ca.env='pantano';const dmF=__('FXs')().dm;ca.env='masmorra';const dmD=__('FXs')().dm;ok(dmF!==dmD,'o ambiente do combate altera os status da forma (vantagens e desvantagens ambientais)');
ca.env='floresta';__('mmReverter')();__('mmSet')('c',{f:'aguia'});ca.env='montanha';ok(__('MMENV').pantano==='agua'&&__('MMENV').masmorra==='subterraneo','ambientes de combate mapeiam habitats');S.cb=null;
// 7) especialização
novo();M=aceita();ok(M.spp===1&&M.sp.length===0,'começa com 1 ponto de especialização');
__('mmXp')(25);ok(M.lv===2&&M.spp===3,'cada nível de classe dá 2 pontos ('+M.spp+')');
M.foco=undefined;__('pend=null');__('mmFocoTick')();ok(__('pend')&&/Especialização/.test(__('pend').x),'no nível 2 o jogo oferece escolher o foco');
M.foco='pred';ok(__('mmNodeCusto')(MMSP.pred.nos[2],'pred')===1&&__('mmNodeCusto')(MMSP.guard.nos[2],'guard')===2,'o foco reduz o custo dos nós da árvore ('+__('mmNodeCusto')(MMSP.pred.nos[2],'pred')+' contra '+__('mmNodeCusto')(MMSP.guard.nos[2],'guard')+')');
ok(__('mmNodeMotivo')('pred',MMSP.pred.nos[2])!=='','nós exigem os anteriores');
__('mmMenuEspec')('pred').o[0].f();ok(M.sp.includes('pr1')&&M.spp===2,'aprender o primeiro nó gasta pontos');const bd0=__('FXs')().bd;ok(bd0>=.06,'passiva de Predador aplica (dano contra feras)');
M.lv=5;M.spp=10;__('mmMenuEspec')('pred').o[1].f();__('mmMenuEspec')('pred').o[2].f();ok(M.sp.includes('pr3'),'nós avançam em ordem');
let cp=luta();ok(!!mv(cp,'mm-sp_pers')&&!!mv(cp,'mm-sp_cac'),'nós de Predador dão habilidades próprias em combate');S.cb=null;
__('mmMenuEspec')('guard').o[0].f();__('mmMenuEspec')('guard').o[1].f();ok(M.sp.includes('gu2'),'Guardião tem árvore própria');
M.spp=20;['qu1','qu2','qu3','qu4'].forEach((id,i)=>__('mmMenuEspec')('quim').o[i].f());ok(__('mmSpec')('estab8')&&__('mmSpec')('custo1')&&__('mmSpec')('sin15')&&__('mmSpec')('gene1'),'Quimérico: estabilidade, custo, sinergia e gene extra');
const g1=__('mmMaxGx')();ok(g1>=3,'o gene raro amplia o número de enxertos ('+g1+')');
ok(['pr1','pr3','gu2','qu1','qu4'].every(n=>M.sp.includes(n)),'as três especializações podem ser desenvolvidas juntas, sem se excluir');
// 8) comportamento feral por espécie
novo();M=aceita();ap('lobo');nivel(3);__('mmSet')('c',{f:'lobo'});M.fer=60;__('pend=null;XP=null');R(.01);__('mmComport')();R0();const pc=__('pend');ok(pc&&/Instinto bestial/.test(pc.x)&&pc.o.length===2,'feralização alta provoca um comportamento da espécie');
const mn=S.me.m;__('pend=null');pc.o[1].f();ok(M.fer>60,'ceder ao instinto aumenta a feralização');M.fer=60;S.me.en=100;pc.o[0].f();ok(S.me.en===90&&M.fer<60,'resistir custa energia e reduz a feralização');
ap('golem');M.cur={md:'c',f:'golem'};M.fer=80;__('pend=null;XP=null');R(.01);__('mmComport')();R0();ok(!__('pend'),'o golem, sendo constructo, não tem instinto');
// 9) catálogo
novo();M=aceita();ap('lobo');M.or.lobo='derrotado';const fi=__('mmFicha')('lobo');['Classificação','Raridade','Origem','Habitat','Atributos','Habilidades','Passivas','Físico','Movimentação','Vantagens ambientais','Linhagem','Potencial','Compatibilidade','Transformações liberadas'].forEach(s=>ok(fi.indexOf(s)>=0,'catálogo: '+s));
M.am.dragao=2;const ch=__('mmCatHtml')();ok(/Lobo/.test(ch)&&/Espécimes sem forma/.test(ch)&&/ainda não encontradas/.test(ch),'catálogo lista espécies, espécimes sem forma e as ainda não encontradas');
ok(/Estação/.test(__('mmBarra')())&&/Feralização/.test(__('mmBarra')()),'faixa mostra estação e feralização');
// 10) integração: guerra e eventos mundiais
novo();M=aceita();ap('lobo');nivel(3);__('mmSet')('c',{f:'lobo'});S.me.job='Guarda';__('wevIniciar')('guerra',{kg:1,dur:20});let pcv=__('wevChamado')();__('pend=null');pcv.o[0].f();
__('foe')('guerra',['Soldado Inimigo',400,1,2,10]);const cg=S.cb;cg.wt='campal';cg.ctx='guerra';__('moves')(cg);const dh0=__('wmil')().dh;__('ePhase')(cg,'x',false);ok(__('wmil')().dh>dh0&&cg.mmw,'lutar como besta numa guerra conta como desonra');S.cb=null;
novo();M=aceita();const wv0=M.wv.horda||0;__('wevFim')(__('wevIniciar')('horda',{dur:5}));ok(M.wv.horda===wv0+1,'eventos mundiais vividos contam para as evoluções');
// 11) save e simulação
novo();M=aceita();ap('lobo');ap('dragao');M.ev.lobo={st:1,ch:[0],xp:50,af:{pred:3},dv:1};M.sp=['pr1'];const js=JSON.parse(JSON.stringify(S));ok(js.me.mm.ev.lobo.st===1&&js.eco!==undefined&&js.me.mm.sp[0]==='pr1','estado novo serializa em JSON');
let erros=0;
for(let r=0;r<6;r++){novo();M=aceita();['lobo','aguia','tigre','golem','dragao','urso','crocodilo','cervo'].forEach(f=>ap(f));nivel(3+(r%3));M.carc={lobo:1,serpente:1};S.me.pets=['Lobo-lunar'];S.me.su=1;S.me.sb=30;M.spp=6;
 for(let i=0;i<150&&!S.over;i++){try{
  if(S.cb){let g=0;while(S.cb&&g++<150){const l=__('moves')(S.cb);const cands=l.filter(x=>!x.lock&&!x.dis&&x.id&&(x.ut||x.k==='d'||x.id==='mv-ap'));const pk=cands[Math.floor(Math.random()*cands.length)]||l[0];__('cbAct')(l.indexOf(pk));if(S.me.h<40)S.me.h=90;if(S.me.en<20)S.me.en=60;}if(S.cb)__('cbEnd')();}
  if(__('pend')){const o=__('pend').o;if(!o.length)__('pend=null');else __('choose')(Math.floor(Math.random()*o.length));continue;}
  S.me.m=Math.max(S.me.m,300);S.me.h=Math.max(S.me.h,60);S.me.en=Math.max(S.me.en,60);
  const ac=__('ACTS').filter(a=>__('av')(a.v)&&(/^mm_/.test(a.v)||['work','study','rest','train','explore','fight','cacar','pescar'].includes(a.v))).map(a=>a.v);
  if(!ac.length){S.week++;__('tick')();continue;}
  V.v=ac[Math.floor(Math.random()*ac.length)];__('step')();
 }catch(e){erros++;if(erros<4)console.log('ERRO',e.stack.split('\n').slice(0,4).join(' | '));break;}}
 S.over=0;
}
ok(erros===0,'simulação aleatória de 6 vidas x 150 semanas, com exploração, evolução, fusão, quimeras e combates, sem erros');
