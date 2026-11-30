/* ===== v4 ===== */
var _W=W;W=function(){var w=_W();if(!w.mf)w.mf={};return w;};
var MJ={'Comerciante':['O cliente parece %.',['apressado','desconfiado','generoso'],['Fechar logo','Mostrar garantias','Oferecer o artigo de luxo']],'Agricultor':['O céu indica %.',['seca','chuva forte','geada'],['Irrigar','Drenar','Cobrir as mudas']],'Ferreiro':['A peça pede %.',['têmpera','forja longa','polimento'],['Resfriar na água','Martelar mais','Lixar a lâmina']],'Guarda':['O suspeito tenta %.',['fugir','esconder algo','atacar'],['Bloquear a saída','Revistar','Sacar a arma']],'Curandeiro':['O paciente sofre de %.',['febre','ferida','veneno'],['Compressa fria','Ataduras','Antídoto']],'Mago':['O feitiço oscila em %.',['fogo','gelo','luz'],['Conter as chamas','Aquecer o fluxo','Dispersar']],'_':['A tarefa exige %.',['velocidade','cuidado','força'],['Trabalhar rápido','Trabalhar com atenção','Usar força bruta']]};
var MG=[['O mestre avança com um golpe %.',['alto','baixo','lateral'],['Bloquear em cima','Bloquear embaixo','Esquivar de lado']],['O símbolo brilha em %.',['vermelho','azul','dourado'],['Canalizar fogo','Canalizar gelo','Canalizar luz']],['A tigela ressoa em tom %.',['grave','médio','agudo'],['Entoar baixo','Entoar médio','Entoar alto']],['O animal demonstra %.',['medo','fome','raiva'],['Acalmar','Alimentar','Impor respeito']]];
function mini(ti,T,n,done){var sc=0,r=0;function nx(){var c=ri(0,2);return{x:ti+' ('+(r+1)+'/'+n+')',d:T[0].replace('%',T[1][c]),o:T[2].map(function(l,j){return ob(l,function(){if(j===c)sc++;r++;if(r<n)pend=nx();else done(sc);});})};}return nx();}
NA.minij=function(){var m=S.me;if(m.en<15){msg('Precisa de 15 de fôlego.');return false;}m.en-=15;var T=MJ[m.job]||MJ._;XP=function(){return mini('Desafio do ofício: '+m.job,T,5,function(s){var g=Math.round(Math.max(m.pay,6)*(1+m.sk/100)*(.6+s*.4)*1.3);m.m+=g;m.sk+=s>=3?2:1;lg('Desafio de '+m.job+': '+s+'/5 acertos, ganhou '+g+'.');});};return true;};
function revM(){var w=W(),u=PA.filter(function(p){return!w.mf[p.id];});if(!u.length)return;var p=pk(u);w.mf[p.id]=1;lg('Rumor: '+MST(p)+' ensina o caminho '+p.n+'.');}
var _dc=disc;disc=function(){var p=_dc();if(rnd()<.18)revM();return p;};
NA.master=function(){var P=PA.find(function(x){return x.id===$('pa').value;}),m=S.me;if(!P||!W().mf[P.id]){msg('Você ainda não encontrou o mestre deste caminho. Explore, viaje e converse para ouvir rumores.');return false;}if(m.m<25||m.en<15){msg('Custa 25 de dinheiro e 15 de fôlego.');return false;}m.m-=25;m.en-=15;m.ms=m.ms||{};XP=function(){return mini('Treino com '+MST(P),MG[P.e],5,function(s){if(s>=3){m.ms[P.id]=(m.ms[P.id]||0)+1;m.tr[P.e]+=3+s;m.k+=2;lg('Treinou com '+MST(P)+' ('+s+'/5): lição '+m.ms[P.id]+'.');}else{m.tr[P.e]+=1;lg('O treino com '+MST(P)+' foi mal ('+s+'/5). O mestre pede que volte.');}});};return true;};
var _mt=mkTech;mkTech=function(ei,a){_mt(ei,a);var m=S.me,t=(m.tq||[])[m.tq.length-1],P=m.pa&&PA.find(function(x){return x.id===m.pa[ei];});if(t&&P){t.n=P.n+': '+t.n;t.p=Math.round(t.p*1.25);t.c=Math.max(8,t.c-3);lg('O caminho '+P.n+' moldou a técnica: mais forte e mais barata.');}};
var PS=[['sang','Sanguinário','+20% de dano contra humanos',function(m){return(m.kh||0)>=10;}],['labor','Mãos Calejadas','+10% no salário',function(m){return ac(m,'work')>=30;}],['pers','Língua de Prata','o afeto cresce sozinho',function(m){return ac(m,'soc')+ac(m,'talk')>=25;}],['estu','Mente Afiada','+1 conhecimento a cada 4 semanas',function(m){return ac(m,'study')>=25;}],['cari','Coração Generoso','+1 fama a cada 8 semanas',function(m){return ac(m,'charity')>=8;}],['somb','Pés de Veludo','reduz o quanto você é procurado',function(m){return ac(m,'smug')+ac(m,'blackm')>=5;}],['viaj','Pé na Estrada','expedições rendem mais rumores',function(m){return ac(m,'travel')+ac(m,'seek')>=8;}]];
function ac(m,k){return(m.ac||{})[k]||0;}function hp(id){return(S.me.ps||[]).indexOf(id)>=0;}
function chkP(){var m=S.me;m.ps=m.ps||[];PS.forEach(function(p){if(m.ps.indexOf(p[0])<0&&p[3](m)){m.ps.push(p[0]);lg('Nova passiva: '+p[1]+' ('+p[2]+').');}});}
function hum(n){return!/Lobo|Cervo|Raposa|Coruja|Dragão|Wyvern|Fênix|Unicórnio|Grifo/.test(n);}
var _pd=pdm;pdm=function(){return _pd()+(S.cb&&hum(S.cb.e.n)&&hp('sang')?.2:0);};
var _ce=cbEnd;cbEnd=function(){var c=S.cb;if(c&&c.e.hp<=0&&hum(c.e.n)){S.me.kh=(S.me.kh||0)+1;chkP();}_ce();};
var _s3=step;step=function(){var a=$('act').value,w0=S.week;_s3();if(S.week>w0&&a){var m=S.me;m.ac=m.ac||{};m.ac[a]=(m.ac[a]||0)+1;chkP();draw();}};
function exp1(n){var m=S.me,T=[
['Trilha bloqueada','Árvores caídas fecham o caminho.',[['Abrir à força (10 de fôlego)',function(){m.en-=10;if(rnd()<.6)lg('Abriu caminho.');else{m.h-=8;lg('Se feriu abrindo caminho.');}}],['Procurar um atalho',function(){if(rnd()<.4+(nt('percepcao')?.3:0))lg('Achou um atalho.');else{m.en-=10;lg('O atalho não levou a nada.');}}]]],
['Acampamento de viajantes','Mercadores e andarilhos dividem uma fogueira.',[['Negociar',function(){var g=ri(10,50);m.m+=g;lg('Negociou no acampamento: +'+g+'.');}],['Ouvir histórias',function(){m.k+=2;if(rnd()<.4)revM();else lg('As histórias renderam conhecimento.');}],['Convidar um guia para Aldeburgo',function(){if(S.npcs.length<popCap()+10)imm(pk(SPN),'a estrada');}]]],
['Criatura territorial','Algo grande vigia a clareira.',[['Enfrentar',function(){foe('wild',pk(CR));}],['Contornar',function(){lg('Contornou a criatura.');}],['Tentar domesticar',function(){wild0().o[2].f();}]]],
['Ruínas esquecidas','Um santuário surge entre as raízes.',[['Entrar',function(){pend=ruins();}],['Seguir adiante',function(){lg('Deixou as ruínas para trás.');}]]],
['Tempestade','O céu fecha de repente.',[['Abrigar-se',function(){m.en+=10;lg('Esperou a tempestade passar.');}],['Seguir adiante',function(){m.h-=10;m.k+=1;if(rnd()<.5)disc();}]]],
['Eremita','Um velho vive isolado entre as pedras.',[['Pedir ensinamento',function(){m.k+=3;var e=ri(0,3);m.tr[e]+=3;if(rnd()<.4)revM();}],['Oferecer comida (5)',function(){lm(5);fa(1);if(rnd()<.5)disc();}]]]],t=pk(T),P={x:'Expedição ('+(n+1)+'/3): '+t[0],d:t[1]};
 P.o=t[2].map(function(q){return ob(q[0],function(){q[1]();if(S.cb||pend!==P)return;if(n<2)pend=exp1(n+1);else{disc();if(hp('viaj')&&rnd()<.3)revM();lg('A expedição terminou.');}});});return P;}
NA.seek=function(){var m=S.me;if(m.en<20){msg('Precisa de 20 de fôlego.');return false;}m.en-=20;XP=function(){return exp1(0);};return true;};
NA.move=function(){var w=W(),m=S.me,v=$('pl').value,cur=w.cur===undefined?'H':String(w.cur);if(!v||v===cur){msg('Escolha outro destino.');return false;}if(m.m<40){msg('Mudar-se custa 40.');return false;}m.m-=40;
 var car=S.npcs.filter(function(p){return!p.dead&&(p.id===m.sx||p.pf||p.hb);}),ids=car.map(function(p){return p.id;});w.tw=w.tw||{};w.tw[cur]={n:S.npcs.filter(function(p){return ids.indexOf(p.id)<0;}),lord:S.lord,ops:S.ops,pol:[m.ti||0,m.of||0]};
 var t=w.tw[v],nm=v==='H'?'Aldeburgo':w.pl[+v].n;
 if(t){S.npcs=car.concat(t.n);S.lord=t.lord;S.ops=t.ops;m.ti=t.pol[0];m.of=t.pol[1];}
 else{var k=w.kg[w.pl[+v].k],ns=[];for(var i=0;i<14;i++){var n=mk(ri(0,60));if(rnd()<.7)n.sp=k.sp;ns.push(n);}S.npcs=car.concat(ns);S.lord=0;S.ops=[];lordChk();for(i=0;i<4;i++)newOp();m.ti=0;m.of=0;}
 w.cur=v;S.sel=null;S.selJ=null;lg('Mudou-se para '+nm+'. Família e equipe foram junto; títulos e cargos ficaram para trás.');return true;};
function newRk(){S.rk={on:1,g:300,f:200,land:6,tx:1,mode:'dev',lv:[1,1,1,1,1,1,1,1,1,1,1,1],df:[0,0,0,0,0,0,0,0,0,0,0,0],war:null,sel:null};}
NA.kcoup=function(){var m=S.me;if(m.m<300){msg('Subornar a corte custa 300.');return false;}m.m-=300;m.en-=15;var ps=infVal('mil')+Math.round(infVal('pol')/2)+(m.st||[]).length*6+Math.round(m.m/40)+aliveN().filter(function(p){return p.rel>=60;}).length*2;
 if(rnd()*100<Math.max(10,Math.min(80,25+ps/2))){newRk();m.ti=4;m.of=4;fa(25);aliveN().forEach(function(p){p.rel+=p.rel>=40?5:-3;});lg('O rei caiu! Você governa o reino: administre regiões, ouro e comida, e prepare os exércitos.');}
 else S.over=['Executado por traição','O golpe contra o rei fracassou e você foi levado ao cadafalso.'];return true;};
NA.kwar=function(){var R=S.rk,w=W(),i=+$('pl').value,k=w.kg[i];if(!k||!k.f||k.al){msg('Escolha um reino conhecido e não aliado.');return false;}if(R.g<100){msg('Custa 100 de ouro do reino.');return false;}R.g-=100;k.wr=99;k.rel=-60;var d=w.nq,own=[];for(var j=0;j<12;j++)own.push(j%4<2?0:1);
 R.war={e:i,own:own,init:own.slice(),t:0,mc:4,ec:7,ar:[{o:0,s:12+Math.max(0,R.land-6)*2,c:4,t:null},{o:0,s:12,c:5,t:null},{o:1,s:8+ri(0,4)+d*2,c:7,t:null},{o:1,s:7+ri(0,4)+d*2,c:6,t:null},{o:1,s:7+ri(0,4)+d*2,c:11,t:null},{o:0,s:12,c:9,t:null}]};R.mode='rec';R.sel=null;lg('Guerra declarada a '+k.n+'! O tabuleiro de guerra está no painel Reino.');return true;};
[{v:'minij',c:'Trabalho',n:'Desafio do ofício (minigame)',d:'Opcional: rende mais que trabalhar, se você acertar.'},{v:'move',c:'Mundo',n:'Mudar-se para outro reino ou vila',d:'Custa 40. Nova cidade, novas pessoas. Escolha abaixo.'},{v:'kcoup',c:'Poder',n:'Golpe contra o rei',d:'Custa 300. Se falhar, você morre. Se vencer, governa o reino.'},{v:'kwar',c:'Poder',n:'Declarar guerra a um reino',d:'Abre o tabuleiro de guerra. Custa 100 de ouro do reino.'}].forEach(function(a){ACTS.push(a);});
AV.marry=function(m){return m.age>=18&&!m.sx&&aliveN().some(function(p){return p.rel>=30&&!p.sx&&p.age>=18;});};
AV.minij=function(m){return m.job!=='Desempregado';};AV.master=function(m){return Object.keys(W().mf).length>0;};AV.move=function(m){return fnd().length>0;};
AV.kcoup=function(m){return S.lord==='me'&&!S.rk&&(m.fm||0)>=40;};AV.kwar=function(m){return S.rk&&S.rk.on&&!S.rk.war&&W().kg.some(function(k){return k.f&&!k.al;});};
var _ra2=renderActs;renderActs=function(){_ra2();var cur=$('act').value,w=W(),pl=$('pl'),h='';
 if(cur==='move'){var c=w.cur===undefined?'H':String(w.cur);if(c!=='H')h+='<option value="H">Aldeburgo (casa)</option>';h+=w.pl.map(function(p,i){return p.f&&String(i)!==c?'<option value="'+i+'">'+p.n+' ('+w.kg[p.k].n+')</option>':'';}).join('');}
 else if(cur==='kwar')h=w.kg.map(function(k,i){return k.f&&!k.al?'<option value="'+i+'">'+k.n+'</option>':'';}).join('');
 if(h){pl.innerHTML=h;pl.style.display='block';pl.dataset.k='';}
 var pa=$('pa'),f=cur==='master',key=f?'m'+Object.keys(w.mf).join():'a';if(pa.dataset.v4!==key){pa.dataset.v4=key;pa.innerHTML=PA.filter(function(p){return!f||w.mf[p.id];}).map(function(p){return'<option value="'+p.id+'">'+p.n+' ('+EN[p.e]+', '+MST(p)+'): '+p.d+'</option>';}).join('');}};
var RGN=['Marca do Norte','Vale Dourado','Costa Cinzenta','Bosque Alto','Forte da Serra','Planícies','Mina Velha','Pântano','Colinas','Rio Largo','Passo Oeste','Ilha Cinza'];
function adj(a,b){return Math.abs(a%4-b%4)+Math.abs(Math.floor(a/4)-Math.floor(b/4))===1;}
function cap(a,c){S.rk.war.own[c]=a.o;}
function mv(a,c){var V=S.rk.war,ar=V.ar,d=ar.find(function(x){return x.c===c&&x.o!==a.o;});
 if(d){var p1=a.s*(.8+rnd()*.5),p2=d.s*(.8+rnd()*.5)*(1+(V.own[c]===d.o?.15+(d.o===0?.12*S.rk.df[c]:0):0));
  if(p1>=p2){ar.splice(ar.indexOf(d),1);a.s=Math.max(1,Math.round(a.s-p2*.5));a.c=c;cap(a,c);if(a.o===0)lg('Seu exército venceu em '+RGN[c]+'.');}else{ar.splice(ar.indexOf(a),1);d.s=Math.max(1,Math.round(d.s-p1*.5));if(a.o===0)lg('Seu exército foi destruído em '+RGN[c]+'.');}}
 else{var f=ar.find(function(x){return x.c===c&&x.o===a.o&&x!==a;});if(f){f.s+=a.s;ar.splice(ar.indexOf(a),1);}else{a.c=c;cap(a,c);}}}
function rkTick(){var R=S.rk,m=S.me;if(!R||!R.on)return;var V=R.war,tm=[.7,1,1.4][R.tx],i;
 for(i=0;i<Math.min(12,R.land);i++){R.g+=Math.round((4+2*R.lv[i])*tm);R.f+=3+R.lv[i];}
 var w=W();w.md=Math.max(0,Math.min(100,w.md+(R.tx===2?-.3:R.tx===0?.2:0)));
 if(!V)return;var k=w.kg[V.e],ar=V.ar,me=ar.filter(function(a){return a.o===0;}),sm=me.reduce(function(a,b){return a+b.s;},0);
 R.f-=Math.round(sm/6);R.g-=Math.round(sm/8);if(R.f<0){R.f=0;me.forEach(function(a){a.s=Math.max(1,Math.round(a.s*.9));});lg('Falta de comida enfraquece seus exércitos.');}if(R.g<0){R.g=0;w.md-=1;}
 me.slice().forEach(function(a){if(a.t!=null&&ar.indexOf(a)>=0){var t=a.t;a.t=null;if(adj(a.c,t))mv(a,t);}});
 ar.filter(function(a){return a.o===1;}).forEach(function(a){if(ar.indexOf(a)<0||rnd()>.45)return;var dx=V.mc%4-a.c%4,dy=Math.floor(V.mc/4)-Math.floor(a.c/4),nx=Math.abs(dx)>=Math.abs(dy)&&dx?a.c+(dx>0?1:-1):dy?a.c+(dy>0?4:-4):a.c;if(nx!==a.c&&nx>=0&&nx<12&&adj(a.c,nx))mv(a,nx);});
 V.t++;if(V.t%3===0&&ar.filter(function(a){return a.o===1;}).length<5&&!ar.some(function(a){return a.c===V.ec;}))ar.push({o:1,s:8+w.nq*2,c:V.ec,t:null});
 R.sel=null;
 if(V.own[V.mc]===1){lg('A capital caiu! Você foi deposto.');S.lord=0;m.of=0;m.ti=Math.min(m.ti,2);fa(-20);m.m=Math.floor(m.m/2);k.wr=0;k.rel=-30;R.war=null;S.rk=null;}
 else if(V.own[V.ec]===0){var gn=0;for(i=0;i<12;i++)if(V.init[i]===1&&V.own[i]===0)gn++;var lt=150+w.nq*50;R.g+=lt;R.land=Math.min(12,R.land+gn);fa(10);k.wr=0;k.rel=-10;R.war=null;R.mode='dev';lg('Vitória contra '+k.n+'! Despojos: '+lt+' de ouro e '+gn+' regiões anexadas.');}}
function rkc(i){var R=S.rk,V=R.war;if(!V){if(i>=R.land)return;if(R.mode==='fort'){if(R.g<30)return msg('Falta ouro.');R.g-=30;R.df[i]=Math.min(3,R.df[i]+1);}else{if(R.g<40||R.lv[i]>=5)return msg(R.lv[i]>=5?'Nível máximo.':'Falta ouro.');R.g-=40;R.lv[i]++;}draw();return;}
 var a=V.ar.find(function(x){return x.o===0&&x.c===i;});
 if(R.sel!=null&&R.sel!==i){var s=V.ar.find(function(x){return x.o===0&&x.c===R.sel;});if(s&&adj(R.sel,i)){s.t=i;R.sel=null;draw();return;}}
 if(R.mode==='rec'&&V.own[i]===0&&!a){if(R.g<25||R.f<8)return msg('Falta ouro ou comida.');R.g-=25;R.f-=8;V.ar.push({o:0,s:10,c:i,t:null});draw();return;}
 if(R.mode==='rec'&&a&&R.sel===i){if(R.g<25||R.f<8)return msg('Falta ouro ou comida.');R.g-=25;R.f-=8;a.s+=10;draw();return;}
 R.sel=a?i:null;draw();}
function rkm(x){S.rk.mode=x;draw();}function rktx(){S.rk.tx=(S.rk.tx+1)%3;draw();}function rkf(){var R=S.rk;if(R.g<30)return msg('Falta ouro.');R.g-=30;R.f+=30;draw();}
var _dr2=draw;draw=function(){_dr2();var m=S.me,w=W(),R=S.rk,el=$('rkp'),nm=w.cur===undefined||w.cur==='H'?'Aldeburgo':w.pl[+w.cur].n;
 $('cal').textContent+=' Residência: '+nm+'.';
 if((m.ps||[]).length)$('me').insertAdjacentHTML('beforeend','<h2 style="margin-top:10px">Passivas</h2>'+m.ps.map(function(id){var p=PS.find(function(x){return x[0]===id;});return'<div class="kv"><span>'+p[1]+'</span><span>'+p[2]+'</span></div>';}).join(''));
 if(!el){el=document.createElement('div');el.className='card';el.id='rkp';$('wp').parentNode.insertBefore(el,$('wp'));}
 if(!R||!R.on){el.style.display='none';return;}el.style.display='block';var V=R.war,B=function(md,t,c){return'<button class="btn alt'+(R.mode===md?' on':'')+'" onclick="rkm(\''+md+'\')">'+t+'</button>';};
 var h='<h2>Reino'+(V?': guerra contra '+w.kg[V.e].n:'')+'</h2><div class="kv"><span>Ouro / Comida</span><span>'+Math.round(R.g)+' / '+Math.round(R.f)+'</span></div><div class="kv"><span>Terras</span><span>'+R.land+' regiões</span></div><div class="btns" style="margin:8px 0"><button class="btn alt" onclick="rktx()">Impostos: '+['baixos','normais','altos'][R.tx]+'</button><button class="btn alt" onclick="rkf()">Comprar comida (30 ouro)</button>'+(V?B('rec','Recrutar (25 ouro, 8 comida)'):B('dev','Desenvolver (40)')+B('fort','Fortificar (30)'))+'</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">';
 for(var i=0;i<12;i++){var mine=V?V.own[i]===0:i<R.land,a=V?V.ar.find(function(x){return x.c===i;}):null,t=RGN[i]+(V&&(i===V.mc||i===V.ec)?' ★':'');
  if(V&&a)t+='<br><b>'+(a.o===0?'Meu':'Inimigo')+' '+a.s+'</b>'+(a.t!=null?' →'+RGN[a.t].split(' ')[0]:'');else if(!V&&mine)t+='<br>Nv'+R.lv[i]+' Def'+R.df[i];else if(!V)t+='<br>—';
  h+='<button class="btn alt" style="padding:4px;font-size:.72rem;line-height:1.25;border:2px solid '+(R.sel===i?'var(--acc)':mine?'var(--good)':V?'var(--bad)':'var(--line)')+'" onclick="rkc('+i+')">'+t+'</button>';}
 h+='</div><p style="color:var(--mute);font-size:.85rem">'+(V?'Clique num exército seu e depois numa região vizinha para ordenar. As ordens rodam ao avançar a semana. Exércitos consomem ouro e comida. Tome a capital inimiga (★) e proteja a sua.':'Clique numa região sua para desenvolver ou fortificar. Declare guerra em Poder.')+'</p>';el.innerHTML=h;};
var _tk=tick;tick=function(){_tk();var m=S.me;if(hp('labor')&&m.job!=='Desempregado')m.m+=Math.round(m.pay*.1);if(hp('pers')&&rnd()<.3){var p=npcR();if(p)p.rel=Math.min(100,p.rel+1);}if(hp('estu')&&S.week%4===0)m.k+=1;if(hp('cari')&&S.week%8===0)fa(1);if(hp('somb')&&m.ht>0&&rnd()<.2)m.ht--;rkTick();};
