const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
global.CARDS=[];__("showCards=function(l){l.forEach(function(c){global.CARDS.push(c);});}");
let m=S.me;m.job='Guarda';m.m=700;m.h=100;m.en=100;m.cn={};m.tc={};m.hp=[];m.it=[];m.sts=[];m.gn=[];m.wp='Espada';
const R=__('REG');const rels=['manto','botas','escudo','carr','merc','tempest','magma','lant','calice','duelo','elmo','bussrei'];console.log('relíquias únicas:',rels.length,'| total registro:',Object.keys(R).length);
// 1) desbloqueios de relíquias por feitos
m.ps=['somb'];m.cn.stp=15;m.cn.flee=8;m.tc.salto={u:0,w:0};m.cn.rgwin=5;m.kh=25;m.biz=[{t:'Ferraria'},{t:'Loja'},{t:'Padaria'},{t:'Mina'}];m.tc.raio={u:25,w:0};m.cn.fire=20;m.hp=['sfrio','cacaf','mira','maol'];m.cn.def=3;m.cn.win=15;m.cn.media=8;m.cn.duelw=5;m.cn.escolta=10;m.ac=m.ac||{};m.ac.travel=15;m.ac.seek=10;
__('chkU')();rels.forEach(id=>ok(__('owns')(id),'relíquia obtida: '+R[id].n+' ('+['','Comum','Incomum','Raro','Épico','Lendário'][R[id].r]+') <- '+R[id].src));
const cardRel=CARDS.filter(c=>c.t==='NOVA RELÍQUIA');ok(cardRel.length===rels.length&&cardRel.every(c=>c.fx.some(x=>/Poder único/.test(x))&&c.how),'cards de relíquia mostram poder único e como obtido ('+cardRel.length+')');
// 2) técnicas de arma e energia
S.me.wu={Espada:40,Lança:40,Machado:40,Arco:40,Adaga:40,Maça:40,Cajado:40};__('chkU')();
['corte','estoc','rachar','perfur','traic','sismo','resso'].forEach(id=>ok(__('owns')(id),'técnica de arma: '+R[id].n));
// 3) combate: cenário controlado
function cena(objs,xs,hp){__('foe')('amb');const cc=S.cb;cc.fi=1;cc.env='castelo';cc.objs=objs.map(k=>({k,u:0,at:1,hid:false}));cc.e.dist=0;cc.xs=[];cc.e.hp=cc.e.mhp=hp||300;for(let i=0;i<xs;i++)cc.xs.push({n:cc.e.n,hp:hp||300,mhp:hp||300,a:[3,5],hit:.5,dist:1});S.me.h=100;S.me.en=100;return cc;}
function mv(ut){const L=__('moves')();return L.findIndex(x=>x.ut===ut);}
function run(ut){const i=mv(ut);if(i<0){console.log('FAIL sem movimento',ut);return false;}try{__('cbAct')(i);}catch(e){console.log('FAIL erro em',ut,e.message);return false;}return true;}
// objetos novos
let c=cena(['lustre','estante','fogueira','armadura','sombra'],2);
['lu','es','fo','ar'].forEach(u=>{if(!S.cb)return;const hp=[S.cb.e.hp,...S.cb.xs.map(x=>x.hp)];const okk=run(u);if(S.cb)console.log('OK   objeto',u,'->',S.cb.l[S.cb.l.length-1].slice(0,100));});
// armas: com Espada equipada
c=cena(['sombra'],1);S.me.wp='Espada';const ti=__('moves')().map(x=>x.ut);ok(ti.indexOf('corte')>=0&&ti.indexOf('rachar')<0,'só aparece a técnica da arma equipada (Espada: corte sim, rachar não)');
let h0=[S.cb.e.hp,S.cb.xs[0].hp];run('corte');ok(S.cb.e.hp<h0[0]&&S.cb.xs[0].hp<h0[1],'Corte Fantasma atinge o alvo e o inimigo seguinte');
S.me.wp='Maça';c=cena(['sombra'],2);c.e.dist=0;c.xs.forEach(x=>x.dist=1);h0=[S.cb.e.hp,...S.cb.xs.map(x=>x.hp)];run('sismo');ok([S.cb.e.hp,...S.cb.xs.map(x=>x.hp)].every((h,i)=>h<h0[i]),'Impacto Sísmico atinge todos até 1 de distância');
S.me.wp='Lança';c=cena(['sombra'],0);c.e.dist=2;ok(mv('estoc')>=0&&!__('moves')()[mv('estoc')].lock,'Estocada Longa liberada a 2 de distância');run('estoc');ok(!S.cb||S.cb.e.dist<=1,'Estocada puxa o alvo para perto');
S.me.wp='Espada';c=cena(['sombra'],0);c.e.dist=2;ok(__('moves')()[mv('corte')].lock===1,'Corte Fantasma trava à distância');
// energias
S.me.tc.ondaki={u:0,w:0};S.me.tc.escarc={u:0,w:0};S.me.tc.sopro={u:0,w:0};S.me.tc.furia={u:0,w:0};
c=cena(['sombra'],1);c.e.dist=1;run('ondaki');ok(S.cb&&S.cb.e.hp<300,'Onda de Ki causa dano');
c=cena(['sombra'],1);run('escarc');ok(S.cb.ab>=2,'Escudo Arcano ativa absorção ('+S.cb.ab+' turnos)');
c=cena(['sombra'],1);S.me.h=70;run('sopro');ok(S.me.h>70-30,'Sopro Espiritual cura');
c=cena(['sombra'],1);S.me.h=100;run('furia');ok(S.me.h<=95&&S.cb.tm>=3,'Fúria Vital gasta saúde e aumenta o dano (tm '+S.cb.tm+')');
// manto
c=cena(['sombra'],1);ok(__('moves')().some(x=>x.ut==='manto'),'Sumir no Manto aparece');run('manto');ok(S.cb.inv>=2&&S.cb.bs>=1.5,'invisível ('+S.cb.inv+' turnos) e golpe pelas costas ×'+S.cb.bs);
const hp0=S.me.h;for(let k=0;k<2;k++){const a=__('moves')().findIndex(x=>/^Soco|^Atacar/.test(x.n));if(S.cb)__('cbAct')(a);}ok(S.me.h===hp0,'enquanto invisível ninguém o acerta (saúde '+hp0+' -> '+S.me.h+')');
// botas
c=cena(['sombra'],0);c.e.dist=1;const at=__('moves')().findIndex(x=>/^Atacar|^Soco/.test(x.n));ok(!/✖/.test(__('moves')()[at].n),'Botas dos Ventos: golpe corpo a corpo alcança 1 de distância');
// carrasco
c=cena(['sombra'],1,100);c.xs[0].hp=15;c.xs[0].dist=2;__('sweep')(c);ok(S.cb.xs.length===0,'Lâmina do Carrasco executa inimigo com 15% da vida');
// escudo espelhado
c=cena(['sombra'],0,100);c.e.n='Cultista exaltado';c.e.hit=5;c.e.a=[10,10];c.e.dist=1;const e0=c.e.hp;const at2=__('moves')().findIndex(x=>x.ut==='ap'||/^Atacar|^Soco/.test(x.n));__('cbAct')(__('moves')().findIndex(x=>x.ut==='re'));ok(S.cb&&S.cb.e.hp<e0,'Escudo Espelhado reflete ataque à distância ('+e0+' -> '+S.cb.e.hp+')');
// fênix
c=cena(['sombra'],0,500);c.e.hit=5;c.e.a=[200,200];c.e.dist=0;S.me.h=50;S.me.m=700;S.me.it.push({id:'fenix',how:'x',w:0});const fm=S.me.m;
const aa=__('moves')().findIndex(x=>/^Atacar|^Soco/.test(x.n));__('cbAct')(aa);ok(S.me.h>=55&&S.me.m===fm&&!__('owns')('fenix'),'Pena da Fênix: levantou com '+S.me.h+' de saúde, dinheiro '+S.me.m+', pena consumida');
S.cb=null;
// mercador/elmo no bônus de missão
S.me.it=[{id:'merc',how:'x',w:0},{id:'elmo',how:'x',w:0}];const m1=S.me.m;__('qwin')({id:999,t:'escolta',g:'npc',gn:'X',gi:S.npcs[0].id,pay:100,tr:0,key:'k'},1,0);ok(S.me.m-m1>=100+49,'bônus do Mercador e do Elmo na escolta: +'+(S.me.m-m1));
// espécies
let sp={};for(let i=0;i<4000;i++){const g=__('rollG')('Elfo');if(g.length)sp[g[0]]=(sp[g[0]]||0)+1;}console.log('dons de Elfos em 4000:',JSON.stringify(sp));ok(sp.elfo>0,'Elfos podem nascer com Sangue Élfico Antigo');
let sh={};for(let i=0;i<4000;i++){const g=__('rollG')('Humano');if(g.length)sh[g[0]]=(sh[g[0]]||0)+1;}ok(!sh.elfo&&!sh.anao&&sh.hum>=0,'Humanos não recebem dons de outras espécies');
// ambientes
const envs={};for(let i=0;i<300;i++){__('foe')('wild');envs[S.cb.env]=1;__('moves')();envs[S.cb.env]=1;S.cb=null;}console.log('ambientes sorteados:',Object.keys(envs).join(','));
S.me.it=[];S.cb=null;__('stTab')('itn');__('stTab')('tec');__('draw')();ok(true,'abas e draw ok');
