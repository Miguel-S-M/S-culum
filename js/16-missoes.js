/* missões espontâneas */
CT.push('Missões');
[{v:'qacc',c:'Missões',n:'Aceitar uma oferta',d:'Outro NPC pode pegar a oferta antes de você. Máximo de 2 missões ativas. Escolha abaixo.'},
 {v:'qrej',c:'Missões',n:'Recusar uma oferta',d:'Recusar azeda a relação com quem ofereceu. Escolha abaixo.'},
 {v:'qdo',c:'Missões',n:'Cumprir uma missão aceita',d:'Custa 20 de fôlego. Você escolhe a abordagem, cada uma com chance e risco. Escolha a missão abaixo.'}].forEach(function(a){ACTS.push(a);});
FREE.qacc=FREE.qrej=FREE.qdo=1;
function qopen(){return(S.qs||[]).filter(function(q){return!q.st;});}function qact(){return(S.qs||[]).filter(function(q){return q.st;});}
AV.qacc=AV.qrej=function(m){return qopen().length>0;};AV.qdo=function(m){return qact().length>0;};
function qdesc(q){return qn(q).toLowerCase()+' de '+q.gn;}
function qrel(q,d){if(q.g==='npc'){var p=byId(q.gi);if(p&&!p.dead)p.rel=Math.max(-100,Math.min(100,p.rel+d));}else if(q.g==='casa'){var h=W().fh[q.gi];if(h)h.r=Math.max(-100,Math.min(100,h.r+Math.round(d*1.5)));}else if(S.lord&&S.lord!=='me'){var l=byId(S.lord);if(l)l.rel=Math.max(-100,Math.min(100,l.rel+d));}}
function qch(m,b){return Math.round(Math.max(10,Math.min(95,b+Math.min(25,(m.sk||0)*.3)+((m.h||0)-60)*.15)));}
function qnew(){var m=S.me,j=m.job,pos=(m.of||0)>=1||(m.ti||0)>=1,ts=[];
 if(['Guarda','Mensageiro','Comerciante','Artista Marcial','Mago'].indexOf(j)>=0||(m.fm||0)>=10)ts.push('escolta');
 if(['Guarda','Estudioso','Avaliador','Mensageiro'].indexOf(j)>=0||pos)ts.push('invest');
 if(['Guarda','Artista Marcial','Mago','Pescador','Agricultor'].indexOf(j)>=0||(m.fm||0)>=15)ts.push('caca');
 if(['Sacerdote','Curandeiro','Estudioso'].indexOf(j)>=0||pos||(m.fm||0)>=20)ts.push('media');
 if(!ts.length)ts=['escolta','caca'];var t=pk(ts),gs=['npc','npc','npc'],hs=W().fh.map(function(h,i){return h.f?i:-1;}).filter(function(i){return i>=0;});
 if(hs.length&&(m.fm||0)>=8)gs.push('casa');if(pos||j==='Guarda')gs.push('gov');var g=pk(gs),gn,gi=null,mu=1;
 if(g==='npc'){var c=S.npcs.filter(function(p){return!p.dead&&p.age>=18&&p.rel>-30;});if(!c.length)return;var p=pk(c);gn=p.n;gi=p.id;}
 else if(g==='casa'){gi=pk(hs);gn='a '+W().fh[gi].n;mu=1.6;}else{var l=S.lord&&S.lord!=='me'?byId(S.lord):null;gn=l?l.n:'o Reino';mu=1.4;}
 var pay=Math.round((ri(25,55)+(m.ti||0)*10)*mu),ex=ri(3,6),du=ri(5,9);S.qid=(S.qid||0)+1;
 S.qs.push({id:S.qid,t:t,g:g,gn:gn,gi:gi,pay:pay,exp:S.week+ex,du:du,st:0});lg('Nova oferta: '+MQ[t].n.toLowerCase()+' para '+gn+' (prêmio '+pay+'). Responda em '+ex+' semanas.');}
NA.qacc=function(){var q=qopen().find(function(x){return x.id===+$('pl').value;});if(!q){msg('Escolha uma oferta aberta.');return false;}if(qact().length>=2){msg('Você já tem 2 missões ativas.');return false;}
 q.st=1;q.due=S.week+q.du;lg('Você aceitou a '+qdesc(q)+'. Prazo: '+q.du+' semanas.');return true;};
NA.qrej=function(){var q=qopen().find(function(x){return x.id===+$('pl').value;});if(!q){msg('Escolha uma oferta aberta.');return false;}
 S.qs=S.qs.filter(function(x){return x.id!==q.id;});qrel(q,-4);lg('Você recusou a '+qdesc(q)+'. A relação com '+q.gn+' esfriou.');return true;};
NA.qdo=function(){var m=S.me,q=qact().find(function(x){return x.id===+$('pl').value;});if(!q){msg('Escolha uma missão ativa.');return false;}if(m.en<20){msg('Você precisa de 20 de fôlego.');return false;}m.en-=20;
 XP=function(){return{x:qn(q)+' para '+q.gn,d:MQ[q.t].d+' Prêmio: '+q.pay+'. Como você vai agir?',o:MQ[q.t].o.filter(function(x){return x[4]<=m.m;}).map(function(x){var c=qch(m,x[1]);return ob(x[0]+' ('+c+'% de chance, risco: -'+x[3]+' de saúde)',function(){
  S.qs=S.qs.filter(function(z){return z.id!==q.id;});if(x[4])lm(x[4]);
  if(rnd()*100<c){var pay=Math.round(q.pay*x[2]);m.m+=pay;fa(q.g==='npc'?1:2);qrel(q,q.g==='npc'?8:4);m.qd=(m.qd||0)+1;lg('Missão cumprida: '+qdesc(q)+'. Prêmio de '+pay+'.');if(x[5]&&rnd()<.2){m.ht=(m.ht||0)+1;lg('Alguém viu o suborno: procurado +1.');}}
  else{m.h=Math.max(1,m.h-x[3]);qrel(q,-5);fa(-1);lg('Missão fracassada: '+qdesc(q)+'.'+(x[3]?' Você se feriu (-'+x[3]+' de saúde).':''));}});})};};return true;};
function misHtml(){var m=S.me,a=qact(),o=qopen(),h='<p class="sd">Missões cumpridas por este personagem: '+(m.qd||0)+'. Ofertas surgem conforme seu ofício, fama e cargos.</p>';
 h+='<p class="sd" style="margin:6px 0 2px"><b>Ativas ('+a.length+'/2)</b></p>'+(a.length?a.map(function(q){return srow('📜',qn(q)+' para '+q.gn,'Prêmio '+q.pay+'. Prazo em '+Math.max(0,q.due-S.week)+' semanas.');}).join(''):'<p class="sd">Nenhuma.</p>');
 h+='<p class="sd" style="margin:6px 0 2px"><b>Ofertas abertas</b></p>'+(o.length?o.map(function(q){return srow('✉️',qn(q)+' para '+q.gn,'Prêmio '+q.pay+'. Responda em '+Math.max(0,q.exp-S.week)+' semanas; depois, leva '+q.du+' semanas.');}).join(''):'<p class="sd">Nenhuma por enquanto.</p>');return h;}
var _ra8=renderActs;renderActs=function(){_ra8();var cur=$('act').value,pl=$('pl'),m=S.me,h=null;
 if(cur==='loan')h=lopts().map(function(o){return'<option value="'+o.v+'">'+o.t+'</option>';}).join('')||'<option value="">(nenhum credor disponível)</option>';
 else if(cur==='bequest'){h='<option value="x">(sem legado)</option>'+(wardsL().length?'<option value="orf">Órfãos e protegidos (15% do patrimônio)</option>':'')+(insB(m)?'<option value="ins">Minha instituição (15% e ela passa ao herdeiro)</option>':'');}
 else if(cur==='qacc'||cur==='qrej')h=qopen().map(function(q){return'<option value="'+q.id+'">'+qn(q)+' para '+q.gn+': prêmio '+q.pay+', responda em '+Math.max(0,q.exp-S.week)+' sem.</option>';}).join('')||'<option value="">(nenhuma oferta)</option>';
 else if(cur==='qdo')h=qact().map(function(q){return'<option value="'+q.id+'">'+qn(q)+' para '+q.gn+': prêmio '+q.pay+', prazo em '+Math.max(0,q.due-S.week)+' sem.</option>';}).join('')||'<option value="">(nenhuma missão ativa)</option>';
 if(h===null)return;var old=pl.value;pl.innerHTML=h;if(old&&pl.querySelector('option[value="'+old+'"]'))pl.value=old;pl.style.display='block';pl.dataset.k='';};
var _tkE=tick;tick=function(){_tkE();var m=S.me;
 if(m&&!pend&&!XP&&!S.cb&&!S.over&&S.dsp&&S.week>=S.dsp.at){var x=byId(S.dsp.id);S.dsp=null;if(x&&!x.dead){var amt=Math.max(20,Math.round(m.m*.25)),lo=S.lord&&S.lord!=='me'&&byId(S.lord),os=[
  ob('Fazer acordo (pagar '+amt+')',function(){if(m.m<amt){x.rel=Math.max(-100,x.rel-5);lg('Você não tinha dinheiro para o acordo com '+x.n+'.');return;}lm(amt);x.w+=amt;x.rel=Math.min(100,x.rel+35);rm(x,'Fechou um acordo de herança.');lg('Você fez um acordo com '+x.n+' e a paz voltou à família.');}),
  ob('Recusar',function(){if(rnd()<.5){var l=Math.round(m.m*.2);lm(l);x.rel=Math.max(-100,x.rel-15);rm(x,'Brigou na justiça pela herança.');lg(x.n+' levou a disputa à justiça e você perdeu '+l+'.');}else{x.rel=Math.max(-100,x.rel-20);lg(x.n+' desistiu da disputa, mas ficou magoado(a).');}})];
  if(lo)os.push(ob('Pedir mediação ao senhor da vila (30)',function(){if(m.m<30){lg('Você não tinha dinheiro para a mediação.');return;}lm(30);if(rnd()<.7){x.rel=Math.min(100,x.rel+15);fa(1);lg('A mediação de '+lo.n+' resolveu a disputa com '+x.n+'.');}else{x.rel=Math.max(-100,x.rel-10);lg('A mediação falhou e '+x.n+' saiu ainda mais irritado(a).');}}));
  pend={x:'Disputa de herança: '+x.n,d:x.n+' contesta a herança e exige parte do patrimônio. Se ignorar, pode custar mais caro.',o:os};return;}}
 if(!m||S.over)return;var q0=S.qs=S.qs||[];if(q0.filter(function(q){return!q.st;}).length<3&&rnd()<.12)qnew();
 S.qs=S.qs.filter(function(q){if(q.st){if(S.week>q.due){qrel(q,-5);m.fm=Math.max(0,(m.fm||0)-1);S.qc=S.qc||{};S.qc[qk(q)]=Math.max(0,(S.qc[qk(q)]||0)-1);lg('Você deixou vencer a '+qdesc(q)+'.');return false;}return true;}
  if(qriv(q))return false;
  if(S.week>q.exp){lg('A oferta de '+qdesc(q)+' venceu sem resposta.');return false;}return true;});};
var _stM=stat;stat=function(){_stM();var b=$('stabs'),e=$('stat');if(!b||!e||!S.me||!S.me.tr)return;b.insertAdjacentHTML('beforeend','<button class="btn '+(stab==='mis'?'':'alt')+'" onclick="stTab(\'mis\')">Missões</button>');if(stab==='mis')e.innerHTML=misHtml();};
/* ===== v9: cadeias de missões, caça com combate em tela cheia e aviso na tela ===== */
function qn(q){return(q.t==='hist'?'Especial: '+ST[q.sid].n:MQ[q.t].n)+(q.tr?' (nível '+(q.tr+1)+')':'');}
function gkey(g,gi){return g+':'+(gi===null||gi===undefined?'g':gi);}
function qk(q){return q.key||gkey(q.g,q.gi);}
function gname(g,gi){if(g==='npc'){var p=byId(gi);return p&&!p.dead?p.n:null;}if(g==='casa'){var h=W().fh[gi];return h&&h.f?'a '+h.n:null;}var l=S.lord&&S.lord!=='me'?byId(S.lord):null;return l?l.n:'o Reino';}
function gmu(g){return g==='casa'?1.6:(g==='gov'?1.4:1);}
function qtier(key){return Math.min(3,Math.floor(((S.qc||{})[key]||0)/2));}
qnew=function(){var m=S.me,j=m.job,pos=(m.of||0)>=1||(m.ti||0)>=1,ts=[];
 if(['Guarda','Mensageiro','Comerciante','Artista Marcial','Mago'].indexOf(j)>=0||(m.fm||0)>=10)ts.push('escolta');
 if(['Guarda','Estudioso','Avaliador','Mensageiro'].indexOf(j)>=0||pos)ts.push('invest');
 if(['Guarda','Artista Marcial','Mago','Pescador','Agricultor'].indexOf(j)>=0||(m.fm||0)>=15)ts.push('caca');
 if(['Sacerdote','Curandeiro','Estudioso'].indexOf(j)>=0||pos||(m.fm||0)>=20)ts.push('media');
 if(!ts.length)ts=['escolta','caca'];var t=pk(ts),g,gi=null,qc=S.qc||{},gov=pos||j==='Guarda',
  ks=Object.keys(qc).filter(function(k){var a=k.split(':');return qc[k]>0&&(a[0]!=='gov'||gov)&&gname(a[0],a[0]==='gov'?null:+a[1]);});
 if(ks.length&&rnd()<.45){var a=pk(ks).split(':');g=a[0];gi=g==='gov'?null:+a[1];}
 else{var gs=['npc','npc','npc'],hs=W().fh.map(function(h,i){return h.f?i:-1;}).filter(function(i){return i>=0;});
  if(hs.length&&(m.fm||0)>=8)gs.push('casa');if(gov)gs.push('gov');g=pk(gs);
  if(g==='npc'){var c=S.npcs.filter(function(p){return!p.dead&&p.age>=18&&p.rel>-30;});if(!c.length)return;gi=pk(c).id;}else if(g==='casa')gi=pk(hs);}
 var gn=gname(g,gi);if(!gn)return;var key=gkey(g,gi),tr=qtier(key),pay=Math.round((ri(25,55)+(m.ti||0)*10)*gmu(g)*(1+.35*tr)),ex=ri(3,6),du=ri(5,9);
 S.qid=(S.qid||0)+1;var q={id:S.qid,t:t,g:g,gn:gn,gi:gi,pay:pay,exp:S.week+ex,du:du,st:0,tr:tr,key:key};if(tr>=2&&rnd()<.5){q.t='hist';q.sid=ri(0,2);q.pay=Math.round(q.pay*1.5);q.du+=3;}S.qs.push(q);
 lg('Nova oferta: '+qn(q).toLowerCase()+' para '+gn+' (prêmio '+pay+'). Responda em '+ex+' semanas.');};
function qwin(q,mu,ht){var m=S.me,pay=Math.round(q.pay*mu),t=q.tr||0;m.m+=pay;fa((q.g==='npc'?1:2)+t);qrel(q,(q.g==='npc'?8:4)+t);m.qd=(m.qd||0)+1;
 S.qc=S.qc||{};var o=qtier(qk(q));S.qc[qk(q)]=(S.qc[qk(q)]||0)+1;var n=qtier(qk(q));lg('Missão cumprida: '+qdesc(q)+'. Prêmio de '+pay+'.');
 if(n>o)lg('Sua reputação com '+q.gn+' subiu: agora oferece missões de nível '+(n+1)+', mais bem pagas e mais arriscadas.');
 if(ht&&rnd()<.2){m.ht=(m.ht||0)+1;lg('Alguém viu o suborno: procurado +1.');}}
function qlose(q,hurt){var m=S.me,t=q.tr||0,hu=hurt?hurt+t*4:0;if(hu)m.h=Math.max(1,m.h-hu);qrel(q,-5-2*t);fa(-1-t);S.qc=S.qc||{};S.qc[qk(q)]=Math.max(0,(S.qc[qk(q)]||0)-1);
 lg('Missão fracassada: '+qdesc(q)+'.'+(hu?' Você se feriu (-'+hu+' de saúde).':'')+(t?' A confiança de '+q.gn+' em você diminuiu.':''));}
var HB=['Lobo-das-sombras','Javali gigante','Urso cavernoso','Grifo ferido','Serpente das ravinas'],HF=[.75,.6,1];
NA.qdo=function(){var m=S.me,q=qact().find(function(x){return x.id===+$('pl').value;});if(!q){msg('Escolha uma missão ativa.');return false;}if(m.en<20){msg('Você precisa de 20 de fôlego.');return false;}m.en-=20;var T=MQ[q.t],tr=q.tr||0;
 XP=function(){return{x:qn(q)+' para '+q.gn,d:T.d+' Prêmio: '+q.pay+'. '+(q.t==='caca'?'Você vai enfrentar a criatura em combate. Como se prepara?':'Como você vai agir?'),
  o:T.o.map(function(x,i){return[x,i];}).filter(function(z){return z[0][4]<=m.m;}).map(function(z){var x=z[0],i=z[1];
   if(q.t==='caca')return ob(x[0]+' (a criatura começa com '+Math.round(HF[i]*100)+'% da vida, prêmio ×'+x[2]+')',function(){q.oi=i;q.ol=x[0];foe('mq',[pk(HB),45+tr*10+ri(0,10),6+tr*2,11+tr*2,10]);var c=S.cb;c.ctx='mq';c.q=q.id;c.mu=x[2];c.e.hp=Math.max(1,Math.round(c.e.mhp*HF[i]));c.l.push('Você começa a caçada: '+x[0].toLowerCase()+'.');});
   var c=qch(m,x[1]-tr*5),hu=x[3]+tr*4;return ob(x[0]+' ('+c+'% de chance, risco: -'+hu+' de saúde)',function(){q.oi=i;q.ol=x[0];S.qs=S.qs.filter(function(y){return y.id!==q.id;});if(x[4])lm(x[4]);if(rnd()*100<c)qwin(q,x[2],x[5]);else qlose(q,x[3]);});})};};return true;};
var _ce8=cbEnd;cbEnd=function(){var c=S.cb,won=c&&c.ctx==='mq'&&c.e.hp<=0;_ce8();if(c&&c.ctx==='mq'){var q=(S.qs||[]).find(function(z){return z.id===c.q;});if(q){S.qs=S.qs.filter(function(z){return z.id!==q.id;});if(won)qwin(q,c.mu,0);else qlose(q,0);save();draw();}}};
var _mh=misHtml;misHtml=function(){var h=_mh(),qc=S.qc||{},ks=Object.keys(qc).filter(function(k){return qc[k]>0;});
 if(ks.length)h+='<p class="sd" style="margin:6px 0 2px"><b>Confiança de quem oferece missões</b></p>'+ks.map(function(k){var a=k.split(':'),n=gname(a[0],a[0]==='gov'?null:+a[1]);return n?srow('🤝',n,'Confiança '+qc[k]+' (oferece missões de nível '+(qtier(k)+1)+'). Sobe a cada missão cumprida e cai 1 ao falhar ou perder o prazo; a cada 2 pontos o nível sobe, até o 4.'):'';}).join('');return h;};
var _ra9=renderActs;renderActs=function(){_ra9();var b=$('cats'),n=qopen().length;if(b&&n&&typeof b.innerHTML==='string')b.innerHTML=b.innerHTML.replace('>Missões<','>🔔 Missões ('+n+')<');};
var _drF=draw;draw=function(){_drF();var ev=$('ev');if(!ev||!S.me||S.over||S.cb||pend)return;var o=qopen(),a=qact(),h='';
 if(o.length){var q=o.slice().sort(function(x,y){return x.exp-y.exp;})[0];h+='<div class="ev"><h2>📨 '+(o.length>1?o.length+' ofertas abertas':'Nova oferta')+'</h2><p>'+qn(q)+' para '+q.gn+': prêmio '+q.pay+'. '+(q.exp-S.week<=1?'Vence esta semana.':'Responda em '+Math.max(0,q.exp-S.week)+' semanas.')+'</p><button class="btn alt" onclick="setCat(\'Missões\')">Ver ofertas</button></div>';}
 var u=a.filter(function(q){return q.due-S.week<=2;});if(u.length)h+='<div class="ev"><h2>⏳ Missão perto do prazo</h2><p>'+u.map(function(q){return qn(q)+' para '+q.gn+' (em '+Math.max(0,q.due-S.week)+' sem.)';}).join('; ')+'.</p></div>';
 if(h)ev.innerHTML=h;};

/* ===== v10: emboscada nas escoltas, missões especiais em etapas e rival de missões ===== */
var BD=['Salteador da estrada','Bando de ladrões','Bandoleiro armado'],AMB=[.35,.6,.25];
MQ.hist={n:'Especial',d:'Uma missão especial em várias etapas.',o:[]};
function stg(q,i,sc){var S0=ST[q.sid],g=S0.s[i],m=S.me;return{x:S0.n+' ('+(i+1)+'/'+S0.s.length+')',d:g.d,o:g.o.map(function(x,xi){var c=qch(m,x[1]-((q.tr||2)-1)*3);return ob(x[0]+' ('+c+'% de chance'+(x[4]?', risco: -'+x[4]+' de saúde':'')+')',function(){var w=rnd()*100<c;sc+=w?x[2]:x[3];q.tg=q.tg||{};var tgk=STG[q.sid][i][xi];q.tg[tgk]=(q.tg[tgk]||0)+1;if(!w&&x[4])m.h=Math.max(1,m.h-x[4]);lg('Etapa '+(i+1)+': "'+x[0]+'" '+(w?'deu certo.':'não deu certo.'));if(i+1<S0.s.length)pend=stg(q,i+1,sc);else endStory(q,sc);});})};}
function endStory(q,sc){var S0=ST[q.sid];S.qs=S.qs.filter(function(z){return z.id!==q.id;});
 if(sc>=6){qwin(q,2,0);fa(3);S.qc[qk(q)]=(S.qc[qk(q)]||0)+1;lg(S0.e[0]+' (pontuação '+sc+'/9, final completo: prêmio dobrado e +1 de confiança extra).');}
 else if(sc>=3){qwin(q,1.2,0);lg(S0.e[1]+' (pontuação '+sc+'/9).');}else{qlose(q,10);lg(S0.e[2]+' (pontuação '+sc+'/9).');}}
NA.qdo=function(){var m=S.me,q=qact().find(function(x){return x.id===+$('pl').value;});if(!q){msg('Escolha uma missão ativa.');return false;}if(m.en<20){msg('Você precisa de 20 de fôlego.');return false;}m.en-=20;var T=MQ[q.t],tr=q.tr||0;
 if(q.t==='hist'){XP=function(){return stg(q,0,0);};return true;}
 XP=function(){return{x:qn(q)+' para '+q.gn,d:T.d+' Prêmio: '+q.pay+'. '+(q.t==='caca'?'Você vai enfrentar a criatura em combate. Como se prepara?':(q.t==='escolta'?'A estrada pode esconder bandidos. Qual caminho seguir?':'Como você vai agir?')),
  o:T.o.map(function(x,i){return[x,i];}).filter(function(z){return z[0][4]<=m.m;}).map(function(z){var x=z[0],i=z[1];
   if(q.t==='caca')return ob(x[0]+' (a criatura começa com '+Math.round(HF[i]*100)+'% da vida, prêmio ×'+x[2]+')',function(){q.oi=i;q.ol=x[0];foe('mq',[pk(HB),45+tr*10+ri(0,10),6+tr*2,11+tr*2,10]);var c=S.cb;c.ctx='mq';c.q=q.id;c.mu=x[2];c.e.hp=Math.max(1,Math.round(c.e.mhp*HF[i]));c.l.push('Você começa a caçada: '+x[0].toLowerCase()+'.');});
   if(q.t==='escolta'){var pa=Math.min(85,Math.round((AMB[i]+tr*.05)*100));return ob(x[0]+' (chance de emboscada '+pa+'%, prêmio ×'+x[2]+')',function(){q.oi=i;q.ol=x[0];if(x[4])lm(x[4]);
    if(rnd()*100<pa){foe('mq',[pk(BD),40+tr*10+ri(0,10),5+tr*2,10+tr*2,10]);var c=S.cb;c.ctx='mq';c.q=q.id;c.mu=x[2];if(i===2)c.e.hp=Math.max(1,Math.round(c.e.mhp*.7));c.l.push('Bandidos atacam a escolta!');}
    else{S.qs=S.qs.filter(function(y){return y.id!==q.id;});qwin(q,x[2],0);lg('A viagem foi tranquila.');}});}
   var c=qch(m,x[1]-tr*5),hu=x[3]+tr*4;return ob(x[0]+' ('+c+'% de chance, risco: -'+hu+' de saúde)',function(){q.oi=i;q.ol=x[0];S.qs=S.qs.filter(function(y){return y.id!==q.id;});if(x[4])lm(x[4]);if(rnd()*100<c)qwin(q,x[2],x[5]);else qlose(q,x[3]);});})};};return true;};
/* rival de missões */
function qriv(q){var r=S.rv?byId(S.rv):null;
 if(r&&!r.dead&&rnd()<.12){S.rvn=(S.rvn||0)+1;S.rc=S.rc||{};S.rc[qk(q)]=(S.rc[qk(q)]||0)+1;S.qc=S.qc||{};var cut=(S.qc[qk(q)]||0)>0;if(cut)S.qc[qk(q)]--;r.rel=Math.max(-100,r.rel-2);lg(r.n+', seu rival, aceitou antes de você: '+qdesc(q)+'.'+(cut?' A confiança de '+q.gn+' em você caiu.':''));return true;}
 if(rnd()<.03){var c=S.npcs.filter(function(p){return!p.dead&&p.age>=18&&(!r||p.id!==r.id);});if(c.length)lg(pk(c).n+' aceitou antes de você: '+qdesc(q)+'.');return true;}return false;}
var _qw=qwin;qwin=function(q,mu,ht){_qw(q,mu,ht);var r=S.rv?byId(S.rv):null;if(r&&!r.dead){S.rvw=(S.rvw||0)+1;if(rnd()<.3){r.rel=Math.max(-100,r.rel-3);}}};
var _tkG=tick;tick=function(){_tkG();var m=S.me;if(!m||S.over)return;var r=S.rv?byId(S.rv):null;
 if(!r||r.dead){if(S.week>=12&&rnd()<.3){var c=S.npcs.filter(function(p){return!p.dead&&p.age>=18&&!p.pf&&p.id!==S.lord;});if(c.length){var sm=c.filter(function(p){return p.job===m.job;});r=pk(sm.length?sm:c);S.rv=r.id;S.rvn=0;S.rvw=0;lg(r.n+' passou a disputar as mesmas missões que você.');}}}};
var _mh2=misHtml;misHtml=function(){var h=_mh2(),r=S.rv?byId(S.rv):null;if(r&&!r.dead)h+='<p class="sd" style="margin:6px 0 2px"><b>Rival de missões</b></p>'+srow('⚔️',r.n+' ('+r.job+')','Placar: você '+(S.rvw||0)+' × '+(S.rvn||0)+' ele. Cada oferta aberta tem 12% de chance por semana de ser tomada por ele, o que derruba 1 ponto da sua confiança com o mandante.');return h;};
