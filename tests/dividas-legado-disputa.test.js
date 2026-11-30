const fs=require('fs');
const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S'),NA=__('NA'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
let m=S.me;const mkk=__('mk');
const lord=S.npcs.find(p=>!p.dead&&p.age>=18);S.lord=lord.id;
// --- dívidas
m.fm=0;let o=__('lopts')();console.log('opções fama 0:',o.map(x=>x.t).join(' | '));
m.fm=30;m.biz=m.biz||[];o=__('lopts')();console.log('opções fama 30:',o.slice(0,3).map(x=>x.t).join(' | '));
ok(o.some(x=>x.v==='lord:200'),'200 liberado com fama');
ok(__('lopts')().find(x=>x.v==='lord:50').r<.012,'juros menores com fama');
V.v='lord:200';ok(NA.loan()!==false&&m.debt.a===200,'empréstimo 200');
// --- legado órfãos
let w=mkk(0);w.wd=1;w.age=9;w.w=5;w.rel=40;S.npcs.push(w);
let k1=mkk(0),k2=mkk(0);[k1,k2].forEach((k,i)=>{k.job='Desempregado';k.sp=m.sp;k.pf=1;k.age=22+i;k.rel=70;k.w=10;k.t=[80,50,40,50];S.npcs.push(k);});
m.m=1000;V.v='orf';ok(NA.bequest()!==false&&m.bq==='orf','legado órfãos');
const sh=__('lgShares')(m,k1.id);ok(sh.bq>0,'bq='+sh.bq+' pool='+sh.pool);
console.log(__('heirBtn')(__('hrs')()[0]).replace(/<[^>]+>/g,''));
// --- missões
S.week=20;for(let i=0;i<60;i++){S.week++;__('tick')();} 
console.log('ofertas abertas:',__('qopen')().length,'ativas:',__('qact')().length);
const q=__('qopen')()[0];console.log(q?'OK   surgiu oferta: '+__('qdesc')(q):'(sem oferta nesta rodada: depende de sorteio)');
if(q){V.v=String(q.id);ok(NA.qacc()!==false&&__('qact')().length===1,'aceitar');
 m.en=100;V.v=String(q.id);ok(NA.qdo()!==false,'cumprir abre evento');
 const XPf=__('XP');ok(typeof XPf==='function','XP definido');const pe=XPf();console.log(pe.x,'|',pe.o.map(x=>x.l).join(' | '));
 const m0=m.m;pe.o[0].f();console.log('resultado: dinheiro',m0,'->',m.m,'saúde',m.h,'missões',(m.qd||0));}
const q2=__('qopen')()[0];if(q2){V.v=String(q2.id);const rel=1;NA.qrej();ok(__('qopen')().every(x=>x.id!==q2.id),'recusar remove oferta');}
console.log(__('misHtml')().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,300));
// --- sucessão com legado + disputa
k2.rel=-25;S.over=['Você morreu','t'];__('draw')();
__('succ')(k1.id);m=__('S').me;
console.log('novo',m.n,'dinheiro',m.m,'dívida',m.debt&&Math.round(m.debt.a),'disputa',JSON.stringify(S.dsp));
console.log('órfão: ajuda',w.help,'posses',w.w);
console.log(S.log.slice(0,7).join('\n'));
__('stTab')('mis');__('stTab')('din');ok(true,'abas ok');
// disputa isolada
S.dsp={id:S.npcs.find(p=>p.pf&&!p.dead&&p.age>=16).id,at:S.week};let pd=null;
for(let i=0;i<40&&!pd;i++){__('pend=null');__('XP=null');__('S').cb=null;S.week++;__('tick')();const c=__('pend');if(c&&/Disputa/.test(c.x))pd=c;}
console.log(pd?'OK   disputa: '+pd.o.map(x=>x.l).join(' | '):'FAIL disputa');
if(pd){__('S').me.m=500;pd.o[0].f();console.log(S.log[0]);}
