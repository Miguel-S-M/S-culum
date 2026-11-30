function alive(){return S.npcs.filter(function(p){return!p.dead;}).length;}
var CP=[[['Soco Concentrado',10,'d',10],['Chute Giratório',14,'d',16],['Postura de Ferro',10,'b',0],['Onda de Impacto',20,'d',24],['Punho do Dragão',30,'d',38]],[['Projétil Arcano',10,'d',12],['Barreira Arcana',12,'b',0],['Raio Gélido',18,'s',16],['Chama Ardente',22,'d',30],['Tempestade Arcana',35,'d',45]],[['Prece de Cura',12,'h',18],['Bênção',10,'u',0],['Olhar Penetrante',12,'e',0],['Selo Espiritual',20,'s',10],['Julgamento',35,'d',40]],[['Mordida Feroz',8,'d',9],['Regeneração',14,'h',22],['Fúria Selvagem',14,'u',0],['Pele de Aço',12,'b',0],['Instinto Predador',28,'d',36]]];
function cbHtml(){var c=S.cb,e=c.e,m=S.me,b='<button class="btn alt" onclick="cbAct(0)">Atacar</button>';for(var i=0;i<4;i++)for(var j=0;j<lvl(i);j++){var p=CP[i][j];b+='<button class="btn alt" onclick="cbAct('+(10+i*5+j)+')">'+p[0]+' ('+p[1]+' de energia)</button>';}b+='<button class="btn alt" onclick="cbAct(4)">Defender</button><button class="btn alt" onclick="cbAct(5)">Fugir</button>';var st=(c.u?' Bônus ativo.':'')+(c.g?' Guarda ativa.':'')+(c.sn?' Inimigo atordoado.':'');return'<div class="ev"><h2>Combate: '+e.n+'</h2><p>'+e.n+': '+e.hp+'/'+e.mhp+' de vida. Você: '+m.h+' de saúde, '+m.en+' de energia.'+st+'</p><p style="color:var(--mute)">'+c.l.slice(-4).join(' ')+'</p>'+b+'</div>';}
function cbAct(k){var c=S.cb,m=S.me,e=c.e,cr=CC.indexOf(m.job)>=0?3:0,pb=3*(m.pets||[]).length,d=0,t='',bo=c.u>0?1.3:1;
 if(k>=10){var i=Math.floor((k-10)/5),j=(k-10)%5,p=CP[i][j];if(m.en<p[1]){c.l.push('Energia insuficiente.');draw();return;}m.en-=p[1];
  if(p[2]==='h'){var hh=ri(p[3]-3,p[3]+3)+lvl(i)*2;m.h=Math.min(100,m.h+hh);t=p[0]+': recupera '+hh+'.';}
  else if(p[2]==='b'){c.g=2;t=p[0]+': você se protege.';}
  else if(p[2]==='u'){c.u=3;t=p[0]+': seus golpes ficam mais fortes.';}
  else if(p[2]==='e'){c.e=3;t=p[0]+': o inimigo perde precisão.';}
  else{d=Math.round((ri(Math.round(p[3]*.8),Math.round(p[3]*1.2))+lvl(i)*2+cr+pb)*bo);t=p[0]+' causa '+d+'.';if(p[2]==='s'&&rnd()<.5){c.sn=1;t+=' O inimigo ficou atordoado.';}}}
 else if(k===0){if(rnd()<.9){d=Math.round((ri(6,12)+lvl(0)*3+2*nt('forca')+cr+pb)*bo);t='Você acerta '+d+'.';}else t='Você erra o golpe.';}
 else if(k===4){c.g=1;m.en=Math.min(100,m.en+5);t='Você se defende.';}
 else{if(rnd()<.45+(nt('percepcao')?.2:0)){var ls=Math.min(m.m,ri(0,10));m.m-=ls;lg('Fugiu de '+e.n+(ls?' e perdeu '+ls+' no caminho':'')+'.');cbEnd();return;}t='Não conseguiu fugir.';}
 e.hp-=d;
 if(e.hp<=0){var rw=Math.round(c.rw*(cr&&c.ctx==='hunt'?1.5:1));m.m+=rw;if(cr)m.sk++;fa(c.ctx==='wild'?2:1);lg('Derrotou '+e.n+' e ganhou '+rw+'.');cbEnd();return;}
 var u='';
 if(c.sn){c.sn=0;u=e.n+' está atordoado e perde o turno.';}
 else{var ph=e.hit-.06*Math.min(nt('percepcao'),4)-(c.e>0?.25:0);if(rnd()<ph){var x=ri(e.a[0],e.a[1]);if(c.g>0)x=Math.round(x/2);m.h-=x;u=e.n+' acerta '+x+'.';}else u=e.n+' erra.';}
 if(c.g>0)c.g--;if(c.u>0)c.u--;if(c.e>0)c.e--;
 c.l.push(t+' '+u);
 if(m.h<=0){m.h=8;m.m=Math.floor(m.m/2);lg('Foi derrotado por '+e.n+', roubado e deixado ferido.');cbEnd();return;}
 cm();save();draw();}
var PA=[
{id:'ferro',e:0,n:'Punho de Ferro',d:'Golpes pesados e defesa firme.',dm:.2,df:.1,w:3,p:[['Golpe de Ferro',12,'d',20],['Muralha de Aço',14,'b',0],['Punho Implacável',26,'d',42]]},
{id:'dragao',e:0,n:'Estilo do Dragão',d:'Poder explosivo e lenda.',dm:.3,f:1,p:[['Garra do Dragão',14,'d',24],['Rugido',18,'s',22],['Chama do Dragão',32,'d',55]]},
{id:'aguia',e:0,n:'Estilo da Águia',d:'Velocidade, esquiva e precisão.',dm:.15,df:.15,w:2,f:1,p:[['Bote da Águia',12,'d',18],['Voo Rasante',12,'v',0],['Tempestade de Garras',28,'d',44]]},
{id:'corpo',e:0,n:'Corpo Absoluto',d:'Fortalecimento corporal absoluto.',dm:.1,df:.25,w:4,p:[['Pele de Diamante',14,'b',0],['Regeneração Marcial',16,'h',30],['Impacto Absoluto',30,'d',40]]},
{id:'armas',e:0,n:'Mestre de Armas',d:'Domínio de todas as armas.',dm:.2,w:6,p:[['Corte Preciso',12,'d',20],['Desarmar',16,'s',20],['Dança das Lâminas',30,'d',48]]},
{id:'fogo',e:1,n:'Mago de Fogo',d:'Dano contínuo e domínio da forja.',dm:.25,w:5,p:[['Bola de Fogo',14,'o',10],['Muralha de Chamas',16,'d',26],['Inferno',34,'d',58]]},
{id:'necro',e:1,n:'Necromante',d:'Drena vida e levanta mortos. O povo teme.',dm:.1,w:8,s:-1,p:[['Drenar Vida',14,'l',16],['Levantar Mortos',20,'r',10],['Praga Negra',30,'o',16]]},
{id:'arqui',e:1,n:'Arquimago',d:'Magia pura e conselheiro arcano.',dm:.3,w:6,f:1,p:[['Raio Arcano',12,'d',24],['Escudo Mágico',16,'b',0],['Cataclismo Arcano',38,'d',64]]},
{id:'gelo',e:1,n:'Mago do Gelo',d:'Controle do campo de batalha.',df:.1,w:3,p:[['Lança de Gelo',12,'d',20],['Prisão de Gelo',20,'s',14],['Nevasca',32,'d',50]]},
{id:'paladino',e:2,n:'Paladino',d:'Fé e aço. Exige Ki nível 2.',dm:.1,df:.2,f:1,s:1,rq:[0,2],p:[['Golpe Sagrado',14,'d',22],['Aura Divina',16,'b',0],['Luz Purificadora',26,'l',30]]},
{id:'oraculo',e:2,n:'Oráculo',d:'Visões e maldições.',w:4,f:1,p:[['Visão do Futuro',12,'v',0],['Maldição',18,'e',0],['Palavra Sagrada',30,'s',28]]},
{id:'clerigo',e:2,n:'Clérigo',d:'Cura e bênçãos.',df:.1,w:4,s:1,p:[['Cura Maior',16,'h',34],['Bênção Maior',14,'u',0],['Ressurgir',28,'h',55]]},
{id:'domador',e:3,n:'Domador',d:'Aliados selvagens.',dm:.15,w:3,s:1,p:[['Chamado Selvagem',14,'r',9],['Matilha',22,'r',14],['Pacto de Sangue',28,'d',44]]},
{id:'druida',e:3,n:'Druida',d:'A natureza como arma.',w:5,p:[['Espinhos',12,'o',9],['Casca de Árvore',14,'b',0],['Fúria da Natureza',32,'d',52]]},
{id:'berserker',e:3,n:'Berserker',d:'Fúria total. Temido pelo povo.',dm:.35,f:1,s:-1,p:[['Frenesi',14,'u',0],['Golpe Desmedido',16,'d',30],['Fúria Total',32,'d',60]]}];
var MSN=['Aldric','Brenna','Corvus','Delia','Edric','Fiora','Gael','Hesta','Ivor','Jora','Kael','Lyra','Moren','Nessa','Orin'];
function MST(P){return'Mestre '+MSN[PA.indexOf(P)%MSN.length];}
function myPaths(){var m=S.me;return PA.filter(function(p){return m.pa&&m.pa[p.e]===p.id;});}
function pdm(){return 1+myPaths().reduce(function(a,p){return a+(p.dm||0);},0);}
function pdf(){return 1-Math.min(.5,myPaths().reduce(function(a,p){return a+(p.df||0);},0));}
function pimp(){var m=S.me;myPaths().forEach(function(p){m.m+=p.w||0;if(S.week%4===0&&p.f)fa(p.f);if(p.s){var q=npcR();if(q)q.rel+=p.s;}});}
function rule(){if(S.lord!=='me')return;var m=S.me,d=S.dc=S.dc||{tx:1},al=S.npcs.filter(function(p){return!p.dead;});m.m+=Math.round(al.length*[.4,.8,1.5][d.tx]);if(d.tx===2){var q=npcR();if(q)q.rel-=1;}if(d.tx===0){var q2=npcR();if(q2)q2.rel=Math.min(100,q2.rel+1);}if(d.mur)al.forEach(function(p){p.w+=1;});if(d.rd)m.m+=Math.round(al.length*.3);if(d.pt&&(m.ht||0)>0)m.ht--;if(d.al)m.m+=8;if(d.ac){m.k+=1;if(rnd()<.02){var q3=npcR();if(q3&&q3.job!=='Estudioso'){q3.job='Estudioso';lg(q3.n+' ingressou na academia real.');}}}}
var TQQ=[['Qual é o propósito da técnica?',['Destruir o inimigo','Proteger a si mesmo','Dominar o oponente']],['Como você a desenvolve?',['Estudando textos e teorias','Meditando em silêncio','Treinando até a exaustão']],['Que preço aceita pagar?',['Muita energia, poder enorme','Equilíbrio entre custo e poder','Pouca energia, poder modesto']]];
var NM=[['Golpe','Postura','Pressão'],['Raio','Véu','Vínculo'],['Julgamento','Bênção','Voto'],['Garra','Pele','Instinto']],SF=['Erudito','Silencioso','Implacável'];
function techQ(ei,n,ans){var q=TQQ[n];return{x:'Desenvolver técnica ('+(n+1)+'/3)',d:q[0],o:q[1].map(function(l,j){return ob(l,function(){var a2=ans.concat([j]);if(n<2)pend=techQ(ei,n+1,a2);else mkTech(ei,a2);});})};}
function mkTech(ei,a){var m=S.me,kind=['d','b','s'][a[0]],base=kind==='d'?22:kind==='s'?16:0,mu=[1.5,1,.7][a[2]],cost=[28,18,10][a[2]];if(a[1]===0)m.k+=2;if(a[1]===2){m.h-=10;mu*=1.15;}var t={n:NM[ei][a[0]]+' '+SF[a[1]],e:ei,k:kind,p:Math.round(base*mu)+lvl(ei)*3,c:cost};m.tq=m.tq||[];m.tq.push(t);fa(1);lg('Criou uma técnica própria: '+t.n+' ('+EN[ei]+', custo '+cost+').');}
function foeN(n){var h=40+Math.round(n.t[1]/2)+(CC.indexOf(n.job)>=0?15:0);S.cb={e:{n:n.n,hp:h,mhp:h,a:[5+Math.round(n.t[1]/20),10+Math.round(n.t[1]/12)],hit:.65},d:0,l:[n.n+' aceita o duelo.'],rw:ri(15,35),ctx:'duel',nid:n.id};}
function pw(k){if(k>=200){var x=k-200,P=PA[Math.floor(x/3)],q=P.p[x%3];return[q[0],q[1],q[2],q[3],P.e];}if(k>=100){var u=S.me.tq[k-100];return[u.n,u.c,u.k,u.p,u.e];}var i=Math.floor((k-10)/5),p=CP[i][(k-10)%5];return[p[0],p[1],p[2],p[3],i];}
function cbHtml(){var c=S.cb,e=c.e,m=S.me,b='<button class="btn alt" onclick="cbAct(0)">Atacar</button>',B=function(k){var p=pw(k);return'<button class="btn alt" onclick="cbAct('+k+')">'+p[0]+' ('+p[1]+' de energia)</button>';};
 for(var i=0;i<4;i++)for(var j=0;j<lvl(i);j++)b+=B(10+i*5+j);
 myPaths().forEach(function(P){var pi=PA.indexOf(P);for(var t=0;t<3;t++)if(lvl(P.e)>=3+t)b+=B(200+pi*3+t);});
 (m.tq||[]).forEach(function(q,x){b+=B(100+x);});
 b+='<button class="btn alt" onclick="cbAct(4)">Defender</button><button class="btn alt" onclick="cbAct(5)">Fugir</button>';
 var st=(c.u?' Bônus ativo.':'')+(c.g?' Guarda ativa.':'')+(c.sn?' Inimigo atordoado.':'')+(c.o?' Inimigo sofrendo dano contínuo.':'')+(c.v?' Você está esquivando.':'')+(c.sm?' Aliado invocado.':'')+' Reservas: '+EN.map(function(n,i){return n+' '+ee()[i]+'/'+emax(i);}).join(', ')+'.';
 return'<div class="ev"><h2>Combate: '+e.n+'</h2><p>'+e.n+': '+e.hp+'/'+e.mhp+' de vida. Você: '+m.h+' de saúde, '+m.en+' de energia.'+st+'</p><p style="color:var(--mute)">'+c.l.slice(-4).join(' ')+'</p>'+b+'</div>';}
function cbAct(k){var c=S.cb,m=S.me,e=c.e,cr=CC.indexOf(m.job)>=0?3:0,pb=petp(),d=0,t='',bo=c.u>0?1.3:1,dm=pdm(),df=pdf();
 if(k>=10){var p=pw(k),i=p[4],kd=p[2],u2=(k>=100&&k<200)?m.tq[k-100]:null;if(!spend(i,p[1])||(u2&&u2.e2!=null&&!spend(u2.e2,p[1]))){c.l.push('Energia insuficiente.');draw();return;}
  if(kd==='h'){var hh=ri(p[3]-3,p[3]+3)+lvl(i)*2;m.h=Math.min(100,m.h+hh);t=p[0]+': recupera '+hh+'.';}
  else if(kd==='b'){c.g=2;t=p[0]+': você se protege.';}
  else if(kd==='u'){c.u=3;t=p[0]+': seus golpes ficam mais fortes.';}
  else if(kd==='e'){c.e=3;t=p[0]+': o inimigo perde precisão.';}
  else if(kd==='v'){c.v=2;t=p[0]+': você se prepara para esquivar.';}
  else if(kd==='r'){c.sm=4;c.sd=p[3]+lvl(i)*2;t=p[0]+': um aliado luta ao seu lado.';}
  else if(kd==='o'){c.o=3;c.od=Math.round((p[3]+lvl(i)*2)*dm);t=p[0]+': o inimigo sofre dano contínuo.';}
  else{d=Math.round((ri(Math.round(p[3]*.8),Math.round(p[3]*1.2))+lvl(i)*2+cr+pb)*bo*dm);t=p[0]+' causa '+d+'.';if(kd==='l'){m.h=Math.min(100,m.h+Math.round(d/2));t+=' Você recupera vida.';}if(kd==='s'&&rnd()<.5){c.sn=1;t+=' O inimigo ficou atordoado.';}}}
 else if(k===0){if(rnd()<.9){d=Math.round((ri(6,12)+lvl(0)*3+2*nt('forca')+cr+pb)*bo*dm);t='Você acerta '+d+'.';}else t='Você erra o golpe.';}
 else if(k===4){c.g=1;m.en=Math.min(100,m.en+5);t='Você se defende.';}
 else{if(rnd()<.45+(nt('percepcao')?.2:0)){var ls=Math.min(m.m,ri(0,10));m.m-=ls;lg('Fugiu de '+e.n+(ls?' e perdeu '+ls+' no caminho':'')+'.');cbEnd();return;}t='Não conseguiu fugir.';}
 e.hp-=d;
 if(c.sm>0){var sd=Math.round(c.sd*dm);e.hp-=sd;c.sm--;t+=' Seu aliado causa '+sd+'.';}
 if(c.o>0){e.hp-=c.od;c.o--;t+=' O dano contínuo causa '+c.od+'.';}
 if(e.hp<=0){var rw=Math.round(c.rw*(cr&&c.ctx==='hunt'?1.5:1));m.m+=rw;if(cr)m.sk++;m.vw=(m.vw||0)+1;if(S.lw&&S.lw.arm)m.m+=Math.round(rw*.2);if(e.n==='Dragão'){var avd=RA.filter(function(r){return(m.ra||[]).indexOf(r[0])<0;});if(avd.length)giveRa(pk(avd));}fa(c.ctx==='wild'?2:1);if(c.nid){var tn=byId(c.nid);if(tn)tn.rel-=30;fa(2);}lg('Derrotou '+e.n+' e ganhou '+rw+'.');cbEnd();return;}
 var u='';
 if(c.sn){c.sn=0;u=e.n+' está atordoado e perde o turno.';}
 else if(c.v>0&&rnd()<.6)u='Você esquiva o ataque de '+e.n+'.';
 else{var ph=e.hit-.06*Math.min(nt('percepcao'),4)-(c.e>0?.25:0);if(rnd()<ph){var x=ri(e.a[0],e.a[1]);if(c.g>0)x=Math.round(x/2);x=Math.round(x*df);m.h-=x;u=e.n+' acerta '+x+'.';}else u=e.n+' erra.';}
 if(c.g>0)c.g--;if(c.u>0)c.u--;if(c.e>0)c.e--;if(c.v>0)c.v--;
 c.l.push(t+' '+u);
 if(m.h<=0){m.h=8;m.m=Math.floor(m.m/2);lg('Foi derrotado por '+e.n+', roubado e deixado ferido.');cbEnd();return;}
 cm();save();draw();}
ACTS.push({v:'kill',c:'Pessoas',n:'Assassinar a pessoa selecionada',d:'Arriscado. Consequências graves se for pego.'},{v:'child',c:'Pessoas',n:'Ter um filho com o cônjuge',d:'Exige um cônjuge vivo.'},{v:'gift',c:'Pessoas',n:'Presentear a pessoa selecionada',d:'Custa 10 e aumenta o afeto.'},{v:'duel',c:'Pessoas',n:'Desafiar para um duelo',d:'Combate contra a pessoa selecionada.'},
{v:'product',c:'Negócios',n:'Desenvolver um produto',d:'Até 3 níveis, +15% de lucro cada.'},{v:'royalc',c:'Negócios',n:'Contrato com a nobreza',d:'Renda fixa por 12 semanas. Exige título.'},
{v:'master',c:'Caminhos',n:'Estudar com um mestre',d:'Escolha o caminho abaixo. Custa 25.'},{v:'path',c:'Caminhos',n:'Seguir um caminho',d:'Exige nível 3 e 2 lições (ou nível 5).'},{v:'tech',c:'Caminhos',n:'Desenvolver uma técnica própria',d:'Escolha a energia abaixo e responda 3 perguntas.'},
{v:'decree',c:'Poder',n:'Decretar uma medida',d:'Governante ou Governador. Escolha abaixo.'},{v:'coup',c:'Poder',n:'Dar um golpe de Estado',d:'Derruba o senhor da vila. Muito arriscado.'});
CT=['Trabalho','Negócios','Equipe','Pessoas','Treino','Caminhos','Aventura','Prestígio','Poder'];
