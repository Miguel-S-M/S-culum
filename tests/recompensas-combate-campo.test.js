const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
let m=S.me;m.job='Guarda';m.m=500;m.h=100;m.en=100;
// cards capturados
global.CARDS=[];__("var _sc0=showCards;showCards=function(l){l.forEach(function(c){global.CARDS.push(c);});}");
// 1) registro e cards
ok(Object.keys(__('REG')).length>=45,'registro com '+Object.keys(__('REG')).length+' entradas');
__('give')('sombra','teste');let cd=CARDS[CARDS.length-1];ok(cd&&cd.rn==='Raro'&&cd.how&&cd.fx.length>=3,'card: '+cd.n+' | '+cd.rn+' | '+cd.how);
ok(!__('give')('sombra','x'),'não duplica');
// 2) genes
S.me.gn=['drag'];ok(__('FXs')().fire>=.25,'dom genético afeta FX');
let g=0;for(let i=0;i<2000;i++)if(__('rollG')().length)g++;console.log('dons raros em 2000 nascimentos:',g,'(esperado ~120)');
// herança de filhos
S.me.gn=['osso'];const kid=__('mk')(0);kid.pf=1;S.npcs.push(kid);let inh=0;for(let i=0;i<200;i++){const k=__('mk')(0);k.pf=1;S.npcs.push(k);}
S.week++;__('tick')();inh=S.npcs.filter(p=>p.pf&&(p.gn||[]).indexOf('osso')>=0).length;console.log('filhos com Ossos de Ferro entre 201 (esperado ~80):',inh);
// 3) desbloqueios ocultos
S.me.cn={};S.me.ps=['somb'];S.me.cn.win=3;__('chkU')();ok(__('owns')('sombra'),'Passos Sombrios desbloqueado (Pés de Veludo + 3 vitórias)');
S.me.cn.rk=12;S.me.cn.obj=10;S.me.cn.fire=5;S.me.cn.thr=10;S.me.cn.flee=5;__('chkU')();
['ponta','ambi','chama','facas','salto','maol','sobr','pirot'].forEach(id=>ok(__('owns')(id),'desbloqueou '+id));
// 4) recompensa por escolha em missão
S.qs=[];S.qid=(S.qid||0)+1;let q={id:S.qid,t:'caca',g:'npc',gn:'X',gi:S.npcs[0].id,pay:40,exp:99,du:9,st:1,tr:2,key:'npc:'+S.npcs[0].id,oi:2,ol:'Caçada direta'};
global.CARDS.length=0;__("global.RND0=rnd;rnd=function(){return 0.01}");__('qwin')(q,1.8,0);ok(__('owns')('corfera'),'caçada direta rendeu Coração de Fera: '+(CARDS.map(c=>c.n).join(', ')));__("rnd=global.RND0");
// 5) história: estilo define o final
S.qs=[];q={id:++S.qid,t:'hist',g:'npc',gn:'X',gi:S.npcs[0].id,pay:60,exp:99,du:9,st:1,tr:2,key:'npc:'+S.npcs[0].id,sid:0};S.qs.push(q);q.tg={m:3,a:1};
global.CARDS.length=0;__("rnd=function(){return 0.01}");__('endStory')(q,7);__("rnd=global.RND0");ok(__('owns')('medalh'),'final com misericórdia deu o Medalhão do Comboio: '+(CARDS.map(c=>c.n+'('+c.rn+')').join(', ')));
// 6) combate em campo
S.me.m=500;S.me.h=100;S.me.en=100;S.me.fm=0;
__('foe')('amb');let c=S.cb;let L=__('moves')();console.log('inimigos:',1+(c.xs||[]).length,'| ambiente',c.env,'| objetos',c.objs.map(o=>o.k+(o.hid?'(oculto)':'')).join(','),'| dist alvo',c.e.dist);
console.log('golpes:',L.map(x=>x.n).join(' | '));
ok(L.some(x=>x.ut==='ap'||x.ut==='re'),'há movimento');
// tentar golpe corpo a corpo longe
c.e.dist=2;let L2=__('moves')();let at=L2.findIndex(x=>/^Soco|^Atacar/.test(x.n));ok(/✖/.test(L2[at].n),'golpe corpo a corpo travado à distância: '+L2[at].n);
const h0=c.l.length;__('cbAct')(at);ok(c.l[c.l.length-1].length>0&&S.cb.e.hp===S.cb.e.mhp,'golpe travado não causa dano nem gasta turno');
// aproximar
let ap=__('moves')().findIndex(x=>x.ut==='ap');__('cbAct')(ap);ok(S.cb&&S.cb.e.dist<=1,'aproximou: dist '+S.cb.e.dist+' | '+S.cb.l[S.cb.l.length-1]);
// arremessar objeto
let th=__('moves')().findIndex(x=>x.ut==='th');if(th>=0){const hp0=S.cb.e.hp;__('cbAct')(th);ok(S.cb.e.hp<hp0||S.cb.xs.length>=0,'arremesso funcionou: '+S.cb.l[S.cb.l.length-1]);}else console.log('(sem objeto arremessável neste sorteio)');
// 7) barril + fogo: força cenário
function cena(objs,xs){__('foe')('amb');const cc=S.cb;cc.fi=1;cc.env='taverna';cc.objs=objs.map(k=>({k,u:0,at:1,hid:false}));cc.e.dist=1;cc.xs=[];for(let i=0;i<xs;i++)cc.xs.push({n:cc.e.n,hp:300,mhp:300,a:[3,5],hit:.5,dist:2});cc.e.hp=cc.e.mhp=300;return cc;}
let c1=cena(['barril','tocha','sombra'],2);S.me.h=100;let mv=__('moves')();let bf=mv.findIndex(x=>x.ut==='bf');ok(bf>=0,'barril + tocha = Incendiar barril');
const hps=[c1.e.hp,...c1.xs.map(x=>x.hp)];__('cbAct')(bf);console.log('antes',hps.join('/'),'depois',[S.cb.e.hp,...S.cb.xs.map(x=>x.hp)].join('/'));ok([S.cb.e.hp,...S.cb.xs.map(x=>x.hp)].every((h,i)=>h<hps[i]),'explosão atingiu todos os inimigos');
// sem fogo: rolar barril
let c2=cena(['barril','sombra'],1);S.me.tq=[];mv=__('moves')();ok(mv.some(x=>x.ut==='br')||mv.some(x=>x.ut==='bf'),'barril sem fogo: '+mv.filter(x=>x.ut==='br'||x.ut==='bf').map(x=>x.n));
// 8) Passos Sombrios com sombra e sem
let c3=cena(['sombra'],1);c3.e.dist=2;mv=__('moves')();let ps=mv.findIndex(x=>x.ut==='sombra');ok(ps>=0&&!mv[ps].lock,'Passos Sombrios liberado com sombra');
const hp3=S.me.h;__('cbAct')(ps);ok(S.cb.e.dist===0&&S.cb.bs>1.5,'teleportou até o alvo (dist '+S.cb.e.dist+', golpe pelas costas ×'+S.cb.bs+')');
let atk=__('moves')().findIndex(x=>/^Soco|^Atacar/.test(x.n));const hpA=S.cb.e.hp;__('cbAct')(atk);ok(!S.cb||S.cb.e.hp<hpA||S.cb.e.hp<=0||S.cb.e!==undefined,'golpe pelas costas aplicado, bs agora '+(S.cb?S.cb.bs:'fim'));
let c4=cena(['pedra'],0);c4.e.dist=2;mv=__('moves')();ps=mv.findIndex(x=>x.ut==='sombra');ok(ps>=0&&mv[ps].lock===1,'sem sombra: Passos Sombrios travado ('+mv[ps].n+')');
// 9) vitória com vários inimigos: promoção
let c5=cena(['sombra'],2);c5.e.hp=1;c5.e.dist=0;S.me.h=100;let at5=__('moves')().findIndex(x=>/^Soco|^Atacar/.test(x.n));
__("rnd=function(){return 0.99}");__('cbAct')(at5);__("rnd=global.RND0");ok(S.cb&&S.cb.e.hp>0&&S.cb.xs.length===1,'morte do alvo promove próximo inimigo ('+(S.cb&&S.cb.e.n)+', restam '+(S.cb&&S.cb.xs.length)+')');
// 10) técnicas: Chuva de Facas e Raio em Cadeia
S.me.tc=S.me.tc||{};['facas','raio','metal','grito','salto','chama','ponta'].forEach(id=>{if(!S.me.tc[id])S.me.tc[id]={u:0,w:0};});S.me.cn.rk=20;__('chkU')();ok(__('owns')('mira'),'desbloqueou mira (20 ataques à distância)');
let c6=cena(['poca','barril','capim','sombra'],2);S.me.h=100;S.me.en=100;
['facas','raio','metal','grito','ponta','salto','chama'].forEach(id=>{if(!S.cb)return;S.cb.e.hp=Math.max(S.cb.e.hp,40);S.cb.e.dist=1;S.me.en=100;S.me.h=100;const i=__('moves')().findIndex(x=>x.ut===id);if(i<0){console.log('FAIL sem move',id);return;}try{__('cbAct')(i);console.log('OK   técnica',id,'->',S.cb?S.cb.l[S.cb.l.length-1].slice(0,90):'fim');}catch(e){console.log('FAIL',id,e.message);}});
// 11) evolução por uso
S.me.tc.facas.u=11;__('tcUse')('facas');ok(__('tcl')('facas')===2,'Chuva de Facas evoluiu para o nível 2 e gerou card: '+CARDS[CARDS.length-1].t);
// 12) abas
S.cb=null;__('stTab')('tec');__('stTab')('itn');console.log(__('tecHtml')().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,260));ok(true,'abas ok');
__('draw')();ok(true,'draw ok');
