var KEY="aldeburgo-mvp-v2",SPN=["Humano","Elfo","Anão","Povo-fera"],EN=["Ki","Mana","Espiritual","Vital"],TN=["Ambição","Coragem","Lealdade","Curiosidade"];
var SP={"Humano":{max:80,e:[1,1,1,1]},"Elfo":{max:300,e:[.8,1.6,1.3,.7]},"Anão":{max:200,e:[1.4,.6,.9,1]},"Povo-fera":{max:60,e:[1.1,.6,1,1.6]}};
var JOBS={"Agricultor":6,"Artesão":9,"Comerciante":12,"Guarda":10,"Estudioso":7,"Sacerdote":8,"Pescador":7,"Ferreiro":11,"Avaliador":14,"Curandeiro":13,"Mensageiro":10,"Mago":12,"Artista Marcial":11},JN=Object.keys(JOBS);
var JT={"Agricultor":"animais","Guarda":"percepcao","Comerciante":"comercio","Estudioso":"ensino","Sacerdote":"cura","Ferreiro":"forca","Mensageiro":"logistica","Artesão":"artesao"},JQ={"Avaliador":"avaliar","Curandeiro":"cura"},JE={"Mago":[1,1],"Artista Marcial":[0,1]},CC=["Guarda","Mago","Artista Marcial"];
var TG={avaliar:"avaliação de itens",cura:"cura",forca:"força",percepcao:"percepção",comercio:"comércio",persuasao:"persuasão",artesao:"artesanato",logistica:"logística",ensino:"ensino",animais:"animais"};
var SK=[
[["Respiração Controlada","Recupera o fôlego e aguenta jornadas longas.","forca"],["Punho de Ferro","Carrega peso e golpeia sem se machucar.","forca"],["Passo Leve","Percorre longas distâncias sem cansar.","logistica"],["Olhar de Combate","Percebe movimentos e ameaças antes dos outros.","percepcao"],["Corpo de Aço","Resiste a golpes e a trabalhos brutais.","forca"]],
[["Luz Arcana","Ilumina oficinas e refina detalhes de peças.","artesao"],["Visão de Raio X","Enxerga o interior dos objetos: ideal para avaliar itens.","avaliar"],["Selo de Conservação","Mantém mercadorias frescas por mais tempo.","comercio"],["Tradução Arcana","Entende qualquer idioma e fecha negócios com estrangeiros.","persuasao"],["Portal Menor","Abre atalhos para entregar cargas.","logistica"]],
[["Sentir Emoções","Percebe o que as pessoas escondem.","persuasao"],["Prece de Cura","Alivia dores e febres.","cura"],["Presságio","Pressente riscos em negócios e viagens.","percepcao"],["Voz Serena","Acalma multidões e dá peso às suas palavras.","persuasao"],["Comunhão","Ensina e inspira discípulos.","ensino"]],
[["Pele Resistente","Suporta frio, calor e trabalho duro.","forca"],["Faro Aguçado","Encontra pistas, ervas e rotas.","percepcao"],["Regeneração","Fecha ferimentos depressa, em você e em outros.","cura"],["Voz dos Bichos","Entende e conduz animais de trabalho.","animais"],["Fúria Selvagem","Explosão de força e coragem.","forca"]]];
var BZ={"Barraca":{c:30,i:10,u:4},"Oficina":{c:70,i:18,u:8},"Loja":{c:120,i:28,u:14},"Casa de Avaliações":{c:50,i:22,u:6,q:"avaliar"},"Consultório de Curas":{c:60,i:20,u:6,q:"cura"},"Mensageria":{c:60,i:19,u:8,q:"logistica"},"Taverna":{c:90,i:24,u:10},"Estalagem":{c:110,i:27,u:12},"Ferraria":{c:100,i:26,u:10,q:"forca"},"Alquimia":{c:140,i:34,u:14,q:"avaliar"},"Caravana":{c:150,i:36,u:15,q:"logistica"},"Casa de Câmbio":{c:220,i:48,u:20,q:"persuasao"},"Escola":{c:100,i:25,u:9,q:"ensino"}};
function lvl(i){var m=S.me;return Math.min(5,Math.floor(m.tr[i]/15),1+Math.floor(m.k/8),src(i)?5:3);}
function nt(t){var n=0;for(var i=0;i<4;i++)for(var j=0;j<lvl(i);j++)if(SK[i][j][2]===t)n++;return n;}
function qok(j){return(!JQ[j]||ht(JQ[j]))&&(!JE[j]||lvl(JE[j][0])>=JE[j][1]);}
function qtx(j){var r=[];if(JQ[j])r.push('habilidade de '+TG[JQ[j]]);if(JE[j])r.push(EN[JE[j][0]]+' nível '+JE[j][1]);return r.join(' e ');}
var AC={avaliar:['Avaliou itens e cobrou comissão',[10,25]],cura:['Atendeu doentes',[8,18]],forca:['Fez um serviço pesado',[7,15]],percepcao:['Fez uma ronda e achou ervas e achados',[6,14]],comercio:['Negociou um lote de mercadorias',[4,22]],persuasao:['Intermediou um acordo',[3,14]],artesao:['Produziu peças finas',[8,18]],logistica:['Fez uma entrega rápida',[8,20]],ensino:['Deu aulas',[6,14]],animais:['Conduziu animais de trabalho',[7,15]]};
function useSk(v){var p=v.split('-'),i=+p[0],j=+p[1],m=S.me,s=SK[i][j],a=AC[s[2]],g=Math.round(ri(a[1][0],a[1][1])*(.8+.2*(j+1)));if(!spend(i,5+3*j)){lg('Faltou energia '+EN[i].toLowerCase()+' para usar '+s[0]+'.');return;}m.m+=g;m.en-=10;if(s[2]==='cura')m.h+=3;if(s[2]==='ensino')m.k+=2;if(s[2]==='persuasao'){var n=npcR();if(n)n.rel=Math.min(100,n.rel+6);}lg('Usou '+s[0]+': '+a[0]+' (+'+g+').');}
var FOES=[['Bandido',40,6,10,.7],['Lobo selvagem',35,7,11,.7],['Assaltante armado',55,8,13,.65],['Cultista exaltado',45,7,12,.7]];
function foe(ctx,cr){var f=cr?[cr[0],cr[1],cr[2],cr[3],.7]:ctx==='amb'?FOES[0]:pk(FOES),s=1+(lvl(0)+lvl(1)+lvl(2)+lvl(3))*.06,h=Math.round(f[1]*s);S.cb={e:{n:f[0],hp:h,mhp:h,a:[Math.round(f[2]*s),Math.round(f[3]*s)],hit:f[4]},d:0,l:[f[0]+' avança contra você.'],rw:cr?Math.round(cr[4]*1.5):Math.round(ri(10,22)*s),ctx:ctx};}
function cbHtml(){var c=S.cb,e=c.e,m=S.me,b='<button class="btn alt" onclick="cbAct(0)">Atacar</button>';if(lvl(0)>0)b+='<button class="btn alt" onclick="cbAct(1)">Técnica de Ki (15 de energia)</button>';if(lvl(1)>0)b+='<button class="btn alt" onclick="cbAct(2)">Magia (15 de energia)</button>';if(nt('cura')>0)b+='<button class="btn alt" onclick="cbAct(3)">Curar-se (15 de energia)</button>';b+='<button class="btn alt" onclick="cbAct(4)">Defender</button><button class="btn alt" onclick="cbAct(5)">Fugir</button>';return'<div class="ev"><h2>Combate: '+e.n+'</h2><p>'+e.n+': '+e.hp+'/'+e.mhp+' de vida. Você: '+m.h+' de saúde, '+m.en+' de energia.</p><p style="color:var(--mute)">'+c.l.slice(-4).join(' ')+'</p>'+b+'</div>';}
function cbEnd(){S.cb=null;cm();save();draw();}
function cbAct(k){var c=S.cb,m=S.me,e=c.e,cr=CC.indexOf(m.job)>=0?3:0,d=0,t='';
 if((k===1||k===2||k===3)&&m.en<15){c.l.push('Energia insuficiente.');draw();return;}
 if(k===0){if(rnd()<.9){d=ri(6,12)+lvl(0)*3+2*nt('forca')+cr;t='Você acerta '+d+'.';}else t='Você erra o golpe.';}
 else if(k===1){m.en-=15;d=ri(12,20)+lvl(0)*4+cr;t='Sua técnica de Ki causa '+d+'.';}
 else if(k===2){m.en-=15;d=ri(10,22)+lvl(1)*4+cr;t='Sua magia causa '+d+'.';}
 else if(k===3){m.en-=15;var hh=ri(10,20)+lvl(2)*2;m.h=Math.min(100,m.h+hh);t='Você se cura em '+hh+'.';}
 else if(k===4){c.d=1;m.en=Math.min(100,m.en+5);t='Você se defende.';}
 else{if(rnd()<.45+(nt('percepcao')?.2:0)){var ls=Math.min(m.m,ri(0,10));m.m-=ls;lg('Fugiu de '+e.n+(ls?' e perdeu '+ls+' no caminho':'')+'.');cbEnd();return;}t='Não conseguiu fugir.';}
 e.hp-=d;
 if(e.hp<=0){var rw=Math.round(c.rw*(cr&&c.ctx==='hunt'?1.5:1));m.m+=rw;if(cr)m.sk++;lg('Derrotou '+e.n+' e ganhou '+rw+'.');cbEnd();return;}
 var ph=e.hit-.06*Math.min(nt('percepcao'),4)-(c.d?.2:0),u='';
 if(rnd()<ph){var x=ri(e.a[0],e.a[1]);if(c.d)x=Math.round(x/2);m.h-=x;u=e.n+' acerta '+x+'.';}else u=e.n+' erra.';
 c.d=0;c.l.push(t+' '+u);
 if(m.h<=0){m.h=8;m.m=Math.floor(m.m/2);lg('Foi derrotado por '+e.n+', roubado e deixado ferido.');cbEnd();return;}
 cm();save();draw();}
function ob(l,f){return{l:l,f:f};}
function lm(n){S.me.m=Math.max(0,S.me.m-n);}
var TI=['Plebeu','Cavaleiro','Barão','Conde','Duque'],OF=['Sem cargo','Conselheiro da Vila','Magistrado','Governador da Vila','Chanceler do Reino'],TT=['','Sir ','Barão ','Conde ','Duque '];
function af(r){return r<=-30?'Inimigo':r<-10?'Hostil':r<10?'Neutro':r<30?'Conhecido':r<55?'Amigo':r<80?'Próximo':'Íntimo';}
function fa(n){S.me.fm=Math.max(0,(S.me.fm||0)+n);}
function lo(){return byId(S.lord);}
function gn(a,b,t){var g=ri(a,b);S.me.m=Math.max(0,S.me.m+g);lg(t+' ('+(g>=0?'+':'')+g+').');}
function EV(x,d,o){return function(){return{x:x,d:d,o:o};};}
JOBS['Guarda Real']=18;JOBS['Mercenário']=16;JOBS['Mestre de Armas']=15;JOBS['Mago da Corte']=20;JOBS['Mercador da Guilda']=17;JOBS['Curandeiro da Corte']=18;
CC.push('Guarda Real','Mercenário','Mestre de Armas','Mago da Corte');
var RK=['Aprendiz','Profissional','Veterano','Mestre'];
var ORD={work:'trabalhar nos negócios',guard:'proteger você',hunt:'caçar criaturas',spy:'colher informações',charm:'fazer contatos',trade:'negociar em caravanas'};
var OPP={'Guarda':[['Guarda Real','Convite para a Guarda Real da corte',10],['Mercenário','Proposta de uma companhia mercenária',0]],'Artista Marcial':[['Mestre de Armas','Convite para instruir a nobreza',10],['Mercenário','Proposta de uma companhia mercenária',0]],'Mago':[['Mago da Corte','Convite para servir como mago da corte',10]],'Comerciante':[['Mercador da Guilda','Convite para a guilda dos mercadores',5]],'Curandeiro':[['Curandeiro da Corte','Convite para curar a nobreza',10]]};
function oppEv(){var m=S.me,rk=m.rk||0,op=(OPP[m.job]||[]).filter(function(x){return(m.fm||0)>=x[2];});
 if(rk>=2&&op.length)return{x:'Oportunidade de carreira',d:'Seu desempenho como '+m.job+' chamou atenção.',o:op.map(function(x){return ob(x[1],function(){var old=m.job;m.job=x[0];m.rk=1;m.pay=Math.round(JOBS[x[0]]*(1+m.sk/200));m.emp=null;fa(3);if(x[0]==='Guarda Real'&&(m.ti||0)<1)m.ti=1;lg('Mudou de carreira: de '+old+' para '+x[0]+'.');});}).concat([ob('Recusar',function(){lg('Recusou a oportunidade de carreira.');})])};
 if(rk<3&&m.job!=='Desempregado'&&m.sk>=[10,30,60][rk])return{x:'Reconhecimento no trabalho',d:'Seu chefe quer promover você.',o:[ob('Aceitar a promoção',function(){m.rk=rk+1;m.pay=Math.round(m.pay*1.35);fa(2);lg('Foi promovido a '+RK[m.rk]+' ('+m.pay+' por semana).');}),ob('Recusar',function(){lg('Recusou a promoção.');})]};
 return null;}
function stf(){var m=S.me;m.st=(m.st||[]).filter(function(s){var p=byId(s.id);return p&&!p.dead;});
 m.st.slice().forEach(function(s){var p=byId(s.id);if(m.m<s.w){m.st=m.st.filter(function(x){return x!==s;});p.hb=0;lg(p.n+' pediu demissão por salário atrasado.');return;}m.m-=s.w;var o=s.o;
  if(o==='work'&&m.biz.length)m.m+=ri(3,8)+Math.round((JOBS[p.job]||4)/3);
  else if(o==='hunt'&&rnd()<.25){var g2=ri(10,30);m.m+=g2;lg(p.n+' caçou criaturas e trouxe '+g2+'.');}
  else if(o==='spy'&&rnd()<.2){var q=npcR();if(q&&!q.kn){q.kn=1;lg(p.n+' descobriu detalhes sobre '+q.n+'.');}}
  else if(o==='charm'){for(var i=0;i<2;i++){var r=npcR();if(r)r.rel=Math.min(100,r.rel+2);}if(rnd()<.08){var c=npcR();if(c&&m.ct.indexOf(c.id)<0){m.ct.push(c.id);lg(p.n+' fechou um contato comercial com '+c.n+'.');}}}
  else if(o==='trade'){if(rnd()<.35){var g3=ri(15,40);m.m+=g3;lg(p.n+' voltou da caravana com '+g3+'.');}else if(rnd()<.08)lg(p.n+' perdeu a carga numa emboscada.');}
  else if(o==='guard')m.h=Math.min(100,m.h+2);});
 rule();pimp();if(m.rc>0){m.m+=12+m.biz.length*4;m.rc--;}if(m.gd)m.m+=m.gd.lv*6+m.st.length*2+5*(m.gd.sec||0);
 if(['Guarda Real','Mago da Corte','Curandeiro da Corte','Mestre de Armas'].indexOf(m.job)>=0&&S.week%4===0)fa(1);}
var ACTS=[{v:'work',c:'Trabalho',n:'Trabalhar',d:'Ganha o salário do seu ofício e melhora a habilidade.'},{v:'apply',c:'Trabalho',n:'Candidatar-se a uma vaga',d:'Escolha uma vaga na lista de vagas.'},{v:'promote',c:'Trabalho',n:'Pedir promoção',d:'Sobe na carreira e aumenta o salário.'},{v:'contract',c:'Trabalho',n:'Aceitar contrato de mercenário',d:'Combate bem pago. Só para mercenários.'},
{v:'study',c:'Treino',n:'Estudar',d:'Aumenta o conhecimento.'},{v:'rest',c:'Treino',n:'Descansar',d:'Recupera energia e saúde.'},{v:'train',c:'Treino',n:'Treinar uma energia',d:'Escolha a energia abaixo.'},{v:'skill',c:'Treino',n:'Usar uma habilidade',d:'Escolha a habilidade abaixo.'},
{v:'open',c:'Negócios',n:'Abrir um negócio',d:'Escolha o tipo de negócio abaixo.'},{v:'manage',c:'Negócios',n:'Gerir os negócios',d:'Lucro maior nesta semana.'},{v:'ad',c:'Negócios',n:'Fazer propaganda',d:'Custa 15. +30% de lucro por 8 semanas.'},{v:'expand',c:'Negócios',n:'Expandir um negócio',d:'Aumenta lucro e custos.'},{v:'sell',c:'Negócios',n:'Vender o último negócio',d:'Recebe parte do valor.'},
{v:'hire',c:'Equipe',n:'Contratar a pessoa selecionada',d:'Escolha alguém na lista da cidade.'},{v:'order',c:'Equipe',n:'Dar uma ordem a um empregado',d:'A ordem vale toda semana até ser trocada.'},{v:'fire',c:'Equipe',n:'Dispensar um empregado',d:'Escolha quem abaixo.'},{v:'guild',c:'Equipe',n:'Fundar uma guilda',d:'Custa 150 e exige fama 20.'},{v:'guildup',c:'Equipe',n:'Ampliar a guilda',d:'Mais renda e mais vagas na equipe.'},
{v:'soc',c:'Pessoas',n:'Socializar',d:'Aumenta o afeto da pessoa selecionada.'},{v:'help',c:'Pessoas',n:'Pedir ajuda',d:'Pode render dinheiro se o afeto for alto.'},{v:'contact',c:'Pessoas',n:'Propor parceria comercial',d:'Contatos ajudam em vagas e negócios.'},{v:'marry',c:'Pessoas',n:'Pedir em casamento',d:'Exige afeto 50+ e pessoa solteira.'},
{v:'fight',c:'Aventura',n:'Buscar combate',d:'Combate por turnos com recompensa.'},{v:'explore',c:'Aventura',n:'Explorar a mata',d:'Caçar, capturar ou domesticar criaturas.'},
{v:'charity',c:'Prestígio',n:'Fazer caridade',d:'Custa 10, ganha fama e afeto.'},{v:'title',c:'Prestígio',n:'Pleitear título de nobreza',d:'Cavaleiro, Barão e Conde.'},{v:'office',c:'Prestígio',n:'Disputar cargo político',d:'Conselheiro, Magistrado e Governador.'}];
var CT=['Trabalho','Negócios','Equipe','Pessoas','Treino','Aventura','Prestígio'],CAT='Trabalho';
function initActs(){$('act').innerHTML=ACTS.map(function(a){return'<option value="'+a.v+'">'+a.n+'</option>';}).join('');}
function selAct(v){$('act').value=v;CAT=ACTS.find(function(a){return a.v===v;}).c;msg('');renderActs();}
function setCat(c){CAT=c;renderActs();}
function renderActs(){var cur=$('act').value,m=S.me,sp=S.sel?byId(S.sel):null;
 $('cats').innerHTML=CT.map(function(c){return'<button class="btn alt'+(c===CAT?' on':'')+'" data-c="'+c+'" onclick="setCat(this.dataset.c)">'+c+'</button>';}).join('');
 $('acts').innerHTML=ACTS.filter(function(a){return a.c===CAT;}).map(function(a){return'<button class="np'+(a.v===cur?' sel':'')+'" data-v="'+a.v+'" onclick="selAct(this.dataset.v)"><div>'+a.n+'<small>'+a.d+'</small></div></button>';}).join('');
 var h='';if(['soc','help','contact','marry','hire'].indexOf(cur)>=0)h=sp?'Pessoa selecionada: '+sp.n+' ('+af(sp.rel)+').':'Selecione alguém na lista da cidade.';else if(cur==='apply'){var o=S.ops.find(function(x){return x.id===S.selJ;});h=o?'Vaga selecionada: '+o.job+' ('+chance(o)+'% de chance).':'Selecione uma vaga na lista de vagas.';}
 $('hint').textContent=h;
 var sh=function(id,on){$(id).style.display=on?'block':'none';};
 sh('bz',cur==='open');sh('en',cur==='train'||cur==='tech'||cur==='fuse'||cur==='academy');sh('e2',cur==='fuse');sh('tq',cur==='tsell');sh('inf',['title','office','coup','lobby','law','embassy'].indexOf(cur)>=0);sh('lw',cur==='law');sh('an',cur==='buya');sh('pa',cur==='master'||cur==='path');sh('gd',cur==='buyg'||cur==='sellg');sh('dc',cur==='decree');sh('ks',cur==='skill');sh('hr',cur==='order'||cur==='fire');sh('or',cur==='order');
 var hh=(m.st||[]).map(function(s){var p=byId(s.id);return p?'<option value="'+s.id+'">'+p.n+' ('+ORD[s.o]+')</option>':'';}).join('')||'<option value="">(sem equipe)</option>';
 if($('hr').dataset.h!==hh){$('hr').innerHTML=hh;$('hr').dataset.h=hh;}}
function lordChk(){if(S.lord==='me')return;var l=byId(S.lord);if(l&&!l.dead)return;var a=S.npcs.filter(function(p){return!p.dead&&p.age>=25;}).sort(function(x,y){return y.w-x.w;});if(!a.length)return;a[0].nb=2;a[0].w+=150;S.lord=a[0].id;lg(a[0].n+' passou a governar Aldeburgo como Barão.');if(a[1]&&!a[1].nb){a[1].nb=1;a[1].w+=80;}}
var CR=[['Lobo-lunar',45,7,12,35],['Cervo de cristal',30,4,8,45],['Raposa-fogo',35,6,10,40],['Coruja arcana',25,3,7,50]];
function wild0(){var c=pk(CR);return{x:c[0]+' à vista',d:'Você encontra um(a) '+c[0]+' nas trilhas da mata.',o:[ob('Caçar',function(){foe('wild',c);}),ob('Tentar capturar',function(){var ch=30+(nt('animais')?25:0)+(nt('percepcao')?10:0)+lvl(3)*5;if(rnd()*100<ch){S.me.m+=c[4];lg('Capturou '+c[0]+' e vendeu a um colecionador por '+c[4]+'.');}else{S.me.h-=8;lg(c[0]+' escapou e feriu você.');}}),ob('Tentar domesticar',function(){var pt=S.me.pets=S.me.pets||[],ch=15+(nt('animais')?35:0)+lvl(3)*5+lvl(2)*3;if(rnd()*100<ch&&pt.length<3){pt.push(c[0]);lg(c[0]+' passou a acompanhar você.');}else lg(c[0]+' fugiu. Domesticar exige paciência e afinidade.');}),ob('Observar de longe',function(){S.me.k+=1;lg('Observou '+c[0]+' e anotou seus hábitos.');})]};}
function jpool(){var m=S.me,a=(JEV[m.job]||[]).concat(JX[m.job]||[]);if(m.biz.length)a=a.concat(JEV['Comerciante'],JX['_biz']);if((m.of||0)>0||(m.ti||0)>0)a=a.concat(JX['_pol']);if(S.lord==='me')a=a.concat(JX['_rei']);if((m.ht||0)>=3)a=a.concat(JX['_crime']);return a;}
var JX={
'Agricultor':[EV('Praga na lavoura','Insetos atacam a plantação.',[ob('Comprar remédio (10)',function(){lm(10);gn(15,30,'Salvou a colheita');}),ob('Esperar a sorte',function(){if(rnd()<.4)gn(10,25,'A praga passou sozinha');else gn(-10,-5,'Perdeu parte da colheita');})])],
'Sacerdote':[EV('Dilema de fé','O povo e o templo querem coisas opostas.',[ob('Apoiar o povo',function(){for(var i=0;i<2;i++){var p=npcR();if(p)p.rel=Math.min(100,p.rel+6);}lm(5);fa(1);lg('Apoiou o povo contra o templo.');}),ob('Apoiar o templo',function(){gn(12,20,'O templo recompensou sua lealdade');})])],
'Estudioso':[EV('Manuscrito antigo','Você encontra um manuscrito em língua desconhecida.',[ob('Estudar a fundo',function(){S.me.en-=10;S.me.k+=5;lg('Aprendeu muito com o manuscrito.');}),ob('Vender a um colecionador',function(){gn(10,25,'Vendeu o manuscrito');})])],
'Artesão':[EV('Cliente exigente','Um nobre quer uma peça perfeita.',[ob('Refazer até ficar perfeita',function(){S.me.en-=10;gn(15,30,'O cliente pagou bem');}),ob('Entregar como está',function(){gn(-5,12,'O cliente reagiu à entrega');})])],
'Guarda':[EV('Contrabandista oferece suborno','Ele quer passar com a carga sem inspeção.',[ob('Aceitar',function(){gn(25,35,'Aceitou suborno');S.me.sk=Math.max(0,S.me.sk-2);}),ob('Prender o contrabandista',function(){foe('duel');})])],
'Mago':[EV('Biblioteca arcana','Uma biblioteca guarda um grimório antigo.',[ob('Estudar o grimório',function(){S.me.en-=10;S.me.k+=4;S.me.tr[1]+=3;lg('Avançou no estudo da Mana.');}),ob('Copiar e vender',function(){gn(10,25,'Vendeu cópias de feitiços');})])],
'Artista Marcial':[EV('Torneio da vila','Um torneio paga prêmio ao vencedor.',[ob('Participar',function(){foe('duel');}),ob('Assistir e aprender',function(){S.me.tr[0]+=2;lg('Aprendeu observando os lutadores.');})])],
'Curandeiro':[EV('Erva rara','Um viajante vende uma erva medicinal rara.',[ob('Comprar (15)',function(){lm(15);gn(25,45,'Preparou remédios valiosos');}),ob('Recusar',function(){lg('Recusou a erva.');})])],
'_biz':[EV('Fiscal exige taxa','Um fiscal ameaça fechar seu negócio.',[ob('Pagar a taxa (15)',function(){lm(15);lg('Pagou a taxa.');}),ob('Subornar (30)',function(){if(S.me.m>=30){lm(30);lg('Subornou o fiscal.');}else{lm(15);lg('Sem dinheiro para o suborno, pagou a taxa.');}}),ob('Recusar',function(){lm(30);lg('O negócio foi multado em 30.');})]),
EV('Concorrente abre ao lado','Um rival abriu um negócio parecido.',[ob('Fazer promoção (10)',function(){lm(10);S.me.ad=Math.max(S.me.ad||0,4);lg('Fez uma promoção.');}),ob('Ignorar',function(){S.me.ad=0;lg('Perdeu clientes para o concorrente.');})]),
EV('Roubo no depósito','Ladrões invadiram o depósito.',[ob('Perseguir os ladrões',function(){foe('amb');}),ob('Contratar vigia (20)',function(){lm(20);lg('Contratou um vigia.');})])],
'_pol':[EV('Disputa de impostos','O senhor da vila quer aumentar os impostos.',[ob('Apoiar o aumento',function(){gn(20,40,'Recebeu parte da arrecadação');for(var i=0;i<3;i++){var p=npcR();if(p)p.rel-=4;}if(lo())lo().rel+=6;}),ob('Defender o povo',function(){fa(3);if(lo())lo().rel-=6;lg('Defendeu o povo contra o aumento.');})]),
EV('Revolta camponesa','Camponeses cercam a prefeitura.',[ob('Reprimir pela força',function(){foe('duel');}),ob('Negociar (15)',function(){lm(15);fa(4);lg('Negociou e evitou a revolta.');})]),
EV('Banquete do senhor','O senhor da vila convida os notáveis.',[ob('Comparecer (10)',function(){lm(10);fa(2);if(lo())lo().rel=Math.min(100,lo().rel+8);lg('Compareceu ao banquete.');}),ob('Recusar',function(){if(lo())lo().rel-=6;lg('Recusou o convite do senhor.');})]),
EV('Conspiração na corte','Nobres planejam derrubar o senhor da vila.',[ob('Participar',function(){if(rnd()<.5)gn(40,70,'A conspiração rendeu favores');else{fa(-5);if(lo())lo().rel-=20;lg('A conspiração foi descoberta.');}}),ob('Denunciar',function(){fa(4);if(lo())lo().rel=Math.min(100,lo().rel+10);lg('Denunciou a conspiração.');})])]
};
var JEV={
'Comerciante':[
function(){return{x:'Bandidos na estrada',d:'Homens armados bloqueiam sua carroça de mercadorias.',o:[ob('Lutar',function(){foe('amb');}),ob('Pagar o pedágio (15)',function(){lm(15);lg('Pagou pedágio a bandidos.');}),ob('Tentar fugir',function(){if(rnd()<.5+(nt('percepcao')?.2:0))lg('Escapou dos bandidos.');else{lm(25);S.me.h-=8;lg('Os bandidos levaram parte da carga.');}})]};},
function(){return{x:'Comprador estrangeiro',d:'Um mercador de longe quer um lote grande, mas o preço é incerto.',o:[ob('Fechar o negócio',function(){var g=nt('persuasao')?ri(20,35):ri(-10,25);S.me.m=Math.max(0,S.me.m+g);lg('O negócio rendeu '+g+'.');}),ob('Recusar',function(){lg('Recusou o lote.');})]};}],
'Guarda':[function(){return{x:'Briga na taverna',d:'Um valentão está quebrando a taverna.',o:[ob('Intervir',function(){foe('duel');}),ob('Chamar reforços',function(){S.me.m+=5;lg('Os reforços prenderam o valentão.');})]};}],
'Mago':[function(){return{x:'Experimento instável',d:'Um feitiço seu começa a oscilar.',o:[ob('Tentar controlar',function(){if(lvl(1)>=2||rnd()<.4){var g=ri(15,30);S.me.m+=g;S.me.k+=3;lg('Controlou o feitiço e vendeu a técnica por '+g+'.');}else{S.me.h-=15;lg('O feitiço explodiu e feriu você.');}}),ob('Abandonar',function(){lg('Abandonou o experimento.');})]};}],
'Artista Marcial':[function(){return{x:'Desafio no pátio',d:'Um lutador local desafia você diante de todos.',o:[ob('Aceitar o duelo',function(){foe('duel');}),ob('Recusar',function(){lg('Recusou o desafio e perdeu prestígio.');})]};}],
'Curandeiro':[function(){return{x:'Surto de febre',d:'Muitos doentes procuram sua ajuda.',o:[ob('Tratar todos',function(){var g=ri(10,25);S.me.m+=g;S.me.en-=15;for(var i=0;i<3;i++){var p=npcR();if(p)p.rel=Math.min(100,p.rel+5);}lg('Tratou os doentes e ganhou '+g+'.');}),ob('Cobrar adiantado',function(){S.me.m+=20;lg('Cobrou adiantado e ouviu críticas.');})]};}],
'Avaliador':[function(){return{x:'Peça suspeita',d:'Um cliente traz uma joia que parece boa demais.',o:[ob('Examinar a fundo',function(){var g=ri(15,35);S.me.m+=g;S.me.en-=10;lg('Descobriu uma falsificação e ganhou '+g+'.');}),ob('Aceitar o laudo do dono',function(){if(rnd()<.5){S.me.m+=10;lg('A peça era autêntica.');}else{lm(15);lg('Era uma fraude e você pagou o prejuízo.');}})]};}],
'Mensageiro':[function(){return{x:'Entrega perigosa',d:'Pagam bem para levar uma carga por uma estrada ruim.',o:[ob('Aceitar',function(){if(rnd()<.5){var g=ri(25,40);S.me.m+=g;lg('Entregou a carga e ganhou '+g+'.');}else foe('amb');}),ob('Recusar',function(){lg('Recusou a entrega.');})]};}],
'Pescador':[function(){return{x:'Tempestade no mar',d:'O céu escurece, mas o cardume está perto.',o:[ob('Arriscar',function(){if(rnd()<.6){var g=ri(20,40);S.me.m+=g;lg('Voltou com um grande carregamento: '+g+'.');}else{S.me.h-=15;lg('A tempestade feriu você.');}}),ob('Ficar em terra',function(){lg('Esperou a tempestade passar.');})]};}],
'Ferreiro':[function(){return{x:'Encomenda urgente',d:'Um capitão quer armas para amanhã.',o:[ob('Aceitar',function(){S.me.en-=15;var g=ri(20,35);S.me.m+=g;lg('Forjou a encomenda e ganhou '+g+'.');}),ob('Recusar',function(){lg('Recusou a encomenda.');})]};}]
};
function ht(t){for(var i=0;i<4;i++)for(var j=0;j<lvl(i);j++)if(SK[i][j][2]===t)return 1;return 0;}
function chance(op){var m=S.me,e=op.emp?byId(op.emp):null,c=20-Math.round((ec().un||0)*30)+[0,10,25][m.cl]+Math.round(m.k/2)+(JT[op.job]&&ht(JT[op.job])?20:0)+(e&&!e.dead?Math.round(e.rel/4)+(m.ct.indexOf(e.id)>=0?20:0):0);return Math.max(5,Math.min(90,c));}
var CL=["Pobre","Média","Rica"],CM=[12,45,160],RG=["Culto do Rio","Ordem das Estrelas","Caminho Silencioso"];
var S1=["Al","Bre","Cor","Da","El","Fen","Gar","Hel","Ira","Jor","Kel","Lun","Mar","Nor","Ori","Pel","Ren","Sil","Tor","Ul","Vel"],S2=["an","dric","eth","la","mir","nor","ra","sa","th","vin","ya","ric"];
var S=null,pend=null,timer=null,nwc=0;
function rnd(){S.r=(S.r+0x6D2B79F5)|0;var t=Math.imul(S.r^S.r>>>15,1|S.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}
function ri(a,b){return a+Math.floor(rnd()*(b-a+1));}
function pk(a){return a[Math.floor(rnd()*a.length)];}
function $(i){return document.getElementById(i);}
function msg(t){$("msg").textContent=t;}
function lg(t){S.log.unshift("Sem "+(S.week+1)+": "+t);if(S.log.length>60)S.log.pop();}
function byId(id){return S.npcs.find(function(p){return p.id===id;});}
function lv(v){return v>=60?"alta":v>=35?"média":"baixa";}
function pr(){return Math.max(1,Math.round(2*PX('f')/100))+S.shock;}
function mk(age){return{id:S.nid++,n:pk(S1)+pk(S2),sp:pk(SPN.concat(["Humano","Humano"])),age:age,job:age<16?"Criança":pk(JN),w:ri(5,80),t:[ri(10,90),ri(10,90),ri(10,90),ri(10,90)],rel:ri(-10,10),sx:null,hue:ri(0,359),dead:0,fr:[],ri:[],mem:[],bz:0};}
function newGame(){
  S={v:2,r:(Math.random()*4294967296)|0,week:0,nid:1,npcs:[],log:[],shock:0,shT:0,sel:null,over:null,ops:[],selJ:null,bp:0,mg:0};
  for(var i=0;i<24;i++)S.npcs.push(mk(ri(0,60)));
  for(var q=0;q<4;q++)newOp();
  lordChk();
  var sp=pk(SPN),cl=ri(0,2);
  S.me={n:pk(S1)+pk(S2),sp:sp,age:16,cl:cl,rg:pk(RG),job:"Desempregado",pay:4,fm:0,ti:0,of:0,rk:0,st:[],gd:null,pets:[],ad:0,ct:[],biz:[],m:CM[cl],h:100,en:80,k:ri(0,10),sk:ri(0,10),ap:SP[sp].e.map(function(x){return Math.round(x*ri(10,60));}),tr:[0,0,0,0],rev:[0,0,0,0],hue:ri(0,359)};
  lg("Você nasceu em Aldeburgo: "+sp+", família "+CL[cl].toLowerCase()+", seguidor do "+S.me.rg+".");
}
function cm(){var m=S.me;m.h=Math.min(100,m.h);m.en=Math.max(0,Math.min(100,m.en));if(m.m<0)m.m=0;}
