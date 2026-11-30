/* ===== v11a: raridades, dons genéticos, técnicas e passivas ocultas, recompensas de missão e cards ===== */
var RN=['','Comum','Incomum','Raro','Épico','Lendário'],TGN={f:'força',a:'astúcia',m:'misericórdia',g:'ganância'};
var FXL={dm:function(v){return'+'+Math.round(v*100)+'% de dano em combate';},df:function(v){return'-'+Math.round(v*100)+'% de dano recebido';},rd:function(v){return'+'+Math.round(v*100)+'% de dano à distância';},ob:function(v){return'+'+Math.round(v*100)+'% de dano de objetos do ambiente';},ev:function(v){return(v>=0?'+':'')+Math.round(v*100)+'% de esquiva';},bd:function(v){return'+'+Math.round(v*100)+'% de dano contra feras';},fire:function(v){return'+'+Math.round(v*100)+'% de dano de fogo';},sh:function(v){return'+'+Math.round(v*100)+'% de esquiva nas sombras';},gd:function(v){return(v>=0?'+':'')+v+' de renda por semana';},fm:function(v){return(v>=0?'+':'')+v+' de fama a cada 4 semanas';},rn:function(v){return'+'+v+' de energia por semana';}};
function fxTxt(f,s){var r=[];Object.keys(f||{}).forEach(function(k){if(FXL[k])r.push(FXL[k](Math.round(f[k]*(s||1)*100)/100));});return r;}
function rollG(sp){if(rnd()>=.06)return[];var pool=[];GID.concat(Object.keys(REG).filter(function(k){return REG[k].k==='gen'&&REG[k].sp&&REG[k].sp===sp;})).forEach(function(id){var w=REG[id].r===5?1:REG[id].r===4?2:5;for(var i=0;i<w;i++)pool.push(id);});return[pk(pool)];}
function cn(m,k){return(m.cn||{})[k]||0;}
function cnu(k){var m=S.me;m.cn=m.cn||{};m.cn[k]=(m.cn[k]||0)+1;}
function owns(id){var m=S.me,R=REG[id];if(!m||!R)return false;if(R.k==='tec')return!!(m.tc&&m.tc[id]);if(R.k==='hpa')return(m.hp||[]).indexOf(id)>=0;if(R.k==='gen')return(m.gn||[]).indexOf(id)>=0;if(R.k==='stt')return(m.sts||[]).some(function(x){return x.id===id&&(!x.exp||x.exp>S.week);});return(m.it||[]).some(function(x){return x.id===id;});}
var KL={gen:'DOM GENÉTICO',tec:'NOVA HABILIDADE ESPECIAL',hpa:'PASSIVA DESCOBERTA',itm:'NOVO ITEM',rel:'NOVA RELÍQUIA',stt:'NOVO STATUS'};
function rwCard(id,how){var R=REG[id],fx=[R.d].concat(fxTxt(R.fx));if(R.mv)fx.push((R.k==='rel'?'Poder único: ':'Poder de combate: ')+R.mv);if(R.ex)fx.push('Dura '+R.ex+' semanas.');return{t:KL[R.k],r:R.r,e:R.e,h:hh(R.n),n:R.n,s:RN[R.r]+(R.k==='tec'?' · evolui com o uso':''),fx:fx,how:how,rn:RN[R.r]};}
function give(id,how){var m=S.me,R=REG[id];if(!R||holds(id))return false;
 if(R.k==='tec'){m.tc=m.tc||{};m.tc[id]={u:0,w:S.week};}else if(R.k==='hpa'){(m.hp=m.hp||[]).push(id);}else if(R.k==='gen'){(m.gn=m.gn||[]).push(id);}
 else if(R.k==='stt'){(m.sts=m.sts||[]).push({id:id,how:how,exp:R.ex?S.week+R.ex:0,w:S.week});}else{(m.it=m.it||[]).push({id:id,how:how,w:S.week});}
 lg('Você ganhou: '+R.n+' ('+RN[R.r]+').');showCards([rwCard(id,how)]);return true;}
function tcl(id){var u=((S.me.tc||{})[id]||{}).u||0;return 1+(u>=12?1:0)+(u>=30?1:0);}
function tcUse(id){var m=S.me,t=m.tc&&m.tc[id];if(!t)return;var l0=tcl(id);t.u++;var l1=tcl(id);if(l1>l0){var R=REG[id];lg(R.n+' evoluiu para o nível '+l1+'.');showCards([{t:'HABILIDADE EVOLUIU',r:R.r,e:R.e,h:hh(R.n),n:R.n+' (nível '+l1+')',s:RN[R.r],fx:[R.d].concat(fxTxt(R.fx,1+.25*(l1-1))).concat(['Poder de combate: '+R.mv]),how:'Usada '+t.u+' vezes em combate.',rn:RN[R.r]}]);}}
function FXs(){var m=S.me,o={dm:0,df:0,rd:0,ob:0,ev:0,gd:0,fm:0,bd:0,fire:0,sh:0,rn:0};if(!m)return o;
 function add(f,s){Object.keys(f||{}).forEach(function(k){o[k]=(o[k]||0)+f[k]*(s||1);});}
 (m.gn||[]).forEach(function(id){if(REG[id])add(REG[id].fx);});Object.keys(m.tc||{}).forEach(function(id){if(REG[id])add(REG[id].fx,1+.25*(tcl(id)-1));});
 (m.hp||[]).forEach(function(id){if(REG[id])add(REG[id].fx);});(m.it||[]).forEach(function(x){if(REG[x.id])add(REG[x.id].fx);});(m.sts||[]).forEach(function(x){if(REG[x.id]&&(!x.exp||x.exp>S.week))add(REG[x.id].fx);});return o;}
var HU={sombra:function(m){return hp('somb')&&cn(m,'win')>=3;},metal:function(m){return ac(m,'work')>=12&&(m.job==='Ferreiro'||(m.biz||[]).some(function(b){return b.t==='Ferraria';}));},ponta:function(m){return cn(m,'rk')>=12;},ambi:function(m){return cn(m,'obj')>=10;},salto:function(m){return cn(m,'flee')>=3;},chama:function(m){return cn(m,'fire')>=5;},grito:function(m){return cn(m,'win')>=10;},facas:function(m){return cn(m,'thr')>=8;},raio:function(m){return lvl(1)>=3&&cn(m,'obj')>=5;},
 sfrio:function(m){return cn(m,'low')>=3;},cacaf:function(m){return cn(m,'beast')>=12;},mira:function(m){return cn(m,'rk')>=20;},maol:function(m){return cn(m,'thr')>=10;},sobr:function(m){return cn(m,'flee')>=5;},pirot:function(m){return cn(m,'fire')>=3;},lend:function(m){return cn(m,'win')>=40;},barg:function(m){return ac(m,'open')+ac(m,'manage')+ac(m,'sell')+ac(m,'sellg')+ac(m,'buyg')>=20;}};
function chkU(){var m=S.me;if(!m||!m.tr)return;Object.keys(HU).forEach(function(id){if(!holds(id)&&HU[id](m))give(id,'Desbloqueado: '+REG[id].src);});}
nextCard=function(){var ov=$("cardov");if(!cardQ.length){cardOpen=false;ov.style.display='none';ov.innerHTML='';return;}cardOpen=true;var c=cardQ.shift();ov.style.display='flex';
 ov.innerHTML='<div class="gcard r'+c.r+'"><div class="gtop">'+c.t+(c.rn?' · '+c.rn.toUpperCase():'')+'</div><div class="gicon"><div class="rays"></div>'+icon(c.e,c.h,96)+'</div><h3>'+c.n+'</h3><div class="gsub">'+c.s+'</div>'+(c.how?'<div class="ghow"><b>Como obtido:</b> '+c.how+'</div>':'')+'<div class="gfx">'+c.fx.map(function(x){return'<div>'+x+'</div>';}).join('')+'</div><button class="btn" onclick="nextCard()">'+(cardQ.length?'Próximo ('+cardQ.length+')':'Continuar')+'</button></div>';};
var _mkc=mkCard;mkCard=function(k){var c=_mkc(k),a=k.split(':'),ty=a[0];
 if(ty==='sk'){c.how='Chegou ao nível '+(+a[2]+1)+' de '+EN[+a[1]]+' (treino e prática).';c.rn='Comum';}
 else if(ty==='ps'){var r=PSR[a[1]];c.how=r?'Acumulou '+r[1]+' '+r[2]+'.':'Desbloqueada pelas suas ações.';c.rn='Incomum';}
 else if(ty==='ra'){c.r=5;c.rn='Lendário';c.how='Encontrado em expedição, missão ou comprado no mercado negro.';}
 else if(ty==='pet'){c.rn='Raro';c.how='Domesticado ao explorar ou comprado no mercado negro.';}
 else{c.rn='Raro';c.how='Caminho escolhido e aprendido com um mestre.';}return c;};
try{var _sty=document.createElement('style');_sty.textContent='.gcard.r5{--rc:#ffd34a}.ghow{margin:6px 0;padding:6px 8px;background:rgba(255,255,255,.07);border-radius:8px;font-size:.85rem;text-align:left}';(document.head||document.body).appendChild(_sty);}catch(e){}
/* genética */
var _mk11=mk;mk=function(a){var n=_mk11(a);n.gx=a>=2?1:0;n.gn=a>=2?rollG(n.sp):[];return n;};
function bornCards(m,how){(m.gn||[]).forEach(function(id){showCards([rwCard(id,how)]);if(id==='sombr')give('sombra','Dom de nascença: Sangue das Sombras.');if(id==='anao')give('metal','Dom de nascença: Forja no Sangue.');});}
var _ng11=newGame;newGame=function(){_ng11();var m=S.me;if(m){m.gn=rollG(m.sp);bornCards(m,'Nasceu com este dom (herança genética).');}};
var _succ11=succ;succ=function(id){var p=byId(id),o=S.me,g=p?(p.gn||[]).slice():[],nm=p?p.n:'',it=o?(o.it||[]).slice():[],fam=!!(p&&o&&(p.pf||o.sx===p.id));_succ11(id);var m=S.me;if(!p||!m||m.n!==nm)return;m.gn=g;if(fam&&it.length){m.it=it.map(function(x){return{id:x.id,how:x.how+' (herdado)',w:x.w};});lg('Os itens e relíquias de '+o.n+' passaram ao herdeiro.');}bornCards(m,'Herdou este dom de '+nm+' (herança genética).');};
var _qw11=qwin;qwin=function(q,mu,ht){_qw11(q,mu,ht);if(q.t==='media'||q.t==='escolta')cnu(q.t);var bn=(owns('merc')?.25:0)+(q.t==='escolta'&&owns('elmo')?.25:0);if(bn>0){var ex=Math.round(q.pay*mu*bn);S.me.m+=ex;lg('Bônus de relíquia na missão: +'+ex+'.');}if(q.t!=='hist'&&q.oi!==undefined&&MRW[q.t]){var id=MRW[q.t][q.oi],p=Math.min(70,25+(q.tr||0)*10+(mu>1?10:0));if(id&&rnd()*100<p)give(id,'Missão: '+qdesc(q)+', abordagem "'+q.ol+'".');}};
var _es11=endStory;endStory=function(q,sc){_es11(q,sc);if(sc>=3&&SR[q.sid]){var tg=q.tg||{},b='f';['f','a','m','g'].forEach(function(k){if((tg[k]||0)>(tg[b]||0))b=k;});var id=SR[q.sid][b];if(id)give(id,'Missão especial: '+ST[q.sid].n+', seu estilo foi '+TGN[b]+'.');}};
/* efeitos permanentes */
var _pdm11=pdm;pdm=function(){var c=S.cb,x=_pdm11()+FXs().dm;if(c){if(c.ctx==='duel'&&owns('duelo'))x+=.15;if(c.tm>0)x+=.35;if(c.eb)x+=c.eb;if(c.bs)x*=c.bs;if(!hum(c.e.n))x+=FXs().bd;}return x;};
var _tk11=tick;tick=function(){_tk11();var m=S.me;if(!m||!m.tr||S.over)return;
 S.npcs.forEach(function(p){if(p.gx)return;p.gx=1;var g=[],par=[];if(p.pa)par=p.pa.map(byId);else if(p.pf)par=[{gn:m.gn},m.sx&&m.sx!=='me'?byId(m.sx):null];
  if(p.pa||p.pf){par.forEach(function(q){((q&&q.gn)||[]).forEach(function(id){if(g.indexOf(id)<0&&rnd()<.4)g.push(id);});});if(!g.length&&rnd()<.02)g=rollG(p.sp);}else g=rollG(p.sp);p.gn=g;});
 var F=FXs();if(F.gd)m.m=Math.max(0,m.m+F.gd);if(F.rn)m.en=Math.min(100,m.en+F.rn);if(F.fm&&S.week%4===0)fa(F.fm);
 if(m.sts&&m.sts.length){m.sts=m.sts.filter(function(x){if(x.exp&&x.exp<=S.week){lg('O status '+REG[x.id].n+' acabou.');return false;}return true;});}chkU();};
/* abas Técnicas e Itens */
function rrow(R,how,extra){return srow(R.e,R.n+' · '+RN[R.r],R.d+(fxTxt(R.fx).length?'<br>'+fxTxt(R.fx).join('. ')+'.':'')+(R.k==='rel'&&R.mv?'<br><b>Poder único:</b> '+R.mv:'')+(extra||'')+(how?'<br><i>'+how+'</i>':''));}
function tecHtml(){var m=S.me,o='<h4>Dons genéticos</h4>',gn=m.gn||[],tc=m.tc||{},hp2=m.hp||[],all=Object.keys(REG);
 o+=gn.length?gn.map(function(id){return rrow(REG[id],REG[id].src);}).join(''):'<p class="sd">Você nasceu sem dons raros. Só uma em cada dezesseis pessoas ou menos nasce com um.</p>';
 o+='<h4>Técnicas especiais</h4>';Object.keys(tc).forEach(function(id){var R=REG[id],l=tcl(id);o+=srow(R.e,R.n+' · '+RN[R.r]+' · nível '+l+'/3',R.d+'<br>'+fxTxt(R.fx,1+.25*(l-1)).join('. ')+'.<br>Combate: '+R.mv+'<br>Usos: '+tc[id].u+(l<3?' (próximo nível com '+(l===1?12:30)+').':' (nível máximo).'));});
 var nt1=all.filter(function(k){return REG[k].k==='tec';}).length-Object.keys(tc).length;o+=nt1>0?srow('','Técnicas ocultas',nt1+' ainda por descobrir. Elas surgem do que você faz.',1):'';
 o+='<h4>Passivas ocultas</h4>';hp2.forEach(function(id){o+=rrow(REG[id],REG[id].src);});var np=all.filter(function(k){return REG[k].k==='hpa';}).length-hp2.length;o+=np>0?srow('','Passivas ocultas',np+' ainda por descobrir. Elas surgem do que você faz.',1):'';return o;}
function itnHtml(){var m=S.me,o='<h4>Itens e relíquias</h4>',it=m.it||[],st=(m.sts||[]).filter(function(x){return!x.exp||x.exp>S.week;});
 o+=it.length?it.map(function(x){var R=REG[x.id];return rrow(R,x.how);}).join(''):'<p class="sd">Nenhum item de missão ainda. Cada abordagem escolhida nas missões pode render uma recompensa diferente.</p>';
 var nu=Object.keys(REG).filter(function(k){return REG[k].uq&&!owns(k);}).length;if(nu)o+=srow('','Relíquias únicas ocultas',nu+' ainda por descobrir. Cada uma exige um feito diferente.',1);o+='<h4>Status únicos</h4>';o+=st.length?st.map(function(x){var R=REG[x.id];return rrow(R,x.how,x.exp?' Acaba em '+(x.exp-S.week)+' semanas.':'');}).join(''):'<p class="sd">Nenhum status ativo.</p>';return o;}
var _stT=stat;stat=function(){_stT();var b=$('stabs'),e=$('stat');if(!b||!e||!S.me||!S.me.tr)return;b.insertAdjacentHTML('beforeend','<button class="btn '+(stab==='tec'?'':'alt')+'" onclick="stTab(\'tec\')">Técnicas</button><button class="btn '+(stab==='itn'?'':'alt')+'" onclick="stTab(\'itn\')">Itens</button>');if(stab==='tec')e.innerHTML=tecHtml();else if(stab==='itn')e.innerHTML=itnHtml();};


function wuc(w){return((S.me.wu||{})[w])||0;}
[['corte','Espada'],['estoc','Lança'],['rachar','Machado'],['perfur','Arco'],['traic','Adaga'],['sismo','Maça'],['resso','Cajado']].forEach(function(a){HU[a[0]]=function(m){return wuc(a[1])>=40;};});
[['ondaki',0],['escarc',1],['sopro',2],['furia',3]].forEach(function(a){HU[a[0]]=function(m){return lvl(a[1])>=4&&cn(m,'win')>=8;};});
HU.manto=function(m){return hp('somb')&&cn(m,'stp')>=15;};HU.botas=function(m){return cn(m,'flee')>=8&&owns('salto');};HU.escudo=function(m){return cn(m,'rgwin')>=5;};HU.carr=function(m){return(m.kh||0)>=25;};
HU.merc=function(m){return(m.biz||[]).length>=4&&m.m>=600;};HU.tempest=function(m){return((m.tc||{}).raio||{}).u>=25;};HU.magma=function(m){return cn(m,'fire')>=20;};HU.lant=function(m){return(m.hp||[]).length>=4;};
HU.fenix=function(m){return cn(m,'def')>=3&&cn(m,'win')>=15;};HU.calice=function(m){return cn(m,'media')>=8;};HU.duelo=function(m){return cn(m,'duelw')>=5;};HU.elmo=function(m){return cn(m,'escolta')>=10;};HU.bussrei=function(m){return ac(m,'travel')+ac(m,'seek')>=25;};
var _tk12=tick;tick=function(){_tk12();var m=S.me;if(!m||!m.tr||S.over)return;
 if(owns('manto')&&m.ht>0&&S.week%4===0){m.ht--;lg('O Manto da Invisibilidade apaga seu rastro: procurado -1.');}
 if(owns('calice')){var cc=S.npcs.filter(function(p){return!p.dead&&p.age>=16;});for(var i=0;i<3&&cc.length;i++){var p=pk(cc);p.rel=Math.min(100,p.rel+1);}}};
var _s12=step;step=function(){var a=$('act').value,w0=S.week;_s12();if(S.week>w0&&owns('bussrei')&&(a==='travel'||a==='seek'||a==='explore')){var m=S.me;m.m+=15;m.k+=1;lg('A Bússola do Rei Perdido aponta um achado: +15 e +1 de conhecimento.');draw();}};
