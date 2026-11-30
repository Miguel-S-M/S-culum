const fs=require('fs');
const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S'),NA=__('NA'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
let m=S.me;m.job='Guarda';m.fm=20;m.en=100;m.h=100;
const npc=S.npcs.find(p=>!p.dead&&p.age>=18);npc.rel=10;
// força oferta de caça de um NPC fixo
function offer(t,tr){S.qid=(S.qid||0)+1;const q={id:S.qid,t,g:'npc',gn:npc.n,gi:npc.id,pay:40,exp:S.week+5,du:7,st:0,tr:tr||0,key:'npc:'+npc.id};S.qs=S.qs||[];S.qs.push(q);return q;}
S.week=10;
// 1) caça: vitória
let q=offer('caca');V.v=String(q.id);NA.qacc();m.en=100;NA.qdo();
let XPf=__('XP');let pe=XPf();console.log(pe.o.map(x=>x.l).join(' | '));
pe.o[0].f();let cb=S.cb;ok(cb&&cb.ctx==='mq','combate abriu: '+(cb&&cb.e.n)+' hp '+(cb&&cb.e.hp)+'/'+(cb&&cb.e.mhp));
let m0=m.m;cb.e.hp=0;__('cbEnd')();ok(!S.cb&&(m.qd||0)===1&&m.m>m0,'vitória: dinheiro '+m0+' -> '+m.m+', cadeia '+JSON.stringify(S.qc));
ok(__('qact')().length===0,'missão removida');
// 2) caça: fuga = fracasso
q=offer('caca');V.v=String(q.id);NA.qacc();m.en=100;NA.qdo();__('XP')().o[2].f();ok(S.cb.e.hp===S.cb.e.mhp,'caçada direta: criatura com 100% da vida');
const f0=m.fm;__('cbEnd')();ok(m.fm<f0&&S.qc['npc:'+npc.id]===0,'fuga = fracasso, fama '+f0+'->'+m.fm+', cadeia '+S.qc['npc:'+npc.id]);
// 3) cadeia sobe de nível
S.qc['npc:'+npc.id]=0;for(let i=0;i<4;i++){q=offer('media');V.v=String(q.id);NA.qacc();m.en=100;NA.qdo();const o=__('XP')().o;let tries=0;do{ if(!__('qact')().length)break;o[0].f();tries++;}while(false);if(__('qact')().length){S.qs=S.qs.filter(z=>!z.st);}}
console.log('confiança após 4 mediações:',S.qc['npc:'+npc.id],'nível',__('qtier')('npc:'+npc.id)+1);
S.qc['npc:'+npc.id]=4;let hits=0;for(let i=0;i<300;i++){S.qc['npc:'+npc.id]=4;npc.dead=0;npc.age=30;S.over=null;S.me.h=100;S.me.m=Math.max(S.me.m,500);S.qs=[];S.week++;__('tick')();const x=(S.qs||[])[0];if(x&&x.key==='npc:'+npc.id&&x.tr===2)hits++;}
ok(hits>0,'ofertas do mesmo NPC vêm no nível 3 ('+hits+' vezes em 300 semanas)');
// 4) aviso na tela e badge
S.qs=[];offer('escolta');__('draw')();ok(true,'draw com oferta aberta sem erro');
__('renderActs')();ok(true,'renderActs com badge sem erro');
console.log(__('misHtml')().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,420));
// 5) metas fixas (QT) ainda existem
ok(Array.isArray(__('QT').ha)||typeof __('QT')==='object','tabela de metas QT preservada');
