const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S'),NA=__('NA'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
let m=S.me;m.job='Guarda';m.fm=20;m.en=100;m.h=100;m.m=500;
const npc=S.npcs.find(p=>!p.dead&&p.age>=18);npc.rel=10;S.week=10;
function offer(t,tr,sid){S.qid=(S.qid||0)+1;const q={id:S.qid,t,g:'npc',gn:npc.n,gi:npc.id,pay:40,exp:S.week+5,du:9,st:0,tr:tr||0,key:'npc:'+npc.id};if(sid!==undefined)q.sid=sid;S.qs=S.qs||[];S.qs.push(q);return q;}
function run(q){V.v=String(q.id);NA.qacc();m.en=100;V.v=String(q.id);NA.qdo();return __('XP')();}
// 1) escolta com emboscada: força rnd
const rnd0=Math.random;
__("global.RND0=rnd;rnd=function(){return 0.01}");
let q=offer('escolta');let pe=run(q);console.log(pe.o.map(x=>x.l).join(' | '));
pe.o[0].f();ok(S.cb&&S.cb.ctx==='mq','emboscada abre combate: '+(S.cb&&S.cb.e.n));
S.cb.e.hp=0;let m0=m.m;__('cbEnd')();ok(m.m>m0&&!__('qact')().length,'vitória na escolta paga: '+m0+'->'+m.m);
// 2) escolta sem emboscada
__("rnd=function(){return 0.99}");
q=offer('escolta');pe=run(q);m0=m.m;pe.o[0].f();ok(!S.cb&&m.m>m0&&!__('qact')().length,'viagem tranquila paga: '+m0+'->'+m.m);
__("rnd=global.RND0");
// 3) missão especial
S.qc={};S.qc['npc:'+npc.id]=4;
let hq=offer('hist',2,0);hq.key='npc:'+npc.id;pe=run(hq);console.log(pe.x,'|',pe.o.map(x=>x.l).join(' | '));
__("rnd=function(){return 0.01}");
pe.o[1].f();let p2=__('pend');ok(p2&&/2\/3/.test(p2.x),'etapa 2 abre: '+(p2&&p2.x));p2.o[0].f();let p3=__('pend');ok(p3&&/3\/3/.test(p3.x),'etapa 3 abre');
m0=m.m;const qc0=S.qc['npc:'+npc.id];p3.o[0].f();console.log('final:',S.log[0],'|',S.log[1]);
ok(m.m>m0&&!__('qact')().length,'história paga: '+m0+'->'+m.m+', confiança '+qc0+'->'+S.qc['npc:'+npc.id]);
// final ruim
__("rnd=function(){return 0.99}");
hq=offer('hist',2,1);hq.key='npc:'+npc.id;pe=run(hq);pe.o[0].f();__('pend').o[0].f();__('pend').o[0].f();console.log('final ruim:',S.log[0]);
__("rnd=global.RND0");
// 4) conversão automática no nível 3+
S.qc['npc:'+npc.id]=4;let hist=0,tot=0;for(let i=0;i<300;i++){S.qs=[];S.week++;__('pend=null');__('XP=null');S.cb=null;__('tick')();const x=(S.qs||[])[0];if(x&&x.key==='npc:'+npc.id){tot++;if(x.t==='hist')hist++;}}
ok(true,'ofertas do mesmo NPC no nível 3: '+tot+', especiais: '+hist);
// 5) rival
S.rv=null;__("rnd=function(){return 0.01}");for(let i=0;i<5&&!S.rv;i++){S.week+=3;__('tick')();}
ok(!!S.rv,'rival escolhido: '+(S.rv&&__('byId')(S.rv).n));
__("rnd=global.RND0");S.rvn=0;let taken=0;S.qc['npc:'+npc.id]=3;for(let i=0;i<400;i++){S.qs=[];offer('caca',0);S.qs[0].key='npc:'+npc.id;const n0=S.rvn||0;__('qriv')(S.qs[0]);if((S.rvn||0)>n0)taken++;}
console.log('rival tomou',taken,'de 400 ofertas (esperado ~48), confiança atual',S.qc['npc:'+npc.id]);
console.log(__('misHtml')().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(-330));
__('draw')();__('renderActs')();ok(true,'draw/renderActs ok');
