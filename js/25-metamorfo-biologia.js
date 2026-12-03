/* ===== v16a: Metamorfo, expansão biológica =====
   Catálogo biológico, aquisição de espécimes com condições, ecologia, evolução das espécies e herança genética
   (compatibilidade, estabilidade, sinergias). Amplia js/23 e js/24 sem remover nada: as mecânicas anteriores
   continuam, agora com mais camadas. Tabelas em data/metamorfo-expansao.js.

   Estado novo (opcional em saves antigos), dentro de S.me.mm:
   ev {espécie: {st estágio, ch ramos escolhidos, xp, af afinidades, dv devoradas}}, am amostras, or origem de cada forma,
   rg registro de espécimes encontrados, hv visitas por habitat, in {espécie: {fam familiaridade, dom domínio}},
   sp nós de especialização aprendidos, spp pontos, foco, dc descobertas {rec, sn, ts, lend}, wv eventos vividos, reg último habitat;
   S.eco = população de cada espécie por habitat. */

/* --- fusão dos dados novos nos originais --- */
Object.keys(MMNEW).forEach(function(id){MMF[id]=MMNEW[id];});
MMNS.forEach(function(s){MMS.push(s);});
MMFUH.forEach(function(r){MMFU.push(r);});
var MMXT={dragao:['res_elem'],golem:['res_fis'],fenix:['fogo','res_elem'],basilisco:['veneno'],serpente:['veneno'],escorpiao:['veneno'],aranha:['veneno'],crocodilo:['aquatico'],manticora:['veneno'],wyvern:['veneno']};
Object.keys(MMX).forEach(function(id){var F=MMF[id],X=MMX[id];if(!F)return;F.gt=F.gt||{};
  (X.gx||[]).forEach(function(g){F.pt[g[0]]=[g[1],g[2]];F.gt[g[0]]=g[3];});});
/* criaturas novas não são humanas nem têm tipo de alvo próprio no combate */
var _humx=hum;hum=function(n){return _humx(n)&&!/Tigre|Águia|Aguia|Serpente|Basilisco|Mantícora|Manticora|Hipogrifo|Crocodilo|Toupeira|Escorpi|Fenrir|Roc,/.test(n);};
var _monx=mon;mon=function(n){if(/Tigre|Serpente|Hipogrifo|Mantícora|Manticora|Crocodilo|Toupeira|Escorpi|Fenrir/.test(n))return{k:'wolf',tg:'fera'};
  if(/Águia|Aguia|Roc,/.test(n))return{k:'owl',tg:'fera'};if(/Basilisco/.test(n))return{k:'dragon',tg:'drag'};return _monx(n);};

/* --- utilidades --- */
function mmEstacao(){return Math.floor((S.week||0)/13)%4;}
function mmWev(id){var M=mmM();return M&&M.wv&&M.wv[id]||0;}
function mmFam(id){var F=mmF(id);if(F&&F.ps)return(MMX[F.ps[0]]||{}).fam||'mamifero';return(MMX[id]||{}).fam||'mamifero';}
function mmRar(id){var F=mmF(id);return F?F.t:1;}
var MMRN=['Comum','Incomum','Raro','Épico','Lendário'];
/* habitat atual: o do combate em curso ou o último explorado há pouco */
function mmHabAtual(){var M=mmM(),c=S.cb;if(c&&c.env&&MMENV[c.env])return MMENV[c.env];if(M&&M.reg&&S.week-(M.regw||0)<=2)return M.reg;return null;}

/* --- evolução: nome, efeitos e exigências --- */
function mmEvE(id){var M=mmM();M.ev=M.ev||{};if(!M.ev[id])M.ev[id]={st:0,ch:[],xp:0,af:{},dv:0};return M.ev[id];}
function mmNome(id){var F=mmF(id),M=mmM(),E=M&&M.ev&&M.ev[id];if(!F)return id;if(E&&E.st>0&&MMEV[id]){var n=MMEV[id][E.st-1][E.ch[E.st-1]||0];if(n)return n[0];}return F.n;}
function mmEvFx(id){var M=mmM(),E=M&&M.ev&&M.ev[id],o={};if(!E||!MMEV[id])return o;
  for(var i=0;i<E.st;i++){var op=MMEV[id][i]&&MMEV[id][i][E.ch[i]||0];if(op)for(var k in op[3])o[k]=(o[k]||0)+op[3][k];}return o;}
function mmEvXp(id,n,af){var M=mmM();if(!M||!M.fm[id]||!MMEV[id])return;var E=mmEvE(id);E.xp=(E.xp||0)+n;if(af)E.af[af]=(E.af[af]||0)+Math.max(1,n);}
function mmAff(id,k,n){var M=mmM();if(!M||!M.fm[id]||!k)return;var E=mmEvE(id);E.af[k]=(E.af[k]||0)+(n||1);}
function mmEvReq(id,q){var M=mmM(),E=mmEvE(id),f=[];
  if(q.xp&&(E.xp||0)<q.xp)f.push('experiência com a espécie '+Math.floor(E.xp||0)+' de '+q.xp);
  if(q.ms&&(M.fm[id]||0)<q.ms)f.push('domínio '+q.ms+' da forma');
  if(q.hb&&((M.hv||{})[q.hb[0]]||0)<q.hb[1])f.push('explorar '+MMHB[q.hb[0]].n+' '+q.hb[1]+' vezes ('+((M.hv||{})[q.hb[0]]||0)+')');
  if(q.dev&&(E.dv||0)<q.dev)f.push('devorar '+q.dev+' carcaças da espécie ('+(E.dv||0)+')');
  if(q.lv&&M.lv<q.lv)f.push('nível '+q.lv+' de Metamorfo');
  if(q.wev&&mmWev(q.wev[0])<q.wev[1])f.push('viver um evento: '+WEV[q.wev[0]].n);
  if(q.lend&&!((M.dc||{}).lend||{})[q.lend])f.push('enfrentar '+MMLEND[q.lend].n);
  if(q.item&&!owns(q.item))f.push('possuir o artefato '+(REG[q.item]?REG[q.item].n:q.item));
  return f;}
/* próximo nível da linhagem: devolve opções com o que falta para cada uma */
function mmEvProx(id){var M=mmM(),E=mmEvE(id),L=MMEV[id];if(!L||E.st>=L.length)return null;
  return L[E.st].map(function(op,i){return{i:i,n:op[0],af:op[1],q:op[2],fx:op[3],sk:op[4],falta:mmEvReq(id,op[2])};});}
function mmEvoluir(id,i){var M=mmM(),E=mmEvE(id),P=mmEvProx(id);if(!P||!P[i]||P[i].falta.length)return false;
  var op=P[i];E.ch[E.st]=i;E.st++;M.spp=(M.spp||0)+1;
  lg('🧬 '+MMF[id].e+' '+MMF[id].n+' evoluiu: '+op.n+'.');
  showCards([{t:op.af==='lg'?'EVOLUÇÃO LENDÁRIA':'EVOLUÇÃO',r:Math.min(5,MMF[id].t+(op.af==='lg'?2:1)),e:MMF[id].e,h:hh(op.n),n:op.n,s:'Linhagem de '+MMF[id].n,fx:mmFxTxt(op.fx).concat(op.sk?['Nova habilidade: '+op.sk[1]]:[]),how:'Estágio '+E.st+' da linhagem.',rn:RN[Math.min(5,MMF[id].t+(op.af==='lg'?2:1))]}]);
  return true;}
/* o ramo que a experiência favorece, entre as opções viáveis */
function mmEvSugere(id){var E=mmEvE(id),P=mmEvProx(id)||[],best=-1,bi=-1;P.forEach(function(p){if(p.falta.length)return;var s=(E.af[p.af]||0);if(s>best){best=s;bi=p.i;}});return bi;}

/* --- genética: genes de uma transformação, estabilidade, custo e sinergias --- */
function mmGeneTags(id,slot){var F=mmF(id),base=id,t=(MMGT[slot]||[]).slice();if(F&&F.ps)base=F.ps[0];
  (MMXT[id]||(F&&F.ps?(MMXT[F.ps[0]]||[]).concat(MMXT[F.ps[1]]||[]):[])).forEach(function(x){t.push(x);});
  if(F&&F.gt&&F.gt[slot])F.gt[slot].forEach(function(x){t.push(x);});return t;}
function mmGenes(cur){var L=[];if(!cur)return L;
  if(cur.md==='q'||cur.md==='p'){Object.keys(cur.parts||{}).forEach(function(s){L.push({f:cur.parts[s],slot:s,tags:mmGeneTags(cur.parts[s],s)});});}
  else if(cur.md==='h'||cur.md==='c'){var F=mmF(cur.f);Object.keys(F.pt).forEach(function(s){L.push({f:cur.f,slot:s,tags:mmGeneTags(cur.f,s),base:1});});
    (cur.gx||[]).forEach(function(g){L.push({f:g.f,slot:g.slot,tags:mmGeneTags(g.f,g.slot),graft:1});});}
  return L;}
function mmTemSin(tags,G){var a=tags[0],b=tags[1],ia=-1;
  for(var i=0;i<G.length;i++){if(G[i].tags.indexOf(a)>=0){for(var j=0;j<G.length;j++){if(j!==i&&G[j].f!==G[i].f&&G[j].tags.indexOf(b)>=0)return true;}}}return false;}
function mmSpec(flag){var M=mmM();if(!M||!M.sp)return false;return M.sp.some(function(id){for(var c in MMSP){for(var i=0;i<MMSP[c].nos.length;i++){if(MMSP[c].nos[i][0]===id&&MMSP[c].nos[i][7]===flag)return true;}}return false;});}
function mmEstab(cur){var r={est:100,custo:0,mult:1,sin:[],conf:[],pos:[],ns:1,n:0,reduz:1};if(!cur)return r;
  var G=mmGenes(cur),sp={},ids,i,j;G.forEach(function(g){sp[g.f]=1;});ids=Object.keys(sp);r.ns=ids.length;r.n=G.length;
  var F0=cur.f?mmF(cur.f):null,graf=(cur.gx||[]).length;
  if(cur.md==='p'){r.custo=0;return r;}
  if(cur.md==='c'){r.custo=Math.max(1,1+Math.floor((F0?F0.t:1)/2));return r;}
  var pos=0,neg=0;
  for(i=0;i<ids.length;i++)for(j=i+1;j<ids.length;j++){var fa=mmFam(ids[i]),fb=mmFam(ids[j]);
    if(fa===fb){pos++;r.pos.push(fa);}else{var v=MMCP[[fa,fb].sort().join('|')]||0;if(v>0){pos++;r.pos.push(fa+'|'+fb);}else if(v<0){neg++;r.conf.push(fa+'|'+fb);}}}
  MMSN.forEach(function(rule){if(mmTemSin(rule[1],G))r.sin.push(rule[0]);});
  var nExtra=cur.md==='h'?graf:Math.max(0,r.n-1),pen=mmSpec('mestre')?.5:1;
  r.est=100-8*(r.ns-1)-3*Math.max(0,nExtra-1)*pen+6*pos-16*neg+8*r.sin.length+(mmSpec('estab8')?8:0)+(mmSpec('mestre')?8:0);
  r.est=Math.max(10,Math.min(100,r.est));
  r.custo=Math.max(1,(cur.md==='h'?1+2*graf+Math.floor((F0?F0.t:1)/2):1+r.ns+Math.floor(r.n/2))-(mmSpec('custo1')?1:0));
  r.mult=Math.max(.4,Math.min(1,r.est/100))*Math.max(.6,1-.05*Math.max(0,nExtra-1)*pen);
  r.reduz=r.est<60?.8:1;return r;}
function mmAssin(cur){if(!cur)return'';if(cur.md==='q')return'q:'+Object.keys(cur.parts).sort().map(function(s){return s+cur.parts[s];}).join(',');
  if(cur.md==='h')return'h:'+cur.f+':'+(cur.gx||[]).map(function(g){return g.slot+g.f;}).sort().join(',');return cur.md+':'+(cur.f||'');}
/* o jogador só vê a estabilidade de combinações que já testou */
function mmPrevia(cur){var M=mmM(),s=mmAssin(cur),t=M.dc&&M.dc.ts&&M.dc.ts[s];if(t===undefined)return'Combinação ainda não testada: estabilidade e sinergias desconhecidas.';
  return'Estabilidade já observada: '+t+' de 100.';}
function mmDescobre(cur){var M=mmM();M.dc=M.dc||{};M.dc.ts=M.dc.ts||{};M.dc.sn=M.dc.sn||{};var E=mmEstab(cur),s=mmAssin(cur);if(cur.md!=='q'&&cur.md!=='h')return;
  if(M.dc.ts[s]===undefined){M.dc.ts[s]=Math.round(E.est);
    E.sin.forEach(function(id){if(!M.dc.sn[id]){M.dc.sn[id]=1;var r=MMSN.filter(function(x){return x[0]===id;})[0];lg('🧬 Descobriu uma sinergia: '+r[2]+'.');mmXp(4);}});
    if(E.conf.length)lg('⚠️ Combinação instável: características incompatíveis. Estabilidade '+Math.round(E.est)+'.');
    else if(E.est<60)lg('⚠️ Combinação pouco estável: estabilidade '+Math.round(E.est)+'.');}}
function mmSinFx(E){var o={},k=mmSpec('sin15')?1.5:1;E.sin.forEach(function(id){var r=MMSN.filter(function(x){return x[0]===id;})[0];for(var q in r[3])o[q]=(o[q]||0)+r[3][q]*k;});return o;}

/* --- capacidades de exploração da transformação atual --- */
function mmCaps(){var M=mmM(),cur=M&&M.cur,c={};if(!cur)return c;
  var sp=function(id){var F=mmF(id);var ids=F&&F.ps?F.ps:[id];ids.forEach(function(x){((MMX[x]||{}).cap||[]).forEach(function(k){c[k]=1;});});};
  if(cur.md==='c'||cur.md==='h')sp(cur.f);
  mmGenes(cur).forEach(function(g){if(!g.base)g.tags.forEach(function(t){if(['voo','aquatico','sentidos','veloz','resistente','escalada','subterraneo'].indexOf(t)>=0)c[t]=1;});});
  return c;}

/* --- ecologia --- */
function mmEco(){if(!S.eco){S.eco={p:{},d:{},a:{}};Object.keys(MMX).forEach(function(id){MMX[id].hb.forEach(function(h){S.eco.p[h+'|'+id]=Math.max(1,Math.round(MMX[id].rar*1.2));});});}return S.eco;}
function mmPres(id,hab){var E=mmEco(),X=MMX[id],k=hab+'|'+id;if(!X||(E.p[k]||0)<1)return false;if(E.d[k]&&E.d[k]>S.week)return false;
  return!X.est.length||X.est.indexOf(mmEstacao())>=0;}
function mmEcoCaca(id,hab){var E=mmEco(),X=MMX[id];if(!X)return;hab=hab||mmHabAtual();if(!hab||X.hb.indexOf(hab)<0)hab=X.hb[0];var k=hab+'|'+id;
  E.p[k]=Math.max(0,(E.p[k]||0)-1);if(E.p[k]<1&&!(E.d[k]&&E.d[k]>S.week)){E.d[k]=S.week+8;lg('🌿 '+MMF[id].n+' desapareceu temporariamente em '+MMHB[hab].n+': foi caçado demais.');
    X.pd.forEach(function(q){var kk=hab+'|'+q;if(E.p[kk])lg('Os predadores de '+MMF[id].n+' ('+MMF[q].n+') passam fome em '+MMHB[hab].n+'.');});
    Object.keys(MMX).forEach(function(q){if(MMX[q].pd.indexOf(id)>=0){} });}}
function mmAbund(id,hab){var E=mmEco(),X=MMX[id],p=E.p[hab+'|'+id]||0,r=p/(X.rar*2);if(!mmPres(id,hab))return p<1?'ausente':'migrou';return r>.6?'abundante':r>.3?'comum':'escassa';}
function mmEcoTick(){var E=mmEco(),m=S.me,w=W();var fome={},praga={};
  Object.keys(E.p).forEach(function(k){var a=k.split('|'),h=a[0],id=a[1],X=MMX[id];if(!X)return;var cap=X.rar*2,p=E.p[k];if(E.d[k]&&E.d[k]>S.week)return;
    var pd=0;X.pd.forEach(function(q){pd+=E.p[h+'|'+q]||0;});
    if(E.d[k]){delete E.d[k];p=Math.max(p,.6);}
    var g=X.rep*p*(1-p/cap);if(!pd&&X.pd.length)g*=1.3;if(p<1)g+=.06;p=p+g;
    X.pr.forEach(function(q){var kk=h+'|'+q;if(E.p[kk]>0)E.p[kk]=Math.max(0,E.p[kk]-.015*p);});
    if(X.pr.length){var tot=0,tc=0;X.pr.forEach(function(q){tot+=E.p[h+'|'+q]||0;tc+=MMX[q]?MMX[q].rar*2:0;});if(tc&&tot<.25*tc){p=Math.max(0,p-.05*p);if(p>=3)fome[k]=1;}}
    if(!X.pd.length&&p>cap*1.35&&!X.pr.length)praga[k]=1;
    if(!X.pr.length&&X.pd.length&&pd===0&&p>cap*1.2)praga[k]=1;
    E.p[k]=Math.max(0,Math.min(cap*1.6,p));});
  Object.keys(fome).forEach(function(k){if(rnd()<.1){var id=k.split('|')[1],h=k.split('|')[0],l=Math.min(m.m,ri(10,30));lm(l);w.md=Math.max(0,w.md-1);lg('🐾 '+MMF[id].n+' faminto desceu de '+MMHB[h].n+' e atacou um povoado: perdas de '+l+'.');}});
  Object.keys(praga).forEach(function(k){if(rnd()<.1){var id=k.split('|')[1],l=Math.min(m.m,ri(10,25)*(m.job==='Agricultor'?2:1));lm(l);w.md=Math.max(0,w.md-1);lg('🌾 '+MMF[id].n+' em excesso devastou plantações: perdas de '+l+'.');}});}
function mmEcoEvento(id){var E=mmEco();Object.keys(E.p).forEach(function(k){var X=MMX[k.split('|')[1]];if(!X)return;
  if(id==='horda'&&X.pr.length)E.p[k]=Math.min(X.rar*3,E.p[k]*1.4);if(id==='epidemia')E.p[k]=E.p[k]*.85;if(id==='fome')E.p[k]=E.p[k]*.9;});}
var _wevim=wevIniciar;wevIniciar=function(id,o){var ev=_wevim(id,o);if(mmM())mmEcoEvento(id);return ev;};
var _wevfm=wevFim;wevFim=function(ev){_wevfm(ev);var M=mmM();if(M){M.wv=M.wv||{};M.wv[ev.id]=(M.wv[ev.id]||0)+1;}};

/* --- aquisição com condições --- */
function mmCondOk(id){var X=MMX[id]||{},c=X.cond,M=mmM();if(!c)return true;var h=mmHabAtual();
  if(c.hb&&(!h||c.hb.indexOf(h)<0))return false;if(c.est&&c.est.indexOf(mmEstacao())<0)return false;if(c.lv&&M.lv<c.lv)return false;return true;}
function mmCondTxt(id){var X=MMX[id]||{},c=X.cond;if(!c)return'';var t=[];if(c.hb)t.push('em '+c.hb.map(function(h){return MMHB[h].n;}).join(' ou '));if(c.est)t.push('no '+c.est.map(function(e){return MMEST[e].toLowerCase();}).join('/'));if(c.lv)t.push('com nível '+c.lv+' de Metamorfo');return t.join(', ');}
function mmRegistra(id){var M=mmM();M.rg=M.rg||{};M.rg[id]=(M.rg[id]||0)+1;}
/* tenta aprender a forma por um dos caminhos. Espécies de estudo e raras podem falhar e deixar só amostras. */
function mmTentaForma(id,via,how){var M=mmM(),X=MMX[id]||{},aq=X.aq||'livre';if(!M||M.fm[id])return false;M.am=M.am||{};
  var livre=aq==='livre'||via==='evento'||via==='estudo'||via==='vinculo',ok=livre;
  if(!ok){var p=aq==='estudo'?(mmCondOk(id)?.6:.2):(mmCondOk(id)?.35:.08);ok=rnd()<p;}
  if(ok){return mmAprender(id,how||'Espécime obtido.',1,via);}
  M.am[id]=(M.am[id]||0)+1;lg('🧪 O espécime de '+MMF[id].n+' não serviu para a forma, mas rendeu uma amostra ('+M.am[id]+' de '+(aq==='raro'?5:3)+'). '+(mmCondTxt(id)?'Melhores chances '+mmCondTxt(id)+'.':''));return false;}
function mmKill(nm){var M=mmM(),id=mmMatch(nm);if(!id)return;mmRegistra(id);mmEcoCaca(id);
  var rare=S.mmrare&&S.mmrare.id===id;if(rare)S.mmrare=null;
  if(!M.fm[id])mmTentaForma(id,rare?'evento':'derrotado','Derrotou '+nm+' em combate.');
  M.carc[id]=Math.min(3,(M.carc[id]||0)+1);lg('Guardou a carcaça de '+MMF[id].n+' para devorar depois.');
  if(M.cur){mmXp(2);var cur=M.cur,fs={};if(cur.f)fs[cur.f]=1;Object.keys(cur.parts||{}).forEach(function(s){fs[cur.parts[s]]=1;});Object.keys(fs).forEach(function(f){mmEvXp(f,3,'pred');});}}
/* estudar amostras: transforma amostras em forma */
function mmMenuEstudar(){var M=mmM(),o=[];M.am=M.am||{};
  Object.keys(M.am).forEach(function(id){var X=MMX[id],need=X.aq==='raro'?5:3;if(M.fm[id]||M.am[id]<need)return;var cost=10*MMF[id].t;
    o.push(ob(MMF[id].e+' '+MMF[id].n+' ('+M.am[id]+' amostras, '+cost+' de energia)',function(){if(S.me.en<cost){lg('Você precisa de '+cost+' de energia.');return;}S.me.en-=cost;M.am[id]-=need;mmAprender(id,'Estudou amostras de '+MMF[id].n+'.',1,'estudo');}));});
  if(!o.length)o.push(ob('Nenhuma espécie com amostras suficientes',function(){}));
  return{x:'🧪 Estudar amostras',d:'Espécies difíceis exigem amostras acumuladas: 3 das de estudo e 5 das raras. Estudá-las ensina a forma sem depender de sorte.',o:o};}

/* --- catálogo biológico --- */
function mmPct(f){return f.toFixed?Math.round(f*100):f;}
function mmCompat(id){var fa=mmFam(id),bons=[],ruins=[];['mamifero','ave','reptil','aracnideo','constructo','draconico','mistico','quimerico'].forEach(function(o){if(o===fa)return;var v=MMCP[[fa,o].sort().join('|')]||0;if(v>0)bons.push(MMFAMN[o]);else if(v<0)ruins.push(MMFAMN[o]);});
  return'combina bem com '+(bons.join(', ')||'ninguém em especial')+'; conflita com '+(ruins.join(', ')||'ninguém');}
var MMFAMN={mamifero:'mamíferos',ave:'aves',reptil:'répteis',aracnideo:'aracnídeos',constructo:'constructos',draconico:'dracônicos',mistico:'místicos',quimerico:'quimeras naturais'};
function mmFicha(id){var M=mmM(),F=mmF(id),X=MMX[id]||{},ms=M.fm[id]||0,E=M.ev&&M.ev[id]||{st:0,ch:[],xp:0,af:{}},o=[];
  o.push('Classificação: '+(X.cl||'Forma única de fusão')+'. Raridade: '+MMRN[F.t-1]+'.');
  o.push('Origem: '+(M.or&&M.or[id]?M.or[id]:ms?'desconhecida':'ainda não obtida')+(X.or?'. Natural: '+X.or:'')+'.');
  if(X.hb)o.push('Habitat: '+X.hb.map(function(h){return MMHB[h].n;}).join(', ')+(X.est&&X.est.length?' ('+X.est.map(function(e){return MMEST[e].toLowerCase();}).join(', ')+')':'')+'.');
  o.push('Atributos (forma completa): '+mmFxTxt(F.fx).join(', ')+'.');
  if(ms){o.push('Habilidades: '+F.sk.map(function(s){return s[1];}).join(', ')+'.');o.push('Passivas: '+F.pv[0][0]+(F.pv[1]?(ms>=3?', '+F.pv[1][0]+' (permanente)':', '+F.pv[1][0]+' (domínio 3)'):'')+'.');}
  if(X.ft)o.push('Físico: '+X.ft+' Especial: '+X.es);
  if(X.mv)o.push('Movimentação: '+X.mv+' Sentidos: '+X.ss+' Comportamento: '+X.cm);
  if(X.pr){var rp=X.rep>=.18?'rápida':X.rep>=.08?'moderada':'lenta';o.push('Ecologia: reprodução '+rp+'; presas: '+(X.pr.map(function(p){return MMF[p].n;}).join(', ')||'nenhuma')+'; predadores: '+(X.pd.map(function(p){return MMF[p].n;}).join(', ')||'nenhum')+'. Variações regionais: '+X.hb.map(function(h){return MMHB[h].n;}).join(', ')+'.');}
  if(X.vb)o.push('Vantagens ambientais: '+X.vb.map(function(h){return MMHB[h].n;}).join(', ')+'. Desvantagens: '+X.ds.map(function(h){return MMHB[h].n;}).join(', ')+'.');
  var L=MMEV[id];if(L){var nomes=['Estágio base: '+F.n].concat(L.map(function(lv,i){return(E.st>i?'✔ ':'')+lv.map(function(op){return op[0];}).join(' ou ');}));
    o.push('Linhagem: '+nomes.join(' → ')+'.');var P=mmEvProx(id);if(P)o.push('Potencial: '+P.map(function(p){return p.n+(p.falta.length?' (falta: '+p.falta.join('; ')+')':' (pronto)');}).join(' | ')+'.');else o.push('Potencial: linhagem completa.');}
  else o.push('Potencial de evolução: nenhum conhecido.');
  o.push('Compatibilidade genética: '+mmCompat(id)+'.');
  var tr=['parcial'];if(M.lv>=2)tr.push('híbrida');if(M.lv>=3&&ms>=2)tr.push('completa');if(M.lv>=4&&ms>=2)tr.push('quimera (partes)');o.push('Transformações liberadas: '+(ms?tr.join(', '):'nenhuma (forma ainda não aprendida)')+'.');
  return o.join(' ');}
function mmCatHtml(){var M=mmM(),o='';if(!M)return'<p class="sd">Desperte a classe Metamorfo para abrir o catálogo biológico.</p>';
  var ids=mmFormas(),conhecidas=ids.filter(function(id){return M.fm[id];}),amostras=ids.filter(function(id){return!M.fm[id]&&((M.am||{})[id]||(M.rg||{})[id]);}),ocultas=ids.length-conhecidas.length-amostras.length;
  o+='<h4>Catálogo biológico ('+conhecidas.length+' de '+ids.length+' espécies)</h4>';
  o+=conhecidas.map(function(id){var F=mmF(id),E=M.ev&&M.ev[id];return srow(F.e,mmNome(id)+' · domínio '+M.fm[id]+' de 3'+(E&&E.st?' · estágio '+E.st:''),mmFicha(id));}).join('')||'<p class="sd">Nenhuma espécie registrada.</p>';
  if(amostras.length)o+='<h4>Espécimes sem forma</h4>'+amostras.map(function(id){var F=mmF(id),X=MMX[id]||{};return srow(F.e,F.n+' · '+((M.am||{})[id]||0)+' amostra(s)','Registrada, mas a forma ainda não foi aprendida. '+(mmCondTxt(id)?'Melhores chances '+mmCondTxt(id)+'. ':'')+'Estude amostras para aprendê-la.');}).join('');
  if(ocultas>0)o+=srow('❔',ocultas+' espécies ainda não encontradas','Explore habitats, derrote criaturas, compre no mercado negro ou faça fusões para descobri-las.',1);
  var dc=M.dc||{},ns=Object.keys(dc.sn||{});if(ns.length)o+='<h4>Descobertas genéticas</h4>'+ns.map(function(id){var r=MMSN.filter(function(x){return x[0]===id;})[0];return srow('🧬',r[2],'Etiquetas: '+r[1].join(' + ')+'. '+mmFxTxt(r[3]).join(', ')+'.');}).join('');
  return o;}
