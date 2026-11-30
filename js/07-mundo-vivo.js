/* ===== v3: mundo vivo ===== */
var XP=null,NA={};
var RV={'Humano|Elfo':0,'Humano|Anão':5,'Humano|Povo-fera':-8,'Elfo|Anão':-10,'Elfo|Povo-fera':6,'Anão|Povo-fera':-5};
var KG0=[['Reino de Valdoria','Humano'],['Cidadela de Khazrum','Anão'],['Bosque de Ael-Sirion','Elfo'],['Clãs de Garravale','Povo-fera']];
var PL0=[['Porto Salgado',0],['Ponte do Corvo',0],['Forja de Khazrum',1],['Passo da Neve',1],['Vale de Ael-Sirion',2],['Aldeia de Garravale',3],['Capital de Valdoria',0],['Mercado de Khazrum',1]];
function W(){if(!S.wd){S.wd={kg:KG0.map(function(k){return{n:k[0],sp:k[1],rel:ri(-10,15),f:0,al:0,wr:0};}),pl:PL0.map(function(p){return{n:p[0],k:p[1],d:ri(2,4),f:0};}),rr:{},tn:20,md:55,h:[],q:[],dd:null,cs:[],nq:0};SPN.forEach(function(s){S.wd.rr[s]=50;});}return S.wd;}
function bias(n){var m=S.me,w=W(),b=n.sp===m.sp?8:(RV[n.sp+'|'+m.sp]!==undefined?RV[n.sp+'|'+m.sp]:(RV[m.sp+'|'+n.sp]||0));if(n.sp!==m.sp)b-=Math.round(w.tn/20);return b+Math.round((w.rr[m.sp]-50)/10);}
function fnd(){return W().pl.filter(function(p){return p.f;});}
function disc(){var w=W(),u=w.pl.filter(function(p){return!p.f;}),p;
 if(!u.length){var ki=ri(0,w.kg.length-1);if(rnd()<.4){var sp=pk(SPN),nm=pk(S1)+pk(S2);w.kg.push({n:'Reino de '+nm,sp:sp,rel:ri(-15,10),f:0,al:0,wr:0});ki=w.kg.length-1;}p={n:pk(['Vila','Porto','Forte','Ruínas de','Mercado'])+' '+pk(S1)+pk(S2),k:ki,d:ri(3,6),f:0};w.pl.push(p);}else p=pk(u);
 p.f=1;w.kg[p.k].f=1;lg('Descobriu '+p.n+', no território de '+w.kg[p.k].n+'.');return p;}
function imm(sp,from){var n=mk(ri(16,45));n.sp=sp;n.rel=Math.max(-10,bias(n));S.npcs.push(n);lg(n.n+' ('+sp+', '+n.job+') passou a morar em Aldeburgo'+(from?', vindo de '+from:'')+'.');return n;}
function arrive(p){var w=W(),k=w.kg[p.k],m=S.me;return{x:'Chegada a '+p.n,d:'Território de '+k.n+' ('+k.sp+'). Relação do reino com você: '+k.rel+(k.wr?' (EM GUERRA)':k.al?' (aliado)':'')+'.',o:[
 ob('Comerciar (investir 30)',function(){if(m.m<30){lg('Sem dinheiro para comerciar em '+p.n+'.');return;}lm(30);var g=Math.round(ri(20,90)*(k.rel>=0?1.3:.8));m.m+=g;lg('Comerciou em '+p.n+' e recebeu '+g+'.');}),
 ob('Conversar com os locais',function(){m.k+=2;k.rel=Math.min(100,k.rel+2);lg('Ouviu rumores em '+p.n+'.');if(rnd()<.45)disc();}),
 ob('Convidar alguém a mudar-se para Aldeburgo',function(){if(S.npcs.length>=popCap()+10){lg('Aldeburgo está cheia.');return;}imm(k.sp,p.n);k.rel+=1;}),
 ob('Estudar com um mestre local (20)',function(){if(m.m<20){lg('Sem dinheiro para a lição.');return;}lm(20);var e=ri(0,3);m.tr[e]+=4;m.k+=2;lg('Aprendeu '+EN[e]+' com um mestre de '+p.n+'.');}),
 ob('Partir',function(){lg('Partiu de '+p.n+'.');})]};}
NA.travel=function(){var p=W().pl[+$('pl').value];if(!p||!p.f){msg('Escolha um lugar já descoberto.');return false;}var m=S.me;if(m.en<15||m.m<10){msg('Viajar custa 10 de dinheiro e 15 de fôlego.');return false;}m.en-=15;lm(10);
 XP=function(){if(rnd()<.35)return{x:'Perigo na estrada',d:'A caminho de '+p.n+', homens armados cercam a trilha.',o:[ob('Pagar o pedágio (15)',function(){lm(15);pend=arrive(p);}),ob('Contornar pela mata',function(){if(rnd()<.4)disc();pend=arrive(p);})]};return arrive(p);};return true;};
NA.seek=function(){var m=S.me;if(m.en<15){msg('Precisa de 15 de fôlego.');return false;}m.en-=15;var ch=35+(nt('percepcao')?15:0)+lvl(3)*4+Math.round(m.k/4);if(rnd()*100<ch)disc();else lg('Vagou por trilhas desconhecidas sem achar nada.');return true;};
NA.diplo=function(){var w=W(),k=w.kg[+$('pl').value];if(!k||!k.f){msg('Escolha um reino conhecido.');return false;}var m=S.me;if(m.m<30){msg('Custa 30.');return false;}lm(30);m.en-=10;
 if(k.wr){if(rnd()<.35+Math.min(.3,(m.fm||0)/150)){k.wr=0;k.rel=-5;fa(4);lg('Selou a paz com '+k.n+'.');}else lg('A trégua com '+k.n+' foi recusada.');}
 else{var d=ri(6,14)+(nt('persuasao')?4:0)+((k.sp===m.sp)?3:0)+(m.fm>=20?3:0);k.rel=Math.min(100,k.rel+d);lg('Emissários a '+k.n+' (+'+d+' de relação).');if(k.rel>=60&&!k.al){k.al=1;S.dc=S.dc||{tx:1};S.dc.al=1;fa(4);lg('Aliança firmada com '+k.n+': comércio e proteção.');}}return true;};
NA.talk=function(){var n=S.sel?byId(S.sel):null;if(!n||n.dead){msg('Selecione uma pessoa viva.');return false;}var m=S.me,w=W(),g=gl(n);m.en-=5;
 var L={riqueza:'Os preços andam estranhos. Quem entende de mercado, lucra.',aventura:'Dizem que há terras além da mata, com ruínas e reinos inteiros.',família:'Só quero ver os meus em paz. A política anda me preocupando.',estudo:'Os livros dizem que cada reino guarda saberes diferentes.'}[g],mm=(n.mem||[]).length?' Ainda lembra: "'+n.mem[n.mem.length-1]+'"':'';
 XP=function(){return{x:'Conversa com '+n.n,d:n.n+' ('+n.sp+', '+af(n.rel)+') diz: "'+L+'"'+mm,o:[
  ob('Ouvir com atenção',function(){n.rel=Math.min(100,n.rel+3);m.k+=1;if(g==='aventura'&&n.rel>=10&&rnd()<.6){lg(n.n+' contou sobre um lugar distante.');disc();}else if(g==='riqueza'){lg(n.n+' sugere investir em '+GN[hot()].toLowerCase()+', que está em alta.');}else lg('Conversou com '+n.n+'.');rm(n,'Você me ouviu com atenção.');}),
  ob('Perguntar sobre o senhor e a política',function(){var l=lo();lg(n.n+' opina sobre '+(S.lord==='me'?'o seu governo':l?l.n:'o governo')+': '+(w.md>=60?'"O povo está satisfeito."':w.md>=35?'"Dizem que poderia ser melhor."':'"O povo está à beira da revolta."'));n.rel+=1;}),
  ob('Perguntar sobre as outras raças',function(){var b=bias(n);lg(n.n+' fala das outras raças com '+(b>=3?'simpatia':b<=-3?'desconfiança':'cautela')+'. Tensão racial na vila: '+Math.round(w.tn)+'.');}),
  ob('Pedir um favor',function(){if(n.rel>=25&&n.w>15){var g2=ri(8,25);n.w-=g2;m.m+=g2;n.rel-=4;lg(n.n+' ajudou com '+g2+'.');}else{n.rel-=3;lg(n.n+' recusou o favor.');}})]};};return true;};
NA.racea=function(){var m=S.me;if(m.m<20){msg('Custa 20.');return false;}lm(20);m.en-=8;var w=W();w.tn=Math.max(0,w.tn-8);var sp=$('pl').value;w.rr[sp]=Math.min(100,w.rr[sp]+8);fa(1);lg('Promoveu a convivência: '+sp+' ganhou respeito e a tensão baixou.');return true;};
var NACT=[{v:'travel',c:'Mundo',n:'Viajar a um lugar descoberto',d:'1 semana. Comércio, mestres, novos moradores. Escolha o lugar abaixo.'},{v:'seek',c:'Mundo',n:'Explorar além do mapa',d:'Procura novos lugares e reinos.'},{v:'diplo',c:'Mundo',n:'Diplomacia com um reino',d:'Presentes, alianças e paz. Custa 30.'},{v:'racea',c:'Mundo',n:'Promover convivência entre raças',d:'Custa 20. Escolha a raça abaixo.'},{v:'talk',c:'Pessoas',n:'Conversar com a pessoa selecionada',d:'Diálogo com escolhas e rumores.'}];
NACT.forEach(function(a){ACTS.push(a);});
CT=['Trabalho','Negócios','Equipe','Pessoas','Mundo','Treino','Caminhos','Aventura','Prestígio','Poder','Submundo'];
function aliveN(){return S.npcs.filter(function(p){return!p.dead;});}
var AV={apply:function(m){return S.ops.length>0;},promote:function(m){var r=m.rk||0;return m.job!=='Desempregado'&&r<3&&m.sk>=[10,30,60][r];},contract:function(m){return m.job==='Mercenário';},
manage:function(m){return m.biz.length>0;},ad:function(m){return m.biz.length>0;},expand:function(m){return m.biz.some(function(b){return(b.lv||1)<3;});},sell:function(m){return m.biz.length>0;},product:function(m){return m.biz.length>0&&(m.pq||0)<3;},royalc:function(m){return(m.ti||0)>=1;},
order:function(m){return(m.st||[]).length>0;},fire:function(m){return(m.st||[]).length>0;},guild:function(m){return!m.gd&&(m.fm||0)>=20;},guildup:function(m){return m.gd&&m.gd.lv<3;},
marry:function(m){return m.age>=18&&!m.sx&&aliveN().some(function(p){return p.rel>=50&&!p.sx&&p.age>=18;});},child:function(m){var s=m.sx&&byId(m.sx);return s&&!s.dead;},kill:function(m){return(m.sb||0)>=2;},duel:function(m){return m.age>=16;},
title:function(m){var n=(m.ti||0)+1;return n<=4&&(m.fm||0)>=[0,25,60,100,160][n]*.5;},office:function(m){var n=(m.of||0)+1;return n<=4&&(m.fm||0)>=[0,15,40,70,110][n]*.5;},
decree:function(m){return S.lord==='me'||(m.of||0)>=3;},coup:function(m){return S.lord!=='me'&&((m.of||0)>=2||(m.ti||0)>=2);},lobby:function(m){return(m.of||0)>=1||(m.ti||0)>=1||S.lord==='me';},law:function(m){return S.lord==='me'||(m.of||0)>=2;},embassy:function(m){return S.lord==='me'||(m.of||0)>=3;},
skill:function(m){return lvl(0)+lvl(1)+lvl(2)+lvl(3)>0;},tech:function(m){return m.k>=10;},fuse:function(m){return m.k>=20&&[0,1,2,3].filter(function(i){return lvl(i)>=2;}).length>=2;},path:function(m){return[0,1,2,3].some(function(i){return lvl(i)>=3;});},tsell:function(m){return(m.tq||[]).length>0;},
smug:function(m){return m.su;},blackm:function(m){return m.su;},buyp:function(m){return m.su;},freeslv:function(m){return m.sv>0;},buya:function(m){return m.su;},buyr:function(m){return(m.sb||0)>=10;},gang:function(m){return(m.sb||0)>=8;},bribe:function(m){return m.ht>0;},
sellg:function(m){var g=m.gs||{};return Object.keys(g).some(function(k){return g[k]>0;});},charity:function(m){return m.m>=10;},seek:function(m){return true;},travel:function(m){return fnd().length>0;},diplo:function(m){return W().kg.some(function(k){return k.f;})&&((m.fm||0)>=5||m.biz.length>0||(m.ti||0)>0||S.lord==='me');},racea:function(m){return(m.fm||0)>=8;}};
function av(v){var f=AV[v];return!f||!!f(S.me);}
var _ra=renderActs;renderActs=function(){var m=S.me;if(!m.su&&((m.sb||0)>0||m.ht>0||m.biz.some(function(b){return b.t==='Taverna';})||m.job==='Mercenário'))m.su=1;
 if(!av($('act').value)){$('act').value='work';}
 var c0=ACTS.filter(function(a){return a.c===CAT&&av(a.v);});if(!c0.length){var f=ACTS.filter(function(a){return av(a.v);})[0];CAT=f?f.c:'Trabalho';}
 _ra();
 Array.prototype.slice.call($('acts').children).forEach(function(b){if(!av(b.dataset.v))b.remove();});
 Array.prototype.slice.call($('cats').children).forEach(function(b){if(!ACTS.some(function(a){return a.c===b.dataset.c&&av(a.v);}))b.remove();});
 var cur=$('act').value,w=W(),pl=$('pl'),h='';
 if(cur==='travel')h=w.pl.map(function(p,i){return p.f?'<option value="'+i+'">'+p.n+' ('+w.kg[p.k].n+')</option>':'';}).join('');
 else if(cur==='diplo')h=w.kg.map(function(k,i){return k.f?'<option value="'+i+'">'+k.n+' (relação '+k.rel+(k.wr?', em guerra':k.al?', aliado':'')+')</option>':'';}).join('');
 else if(cur==='racea')h=SPN.map(function(s){return'<option value="'+s+'">'+s+' (respeito '+Math.round(w.rr[s])+')</option>';}).join('');
 if(pl.dataset.k!==cur+h){pl.innerHTML=h;pl.dataset.k=cur+h;}pl.style.display=h?'block':'none';};
var _ch=chance;chance=function(o){var e=o.emp?byId(o.emp):null;return Math.max(5,Math.min(90,_ch(o)+(e?bias(e):0)));};
function snap(){var m=S.me;return{f:m.fm||0,r:aliveN().reduce(function(a,p){return a+p.rel;},0),h:m.ht||0};}
var _cs=choose;choose=function(i){var p=pend;if(!p||!p.o[i])return;var s0=snap(),lb=p.o[i].l,ti=p.x;_cs(i);var s1=snap(),w=W(),df=s1.f-s0.f,dr=s1.r-s0.r,dh=s1.h-s0.h,sg=df*2+dr/4-dh*2;
 if(Math.abs(sg)>=3){w.md=Math.max(0,Math.min(100,w.md+Math.max(-6,Math.min(6,sg/3))));w.dd={t:ti+': '+lb,sg:sg>0?1:-1};w.h.unshift('Sem '+S.week+': '+ti+' → '+lb);if(w.h.length>8)w.h.pop();w.cs.push({due:S.week+ri(3,8),k:sg>0?1:-1,t:ti,l:lb});}};
function cons(c){var w=W(),m=S.me;if(c.k>0)return{x:'O povo lembra',d:'Por causa da sua decisão em "'+c.t+'" ('+c.l+'), a vila o respeita.',o:[ob('Aceitar a gratidão',function(){fa(2);var g=ri(15,40);m.m+=g;lg('Gratidão por "'+c.t+'": +'+g+' e fama.');}),ob('Pedir apoio político',function(){w.md=Math.min(100,w.md+4);fa(1);for(var i=0;i<3;i++){var p=npcR();if(p)p.rel=Math.min(100,p.rel+4);}lg('Usou a boa fama para ganhar aliados.');})]};
 return{x:'Retaliação',d:'Sua decisão em "'+c.t+'" ('+c.l+') deixou ressentimentos. Alguém quer cobrar.',o:[ob('Pagar a reparação (30)',function(){lm(30);w.md+=2;lg('Pagou reparação por "'+c.t+'".');}),ob('Enfrentar o ressentido',function(){foe('duel');}),ob('Ignorar',function(){fa(-2);for(var i=0;i<3;i++){var p=npcR();if(p)p.rel-=4;}lg('Ignorou o ressentimento; a vila comentou.');})]};}
var QT={fm:['Alcançar fama ',20,function(m){return m.fm||0;}],mo:['Juntar dinheiro: ',300,function(m){return m.m;}],pl:['Descobrir lugares: ',3,function(m){return fnd().length;}],al:['Ter reinos aliados: ',1,function(m){return W().kg.filter(function(k){return k.al;}).length;}],po:['Aldeburgo com habitantes: ',28,function(m){return aliveN().length;}],ra:['Pessoas que o admiram (afeto 60): ',4,function(m){return aliveN().filter(function(p){return p.rel>=60;}).length;}],vw:['Vitórias em combate: ',5,function(m){return m.vw||0;}],ha:['Ânimo do povo acima de ',60,function(m){return Math.round(W().md);}]};
function genQ(){var w=W(),ks=Object.keys(QT),k=ks[(w.nq+ri(0,ks.length-1))%ks.length];if(w.q.some(function(q){return q.t===k;}))k=ks[(ks.indexOf(k)+1)%ks.length];var v=Math.round(QT[k][1]*(1+w.nq*.5));if(k==='ha')v=Math.min(85,50+w.nq*4);if(k==='al')v=1+Math.floor(w.nq/3);w.q.push({t:k,v:v});}
function crisis(){var w=W(),m=S.me,d=1+Math.floor(w.nq/2),k=pk(w.kg.filter(function(x){return x.f;}));var T=[
 {x:'Grande invasão',d:'Uma horda marcha sobre Aldeburgo (força '+d+').',o:[ob('Defender a vila',function(){foe('hunt',['Líder da horda',60+45*d,8+4*d,14+6*d,60+35*d]);}),ob('Pagar tributo ('+(60*d)+')',function(){lm(60*d);w.md-=4;lg('Pagou tributo à horda.');}),ob('Evacuar',function(){w.md-=8;aliveN().forEach(function(p){if(p.age>50&&rnd()<.1){p.dead=1;lg(p.n+' morreu na fuga.');}});fa(-2);})]},
 {x:'Epidemia',d:'Uma doença se espalha entre as pessoas.',o:[ob('Financiar a cura ('+(40*d)+')',function(){lm(40*d);fa(3);w.md+=4;lg('Financiou a cura e salvou muitos.');}),ob('Isolar os doentes',function(){aliveN().forEach(function(p){if(rnd()<.05*d){p.dead=1;lg(p.n+' morreu da epidemia.');}});w.md-=3;}),ob('Ignorar',function(){m.h-=10;w.md-=8;aliveN().forEach(function(p){if(rnd()<.1){p.dead=1;lg(p.n+' morreu da epidemia.');}});})]},
 {x:'Cisma entre raças',d:'Uma briga aberta divide as raças da vila.',o:[ob('Mediar',function(){W().tn=Math.max(0,W().tn-15);fa(3);lg('Mediou o cisma.');}),ob('Apoiar a sua raça ('+m.sp+')',function(){var r=W().rr;r[m.sp]=Math.min(100,r[m.sp]+10);SPN.forEach(function(s){if(s!==m.sp)r[s]=Math.max(0,r[s]-5);});W().tn=Math.min(100,W().tn+12);lg('Apoiou os seus. A tensão subiu.');})]}];
 if(k&&!k.wr)T.push({x:'Ultimato de '+k.n,d:'O reino exige tributo, ou haverá guerra.',o:[ob('Pagar ('+(50*d)+')',function(){lm(50*d);k.rel+=8;lg('Pagou o tributo a '+k.n+'.');}),ob('Recusar e entrar em guerra',function(){k.wr=ri(6,12);k.rel=-50;lg('Guerra com '+k.n+'!');})]});
 return pk(T);}
var _st=step;step=function(){if(pend||S.over||S.cb)return;var a=$('act').value,w0=S.week;
 if(NA[a]){var r=NA[a]();if(r===false)return;msg('');XP=XP||null;$('act').value='';_st();$('act').value=a;}else{_st();}
 if(S.week>w0){tick();}
 if(XP&&!S.over&&!S.cb){var f=XP;XP=null;pend=f();}
 draw();};
function tick(){var w=W(),m=S.me,d=S.dc=S.dc||{tx:1},al=aliveN(),i;
 w.md=Math.max(0,Math.min(100,w.md+(d.tx===0?1:d.tx===2?-1.2:0)+(S.lw&&S.lw.ser===1?-.3:0)+(w.kg.some(function(k){return k.wr;})?-1:0)+(m.ht>3?-.3:.1)+(55-w.md)*.02));
 if(S.lord!=='me'&&S.week%26===0){var l=lo();if(l&&!l.dead){d.tx=pk([0,1,1,2]);lg('Decreto de '+l.n+': impostos '+['reduzidos','mantidos','aumentados'][d.tx]+'.');}}
 w.tn=Math.max(0,Math.min(100,w.tn+(S.lw&&S.lw.arm?.1:0)+(S.lw&&S.lw.ser===1?.3:-.1)-.05));
 if(S.lw&&S.lw.ser===1)w.rr['Povo-fera']=Math.max(0,w.rr['Povo-fera']-.4);if(S.lw&&S.lw.ser===0)w.rr['Povo-fera']=Math.min(100,w.rr['Povo-fera']+.2);
 SPN.forEach(function(s){w.rr[s]+=(50+(s===m.sp?Math.min(20,(m.fm||0)/3):0)-w.rr[s])*.01;});
 al.forEach(function(p){p.w=Math.max(0,p.w+1-d.tx);var tg=bias(p)*3;if(rnd()<.3)p.rel=Math.max(-100,Math.min(100,p.rel+(tg>p.rel?1:tg<p.rel?-1:0)));});
 if(S.npcs.length<popCap()+10&&rnd()<.03+w.md/1500){var sp=pk(SPN.filter(function(s){return rnd()*100<w.rr[s]+20;}).concat(['Humano']));imm(sp);}
 if(w.md<30&&rnd()<.04){var ex=al.filter(function(p){return!p.pf&&!p.hb&&p.id!==m.sx&&p.age>=18&&p.id!==S.lord;});if(ex.length){var e=pk(ex);S.npcs=S.npcs.filter(function(x){return x!==e;});lg(e.n+' deixou Aldeburgo, descontente com a situação.');}}
 w.kg.forEach(function(k){if(!k.f)return;k.rel=Math.max(-100,Math.min(100,k.rel+(k.al?.3:0)+(rnd()<.03?ri(-8,8):0)));if(k.wr>0){m.m=Math.max(0,m.m-3);w.md-=.5;if(rnd()<.03){var v=pk(aliveN().filter(function(p){return p.age>=18&&p.age<50&&p.sx!=='me';}));if(v){v.dead=1;lg(v.n+' morreu na guerra contra '+k.n+'.');}}k.wr--;if(!k.wr){lg('A guerra com '+k.n+' terminou.');k.rel=-10;}}else if(k.rel>=40&&m.biz.length)m.m+=3;
  if(k.rel<=-40&&!k.wr&&!k.al&&rnd()<.03){w.cs.push({due:S.week,k:0,war:k});}});
 al.forEach(function(){});if(al.length>3&&rnd()<.45){var p=pk(al),q=pk(al);if(p&&q&&p!==q&&p.age>=16&&q.age>=16){var T=['política','preços','os outros reinos','as raças','o clima','o senhor da vila'],tp=pk(T),r=rnd();p.fr=p.fr||[];if(p.fr.indexOf(q.id)>=0||(p.sp===q.sp&&r<.5)){p.rel+=0;lg(p.n+' e '+q.n+' conversaram sobre '+tp+' e concordaram.');}else if(r<.2&&w.tn>45&&p.sp!==q.sp){lg(p.n+' e '+q.n+' discutiram por causa de raça.');w.tn=Math.min(100,w.tn+1);}else if(w.dd&&r<.6){lg(p.n+' contou a '+q.n+': "'+w.dd.t+'" (você).');q.rel=Math.max(-100,Math.min(100,q.rel+w.dd.sg*2));}else lg(p.n+' e '+q.n+' conversaram sobre '+tp+'.');}}
 while(w.q.length<2)genQ();
 w.q=w.q.filter(function(q){if(QT[q.t][2](m)>=q.v){var rw=60+w.nq*40;m.m+=rw;fa(3);w.nq++;lg('Meta cumprida: '+QT[q.t][0]+q.v+'. Recompensa: '+rw+'.');if(w.nq%2===0)w.cs.push({due:S.week+ri(2,6),k:0,crisis:1});return false;}return true;});
 if(S.week>40&&S.week%36===0)w.cs.push({due:S.week+1,k:0,crisis:1});
 if(S.week%90===0){var np=disc();lg('Notícias de '+np.n+' chegaram à vila.');}
 if(w.md<20&&rnd()<.03&&S.lord!=='me')w.cs.push({due:S.week,k:0,rev:1});
 if(!pend&&!XP&&!S.over&&!S.cb){for(i=0;i<w.cs.length;i++)if(w.cs[i].due<=S.week){var c=w.cs.splice(i,1)[0];
  if(c.war)pend={x:'Ameaça de '+c.war.n,d:'A relação azedou e o reino prepara tropas.',o:[ob('Enviar emissários (30)',function(){lm(30);c.war.rel+=15;lg('A tensão com '+c.war.n+' diminuiu.');}),ob('Preparar a defesa (50)',function(){lm(50);c.war.wr=ri(5,9);lg('Guerra com '+c.war.n+'! A defesa segura a vila.');}),ob('Ignorar',function(){c.war.wr=ri(8,14);lg(c.war.n+' atacou! Guerra aberta.');})]};
  else if(c.crisis)pend=crisis();else if(c.rev)pend={x:'Revolta popular',d:'O povo, furioso, cerca quem governa.',o:[ob('Baixar os impostos',function(){S.dc.tx=0;w.md=Math.min(100,w.md+12);fa(2);lg('Impostos baixaram para acalmar o povo.');}),ob('Prender os líderes',function(){foe('duel');w.md-=5;}),ob('Apoiar os rebeldes',function(){var l=lo();if(l){l.rel=-50;lg(l.n+' foi deposto pela revolta.');l.dead=0;S.lord=0;lordChk();}w.md=Math.min(100,w.md+15);fa(3);})]};
  else pend=cons(c);break;}}}
var _dr=draw;draw=function(){_dr();var w=W(),n=S.sel?byId(S.sel):null,pn=$('npc'),el=$('wp');
 if(n&&!n.dead){var b=bias(n);pn.insertAdjacentHTML('beforeend','<div class="kv"><span>Vê a sua espécie com</span><span>'+(b>=6?'simpatia':b>=0?'neutralidade':b>=-6?'desconfiança':'hostilidade')+' ('+b+')</span></div>');}
 if(!el){el=document.createElement('div');el.className='card';el.id='wp';$('eco').parentNode.parentNode.appendChild(el);}
 var kh=w.kg.map(function(k){return'<div class="kv"><span>'+(k.f?k.n+' ('+k.sp+')':'Reino desconhecido')+'</span><span>'+(k.f?(k.wr?'GUERRA':k.al?'aliado':af(k.rel))+' ('+k.rel+')':'?')+'</span></div>';}).join('');
 el.innerHTML='<h2>Mundo e metas</h2><div class="kv"><span>Ânimo do povo</span><span>'+Math.round(w.md)+'</span></div><div class="kv"><span>Tensão entre raças</span><span>'+Math.round(w.tn)+'</span></div><div class="kv"><span>Respeito por raça</span><span>'+SPN.map(function(s){return s[0]+Math.round(w.rr[s]);}).join(' / ')+'</span></div><div class="kv"><span>Lugares descobertos</span><span>'+fnd().length+'</span></div>'+kh+'<h2 style="margin-top:10px">Metas</h2>'+w.q.map(function(q){return'<div class="kv"><span>'+QT[q.t][0]+q.v+'</span><span>'+Math.min(QT[q.t][2](S.me),q.v)+'/'+q.v+'</span></div>';}).join('')+(w.h.length?'<h2 style="margin-top:10px">Suas decisões marcantes</h2><ul class="log">'+w.h.slice(0,4).map(function(x){return'<li>'+x+'</li>';}).join('')+'</ul>':'');};
(function(){var s=document.createElement('select');s.id='pl';s.style.display='none';$('hr').parentNode.insertBefore(s,$('hr'));})();
