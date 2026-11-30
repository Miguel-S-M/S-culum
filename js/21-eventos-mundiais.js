/* ===== v14a: eventos mundiais (guerra, epidemia, fome, horda) =====
   Núcleo: estado, início e fim, chamado (convocação) por profissão e país, consequências
   de aceitar ou recusar, rotina restrita e interface. As ações, o combate e as recompensas
   de guerra ficam em js/22-guerra-campo.js. As tabelas ficam em data/guerra-dados.js.

   Estado novo (opcional em saves antigos):
   S.wev   evento ativo (ou o último, com .fim)   S.wevn contador de eventos   S.wevfim semana do último fim
   S.wevh  histórico curto                          S.wfin cerimônia de fim pendente
   S.me.mil carreira militar: st (civil|alistado|servico|recusou|foragido|preso|veterano|isento), pat, pts, hon, dh... */

/* --- registro de habilidades, passivas, medalhas, honras e castigos no REG --- */
WSK.forEach(function(a){var R={k:a[1],n:a[2],r:a[3],e:a[4],d:a[5],fx:a[6]||{},src:a[7],mv:a[8],gw:1};for(var q in a[9])R[q]=a[9][q];REG[a[0]]=R;if(a[1]==='tec')TCM.push([a[0],R.c,R.rg]);});
WMED.forEach(function(a){REG[a[0]]={k:a[1],n:a[2],r:a[3],e:a[4],d:a[5],fx:a[6]||{},src:a[7],gw:1};});
WCST.forEach(function(a){REG[a[0]]={k:'stt',n:a[1],r:1,e:a[2],d:a[3],fx:a[4]||{},src:a[5],ex:a[6],gw:1};});
FXL.hd=function(v){return'+'+Math.round(v*100)+'% de dano contra humanos';};
LAWN.con1='convocação de guerra obrigatória';LAWN.con0='convocação de guerra voluntária';
var _pdw=pdm;pdm=function(){var c=S.cb,x=_pdw();if(c&&c.e&&hum(c.e.n))x+=(FXs().hd||0);return x;};

/* --- utilidades de estado --- */
function wevAtivo(){return S&&S.wev&&!S.wev.fim?S.wev:null;}
function wmilNovo(){return{st:'civil',ev:0,papel:'',pk:'H',pat:0,pts:0,hon:0,dh:0,ab:0,vit:0,fer:0,bv:0,mis:0,cerco:0,vet:0,pr:0,merc:0};}
function wmil(){var m=S.me;if(!m.mil)m.mil=wmilNovo();return m.mil;}
/* país onde o personagem mora agora: 'H' é Aldeburgo; senão, o reino do lugar onde vive */
function wpais(){var w=W(),cur=w.cur===undefined?'H':String(w.cur);
  if(cur==='H'||!w.pl[+cur])return{id:'H',n:WPS.H.n,sp:null,P:WPS.H,kg:-1,pk:'H'};
  var ki=w.pl[+cur].k,k=w.kg[ki];return{id:'k'+ki,n:k.n,sp:k.sp,P:WPS[k.sp]||WPS.Humano,kg:ki,pk:WPS[k.sp]?k.sp:'Humano'};}
/* a convocação é obrigatória? Em Aldeburgo, quem governa decide pela lei S.lw.con (padrão: obrigatória) */
function wconv(p){var c=p.P.conv;if(c==='lei')c=(S.lw&&S.lw.con===0)?'vol':'obrig';return c;}
/* consequência de recusar. Em calamidades, a pena de crime vira multa. */
function wpen(p,ev){var pen=p.id==='H'?(wconv(p)==='obrig'?'edital':'respeito'):p.P.pen;if(ev&&ev.id!=='guerra'&&pen==='crime')pen='edital';return pen;}
function wrole(id,m,p){if(m.age<18)return'civil';var E=WEV[id];
  if(id==='guerra'){var r=WROLE[m.job];if(r)return r;if(m.job==='Desempregado'&&wconv(p)==='obrig')return'combate';return'civil';}
  if(E.cb&&E.cb.indexOf(m.job)>=0)return'combate';if(E.ap&&E.ap.indexOf(m.job)>=0)return'apoio';return'civil';}
/* modo da rotina: 'alistado' (guerra), 'servico' (calamidade), 'preso' ou '' (vida normal) */
function wmodo(){var m=S&&S.me,mi=m&&m.mil,ev=wevAtivo();if(!mi)return'';if(mi.st==='preso')return'preso';
  if(ev&&mi.ev===ev.n&&(mi.st==='alistado'||mi.st==='servico'))return mi.st;return'';}
function wpatente(){var mi=wmil();return WPS[mi.pk||'H'].pat[mi.pat||0];}
function wnpcs(n,d){for(var i=0;i<n;i++){var q=npcR();if(q)q.rel=Math.max(-100,Math.min(100,q.rel-d));}}
function wevStatus(id,how){return give(id,how);}

/* --- início, andamento e fim --- */
function wevInimigo(p){var w=W(),b=0,bs=1e9;w.kg.forEach(function(k,i){if(i===p.kg)return;var s=k.rel+ri(0,35)+(k.al?60:0);if(s<bs){bs=s;b=i;}});return b;}
function wevIniciar(id,o){o=o||{};var w=W(),E=WEV[id],p=wpais(),n=(S.wevn||0)+1,dur=o.dur||ri(E.dur[0],E.dur[1]);S.wevn=n;
  var ev={n:n,id:id,pais:p.id,pn:id==='guerra'?10:0,pe:id==='guerra'?10:0,ini:S.week,dur:dur,rest:dur,int:Math.min(3,ri(1,2)+(eraI()===2?1:0)),mor:50,kg:-1,contra:'',cerc:0,chm:0};
  if(id==='guerra'){var ix=o.kg!==undefined?o.kg:wevInimigo(p),k=w.kg[ix];k.f=1;ev.kg=ix;ev.contra=k.n;ev.csp=k.sp;ev.home=p.id==='H'?1:0;
    if(ev.home&&!o.adotar){k.wr=dur;k.rel=Math.min(k.rel,-50);}
    lg('⚔️ Guerra! '+p.n+' está em guerra contra '+k.n+'.');}
  else lg(E.e+' '+E.n+' em '+p.n+'.');
  w.md=Math.max(0,w.md-3);S.wev=ev;return ev;}
function wevTalvez(){var w=W();if(S.rk&&S.rk.war)return;
  var ad=null;if(wpais().id==='H'&&!(S.rk&&S.rk.on))w.kg.forEach(function(k,i){if(ad===null&&k.wr>0&&k.f)ad=i;});
  if(ad!==null){wevIniciar('guerra',{kg:ad,dur:Math.min(60,w.kg[ad].wr),adotar:1});return;}
  if(S.week<26||S.week-(S.wevfim||0)<30)return;
  var pr=.011+(eraI()===2?.012:0)-(eraI()===0?.006:0)+(w.md<30?.004:0);if(rnd()>=pr)return;
  wevIniciar(pk((S.rk&&S.rk.on)?['epidemia','fome','horda']:['guerra','guerra','epidemia','fome','horda']));}
function wevAvanca(ev){var w=W(),k=ev.kg>=0?w.kg[ev.kg]:null;ev.rest--;
  if(ev.id==='guerra'){ev.pn+=ri(0,2)+(ev.mor>=60?1:0);ev.pe+=ri(0,2)+(ev.int>=3?1:0);ev.mor+=(50-ev.mor)*.05;w.md=Math.max(0,w.md-.2);
    if(S.week%6===0)lg('Notícias do front: '+(ev.pn>ev.pe+5?'as nossas tropas avançam':ev.pe>ev.pn+5?'o inimigo avança sobre nós':'a linha de frente está parada')+' ('+ev.contra+').');
    if(rnd()<.1){var c=S.npcs.filter(function(p){return!p.dead&&!p.pf&&p.id!==S.me.sx&&p.age>=18&&p.age<=50&&WROLE[p.job]==='combate';});if(c.length){var q=pk(c);lg(q.n+' ('+q.job+') foi convocado para a guerra.');}}
    if(ev.home&&k&&k.wr<=0&&ev.rest>0)ev.rest=0;
    if(ev.pn>=110||ev.pe>=110)ev.rest=0;}
  else{ev.pn+=ri(0,1);w.md=Math.max(0,w.md-.3);
    if(rnd()<.03*ev.int){var v=pk(aliveN().filter(function(p){return!p.pf&&p.id!==S.me.sx&&p.age>=16;}));if(v){v.dead=1;lg(v.n+' morreu na '+WEV[ev.id].n.toLowerCase()+'.');}}}
  if(ev.rest<=0)wevFim(ev);}
function wevFim(ev){var w=W(),k=ev.kg>=0?w.kg[ev.kg]:null,res;
  if(ev.id==='guerra')res=ev.pn>ev.pe+6?'vitoria':ev.pe>ev.pn+6?'derrota':'empate';else res=ev.pn>=ev.int*14?'contida':'grave';
  ev.fim=S.week;ev.res=res;S.wevfim=S.week;
  if(k){k.wr=0;k.rel=res==='vitoria'?-10:res==='derrota'?-35:-20;}
  var T={vitoria:'vitória de '+wpais().n,derrota:'derrota de '+wpais().n,empate:'paz sem vencedor',contida:'calamidade contida',grave:'calamidade devastadora'};
  lg(WEV[ev.id].e+' Fim da '+WEV[ev.id].n.toLowerCase()+': '+T[res]+'.');
  if(res==='vitoria'||res==='contida')w.md=Math.min(100,w.md+8);
  else if(res==='derrota'){w.md=Math.max(0,w.md-10);var tr=Math.min(S.me.m,30*ev.int);lm(tr);if(tr)lg('A derrota custou um tributo de '+tr+' a cada cidadão.');}
  else if(res==='grave'){aliveN().forEach(function(p){if(!p.pf&&p.id!==S.me.sx&&rnd()<.05*ev.int){p.dead=1;lg(p.n+' morreu na '+WEV[ev.id].n.toLowerCase()+'.');}});w.md=Math.max(0,w.md-6);}
  S.wevh=(S.wevh||[]).concat([{id:ev.id,res:res,pais:ev.pais,ini:ev.ini,fim:S.week}]).slice(-6);
  wevDesmobilizar(ev,res);}
/* o que acontece com o personagem quando o evento acaba */
function wevDesmobilizar(ev,res){var m=S.me,mi=m.mil;if(!mi||mi.ev!==ev.n)return;var st=mi.st;
  if(st==='alistado'||st==='servico'){mi.st=ev.id==='guerra'?'veterano':'civil';if(ev.id==='guerra')mi.vet=(mi.vet||0)+1;S.wfin={n:ev.n,res:res,id:ev.id};}
  else if(st==='foragido'){mi.st='civil';wevStatus('desertor','Fugiu do dever durante a '+WEV[ev.id].n.toLowerCase()+'.');}
  else if(st==='recusou'){mi.st='civil';if(ev.id==='guerra'&&res==='vitoria'){fa(-2);wnpcs(3,3);lg('Os que lutaram não perdoam quem ficou em casa.');}}
  else if(st==='isento'||st==='veterano')mi.st=st==='veterano'?'veterano':'civil';}

/* --- chamado: convocação por profissão e país --- */
function wevChamado(){var ev=wevAtivo(),m=S.me;if(!ev||m.age<18)return null;var mi=wmil();if(mi.ev===ev.n)return null;
  mi.ev=ev.n;if(mi.st!=='preso')mi.st='civil';if(mi.st==='preso')return null;
  var p=wpais(),E=WEV[ev.id],role=wrole(ev.id,m,p);
  if(S.lord==='me'||(S.rk&&S.rk.on))return wevGoverno(ev,p);
  if(role==='merc')return wevContrato(ev,p);
  if(role==='civil')return ev.id==='guerra'&&rnd()<.5?wevRequisicao(ev,p):null;
  return wevConvocacao(ev,p,role);}
function wevConvocacao(ev,p,role){var m=S.me,E=WEV[ev.id],mi=wmil(),obr=wconv(p)==='obrig',pen=wpen(p,ev),war=ev.id==='guerra';
  var onde=war?(ev.home?'contra '+ev.contra:'contra '+ev.contra):'';
  var d=E.txt+' '+(war?(role==='apoio'?'Como '+m.job+', você é chamado a servir na retaguarda do exército. ':'Como '+m.job+', você é convocado ao front. '):'Como '+m.job+', você é chamado ao serviço. ')+
    (obr?'Em '+p.n+' a convocação é oficial e obrigatória. ':'Em '+p.n+' o chamado é voluntário. ')+WPEN[pen]+(war?' Se aceitar, sua rotina passa a ser a da campanha até o fim da guerra.':' Se aceitar, você servirá até o fim da calamidade.');
  var o=[ob(war?'Apresentar-se ao serviço':'Servir na '+E.n.toLowerCase(),function(){wevAlistar(ev,role,0);}),ob('Recusar a convocação',function(){wevRecusar(ev,0);})];
  if(obr&&(pen==='crime'||pen==='edital')){var cs=60+20*ev.int;o.push(ob('Pagar um substituto ('+cs+')',function(){if(m.m<cs){lg('Sem dinheiro para pagar um substituto.');wevRecusar(ev,0);return;}lm(cs);mi.st='isento';fa(-1);lg('Pagou um substituto para ir em seu lugar. Poucos aprovam.');}));}
  if(p.sp&&p.sp!==m.sp)o.push(ob('Alegar que é estrangeiro',function(){var ch=35+(nt('persuasao')?20:0)+Math.round(m.k/4)+(p.kg>=0&&W().kg[p.kg].rel>=20?10:0);
    if(rnd()*100<ch){mi.st='isento';fa(-1);lg('O oficial aceitou a alegação de que você é estrangeiro, mas ficou desconfiado.');}else{m.ht=(m.ht||0)+1;lg('A alegação foi desmascarada: o oficial a tomou como afronta.');wevRecusar(ev,0);}}));
  return{x:E.e+' '+E.n+': convocação oficial'+(onde?' ('+onde+')':''),d:d,o:o};}
function wevContrato(ev,p){var m=S.me;
  return{x:'⚔️ Guerra: contrato de mercenário',d:'A guerra'+(ev.home?' contra '+ev.contra:'')+' abriu o mercado: companhias pagam o dobro a quem luta sem bandeira. Mercenários não são convocados, mas também não ganham honras da pátria.',
   o:[ob('Assinar o contrato (+30 de adiantamento, soldo dobrado)',function(){m.m+=30;wevAlistar(ev,'merc',0);}),ob('Recusar o contrato',function(){lg('Recusou o contrato de guerra. Mercenários não devem nada a nenhum reino.');})]};}
function wevRequisicao(ev,p){var m=S.me,mi=wmil(),cs=25+10*ev.int,pen=wpen(p,ev);
  return{x:'⚔️ Requisição de guerra',d:'Oficiais de '+p.n+' passam requisitando mantimentos, carroças e dinheiro para o exército.'+(wconv(p)==='obrig'?' Recusar é desobedecer uma ordem oficial.':''),
   o:[ob('Entregar os suprimentos ('+cs+')',function(){lm(cs);fa(2);ev.pn+=2;lg('Entregou suprimentos ao exército.');}),
      ob('Alistar-se como voluntário',function(){wevAlistar(ev,'combate',1);}),
      ob('Recusar',function(){var pn=pen==='honra'||pen==='respeito'?4:2;fa(-pn);wnpcs(2,3);if(pen==='crime'||pen==='edital'){lm(Math.min(m.m,30));m.ht=(m.ht||0)+(pen==='crime'?2:1);lg('Recusou a requisição: multa e registro como procurado.');}else lg('Recusou a requisição e perdeu o respeito dos vizinhos.');})]};}
function wevGoverno(ev,p){var m=S.me,E=WEV[ev.id],cs=60*ev.int;
  if(ev.id==='guerra')return{x:'⚔️ Guerra: decisão do governante',d:'Como quem governa, você não é convocado, mas decide como '+p.n+' enfrenta a guerra'+(ev.contra?' contra '+ev.contra:'')+'.',
    o:[ob('Comandar o exército pessoalmente',function(){wevAlistar(ev,'combate',1);var mi=wmil();mi.pat=Math.max(mi.pat,4);mi.pts=Math.max(mi.pts,WPTS[4]);lg('Assumiu o comando como '+wpatente()+'.');}),
       ob('Financiar a guerra ('+cs+')',function(){if(m.m<cs){lg('Sem ouro para financiar a guerra.');return;}lm(cs);ev.pn+=10;fa(2);lg('Financiou a guerra do tesouro.');}),
       ob('Buscar a paz (40)',function(){lm(40);if(rnd()<.35+Math.min(.3,(m.fm||0)/150)){ev.rest=0;ev.pn=Math.max(ev.pn,ev.pe);lg('Os emissários selaram a paz.');}else{fa(-1);lg('Os emissários foram rechaçados.');}})]};
  return{x:E.e+' '+E.n+': decisão do governante',d:E.txt+' Você governa: pode usar o tesouro para conter a calamidade.',
    o:[ob('Abrir o tesouro ('+cs+')',function(){if(m.m<cs){lg('O tesouro não bastou.');return;}lm(cs);ev.pn+=10;fa(3);lg('Abriu o tesouro para conter a calamidade.');}),ob('Deixar por conta do povo',function(){fa(-2);W().md=Math.max(0,W().md-3);lg('Deixou o povo à própria sorte.');})]};}
function wevAlistar(ev,role,vol){var m=S.me,mi=wmil(),p=wpais(),P=p.P;
  mi.st=ev.id==='guerra'?'alistado':'servico';mi.ev=ev.n;mi.papel=role==='merc'?'combate':role;mi.merc=role==='merc'?1:0;mi.pk=p.pk;
  if(ev.id==='guerra'){if(mi.pat<1&&['Guarda Real','Mestre de Armas','Mago da Corte'].indexOf(m.job)>=0)mi.pat=1;
    fa(role==='merc'?0:vol?3:1);lg((vol?'Alistou-se como voluntário':role==='merc'?'Assinou como mercenário':'Apresentou-se à convocação')+' e partiu para o front como '+wpatente()+'. '+(role==='merc'?'Sem bandeira.':P.lema));}
  else{fa(1);lg('Apresentou-se ao serviço na '+WEV[ev.id].n.toLowerCase()+'.');}
  S.npcs.filter(function(q){return!q.dead&&q.job===m.job;}).slice(0,3).forEach(function(q){q.rel=Math.min(100,q.rel+2);});
  ev.chm=(ev.chm||0)+1;}
/* recusar ou desertar: a consequência depende da lei e da cultura do país */
function wevRecusar(ev,des){var m=S.me,mi=wmil(),p=wpais(),pen=wpen(p,ev),w=W();mi.ev=ev.n;mi.papel='';
  if(des){mi.pts=Math.floor(mi.pts*.5);mi.pat=Math.max(0,mi.pat-1);mi.dh+=3;}
  if(pen==='crime'){mi.st='foragido';m.ht=(m.ht||0)+3+(des?1:0);fa(-6-(des?4:0));wnpcs(4,5);wevStatus('desertor','Faltou ao dever em '+p.n+': crime de deserção.');lg('Faltou à convocação: agora é procurado como desertor.');}
  else if(pen==='edital'){lm(Math.min(m.m,40));m.ht=(m.ht||0)+1+(des?1:0);fa(-4-(des?3:0));wnpcs(2,4);mi.st='recusou';lg('Recusou o edital: pagou multa e ficou marcado como procurado.');}
  else if(pen==='honra'){var sp=p.sp||'Anão';w.rr[sp]=Math.max(0,w.rr[sp]-6);fa(-8-(des?4:0));wnpcs(5,8);mi.st='recusou';wevStatus('semcla','Recusou a convocação do clã.');lg('O clã riscou seu nome: você agora é um Sem-Clã.');}
  else if(pen==='exilio'){mi.st='recusou';pend={x:'🐾 Desafio de honra',d:'Quem foge da caçada coletiva deve enfrentar o campeão do clã. Vença e sua coragem será reconhecida; perca ou recuse, e será exilado.',
      o:[ob('Aceitar o duelo contra o campeão do clã',function(){S.wdu=1;foe('duel',['Campeão do Clã',90,9,16,40]);}),ob('Aceitar o exílio',function(){wevExilio();})]};}
  else{fa(-2-(des?3:0));wnpcs(3,4);mi.st='recusou';lg('Recusou o chamado: ninguém o prendeu, mas o povo não esqueceu.');}}
function wevExilio(){var m=S.me;lm(Math.floor(m.m*.2));fa(-6);wnpcs(4,6);wevStatus('exilado','Fugiu da caçada coletiva e recusou o duelo de honra.');lg('Foi exilado pelo clã.');}
function wevPrender(){var m=S.me,mi=wmil(),t=ri(5,10);mi.st='preso';mi.pr=t;m.ht=Math.max(0,(m.ht||0)-2);lm(Math.min(m.m,40+10*t));fa(-3);lg('⛓️ Capturado pela guarda: preso por '+t+' semanas por desobedecer à convocação.');}
function wevCondecora(res){var m=S.me,mi=wmil();give('veterano','Servir até o fim da guerra.');give('calos','Pergaminho de guerra: servir até o fim da guerra.');wevMedalhas();
  if(res!=='derrota'&&!mi.merc)wevPergaminho(res==='vitoria'&&mi.hon>=40&&mi.vit>=4&&mi.pat>=5?5:mi.hon>=15||mi.dh>=10?4:3,'Fim da guerra: '+(res==='vitoria'?'vitória':'paz'));}
/* cerimônia de fim de guerra: decide a carreira depois da guerra */
function wevFinal(){var m=S.me,mi=m.mil,f=S.wfin;S.wfin=null;if(!f||!mi)return null;
  if(f.id!=='guerra'){var id=WCALM[f.id];fa(f.res==='contida'?3:1);m.m+=f.res==='contida'?40:20;lg('O povo agradeceu o seu serviço.');if(f.res==='contida')give(id,'Serviço durante a '+WEV[f.id].n.toLowerCase()+'.');return null;}
  wevCondecora(f.res);var res=f.res,P=WPS[mi.pk||'H'];
  var o=[ob('Voltar à vida civil',function(){m.m+=ri(40,90)*(res==='vitoria'?2:1);fa(res==='vitoria'?2:0);lg('Voltou à vida civil com o soldo de desmobilização.');})];
  if(mi.pat>=3&&!mi.merc)o.unshift(ob('Seguir carreira militar como oficial',function(){var nj=(m.job==='Mago'||m.job==='Mago da Corte')?'Mago da Corte':m.job==='Sacerdote'?'Sacerdote':'Guarda Real';m.job=nj;m.rk=Math.max(m.rk||0,2);m.emp=null;m.pay=Math.round(JOBS[nj]*(1+m.sk/200)*(1+.1*mi.pat));if(nj==='Guarda Real'&&(m.ti||0)<1)m.ti=1;fa(3);lg('Seguiu carreira militar como '+nj+' ('+m.pay+' por semana).');}));
  if(mi.hon>=15&&(m.ti||0)<1&&res!=='derrota'&&!mi.merc)o.push(ob('Pedir o título de Cavaleiro pelos serviços de guerra',function(){m.ti=1;fa(4);lg('Foi armado Cavaleiro pelos serviços prestados na guerra.');}));
  return{x:'🎖️ O fim da guerra: '+({vitoria:'vitória',derrota:'derrota',empate:'paz sem vencedor'})[res],d:'Você serviu como '+wpatente()+' ('+mi.pts+' pontos de mérito, '+mi.hon+' de honra, '+mi.dh+' de desonra). '+(mi.dh>mi.hon?'Seus métodos são lembrados com amargura.':mi.hon>0?'Seus feitos são lembrados com orgulho.':'Poucos falam de você.')+' O que fazer agora?',o:o};}

/* --- tique semanal --- */
var _tkw=tick;tick=function(){_tkw();var m=S.me;if(!m||!m.tr||S.over)return;
  var ev=wevAtivo();if(ev)wevAvanca(ev);else wevTalvez();
  var mi=m.mil,md=wmodo();ev=wevAtivo();
  if(mi){if(md==='alistado'&&ev){var P=WPS[mi.pk||'H'];m.m+=Math.round((P.sold+mi.pat*5)*(mi.merc?2:1));}
    else if(md==='servico')m.m+=8;
    else if(md==='preso'){mi.pr--;if(mi.pr<=0){mi.st='civil';mi.pr=0;lg('Cumpriu a pena e foi solto.');}}
    else if(mi.st==='foragido'&&rnd()<.12+.03*(m.ht||0))wevPrender();
    if(ev&&ev.id==='guerra'&&mi.st==='civil'&&m.age>=18&&S.lord!=='me')m.m=Math.max(0,m.m-(1+ev.int));}
  if(!pend&&!XP&&!S.cb&&!S.over){if(S.wfin){var f=wevFinal();if(f)pend=f;}else if(wevAtivo()){var c=wevChamado();if(c)pend=c;}}};

/* --- rotina restrita: em campanha, só ações de guerra ou serviço; preso, só ações da prisão --- */
var _avw=av;av=function(v){var m=S.me,md=wmodo();
  if(md==='alistado'||md==='servico')return/^[ge]_/.test(v)&&!!AV[v]&&!!AV[v](m);
  if(md==='preso')return/^p_/.test(v)&&!!AV[v]&&!!AV[v](m);
  if(/^[gep]_/.test(v))return!!AV[v]&&!!AV[v](m);
  return _avw(v);};
var _rxw=renderActs;renderActs=function(){if(S&&S.me&&!av($('act').value)){var f=ACTS.filter(function(a){return av(a.v);})[0];if(f){$('act').value=f.v;CAT=f.c;}}_rxw();};
CT.push('Guerra','Calamidade','Prisão');

/* --- interface: faixa do evento, aba Guerra no Status --- */
function wevBarra(){var ev=wevAtivo();if(!ev)return'';var E=WEV[ev.id],p=wpais(),mi=wmil(),md=wmodo(),h='<h2>'+E.e+' '+E.n+(ev.contra?' contra '+ev.contra:'')+'</h2>';
  h+='<div class="kv"><span>País</span><span>'+p.n+'</span></div><div class="kv"><span>Semanas restantes</span><span>'+Math.max(0,ev.rest)+'</span></div>';
  if(ev.id==='guerra')h+='<div class="kv"><span>Pontos de guerra (nós / eles)</span><span>'+Math.round(ev.pn)+' / '+Math.round(ev.pe)+'</span></div><div class="kv"><span>Moral das tropas</span><span>'+lv(ev.mor)+' ('+Math.round(ev.mor)+')</span></div>';
  else h+='<div class="kv"><span>Controle da calamidade</span><span>'+Math.round(ev.pn)+' / '+(ev.int*14)+'</span></div>';
  h+='<div class="kv"><span>Sua situação</span><span>'+({alistado:'em campanha ('+wpatente()+')',servico:'em serviço',preso:'preso ('+mi.pr+' sem)',foragido:'procurado por desobedecer',recusou:'recusou o chamado',isento:'dispensado',civil:'civil',veterano:'veterano'}[mi.st]||'civil')+'</span></div>';
  return h;}
function guerraHtml(){var m=S.me,mi=wmil(),p=wpais(),P=p.P,o='<h4>Carreira militar</h4>';
  o+=srow('🏳️',p.n,P.cul+' Convocação: '+(wconv(p)==='obrig'?'obrigatória':'voluntária')+'. '+WPEN[wpen(p)]+' ');
  o+=srow('🎖️','Patente: '+wpatente(),'Mérito '+mi.pts+' · Honra '+mi.hon+' · Desonra '+mi.dh+' · Inimigos abatidos '+mi.ab+' · Batalhas vencidas '+mi.vit+' · Guerras servidas '+(mi.vet||0)+(mi.merc?' · Mercenário':''));
  var ids=Object.keys(REG).filter(function(k){return REG[k].gw;}),have=ids.filter(function(k){return holds(k);});
  o+='<h4>Medalhas, honras e habilidades de guerra</h4>';
  o+=have.length?have.map(function(k){return rrow(REG[k],'');}).join(''):'<p class="sd">Nenhuma ainda. Habilidades e passivas de guerra só podem ser obtidas durante guerras.</p>';
  var fa2=ids.filter(function(k){return!holds(k)&&(REG[k].k==='tec'||REG[k].k==='hpa');}).length;if(fa2)o+=srow('','Habilidades de guerra ocultas',fa2+' ainda por descobrir. Elas surgem em pergaminhos de guerra.',1);return o;}
var _dwv=draw;draw=function(){_dwv();var el=$('wevc');if(!el){el=document.createElement('div');el.className='card';el.id='wevc';var sem=$('ev').parentNode;sem.parentNode.insertBefore(el,sem);}
  var h=S&&S.me?wevBarra():'';el.style.display=h?'block':'none';el.innerHTML=h;};
var _stwv=stat;stat=function(){_stwv();var b=$('stabs'),e=$('stat');if(!b||!e||!S.me||!S.me.tr)return;
  b.insertAdjacentHTML('beforeend','<button class="btn '+(stab==='gue'?'':'alt')+'" onclick="stTab(\'gue\')">Guerra</button>');if(stab==='gue')e.innerHTML=guerraHtml();};
