/* ===== v14b: guerra no campo: ações, combate de campanha, habilidades exclusivas, honra e recompensas =====
   Usa o núcleo de js/21-eventos-mundiais.js. Tudo aqui depende de haver (ou ter havido) uma guerra:
   as ações só aparecem em campanha, e os pergaminhos de guerra só caem durante guerras. */

/* --- honra, patentes, medalhas e pergaminhos --- */
function wevEmGuerra(){var ev=S.wev;return!!(ev&&ev.id==='guerra'&&(!ev.fim||(S.wfin&&S.wfin.n===ev.n)));}
function wcls(c){var m=S.me;
  if(c==='mago')return m.job==='Mago'||m.job==='Mago da Corte'||lvl(1)>=3;
  if(c==='marcial')return m.job==='Artista Marcial'||m.job==='Mestre de Armas'||lvl(0)>=3;
  if(c==='paladino')return['Sacerdote','Guarda Real','Mestre de Armas'].indexOf(m.job)>=0||(lvl(2)>=2&&lvl(0)>=1);
  return true;}
/* o: {pts mérito, hon honra, dh desonra, pn pontos de guerra, mor moral}. A desonra pesa mais em países que a odeiam. */
function wevHonra(o){var m=S.me,mi=wmil(),ev=wevAtivo(),P=WPS[mi.pk||'H']||WPS.H;
  mi.pts=Math.max(0,mi.pts+(o.pts||0));
  if(o.hon){mi.hon+=Math.round(o.hon*(mi.merc?.5:1));if(!mi.merc)fa(Math.ceil(o.hon/2));}
  if(o.dh){mi.dh+=o.dh;fa(-Math.round(o.dh*P.des*1.5));if(P.des>=1.5)wnpcs(2,o.dh);}
  if(ev){ev.pn+=o.pn||0;ev.mor=Math.max(0,Math.min(100,ev.mor+(o.mor||0)));}
  wevPromo();wevMedalhas();}
function wevPromo(){var mi=wmil(),P=WPS[mi.pk||'H']||WPS.H;
  while(mi.pat<6&&mi.pts>=WPTS[mi.pat+1]&&!(mi.merc&&mi.pat>=3)){mi.pat++;var nm=P.pat[mi.pat],r=Math.min(5,1+Math.ceil(mi.pat/2));lg('🎖️ Promovido a '+nm+'.');
    showCards([{t:'PROMOÇÃO',r:r,e:'🎖️',h:hh(nm),n:nm,s:'Patente '+(mi.pat+1)+' de 7',fx:['Soldo semanal: '+(P.sold+mi.pat*5)+'.'].concat(mi.pat>=2?['Libera o assalto a fortalezas.']:[]).concat(mi.pat>=3?['Libera o comando de tropas.']:[]),how:'Mérito de guerra: '+mi.pts+' pontos.',rn:RN[r]}]);
    if(mi.pat===2||mi.pat===4||mi.pat===6)wevPergaminho(mi.pat>=6?4:mi.pat>=4?3:2,'Promoção a '+nm+'.');}}
function wevMedalhas(){var mi=wmil(),pk=mi.pk||'H',P=WPS[pk]||WPS.H;
  [['bravura',mi.bv>=1,'Prêmio de bravura em combate.'],['sangue',mi.fer>=1,'Ferido no campo de batalha.'],['merito',mi.pts>=100,'100 pontos de mérito militar.'],
   ['miseric',mi.mis>=3,'Poupou ou salvou vidas na guerra.'],['cerco',mi.cerco>=1,'Tomou uma fortaleza inimiga.'],[P.med,mi.hon>=12&&!mi.merc,'Honra servindo a '+P.n+'.'],
   ['heroi',mi.hon>=30&&mi.vit>=3,'Feitos heróicos em guerra.'],['protetor',mi.mis>=5&&mi.hon>=10,'Protegeu o povo na guerra.'],['carniceiro',mi.dh>=12,'Métodos sem honra em guerra.']
  ].forEach(function(t){if(t[1]&&!holds(t[0]))give(t[0],t[2]);});}
/* sorteia um pergaminho de guerra de raridade até rmax. Quem age com honra tende a receber habilidades patrióticas; quem age sem, desonrosas. */
function wevPergaminho(rmax,how){if(!wevEmGuerra())return false;var mi=wmil(),des=mi.dh>mi.hon,pat=mi.hon>mi.dh,pool=[],tot=0;
  Object.keys(REG).forEach(function(id){var R=REG[id];if(!R.gw||(R.k!=='tec'&&R.k!=='hpa')||holds(id)||R.r>rmax||R.r<Math.max(1,rmax-2))return;if(R.cls&&!wcls(R.cls))return;
    var w=R.tg==='des'?(des?4:pat?1:2):R.tg==='pat'?(pat?4:des?1:2):2;if(R.r===rmax)w*=3;pool.push([id,w]);tot+=w;});
  if(!pool.length)return false;var x=rnd()*tot,id=pool[0][0];for(var i=0;i<pool.length;i++){x-=pool[i][1];if(x<=0){id=pool[i][0];break;}}
  return give(id,'Pergaminho de guerra: '+how);}
function wevDesonra(c,n){var m=S.me,mi=wmil(),P=WPS[wmodo()==='alistado'?mi.pk:wpais().pk]||WPS.H;n=n||1;mi.dh+=n;fa(-Math.round(n*P.des*1.5));if(P.des>=1.5)wnpcs(1,n);wevMedalhas();}
function wevPatria(c,n){var mi=wmil();if(wmodo()!=='alistado'||mi.merc)return;mi.hon+=n||1;fa(1);wevPromo();wevMedalhas();}

/* evento ativo, ou um evento vazio se a guerra acabou na mesma semana (as ações de campo podem terminar depois do fim) */
function wev0(){return wevAtivo()||{mor:50,int:1,contra:'',pn:0,pe:0,cerc:0};}

/* --- ações --- */
function wact(v,c,n,d,avf,naf){ACTS.push({v:v,c:c,n:n,d:d});AV[v]=avf;NA[v]=naf;}
function wchk(en,mh){var m=S.me;if(m.en<en){msg('Você precisa de '+en+' de energia.');return false;}if(mh&&m.h<mh){msg('Você precisa de ao menos '+mh+' de saúde para isso.');return false;}m.en-=en;return true;}
function wCamp(m){return wmodo()==='alistado';}
function wCmb(m){return wmodo()==='alistado'&&m.mil.papel==='combate';}
function wApo(m,jobs){return wmodo()==='alistado'&&m.mil.papel==='apoio'&&jobs.indexOf(m.job)>=0;}
function wCivil(m){var ev=wevAtivo();return!!ev&&ev.id==='guerra'&&wmodo()===''&&m.age>=18&&S.lord!=='me'&&wmil().st!=='preso';}

wact('g_batalha','Guerra','Entrar em batalha campal','Combate contra soldados inimigos. Rende mérito, honra e recompensas.',wCmb,function(){if(!wchk(20,30))return false;XP=function(){wluta('campal');return null;};return true;});
wact('g_patrulha','Guerra','Patrulhar a fronteira','Vigia o território. Pode render escaramuças, achados ou a descoberta de alvos.',wCmb,function(){if(!wchk(10,0))return false;
  XP=function(){var r=rnd(),ev=wev0();if(r<.3){wluta('patrulha');return null;}
    if(r<.55){ev.alvo=1;wevHonra({pts:3,pn:2});lg('A patrulha descobriu uma vila inimiga mal defendida e um comboio de suprimentos.');return null;}
    wevHonra({pts:2,pn:1});var g=ri(4,12);S.me.m+=g;lg('Patrulhou a fronteira sem encontrar resistência e recolheu '+g+' em despojos.');return null;};return true;});
wact('g_fogueira','Guerra','Dormir junto à fogueira','Descansa no acampamento: recupera saúde e energia, e a conversa com a tropa renova a moral.',wCamp,function(){var m=S.me,ev=wevAtivo();
  m.h=Math.min(100,m.h+12);m.en=Math.min(100,m.en+25);ev.mor=Math.min(100,ev.mor+2);lg('Dormiu junto à fogueira do acampamento.');XP=function(){return rnd()<.4?wFogueira():null;};return true;});
wact('g_pilhar','Guerra','Atacar e saquear uma vila inimiga','Destruir vilas rende despojos e avanço na guerra, mas custa honra e reputação.',wCmb,function(){if(!wchk(15,25))return false;XP=wPilhagem;return true;});
wact('g_emboscada','Guerra','Emboscar um comboio de suprimentos','Golpe de surpresa contra o comboio inimigo. Você ataca primeiro.',wCmb,function(){if(!wchk(15,30))return false;XP=function(){wluta('emboscada');return null;};return true;});
wact('g_cerco','Guerra','Assaltar uma fortaleza inimiga','Combate duro contra veteranos e um capitão. Exige patente de Cabo e 50 de saúde. Grande mérito.',function(m){return wCmb(m)&&m.mil.pat>=2&&(wevAtivo().cerc||0)<3;},function(){if(!wchk(25,50))return false;XP=function(){wluta('cerco');return null;};return true;});
wact('g_comandar','Guerra','Comandar uma companhia','Exige patente de Sargento. Decida como atacar: o resultado depende da moral e do seu posto.',function(m){return wCmb(m)&&m.mil.pat>=3;},function(){if(!wchk(20,0))return false;XP=wComando;return true;});
wact('g_missao','Guerra','Missão especial do comandante','Exige patente de Soldado. Escolhas difíceis, com honra, desonra e recompensas.',function(m){return wCamp(m)&&m.mil.pat>=1;},function(){if(!wchk(12,0))return false;XP=wMissao;return true;});
wact('g_treino','Guerra','Treinar com a tropa','Treino de campanha: melhora uma energia e dá um pouco de mérito.',wCamp,function(){if(!wchk(15,0))return false;var m=S.me,e=ri(0,3);m.tr[e]+=3;m.k+=1;m.sk+=1;wevHonra({pts:1});lg('Treinou com a tropa: '+EN[e]+' +3.');return true;});
wact('g_ritual','Guerra','Conjurar uma barragem arcana','Só magos. Gasta 12 de Mana e castiga o exército inimigo à distância.',function(m){return wCmb(m)&&(m.job==='Mago'||m.job==='Mago da Corte');},function(){if(ee()[1]<12){msg('Faltou Mana para a barragem (12).');return false;}if(!wchk(10,0))return false;spend(1,12);
  wevHonra({pts:6,pn:6,mor:1});lg('Conjurou uma barragem arcana sobre as linhas inimigas.');if(rnd()<.1)wevPergaminho(4,'Barragem arcana de cerco.');return true;});
wact('g_forjar','Guerra','Forjar armas para o exército','Só ferreiros. Renda boa, mérito e avanço na guerra, sem pegar em armas.',function(m){return wApo(m,['Ferreiro']);},function(){if(!wchk(15,0))return false;var g=ri(20,40);S.me.m+=g;wevHonra({pts:4,pn:2});lg('Forjou armas e armaduras para o exército: +'+g+'.');return true;});
wact('g_curar','Guerra','Tratar feridos no hospital de campanha','Só curandeiros. Salva soldados de ambos os lados e rende fama e mérito.',function(m){return wApo(m,['Curandeiro','Curandeiro da Corte']);},function(){if(!wchk(15,0))return false;var mi=wmil();
  wevHonra({pts:4,hon:1,pn:2});fa(1);if(rnd()<.4){mi.mis=(mi.mis||0)+1;lg('Tratou feridos dos dois lados do conflito.');wevMedalhas();}else lg('Tratou feridos no hospital de campanha.');return true;});
wact('g_prece','Guerra','Abençoar a tropa','Só sacerdotes. Eleva a moral do exército e rende honra.',function(m){return wApo(m,['Sacerdote']);},function(){if(!wchk(12,0))return false;wevHonra({pts:4,hon:1,pn:1,mor:5});lg('Conduziu as preces do acampamento: a moral subiu.');return true;});
wact('g_corrida','Guerra','Levar mensagens pelas linhas inimigas','Só mensageiros. Arriscado, mas decisivo para a guerra.',function(m){return wApo(m,['Mensageiro']);},function(){if(!wchk(15,0))return false;
  XP=function(){if(rnd()<.35){wluta('patrulha');return null;}var g=ri(20,40);S.me.m+=g;wevHonra({pts:5,pn:3});lg('Atravessou as linhas inimigas e entregou a mensagem: +'+g+'.');return null;};return true;});
wact('g_dispensa','Guerra','Desertar do exército','Abandona o posto. A pena depende da lei e da cultura do país onde você serve.',wCamp,function(){wevRecusar(wevAtivo(),1);return true;});
/* esforço de guerra dos civis */
wact('g_voluntario','Guerra','Alistar-se como voluntário','Entra no exército por vontade própria. Sua rotina passa a ser a da campanha.',function(m){return wCivil(m)&&wmil().st!=='foragido';},function(){var m=S.me,r=WROLE[m.job];wevAlistar(wevAtivo(),r==='apoio'?'apoio':r==='merc'?'merc':'combate',1);return true;});
wact('g_suprimentos','Guerra','Fornecer suprimentos ao exército','Contrato de guerra: investe 30 e recebe mais. Bom para quem produz ou vende.',function(m){return wCivil(m)&&m.m>=30;},function(){var m=S.me,ev=wevAtivo();
  if(!wchk(10,0))return false;lm(30);var b=['Comerciante','Mercador da Guilda','Agricultor','Pescador','Ferreiro','Artesão'].indexOf(m.job)>=0?1.3:1,g=Math.round(ri(55,85)*b);m.m+=g;fa(1);ev.pn+=2;lg('Forneceu suprimentos ao exército e recebeu '+g+'.');return true;});
wact('g_doar','Guerra','Doar ao esforço de guerra','Custa 30. Rende fama e afeto, e ajuda o país na guerra.',function(m){return wCivil(m)&&m.m>=30;},function(){var m=S.me,ev=wevAtivo();lm(30);fa(3);ev.pn+=1;for(var i=0;i<3;i++){var p=npcR();if(p)p.rel=Math.min(100,p.rel+3);}lg('Doou ao esforço de guerra.');return true;});
/* calamidades: cada uma tem uma ação de apoio e uma de combate */
Object.keys(WCAL).forEach(function(key){['ap','cb'].forEach(function(r){var a=WCAL[key][r];
  wact(a.v,'Calamidade',a.n,a.d,function(m){var ev=wevAtivo();return wmodo()==='servico'&&!!ev&&ev.id===key&&m.mil.papel===(r==='ap'?'apoio':'combate');},function(){return wCalam(key,a);});});});
wact('e_repouso','Calamidade','Descansar no alojamento','Recupera saúde e energia para o próximo dia de serviço.',function(m){return wmodo()==='servico';},function(){var m=S.me;m.h=Math.min(100,m.h+10);m.en=Math.min(100,m.en+20);lg('Descansou no alojamento.');return true;});
function wCalam(key,a){var m=S.me,ev=wevAtivo();if(!wchk(a.en,20))return false;ev.pn+=a.pn;fa(a.fm);
  XP=function(){if(a.luta&&rnd()<.5){foe(key==='horda'?'hunt':'amb',a.luta);S.me.m+=0;return null;}
    var g=ri(a.g[0],a.g[1]);S.me.m+=g;if(a.risco&&rnd()<a.risco){S.me.h-=10;lg('Contraiu a doença durante o serviço (-10 de saúde).');}lg(a.n+': +'+g+'.');return null;};return true;}
/* prisão */
wact('p_pena','Prisão','Cumprir a pena','Passa a semana na cela. A pena diminui.',function(m){return wmodo()==='preso';},function(){lg('Passou a semana na cela.');return true;});
wact('p_suborno','Prisão','Subornar o carcereiro (80)','Reduz a pena em 4 semanas.',function(m){return wmodo()==='preso'&&m.m>=80;},function(){var mi=wmil();lm(80);mi.pr=Math.max(1,mi.pr-4);lg('Subornou o carcereiro: a pena diminuiu.');return true;});
wact('p_fuga','Prisão','Tentar fugir','Pode escapar, mas vira foragido. Se falhar, a pena aumenta.',function(m){return wmodo()==='preso';},function(){var m=S.me,mi=wmil(),ch=25+lvl(0)*4+(nt('percepcao')?10:0)+(owns('sombra')?15:0);
  if(m.en<15){msg('Você precisa de 15 de energia.');return false;}m.en-=15;if(rnd()*100<ch){mi.st='foragido';mi.pr=0;m.ht=(m.ht||0)+2;lg('Fugiu da prisão! Agora é um foragido.');}else{mi.pr+=3;lg('A fuga falhou: a pena aumentou em 3 semanas.');}return true;});

/* --- eventos de campanha --- */
function wFogueira(){var m=S.me,ev=wev0(),k=ri(0,2);
  if(k===0)return{x:'🔥 Histórias ao redor da fogueira',d:'Um veterano conta como foi a última campanha. A tropa escuta em silêncio.',o:[
    ob('Ouvir e aprender',function(){m.k+=2;m.tr[0]+=2;lg('Aprendeu com as histórias do veterano.');}),
    ob('Cantar com a tropa',function(){ev.mor=Math.min(100,ev.mor+4);wevHonra({pts:1,hon:1});lg('A canção da tropa levantou a moral.');}),
    ob('Jogar dados (10)',function(){if(m.m<10){lg('Sem dinheiro para apostar.');return;}if(rnd()<.5){m.m+=15;lg('Ganhou nos dados.');}else{lm(10);lg('Perdeu nos dados.');}})]};
  if(k===1)return{x:'🔥 O recruta assustado',d:'Um recruta chora ao lado da fogueira. Amanhã será sua primeira batalha.',o:[
    ob('Acalmar o recruta',function(){wevHonra({pts:1,hon:1,mor:2});fa(1);lg('Acalmou o recruta e ganhou a gratidão da tropa.');}),
    ob('Contar a verdade sobre a guerra',function(){m.k+=2;ev.mor=Math.max(0,ev.mor-2);lg('Contou a verdade crua sobre a guerra.');}),
    ob('Mandar que se cale',function(){lg('Mandou o recruta se calar.');})]};
  return{x:'🔥 Alarme na madrugada',d:'Sentinelas gritam: soldados inimigos rondam o acampamento.',o:[
    ob('Pegar a arma e enfrentá-los',function(){wluta('patrulha');}),ob('Ficar quieto no escuro',function(){ev.mor=Math.max(0,ev.mor-2);lg('Ficou quieto enquanto os outros enfrentavam o ataque.');})]};}
function wPilhagem(){var m=S.me,P=WPS[wmil().pk||'H'],ev=wev0(),ct=ev.contra||'o inimigo';
  return{x:'🔥 Vila de '+ct,d:'Sua tropa chega a uma vila de '+ct+'. A guarnição é pequena e o capitão ordena que ninguém seja poupado. '+(P.des>=1.5?'Em '+wpais().n+', isso seria motivo de vergonha.':'Cada soldado decide o que fazer com o butim.'),o:[
    ob('Queimar a vila e saquear tudo',function(){var g=ri(50,110);m.m+=g;wevHonra({pts:8,dh:3,pn:5,mor:2});lg('Queimou a vila e saqueou '+g+'. O fogo foi visto de longe.');if(rnd()<.12)wevPergaminho(3,'Butim de uma vila queimada.');}),
    ob('Saquear só os armazéns do exército',function(){var g=ri(25,55);m.m+=g;wevHonra({pts:5,hon:1,pn:3});lg('Saqueou só os depósitos militares: +'+g+'.');}),
    ob('Atacar a guarnição de surpresa',function(){wluta('pilhagem');}),
    ob('Poupar os civis e retirar-se',function(){var mi=wmil();mi.mis=(mi.mis||0)+1;wevHonra({pts:1,hon:2,mor:-1});fa(1);lg('Poupou os civis e se retirou. O capitão fechou a cara, mas o povo agradeceu.');})]};}
function wComando(){var m=S.me,mi=wmil(),ev=wev0(),base=ev.mor/250+mi.pat*.03;
  var tent=function(p,ok,mal,dano){return function(){if(rnd()<p){wevHonra(ok);lg('A manobra deu certo: '+wpatente()+' '+m.n+' venceu na colina.');}else{wevHonra(mal);m.h-=dano;lg('A manobra falhou: a companhia recuou com baixas (-'+dano+' de saúde).');}};};
  return{x:'🚩 Comando de tropas',d:'Como '+wpatente()+', você comanda uma companhia (moral '+Math.round(ev.mor)+'). O inimigo ocupa uma colina.',o:[
    ob('Ataque frontal',tent(.4+base,{pts:10,hon:3,pn:9,mor:4},{pts:2,pn:-5,mor:-7},18)),
    ob('Flanquear pela mata',tent(.55+base,{pts:8,hon:2,pn:7,mor:3},{pts:2,pn:-2,mor:-4},8)),
    ob('Manter posição e fortificar',function(){wevHonra({pts:4,hon:1,pn:2,mor:1});lg('Fortificou a posição sem arriscar a tropa.');})]};}
function wMissao(){var m=S.me,mi=wmil(),k=ri(0,3);
  if(k===0)return{x:'🕵️ Missão: espionar o acampamento inimigo',d:'O comandante quer saber a força do inimigo antes do próximo ataque.',o:[
    ob('Infiltrar-se à noite',function(){var ch=45+(nt('percepcao')?15:0)+(owns('sombra')?20:0);if(rnd()*100<ch){wevHonra({pts:8,hon:1,pn:5});lg('Voltou com os planos do inimigo.');}else{wevHonra({pts:1,mor:-2});m.h-=12;lg('Foi descoberto e fugiu ferido (-12 de saúde).');}}),
    ob('Subornar um oficial inimigo (40)',function(){if(m.m<40){lg('Sem dinheiro para o suborno.');return;}lm(40);wevHonra({pts:6,pn:4,dh:1});lg('Um oficial inimigo vendeu os planos. O método não foi bonito.');}),
    ob('Capturar um mensageiro',function(){wluta('emboscada');})]};
  if(k===1)return{x:'⛓️ Missão: prisioneiros de guerra',d:'Sua unidade capturou soldados inimigos. O comandante deixa o destino deles nas suas mãos.',o:[
    ob('Executá-los',function(){wevHonra({pts:3,dh:3,pn:2});lg('Executou os prisioneiros. Os soldados evitaram seu olhar.');if(rnd()<.1)wevPergaminho(3,'Execução de prisioneiros.');}),
    ob('Interrogar e entregar ao comando',function(){wevHonra({pts:5,hon:1,pn:3});lg('Entregou os prisioneiros ao comando, com as informações que deram.');}),
    ob('Libertar em troca de informações',function(){mi.mis=(mi.mis||0)+1;wevHonra({pts:3,hon:1,pn:rnd()<.5?4:0});fa(1);lg('Libertou os prisioneiros em troca de informações.');})]};
  if(k===2)return{x:'🌉 Missão: a ponte estratégica',d:'Uma ponte liga os dois exércitos. Quem a controla decide a campanha.',o:[
    ob('Sabotá-la à noite',function(){wevHonra({pts:6,pn:4});lg('Sabotou a ponte sem alarde.');}),
    ob('Defendê-la contra o ataque',function(){wluta('campal');}),
    ob('Incendiá-la com o inimigo em cima',function(){wevHonra({pts:6,dh:2,pn:8});lg('Incendiou a ponte com tropas inimigas sobre ela.');})]};
  return{x:'🚶 Missão: refugiados na estrada',d:'Camponeses fogem da guerra pela estrada, levando tudo o que têm.',o:[
    ob('Escoltá-los até um lugar seguro',function(){mi.mis=(mi.mis||0)+1;wevHonra({pts:3,hon:2,mor:-1});fa(1);lg('Escoltou os refugiados até um lugar seguro.');}),
    ob('Confiscar as provisões para a tropa',function(){var g=ri(20,45);m.m+=g;wevHonra({pts:2,dh:2,pn:1});lg('Confiscou as provisões dos refugiados: +'+g+'.');}),
    ob('Ignorá-los',function(){lg('Seguiu adiante sem olhar para trás.');})]};}

/* --- combate de campanha --- */
function wluta(t){var ev=wevAtivo(),mi=wmil(),T=WLUTA[t],I=ev?ev.int:1,
  pool=T.boss?WENM.chefe:(T.pool==='veterano'||(mi.pat>=2&&rnd()<.4)||(I>=3&&rnd()<.3))?WENM.veterano:WENM.comum,b=pk(pool),f=1+.15*(I-1)+.03*mi.pat;
  foe('guerra',[b[0],Math.round(b[1]*f),Math.round(b[2]*f),Math.round(b[3]*f),b[4]]);
  var c=S.cb;c.wt=t;c.gEnv=pk(T.env);c.gx=ri(T.xs[0],T.xs[1]);c.n0=1+c.gx;c.boss=!!T.boss;c.gpool=pool===WENM.chefe?WENM.veterano:pool;if(T.bs)c.bs=T.bs;c.l.push(T.n+'.');}
/* campo de batalha: ambiente escolhido pela luta e inimigos extras */
var _efw=ensureField;ensureField=function(c){var novo=!c.fi;_efw(c);if(!novo||c.ctx!=='guerra')return;
  var E=ENV[c.gEnv];if(E){var sv=nt('percepcao')>0||owns('noit')||owns('ambi')||owns('lant');c.env=c.gEnv;c.objs=[];
    E.o.forEach(function(k){if(k==='sombra'){if(rnd()<E.sp)c.objs.push({k:k,u:0,at:ri(0,2),hid:false});}else if(rnd()<.8)c.objs.push({k:k,u:0,at:ri(0,2),hid:!sv&&rnd()<.25});});
    c.l.pop();c.l.push('Ambiente: '+E.n+'.');}
  var e=c.e,bt=owns('botas'),pool=c.gpool||WENM.comum;c.xs=c.xs||[];
  for(var i=0;i<(c.gx||0);i++){var b=pk(pool);c.xs.push({n:b[0],hp:Math.round(e.mhp*.7),mhp:Math.round(e.mhp*.7),a:[Math.round(e.a[0]*.8),Math.round(e.a[1]*.8)],hit:e.hit,dist:bt?1:ri(1,2)});}
  if(c.gx){c.rw=Math.round(c.rw*.7);c.l.push('Há '+(c.gx+1)+' inimigos no campo.');}};
/* fim da luta: pontos, honra, ferimentos, covardia e pergaminhos */
var _cbw=cbEnd;cbEnd=function(){var c=S.cb;_cbw();if(!c||S.cb)return;
  if(c.ctx==='guerra'&&S.me.mil&&c.wt)wevFimLuta(c);
  else if(S.wdu&&c.ctx==='duel'){S.wdu=0;if(c.e.hp<=0){fa(3);lg('Venceu o duelo de honra: o clã reconheceu sua coragem.');}else wevExilio();}};
function wevFimLuta(c){var m=S.me,mi=wmil(),ev=wevAtivo(),T=WLUTA[c.wt]||WLUTA.campal,r=c.e.hp<=0?'v':/Fugiu/.test(S.log[0]||'')?'f':'d';
  if(r==='v'){mi.ab+=c.n0||1;mi.vit++;if(m.h<=30||T.boss)mi.bv=(mi.bv||0)+1;if(T.cerco){mi.cerco=(mi.cerco||0)+1;if(ev)ev.cerc=(ev.cerc||0)+1;}
    wevHonra({pts:T.pts,hon:T.hon,pn:T.pn,mor:1});lg(T.n+': vitória.');
    if(rnd()<.03+(T.boss?.12:0)+.01*(ev?ev.int:1))wevPergaminho(Math.min(5,2+Math.floor(mi.pat/2)+(T.boss?1:0)),T.n+'.');}
  else if(r==='f'){wevHonra({pts:-2,dh:1,pn:-1,mor:-2});lg('Fugiu do campo de batalha: covardia.');}
  else{mi.fer=(mi.fer||0)+1;wevHonra({pn:-2,mor:-2});m.en=Math.max(0,m.en-20);lg('Foi retirado ferido do campo de batalha.');}}

/* --- habilidades exclusivas de guerra: dano altíssimo contra humanos, fraco contra feras --- */
function wd(x,p,el){return dmgTo(x,hum(x.n)?p:p*.35,el);}
var _dow=doUt;doUt=function(c,v){var R=REG[v.ut];if(!R||!R.gw||R.k!=='tec')return _dow(c,v);wSkill(c,v,R);};
function wSkill(c,v,R){var m=S.me,e=c.e,u=v.ut,t='',skip=false,lv=tcl(u),P=R.p*(1+.15*(lv-1)),F=FXs(),des=R.tg==='des'?1:0,d=0;
  if(v.c&&m.en<v.c){c.l.push('Energia insuficiente.');cbUpd();return;}
  if(u==='terra'&&c.ta){c.l.push('Terra Arrasada já foi usada neste combate.');cbUpd();return;}
  m.en-=v.c||0;
  var all=function(f){liv(c).forEach(f);},stn=function(x){if(x===c.e)c.st=1;else x.stn=1;},nxt=liv(c).filter(function(x){return x!==e;}).sort(byd)[0],bs0=c.bs||0,st0=c.st;c.bs=0;
  if(u==='costas'){var mu=(st0||bs0||c.inv>0)?2:1.4;d=wd(e,P*mu,'fis');t='Facada pelas Costas'+(mu>1.4?' (alvo desprevenido ×2)':'')+': '+d+' de dano.';fxp('slash');}
  else if(u==='brado'){all(function(x){if(x.dist<=1){wd(x,P,'fis');if(rnd()<.5)stn(x);}});c.tm=Math.max(c.tm||0,5);t='Brado da Pátria: os inimigos próximos vacilam e seus golpes ficam mais fortes.';fxp('smash');}
  else if(u==='emboscada'){all(function(x){wd(x,P*(bs0?1.5:1)*(1+F.rd),'fis');});t='Salva de Emboscada atinge todos os inimigos.';fxp('slash');}
  else if(u==='veneno'){d=wd(e,P,'fis');burn(c,4,Math.round(P*.25));t='Lâmina Envenenada: '+d+' de dano e o alvo definha envenenado.';fxp('slash');}
  else if(u==='muralha'){c.ab=3;c.abp=.5;d=wd(e,P,'fis');t='Muralha de Escudos: -50% de dano por 3 turnos e contra-ataque de '+d+'.';fxp('shield');}
  else if(u==='fogogrego'){all(function(x){wd(x,P*(1+F.fire),'fogo');});burn(c,3,Math.round(P*.3));t='Fogo Grego: as chamas grudam em todos os inimigos.';fxp('fire');}
  else if(u==='refem'){d=wd(e,P,'fis');stn(e);c.ab=2;c.abp=.6;t='Escudo Humano: '+d+' de dano; o alvo fica atordoado e você, protegido.';fxp('shield');}
  else if(u==='carga'){e.dist=0;d=wd(e,P,'fis');if(nxt)wd(nxt,P*.6,'fis');t='Carga Heroica: '+d+' no alvo'+(nxt?' e '+nxt.n+' também é atingido':'')+'.';fxp('smash');}
  else if(u==='degola'){var ab=st0||bs0||shadow(c)||c.inv>0;d=wd(e,P*(ab?1.6:1),'fis');t='Degola no Escuro: '+d+' de dano'+(ab?' (alvo exposto)':'')+'.';
    if(ab&&!c.boss&&e.hp>0&&e.hp<=e.mhp*.5&&hum(e.n)){e.hp=0;t+=' Execução!';des=2;}fxp('slash');}
  else if(u==='trovao'){all(function(x){wd(x,P,'arc');if(rnd()<.4)stn(x);});t='Trovão de Cerco castiga todos os inimigos.';fxp('arc');}
  else if(u==='quebraossos'){d=wd(e,P,'fis');if(rnd()<.6)stn(e);if(st0)des=1;t='Punho Quebra-Ossos: '+d+' de dano'+(c.st&&!st0?' e o alvo cai atordoado':'')+'.';fxp('smash');}
  else if(u==='raiopatria'){d=wd(e,P,'luz');all(function(x){if(x!==e)wd(x,P*.6,'luz');});m.h=Math.min(100,m.h+8);t='Raio da Pátria: '+d+' de dano sagrado no alvo e menos nos demais; você recupera 8 de saúde.';fxp('bolt');}
  else if(u==='terra'){c.ta=1;all(function(x){wd(x,P*(1+F.fire),'fogo');});burn(c,4,Math.round(P*.3));des=2;t='Terra Arrasada: o campo inteiro pega fogo.';fxp('fire');}
  else if(u==='juramento'){c.tm=Math.max(c.tm||0,5);c.ab=4;c.abp=.5;m.h=Math.min(100,m.h+15);t='Juramento de Sangue: golpes mais fortes, metade do dano recebido e +15 de saúde.';fxp('heal');}
  if(des&&hum(e.n)){wevDesonra(c,des);t+=' (ato desonroso)';}else if(R.tg==='pat')wevPatria(c,1);
  tcUse(u);sweep(c);if(c.e.hp<=0){c.l.push(t);killMain(c);return;}ePhase(c,t,skip);}
