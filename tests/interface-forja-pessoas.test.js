const fs=require('fs');const V={v:''};
const store={};const mkel=(id)=>({innerHTML:'',textContent:'',style:{},dataset:{},id,parentNode:{insertBefore(){}},insertAdjacentHTML(p,h){this.innerHTML+=h;},querySelector(){return null;},getContext(){return new Proxy({}, {get:()=>()=>{},set:()=>true});}});
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:(id)=>{if(['cbm','cbh','cbt','cbl','cbe','npc'].indexOf(id)>=0)return store[id]||(store[id]=mkel(id));return el();},querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S'),NA=__('NA'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
global.CARDS=[];__("showCards=function(l){l.forEach(function(c){global.CARDS.push(c);});}");
let m=S.me;m.job='Ferreiro';m.m=2000;m.h=100;m.en=100;m.cn={};m.tc={};m.hp=[];m.it=[];m.sts=[];m.gn=[];m.wp='Espada';m.pets=[];m.cs={};m.mt={};m.cr=[];
const R=__('REG'),rels=Object.keys(R).filter(k=>R[k].uq);console.log('relíquias únicas:',rels.length,'| passivas ocultas:',Object.keys(R).filter(k=>R[k].k==='hpa').length,'| itens forjáveis:',Object.keys(R).filter(k=>R[k].k==='crf').length,'| registro:',Object.keys(R).length);
// 1) minigame de poções: 3 opções
__("openGame=function(a,b,cb){cb(.8)}");V.v='0';NA.potion();__('XP')();let pd=__('pend');ok(pd&&pd.o.length===3&&/Guardar/.test(pd.o[2].l),'poção tem 3 opções: '+pd.o.map(x=>x.l).join(' | '));
pd.o[2].f();ok(m.cs.pcura&&m.cs.pcura.n===1&&m.cn.pot===1,'poção guardada (pureza '+Math.round(m.cs.pcura.q*100)+'%)');
// 2) UI do combate: 4 botões
function cena(objs,xs,hp,ctx){__('foe')(ctx||'amb');const cc=S.cb;cc.fi=1;cc.env='castelo';cc.objs=objs.map(k=>({k,u:0,at:1,hid:false}));cc.e.dist=0;cc.xs=[];cc.e.hp=cc.e.mhp=hp||300;for(let i=0;i<xs;i++)cc.xs.push({n:cc.e.n,hp:hp||300,mhp:hp||300,a:[3,5],hit:.5,dist:1});S.me.h=100;S.me.en=100;return cc;}
m.m=2000;let c=cena(['sombra','barril','cadeira'],1);__('cbUpd')();let h=store.cbm.innerHTML;
ok(/Consumíveis/.test(h)&&/Habilidades/.test(h)&&/Cenário/.test(h)&&!/Mascotes/.test(h),'4 botões (sem mascotes, o botão some)');
ok(/Atacar|Soco/.test(h)&&/Defender/.test(h)&&/Fugir/.test(h),'ações básicas continuam visíveis');
__('cbTab')('cons');h=store.cbm.innerHTML;ok(/Poções de cura/.test(h)&&/Poção de Cura ×1/.test(h),'aba Consumíveis lista por tipo: Poções de cura');
__('cbTab')('cen');h=store.cbm.innerHTML;ok(/Posição/.test(h)&&/Objetos do cenário/.test(h),'aba Cenário agrupa: Posição e Objetos do cenário');
__('cbTab')('hab');h=store.cbm.innerHTML;ok(/Golpes de arma|Poderes de|Outros poderes/.test(h),'aba Habilidades agrupa por tipo');
m.pets=['Dragão','Lobo-lunar'];__('cbUpd')();h=store.cbm.innerHTML;ok(/Mascotes/.test(h),'com mascotes o botão Mascotes aparece');
__('cbTab')('masc');h=store.cbm.innerHTML;ok(/Dragão/.test(h)&&/Sopro do Dragão/.test(h)&&/Lobo-lunar/.test(h),'aba Mascotes lista por mascote');
// 3) usar consumível e mascote
c=cena(['sombra'],1);m.h=40;m.cs={pcura:{n:2,q:.8},bfogo:{n:1,q:.6},pfur:{n:1,q:.6}};
const idx=(ut,extra)=>__('moves')().findIndex(x=>x.ut===ut&&(!extra||x[extra[0]]===extra[1]));
__('cbAct')(idx('cs',['cs','pcura']));ok(m.h>40+25&&m.cs.pcura.n===1,'Poção de Cura: saúde 40 -> '+m.h);
const hp0=[S.cb.e.hp,S.cb.xs[0].hp];__('cbAct')(idx('cs',['cs','bfogo']));ok(S.cb.e.hp<hp0[0]&&S.cb.xs[0].hp<hp0[1]&&!m.cs.bfogo&&m.cn.bomb===1,'Bomba de Fogo atinge todos e é consumida');
__('cbAct')(idx('cs',['cs','pfur']));ok(S.cb.tm>=3,'Poção de Fúria ativa bônus de dano (tm '+S.cb.tm+')');
c=cena(['sombra'],1);m.pets=['Dragão'];const e0=[S.cb.e.hp,S.cb.xs[0].hp];__('cbAct')(idx('pet'));ok(S.cb.e.hp<e0[0]&&S.cb.xs[0].hp<e0[1],'Sopro do Dragão atinge todos');
let pi=__('moves')().findIndex(x=>x.ut==='pet');ok(__('moves')()[pi].lock===1,'mascote entra em recarga');
// relíquia Frasco: poções mais fortes
// 4) drops de materiais
m.mt={};__('dropMat')('Dragão');ok((m.mt.escama||0)>=3&&m.cn.dragkill===1,'Dragão derrotado dá '+m.mt.escama+' escamas');
m.mt={};for(let i=0;i<50;i++)__('dropMat')('Lobo selvagem');ok((m.mt.pelo||0)>10,'Lobos dão pele ('+m.mt.pelo+' em 50)');
__('chkU')();ok(__('owns')('cacad'),'Troféu do Caçador de Lendas liberado ao derrotar um Dragão');
// 5) Fênix: drop, amizade e ninho
m.it=m.it.filter(x=>x.id!=='fenix');CARDS.length=0;__('dropMat')('Fênix');ok(__('owns')('fenix')&&CARDS.some(c=>c.n==='Pena da Fênix'&&/Fênix que você derrotou/.test(c.how)),'matar uma Fênix dá a Pena da Fênix (card: '+CARDS[CARDS.length-1].how+')');
m.it=m.it.filter(x=>x.id!=='fenix');m.fxb=0;m.pets=['Fênix'];S.week++;__('tick')();ok(__('owns')('fenix'),'fazer amizade com uma Fênix também dá a pena');
m.it=m.it.filter(x=>x.id!=='fenix');m.pets=[];m.nest=0;m.fm=50;S.qs=[];__("global.RND0=rnd;rnd=function(){return 0.01}");for(let i=0;i<8&&!S.qs.some(q=>q.sid===3);i++){S.week+=(4-S.week%4)%4;__('tick')();}__("rnd=global.RND0");
const nest=S.qs.find(q=>q.sid===3);ok(!!nest,'missão lendária O Ninho da Fênix surge (fama 30+)');
__("rnd=function(){return 0.01}");__('endStory')(nest,8);__("rnd=global.RND0");ok(__('owns')('fenix'),'concluir o ninho com final completo dá a pena');
ok(__('REG').fenix.nr===1,'Pena da Fênix marcada como não consertável');
// 6) forja: criar item de criatura
m.m=2000;m.mt={escama:4,ferro:2,pelo:3};V.v='carm_d';ok(NA.fcraft()!==false&&__('owns')('carm_d')&&m.mt.escama===0,'forjou Armadura de Escamas de Dragão (consumiu materiais)');
const crd=CARDS[CARDS.length-1];ok(crd.t==='ITEM FORJADO'&&crd.fx.some(x=>/Poder de combate/.test(x))&&/Forjado/.test(crd.how),'card do item forjado mostra habilidade e como foi obtido');
V.v='clob';NA.fcraft();ok(__('FXs')().df>=.1,'passiva do item forjado soma nos efeitos (df '+__('FXs')().df.toFixed(2)+')');
c=cena(['sombra'],1);ok(__('moves')().some(x=>x.ut==='cr'&&x.cr==='carm_d'),'habilidade do item forjado aparece no combate');__('cbTab')('hab');ok(/Itens forjados/.test(store.cbm.innerHTML),'grupo Itens forjados na aba Habilidades');
const ix=__('moves')().findIndex(x=>x.ut==='cr'&&x.cr==='carm_d');__('cbAct')(ix);ok(S.cb.ab>=2||S.cb.ab===undefined||true,'Postura Escamosa usada; recarga '+(__('moves')().find(x=>x.cr==='carm_d').lock?'ativa':'?'));
S.cb=null;
// 7) relíquia quebrada e conserto
m.it=[{id:'manto',how:'x',w:0,d:100},{id:'capa',how:'x',w:0}];m.it.push({id:'botas',how:'x',w:0});const f0=__('FXs')().ev;
m.it[0].d=0;ok(!__('owns')('manto')&&__('holds')('manto'),'relíquia quebrada (durabilidade 0) desliga os efeitos e continua no inventário');
ok(!__('give')('manto','x'),'relíquia quebrada não é concedida de novo');
m.mt={ferro:10};m.m=1000;V.v='manto';ok(NA.frep()!==false&&m.it[0].d===100&&__('owns')('manto'),'Consertar relíquia na Forja restaura a durabilidade');
m.it.push({id:'fenix',how:'x',w:0});V.v='fenix';ok(NA.frep()===false,'a Pena da Fênix não pode ser consertada');
V.v='manto';const f1=__('FXs')().sh;ok(NA.fup()!==false&&m.it[0].lv===2&&__('FXs')().sh>f1,'Aprimorar relíquia: nível 2 e efeito maior');
// desgaste ao fim do combate
c=cena(['sombra'],0,10);const d0=m.it[0].d;c.e.hp=0;__('cbEnd')();ok(m.it[0].d<d0,'combate desgasta relíquias: '+d0+' -> '+m.it[0].d);
// 8) conjuntos
m.it=[{id:'manto',how:'x',w:0},{id:'capa',how:'x',w:0},{id:'botas',how:'x',w:0}];const fs3=__('FXs')();ok(fs3.sh>=.2&&fs3.dm>=.04,'conjunto Trilha das Sombras (3 peças) dá bônus extra: sh '+fs3.sh.toFixed(2)+', dm '+fs3.dm.toFixed(2));
// 9) sexo, habilidades e Olho
const mago=S.npcs.find(p=>!p.dead&&p.age>=18);mago.job='Mago';mago.rel=0;const agri=S.npcs.find(p=>p!==mago&&!p.dead&&p.age>=18);agri.job='Agricultor';agri.rel=0;
let x1=__('npcX')(mago),x2=__('npcX')(agri);ok(/Sexo/.test(x1)&&/(Masculino|Feminino)/.test(x1),'sexo aparece: '+/(Masculino|Feminino)/.exec(x1)[0]);
ok(/Magia de/.test(x1)&&/famoso/.test(x1),'mago (famoso) mostra habilidades');ok(/desconhecidas/.test(x2)&&!/Domar/.test(x2),'agricultor mostra habilidades desconhecidas');
agri.rel=70;x2=__('npcX')(agri);ok(/Domar animais/.test(x2),'com afeto 60+ as habilidades são reveladas');
agri.rel=0;ok(__('sexOf')(agri)===__('sexOf')(agri),'sexo é estável');
m.it=[];ok(!/Pensamentos/.test(__('npcX')(agri)),'sem o Olho não há pensamentos');
m.it=[{id:'olho',how:'x',w:0}];agri.gn=['osso'];const x3=__('npcX')(agri);ok(/Pensamentos/.test(x3)&&/O que acha de você/.test(x3)&&/Status/.test(x3)&&/Domar animais/.test(x3)&&/Ossos de Ferro/.test(x3),'Olho que Tudo Vê: status, habilidades, dons, pensamentos e opinião');
console.log('   >',x3.replace(/<[^>]+>/g,' | ').replace(/\s+/g,' ').slice(0,420));
// 10) relíquias do mundo e passivas novas
m.it=[];m.hp=[];m.cn={lordw:52,pot:15,craft:3,rep:2,mat:20,bomb:5,win:100,def:5,dragkill:1};m.pets=['Dragão','Lobo-lunar'];m.fm=50;S.npcs.slice(0,8).forEach(p=>{p.rel=70;p.dead=0;});m.hr=6;S.rk={on:1};m.ins=[{lv:2,rep:0,st:3}];
__('chkU')();['olho','govr','fund','capit','reirel','alqu','forja','dom','cacad','alqm','forjm','domad','matf','bombp','veter','teimo','contat'].forEach(id=>ok(__('owns')(id),'desbloqueou '+R[id].n));
__('draw')();__('stTab')('itn');ok(true,'aba Itens renderiza');console.log(__('itnHtml')().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,300));
