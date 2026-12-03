const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:(id)=>id==='gm'?null:el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
require('./_carregar.js')();
const S=__('S'),ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
global.CARDS=[];__("showCards=function(l){l.forEach(function(c){global.CARDS.push(c);});}");
const REG=__('REG'),MMF=__('MMF');
const novo=(maxE=true)=>{S.cb=null;S.over=0;__('pend=null;XP=null');const m=S.me;m.job='Agricultor';m.age=25;m.m=800;m.h=100;m.en=100;m.ht=0;m.mm=null;m.mmr=0;m.pets=[];m.su=0;m.sb=0;m.mil=null;S.wev=null;S.wfin=null;S.wevfim=S.week;S.lw={};S.log.length=0;
  m.acl=[3,3,3,3];m.asp={0:'a',1:'a',2:'a',3:'a'};m.k=100;m.tr=maxE?[100,100,100,100]:[0,0,0,0];};
const aceita=()=>{__('mmAceitar')();return __('mmM')();};
const nivel=(n)=>{const M=__('mmM')();M.xp=[0,20,50,100,180][n-1];M.lv=n;};
const lutar=()=>{let g=0;while(S.cb&&g++<150){const mv=__('moves')(S.cb);const pick=mv.find(x=>x.id&&/^tc-/.test(x.id)&&!x.lock&&!x.dis)||mv.find(x=>x.k==='d'&&!x.lock&&!x.dis)||mv.find(x=>x.id==='mv-ap')||mv.find(x=>x.id==='Defender');__('cbAct')(mv.indexOf(pick));if(S.me.h<40)S.me.h=90;}if(S.cb)__('cbEnd')();};
const luta=(nome,hp)=>{__('foe')('hunt',[nome||'Soldado Inimigo',hp||400,1,2,10]);const c=S.cb;__('moves')(c);c.e.dist=0;return c;};
const mv=(c,id)=>__('moves')(c).find(x=>x.id&&x.id.indexOf(id)===0);
const chamadoBesta=(n=8)=>{for(let i=0;i<n;i++){__('pend=null;XP=null');__('tick')();const p=__('pend');if(p&&/Chamado da Besta/.test(p.x))return p;}return null;};
// 1) dados
const ids=Object.keys(MMF);
const ORIG=['lobo','javali','urso','raposa','cervo','coruja','morcego','serpente','aranha','tigre','aguia','grifo','unicornio','golem','wyvern','fenix','dragao'];
ok(ORIG.every(i=>MMF[i])&&ids.length===23,'as 17 formas originais continuam e a expansão soma 6 (23 no total)');
ok(ids.every(i=>MMF[i].sk.length===3&&MMF[i].pv.length===2&&Object.keys(MMF[i].pt).length>=2&&Object.keys(MMF[i].fx).length>=2),'toda forma tem status, 3 habilidades, 2 passivas e ao menos 2 partes');
const sks=[].concat(...ids.map(i=>MMF[i].sk.map(s=>s[0])));ok(new Set(sks).size===sks.length&&sks.length===69,'69 habilidades únicas (3 por forma)');
ok(ids.every(i=>MMF[i].sk.filter(s=>s[3]==='full').length===1&&MMF[i].sk.filter(s=>s[3]!=='full').every(s=>MMF[i].pt[s[3]])),'cada forma tem 1 habilidade só de transformação completa e as parciais usam partes que ela tem');
ok(MMF.dragao.sk.find(s=>s[1]==='Sopro do Dragão')[3]==='full'&&MMF.lobo.sk.find(s=>s[1]==='Garras de Lobo')[3]==='garras','Sopro do Dragão exige forma completa; Garras de Lobo é parcial');
ok(new Set(ids.map(i=>MMF[i].t)).size===5,'formas de todas as 5 raridades');
// 2) acesso
novo(false);S.me.tr=[100,100,100,0];ok(!chamadoBesta()&&!S.me.mm,'sem Energia Vital no máximo não desperta');
novo(false);S.me.tr=[0,0,100,100];S.me.acl=[0,0,0,0];ok(!chamadoBesta()&&!S.me.mm,'sem fonte de energia, o nível trava em 3 e não desperta');
novo();let p=chamadoBesta();ok(p,'Espiritual e Vital no nível máximo oferece o chamado');
__('pend=null');p.o[1].f();ok(S.me.mmr&&!S.me.mm,'recusar adia o chamado');
S.week+=5;ok(!chamadoBesta(3),'depois de recusar, não insiste logo');
S.week+=25;p=chamadoBesta();ok(p,'depois de semanas, oferece de novo');__('pend=null');p.o[0].f();
ok(S.me.mm&&__('holds')('metamorfo'),'aceitar cria a classe Metamorfo');
// 2b) o jogador vê o caminho e pode pedir o despertar
novo(false);S.me.tr=[0,0,100,100];S.me.acl=[0,0,0,0];let pr=__('mmProgresso')();ok(/Caminho do Metamorfo/.test(pr)&&/fonte/.test(pr),'sem fonte de energia, o quadro explica o que falta (uma fonte da energia)');
ok(!__('av')('mm_despertar'),'sem os requisitos, a ação de despertar não aparece');
novo(false);S.me.tr=[0,0,40,40];S.me.k=8;ok(__('mmProgresso')()==='','muito longe dos requisitos, nada é mostrado');
novo(false);S.me.tr=[0,0,70,70];S.me.k=100;S.me.acl=[3,3,3,3];pr=__('mmProgresso')();ok(/treino/.test(pr)&&!/fonte/.test(pr),'com fonte mas pouco treino, o quadro mostra o treino que falta');
novo();ok(__('mmPode')()&&__('av')('mm_despertar')&&/pronto/.test(__('mmProgresso')()),'com Espiritual e Vital no máximo, a ação Despertar o Metamorfo aparece e o quadro avisa');
V.v='mm_despertar';__('pend=null;XP=null');__('step')();let pa=__('pend');ok(pa&&/Chamado da Besta/.test(pa.x),'a ação abre o Chamado da Besta na hora');
pa.o[0].f();ok(S.me.mm&&!__('av')('mm_despertar')&&__('av')('mm_forma'),'depois de aceitar, a ação some e as ações da classe aparecem');
// 3) derrotar um animal ensina a forma
novo();let M=aceita();__('dropMat')('Lobo selvagem');
ok(M.fm.lobo===1&&M.carc.lobo===1,'derrotar um lobo ensina a forma e guarda uma carcaça');
__('dropMat')('Lobo-lunar');ok(M.fm.lobo===1&&M.carc.lobo===2,'derrotar outro lobo não duplica a forma');
__('dropMat')('Golem de pedra');__('rnd=function(){return .99}');__('dropMat')('Dragão');__('rnd=Math.random');ok(M.fm.golem===1,'constructo ensina a forma ao ser derrotado');ok(!M.fm.dragao&&M.am.dragao===1&&M.carc.dragao===1,'dragão é raro: derrotá-lo nem sempre ensina a forma, mas rende amostra e carcaça');
novo();aceita();__('dropMat')('Soldado Inimigo');ok(Object.keys(__('mmM')().fm).length===0,'derrotar humanos não ensina forma');
S.me.mm=null;__('dropMat')('Lobo selvagem');ok(!S.me.mm,'sem a classe, nada acontece');
// 4) devorar
novo();M=aceita();__('dropMat')('Urso cavernoso');__('pend=null');let q=__('mmMenuDevorar')();ok(q.o.length===1&&/Urso/.test(q.o[0].t||q.o[0].n||q.o[0].l||JSON.stringify(q.o[0])),'devorar lista as carcaças');q.o[0].f();
ok(M.fm.urso===2&&M.carc.urso===0,'devorar uma carcaça sobe o domínio a 2');
M.carc.urso=2;__('mmMenuDevorar')().o[0].f();ok(M.fm.urso===3,'segunda carcaça leva ao domínio 3');
ok(!__('AV').mm_devorar(S.me),'com domínio 3, devorar não é mais útil');
// 5) mercado negro
novo();M=aceita();S.me.su=0;ok(!__('AV').mm_comprar(S.me),'sem contato no submundo não há mercado negro');
S.me.su=1;S.me.m=5000;S.me.sb=30;let c0=S.me.m;__('rnd=function(){return .99}');__('mmMenuComprar')().o.find((o,i)=>true);
const bm=__('mmMenuComprar')();bm.o[0].f();ok(M.carc.lobo===1&&S.me.m<c0&&S.me.ht>0,'comprar um animal no mercado negro dá carcaça e fama de procurado');
const idxD=Object.keys(MMF).indexOf('dragao');__('mmMenuComprar')().o[idxD].f();ok(M.carc.dragao===1,'até um dragão pode ser comprado (influência e ouro altos)');
S.me.sb=0;S.me.m=5000;__('mmMenuComprar')().o[idxD].f();ok(M.carc.dragao===1,'sem influência o dragão não é vendido');
__('rnd=Math.random');
// 6) vínculo afetivo
novo();M=aceita();S.me.pets=['Lobo-lunar'];M.bond['Lobo-lunar']=6;for(let i=0;i<4;i++){__('tick')();}
ok(M.fm.lobo>=2,'vínculo 10 com um lobo ensina a forma sem matá-lo (domínio '+M.fm.lobo+')');
M.bond['Lobo-lunar']=24;__('tick')();ok(M.fm.lobo===3,'vínculo 25 leva ao domínio 3');
// 7) modos e níveis
novo();M=aceita();__('mmAprender')('lobo','t',1);__('mmAprender')('aguia','t',2);nivel(1);
ok(__('mmSet')('p',{f:'lobo',slot:'garras'})&&M.cur.md==='p','nível 1: transformação parcial');
const dm0=__('FXs')().dm;ok(dm0>0,'a parte transformada dá status ('+dm0+' de dano)');
ok(!__('mmSet')('h',{f:'lobo'}),'híbrida exige nível 2');nivel(2);ok(__('mmSet')('h',{f:'lobo'})&&M.cur.md==='h','nível 2: híbrida');
ok(!__('mmSet')('c',{f:'lobo'}),'completa exige nível 3');nivel(3);ok(!__('mmSet')('c',{f:'lobo'}),'completa exige domínio 2 da espécie');
ok(__('mmSet')('c',{f:'aguia'})&&M.cur.md==='c','nível 3 + domínio 2: completa');
const dmC=__('FXs')().rd;__('mmSet')('h',{f:'aguia'});const dmH=__('FXs')().rd;ok(dmC>dmH&&dmH>0,'completa dá mais status que híbrida');
__('mmReverter')();ok(!M.cur&&Math.abs(__('FXs')().rd)<1e-9,'voltar à forma humana remove os status');
M.fm.lobo=3;ok(__('FXs')().dm>0||__('FXs')().ev>0,'domínio 3 dá passiva permanente mesmo sem transformação');
// 8) combate: menu e habilidades
novo();M=aceita();__('mmAprender')('dragao','t',2);__('mmAprender')('lobo','t',1);nivel(3);
let c=luta();let l=__('moves')(c);const catOf=__('catOf');
ok(l.some(x=>x.id==='mm-menu')&&catOf(l.find(x=>x.id==='mm-menu'))[0]==='base','combate mostra o botão Transformação sempre visível');
const sopro=mv(c,'mm-m_dra_c');ok(sopro&&sopro.lock,'Sopro do Dragão fica bloqueado fora da transformação completa');
const garras=mv(c,'mm-m_lobo_g');ok(garras&&!garras.lock&&garras.imp,'Garras de Lobo funcionam sem transformação (improvisada)');
const gr0=garras.c,gp0=garras.pw;
__('cbAct')(l.findIndex(x=>x.id==='mm-menu'));ok(c.mmenu==='root','abrir o menu não gasta turno');
l=__('moves')(c);ok(l.some(x=>/Completa/.test(x.n))&&l.some(x=>/Parcial/.test(x.n))&&l.some(x=>/Híbrida/.test(x.n)),'menu mostra parcial, híbrida e completa');
__('cbAct')(l.findIndex(x=>/Completa/.test(x.n)));l=__('moves')(c);const hpB=S.me.h;
__('cbAct')(l.findIndex(x=>/Dragão/.test(x.n)&&!x.lock));ok(M.cur&&M.cur.md==='c'&&M.cur.f==='dragao'&&!c.mmenu,'transformar-se completamente em dragão em combate');
const sopro2=mv(c,'mm-m_dra_c');ok(sopro2&&!sopro2.lock,'com a forma completa, Sopro do Dragão fica liberado');
c.e.hp=400;c.e.mhp=400;S.me.en=100;const hp0=c.e.hp;__('cbAct')(__('moves')(c).findIndex(x=>x.id&&x.id.indexOf('mm-m_dra_c')===0));ok(c.e.hp<hp0-20,'Sopro do Dragão causa dano alto ('+(hp0-c.e.hp)+')');
const gAtiva=mv(c,'mm-m_lobo_g');ok(gAtiva&&gAtiva.imp,'em forma de dragão, a parte de lobo continua improvisada');
// parte ativa vs improvisada
__('mmReverter')();M.cur=null;let a1=mv(c,'mm-m_lobo_g');__('mmSet')('p',{f:'lobo',slot:'garras'});let a2=mv(c,'mm-m_lobo_g');ok(!a2.imp&&a2.pw>a1.pw&&a2.c<a1.c,'com a parte transformada a habilidade é mais forte e mais barata ('+Math.round(a1.pw)+'→'+Math.round(a2.pw)+')');
// fera: pouco efeito? (habilidades não restringem alvo), mas a feralização cresce por turno
M.fer=0;M.cur={md:'c',f:'dragao'};const f0=M.fer;S.me.en=100;__('cbAct')(__('moves')(c).findIndex(x=>x.id&&x.id.indexOf('mm-m_dra_e')===0));ok(M.fer>f0,'cada turno transformado aumenta a feralização ('+f0+'→'+M.fer.toFixed(1)+')');
c.e.hp=0;__('cbEnd')();
// 9) feralização bloqueia a sociedade
novo();M=aceita();__('mmAprender')('lobo','t',2);nivel(3);S.me.job='Agricultor';
ok(!__('mmBloq')('talk')&&!__('mmBloq')('sell'),'humano normal: conversa e lojas liberadas');
__('mmSet')('c',{f:'lobo'});ok(!__('av')('talk')&&!__('av')('sell')&&!__('av')('work'),'transformado por completo: sem conversar, trabalhar ou usar lojas');
ok(__('av')('rest')||__('av')('mm_meditar'),'ações de besta continuam');
__('mmReverter')();M.fer=30;ok(!__('mmBloq')('talk')&&!__('mmBloq')('sell'),'feralização baixa em forma humana não bloqueia');
M.fer=80;ok(!!__('mmBloq')('talk')&&!__('mmBloq')('sell'),'feralização 80 em forma humana: sem conversas, mas lojas ainda atendem');
M.fer=92;ok(!!__('mmBloq')('sell'),'feralização 92: nem lojas');
M.fer=40;__('mmSet')('h',{f:'lobo'});M.fer=40;ok(!!__('mmBloq')('sell')&&!__('mmBloq')('talk'),'híbrida com feralização 40: lojas recusam, conversa ainda possível');
M.fer=55;ok(!!__('mmBloq')('talk'),'híbrida com feralização 55: não consegue mais conversar');
__('mmReverter')();M.fer=70;S.me.en=100;NA=__('NA');V.v='mm_meditar';__('step')();ok(M.fer<60,'meditar reduz a feralização ('+M.fer.toFixed(0)+')');
// 10) tempo transformado aumenta a feralização
novo();M=aceita();__('mmAprender')('lobo','t',2);nivel(3);__('mmSet')('c',{f:'lobo'});M.fer=0;for(let i=0;i<5;i++)__('tick')();
ok(M.fer>=40&&M.fer<100,'cinco semanas como lobo completo: feralização '+M.fer);
__('mmReverter')();const fa=M.fer;__('tick')();ok(M.fer<fa,'em forma humana a feralização cai sozinha');
// 11) feralização total e controle involuntário
novo();M=aceita();__('mmAprender')('lobo','t',2);nivel(3);__('rnd=function(){return 0}');M.fer=80;M.cur=null;__('tick')();ok(M.cur&&M.cur.md==='c','feralização alta pode transformar sozinho');
__('rnd=Math.random');M.cur={md:'c',f:'lobo'};M.fer=99;S.me.m=1000;const dinheiro=S.me.m;__('tick')();ok(M.lost>0,'feralização 100: perde o controle');
ok(__('av')('mm_vagar')&&!__('av')('work')&&!__('av')('rest')&&!__('av')('talk'),'sem controle só resta vagar como besta');
for(let i=0;i<5;i++)__('tick')();ok(M.lost===0&&M.fer<100&&!M.cur&&S.me.m<dinheiro,'depois de semanas volta, mais pobre e menos querido');
// 12) fusão
novo();M=aceita();nivel(4);ok(!__('AV').mm_fundir(S.me),'fusão exige nível 5');nivel(5);ok(__('AV').mm_fundir(S.me),'nível 5 libera a fusão');
__('mmAprender')('urso','t',2);__('mmAprender')('aguia','t',2);S.me.en=100;__('mmFusao')('urso','aguia');ok(M.fm.grifo>=2&&S.me.en===70,'Urso + Águia = Grifo (custa 30 de energia)');
__('mmAprender')('lobo','t',2);__('mmAprender')('tigre','t',2);S.me.en=100;__('mmFusao')('lobo','tigre');const cu=Object.keys(M.cf)[0];
ok(cu&&M.fm[cu]===2&&M.cf[cu].n==='Lobo-Tigre'&&M.cf[cu].sk.length===6,'qualquer outra dupla gera forma única com habilidades das duas ('+(cu&&M.cf[cu].n)+')');
ok(__('mmFormas')().indexOf(cu)>=0&&__('mmF')(cu).fx.dm>MMF.tigre.fx.dm,'a forma única é mais forte que as originais ('+M.cf[cu].fx.dm+' contra '+MMF.tigre.fx.dm+')');
ok(JSON.stringify(JSON.parse(JSON.stringify(S.me.mm)).cf)===JSON.stringify(M.cf),'formas únicas sobrevivem ao salvar');
__('mmSet')('h',{f:cu});c=luta();ok(__('moves')(c).filter(x=>x.id&&x.id.indexOf('mm-')===0&&x.id.indexOf('@'+cu)>0).length===6,'a forma única oferece as 6 habilidades das duas espécies em combate');
S.cb=null;
// 13) quimeras
novo();M=aceita();['dragao','tigre','golem','cervo','serpente','morcego'].forEach(f=>__('mmAprender')(f,'t',2));nivel(4);
const rec={asas:'dragao',garras:'tigre',pele:'golem'};ok(__('mmSet')('q',{parts:rec})&&M.cur.leg&&M.cur.leg.n==='Colosso Alado','Asas de Dragão + Garras de Tigre + Pele de Constructo = Colosso Alado');
const fxq=__('FXs')();ok(fxq.df>.15&&fxq.dm>.1&&fxq.ev>.05,'as partes valem ao mesmo tempo ('+JSON.stringify(fxq)+')');
c=luta();const qk=mv(c,'mm-m_q_colosso');ok(qk&&!qk.lock,'a Quimera Lendária ganha uma habilidade própria');
c.e.hp=500;c.e.mhp=500;S.me.en=100;__('cbAct')(__('moves')(c).findIndex(x=>x.id&&x.id.indexOf('mm-m_q_colosso')===0));ok(c.e.hp<=500-50,'Queda do Colosso é o golpe mais pesado ('+(500-c.e.hp)+')');S.cb=null;
ok(!__('mmSet')('q',{parts:{asas:'dragao',garras:'tigre',pele:'golem',cabeca:'serpente'}}),'nível 4 limita a quimera a 3 partes');
nivel(5);ok(__('mmSet')('q',{parts:{asas:'dragao',garras:'tigre',pele:'golem',cabeca:'serpente',cauda:'serpente'}}),'nível 5 permite até 5 partes');
const livre=__('mmLeg')({asas:'morcego',garras:'tigre',pernas:'cervo'});ok(livre&&/^Quimera de/.test(livre.n)&&livre.fx.dm>0,'qualquer combinação de 3 espécies vira uma Quimera Lendária própria ('+livre.n+')');
ok(__('mmLeg')({asas:'dragao',garras:'tigre'})===null,'com menos de 3 espécies não é lendária');
ok(!__('mmSet')('q',{parts:{asas:'lobo'}}),'não dá para usar parte que a espécie não tem');
M.fm.cervo=1;ok(!__('mmSet')('q',{parts:{cabeca:'cervo'}}),'quimera exige domínio 2 nas espécies');
// montar e guardar pelo menu
novo();M=aceita();['dragao','tigre','golem'].forEach(f=>__('mmAprender')(f,'t',2));nivel(4);__('pend=null;XP=null');let pq=__('mmQuimera')(0,{});
let guard=0;while(pq&&guard++<10&&!/pronta/.test(pq.x)){const alvo=pq.o.find(o=>/Garras de Tigre|Asas de Dragão|Pele de Constructo/.test(o.t||o.n||o.l||JSON.stringify(o)))||pq.o[pq.o.length-1];__('pend=null');alvo.f();pq=__('pend');}
ok(pq&&/pronta/.test(pq.x),'o menu de montagem leva à quimera pronta');__('pend=null');pq.o[1].f();ok(M.qm.length===1&&M.cur&&M.cur.leg,'assumir e guardar como forma única');
c=luta();__('cbAct')(__('moves')(c).findIndex(x=>x.id==='mm-menu'));__('cbAct')(__('moves')(c).findIndex(x=>/Quimera guardada/.test(x.n)));ok(__('moves')(c).some(x=>/Colosso Alado/.test(x.n)),'quimera guardada pode ser reaplicada em combate');S.cb=null;
// 14) interface e persistência
novo();M=aceita();__('mmAprender')('lobo','t',1);ok(/Lobo/.test(__('mmHtml')())&&/Feralização/.test(__('mmBarra')()),'aba e faixa do Metamorfo mostram formas e feralização');
const js=JSON.parse(JSON.stringify(S));ok(js.me.mm&&js.me.mm.fm.lobo===1,'estado serializa em JSON');
delete S.me.mm;S.me.tr=[0,0,0,0];__('tick')();ok(true,'save antigo sem Metamorfo não quebra');
// 15) simulação longa
let erros=0;
for(let r=0;r<5;r++){novo();M=aceita();['lobo','aguia','tigre','golem','dragao','urso'].forEach(f=>__('mmAprender')(f,'t',2));nivel(3+(r%3));M.carc={lobo:1,serpente:1};S.me.pets=['Lobo-lunar'];S.me.su=1;
 for(let i=0;i<200&&!S.over;i++){try{
  if(S.cb){let g=0;while(S.cb&&g++<150){const l=__('moves')(S.cb);const cands=l.filter(x=>!x.lock&&!x.dis&&x.id&&(x.ut||x.k==='d'||x.id==='mv-ap'));const pk=cands[Math.floor(Math.random()*cands.length)]||l[0];__('cbAct')(l.indexOf(pk));if(S.me.h<40)S.me.h=90;if(S.me.en<20)S.me.en=60;}if(S.cb)__('cbEnd')();}
  if(__('pend')){const o=__('pend').o;if(!o.length){__('pend=null');}else __('choose')(Math.floor(Math.random()*o.length));continue;}
  S.me.m=Math.max(S.me.m,300);S.me.h=Math.max(S.me.h,60);S.me.en=Math.max(S.me.en,60);
  const ac=__('ACTS').filter(a=>__('av')(a.v)&&(/^mm_/.test(a.v)||['work','study','rest','train','explore','fight','cacar','pescar'].includes(a.v))).map(a=>a.v);
  if(!ac.length){S.week++;__('tick')();continue;}
  V.v=ac[Math.floor(Math.random()*ac.length)];if(Math.random()<.3&&__('av')('mm_forma')&&!M.lost){V.v='mm_forma';}__('step')();
 }catch(e){erros++;if(erros<4)console.log('ERRO',e.stack.split('\n').slice(0,4).join(' | '));break;}}
 S.over=0;
}
ok(erros===0,'simulação aleatória de 5 vidas x 200 semanas, com combates, sem erros');
