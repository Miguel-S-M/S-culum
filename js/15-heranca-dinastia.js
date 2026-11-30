/* ===== v6: legado, herança entre filhos, contatos e rancores ===== */
function lgShares(o,id){var p=byId(id),fam=!!(p&&(p.pf||o.sx===p.id)),tax=(S.lord&&S.lord!=='me')?Math.round(o.m*.1):0,pool=Math.max(0,o.m-tax),ws=[],W=0;S.npcs.forEach(function(x){if(x.dead||x.id===id)return;var w=x.pf?1:(o.sx===x.id?1.5:0);if(w){ws.push({p:x,w:w});W+=w;}});
 var ch,rest;if(fam){W+=2;ch=Math.round(pool*2/W);rest=pool-ch;}else{ch=Math.round(pool*.2);rest=pool-ch;W-=0;}
 var tw=ws.reduce(function(a,e){return a+e.w;},0)||1;return{fam:fam,tax:tax,pool:pool,chosen:ch,others:ws.map(function(e){return{p:e.p,share:fam?Math.round(pool*e.w/W):Math.round(rest*e.w/tw)};})};}
function heirBtn(h){var o=S.me,sh=lgShares(o,h.p.id),n=o.biz.length;return'<button class="btn alt" style="display:block;width:100%;text-align:left;margin:4px 0" onclick="succ('+h.p.id+')"><b>'+h.p.n+'</b> ('+h.t+', '+h.p.age+' anos, '+h.p.job+')<br><small>Ambição de vida: '+gl(h.p)+'. Herda cerca de '+(sh.chosen+h.p.w)+' de dinheiro'+(sh.fam&&n?' e '+(n>1?'parte dos '+n+' negócios (os irmãos adultos recebem os demais)':'o negócio'):'')+(sh.fam?', e mantém seus contatos e rancores.':'. Por não ser da família, perde negócios, títulos e a maior parte dos contatos.')+'</small></button>';}
var _succ=succ;succ=function(id){var o=S.me,p=byId(id);if(!p)return;var pre={};S.npcs.forEach(function(x){pre[x.id]=x.rel;});var pw=p.w,sh=lgShares(o,id),ht=o.ht||0,od=o.n;_succ(id);var m=S.me;if(!m||m===o)return;
 m.m=sh.chosen+pw;sh.others.forEach(function(e){var x=byId(e.p.id);if(x){x.w+=e.share;rm(x,'Herdou '+e.share+' de '+od+'.');}});
 if(sh.tax)lg('A herança pagou '+sh.tax+' em impostos ao senhor da vila.');
 if(sh.fam&&m.biz.length>1){var sibs=S.npcs.filter(function(x){return!x.dead&&x.pf&&x.age>=16&&x.id!==id;});while(sibs.length&&m.biz.length>1){var lo=0;m.biz.forEach(function(b,i){if((b.lv||1)<(m.biz[lo].lv||1))lo=i;});var b=m.biz.splice(lo,1)[0],sb=sibs.shift();sb.bz=1;sb.bg=BG[b.t];rm(sb,'Herdou o negócio: '+b.t+'.');lg(sb.n+' herdou o negócio '+b.t+'.');}}
 var keep=0,grudge=0;S.npcs.forEach(function(x){if(x.dead||pre[x.id]===undefined||x.pf)return;var r0=pre[x.id];if(sh.fam){var r=Math.round(r0*(r0>=0?.6:.7));if(r0>=40){r=Math.max(r,25);keep++;}if(r0<=-30)grudge++;x.rel=r;}else x.rel=Math.round(r0*.25);});
 if(sh.fam)S.npcs.forEach(function(x){if(!x.dead&&x.pf&&pre[x.id]!==undefined&&x.t[0]>65&&rnd()<(o.will?(o.will===id?.2:.7):.5)){x.rel=-25;lg(x.n+' ficou ressentido(a) com a divisão da herança.');}});
 if(sh.fam){S.gen=(S.gen||1)+1;m.ht=Math.round(ht/2);lg('Geração '+S.gen+': '+keep+' contatos e '+grudge+' rancores herdados.');if(S.ct&&S.ct.length)lg('Os contratos de entrega em aberto ('+S.ct.length+') passaram ao herdeiro.');}
 save();draw();};
/* ===== v7: testamento, dívidas do jogador e aba Dinastia ===== */
var CR1=.01,CR2=.02;
function ldN(){var l=S.lord&&S.lord!=='me'?byId(S.lord):null;return l?l.n:'o senhor da vila';}
function dbtN(d){if(d.c==='lord')return ldN();var p=byId(d.c);return p?p.n:'um credor';}
function dbtOk(d){if(d.c==='lord')return!!(S.lord&&S.lord!=='me'&&byId(S.lord));var p=byId(d.c);return!!(p&&!p.dead);}
lgShares=function(o,id){var p=byId(id),fam=!!(p&&(p.pf||o.sx===p.id)),wl=o.will===id,tax=(S.lord&&S.lord!=='me')?Math.round(o.m*.1):0,
 db=(o.debt&&o.debt.c!==id)?o.debt.a:0,paid=Math.min(db,Math.max(0,o.m-tax)),pool0=Math.max(0,o.m-tax-paid),bq=bqOk(o)?Math.round(pool0*.15):0,pool=pool0-bq,ws=[],W=0;
 S.npcs.forEach(function(x){if(x.dead||x.id===id)return;var w=x.pf?1:(o.sx===x.id?1.5:0);if(w){ws.push({p:x,w:w});W+=w;}});
 var hw=wl?3:2,ch,rest;if(fam){W+=hw;ch=Math.round(pool*hw/W);rest=pool-ch;}else{ch=Math.round(pool*(wl?.35:.2));rest=pool-ch;}
 var tw=ws.reduce(function(a,e){return a+e.w;},0)||1;
 return{fam:fam,wl:wl,tax:tax,pool:pool,bq:bq,paid:paid,left:Math.max(0,db-paid),chosen:ch,others:ws.map(function(e){return{p:e.p,share:fam?Math.round(pool*e.w/W):Math.round(rest*e.w/tw)};})};};
heirBtn=function(h){var o=S.me,sh=lgShares(o,h.p.id),n=o.biz.length,d=o.debt,dt='';
 if(d&&d.c!==h.p.id)dt=sh.left>0.5?' Dívida de '+Math.round(d.a)+' com '+dbtN(d)+': o patrimônio paga '+Math.round(sh.paid)+' e '+(sh.fam?'o herdeiro assume o resto ('+Math.round(sh.left)+').':'o resto fica sem pagar ('+Math.round(sh.left)+').'):' A dívida com '+dbtN(d)+' é quitada com o patrimônio.';
 return'<button class="btn alt" style="display:block;width:100%;text-align:left;margin:4px 0" onclick="succ('+h.p.id+')"><b>'+h.p.n+'</b>'+(sh.wl?' <i>(indicado no testamento)</i>':'')+' ('+h.t+', '+h.p.age+' anos, '+h.p.job+')<br><small>Ambição de vida: '+gl(h.p)+'. Herda cerca de '+(sh.chosen+h.p.w)+' de dinheiro'+(sh.fam&&n?' e '+(n>1?'parte dos '+n+' negócios (os irmãos adultos recebem os demais)':'o negócio'):'')+(sh.fam?', e mantém seus contatos e rancores.':'. Por não ser da família, perde negócios, títulos e a maior parte dos contatos.')+dt+(sh.bq?' Do patrimônio, '+sh.bq+' vão para '+bqN(o)+'.':'')+'</small></button>';};
[{v:'will',c:'Pessoas',n:'Fazer ou mudar o testamento',d:'Custa 30. Indique quem assume o legado e herda a maior parte. Os parentes reagem conforme seus traços.'},
 {v:'loan',c:'Negócios',n:'Pedir empréstimo',d:'Dinheiro agora, com juros toda semana. Se você morrer devendo, o herdeiro herda a dívida. Escolha o credor abaixo.'},
 {v:'payloan',c:'Negócios',n:'Pagar a dívida',d:'Paga o que puder da dívida atual. Não passa tempo.'}].forEach(function(a){ACTS.push(a);});
FREE.will=FREE.loan=FREE.payloan=1;
AV.will=function(m){return hrs().length>0;};AV.loan=function(m){return m.age>=16;};AV.payloan=function(m){return!!m.debt;};
var _ra7=renderActs;renderActs=function(){_ra7();var cur=$('act').value,pl=$('pl');if(cur!=='will'&&cur!=='loan')return;var old=pl.value,h='',m=S.me;
 if(cur==='will'){h='<option value="x">(revogar o testamento)</option>'+hrs().map(function(x){return'<option value="'+x.p.id+'">'+x.p.n+' ('+x.t+', '+x.p.age+' anos, ambição de vida: '+gl(x.p)+')</option>';}).join('');}
 else{if(S.lord&&S.lord!=='me'&&byId(S.lord))h+='<option value="lord">'+ldN()+': 100 (juros de 1% por semana)</option>';S.npcs.forEach(function(p){if(!p.dead&&p.age>=18&&p.w>=50&&p.rel>=20)h+='<option value="'+p.id+'">'+p.n+': 50 (juros de 2% por semana)</option>';});}
 pl.innerHTML=h||'<option value="">(nenhum credor disponível)</option>';if(old&&pl.querySelector('option[value="'+old+'"]'))pl.value=old;pl.style.display='block';pl.dataset.k='';};
NA.will=function(){var m=S.me,v=$('pl').value;
 if(v==='x'){if(!m.will){msg('Você não tem testamento.');return false;}m.will=null;lg('Você revogou o testamento.');return true;}
 var p=byId(+v);if(!p||p.dead||!hrs().some(function(h){return h.p.id===p.id;})){msg('Escolha um herdeiro na lista.');return false;}
 if(m.will===p.id){msg('Essa pessoa já é a indicada no testamento.');return false;}if(m.m<30){msg('O testamento custa 30.');return false;}
 lm(30);var old=m.will?byId(m.will):null;m.will=p.id;
 S.npcs.forEach(function(x){if(x.dead||!x.pf||x.age<16||x.id===p.id)return;if(x.t[0]>65&&rnd()<.5){x.rel=Math.max(-100,x.rel-6);rm(x,'Soube que o testamento favorece '+p.n+'.');}else if(x.t[2]>60)x.rel=Math.min(100,x.rel+3);});
 if(old&&old.id!==p.id){old.rel=Math.max(-100,old.rel-5);rm(old,'Foi trocado(a) no testamento.');}
 p.rel=Math.min(100,p.rel+6);rm(p,'Foi indicado(a) no testamento de '+m.n+'.');lg('Você fez o testamento: '+p.n+' assume o legado e herda a maior parte.');return true;};
NA.loan=function(){var m=S.me,v=$('pl').value,amt,r,c;if(m.debt){msg('Quite a dívida atual antes de pedir outra.');return false;}
 if(v==='lord'){if(!(S.lord&&S.lord!=='me'&&byId(S.lord))){msg('Não há senhor da vila para emprestar.');return false;}amt=100;r=CR1;c='lord';}
 else{var p=byId(+v);if(!p||p.dead||p.w<50){msg('Escolha um credor da lista.');return false;}amt=50;r=CR2;c=p.id;p.w-=50;rm(p,'Emprestou 50 a '+m.n+'.');}
 m.m+=amt;m.debt={a:amt,r:r,c:c,w0:S.week,lp:S.week};lg('Você pegou '+amt+' emprestado de '+dbtN(m.debt)+' (juros de '+Math.round(r*100)+'% por semana).');return true;};
NA.payloan=function(){var m=S.me,d=m.debt;if(!d){msg('Você não tem dívidas.');return false;}var q=Math.min(Math.floor(m.m),Math.ceil(d.a));if(q<=0){msg('Você não tem dinheiro para pagar agora.');return false;}
 m.m-=q;d.a-=q;d.lp=S.week;var c=d.c==='lord'?null:byId(d.c);if(c)c.w+=q;
 if(d.a<=0.5){lg('Você quitou a dívida com '+dbtN(d)+'.');if(c){c.rel=Math.min(100,c.rel+4);rm(c,'Recebeu o pagamento do empréstimo.');}m.debt=null;}else lg('Você pagou '+q+'. Ainda deve '+Math.round(d.a)+' a '+dbtN(d)+'.');return true;};
var _tkD=tick;tick=function(){_tkD();var m=S.me;if(!m||S.over)return;m.pk=Math.max(m.pk||0,m.m);var d=m.debt;if(!d)return;
 if(!dbtOk(d)){lg('O credor deixou de existir e a dívida de '+Math.round(d.a)+' foi esquecida.');m.debt=null;return;}
 d.a*=1+d.r;var late=S.week-d.lp;
 if(late>=8&&late%4===0){if(d.c==='lord'){var t=Math.min(Math.floor(m.m),Math.ceil(d.a*.3));if(t>0){m.m-=t;d.a-=t;d.lp=S.week;lg(ldN()+' mandou cobrar a dívida e levou '+t+'.');}else{m.ht=(m.ht||0)+1;lg(ldN()+' registrou sua dívida como calote: procurado +1.');}}
 else{var c=byId(d.c),t2=Math.min(Math.floor(m.m),Math.ceil(d.a*.25));if(t2>0){m.m-=t2;d.a-=t2;c.w+=t2;d.lp=S.week;lg(c.n+' cobrou a dívida e recebeu '+t2+'.');}else{c.rel=Math.max(-100,c.rel-4);rm(c,'Cobrou a dívida e não recebeu.');lg(c.n+' cobrou a dívida e perdeu a paciência com você.');}}
 if(d.a<=0.5)m.debt=null;}};
var _succ7=succ;succ=function(id){var o=S.me,p=byId(id);if(!p)return;var sh=lgShares(o,id),d=o.debt,od=o.n,wl=o.will,okb=bqOk(o),bk=o.bq,ins0=o.ins,wp=wl?byId(wl):null,
 rec={g:S.gen||1,n:o.n,sp:o.sp,age:o.age,cause:S.over?S.over[0]:'Morreu',job:o.job,ti:o.ti||0,of:o.of||0,fm:o.fm||0,pk:Math.max(o.pk||0,o.m),biz:(o.biz||[]).length,lord:S.lord==='me'?1:0,king:(S.rk&&S.rk.on)?1:0,dbt:d?Math.round(d.a):0,by:p.n,rel:p.pf?'filho(a)':(o.sx===p.id?'cônjuge':'amigo(a)'),wl:wl===id?1:0};
 _succ7(id);var m=S.me;if(!m||m===o)return;S.dyn=S.dyn||[];S.dyn.push(rec);m.pk=m.m;m.will=null;m.debt=null;
 if(d){var cr=d.c==='lord'?null:byId(d.c);if(sh.paid>0&&cr)cr.w+=Math.round(sh.paid);
  if(d.c===id)lg(p.n+' era o próprio credor: a dívida de '+Math.round(d.a)+' foi perdoada.');
  else if(sh.left>.5){if(sh.fam&&dbtOk(d)){m.debt={a:sh.left,r:d.r,c:d.c,w0:S.week,lp:S.week};lg(p.n+' herdou a dívida de '+Math.round(sh.left)+' com '+dbtN(d)+'.');}
   else{if(cr){cr.rel=Math.max(-100,cr.rel-10);rm(cr,'Não recebeu o que '+od+' devia.');}lg('A dívida de '+Math.round(sh.left)+' ficou sem pagamento.');}}
  else lg('O patrimônio de '+od+' quitou a dívida com '+dbtN(d)+'.');}
 if(wl){if(wl===id){lg('O testamento de '+od+' foi cumprido: '+p.n+' assume o legado.');S.npcs.forEach(function(x){if(x.dead||!x.pf||x.age<16)return;if(x.t[2]>60){x.rel=Math.min(100,x.rel+8);rm(x,'Respeitou a vontade de '+od+' no testamento.');}});}
  else if(wp&&!wp.dead){wp.rel=Math.max(-100,wp.rel-25);rm(wp,'Estava no testamento de '+od+', mas outro assumiu o legado.');lg(wp.n+' se sentiu traído(a): o testamento o(a) indicava.');}
  else lg('O testamento de '+od+' ficou sem efeito: a pessoa indicada não estava disponível.');}
 if(okb){if(bk==='orf'){var ws0=wardsL();ws0.forEach(function(w){if(sh.bq>0)w.w=(w.w||0)+Math.round(sh.bq/ws0.length);w.help=(w.help||0)+15;w.rel=Math.min(100,w.rel+10);rm(w,'Recebeu um legado de '+od+'.');});lg('O testamento deixou '+sh.bq+' aos órfãos e protegidos de '+od+'.');}
  else if(bk==='ins'&&ins0){m.ins=ins0;ins0.forEach(function(i){if(i){i.rep+=8;i.st+=2;}});lg('A instituição de '+od+' recebeu '+sh.bq+' e continua com '+p.n+'.');}}
 S.dsp=null;var rs=S.npcs.filter(function(x){return!x.dead&&x.pf&&x.age>=16&&x.rel<=-20;});if(rs.length&&rnd()<.7)S.dsp={id:pk(rs).id,at:S.week+ri(3,8)};
 if(qact().length){S.qs=qopen();lg('As missões em andamento de '+od+' foram canceladas.');}
 save();draw();};
function achv(e){var a=[];if(e.king)a.push('reinou');if(e.lord)a.push('governou a vila');if(e.of>0)a.push(OF[e.of]);if(e.ti>0)a.push('título de '+TI[e.ti]);if(e.biz>0)a.push(e.biz+(e.biz>1?' negócios':' negócio'));if(e.fm>=15)a.push('fama '+e.fm);a.push('maior fortuna: '+e.pk);return a;}
function dynHtml(){var m=S.me,cur={g:S.gen||1,n:m.n,sp:m.sp,age:m.age,job:m.job,ti:m.ti||0,of:m.of||0,fm:m.fm||0,pk:Math.max(m.pk||0,m.m),biz:m.biz.length,lord:S.lord==='me'?1:0,king:(S.rk&&S.rk.on)?1:0,now:1},all=(S.dyn||[]).concat([cur]),
 best=all.reduce(function(b,e){return e.pk>b.pk?e:b;},all[0]),wp=m.will?byId(m.will):null,
 h='<p class="sd">'+all.length+(all.length>1?' gerações':' geração')+' na dinastia. Maior fortuna: '+best.pk+' ('+best.n+', geração '+best.g+'). '+(wp?'Herdeiro indicado no testamento: '+wp.n+'.':'Sem testamento.')+(m.debt?' Dívida: '+Math.round(m.debt.a)+' com '+dbtN(m.debt)+'.':'')+'</p>';
 all.forEach(function(e,i){if(i)h+='<div class="sd" style="margin:2px 0 2px 14px">↓ '+all[i-1].rel+(all[i-1].wl?' (pelo testamento)':'')+'</div>';
  h+=srow(e.now?'🧑':'🪦','Geração '+e.g+': '+e.n+(e.sp?' ('+e.sp+')':''),(e.now?'Vivo(a), '+e.age+' anos, '+e.job:e.cause+' aos '+e.age+' anos, '+e.job)+'. '+achv(e).join('; ')+'.'+(e.dbt?' Morreu devendo '+e.dbt+'.':'')+(e.by?' Sucedido(a) por '+e.by+'.':''));});
 return h;}
var _stD=stat;stat=function(){_stD();var b=$('stabs'),e=$('stat');if(!b||!e||!S.me||!S.me.tr)return;b.insertAdjacentHTML('beforeend','<button class="btn '+(stab==='din'?'':'alt')+'" onclick="stTab(\'din\')">Dinastia</button>');if(stab==='din')e.innerHTML=dynHtml();};

/* ===== v8: dívidas por reputação, legado do testamento, disputa de herança e missões espontâneas ===== */
function pc(r){return(r*100).toFixed(1).replace('.',',')+'%';}
function lrate(c,p){var fm=S.me.fm||0;return c==='lord'?Math.max(.004,Math.min(.012,.012-fm*.0002)):Math.max(.008,Math.min(.025,.025-Math.max(0,p.rel)*.0002));}
function lopts(){var m=S.me,o=[];
 if(S.lord&&S.lord!=='me'&&byId(S.lord)){var r=lrate('lord');[50,100,200].forEach(function(a){if(a<200||(m.fm||0)>=10||m.biz.length)o.push({v:'lord:'+a,a:a,r:r,c:'lord',t:ldN()+': '+a+' (juros de '+pc(r)+' por semana)'});});}
 S.npcs.filter(function(p){return!p.dead&&p.age>=18&&p.rel>=20&&p.w>=50;}).sort(function(a,b){return b.w-a.w;}).slice(0,5).forEach(function(p){var r=lrate(p.id,p);[50,100].forEach(function(a){if(p.w>=a)o.push({v:p.id+':'+a,a:a,r:r,c:p.id,t:p.n+': '+a+' (juros de '+pc(r)+' por semana)'});});});return o;}
NA.loan=function(){var m=S.me,v=$('pl').value,o=lopts().find(function(x){return x.v===v;});if(m.debt){msg('Quite a dívida atual antes de pedir outra.');return false;}if(!o){msg('Escolha um credor da lista.');return false;}
 if(o.c!=='lord'){var p=byId(o.c);p.w-=o.a;rm(p,'Emprestou '+o.a+' a '+m.n+'.');}
 m.m+=o.a;m.debt={a:o.a,r:o.r,c:o.c,w0:S.week,lp:S.week};lg('Você pegou '+o.a+' emprestado de '+dbtN(m.debt)+' (juros de '+pc(o.r)+' por semana).');return true;};
/* legado do testamento */
function wardsL(){return S.npcs.filter(function(p){return p.wd&&!p.dead;});}
function insB(o){return(o.ins||[]).some(function(i){return!!i;});}
function bqOk(o){return o.bq==='orf'?wardsL().length>0:(o.bq==='ins'?insB(o):false);}
function bqN(o){return o.bq==='orf'?'os órfãos e protegidos':'a sua instituição';}
[{v:'bequest',c:'Pessoas',n:'Deixar um legado no testamento',d:'Custa 20. 15% do patrimônio vai para órfãos e protegidos, ou para a sua instituição, que também passa ao herdeiro.'}].forEach(function(a){ACTS.push(a);});
FREE.bequest=1;AV.bequest=function(m){return wardsL().length>0||insB(m);};
NA.bequest=function(){var m=S.me,v=$('pl').value;if(v!=='x'&&v!=='orf'&&v!=='ins'){msg('Escolha uma opção.');return false;}
 if(v==='x'){if(!m.bq){msg('Você não tem legado definido.');return false;}m.bq=null;lg('Você cancelou o legado do testamento.');return true;}
 if(m.bq===v){msg('Esse já é o seu legado.');return false;}if(m.m<20){msg('Custa 20.');return false;}if(v==='orf'&&!wardsL().length||v==='ins'&&!insB(m)){msg('Você não tem '+(v==='orf'?'órfãos nem protegidos.':'instituição.'));return false;}
 lm(20);m.bq=v;lg('Você deixou 15% do patrimônio para '+bqN(m)+' no testamento.');return true;};
