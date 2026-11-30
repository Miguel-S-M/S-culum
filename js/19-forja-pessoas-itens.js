/* ===== v13a: materiais, consumíveis, forja, durabilidade, conjuntos, relíquias do mundo e olhar sobre as pessoas ===== */
REG.fenix.src='Derrotar uma Fênix (a pena cai dela), fazer amizade com uma Fênix (domesticar) ou completar a missão lendária O Ninho da Fênix.';REG.fenix.nr=1;
delete HU.fenix;
function addMat(id,n,from){var m=S.me;m.mt=m.mt||{};m.mt[id]=(m.mt[id]||0)+n;m.cn=m.cn||{};m.cn.mat=(m.cn.mat||0)+n;lg('Material obtido: '+n+'× '+MATS[id][0]+(from?' ('+from+')':'')+'.');}
function dropMat(nm){var d=DROP[nm],m=S.me;if(nm==='Dragão')cnu('dragkill');if(nm==='Fênix'){cnu('fenixkill');if(!holds('fenix'))give('fenix','Dropou da Fênix que você derrotou.');}
 if(d&&rnd()<d[3]){var n=ri(d[1],d[2]);if(owns('cacad'))n=Math.ceil(n*1.5);addMat(d[0],n,'de '+nm);}}
function stockPot(t,s,nm){var m=S.me,id={h:'pcura',e:'pener',a:'pant',f:'pfur',v:'pvis'}[t],x;m.cs=m.cs||{};x=m.cs[id]||(m.cs[id]={n:0,q:s});x.q=(x.q*x.n+s)/(x.n+1);x.n++;lg('Você guardou '+nm+' para batalha (pureza '+Math.round(s*100)+'%).');}
function holds(id){var m=S.me,R=REG[id];if(!m||!R)return false;if(R.k==='tec')return!!(m.tc&&m.tc[id]);if(R.k==='hpa')return(m.hp||[]).indexOf(id)>=0;if(R.k==='gen')return(m.gn||[]).indexOf(id)>=0;if(R.k==='stt')return(m.sts||[]).some(function(x){return x.id===id&&(!x.exp||x.exp>S.week);});if(R.k==='crf')return(m.cr||[]).some(function(x){return x.id===id;});return(m.it||[]).some(function(x){return x.id===id;});}
owns=function(id){var R=REG[id];if(!holds(id))return false;if(R&&R.k==='rel'){var x=(S.me.it||[]).find(function(y){return y.id===id;});return x.d===undefined||x.d>0;}return true;};
FXs=function(){var m=S.me,o={dm:0,df:0,rd:0,ob:0,ev:0,gd:0,fm:0,bd:0,fire:0,sh:0,rn:0};if(!m)return o;
 function add(f,s){Object.keys(f||{}).forEach(function(k){o[k]=(o[k]||0)+f[k]*(s||1);});}
 (m.gn||[]).forEach(function(id){if(REG[id])add(REG[id].fx);});Object.keys(m.tc||{}).forEach(function(id){if(REG[id])add(REG[id].fx,1+.25*(tcl(id)-1));});
 (m.hp||[]).forEach(function(id){if(REG[id])add(REG[id].fx);});(m.it||[]).forEach(function(x){if(REG[x.id]&&(x.d===undefined||x.d>0))add(REG[x.id].fx,1+.25*((x.lv||1)-1));});
 (m.sts||[]).forEach(function(x){if(REG[x.id]&&(!x.exp||x.exp>S.week))add(REG[x.id].fx);});(m.cr||[]).forEach(function(x){if(REG[x.id])add(REG[x.id].fx);});
 SETS.forEach(function(st){var n=st.p.filter(function(id){return owns(id);}).length;st.b.forEach(function(b){if(n>=b[0])add(b[1]);});});return o;};
function wear(){var m=S.me;(m.it||[]).forEach(function(x){var R=REG[x.id];if(!R||R.k!=='rel'||R.nr)return;if(x.d===undefined)x.d=100;if(x.d>0){x.d=Math.max(0,x.d-ri(2,5));if(x.d===0)lg('A relíquia '+R.n+' quebrou! Conserte-a na Forja.');}});}
function forgeOk(m){return owns('metal')||m.job==='Ferreiro'||m.job==='Artesão'||(m.biz||[]).some(function(b){return b.t==='Ferraria';});}
function fq(x){return owns('forja')?Math.ceil(x*.7):x;}
function matTxt(mat){return Object.keys(mat).map(function(k){return fq(mat[k])+'× '+MATS[k][0];}).join(', ');}
function hasMat(mat){var m=S.me;return Object.keys(mat).every(function(k){return((m.mt||{})[k]||0)>=fq(mat[k]);});}
function spendMat(mat){var m=S.me;Object.keys(mat).forEach(function(k){m.mt[k]-=fq(mat[k]);});}
CT.push('Forja');
[{v:'fcraft',c:'Forja',n:'Forjar item com materiais de criaturas',d:'Cada item tem uma habilidade de combate e uma passiva própria. Exige Metalurgia, ofício de ferreiro ou artesão, ou uma ferraria. Escolha abaixo.'},
 {v:'frep',c:'Forja',n:'Consertar relíquia',d:'Restaura a durabilidade de uma relíquia quebrada ou gasta. A Pena da Fênix não pode ser consertada. Escolha abaixo.'},
 {v:'fup',c:'Forja',n:'Aprimorar relíquia',d:'Sobe a relíquia até o nível 3: +25% nos efeitos numéricos por nível. Escolha abaixo.'},
 {v:'fbomb',c:'Forja',n:'Fabricar bombas',d:'Produz 2 bombas para usar em combate. Escolha abaixo.'}].forEach(function(a){ACTS.push(a);});
FREE.fcraft=FREE.frep=FREE.fup=FREE.fbomb=1;AV.fcraft=AV.frep=AV.fup=AV.fbomb=function(m){return forgeOk(m);};
function relRep(){return(S.me.it||[]).filter(function(x){return REG[x.id]&&REG[x.id].k==='rel'&&!REG[x.id].nr;});}
var _ra13=renderActs;renderActs=function(){_ra13();var cur=$('act').value,pl=$('pl'),m=S.me,h=null;
 if(cur==='fcraft')h=Object.keys(REG).filter(function(k){return REG[k].k==='crf';}).map(function(k){var R=REG[k];return'<option value="'+k+'">'+R.n+' ('+RN[R.r]+'): '+matTxt(R.mat)+' e '+fq(R.gold)+' de ouro'+(holds(k)?' (já forjado)':'')+'</option>';}).join('');
 else if(cur==='frep')h=relRep().map(function(x){var d=x.d===undefined?100:x.d;return'<option value="'+x.id+'">'+REG[x.id].n+': durabilidade '+d+'% (custa '+fq(30*REG[x.id].r)+' de ouro e '+fq(REG[x.id].r)+'× Minério de Ferro)</option>';}).join('')||'<option value="">(nenhuma relíquia consertável)</option>';
 else if(cur==='fup')h=relRep().filter(function(x){return(x.lv||1)<3;}).map(function(x){var lv=x.lv||1;return'<option value="'+x.id+'">'+REG[x.id].n+': nível '+lv+' para '+(lv+1)+' (custa '+fq(100*lv)+' de ouro e '+fq(4*lv)+'× Minério de Ferro)</option>';}).join('')||'<option value="">(nenhuma relíquia para aprimorar)</option>';
 else if(cur==='fbomb')h=Object.keys(BOMB).map(function(k){return'<option value="'+k+'">'+CSM[k][0]+' ×2: '+matTxt(BOMB[k].mat)+' e '+fq(BOMB[k].gold)+' de ouro</option>';}).join('');
 if(h===null)return;var old=pl.value;pl.innerHTML=h;if(old&&pl.querySelector('option[value="'+old+'"]'))pl.value=old;pl.style.display='block';pl.dataset.k='';};
NA.fcraft=function(){var m=S.me,id=$('pl').value,R=REG[id];if(!R||R.k!=='crf'){msg('Escolha um item.');return false;}if(!forgeOk(m)){msg('Exige Metalurgia, ofício de ferreiro ou artesão, ou uma ferraria.');return false;}if(holds(id)){msg('Você já forjou este item.');return false;}if(!hasMat(R.mat)){msg('Faltam materiais: '+matTxt(R.mat)+'.');return false;}if(m.m<fq(R.gold)){msg('Custa '+fq(R.gold)+' de ouro.');return false;}
 var tx=matTxt(R.mat);spendMat(R.mat);m.m-=fq(R.gold);(m.cr=m.cr||[]).push({id:id,how:'Forjado por você com '+tx+'.',w:S.week});cnu('craft');lg('Você forjou: '+R.n+'.');showCards([rwCard(id,'Forjado por você com '+tx+'.')]);return true;};
NA.frep=function(){var m=S.me,id=$('pl').value,x=(m.it||[]).find(function(y){return y.id===id;}),R=REG[id];if(!x||!R||R.nr){msg('Escolha uma relíquia consertável.');return false;}if(!forgeOk(m)){msg('Exige Metalurgia, ofício de ferreiro ou artesão, ou uma ferraria.');return false;}if((x.d===undefined?100:x.d)>=100){msg('Esta relíquia está perfeita.');return false;}
 var mat={ferro:R.r},g=fq(30*R.r);if(!hasMat(mat)||m.m<g){msg('Custa '+g+' de ouro e '+fq(R.r)+'× Minério de Ferro.');return false;}spendMat(mat);m.m-=g;x.d=100;cnu('rep');lg('Você consertou '+R.n+': durabilidade 100%.');return true;};
NA.fup=function(){var m=S.me,id=$('pl').value,x=(m.it||[]).find(function(y){return y.id===id;}),R=REG[id];if(!x||!R||R.k!=='rel'||R.nr){msg('Escolha uma relíquia.');return false;}if(!forgeOk(m)){msg('Exige Metalurgia, ofício de ferreiro ou artesão, ou uma ferraria.');return false;}var lv=x.lv||1;if(lv>=3){msg('Esta relíquia já está no nível máximo.');return false;}
 var mat={ferro:4*lv},g=fq(100*lv);if(!hasMat(mat)||m.m<g){msg('Custa '+g+' de ouro e '+fq(4*lv)+'× Minério de Ferro.');return false;}spendMat(mat);m.m-=g;x.lv=lv+1;lg('Você aprimorou '+R.n+' para o nível '+x.lv+': +25% nos efeitos numéricos.');return true;};
NA.fbomb=function(){var m=S.me,id=$('pl').value,B=BOMB[id];if(!B){msg('Escolha uma bomba.');return false;}if(!forgeOk(m)){msg('Exige Metalurgia, ofício de ferreiro ou artesão, ou uma ferraria.');return false;}if(!hasMat(B.mat)||m.m<fq(B.gold)){msg('Custa '+matTxt(B.mat)+' e '+fq(B.gold)+' de ouro.');return false;}spendMat(B.mat);m.m-=fq(B.gold);m.cs=m.cs||{};var x=m.cs[id]||(m.cs[id]={n:0,q:.6});x.n+=2;lg('Você fabricou 2× '+CSM[id][0]+'.');return true;};
/* conquistas */
HU.olho=function(m){return S.npcs.filter(function(p){return!p.dead&&p.rel>=60;}).length>=8&&(m.fm||0)>=40;};HU.govr=function(m){return cn(m,'lordw')>=52;};HU.fund=function(m){return(m.ins||[]).some(function(i){return i&&i.lv>=2;});};HU.capit=function(m){return(m.hr||0)>=6;};HU.reirel=function(m){return!!(S.rk&&S.rk.on);};HU.peq=function(m){return wardsL().length>=3;};
HU.alqu=function(m){return cn(m,'pot')>=15;};HU.forja=function(m){return cn(m,'craft')+cn(m,'rep')>=5;};HU.dom=function(m){return(m.pets||[]).length>=2;};HU.cacad=function(m){return cn(m,'dragkill')>=1;};
HU.alqm=function(m){return cn(m,'pot')>=8;};HU.forjm=function(m){return cn(m,'craft')+cn(m,'rep')>=2;};HU.domad=function(m){return(m.pets||[]).length>=1;};HU.matf=function(m){return cn(m,'mat')>=20;};HU.bombp=function(m){return cn(m,'bomb')>=5;};HU.veter=function(m){return cn(m,'win')>=100;};HU.teimo=function(m){return cn(m,'def')>=5;};
HU.contat=function(m){return S.npcs.filter(function(p){return!p.dead&&p.rel>=60;}).length>=5;};
var _tk13=tick;tick=function(){_tk13();var m=S.me;if(!m||!m.tr||S.over)return;
 if(S.lord==='me'){cnu('lordw');if(owns('govr')){var f=S.npcs.filter(function(p){return!p.dead&&p.rel>=30;}).length;m.m+=Math.floor(f/10)*10;}}
 if(owns('fund'))(m.ins||[]).forEach(function(i){if(i)i.rep+=2;});
 if(owns('capit')&&S.week%4===0){var H=W().fh[m.hm];if(H)H.r+=1;}
 if(owns('peq'))m.m+=Math.min(10,2*wardsL().filter(function(p){return p.age>=18;}).length);
 (m.pets||[]).forEach(function(p){if(PETMAT[p]&&rnd()<.04)addMat(PETMAT[p],1,'deixado pelo seu '+p);});
 if((m.pets||[]).indexOf('Fênix')>=0&&!m.fxb){m.fxb=1;if(!holds('fenix'))give('fenix','Fez amizade com uma Fênix: ela deixou uma pena.');else addMat('cinza',2,'presente da Fênix');}
 if(S.week%4===0&&(m.fm||0)>=30&&!m.nest&&rnd()<.2){m.nest=1;S.qid=(S.qid||0)+1;S.qs=S.qs||[];S.qs.push({id:S.qid,t:'hist',sid:3,g:'gov',gn:'o Oráculo das Cinzas',gi:null,pay:150,exp:S.week+8,du:12,st:0,tr:2,key:'gov:g'});lg('Missão lendária: o Oráculo das Cinzas fala de um ninho de Fênix num vulcão distante.');}};
ST.push({n:'O Ninho da Fênix',s:[
 {d:'Lendas dizem que uma Fênix faz ninho num vulcão distante. Como se preparar para a subida?',o:[['Estudar as lendas com os sábios',85,2,1,0],['Contratar guias locais',75,2,0,3],['Subir às pressas, sem preparo',50,3,0,14]]},
 {d:'O calor é insuportável e rochas bloqueiam o caminho.',o:[['Abrir passagem com paciência',70,2,1,6],['Usar a força bruta',55,3,0,12],['Procurar outro caminho',80,1,0,0]]},
 {d:'Você chega ao ninho. A Fênix observa em silêncio.',o:[['Oferecer comida e respeito',75,3,1,0],['Cantar para acalmá-la',60,3,0,4],['Tentar roubar uma pena',40,1,0,18]]}],
 e:['A Fênix lhe confiou uma de suas penas.','A Fênix o tolerou e deixou algumas cinzas.','A Fênix o expulsou do vulcão.']});
STG.push([['m','a','f'],['m','f','a'],['m','a','g']]);SR.push(null);
var _es13=endStory;endStory=function(q,sc){_es13(q,sc);if(q.sid===3){if(sc>=6){if(!give('fenix','Missão lendária: O Ninho da Fênix.'))addMat('cinza',3,'do ninho');}else if(sc>=3)addMat('cinza',3,'do ninho');}};
/* sexo e olhar sobre as pessoas */
var FAMJ=['Mago','Guarda','Artista Marcial','Curandeiro','Ferreiro'];
function sexOf(p){if(!p.sex)p.sex=((p.id*7+(p.hue||0))%2)?'Feminino':'Masculino';return p.sex;}
function npcAb(p){var E4=['fogo','gelo','raio','arcano'],W4=['Espada','Lança','Machado','Arco'],J={'Mago':['Magia de '+E4[(p.hue||0)%4],'Escudo arcano'],'Guarda':['Combate com '+W4[p.id%4],'Voz de comando'],'Artista Marcial':['Técnicas de Ki','Golpes de punho'],'Curandeiro':['Cura','Preparo de poções'],'Ferreiro':['Metalurgia','Forja de armas'],'Sacerdote':['Bênçãos','Exorcismo'],'Estudioso':['Alquimia','Línguas antigas'],'Agricultor':['Domar animais','Plantio'],'Pescador':['Pesca','Leitura das marés'],'Artesão':['Artesanato fino','Reparos'],'Comerciante':['Barganha','Contas rápidas'],'Avaliador':['Avaliar relíquias','Detectar fraudes'],'Mensageiro':['Corrida','Rotas secretas']};return J[p.job]||['Nenhum ofício definido'];}
function nThought(p){var t=p.t||[50,50,50,50],mx=0;t.forEach(function(v,i){if(v>t[mx])mx=i;});var b=['Sonha em subir na vida e calcula cada passo.','Procura uma boa briga para provar seu valor.','Pensa nos amigos e na família antes de tudo.','Quer descobrir o que existe além da vila.'][mx];return b+(p.rel>=50?' Confia em você.':p.rel>=20?' Gosta de você.':p.rel<=-60?' Guarda rancor de você.':p.rel<=-30?' Desconfia de você.':' Ainda não formou opinião sobre você.');}
function npcX(n){var ol=owns('olho'),fam=FAMJ.indexOf(n.job)>=0,amigo=n.rel>=60,ab=npcAb(n),h='<div class="kv"><span>Sexo</span><span>'+sexOf(n)+'</span></div>';
 if(fam||amigo||ol){h+='<div class="kv"><span>Habilidades</span><span>'+ab.join(', ')+(fam&&!amigo&&!ol?' (famoso por isso)':'')+'</span></div>';}else h+='<div class="kv"><span>Habilidades</span><span>desconhecidas (conviva mais para descobrir)</span></div>';
 if(amigo||ol){var gn=(n.gn||[]).map(function(id){return REG[id].n;});h+='<div class="kv"><span>Dons de nascença</span><span>'+(gn.join(', ')||'nenhum')+'</span></div>';}
 if(ol){h+='<div class="kv"><span>Status (Olho que Tudo Vê)</span><span>'+n.age+' anos, posses '+n.w+', '+nsit(n)+'</span></div><div class="kv"><span>Pensamentos</span><span>'+nThought(n)+'</span></div><div class="kv"><span>O que acha de você</span><span>'+af(n.rel)+' ('+n.rel+')'+((n.mem||[]).length?'. Lembra: '+n.mem[n.mem.length-1]:'')+'</span></div>';}
 return h;}
var _dr13=draw;draw=function(){_dr13();var n=S.sel?byId(S.sel):null,el=$('npc');if(n&&el&&S.me&&S.me.tr)el.insertAdjacentHTML('beforeend',npcX(n));};
/* aba Itens */
itnHtml=function(){var m=S.me,o='<h4>Itens e relíquias</h4>',it=m.it||[],st=(m.sts||[]).filter(function(x){return!x.exp||x.exp>S.week;});
 o+=it.length?it.map(function(x){var R=REG[x.id],d=x.d===undefined?100:x.d,ex=R.k==='rel'?(R.nr?' Não pode ser consertada.':' Durabilidade: '+d+'%'+(d<=0?' (QUEBRADA: efeitos desligados)':'')+'. Nível '+(x.lv||1)+'/3.'):'';return rrow(R,x.how,ex);}).join(''):'<p class="sd">Nenhum item de missão ainda. Cada abordagem escolhida nas missões pode render uma recompensa diferente.</p>';
 var nu=Object.keys(REG).filter(function(k){return REG[k].uq&&!holds(k);}).length;if(nu)o+=srow('','Relíquias únicas ocultas',nu+' ainda por descobrir. Cada uma exige um feito diferente.',1);
 o+='<h4>Itens forjados</h4>';o+=(m.cr||[]).length?m.cr.map(function(x){return rrow(REG[x.id],x.how);}).join(''):'<p class="sd">Nenhum. Derrote criaturas para ganhar materiais e use a Forja.</p>';
 var mt=Object.keys(m.mt||{}).filter(function(k){return m.mt[k]>0;});o+='<h4>Materiais</h4>'+(mt.length?mt.map(function(k){return srow(MATS[k][1],MATS[k][0],'Quantidade: '+m.mt[k]+'.');}).join(''):'<p class="sd">Nenhum material.</p>');
 var cs=Object.keys(m.cs||{}).filter(function(k){return m.cs[k].n>0;});o+='<h4>Consumíveis de batalha</h4>'+(cs.length?cs.map(function(k){return srow(CSM[k][1],CSM[k][0]+' ×'+m.cs[k].n,CSM[k][3]+(m.cs[k].q?' Pureza média: '+Math.round(m.cs[k].q*100)+'%.':''));}).join(''):'<p class="sd">Nenhum. Crie poções (opção Guardar para batalha) ou fabrique bombas na Forja.</p>');
 var sl=SETS.filter(function(s2){return s2.p.some(function(id){return holds(id);});});if(sl.length){o+='<h4>Conjuntos</h4>';sl.forEach(function(s2){var n=s2.p.filter(function(id){return owns(id);}).length;o+=srow('🧩',s2.n+': '+n+'/'+s2.p.length,s2.b.map(function(b){return b[0]+' peças: '+fxTxt(b[1]).join(', ');}).join(' | '));});}
 o+='<h4>Status únicos</h4>';o+=st.length?st.map(function(x){var R=REG[x.id];return rrow(R,x.how,x.exp?' Acaba em '+(x.exp-S.week)+' semanas.':'');}).join(''):'<p class="sd">Nenhum status ativo.</p>';return o;};
/* minigame de poções: terceira opção */
