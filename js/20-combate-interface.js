/* ===== v13b: combate com 4 botões (Consumíveis, Habilidades, Cenário, Mascotes), consumíveis, mascotes e itens forjados ===== */
function catOf(v){if(v.k==='f'||v.k==='x'||/^Atacar|^Soco/.test(v.n))return['base',''];if(v.ut==='cs')return['cons',v.grp];if(v.ut==='pet')return['masc',v.grp];
 if(['ap','re','tg'].indexOf(v.ut)>=0)return['cen','Posição'];if(['th','bf','br','cp','lu','es','fo'].indexOf(v.ut)>=0)return['cen','Objetos do cenário'];if(['cv','ar'].indexOf(v.ut)>=0)return['cen','Proteção'];
 var g;if(v.ut==='cr')g='Itens forjados';else if(v.ut==='manto')g='Relíquias';else if(v.ut&&REG[v.ut]&&REG[v.ut].k==='tec')g=REG[v.ut].wp?'Técnicas de arma':(['ondaki','escarc','sopro','furia'].indexOf(v.ut)>=0?'Técnicas de energia':'Técnicas especiais');
 else if(v.k==='h')g='Cura';else if(v.w)g='Golpes de arma';else if(v.e!==undefined)g='Poderes de '+['Ki','Mana','Espírito','Vital'][v.e];else g='Outros poderes';return['hab',g];}
var _mv13=moves;moves=function(){var L=_mv13(),c=S.cb,m=S.me;if(!c||!m)return L;ensureField(c);c.tn=c.tn||0;c.pr=c.pr||{};var add=[];
 Object.keys(m.cs||{}).forEach(function(id){var x=m.cs[id];if(x.n>0)add.push({n:CSM[id][0]+' ×'+x.n,id:'cs-'+id,c:0,k:'u',ut:'cs',cs:id,grp:CSM[id][2],tip:CSM[id][3]});});
 (m.pets||[]).forEach(function(p){var P=PETM[p];if(!P)return;var cd=Math.max(0,(c.pr[p]||0)-c.tn);add.push({n:P[0]+(cd?' ✖':''),id:'pt-'+p,c:0,k:'u',ut:'pet',pet:p,grp:p,tip:cd?'Recarga: '+cd+' turno(s).':P[1],lock:cd?1:0});});
 (m.cr||[]).forEach(function(x){var R=REG[x.id];if(!R||!R.fn)return;var cd=Math.max(0,(c.pr[x.id]||0)-c.tn);add.push({n:R.sk+(cd?' ✖':''),id:'cr-'+x.id,c:0,k:'u',ut:'cr',cr:x.id,grp:'Itens forjados',tip:cd?(cd>90?'Já usada neste combate.':'Recarga: '+cd+' turno(s).'):R.mv,lock:cd?1:0});});
 Array.prototype.splice.apply(L,[L.length-2,0].concat(add));return L;};
var _du13=doUt;doUt=function(c,v){var u=v.ut;if(u!=='cs'&&u!=='pet'&&u!=='cr')return _du13(c,v);
 var m=S.me,e=c.e,F=FXs(),t='',skip=false,all=function(f){liv(c).forEach(f);},stn=function(x){if(x===c.e)c.st=1;else x.stn=1;},heal=function(h){m.h=Math.min(100,m.h+h);fxp('heal');};
 if(u==='cs'){var id=v.cs,x=(m.cs||{})[id];if(!x||x.n<=0)return;var q=x.q||.6,bo=owns('alqu')?1.25:1;
  if(id==='pcura'){var h=Math.round((25+q*35)*bo);heal(h);t='Você bebe a Poção de Cura: +'+h+' de saúde.';}
  else if(id==='pener'){var en=Math.round((30+q*30)*bo);m.en=Math.min(100,m.en+en);fxp('heal');t='Você bebe a Poção de Energia: +'+en+' de energia.';}
  else if(id==='pant'){heal(Math.round(15*bo));c.ab=2;c.abp=.35;t='Você bebe o Antídoto: recupera saúde e fica protegido por 2 turnos.';}
  else if(id==='pfur'){c.tm=Math.max(c.tm||0,5);m.en=Math.min(100,m.en+Math.round(20*bo));fxp('smash');t='Poção de Fúria: seus golpes ficam mais fortes por 4 turnos.';}
  else if(id==='pvis'){c.objs.forEach(function(o){o.hid=false;});c.bs=Math.max(c.bs||0,1.4);fxp('heal');t='Elixir da Visão: nada fica escondido e o próximo golpe acerta o ponto fraco.';}
  else if(id==='bfogo'){var d=[];all(function(y){d.push(dmgTo(y,22*(1+F.fire+F.ob),'fogo'));});burn(c,3,4);cnu('bomb');cnu('fire');t='A Bomba de Fogo explode: '+d[0]+' no alvo e todos queimam.';fxp('fire');}
  else if(id==='bfum'){c.inv=2;all(function(y){y.dist=Math.min(2,y.dist+1);});cnu('bomb');t='A Bomba de Fumaça cobre o campo: ninguém o acerta por 2 turnos.';fxp('shadow');}
  else if(id==='belet'){all(function(y){dmgTo(y,14,'raio');if(rnd()<.5)stn(y);});cnu('bomb');t='A Bomba Elétrica descarrega em todos os inimigos.';fxp('bolt');}
  if(!(owns('alqu')&&rnd()<.2)){x.n--;if(x.n<=0)delete m.cs[id];}else t+=' O frasco não se gastou!';}
 else if(u==='pet'){var p=v.pet,bp=owns('dom')?1.25:1;
  if(p==='Lobo-lunar')all(function(y){if(y.dist<=1&&rnd()<.5)stn(y);});
  else if(p==='Cervo de cristal'){heal(20);c.ab=2;c.abp=.35;}
  else if(p==='Raposa-fogo'){all(function(y){dmgTo(y,14*bp,'fogo');});burn(c,3,3);fxp('fire');}
  else if(p==='Coruja arcana'){dmgTo(e,18*bp,'arc');m.en=Math.min(100,m.en+10);fxp('arc');}
  else if(p==='Grifo'){dmgTo(e,22*bp,'fis');if(rnd()<.4)c.st=1;fxp('slash');}
  else if(p==='Unicórnio'){heal(30);c.ab=2;c.abp=.35;}
  else if(p==='Fênix'){heal(25);all(function(y){dmgTo(y,12*bp,'fogo');});fxp('fire');}
  else if(p==='Wyvern'){dmgTo(e,22*bp,'fis');burn(c,4,4);fxp('slash');}
  else if(p==='Dragão'){all(function(y){dmgTo(y,26*bp,'fogo');});burn(c,3,5);fxp('fire');}
  c.pr[p]=c.tn+Math.max(1,PETM[p][2]-(owns('dom')?1:0));t='Seu mascote age: '+PETM[p][0]+'!';}
 else if(u==='cr'){var cid=v.cr,fn=REG[cid].fn;
  if(fn==='dr_arm'){c.ab=3;c.abp=.5;all(function(y){dmgTo(y,10,'fogo');});fxp('fire');}
  else if(fn==='dr_esc'){c.cv=3;fxp('shield');}
  else if(fn==='wy_fer'){dmgTo(e,20,'fis');burn(c,4,4);fxp('slash');}
  else if(fn==='fe_ren'){heal(30);all(function(y){dmgTo(y,15,'fogo');});fxp('fire');}
  else if(fn==='un_pur'){heal(25);c.ab=2;c.abp=.35;}
  else if(fn==='gr_mer'){dmgTo(e,24*(1+F.rd),'fis');if(rnd()<.4)c.st=1;cnu('rk');fxp('slash');}
  else if(fn==='lo_uiv'){all(function(y){if(y.dist<=1&&rnd()<.5)stn(y);});}
  else if(fn==='ja_inv'){dmgTo(e,18,'fis');e.dist=Math.min(2,e.dist+1);fxp('smash');}
  else if(fn==='ur_abr'){dmgTo(e,16,'fis');c.st=1;fxp('smash');}
  else if(fn==='se_pec'){dmgTo(e,14,'fis');burn(c,4,4);fxp('slash');}
  else if(fn==='fe_pos'){c.ab=3;c.abp=.35;fxp('shield');}
  c.pr[cid]=c.tn+REG[cid].cd;t='Você usa '+REG[cid].sk+'.';}
 sweep(c);if(c.e.hp<=0){c.l.push(t);killMain(c);return;}
 ePhase(c,t,skip);};
function cbTab(k){var c=S.cb;if(!c)return;c.tab=c.tab===k?null:k;cbUpd();}
var CATB=[['cons','🎒 Consumíveis'],['hab','✨ Habilidades'],['cen','🌲 Cenário'],['masc','🐾 Mascotes']],CATE={cons:'Nenhum consumível. Crie poções no minigame de alquimia (opção Guardar para batalha) ou fabrique bombas na Forja.',hab:'Nenhuma habilidade disponível agora.',cen:'Nada utilizável no cenário.',masc:'Você não tem mascotes.'};
var _cu13=cbUpd;cbUpd=function(){_cu13();var c=S.cb,m=S.me;if(!c||!c.objs)return;var el=document.getElementById('cbm');if(!el)return;var L=moves(),B={cons:{},hab:{},cen:{},masc:{}},base=[],cnt={cons:0,hab:0,cen:0,masc:0};
 L.forEach(function(v,i){var k=catOf(v);if(k[0]==='base'){base.push(i);return;}(B[k[0]][k[1]]=B[k[0]][k[1]]||[]).push(i);cnt[k[0]]++;});
 var st='background:#2c3858;color:#fff;border:1px solid #6a7aa8;padding:8px 12px;border-radius:8px;cursor:pointer',stc='background:#3a2c58;color:#fff;border:1px solid #9a7ad0;padding:8px 12px;border-radius:8px;cursor:pointer',
 btn=function(i){var v=L[i];return'<button class="btn alt" style="'+st+(v.lock?';opacity:.55':'')+'" title="'+mvTip(v).replace(/"/g,'')+'" onclick="cbAct('+i+')">'+v.n+(v.c?' ('+v.c+')':'')+'</button>';},
 h=base.map(btn).join('')+'<div style="width:100%;height:0"></div>';
 CATB.forEach(function(x){if(x[0]==='masc'&&!(m.pets||[]).length)return;h+='<button class="btn" style="'+stc+(c.tab===x[0]?';outline:2px solid #ffd34a':'')+'" onclick="cbTab(\''+x[0]+'\')">'+x[1]+' ('+cnt[x[0]]+')</button>';});
 if(c.tab&&B[c.tab]){var ks=Object.keys(B[c.tab]);if(!ks.length)h+='<div style="width:100%;color:#9fb0d0;margin:6px 0">'+CATE[c.tab]+'</div>';ks.forEach(function(g){h+='<div style="width:100%;text-align:left;margin:8px 0 2px;color:#ffd34a;font-size:.85rem;border-bottom:1px solid #3a4668">'+g+'</div>'+B[c.tab][g].map(btn).join('');});}
 el.innerHTML=h;};
var _ca13=cbAct;cbAct=function(i){var c=S.cb;if(!c)return;var v=moves()[i];if(v&&!v.lock){c.tab=null;c.tn=(c.tn||0)+1;}_ca13(i);};
var _ce13=cbEnd;cbEnd=function(){var c=S.cb;if(c&&c.objs){if(c.e.hp<=0)dropMat(c.e.n);if(!(c.e.hp<=0&&(c.xs||[]).some(function(a){return a.hp>0;})))wear();}_ce13();};
var _kx13=killX;killX=function(c,x){_kx13(c,x);dropMat(x.n);};
var _ef13=ensureField;ensureField=function(c){var f=c.fi;_ef13(c);if(!f&&owns('reirel')&&hum(c.e.n)&&rnd()<.3)c.first=1;};
