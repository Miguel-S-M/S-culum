const fs=require('fs');
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
const V={v:''};
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S'),NA=__('NA');
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
let m=S.me; m.m=1000;
// criar família
const mkk=__('mk');
let k1=mkk(0),k2=mkk(0);[k1,k2].forEach((k,i)=>{k.job='Desempregado';k.sp=m.sp;k.pf=1;k.age=20+i;k.rel=70;k.w=10;S.npcs.push(k);});
k1.t=[80,50,40,50];k2.t=[30,50,80,50];
// senhor da vila
const lord=S.npcs.find(p=>!p.pf&&!p.dead); S.lord=lord.id;
// empréstimo do senhor
V.v='lord:100'; ok(NA.loan()!==false && m.debt && m.debt.a===100,'empréstimo do senhor: dívida='+(m.debt&&m.debt.a)+' dinheiro='+m.m);
ok(NA.loan()===false,'bloqueia 2º empréstimo');
// juros e cobrança
const tick=__('tick'); S.week=10; m.m=5;
for(let i=0;i<14;i++){S.week++;__('tick')();} 
console.log('após 14 semanas: dívida',Math.round(m.debt.a),'dinheiro',m.m,'procurado',m.ht);
// testamento
m.m=1000;V.v=String(k1.id);ok(NA.will()!==false&&m.will===k1.id,'testamento para '+k1.n+', dinheiro '+m.m);
V.v='x';NA.will();ok(m.will===null,'revogar');V.v=String(k1.id);NA.will();
// pagar parte
m.m=30; NA.payloan(); console.log('pagou parcial: dívida',Math.round(m.debt.a),'dinheiro',m.m);
// prévia de herdeiros
m.m=500;
const hb=__('hrs')().map(h=>__('heirBtn')(h)); console.log(hb.map(b=>b.replace(/<[^>]+>/g,'')).join('\n'));
const sh1=__('lgShares')(m,k1.id),sh2=__('lgShares')(m,k2.id);
ok(sh1.chosen>sh2.chosen,'testamento dá mais a '+k1.n+': '+sh1.chosen+' vs '+sh2.chosen);
// morte e sucessão
const debtBefore=m.debt.a; S.over=['Você morreu','teste'];
__('draw')();
const g0=S.gen||1,r1=k2.rel; __('succ')(k1.id);
m=__('S').me; console.log('novo:',m.n,'dinheiro',m.m,'dívida',m.debt?Math.round(m.debt.a):null,'will',m.will,'gen',S.gen,'dyn',S.dyn.length);
ok(S.dyn.length===1&&S.dyn[0].wl===1,'registro de dinastia com testamento');
console.log('irmão rel',r1,'->',k2.rel);
console.log(__('dynHtml')().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,500));
console.log(S.log.slice(0,8).join('\n'));
// morte sem testamento, herdeiro de fora com dívida
m.m=40; m.debt={a:200,r:.01,c:'lord',w0:S.week,lp:S.week}; const f=S.npcs.find(p=>!p.dead&&!p.pf&&p.age>=16&&p.id!==S.lord); f.rel=60; S.over=['Você morreu','t'];
__('succ')(f.id); m=__('S').me; console.log('herdeiro de fora: dívida',m.debt,'dinheiro',m.m); ok(!m.debt,'dívida não passa a herdeiro de fora');
// draw com tab
__('stTab')('din'); ok(true,'aba Dinastia renderiza');
