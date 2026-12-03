/* ===== v16b: Metamorfo, instinto, especialização, exploração e interface =====
   Instinto bestial (familiaridade x domínio), especialização (Predador, Guardião, Quimérico), exploração por habitat
   com capacidades das formas, encontros raros e lendários, comportamento feral por espécie, habilidades derivadas
   (sinergias, instinto, especialização) e abas Catálogo e Metamorfo. Base em js/23-25. */

/* --- espécies envolvidas na transformação atual, com peso --- */
function mmEsp(cur){var o={};if(!cur)return o;
  if(cur.md==='c')o[cur.f]=1;
  else if(cur.md==='h'){o[cur.f]=.8;(cur.gx||[]).forEach(function(g){o[g.f]=Math.max(o[g.f]||0,.3);});}
  else Object.keys(cur.parts||{}).forEach(function(s){var id=cur.parts[s];o[id]=Math.max(o[id]||0,.4);});
  return o;}
function mmEspBase(id){var F=mmF(id);return F&&F.ps?F.ps:[id];}

/* --- instinto bestial: familiaridade (experiência geral) e domínio (uso das habilidades da espécie) --- */
function mmIn(id){var M=mmM();M.in=M.in||{};if(!M.in[id])M.in[id]={fam:0,dom:0};return M.in[id];}
function mmInstFx(id){var M=mmM(),I=M.in&&M.in[id],out=[];if(!I)return out;
  mmEspBase(id).forEach(function(b){var D=MMIN[b];if(D)D.p.forEach(function(p){if(I.fam>=p[0])out.push(p[3]);});});return out;}
function mmFamAdd(id,n){var M=mmM(),I=mmIn(id),a=I.fam;I.fam+=n;
  mmEspBase(id).forEach(function(b){var D=MMIN[b];if(D)D.p.forEach(function(p){if(a<p[0]&&I.fam>=p[0])lg('🐾 Instinto despertou: '+p[1]+' ('+mmF(id).n+'). '+p[2]);});});}
function mmDom(id){var I=mmIn(id),a=I.dom;I.dom++;if(a<30&&I.dom>=30)mmEspBase(id).forEach(function(b){var D=MMIN[b];if(D)lg('🐾 Domínio completo da espécie: técnica exclusiva liberada, '+D.x[1]+'.');});}
function mmUsoSet(cur){var e=mmEsp(cur);Object.keys(e).forEach(function(f){mmEvXp(f,2);});}
function mmUsoSemana(cur){var e=mmEsp(cur);Object.keys(e).forEach(function(f){mmEvXp(f,1);mmFamAdd(f,e[f]>=1?3:e[f]>=.8?2:1);});}
function mmUsoTurno(cur){var e=mmEsp(cur);Object.keys(e).forEach(function(f){mmEvXp(f,e[f]);mmFamAdd(f,e[f]>=1?1:e[f]>=.8?.6:.3);});}
function mmAffSkill(id,s,o){var el=s[7];if(['fogo','arc','luz','raio','gelo'].indexOf(el)>=0)mmAff(id,'elem',1);if(o.ab||o.hl||o.dr)mmAff(id,'res',1);
  if(o.inv||o.ds||o.push)mmAff(id,'vel',1);if(o.bs)mmAff(id,'sens',1);if(s[8]==='m'||s[8]==='a')mmAff(id,'pred',1);if(o.ab)mmAff(id,'def',1);}
/* feralização varia com a espécie, com o tempo contínuo na mesma forma e com a familiaridade */
function mmFerRate(cur){var M=mmM(),e=mmEsp(cur),ids=Object.keys(e),s=0,fam=0;if(!ids.length)return 1;
  ids.forEach(function(id){var b=mmEspBase(id),f=0;b.forEach(function(x){f+=(MMX[x]||{}).fr||1;});s+=f/b.length;fam+=(M.in&&M.in[id]?M.in[id].fam:0);});
  var avg=s/ids.length,sess=1+.08*Math.min(10,(M.cs&&M.cs.w)||0),red=1-Math.min(.3,(fam/ids.length)/400);return avg*sess*red;}

/* --- especialização --- */
function mmNode(nid){for(var c in MMSP){for(var i=0;i<MMSP[c].nos.length;i++){if(MMSP[c].nos[i][0]===nid)return MMSP[c].nos[i];}}return null;}
function mmNodeCusto(n,c){var M=mmM();return Math.max(1,n[3]-(M.foco===c?1:0));}
function mmNodeMotivo(c,n){var M=mmM(),i=MMSP[c].nos.indexOf(n);if(M.sp.indexOf(n[0])>=0)return'já aprendida';
  if(i>0&&M.sp.indexOf(MMSP[c].nos[i-1][0])<0)return'exige '+MMSP[c].nos[i-1][1];if(M.lv<n[4])return'exige nível '+n[4]+' de Metamorfo';
  if((M.spp||0)<mmNodeCusto(n,c))return'faltam pontos ('+mmNodeCusto(n,c)+')';return'';}
function mmMenuFoco(){var M=mmM(),o=[];Object.keys(MMSP).forEach(function(c){o.push(ob(MMSP[c].e+' '+MMSP[c].n+': '+MMSP[c].d,function(){M.foco=c;lg('Escolheu o foco '+MMSP[c].n+': os nós dessa árvore custam 1 ponto a menos.');}));});
  o.push(ob('Decidir depois',function(){}));
  return{x:'🧬 Especialização do Metamorfo',d:'Escolha um foco. Isso não impede você de usar as outras árvores: só deixa os nós do foco mais baratos. Pontos vêm de níveis de classe e de evoluções.',o:o};}
function mmMenuEspec(c){var M=mmM(),o=[];
  if(!c){Object.keys(MMSP).forEach(function(k){var ap=MMSP[k].nos.filter(function(n){return M.sp.indexOf(n[0])>=0;}).length;o.push(ob(MMSP[k].e+' '+MMSP[k].n+' ('+ap+' de 5)'+(M.foco===k?' ★ foco':''),function(){pend=mmMenuEspec(k);}));});
    if(!M.foco)o.push(ob('Escolher foco',function(){pend=mmMenuFoco();}));
    return{x:'🧬 Especialização ('+(M.spp||0)+' pontos)',d:'Três caminhos, cada um com passivas e habilidades próprias. Aprenda os nós em ordem.',o:o};}
  MMSP[c].nos.forEach(function(n){var mot=mmNodeMotivo(c,n);o.push(ob((M.sp.indexOf(n[0])>=0?'✔ ':'')+n[1]+' ('+mmNodeCusto(n,c)+' pt): '+n[2]+(mot&&mot!=='já aprendida'?' ['+mot+']':''),function(){
    var m2=mmNodeMotivo(c,n);if(m2){lg('Não dá para aprender '+n[1]+': '+m2+'.');return;}M.spp-=mmNodeCusto(n,c);M.sp.push(n[0]);lg('🧬 Aprendeu '+n[1]+' ('+MMSP[c].n+').'+(n[6]?' Nova habilidade: '+n[6][1]+'.':''));}));});
  o.push(ob('⬅️ Voltar',function(){pend=mmMenuEspec(null);}));
  return{x:MMSP[c].e+' '+MMSP[c].n,d:MMSP[c].d+' Pontos: '+(M.spp||0)+'.',o:o};}
function mmFocoTick(){var M=mmM();if(M.lv>=2&&!M.foco&&!M.fpd&&!pend&&!XP&&!S.cb){M.fpd=1;pend=mmMenuFoco();}}

/* --- comportamento feral por espécie --- */
function mmComport(){var M=mmM(),cur=M.cur,m=S.me;if(!cur||cur.md==='p'||cur.md==='q'||M.fer<50||pend||XP||S.cb||rnd()>=.18)return;
  var id=cur.f,F=mmF(id),b=mmEspBase(id)[0],X=MMX[b]||{},fam=X.fam,nome=mmNome(id),tipo;
  if(fam==='constructo')return;
  tipo=(X.pr&&X.pr.length)?'predador':(X.pd&&X.pd.length)?'presa':fam==='draconico'?'ganancia':fam==='ave'?'ave':'predador';
  var tx={predador:['O instinto de caça de '+nome+' grita dentro de você.','Resistir (10 de energia)','Ceder à caçada'],presa:['O medo de '+nome+' toma conta de você: tudo parece uma ameaça.','Resistir (10 de energia)','Fugir em pânico'],
    ganancia:['A ganância de '+nome+' desperta: você sente necessidade de acumular e de proteger o que é seu.','Resistir (10 de energia)','Ceder à ganância'],ave:['A inquietude de '+nome+' pede céu aberto.','Resistir (10 de energia)','Ceder e voar sem rumo']}[tipo];
  pend={x:'🐾 Instinto bestial',d:tx[0]+' Feralização '+Math.round(M.fer)+'.',o:[
    ob(tx[1],function(){if(m.en<10){lg('Sem energia para resistir: o instinto vence.');mmCede(tipo);return;}m.en-=10;M.fer=Math.max(0,M.fer-2);mmXp(1);lg('Resistiu ao instinto.');}),
    ob(tx[2],function(){mmCede(tipo);})]};}
function mmCede(tipo){var m=S.me,M=mmM();M.fer=Math.min(100,M.fer+3);
  if(tipo==='predador'){var X=MMX[mmEspBase(M.cur?M.cur.f:'lobo')[0]]||{},pr=X.pr&&X.pr.length?pk(X.pr):null;fa(-1);wnpcs(3,3);if(pr){M.carc[pr]=Math.min(3,(M.carc[pr]||0)+1);lg('Cedeu à caçada: caçou '+MMF[pr].n+' e assustou muita gente.');}else lg('Cedeu à caçada e assustou muita gente.');}
  else if(tipo==='presa'){m.en=Math.max(0,m.en-15);lg('Fugiu em pânico: perdeu 15 de energia.');}
  else if(tipo==='ganancia'){var g=ri(20,50);m.m+=g;fa(-3);wnpcs(4,4);lg('Cedeu à ganância: tomou '+g+' à força.');}
  else{lm(Math.min(m.m,10));M.cur=null;M.cs={k:'',w:0};lg('Voou sem rumo e voltou à forma humana, longe de casa.');}}

/* --- exploração por habitat --- */
function mmMenuExplorar(){var M=mmM(),caps=mmCaps(),o=[];
  Object.keys(MMHB).forEach(function(h){var H=MMHB[h],fundo=H.ex.some(function(k){return caps[k];}),pres=Object.keys(MMX).filter(function(id){return MMX[id].hb.indexOf(h)>=0&&mmPres(id,h);});
    o.push(ob(H.n+' ('+pres.length+' espécie(s) presentes'+(fundo?', áreas profundas acessíveis':'')+')',function(){mmExplora(h,false);}));});
  return{x:'🧭 Explorar em busca de espécimes',d:Object.keys(caps).length?'Suas capacidades atuais: '+Object.keys(caps).join(', ')+'. Cada habitat tem áreas profundas que só certas formas alcançam (voar, nadar, escavar, escalar, farejar).':'Em forma humana você só alcança a superfície. Formas com voo, olfato, natação ou escavação abrem as áreas profundas.',o:o};}
function mmExplora(hab,bonus){var m=S.me,M=mmM(),H=MMHB[hab],caps=mmCaps(),cur=M.cur;M.hv=M.hv||{};M.hv[hab]=(M.hv[hab]||0)+1;M.reg=hab;M.regw=S.week;
  var fundo=H.ex.some(function(k){return caps[k];}),rastro=!!caps.sentidos||mmSpec('rastro'),evento=null,eid=null;
  var pres=Object.keys(MMX).filter(function(id){return MMX[id].hb.indexOf(hab)>=0&&mmPres(id,hab);});
  if(!bonus){var g=Math.round(ri(H.lt[0],H.lt[1])*(fundo?1.6:1));m.m+=g;lg('🧭 Explorou '+H.n+(fundo?', inclusive as áreas profundas':' pela superfície')+': +'+g+'.');}
  if(cur)Object.keys(mmEsp(cur)).forEach(function(f){mmEvXp(f,2,'sens');});
  var cand=pres.filter(function(id){return MMX[id].aq==='livre'||fundo||rastro;});
  if(cand.length&&rnd()<.6+(rastro?.15:0)){var tot=0,w=cand.map(function(id){var p=mmEco().p[hab+'|'+id]||0;tot+=p;return p;}),x=rnd()*tot,id=cand[0];for(var i=0;i<cand.length;i++){x-=w[i];if(x<=0){id=cand[i];break;}}
    var X=MMX[id];mmRegistra(id);
    if(X.aq==='livre'){if(!M.fm[id])mmAprender(id,'Descobriu a espécie explorando '+H.n+'.',1,'exploração');else if((M.carc[id]||0)<3){M.carc[id]=(M.carc[id]||0)+1;lg('Encontrou a carcaça de '+MMF[id].n+' em '+H.n+'.');}}
    else{M.am=M.am||{};M.am[id]=(M.am[id]||0)+1;lg('🧪 Encontrou vestígios de '+MMF[id].n+' ('+M.am[id]+' amostra(s)).');}}
  Object.keys(MMLEND).forEach(function(key){var L=MMLEND[key];if(evento||L.hb!==hab||(L.est.length&&L.est.indexOf(mmEstacao())<0)||!fundo)return;var id=L.id,E=mmEvE(id),Lev=MMEV[id];if(!M.fm[id]||!Lev||E.st!==Lev.length-1)return;
    var op=Lev[E.st].filter(function(o){return o[2].lend===key;})[0];if(!op||(M.dc.lend||{})[key])return;if(mmEvReq(id,op[2]).filter(function(x){return!/enfrentar/.test(x);}).length)return;if(rnd()<.2){evento='lenda';eid=key;}});
  if(!evento){var raras=pres.filter(function(id){var q=MMX[id];return q.aq!=='livre'&&!M.fm[id]&&mmCondOk(id)&&(fundo||rastro);});if(raras.length&&rnd()<(bonus?.08:.15)){evento='raro';eid=pk(raras);}}
  if(fundo&&!bonus&&rnd()<.35){var gs=ri(H.lt[0],H.lt[1]),k=2;m.m+=gs;m.k+=k;M.sg=(M.sg||0)+1;lg('🔎 Descobriu um segredo: '+H.seg+'. +'+gs+' e conhecimento.');if(cur)Object.keys(mmEsp(cur)).forEach(function(f){mmEvXp(f,3,'sens');});}
  if(evento==='lenda')pend=mmLenda(eid);else if(evento==='raro')pend=mmRaro(eid);
  else if(!bonus){var perigo=H.per*(caps.furtivo?.5:1)*(cur&&cur.md==='c'?.6:1),pd=pres.filter(function(id){return MMX[id].pr.length;});
    if(pd.length&&rnd()<perigo){var pid=pk(pd);lg('⚠️ '+MMF[pid].n+' emboscou você em '+H.n+'.');foe('hunt',MMX[pid].cr);}}}
function mmRaro(id){var M=mmM(),F=mmF(id),X=MMX[id],caps=mmCaps();
  return{x:'✨ Criatura rara: '+F.n,d:'Você avista '+F.n+' ('+MMRN[F.t-1]+'). Este é um encontro raro: vencer garante o espécime. Observar de longe rende amostras, mas exige sentidos aguçados.',o:[
    ob('Enfrentar',function(){S.mmrare={id:id};var c=X.cr;foe('hunt',[c[0],Math.round(c[1]*1.1),c[2],c[3],c[4]]);}),
    ob('Observar de longe',function(){if(!(caps.sentidos||M.lv>=3)){lg('Você não tem sentidos para observar sem ser notado: a criatura fugiu.');return;}M.am=M.am||{};M.am[id]=(M.am[id]||0)+2;mmRegistra(id);lg('🧪 Observou '+F.n+' de longe e colheu 2 amostras.');}),
    ob('Ignorar',function(){})]};}
function mmLenda(key){var L=MMLEND[key];
  return{x:'👑 Lenda: '+L.n,d:'Uma presença antiga domina o lugar. Vencê-la é a exigência final para a evolução lendária. É um combate dificílimo.',o:[
    ob('Enfrentar a lenda',function(){S.mmlend={key:key,n:L.n};foe('hunt',L.cr);}),ob('Recuar',function(){lg('Recuou diante de '+L.n+'.');})]};}
var _cbm2=cbEnd;cbEnd=function(){var c=S.cb;_cbm2();if(!c||S.cb)return;var M=mmM();
  if(S.mmlend){var k=S.mmlend;S.mmlend=null;if(M&&c.e.hp<=0){M.dc.lend=M.dc.lend||{};M.dc.lend[k.key]=1;lg('👑 Venceu '+k.n+'!');mmXp(10);}else lg('A lenda ficou para depois.');}
  S.mmrare=null;};
/* explorar a mata (ação original) também rende vestígios de espécimes */
var _stm2=step;step=function(){var a=$('act').value,w0=S.week;_stm2();if(S.week>w0&&a==='explore'&&mmM()&&!S.cb&&!pend){mmExplora(pk(['floresta','planicie','montanha']),true);draw();}};

/* --- habilidades derivadas: técnicas exclusivas, sinergias e especialização --- */
function mmSkMove3(c,kind,id,s){var M=mmM(),cur=M.cur,e=c.e,lock='',F=id?mmF(id):null;
  if(kind==='ex'&&!(cur&&cur.md==='c'&&cur.f===id))lock='Exige transformação completa em '+F.n+'.';
  if(!lock&&s[5]===0&&e.dist>0)lock='Exige combate corpo a corpo.';
  var P=s[6]*(1+.04*(M.lv-1))*(kind==='sp'?(cur?1.2:1):kind==='ex'?1.15:1),cost=s[4];
  return{id:'mm-'+s[0],n:s[1],k:'u',ut:'mm',sk:s,fid:kind==='ex'?id:null,imp:false,pw:P,c:cost,grp:kind==='ex'?'Metamorfo: técnicas exclusivas':kind==='syn'?'Metamorfo: sinergias':'Metamorfo: especialização',lock:lock?1:0,tip:lock||(s[2]+' Custa '+cost+'.')};}
var _mvx26=moves;moves=function(){var L=_mvx26(),c=S.cb,M=mmM();if(!c||!M||c.mmenu)return L;var add=[],cur=M.cur;
  Object.keys(M.fm).forEach(function(id){var I=M.in&&M.in[id];if(!I||I.dom<30)return;mmEspBase(id).forEach(function(b){if(MMIN[b])add.push(mmSkMove3(c,'ex',id,MMIN[b].x));});});
  if(cur&&(cur.md==='q'||cur.md==='h')){mmEstab(cur).sin.forEach(function(sid){var r=MMSN.filter(function(x){return x[0]===sid;})[0];if(r&&r[4])add.push(mmSkMove3(c,'syn',null,r[4]));});}
  Object.keys(M.ev||{}).forEach(function(id){var E=M.ev[id];for(var i=0;i<E.st;i++){var op=MMEV[id]&&MMEV[id][i]&&MMEV[id][i][E.ch[i]||0];if(op&&op[4])add.push(mmSkMove3(c,'ex',id,op[4]));}});
  (M.sp||[]).forEach(function(nid){var n=mmNode(nid);if(n&&n[6])add.push(mmSkMove3(c,'sp',null,n[6]));});
  Array.prototype.splice.apply(L,[L.length-2,0].concat(add));return L;};

/* --- menus e ações novas --- */
function mmMenuEnxerto(f,gx){var M=mmM(),F=mmF(f),mx=mmMaxGx(),o=[],usados={};gx.forEach(function(g){usados[g.slot]=1;});
  if(gx.length<mx){mmFormas().forEach(function(id){var G=mmF(id);if(id===f||(M.fm[id]||0)<2)return;MMS.forEach(function(s){var sl=s[0];if(!G.pt[sl]||F.pt[sl]||usados[sl])return;
    o.push(ob(G.e+' '+G.pt[sl][0],function(){pend=mmMenuEnxerto(f,gx.concat([{f:id,slot:sl}]));}));});});}
  o.push(ob('Concluir híbrido'+(gx.length?' ('+gx.length+' enxerto(s))':''),function(){mmSet('h',{f:f,gx:gx});}));
  o.push(ob('Concluir e guardar como forma',function(){if(mmSet('h',{f:f,gx:gx})){M.qm.push({n:'Híbrido '+mmNome(f)+(gx.length?' +'+gx.length:''),md:'h',f:f,gx:gx});if(M.qm.length>4)M.qm.shift();}}));
  return{x:'🧬 Híbrido de '+mmNome(f),d:'Enxertos: '+gx.length+' de '+mx+'. '+mmPrevia({md:'h',f:f,gx:gx})+' O corpo só comporta uma estrutura por espaço: você enxerta só o que a espécie base não tem.',o:o};}
function mmMenuEvoluir(){var M=mmM(),o=[];
  Object.keys(M.fm).forEach(function(id){var P=mmEvProx(id);if(!P)return;var prontos=P.filter(function(p){return!p.falta.length;});
    o.push(ob(mmF(id).e+' '+mmNome(id)+(prontos.length?' (pronto)':' (faltam exigências)'),function(){
      if(!prontos.length){lg(mmNome(id)+' ainda não evolui. Falta: '+P.map(function(p){return p.n+': '+p.falta.join('; ');}).join(' | ')+'.');return;}
      if(prontos.length===1){mmEvoluir(id,prontos[0].i);return;}
      var sug=mmEvSugere(id);pend={x:'🧬 Ramo evolutivo de '+mmNome(id),d:'Sua experiência favorece '+(P[sug]?P[sug].n:'nenhum ramo')+'. Você decide.',o:prontos.map(function(p){return ob(p.n+' ('+mmFxTxt(p.fx).join(', ')+')'+(p.i===sug?' ★':''),function(){mmEvoluir(id,p.i);});})};}));});
  if(!o.length)o.push(ob('Nenhuma espécie com evolução disponível',function(){}));
  return{x:'🧬 Evolução das espécies',d:'A evolução depende de experiência com a espécie, de como você a usa, de habitats, alimentação, eventos e desafios. Ramos alternativos seguem a experiência acumulada.',o:o};}
function mmMenuEcologia(){var s=MMEST[mmEstacao()],t=[];
  Object.keys(MMHB).forEach(function(h){var ps=Object.keys(MMX).filter(function(id){return MMX[id].hb.indexOf(h)>=0;}).map(function(id){return MMF[id].n+' ('+mmAbund(id,h)+')';});t.push(MMHB[h].n+': '+ps.join(', ')+'.');});
  return{x:'🌿 Ecologia ('+s+')',d:t.join(' '),o:[ob('Ok',function(){})]};}
mact('mm_explorar','Explorar em busca de espécimes','Explora um habitat. As capacidades da forma atual abrem áreas profundas. Custa 12 de energia.',function(m){return!!m.mm;},function(){var m=S.me;if(m.en<12){msg('Você precisa de 12 de energia.');return false;}m.en-=12;XP=function(){return mmMenuExplorar();};return true;});
mact('mm_estudar','Estudar amostras','Transforma amostras acumuladas em uma forma de espécie rara.',function(m){var M=m.mm;return!!M&&Object.keys(M.am||{}).some(function(id){return!M.fm[id]&&M.am[id]>=((MMX[id]||{}).aq==='raro'?5:3);});},function(){XP=function(){return mmMenuEstudar();};return true;});
mact('mm_evoluir','Evoluir uma espécie','Evolui uma forma que cumpriu as exigências da linhagem.',function(m){return!!m.mm&&Object.keys(m.mm.fm).some(function(id){return!!MMEV[id];});},function(){XP=function(){return mmMenuEvoluir();};return true;});
mact('mm_especializar','Especialização','Gasta pontos nas árvores Predador, Guardião e Quimérico.',function(m){return!!m.mm&&m.mm.lv>=1;},function(){XP=function(){return mmMenuEspec(null);};return true;});
mact('mm_ecologia','Observar a ecologia','Mostra a abundância de cada espécie por habitat e a estação.',function(m){return!!m.mm;},function(){XP=function(){return mmMenuEcologia();};return true;});
FREE.mm_estudar=1;FREE.mm_evoluir=1;FREE.mm_especializar=1;FREE.mm_ecologia=1;

/* --- interface: mais seções na aba Metamorfo e nova aba Catálogo --- */
var _mmBarra=mmBarra;mmBarra=function(){var h=_mmBarra(),M=mmM();if(!h||!M)return h;return h+'<div class="kv"><span>Estação</span><span>'+MMEST[mmEstacao()]+'</span></div>'+(M.spp?'<div class="kv"><span>Pontos de especialização</span><span>'+M.spp+'</span></div>':'');};
var _mmHtml=mmHtml;mmHtml=function(){var o=_mmHtml(),M=mmM();if(!M)return o;
  var ev=Object.keys(M.fm).filter(function(id){return MMEV[id];});
  if(ev.length)o+='<h4>Evolução</h4>'+ev.map(function(id){var P=mmEvProx(id),E=mmEvE(id);return srow(mmF(id).e,mmNome(id)+' · estágio '+E.st+' · experiência '+Math.floor(E.xp||0),P?P.map(function(p){return p.n+(p.falta.length?' (falta: '+p.falta.join('; ')+')':' (pronto)');}).join(' | '):'Linhagem completa.');}).join('');
  var ins=Object.keys(M.in||{}).filter(function(id){return M.in[id].fam>0||M.in[id].dom>0;});
  if(ins.length)o+='<h4>Instinto bestial</h4>'+ins.map(function(id){var I=M.in[id],D=MMIN[mmEspBase(id)[0]];return srow('🐾',mmF(id).n,'Familiaridade '+Math.floor(I.fam)+' (experiência geral com a espécie) · Domínio '+I.dom+' (uso das habilidades)'+(D?' · Instintos: '+D.p.map(function(p){return p[1]+(I.fam>=p[0]?' ✔':' ('+p[0]+')');}).join(', ')+' · Técnica exclusiva: '+D.x[1]+(I.dom>=30?' ✔':' (domínio 30)'):'')+'.');}).join('');
  o+='<h4>Especialização ('+(M.spp||0)+' pontos'+(M.foco?', foco '+MMSP[M.foco].n:'')+')</h4>'+Object.keys(MMSP).map(function(c){return srow(MMSP[c].e,MMSP[c].n,MMSP[c].nos.map(function(n){return(M.sp.indexOf(n[0])>=0?'✔ ':'')+n[1];}).join(' → ')+'.');}).join('');
  o+='<h4>Ecologia ('+MMEST[mmEstacao()]+')</h4>'+srow('🌿','Habitats e espécies','Use a ação Observar a ecologia. Caçar demais uma espécie a faz sumir, desequilibra predadores e presas e pode causar pragas e ataques a povoados.');
  return o;};
var _stcat=stat;stat=function(){_stcat();var b=$('stabs'),e=$('stat');if(!b||!e||!S.me||!S.me.tr||!S.me.mm)return;
  b.insertAdjacentHTML('beforeend','<button class="btn '+(stab==='cat'?'':'alt')+'" onclick="stTab(\'cat\')">Catálogo</button>');if(stab==='cat')e.innerHTML=mmCatHtml();};
