/* ===== v15a: classe Metamorfo =====
   Estado, acesso, formas, aquisição (derrotar, devorar, mercado negro, vínculo), feralização,
   fusão, quimeras, ações da classe e interface. Transformações e habilidades em combate ficam
   em js/24-metamorfo-combate.js. Tabelas em data/metamorfo-dados.js.

   Estado novo (opcional em saves antigos): S.me.mm = {xp, lv, fer (feralização 0-100), fm {forma: domínio 1-3},
   carc {forma: carcaças}, bond {animal: vínculo}, cur (transformação atual) , qm (quimeras guardadas),
   cf (formas únicas criadas por fusão), lost (semanas de feralização total)}; S.me.mmr = semana em que recusou o chamado. */

REG.metamorfo={k:'hpa',n:'Dom do Metamorfo',r:5,e:'🐺',d:'Você aprendeu a vestir o corpo de outros seres. Mas quanto mais tempo passa como besta, menos humano permanece.',fx:{},src:'Atingir o nível máximo (5) em Energia Espiritual e em Energia Vital.'};
FXL.rg=function(v){return'+'+(Math.round(v*10)/10)+' de saúde por turno de combate';};

/* --- utilidades --- */
function mmM(){var m=S&&S.me;return m&&m.mm?m.mm:null;}
function mmF(id){var M=mmM();return MMF[id]||(M&&M.cf&&M.cf[id])||null;}
function mmFormas(){var M=mmM();return Object.keys(MMF).concat(M?Object.keys(M.cf):[]);}
function mmLv(xp){var l=1;MMXP.forEach(function(x,i){if(xp>=x)l=i+1;});return l;}
function mmFxTxt(fx){return Object.keys(fx).map(function(k){return FXL[k]?FXL[k](fx[k]):null;}).filter(Boolean);}
function mmMatch(nm){var ks=Object.keys(MMF);for(var i=0;i<ks.length;i++){if(new RegExp(MMF[ks[i]].rx).test(nm))return ks[i];}return null;}
function mmEstado(){var M=mmM(),n=MMFER[0][1];if(!M)return n;MMFER.forEach(function(x){if(M.fer>=x[0])n=x[1];});return n;}
function mmXp(n){var M=mmM();if(!M)return;var l0=M.lv;M.xp+=n;M.lv=mmLv(M.xp);
  if(M.lv>l0){M.spp=(M.spp||0)+2*(M.lv-l0);lg('🐺 Nível de Metamorfo '+M.lv+': '+MMLN[M.lv-1]+'. Liberou: '+MMLIB[M.lv-1]+'.');
    showCards([{t:'NÍVEL DE METAMORFO',r:Math.min(5,M.lv),e:'🐺',h:hh(MMLN[M.lv-1]),n:MMLN[M.lv-1],s:'Nível '+M.lv+' de 5',fx:[MMLIB[M.lv-1]],how:'Experiência de classe: '+M.xp+'.',rn:RN[Math.min(5,M.lv)]}]);}}

/* --- despertar da classe --- */
function mmPode(){return lvl(2)>=5&&lvl(3)>=5;}
/* o que falta, por energia: treino, conhecimento ou uma fonte de energia (nível 4 e 5 exigem fonte) */
function mmFalta(i){var m=S.me,f=[];if(Math.floor(m.tr[i]/15)<5)f.push('treino ('+m.tr[i]+' de 75)');if(1+Math.floor(m.k/8)<5)f.push('conhecimento ('+m.k+' de 32)');if(!src(i))f.push('uma fonte desta energia (despertar da energia ou um aspecto no nível 3)');return f;}
function mmProgresso(){var m=S&&S.me;if(!m||!m.tr||m.mm)return'';if(Math.max(lvl(2),lvl(3))<3&&Math.max(m.tr[2],m.tr[3])<45)return'';
  var h='<h2>🐺 Caminho do Metamorfo</h2><div class="kv"><span>Energia Espiritual</span><span>nível '+lvl(2)+' de 5</span></div><div class="kv"><span>Energia Vital</span><span>nível '+lvl(3)+' de 5</span></div>';
  if(mmPode())return h+'<div class="kv"><span>Situação</span><span>pronto: use a ação Despertar o Metamorfo (categoria Metamorfo)</span></div>';
  [2,3].forEach(function(i){if(lvl(i)<5){var f=mmFalta(i);if(f.length)h+='<div class="kv"><span>Falta em '+EN[i]+'</span><span>'+f.join('; ')+'</span></div>';}});return h;}
function mmDespertar(){var m=S.me;
  return{x:'🐺 O Chamado da Besta',d:'Suas energias espiritual e vital chegaram ao ápice e passaram a ressoar juntas. Você sente a pele pedir outras formas: lobo, águia, dragão. Quem segue esse chamado aprende a vestir os animais que derrota ou devora, mas corre o risco de esquecer o próprio rosto. Aceitar?',
   o:[ob('Aceitar o chamado: tornar-me Metamorfo',function(){mmAceitar();}),ob('Recusar por enquanto',function(){m.mmr=S.week+1;lg('Recusou o chamado da besta por enquanto.');})]};}
function mmAceitar(){var m=S.me;m.mm={xp:0,lv:1,fer:0,fm:{},carc:{},bond:{},cur:null,qm:[],cf:{},lost:0,ses:0,uses:0,ev:{},am:{},or:{},rg:{},hv:{},in:{},sp:[],spp:1,dc:{ts:{},sn:{},lend:{}},wv:{},cs:{k:'',w:0},t0:S.week};
  (m.pets||[]).forEach(function(p){m.mm.bond[p]=6;});give('metamorfo','Energia Espiritual e Vital no nível máximo.');lg('Você é um Metamorfo. Derrote ou devore animais para aprender suas formas.');}

/* --- aquisição de formas --- */
function mmAprender(id,how,ms,via){var M=mmM(),F=mmF(id),old=M&&M.fm[id]||0;ms=ms||1;if(!M||!F||ms<=old)return false;M.fm[id]=ms;
  if(!old){M.or=M.or||{};M.or[id]=(via==='devorado'&&M.mkt&&M.mkt[id])?'mercado negro':via||(/Derrotou/.test(how)?'derrotado':/Devorou/.test(how)?'devorado':/nculo|Comunh/.test(how)?'vínculo':/Fusão/.test(how)?'fusão':'outro');mmXp(10);lg(F.e+' Nova forma: '+F.n+'.');
    showCards([{t:'NOVA FORMA',r:F.t,e:F.e,h:hh(F.n),n:'Forma de '+F.n,s:'Transformação',fx:mmFxTxt(F.fx),how:how,rn:RN[F.t]}]);}
  else{mmXp(4);lg(F.e+' Domínio da forma de '+F.n+' subiu para '+ms+' de 3. '+how);}
  return true;}
/* derrotar um animal ensina a forma e rende uma carcaça */
var _dmm=dropMat;dropMat=function(nm){_dmm(nm);if(mmM())mmKill(nm);};
/* vínculo afetivo: companheiros ensinam a forma sem precisar matá-los */
function mmVinc(p){var M=mmM(),id=mmMatch(p),b=M.bond[p]||0;if(!id)return;
  if(b>=10&&(M.fm[id]||0)<2)mmAprender(id,'Vínculo afetivo com '+p+'.',2,'vínculo');
  if(b>=25&&(M.fm[id]||0)<3)mmAprender(id,'Comunhão total com '+p+'.',3,'vínculo');}

/* --- feralização --- */
function mmBloq(v){var M=mmM();if(!M)return'';var f=M.fer,md=M.cur&&M.cur.md,soc=MMSOC.indexOf(v)>=0,lj=MMLOJA.indexOf(v)>=0;
  if(soc&&(md==='c'||f>=75||(md==='h'&&f>=50)))return'Sem fala humana, você não consegue conversar nem trabalhar entre pessoas.';
  if(lj&&(md==='c'||f>=90||(md==='h'&&f>=40)||(md&&f>=60)))return'As lojas humanas não atendem uma besta.';
  return'';}
function mmRestr(){var r=[];if(mmBloq('talk'))r.push('sem conversas, trabalho e vida social');if(mmBloq('sell'))r.push('sem lojas humanas');return r;}
function mmPerder(){var M=mmM(),ks=Object.keys(M.fm);if(!ks.length){M.fer=60;return;}M.lost=4;M.fer=100;M.cur={md:'c',f:pk(ks)};lg('🐺 Você perdeu o controle: a besta assumiu o seu corpo por 4 semanas.');}
function mmRetorno(){var m=S.me,M=mmM();M.cur=null;M.fer=55;var p=Math.floor(m.m*.3);lm(p);fa(-8);wnpcs(5,10);lg('Você acorda sem forças, longe de casa. Perdeu '+p+' e a confiança de muita gente.');}
function mmTick(){var m=S.me,M=mmM();if(!M)return;
  (m.pets||[]).forEach(function(p){M.bond[p]=(M.bond[p]||0)+1;mmVinc(p);});
  if(M.lost>0){M.lost--;if(M.lost===0)mmRetorno();return;}
  mmEcoTick();
  var cur=M.cur;M.cs=M.cs||{k:'',w:0};
  if(cur){M.cs.w=(M.cs.w||0)+1;M.fer=Math.min(100,M.fer+({p:1,q:1.5,h:4,c:9}[cur.md]||0)*mmFerRate(cur));M.ses=(M.ses||0)+1;mmXp(cur.md==='c'?2:1);if(cur.md==='h'||cur.md==='c')wnpcs(2,1);
    var Eb=mmEstab(cur);if(Eb.custo){if(m.en<Eb.custo*2){M.cur=null;lg('Sem energia para sustentar a forma: você voltou à forma humana.');}else m.en-=Eb.custo*2;}
    mmUsoSemana(cur);}
  else{M.fer=Math.max(0,M.fer-3);M.cs={k:'',w:0};}
  if(M.fer>=100){mmPerder();return;}
  if(!M.cur&&M.fer>=75&&rnd()<.25){var f=pk(Object.keys(M.fm));if(f){M.cur={md:'c',f:f};lg('🐺 A besta tomou o controle: você se transformou sem querer em '+mmF(f).n+'.');}}
  mmComport();mmFocoTick();}

/* --- transformações fora de combate (em combate, js/24 usa as mesmas funções) --- */
function mmLeg(P){var ks=Object.keys(P),fs={};ks.forEach(function(s){fs[P[s]]=1;});var nf=Object.keys(fs).length;if(ks.length<3||nf<3)return null;
  for(var i=0;i<MMQN.length;i++){var q=MMQN[i];if(q.req.every(function(r){return P[r[0]]===r[1];}))return{n:q.n,e:q.e,fx:q.fx,sk:q.sk,rec:1};}
  return{n:'Quimera de '+Object.keys(fs).map(function(id){return mmF(id).n;}).join(', '),e:'🧬',fx:{dm:.04*(nf-2),df:.04*(nf-2)}};}
function mmMaxGx(){var M=mmM();return(M.lv>=5?3:M.lv>=4?2:1)+(mmSpec('gene1')?1:0);}
function mmSet(md,spec){var M=mmM(),L=M.lv,need={p:1,h:2,c:3,q:4}[md];if(L<need){lg('Seu nível de Metamorfo ainda não permite essa transformação.');return false;}
  var cur=null,f=spec.f;
  if(md==='p'){var F=mmF(f);if(!F||!M.fm[f]||!F.pt[spec.slot])return false;cur={md:'p',f:f,parts:{}};cur.parts[spec.slot]=f;}
  else if(md==='h'){if(!mmF(f)||!M.fm[f])return false;var gx=spec.gx||[],F2=mmF(f),usados={};if(gx.length>mmMaxGx())return false;
    if(!gx.every(function(g){var G=mmF(g.f);if(!G||(M.fm[g.f]||0)<2||g.f===f||!G.pt[g.slot]||F2.pt[g.slot]||usados[g.slot])return false;usados[g.slot]=1;return true;}))return false;
    cur={md:'h',f:f,gx:gx};}
  else if(md==='c'){if(!mmF(f)||(M.fm[f]||0)<2){lg('Você ainda não domina essa forma para a transformação completa: devore uma carcaça ou crie vínculo.');return false;}cur={md:'c',f:f};}
  else if(md==='q'){var P=spec.parts||{},n=Object.keys(P).length,mx=(L>=5?5:3)+(mmSpec('gene1')?1:0);if(!n||n>mx)return false;
    if(!Object.keys(P).every(function(sl){var G=mmF(P[sl]);return G&&(M.fm[P[sl]]||0)>=2&&G.pt[sl];}))return false;cur={md:'q',parts:P,leg:mmLeg(P)};}
  else return false;
  var ant=M.cur?mmAssin(M.cur):'';M.cur=cur;M.cs=M.cs||{k:'',w:0};if(mmAssin(cur)!==ant)M.cs={k:mmAssin(cur),w:0};
  M.fer=Math.min(100,M.fer+({p:.5,h:3,c:6,q:2}[md]));lg(mmNomeCur()+'.');mmUsoSet(cur);mmDescobre(cur);return true;}
function mmReverter(){var M=mmM();if(!M||!M.cur)return false;M.cur=null;M.cs={k:'',w:0};lg('Voltou à forma humana.');return true;}
function mmNomeCur(){var M=mmM(),c=M&&M.cur;if(!c)return'Forma humana';
  if(c.md==='h')return'Forma híbrida de '+mmNome(c.f)+((c.gx&&c.gx.length)?' com '+c.gx.map(function(g){return mmF(g.f).pt[g.slot][0];}).join(', '):'');if(c.md==='c')return'Transformação completa em '+mmNome(c.f);
  if(c.md==='p'){var sl=Object.keys(c.parts)[0];return mmF(c.f).pt[sl][0]+' (transformação parcial)';}
  return c.leg?'Quimera Lendária: '+c.leg.n:'Quimera ('+Object.keys(c.parts).map(function(s){var P=mmF(c.parts[s]).pt[s];return P?P[0]:s;}).join(', ')+')';}
/* fusão: duas formas dominadas viram uma só. Receitas conhecidas dão formas conhecidas; as demais geram uma forma única. */
function mmCustom(a,b){var A=mmF(a),B=mmF(b),fx={},pt={},soma=function(o){var s=0;for(var k in o)s+=o[k];return s;};
  [A.fx,B.fx].forEach(function(f){for(var k in f)fx[k]=Math.round(((fx[k]||0)+f[k]*.65)*1000)/1000;});
  MMS.forEach(function(s){var pa=A.pt[s[0]],pb=B.pt[s[0]];if(pa||pb){var va=pa?soma(pa[1]):-1,vb=pb?soma(pb[1]):-1;pt[s[0]]=va>=vb?pa:pb;}});
  var pv={};for(var k in A.pv[0][2])pv[k]=(pv[k]||0)+A.pv[0][2][k]*.8;for(var j in B.pv[0][2])pv[j]=(pv[j]||0)+B.pv[0][2][j]*.8;
  return{n:A.n+'-'+B.n,e:A.e+B.e,t:Math.min(5,Math.max(A.t,B.t)+1),fx:fx,pt:pt,sk:A.sk.concat(B.sk),pv:[['Instinto Duplo','As passivas das duas espécies, enquanto transformado.',pv],null],cf:1,ps:[a,b],gt:(function(){var g={};for(var s in pt){var src=pt[s]===A.pt[s]?A:B;if(src.gt&&src.gt[s])g[s]=src.gt[s];}return g;})()};}
function mmFusaoCusto(a,b){return 30+5*Math.max(0,mmF(a).t+mmF(b).t-4);}
function mmFusao(a,b){var M=mmM(),A=mmF(a),B=mmF(b),custo=mmFusaoCusto(a,b);
  var rec=MMFU.filter(function(r){return(r[0]===a&&r[1]===b)||(r[0]===b&&r[1]===a);})[0],id,nome;
  if(S.me.en<custo){lg('Você precisa de '+custo+' de energia para essa fusão.');return false;}
  if(rec){id=rec[2];nome=MMF[id].n;if((M.fm[id]||0)>=2){lg('Você já domina a forma de '+nome+'.');return false;}}
  else{id='x_'+[a,b].sort().join('_');if(M.cf[id]){lg('Essa fusão já existe: '+M.cf[id].n+'.');return false;}M.cf[id]=mmCustom(a,b);nome=M.cf[id].n;}
  S.me.en-=custo;M.fer=Math.min(100,M.fer+12);mmXp(15);
  if(rec){var oculta=MMFUH.some(function(r){return r[2]===id;});if(oculta&&!M.dc.rec){M.dc.rec={};}if(oculta&&!M.dc.rec[id]){M.dc.rec[id]=1;lg('🔬 Descoberta! A fusão de '+A.n+' e '+B.n+' revelou uma espécie desconhecida: '+nome+'.');mmXp(10);}
    mmAprender(id,'Fusão de '+A.n+' e '+B.n+'.',2,'fusão');}
  else{M.fm[id]=2;M.or[id]='fusão';lg('🧬 Fusão: nasceu uma forma única, '+nome+'.');
    showCards([{t:'FORMA ÚNICA',r:M.cf[id].t,e:M.cf[id].e,h:hh(nome),n:'Forma de '+nome,s:'Fusão de '+A.n+' e '+B.n,fx:mmFxTxt(M.cf[id].fx),how:'Fusão de espécimes (nível 5 de Metamorfo).',rn:RN[M.cf[id].t]}]);}
  return true;}

/* --- menus fora de combate (pend) --- */
function mmMenuForma(){var M=mmM(),L=M.lv,o=[];
  o.push(ob('Parcial: transformar uma parte do corpo',function(){pend=mmMenuLista('p');}));
  if(L>=2)o.push(ob('Híbrida: corpo meio humano, meio besta',function(){pend=mmMenuLista('h');}));
  if(L>=3)o.push(ob('Completa: virar o animal',function(){pend=mmMenuLista('c');}));
  if(L>=4)o.push(ob('Quimera: partes de várias espécies',function(){pend=mmQuimera(0,{});}));
  if(M.cur)o.push(ob('Voltar à forma humana',function(){mmReverter();}));
  return{x:'🐺 Transformação',d:'Atual: '+mmNomeCur()+'. Feralização '+Math.round(M.fer)+' ('+mmEstado()+'). Quanto mais tempo como besta, menos você conversa, usa lojas e vive entre pessoas.',o:o};}
function mmMenuLista(md){var M=mmM(),o=[];
  mmFormas().forEach(function(id){var F=mmF(id),ms=M.fm[id]||0;if(!ms||(md==='c'&&ms<2))return;
    if(md==='p')o.push(ob(F.e+' '+F.n+': escolher a parte',function(){pend=mmMenuParte(id);}));
    else if(md==='h')o.push(ob(F.e+' '+mmNome(id)+' (híbrida)',function(){pend=mmMenuEnxerto(id,[]);}));
    else o.push(ob(F.e+' '+mmNome(id)+' (completa)',function(){mmSet(md,{f:id});}));});
  if(!o.length)o.push(ob('Nenhuma forma disponível',function(){}));
  return{x:md==='p'?'Parcial: qual espécie?':md==='h'?'Híbrida: qual espécie?':'Completa: qual espécie?',d:md==='c'?'A forma completa exige domínio 2 ou mais da espécie.':'',o:o};}
function mmMenuParte(id){var F=mmF(id),o=[];MMS.forEach(function(s){if(F.pt[s[0]])o.push(ob(F.pt[s[0]][0],function(){mmSet('p',{f:id,slot:s[0]});}));});
  return{x:'Parcial: '+F.n,d:'Qual parte do corpo?',o:o};}
function mmQuimera(i,acc){var M=mmM(),mx=(M.lv>=5?5:3)+(mmSpec('gene1')?1:0);
  if(i>=MMS.length||Object.keys(acc).length>=mx)return mmQuimeraFim(acc);
  var sl=MMS[i],o=[];mmFormas().forEach(function(id){var F=mmF(id);if((M.fm[id]||0)>=2&&F.pt[sl[0]])o.push(ob(F.e+' '+F.pt[sl[0]][0],function(){var a=JSON.parse(JSON.stringify(acc));a[sl[0]]=id;pend=mmQuimera(i+1,a);}));});
  o.push(ob('Sem parte de '+sl[1].toLowerCase(),function(){pend=mmQuimera(i+1,acc);}));
  return{x:'🧬 Montar quimera: '+sl[1],d:'Até '+mx+' partes, de formas com domínio 2 ou mais. Com 3 partes de 3 espécies diferentes, a quimera vira Lendária. Escolhidas: '+(Object.keys(acc).length||'nenhuma')+'. '+(Object.keys(acc).length?mmPrevia({md:'q',parts:acc}):''),o:o};}
function mmQuimeraFim(acc){var M=mmM(),leg=mmLeg(acc),n=Object.keys(acc).length;
  if(!n)return{x:'🧬 Quimera',d:'Nenhuma parte escolhida.',o:[ob('Ok',function(){})]};
  var nome=leg?leg.n:'Quimera '+((M.qm.length||0)+1);
  return{x:'🧬 Quimera pronta',d:(leg?'Quimera Lendária: '+leg.n+'. ':'')+n+' parte(s). '+mmPrevia({md:'q',parts:acc})+' Assumir agora, ou guardar como forma única?',o:[
    ob('Assumir esta quimera',function(){mmSet('q',{parts:acc});}),
    ob('Assumir e guardar como forma única',function(){if(mmSet('q',{parts:acc})){M.qm.push({n:nome,parts:acc});if(M.qm.length>4)M.qm.shift();}}),
    ob('Descartar',function(){})]};}
function mmMenuDevorar(){var M=mmM(),o=[];
  Object.keys(M.carc).forEach(function(id){if(M.carc[id]>0&&(M.fm[id]||0)<3){var F=mmF(id);o.push(ob(F.e+' Carcaça de '+F.n+' ('+M.carc[id]+') · domínio '+(M.fm[id]||0)+' de 3',function(){
    if(S.me.en<5){lg('Sem energia para devorar.');return;}M.carc[id]--;S.me.en-=5;S.me.h=Math.min(100,S.me.h+10);M.fer=Math.min(100,M.fer+2);var E=mmEvE(id);E.dv=(E.dv||0)+1;mmEvXp(id,4);
    if(M.fm[id])mmAprender(id,'Devorou a carcaça de '+F.n+'.',(M.fm[id]||0)+1,'devorado');else mmTentaForma(id,'devorado','Devorou a carcaça de '+F.n+'.');}));}});
  if(!o.length)o.push(ob('Nenhuma carcaça útil',function(){}));
  return{x:'🍖 Devorar carcaça',d:'Cada carcaça aprofunda o domínio da forma: o domínio 2 libera a transformação completa e o 3, a passiva permanente.',o:o};}
function mmMenuComprar(){var m=S.me,M=mmM(),o=[];
  Object.keys(MMF).forEach(function(id){var F=MMF[id],b=F.bm;if(!b)return;o.push(ob(F.e+' '+F.n+' ('+b[0]+(b[1]?', influência '+b[1]:'')+')',function(){
    if(m.m<b[0]){lg('Custa '+b[0]+'.');return;}if((m.sb||0)<b[1]){lg('Exige influência do submundo '+b[1]+'.');return;}
    m.m-=b[0];m.sb=(m.sb||0)+1;m.ht=(m.ht||0)+1;
    if(b[2]&&rnd()<b[2]){lg('Era uma fraude: o vendedor fugiu com o dinheiro.');return;}
    M.carc[id]=(M.carc[id]||0)+1;mmRegistra(id);M.mkt=M.mkt||{};M.mkt[id]=1;lg('Comprou um(a) '+F.n+' no mercado negro: devore a carcaça para dominar a forma.');}));});
  return{x:'🕳️ Mercado negro: animais',d:'Animais vivos, trazidos para você matar e devorar. Comprar no mercado negro aumenta sua fama de procurado.',o:o};}
function mmMenuVinculo(){var m=S.me,M=mmM(),o=[];
  (m.pets||[]).forEach(function(p){o.push(ob(p+' (vínculo '+(M.bond[p]||0)+')',function(){M.bond[p]=(M.bond[p]||0)+4;M.fer=Math.max(0,M.fer-2);mmVinc(p);lg('Passou a semana ao lado de '+p+'. O vínculo cresceu.');}));});
  return{x:'🐾 Vínculo com um companheiro',d:'O vínculo cresce todo dia e mais ainda com tempo dedicado. Com vínculo 10 você aprende a forma do animal; com 25, a domina por completo.',o:o};}
function mmMenuFundir(a){var M=mmM(),o=[];
  mmFormas().forEach(function(id){var F=mmF(id);if((M.fm[id]||0)<2||id===a)return;
    if(!a)o.push(ob(F.e+' '+F.n,function(){pend=mmMenuFundir(id);}));
    else o.push(ob(F.e+' '+F.n+' (fundir com '+mmF(a).n+')',function(){mmFusao(a,id);}));});
  if(!o.length)o.push(ob('Nenhuma forma disponível',function(){}));
  return{x:'🧬 Fusão de espécimes',d:a?'Com qual espécie fundir '+mmF(a).n+'?':'Escolha a primeira forma (domínio 2 ou mais). Custa 30 de energia e aumenta a feralização. Urso e águia dão o Grifo.',o:o};}

/* --- ações da classe --- */
function mact(v,n,d,avf,naf){ACTS.push({v:v,c:'Metamorfo',n:n,d:d});AV[v]=avf;NA[v]=naf;}
var _mmAv=function(m){return!!m.mm;};
mact('mm_despertar','Despertar o Metamorfo','Aceita o Chamado da Besta. Exige Energia Espiritual e Vital no nível máximo (5).',function(m){return!m.mm&&mmPode();},function(){XP=function(){return mmDespertar();};return true;});
mact('mm_forma','Transformar-se','Assume uma transformação parcial, híbrida, completa ou de quimera.',_mmAv,function(){XP=function(){return mmMenuForma();};return true;});
mact('mm_reverter','Voltar à forma humana','Desfaz a transformação atual.',function(m){return!!m.mm&&!!m.mm.cur;},function(){mmReverter();return true;});
mact('mm_quimera','Montar quimera','Combina partes de várias espécies numa quimera. Exige nível 4 de Metamorfo.',function(m){return!!m.mm&&m.mm.lv>=4;},function(){XP=function(){return mmQuimera(0,{});};return true;});
mact('mm_devorar','Devorar carcaça','Devora uma carcaça: aprofunda o domínio da forma. Custa 5 de energia.',function(m){var M=m.mm;return!!M&&Object.keys(M.carc).some(function(k){return M.carc[k]>0&&(M.fm[k]||0)<3;});},function(){XP=function(){return mmMenuDevorar();};return true;});
mact('mm_comprar','Comprar um animal no mercado negro','Compra um animal para matar e devorar. Exige contato com o submundo.',function(m){return!!m.mm&&!!m.su;},function(){XP=function(){return mmMenuComprar();};return true;});
mact('mm_vinculo','Passar tempo com um companheiro','Fortalece o vínculo com um animal companheiro e acalma a besta.',function(m){return!!m.mm&&(m.pets||[]).length>0;},function(){XP=function(){return mmMenuVinculo();};return true;});
mact('mm_meditar','Meditar para domar a besta','Reduz muito a feralização. Custa 10 de energia.',_mmAv,function(){var m=S.me,M=mmM();if(m.en<10){msg('Você precisa de 10 de energia.');return false;}m.en-=10;M.cur=null;M.fer=Math.max(0,M.fer-(12+4*lvl(2)));mmXp(1);lg('Meditou e domou a besta: feralização '+Math.round(M.fer)+'.');return true;});
mact('mm_fundir','Fundir espécimes','Funde duas formas numa só. Exige nível 5 de Metamorfo.',function(m){return!!m.mm&&m.mm.lv>=5;},function(){if(S.me.en<30){msg('Você precisa de 30 de energia.');return false;}XP=function(){return mmMenuFundir(null);};return true;});
mact('mm_vagar','Vagar pela mata como besta','Você perdeu o controle e a besta segue o instinto.',function(m){return!!m.mm&&m.mm.lost>0;},function(){var m=S.me;m.h=Math.min(100,m.h+6);lg('A besta vagou pela mata durante a semana.');XP=function(){if(rnd()<.35)foe('hunt',['Lobo selvagem',55,8,14,28]);return null;};return true;});
FREE.mm_despertar=1;FREE.mm_forma=1;FREE.mm_reverter=1;FREE.mm_quimera=1;FREE.mm_devorar=1;FREE.mm_comprar=1;
CT.push('Metamorfo');

/* --- feralização na rotina: bloqueia conversa, trabalho e lojas; feralização total deixa só a ação da besta --- */
var _avm=av;av=function(v){var M=mmM();
  if(M&&M.lost>0)return v==='mm_vagar';
  if(/^mm_/.test(v)){if(wmodo()!=='')return false;return!!AV[v]&&!!AV[v](S.me);}
  if(M&&mmBloq(v))return false;
  return _avm(v);};
var _tkmm=tick;tick=function(){_tkmm();var m=S.me;if(!m||!m.tr||S.over)return;
  if(m.mm)mmTick();
  else if(!pend&&!XP&&!S.cb&&lvl(2)>=5&&lvl(3)>=5&&(!m.mmr||S.week+1-m.mmr>=20))pend=mmDespertar();};

/* --- interface: faixa de feralização e aba Metamorfo no Status --- */
function mmBarra(){var M=mmM();if(!M)return mmProgresso();var r=mmRestr(),h='<h2>🐺 Metamorfo, nível '+M.lv+': '+MMLN[M.lv-1]+'</h2>';
  h+='<div class="kv"><span>Forma</span><span>'+mmNomeCur()+'</span></div><div class="kv"><span>Feralização</span><span>'+Math.round(M.fer)+' de 100 ('+mmEstado()+')</span></div>';
  if(M.lost>0)h+='<div class="kv"><span>Controle</span><span>perdido: '+M.lost+' semana(s)</span></div>';
  else if(r.length)h+='<div class="kv"><span>Restrições</span><span>'+r.join('; ')+'</span></div>';
  return h;}
function mmHtml(){var M=mmM(),o='';if(!M)return'<p class="sd">Para despertar a classe Metamorfo, leve a Energia Espiritual e a Energia Vital ao nível máximo (5).</p>';
  var prox=M.lv<5?(' · próximo nível com '+MMXP[M.lv]+' de experiência'):'';
  o+='<h4>Metamorfo, nível '+M.lv+': '+MMLN[M.lv-1]+'</h4>'+srow('🐺','Experiência '+M.xp+prox,'Liberado: '+MMLIB.slice(0,M.lv).join('; ')+'.');
  o+=srow('🩸','Feralização '+Math.round(M.fer)+' de 100: '+mmEstado(),'Atual: '+mmNomeCur()+'. '+(mmRestr().length?'Restrições: '+mmRestr().join('; ')+'.':'Sem restrições por enquanto.')+' Medite para reduzir; ficar muito tempo como besta custa conversas, lojas e, no limite, o controle do corpo.');
  o+='<h4>Formas</h4>';
  var fs=mmFormas().filter(function(id){return M.fm[id];});
  o+=fs.length?fs.map(function(id){var F=mmF(id),ms=M.fm[id];
    return srow(F.e,F.n+' · domínio '+ms+' de 3'+(M.carc[id]?' · '+M.carc[id]+' carcaça(s)':''),mmFxTxt(F.fx).join(', ')+'. Partes: '+Object.keys(F.pt).map(function(s){return F.pt[s][0];}).join(', ')+'. Habilidades: '+F.sk.map(function(s){return s[1];}).join(', ')+'. Passivas: '+F.pv[0][0]+(F.pv[1]?(ms>=3?', '+F.pv[1][0]+' (permanente)':' · '+F.pv[1][0]+' no domínio 3'):'')+'.');}).join(''):'<p class="sd">Nenhuma forma ainda. Derrote animais em combate, devore carcaças, compre animais no mercado negro ou crie um vínculo com um companheiro.</p>';
  var np=Object.keys(M.bond).filter(function(p){return(M.bond[p]||0)>0;});
  if(np.length)o+='<h4>Vínculos</h4>'+np.map(function(p){return srow('🐾',p,'Vínculo '+M.bond[p]+' de 25.');}).join('');
  if(M.qm.length)o+='<h4>Quimeras guardadas</h4>'+M.qm.map(function(q){return srow('🧬',q.n,Object.keys(q.parts).map(function(s){return mmF(q.parts[s]).pt[s][0];}).join(', ')+'.');}).join('');
  return o;}
var _dwm=draw;draw=function(){_dwm();var el=$('mmc');if(!el){el=document.createElement('div');el.className='card';el.id='mmc';var sem=$('ev').parentNode;sem.parentNode.insertBefore(el,sem);}
  var h=S&&S.me?mmBarra():'';el.style.display=h?'block':'none';el.innerHTML=h;};
var _stmm=stat;stat=function(){_stmm();var b=$('stabs'),e=$('stat');if(!b||!e||!S.me||!S.me.tr||!S.me.mm)return;
  b.insertAdjacentHTML('beforeend','<button class="btn '+(stab==='mm'?'':'alt')+'" onclick="stTab(\'mm\')">Metamorfo</button>');if(stab==='mm')e.innerHTML=mmHtml();};
