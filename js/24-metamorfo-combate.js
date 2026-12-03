/* ===== v15b: Metamorfo em combate =====
   Estatísticas das formas (via FXs), menu de transformação dentro do combate, habilidades das formas
   e partes, feralização por turno e perda de controle. Estado e acesso em js/23-metamorfo.js. */

/* --- status das formas: somados aos efeitos de itens e passivas --- */
function mmFx(){var M=mmM();if(!M)return null;var o={},cur=M.cur,add=function(f,k){if(!f)return;for(var q in f)o[q]=(o[q]||0)+f[q]*k;};
  if(M.lv>1)add({dm:.01*(M.lv-1),df:.01*(M.lv-1)},1);
  Object.keys(M.fm).forEach(function(id){var F=mmF(id);if(F&&!F.cf&&M.fm[id]>=3&&F.pv&&F.pv[1])add(F.pv[1][2],1);});
  (M.sp||[]).forEach(function(nid){var n=mmNode(nid);if(n)add(n[5],1);});
  if(mmSpec('protetor'))add({df:.015},Math.min(4,(S.me.pets||[]).length));
  if(cur){var fs={},E=mmEstab(cur),mu=E.mult*E.reduz,ativ=function(id,k){fs[id]=Math.max(fs[id]||0,k);};
    if(cur.md==='h'||cur.md==='c'){var F=mmF(cur.f);
      if(F){var kk=cur.md==='c'?1:.65;add(F.fx,kk*(cur.md==='h'?mu:1));ativ(cur.f,cur.md==='c'?1:.7);
        if(mmSpec('bastiao')&&F.fx.df>=.1)add({df:F.fx.df*.15},kk);
        (cur.gx||[]).forEach(function(g){var G=mmF(g.f),P=G&&G.pt[g.slot];if(P)add(P[1],.8*mu);ativ(g.f,.4);});}}
    else Object.keys(cur.parts||{}).forEach(function(sl){var id=cur.parts[sl],G=mmF(id),P=G&&G.pt[sl];if(P)add(P[1],cur.md==='q'?mu:1);ativ(id,.5);});
    Object.keys(fs).forEach(function(id){var G=mmF(id);if(G&&G.pv&&G.pv[0]&&(M.fm[id]||0)>=1)add(G.pv[0][2],fs[id]);
      add(mmEvFx(id),fs[id]*(cur.md==='c'?1:cur.md==='h'?.65:.4));mmInstFx(id).forEach(function(f){add(f,fs[id]);});});
    if(cur.md==='q'&&cur.leg)add(cur.leg.fx,1);
    if(cur.md==='q'||cur.md==='h')add(mmSinFx(E),1);
    var c=S.cb;if(c&&c.env&&MMENV[c.env]){var hb=MMENV[c.env];
      Object.keys(fs).forEach(function(id){var G=mmF(id),ps=G&&G.ps?G.ps:[id];ps.forEach(function(x){var X=MMX[x]||{};
        if((X.vb||[]).indexOf(hb)>=0)add({dm:.05,df:.03},fs[id]/ps.length);if((X.ds||[]).indexOf(hb)>=0)add({dm:-.06,ev:-.04},fs[id]/ps.length);});});}}
  return o;}
var _fxmm=FXs;FXs=function(){var o=_fxmm(),f=mmFx();if(f)for(var k in f)o[k]=(o[k]||0)+f[k];return o;};

/* --- botões: Transformação (sempre visível), menu e habilidades agrupadas por espécie --- */
var _cofm=catOf;catOf=function(v){if(v.mmb)return['base',''];if(v.ut==='mm')return['hab',v.grp];return _cofm(v);};
function mmSkMove(c,id,s,q){var M=mmM(),cur=M.cur,F=mmF(id),ms=M.fm[id]||1,slot=s[3],lock='',ativa=false,imp=false,e=c.e;
  if(slot==='full'){ativa=!!cur&&cur.md==='c'&&cur.f===id;if(!ativa)lock='Exige transformação completa em '+F.n+'.';}
  else if(slot==='q'){ativa=!!cur&&cur.md==='q'&&!!cur.leg&&cur.leg.sk&&cur.leg.sk[0]===s[0];}
  else{ativa=!!cur&&(((cur.md==='h'||cur.md==='c')&&cur.f===id)||((cur.md==='p'||cur.md==='q')&&!!cur.parts&&cur.parts[slot]===id)||(cur.md==='h'&&(cur.gx||[]).some(function(g){return g.f===id&&g.slot===slot;})));imp=!ativa;}
  if(!lock&&s[5]===0&&e.dist>0)lock='Exige combate corpo a corpo.';
  var dom=((M.in||{})[id]||{}).dom||0,mod=imp?.85:(cur&&cur.md==='h'?1.1:cur&&cur.md==='c'?1.15:1),P=s[6]*(1+.12*(ms-1))*(1+.04*(M.lv-1))*mod*(1+Math.min(.25,dom/200)),cost=Math.round(s[4]*(imp?1.4:1)*(1-Math.min(.2,dom/250)));
  return{id:'mm-'+s[0]+'@'+id,n:s[1]+(imp?' (parcial improvisada)':''),k:'u',ut:'mm',sk:s,fid:id,imp:imp,pw:P,c:cost,grp:q?'Metamorfo: Quimera':'Metamorfo: '+F.n,lock:lock?1:0,
    tip:lock||(s[2]+(imp?' Sem a parte transformada, custa mais e rende menos.':'')+' Custa '+cost+'.')};}
function mmMovesMenu(c){var M=mmM(),g=c.mmenu,L=[],mk=function(n,o){var v={id:'mm-mn-'+L.length,n:n,k:'u',ut:'mmenu',mmb:1,tip:o.tip||''};for(var q in o)v[q]=o[q];L.push(v);};
  if(g==='root'){
    mk('🐾 Parcial: uma parte do corpo (4)',{go:'p',tip:'Transforma só uma parte, como as mãos em garras.'});
    mk('🐺 Híbrida (8)'+(M.lv<2?' [nível 2]':''),M.lv<2?{lock:1,tip:'Exige nível 2 de Metamorfo.'}:{go:'h'});
    mk('🐲 Completa (12)'+(M.lv<3?' [nível 3]':''),M.lv<3?{lock:1,tip:'Exige nível 3 de Metamorfo.'}:{go:'c'});
    mk('🧬 Quimera guardada (10)'+(M.lv<4?' [nível 4]':''),M.lv<4?{lock:1,tip:'Exige nível 4 de Metamorfo.'}:{go:'q'});
    if(M.cur)mk('🧍 Voltar à forma humana',{set:{md:'rev'}});
    mk('✖️ Cancelar',{go:''});return L;}
  if(g==='p'){mmFormas().forEach(function(id){if(M.fm[id])mk(mmF(id).e+' '+mmF(id).n,{go:'p:'+id});});mk('⬅️ Voltar',{go:'root'});return L;}
  if(/^p:/.test(g)){var id=g.slice(2),F=mmF(id);MMS.forEach(function(s){if(F.pt[s[0]])mk(F.pt[s[0]][0],{set:{md:'p',f:id,slot:s[0]}});});mk('⬅️ Voltar',{go:'p'});return L;}
  if(g==='h'||g==='c'){mmFormas().forEach(function(id){var ms=M.fm[id]||0;if(!ms)return;var F=mmF(id);
    if(g==='c'&&ms<2)mk(F.e+' '+F.n+' (domínio 2 necessário)',{lock:1,tip:'Devore uma carcaça ou crie vínculo para dominar esta forma.'});else mk(F.e+' '+F.n,{set:{md:g,f:id}});});mk('⬅️ Voltar',{go:'root'});return L;}
  if(g==='q'){M.qm.forEach(function(q){mk((q.md==='h'?'🧬 ':'🧬 ')+q.n,{set:{md:q.md||'q',parts:q.parts,f:q.f,gx:q.gx}});});if(!M.qm.length)mk('Nenhuma quimera guardada (monte uma fora de combate)',{lock:1});mk('⬅️ Voltar',{go:'root'});return L;}
  mk('⬅️ Voltar',{go:'root'});return L;}
var _mvm=moves;moves=function(){var L=_mvm(),c=S.cb,M=mmM();if(!c||!M)return L;
  if(c.mmenu)return mmMovesMenu(c);
  var add=[{id:'mm-menu',n:'🐺 Transformação ('+(M.cur?mmNomeCur():'humano')+')',k:'u',ut:'mmenu',go:'root',mmb:1,tip:'Parcial, híbrida, completa ou quimera. Feralização '+Math.round(M.fer)+'.'}];
  Object.keys(M.fm).forEach(function(id){var F=mmF(id);if(F)F.sk.forEach(function(s){add.push(mmSkMove(c,id,s,false));});});
  if(M.cur&&M.cur.md==='q'&&M.cur.leg&&M.cur.leg.sk)add.push(mmSkMove(c,'quimera',M.cur.leg.sk,true));
  Array.prototype.splice.apply(L,[L.length-2,0].concat(add));return L;};

/* --- execução --- */
var _dumm=doUt;doUt=function(c,v){if(v.ut==='mmenu')return mmMenu(c,v);if(v.ut==='mm')return mmExec(c,v);return _dumm(c,v);};
function mmMenu(c,v){var m=S.me;
  if(v.go!==undefined){c.mmenu=v.go||null;cbUpd();return;}
  var md=v.set.md,cost={p:4,h:8,c:12,q:10,rev:0}[md];
  if(cost&&m.en<cost){c.l.push('Energia insuficiente.');cbUpd();return;}
  var ok=md==='rev'?mmReverter():mmSet(md,v.set);c.mmenu=null;if(!ok){cbUpd();return;}
  m.en-=cost;ePhase(c,'Você muda de forma: '+mmNomeCur()+'.',false);}
function mmExec(c,v){var m=S.me,M=mmM(),s=v.sk,o=s[9]||{},e=c.e,P=v.pw,t='',F=FXs(),el=s[7];
  if(v.c&&m.en<v.c){c.l.push('Energia insuficiente.');cbUpd();return;}
  if(o.once&&c['mo_'+s[0]]){c.l.push(s[1]+' já foi usada neste combate.');cbUpd();return;}
  m.en-=v.c||0;if(o.once)c['mo_'+s[0]]=1;if(v.imp)M.fer=Math.min(100,M.fer+.6);
  var all=function(f){liv(c).forEach(f);},bs0=c.bs||0,fe=(el==='fogo'?1+F.fire:1),dd,d=0;c.bs=0;
  if(s[8]==='m'){if(o.ds)e.dist=0;d=dmgTo(e,P*fe*(bs0||1),el);if(o.st&&rnd()<o.st)c.st=1;if(o.dot)burn(c,o.dot[0],Math.max(1,Math.round(P*o.dot[1])));
    if(o.dr)m.h=Math.min(100,m.h+Math.round(d*o.dr));if(o.push)e.dist=Math.min(2,(e.dist||0)+1);t=s[1]+': '+d+' de dano.';}
  else if(s[8]==='a'){all(function(x){dd=dmgTo(x,P*fe*(bs0||1),el);if(x===e)d=dd;if(o.st&&rnd()<o.st){if(x===c.e)c.st=1;else x.stn=1;}});
    if(o.dot)burn(c,o.dot[0],Math.max(1,Math.round(P*o.dot[1])));t=s[1]+' atinge todos os inimigos.';}
  else t=s[1]+'.';
  if(o.ab){c.ab=Math.max(c.ab||0,o.ab[0]);c.abp=o.ab[1];}if(o.tm)c.tm=Math.max(c.tm||0,o.tm);if(o.inv)c.inv=Math.max(c.inv||0,o.inv);
  if(o.bs&&s[8]==='b')c.bs=o.bs;if(o.en)m.en=Math.min(100,m.en+o.en);if(o.hl){m.h=Math.min(100,m.h+o.hl);t+=' Recupera '+o.hl+' de saúde.';}
  fxp({fogo:'fire',luz:'heal',arc:'arc',raio:'bolt',sombra:'shadow',nat:'slash'}[el]||'slash');
  M.uses=(M.uses||0)+1;if(M.uses%5===0)mmXp(1);
  if(v.fid&&M.fm[v.fid]){mmEvXp(v.fid,1);mmAffSkill(v.fid,s,o);mmDom(v.fid);}
  sweep(c);if(c.e.hp<=0){c.l.push(t);killMain(c);return;}ePhase(c,t,false);}

/* --- feralização por turno e perda de controle --- */
/* o turno do Metamorfo conta em toda ação do jogador: habilidades passam por ePhase; ataques comuns e itens, pelo despacho de cbAct */
var _epmm=ePhase;ePhase=function(c,t,skip){if(c)c.mmT=1;mmTurno();_epmm(c,t,skip);};
var _cbam=cbAct;cbAct=function(i){var c=S.cb;if(!c||!mmM())return _cbam(i);var v=moves()[i],sem=v&&v.c&&!v.ut&&S.me.en<v.c;c.mmT=0;_cbam(i);
  if(S.cb===c&&!c.mmT&&v&&!v.lock&&!sem&&!(v.ut==='mmenu'&&v.go!==undefined))mmTurno();};
function mmTurno(){var M=mmM(),m=S.me;if(!M)return;var rg=FXs().rg||0;if(rg&&m.h<100)m.h=Math.min(100,m.h+rg);var cur=M.cur;if(!cur)return;
  var c=S.cb,E=mmEstab(cur);
  if(E.custo){if(m.en<E.custo){M.cur=null;M.cs={k:'',w:0};if(c)c.l.push('Sem energia para sustentar a forma: você voltou à forma humana.');return;}m.en-=E.custo;}
  var F=cur.f?mmF(cur.f):null,r=({p:.15,q:.2,h:.5,c:1.2}[cur.md]||0)*(1+.1*((F?F.t:2)-1));if(cur.md==='q'&&cur.parts)r=.2+.1*Object.keys(cur.parts).length;
  M.fer=Math.min(100,M.fer+r*mmFerRate(cur));mmUsoTurno(cur);
  if((cur.md==='q'||cur.md==='h')&&E.est<40&&rnd()<.2){m.h=Math.max(1,m.h-5);M.fer=Math.min(100,M.fer+2);if(c)c.l.push('A forma instável convulsiona: -5 de saúde.');}
  if(c&&c.ctx==='guerra'&&cur.md==='c'&&!c.mmw&&typeof wevAtivo==='function'&&wevAtivo()){c.mmw=1;wevDesonra(c,1);c.l.push('Lutar como besta é visto como desonra.');}}
var _cbmm=cbEnd;cbEnd=function(){var c=S.cb;_cbmm();if(!c||S.cb)return;var M=mmM();if(M&&M.fer>=100&&!M.lost)mmPerder();};
