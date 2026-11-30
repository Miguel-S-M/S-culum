const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:(id)=>id==='gm'?null:el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
require('./_carregar.js')();
const S=__('S'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
global.CARDS=[];__("showCards=function(l){l.forEach(function(c){global.CARDS.push(c);});}");
const W=__('W'),REG=__('REG');
const novo=()=>{S.cb=null;S.over=0;__('pend=null;XP=null');const m=S.me;m.job='Guarda';m.age=25;m.m=500;m.h=100;m.en=100;m.ht=0;m.mil=null;S.wev=null;S.wfin=null;S.wevfim=0;S.lw={};S.log.length=0;S.week=40;W().cur='H';m.sp=m.sp||'Humano';};
const guerra=()=>{__('pend=null;XP=null');return __('wevIniciar')('guerra',{kg:1,dur:20});};
const chamado=()=>{__('pend=null;XP=null');const c=__('wevChamado')();return c;};

// IA simples de combate: usa técnica, depois ataque, depois se aproxima
const lutar=()=>{let g=0;while(S.cb&&g++<150){const mv=__('moves')(S.cb);const pick=mv.find(x=>x.id&&/^tc-/.test(x.id)&&!x.lock&&!x.dis)||mv.find(x=>x.k==='d'&&!x.lock&&!x.dis)||mv.find(x=>x.id==='mv-ap')||mv.find(x=>x.id==='Defender');__('cbAct')(mv.indexOf(pick));if(S.me.h<40)S.me.h=90;}if(S.cb)__('cbEnd')();};
const acaoSegura=()=>{const m=__('wmodo')();const lista=__('ACTS').filter(a=>__('av')(a.v)&&a.v!=='g_dispensa'&&(m||['work','study','rest'].indexOf(a.v)>=0||/^g_/.test(a.v))).map(a=>a.v);return lista[Math.floor(Math.random()*lista.length)];};
// 1) registro
const gw=Object.keys(REG).filter(k=>REG[k].gw);
ok(gw.filter(k=>REG[k].k==='tec').length===14,'14 habilidades de guerra no registro');
ok(gw.filter(k=>REG[k].k==='hpa').length===5,'5 passivas de guerra no registro');
ok(gw.filter(k=>REG[k].k==='tec').every(k=>__('TCM').some(t=>t[0]===k)),'toda habilidade de guerra tem golpe no combate');
ok([1,2,3,4,5].every(r=>gw.some(k=>REG[k].r===r&&REG[k].k==='tec')),'há habilidades de todas as 5 raridades');
ok(gw.filter(k=>REG[k].tg==='des').length>=6&&gw.filter(k=>REG[k].tg==='pat').length>=6,'muitas desonrosas e muitas patrióticas');
ok(REG.raiopatria.cls==='paladino'&&REG.raiopatria.tg==='pat','Raio da Pátria: patriótica, para paladinos');
// 2) convocação por profissão
novo();const ev=guerra();let c=chamado();
ok(c&&/convoca/i.test(c.x)&&c.o.length>=2,'Guarda é convocado: '+(c&&c.x));
novo();S.me.job='Agricultor';guerra();c=null;let n=0;for(let i=0;i<40&&!c;i++){S.me.mil=null;__('S.wev.n=S.wev.n');S.me.mil={st:'civil',ev:0};c=chamado();}
ok(c===null||/Requisi/.test(c.x),'Agricultor não é convocado: no máximo requisição');
novo();S.me.job='Mercenário';guerra();c=chamado();ok(c&&/mercen/i.test(c.x),'Mercenário recebe contrato, não convocação');
novo();S.me.job='Ferreiro';guerra();c=chamado();ok(c&&/convoca/i.test(c.x)&&/retaguarda/.test(c.d),'Ferreiro é chamado ao apoio (retaguarda)');
novo();S.me.age=16;guerra();ok(chamado()===null&&chamado()===null,'menor de 18 não é convocado');
// 3) aceitar muda a rotina
novo();guerra();c=chamado();c.o[0].f();
ok(__('wmodo')()==='alistado','aceitar leva ao modo alistado');
ok(!__('av')('work')&&!__('av')('study')&&__('av')('g_batalha')&&__('av')('g_fogueira')&&__('av')('g_pilhar'),'em campanha só aparecem ações de guerra');
ok(__('ACTS').filter(a=>__('av')(a.v)).every(a=>a.c==='Guerra'),'todas as ações disponíveis são da categoria Guerra');
ok(!__('av')('g_forjar')&&!__('av')('g_curar'),'ações de ferreiro e curandeiro não aparecem para guarda');
// 4) recusar: depende do país
const pais=(k)=>{const w=W();if(!w.pl.length)w.pl.push({k:0});w.pl[0].k=k;w.cur=0;};
novo();guerra();c=chamado();let ht0=S.me.ht;c.o[1].f();
ok(S.me.mil.st==='recusou'&&S.me.ht===ht0+1,'Aldeburgo (lei obrigatória): recusar = multa e procurado');
novo();S.lw={con:0};guerra();c=chamado();ht0=S.me.ht;c.o[1].f();
ok(S.me.ht===ht0&&S.me.mil.st==='recusou','Aldeburgo com convocação voluntária: recusar não é crime');
novo();pais(0);guerra();c=chamado();ht0=S.me.ht;c.o[1].f();
ok(S.me.mil.st==='foragido'&&S.me.ht>=ht0+3&&__('holds')('desertor'),'reino humano: recusar é crime de deserção (foragido)');
novo();pais(1);guerra();c=chamado();c.o[1].f();ok(__('holds')('semcla')&&S.me.mil.st==='recusou','clã anão: recusar riscava o nome do clã (Sem-Clã)');
novo();pais(3);guerra();c=chamado();__('pend=null');c.o[1].f();let p2=__('pend');ok(p2&&/honra/i.test(p2.x)&&p2.o.length===2,'povo-fera: recusar abre desafio de honra');
__('pend=null');p2.o[1].f();ok(__('holds')('exilado'),'povo-fera: aceitar o exílio dá o status Exilado');
novo();pais(2);S.me.fm=30;guerra();c=chamado();let f0=S.me.fm;c.o[1].f();ok(S.me.ht===0&&S.me.fm<f0&&S.me.mil.st==='recusou','bosque élfico: sem crime, só perda de respeito');
ok(!c.o.some(o=>/substituto/.test(o.t||o.l||o.n||'')),'bosque élfico: sem opção de substituto'); 
novo();pais(0);S.me.sp='Elfo';guerra();c=chamado();ok(c.o.length>=4,'estrangeiro tem a opção extra de alegar estrangeirismo e de pagar substituto');
// 5) pena de prisão
novo();pais(0);guerra();c=chamado();c.o[1].f();__('wevPrender')();ok(__('wmodo')()==='preso'&&!__('av')('work')&&__('av')('p_pena'),'preso: só ações da prisão');
for(let i=0;i<14;i++){S.week++;__('tick')();}ok(__('wmodo')()!=='preso','pena cumprida: solto');
// 6) honra e desonra por cultura
const dh=(pk)=>{novo();guerra();const mi=__('wmil')();mi.pk=pk;mi.st='alistado';mi.ev=S.wev.n;mi.papel='combate';S.me.fm=50;__('wevHonra')({dh:3});return 50-S.me.fm;};
const dH=dh('Humano'),dE=dh('Elfo'),dF=dh('Povo-fera');ok(dE>dH&&dH>dF,'desonra pesa mais entre elfos ('+dE+') que humanos ('+dH+') e povo-fera ('+dF+')');
// 7) patentes e medalhas
novo();guerra();c=chamado();c.o[0].f();global.CARDS.length=0;__('wevHonra')({pts:35,hon:13,pn:5});
ok(__('wmil')().pat>=2,'35 de mérito promove até Cabo ('+__('wpatente')()+')');
ok(__('holds')('patria_h'),'12 de honra dá a medalha patriótica do país');
__('wmil')().bv=1;__('wmil')().fer=1;__('wevMedalhas')();ok(__('holds')('bravura')&&__('holds')('sangue'),'bravura e cicatriz de guerra');
__('wmil')().dh=12;__('wevMedalhas')();ok(__('holds')('carniceiro'),'12 de desonra dá o status Carniceiro de Guerra');
// 8) pergaminhos só durante guerras
novo();guerra();c=chamado();c.o[0].f();ok(__('wevPergaminho')(3,'teste')===true&&CARDS.some(x=>/Pergaminho/.test(x.how||'')),'pergaminho cai durante a guerra');
const ant=Object.keys(REG).filter(k=>REG[k].gw&&__('holds')(k));S.wev.fim=S.week;S.wfin=null;ok(__('wevPergaminho')(5,'x')===false,'pergaminho não cai com a guerra encerrada');
// 9) combate: dano contra humanos x feras
novo();guerra();c=chamado();c.o[0].f();__('give')('costas','t');__('wluta')('campal');const cb=S.cb;__('moves')(cb);
ok(cb.xs.length>=1&&cb.env,'luta de guerra tem inimigos extras e ambiente ('+(cb.xs.length+1)+' inimigos, '+cb.env+')');
const dano=(nome)=>{const x={n:nome,hp:9999,mhp:9999,a:[1,1],hit:.5,dist:0};cb.e=x;cb.st=0;cb.bs=0;const h0=x.hp;S.me.en=100;__('doUt')(cb,{ut:'costas',c:8});return h0-x.hp;};
const dHum=dano('Soldado Inimigo');const dBes=dano('Lobo Selvagem');ok(dHum>dBes*2,'Facada pelas Costas: '+dHum+' em humano x '+dBes+' em fera');
__('rnd=function(){return .99}');__('give')('degola','t');const m0=S.me.mil.dh,fa0=S.me.fm;S.me.fm=40;cb.e={n:'Soldado Inimigo',hp:100,mhp:100,a:[1,1],hit:.5,dist:0};cb.st=1;S.me.en=100;__('doUt')(cb,{ut:'costas',c:8});
ok(S.me.mil.dh>m0&&S.me.fm<40,'usar técnica desonrosa em humanos gera desonra e custa fama');
__('rnd=global.RND0||Math.random');
// 10) fim da guerra e cerimônia
novo();guerra();c=chamado();c.o[0].f();__('wevHonra')({pts:60,hon:20,pn:80});global.CARDS.length=0;__('wevFim')(S.wev);
ok(S.wev.res==='vitoria'&&__('wmil')().st==='veterano','guerra vencida: personagem vira veterano');
ok(__('av')('work'),'fim da guerra: a rotina normal volta');
const fin=__('wevFinal')();ok(fin&&fin.o.length>=2&&__('holds')('veterano'),'cerimônia de fim de guerra oferece opções e dá o status de veterano');
// 11) calamidades
novo();S.me.job='Curandeiro';__('wevIniciar')('epidemia',{dur:10});c=chamado();ok(c&&/Epidemia/.test(c.x),'epidemia convoca curandeiro');c.o[0].f();ok(__('av')('e_tratar')&&!__('av')('e_cordao')&&!__('av')('work'),'epidemia: curandeiro só vê ações de apoio');
novo();S.me.job='Guarda';__('wevIniciar')('horda',{dur:10});c=chamado();c.o[0].f();ok(__('av')('e_muralha'),'horda: guarda defende a muralha');
// 12) ruler
novo();S.lord='me';guerra();c=chamado();ok(c&&/governante/.test(c.x),'governante decide em vez de ser convocado');S.lord=null;
// 13) save/load
novo();guerra();c=chamado();c.o[0].f();const js=JSON.stringify(S);const S2=JSON.parse(js);ok(S2.wev&&S2.me.mil.st==='alistado','estado serializa em JSON');
delete S.me.mil;S.wev=null;__('tick')();ok(true,'save antigo sem estado de guerra não quebra');
// 15) campanha completa de um Guarda: aceita, luta, é promovido, a guerra termina
novo();S.me.job='Guarda';S.me.fm=20;guerra();S.wev.rest=40;c=chamado();c.o[0].f();
let lut=0,pe=0,wins=0;const cards=[];global.CARDS.length=0;
for(let i=0;i<60&&__('wmodo')()==='alistado';i++){
  if(S.cb){lutar();lut++;}
  if(__('pend')){pe++;__('choose')(Math.floor(Math.random()*__('pend').o.length));continue;}
  S.me.m=Math.max(S.me.m,50);S.me.h=Math.max(S.me.h,70);S.me.en=Math.max(S.me.en,60);
  V.v=acaoSegura();__('step')();
}
const mi=__('wmil')();console.log('campanha: lutas',lut,'eventos',pe,'pts',mi.pts,'patente',__('wpatente')(),'honra',mi.hon,'desonra',mi.dh,'abates',mi.ab,'vit',mi.vit,'medalhas/skills:',Object.keys(REG).filter(k=>REG[k].gw&&__('holds')(k)).join(','));
ok(lut>=3&&mi.pts>0&&mi.ab>0,'campanha completa: lutou, ganhou mérito e abateu inimigos');
ok(__('wmodo')()!=='alistado'&&S.wev.fim,'a guerra terminou e o personagem foi desmobilizado');

// 14) simulação longa
let erros=0,gu=0,vet=0;
for(let r=0;r<6;r++){novo();S.me.job=['Guarda','Mago','Ferreiro','Curandeiro','Agricultor','Sacerdote'][r];S.rk=null;
 let w=0;const t0=Date.now();
 for(let i=0;i<260&&!S.over;i++){try{
   if(S.cb){lutar();}
   if(__('pend')){__('choose')(r<3?0:Math.floor(Math.random()*__('pend').o.length));continue;}
   S.me.m=Math.max(S.me.m,80);S.me.h=Math.max(S.me.h,60);S.me.en=Math.max(S.me.en,50);
   if(r===0&&i===5&&!__('wevAtivo')())__('wevIniciar')('guerra',{kg:1,dur:30});
   V.v=acaoSegura();__('step')();
   if(__('wevAtivo')())gu++;
 }catch(e){erros++;if(erros<4)console.log('ERRO',e.stack.split('\n').slice(0,3).join(' | '));break;}}
 if(__('wmil')().vet)vet++;S.over=0;
}
ok(erros===0,'simulação aleatória de 6 vidas x 260 semanas sem erros ('+gu+' semanas de evento, '+vet+' veteranos)');

