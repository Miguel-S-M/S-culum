/* ===== v11b: campo de batalha (distância, vários inimigos, ambiente, técnicas e relíquias) ===== */
function byd(a,b){return a.dist-b.dist;}
function isRg(e){return/Cultista|Arqueiro|Mago|Feiticeiro|Bruxo|Coruja|Grifo|Wyvern|Dragão|Fênix|Espectro/.test(e.n);}
function liv(c){return[c.e].concat(c.xs||[]).filter(function(x){return x.hp>0;});}
function vis(o){return!o.u&&!o.hid;}
function shadow(c){return c.objs.some(function(o){return o.k==='sombra'&&vis(o);});}
function burn(c,t,d){c.dn=t+(owns('magma')?2:0);c.dot=d;}
function ensureField(c){if(c.fi)return;c.fi=1;var e=c.e,ctx=c.ctx||'',sv=nt('percepcao')>0||owns('noit')||owns('ambi')||owns('lant'),
 key=ctx==='amb'?'estrada':ctx==='casa'?pk(['salao','castelo']):ctx==='duel'?pk(['praca','taverna']):ctx==='mq'?(BD.indexOf(e.n)>=0?'estrada':pk(['floresta','caverna'])):(ctx==='wild'||ctx==='hunt')?pk(['floresta','floresta','pantano','caverna','acampamento']):pk(['praca','taverna','floresta','estrada','masmorra','ruinas','caverna','acampamento','castelo']),E=ENV[key];
 c.env=key;c.objs=[];E.o.forEach(function(k){if(k==='sombra'){if(rnd()<E.sp)c.objs.push({k:k,u:0,at:ri(0,2),hid:false});}else if(rnd()<.8)c.objs.push({k:k,u:0,at:ri(0,2),hid:!sv&&rnd()<.25});});
 var n=(c.boss||ctx==='duel'||ctx==='casa')?0:(ctx==='amb'||(ctx==='mq'&&BD.indexOf(e.n)>=0))?ri(1,2):((ctx==='wild'||ctx==='hunt')&&mon(e.n).tg==='fera'&&rnd()<.5)?ri(1,2):0,bt=owns('botas');
 e.dist=ctx==='duel'?0:pk([1,1,2]);if(bt)e.dist=Math.min(e.dist,1);c.xs=[];for(var i=0;i<n;i++)c.xs.push({n:e.n,hp:Math.round(e.mhp*.7),mhp:Math.round(e.mhp*.7),a:[Math.round(e.a[0]*.8),Math.round(e.a[1]*.8)],hit:e.hit,dist:bt?1:ri(1,2)});
 if(ctx==='duel'&&owns('duelo'))c.first=1;
 if(n)c.rw=Math.round(c.rw*.6);c.l.push('Ambiente: '+E.n+(n?'. Há '+(n+1)+' inimigos espalhados.':'.'));}
function hasFire(L,c){return L.some(function(v){return v.el==='fogo'&&v.k!=='h';})||c.objs.some(function(o){return(o.k==='tocha'||o.k==='fogueira')&&vis(o);})||owns('chama')||owns('ambi')||owns('drag')||owns('magma');}
function rgOf(v){var m=S.me;if(v.k==='x'||v.k==='f'||v.k==='b'||v.k==='v'||v.k==='h'||v.ut)return null;if(v.rg!==undefined)return v.rg;if(v.w||/^Soco/.test(v.n)||/^Atacar/.test(v.n)){var W=m.wp,r=W==='Arco'?2:(W==='Lança'?1:0);if(r===0&&owns('botas'))r=1;return r;}if(v.e===0)return 1;return 2;}
var _mv11=moves;moves=function(){var L=_mv11(),c=S.cb,m=S.me;if(!c||!m)return L;ensureField(c);var e=c.e,add=[],al=liv(c),fire=hasFire(L,c),seen={};L.forEach(function(v){v.id=v.id||v.n;});
 var mk2=function(n,id,cst,ut,tip,x){var o={n:n,id:id,c:cst||0,k:'u',ut:ut,tip:tip};if(x)for(var q in x)o[q]=x[q];return o;};
 if(e.dist>0)add.push(mk2('Aproximar de '+e.n,'mv-ap',0,'ap','Avança até o alvo: a distância cai 1.'));
 if(al.some(function(x){return x.dist<2;}))add.push(mk2('Recuar','mv-re',0,'re','Todos os inimigos ficam 1 mais longe. Bom para ataques à distância.'));
 if(al.length>1)add.push(mk2('Trocar alvo','mv-tg',0,'tg','Passa a mirar o inimigo mais próximo.'));
 if(owns('manto')&&!c.inv0)add.push(mk2('Sumir no Manto','rel-manto',0,'manto','Manto da Invisibilidade: por 3 turnos ninguém o acerta e o próximo golpe é pelas costas. Uma vez por combate.'));
 c.objs.forEach(function(o){if(!vis(o))return;var d=OBJ[o.k];
  if(d.th&&!seen['t'+o.k]){seen['t'+o.k]=1;add.push(mk2('Arremessar '+d.n.toLowerCase(),'ob-th-'+o.k,0,'th','Arremessa o objeto no alvo: dano e 25% de atordoar.',{ok:o.k}));}
  if(o.k==='barril'&&!seen.b){seen.b=1;add.push(fire?mk2('Incendiar barril','ob-bf',0,'bf','Explosão que atinge todos os inimigos e os queima.'):mk2('Rolar barril','ob-br',0,'br','Dano no alvo e empurra todos os inimigos 1 para longe. Com uma fonte de fogo, vira explosão.'));}
  if(o.k==='capim'&&!seen.c&&fire){seen.c=1;add.push(mk2('Atear fogo no capim','ob-cp',0,'cp','Incendeia o capim: todos os inimigos queimam.'));}
  if(o.k==='lustre'&&!seen.l){seen.l=1;add.push(mk2('Derrubar o lustre','ob-lu',0,'lu','O lustre cai sobre todos os inimigos e atordoa o alvo.'));}
  if(o.k==='estante'&&!seen.s){seen.s=1;add.push(mk2('Derrubar a estante','ob-es',0,'es','A estante tomba sobre os 2 inimigos mais próximos e todos recuam.'));}
  if(o.k==='fogueira'&&!seen.f){seen.f=1;add.push(mk2('Chutar as brasas','ob-fo',0,'fo','Brasas no alvo: dano e queimadura por 3 turnos.'));}
  if(o.k==='armadura'&&!seen.a){seen.a=1;add.push(mk2('Vestir armadura velha','ob-ar',0,'ar','Por 3 turnos, recebe 35% menos dano.'));}
  if(d.cv&&!seen.v&&!(c.cv>0)){seen.v=1;add.push(mk2('Proteger-se atrás de '+d.n.toLowerCase(),'ob-cv',0,'cv','Por '+(owns('elmo')?3:2)+' turnos, os inimigos acertam bem menos (mais ainda à distância).',{on:d.n.toLowerCase()}));}});
 TCM.forEach(function(t){var R=REG[t[0]];if(!owns(t[0])||(R.wp&&R.wp!==m.wp))return;var lk=0,tp=R.mv;
  if(t[0]==='sombra'&&!shadow(c)){lk=1;tp='Precisa de sombra no ambiente.';}
  else if(t[2]==='a'&&!al.some(function(x){return x.dist<=1;})){lk=1;tp='Nenhum inimigo a até 1 de distância.';}
  else if(typeof t[2]==='number'&&t[2]<2&&e.dist>t[2]){lk=1;tp='Longe demais para esta técnica.';}
  add.push(mk2(R.n+(lk?' ✖':''),'tc-'+t[0],t[1],t[0],tp,{lock:lk}));});
 Array.prototype.splice.apply(L,[L.length-2,0].concat(add));
 L.forEach(function(v){if(v.ut||v.lock)return;var r=rgOf(v);if(r!==null&&e.dist>r){v.lock=1;v.n+=' ✖';v.tip='Longe demais: aproxime-se ou use um ataque à distância.';}});return L;};
var _mt11=mvTip;mvTip=function(v){var r=v.ut?null:rgOf(v);return(v.tip?v.tip:_mt11(v))+(r!==null&&r!==undefined?' Alcance: '+RGT[r]+'.':'');};
function dmgTo(x,p,el){var E=EL[el||'fis']||EL.fis,d=Math.round(p*pdm()*modT(E.a,E.d,mon(x.n).tg));x.hp-=d;return d;}
function killX(c,x){var m=S.me;m.m+=c.rw;if(isRg(x))cnu('rgwin');if(!hum(x.n))cnu('beast');else{m.kh=(m.kh||0)+1;chkP();}lg('Derrotou '+x.n+' e ganhou '+c.rw+'.');}
function exec(c){if(!owns('carr')||c.boss)return;liv(c).forEach(function(x){if(x.hp>0&&x.hp<=x.mhp*.2){x.hp=0;c.l.push('Execução: '+x.n+' é abatido pela Lâmina do Carrasco.');}});}
function sweep(c){exec(c);(c.xs||[]).filter(function(x){return x.hp<=0;}).forEach(function(x){killX(c,x);});c.xs=(c.xs||[]).filter(function(x){return x.hp>0;});}
function killMain(c){var m=S.me,e=c.e,rw=Math.round(c.rw*(c.ctx==='hunt'?1.5:1));m.m+=rw;if(c.ctx==='hunt')m.sk++;lg('Derrotou '+e.n+' e ganhou '+rw+'.');dmgNum('Vitória!',0,'#fff');cbUpd();cbEnd();}
function eAct(c,e){var m=S.me,F=FXs(),rg=isRg(e),main=e===c.e;
 if(main&&c.st){c.st=0;return e.n+' está atordoado.';}if(!main&&e.stn){e.stn=0;return e.n+' está atordoado.';}
 if(e.dist>0&&!rg){e.dist--;return e.n+' se aproxima.';}
 if(c.inv>0)return e.n+' não consegue vê-lo.';
 if(main&&c.ev){c.ev=0;return e.n+' erra (esquiva).';}
 var ph=e.hit-.06*Math.min(nt('percepcao'),4)-(c.d?.2:0)+(main&&c.open?.1:0)-F.ev-(shadow(c)?F.sh:0)-(c.cv>0?(rg?.7:.3):0);
 if(rnd()<ph){var x=ri(e.a[0],e.a[1]);if(rg)x=Math.round(x*.8);if(c.d)x=Math.round(x/2);if(main&&c.frag)x=Math.round(x*1.15);if(c.ab>0)x=Math.round(x*(1-(c.abp||.35)));x=Math.max(1,Math.round(x*(1-Math.min(.6,(1-pdf())+F.df))));m.h-=x;dmgNum('-'+x,1,'#f66');CV.shk=6;var rf='';if(rg&&owns('escudo')){var r1=Math.round(x*.35);e.hp-=r1;rf=' O escudo reflete '+r1+'.';}return e.n+' acerta '+x+'.'+rf;}
 return e.n+' erra.';}
function defeat(c){var m=S.me;cnu('def');if(owns('fenix')){m.it=m.it.filter(function(x){return x.id!=='fenix';});m.h=60;lg('A Pena da Fênix se queima: você se levanta com 60 de saúde.');c.l.push('A Pena da Fênix queima e você se levanta!');cm();save();cbUpd();draw();return;}m.h=8;m.m=Math.floor(m.m/2);lg('Foi derrotado por '+c.e.n+', roubado e deixado ferido.');cbEnd();}
function phoenix(mm0){var m=S.me;if(!owns('fenix'))return false;m.it=m.it.filter(function(x){return x.id!=='fenix';});m.h=60;m.m=mm0;lg('A Pena da Fênix se queima: você se levanta com 60 de saúde, sem perder nada.');return true;}
function ePhase(c,t,skipMain){var m=S.me,u=[];
 if(c.dn>0&&c.dot){c.e.hp-=c.dot;u.push('A queimadura causa '+c.dot+'.');c.dn--;if(!c.dn)c.dot=0;sweep(c);if(c.e.hp<=0){c.l.push(t+' '+u.join(' '));killMain(c);return;}}
 liv(c).forEach(function(x){if(m.h<=0)return;if(x===c.e&&skipMain){u.push(x.n+' foi pego de surpresa.');return;}u.push(eAct(c,x));});
 c.d=0;c.open=0;c.frag=0;if(c.cv>0)c.cv--;if(c.tm>0)c.tm--;if(c.inv>0)c.inv--;if(c.ab>0)c.ab--;c.first=0;c.l.push(t+' '+u.join(' '));
 if(m.h<=0){defeat(c);return;}
 sweep(c);if(c.e.hp<=0){killMain(c);return;}
 cm();save();cbUpd();draw();}
function doUt(c,v){var m=S.me,e=c.e,F=FXs(),t='',u=v.ut,skip=false;
 if(v.c&&m.en<v.c){c.l.push('Energia insuficiente.');cbUpd();return;}m.en-=v.c||0;
 var use=function(k){var o=c.objs.find(function(q){return q.k===k&&vis(q);});if(o)o.u=1;cnu('obj');},all=function(f){liv(c).forEach(f);},nxt=function(){return liv(c).filter(function(x){return x!==e;}).sort(byd)[0];},stn=function(x){if(x===c.e)c.st=1;else x.stn=1;};
 if(u==='ap'){e.dist=Math.max(0,e.dist-1);t='Você avança até '+e.n+'.';}
 else if(u==='re'){all(function(x){x.dist=Math.min(2,x.dist+1);});t='Você recua e ganha distância.';}
 else if(u==='tg'){var o=(c.xs||[]).filter(function(x){return x.hp>0;}).sort(byd)[0];if(o){c.xs=c.xs.filter(function(x){return x!==o;});c.xs.push(e);c.e=o;t='Você mira em '+o.n+' ('+DL[o.dist]+').';}}
 else if(u==='cv'){c.cv=owns('elmo')?3:2;cnu('cover');t='Você se protege atrás de '+v.on+'.';fxp('shield');}
 else if(u==='manto'){c.inv=3;c.inv0=1;c.bs=Math.max(c.bs||0,1.5);t='Você some sob o Manto da Invisibilidade: ninguém consegue acertá-lo por 3 turnos e o próximo golpe é pelas costas.';fxp('shadow');}
 else if(u==='th'){var k=v.ok,d=dmgTo(e,(7+lvl(0)*2)*(1+F.ob),'fis');use(k);cnu('thr');t='Você arremessa '+OBJ[k].n.toLowerCase()+': '+d+' de dano.';fxp('smash');dmgNum('-'+d,0,'#fc6');if(rnd()<.25){c.st=1;t+=' '+e.n+' fica atordoado.';}if(k==='tocha'){cnu('fire');burn(c,2,4);t+=' A tocha o queima.';fxp('fire');}}
 else if(u==='bf'){var p=24*(1+F.fire+F.ob),ds=[];use('barril');cnu('fire');all(function(x){ds.push(dmgTo(x,p,'fogo'));});burn(c,3,5);t='O barril explode e atinge '+ds.length+' inimigo(s), '+ds[0]+' no alvo, e todos queimam.';fxp('fire');}
 else if(u==='br'){var d2=dmgTo(e,9*(1+F.ob),'fis');use('barril');all(function(x){x.dist=Math.min(2,x.dist+1);});t='Você rola o barril: '+d2+' de dano e todos recuam.';fxp('smash');}
 else if(u==='cp'){use('capim');cnu('fire');all(function(x){dmgTo(x,16*(1+F.fire+F.ob),'fogo');});burn(c,3,4);t='O capim pega fogo e queima todos os inimigos.';fxp('fire');}
 else if(u==='lu'){var d5=[];use('lustre');all(function(x){d5.push(dmgTo(x,20*(1+F.ob),'fis'));});c.st=1;t='O lustre desaba sobre os inimigos: '+d5[0]+' no alvo, que fica atordoado.';fxp('smash');}
 else if(u==='es'){use('estante');var tg=liv(c).slice().sort(byd).slice(0,2);tg.forEach(function(x){dmgTo(x,14*(1+F.ob),'fis');});all(function(x){x.dist=Math.min(2,x.dist+1);});t='A estante tomba sobre '+tg.length+' inimigo(s) e todos recuam.';fxp('smash');}
 else if(u==='fo'){use('fogueira');var d6=dmgTo(e,10*(1+F.fire+F.ob),'fogo');cnu('fire');burn(c,3,4);t='Você chuta as brasas no alvo: '+d6+' de dano e ele queima.';fxp('fire');}
 else if(u==='ar'){use('armadura');c.ab=3;c.abp=.35;t='Você veste uma armadura velha: -35% de dano por 3 turnos.';fxp('shield');}
 else if(u==='sombra'){e.dist=0;c.bs=1.6+.2*(tcl('sombra')-1);skip=true;cnu('stp');t='Passos Sombrios: você surge atrás de '+e.n+'. O próximo golpe é pelas costas (×'+c.bs.toFixed(1)+').';fxp('shadow');}
 else if(u==='metal'){c.tm=5;t='Aço Temperado: sua arma ganha +35% de dano por 4 turnos.';fxp('slash');}
 else if(u==='ponta'){var l=tcl('ponta'),p1=(18+l*4)*(1+.25*e.dist)*(1+F.rd),cr=rnd()<.25;if(cr)p1*=1.6;var d3=dmgTo(e,p1,'fis');cnu('rk');t='Tiro Certeiro'+(cr?' (crítico!)':'')+': '+d3+' de dano.';fxp('slash');dmgNum('-'+d3,0,'#ff6');}
 else if(u==='salto'){e.dist=e.dist>0?0:2;c.ev=1;t='Salto Acrobático: você se reposiciona ('+DL[e.dist]+') e prepara a esquiva.';fxp('wind');}
 else if(u==='chama'){var l2=tcl('chama'),p2=(14+l2*4)*(1+F.fire),d4=dmgTo(e,p2,'fogo');burn(c,3,Math.round(p2*.3));cnu('fire');t='Chama Controlada: '+d4+' de dano e o alvo queima.';
  var br=c.objs.find(function(q){return q.k==='barril'&&vis(q);});if(br){br.u=1;cnu('obj');all(function(x){dmgTo(x,20*(1+F.fire+F.ob),'fogo');});t+=' O barril de óleo explode!';}fxp('fire');}
 else if(u==='grito'){all(function(x){if(x.dist<=1&&rnd()<.5)stn(x);});c.tm=Math.max(c.tm||0,4);t='Grito de Guerra: os inimigos próximos hesitam e seus golpes ficam mais fortes.';}
 else if(u==='facas'){var l3=tcl('facas');all(function(x){dmgTo(x,(8+l3*3)*(1+F.rd),'fis');});cnu('rk');t='Chuva de Facas atinge todos os inimigos.';fxp('slash');}
 else if(u==='raio'){var l4=tcl('raio'),w=c.objs.some(function(q){return q.k==='poca'&&vis(q);});all(function(x){dmgTo(x,(14+l4*4)*(w?1.6:1)*(owns('tempest')?1.5:1),'raio');});t='Raio em Cadeia salta entre os inimigos'+(w?' (a água amplifica o dano)':'')+'.';fxp('bolt');}
 else if(u==='corte'){var l5=tcl('corte'),p5=16+l5*4,d7=dmgTo(e,p5,'fis'),o5=nxt();if(o5)dmgTo(o5,p5*.6,'fis');t='Corte Fantasma: '+d7+' no alvo'+(o5?' e '+o5.n+' também é atingido':'')+'.';fxp('slash');dmgNum('-'+d7,0,'#ff6');}
 else if(u==='estoc'){var l6=tcl('estoc'),d8=dmgTo(e,18+l6*4,'fis');e.dist=Math.min(e.dist,1);t='Estocada Longa: '+d8+' de dano e o alvo é puxado para perto.';fxp('slash');}
 else if(u==='rachar'){var l7=tcl('rachar'),d9=dmgTo(e,24+l7*5,'fis');c.open=1;if(rnd()<.3)c.st=1;t='Rachar Escudos: '+d9+' de dano'+(c.st?' e o alvo fica atordoado':'')+'. Você fica exposto.';fxp('smash');}
 else if(u==='perfur'){var l8=tcl('perfur'),p8=(16+l8*4)*(1+F.rd),d10=dmgTo(e,p8,'fis'),o8=nxt();if(o8)dmgTo(o8,p8,'fis');cnu('rk');t='Flecha Perfurante: '+d10+' no alvo'+(o8?' e atravessa até '+o8.n:'')+'.';fxp('slash');}
 else if(u==='traic'){var l9=tcl('traic'),mu=(c.st||c.bs)?2:1,cr2=rnd()<.35,d11=dmgTo(e,(14+l9*4)*mu*(cr2?1.6:1),'fis');t='Golpe Traiçoeiro'+(mu>1?' (alvo desprevenido ×2)':'')+(cr2?' (crítico!)':'')+': '+d11+' de dano.';fxp('slash');}
 else if(u==='sismo'){var l10=tcl('sismo'),n10=0;all(function(x){if(x.dist<=1){dmgTo(x,14+l10*3,'fis');n10++;if(rnd()<.4)stn(x);}});t='Impacto Sísmico atinge '+n10+' inimigo(s) e o chão treme.';fxp('smash');}
 else if(u==='resso'){var l11=tcl('resso'),d12=dmgTo(e,(12+lvl(1)*4+l11*3)*(1+F.rd),'arc');m.en=Math.min(100,m.en+10);cnu('rk');t='Ressonância Arcana: '+d12+' de dano e você recupera 10 de energia.';fxp('arc');}
 else if(u==='ondaki'){var l12=tcl('ondaki'),n12=0;all(function(x){if(x.dist<=1){dmgTo(x,12+lvl(0)*5+l12*3,'fis');n12++;}});t='Onda de Ki atinge '+n12+' inimigo(s).';fxp('ki');}
 else if(u==='escarc'){c.ab=3;c.abp=.6;t='Escudo Arcano: -60% de dano por 3 turnos.';fxp('shield');}
 else if(u==='sopro'){all(function(x){if(rnd()<.5)stn(x);});m.h=Math.min(100,m.h+8);t='Sopro Espiritual: inimigos assustados e você recupera 8 de saúde.';fxp('heal');}
 else if(u==='furia'){m.h=Math.max(1,m.h-10);c.tm=Math.max(c.tm||0,5);t='Fúria Vital: você gasta 10 de saúde e seus golpes ficam mais fortes.';fxp('smash');}
 if(REG[u]&&REG[u].k==='tec')tcUse(u);
 sweep(c);if(c.e.hp<=0){c.l.push(t);killMain(c);return;}
 ePhase(c,t,skip);}
var _ca11=cbAct;cbAct=function(i){var c=S.cb;if(!c)return;var m=S.me,L=moves(),v=L[i];if(!v||c.busy)return;
 if(v.lock){c.l.push(v.tip||'Indisponível.');cbUpd();return;}
 if(v.ut){doUt(c,v);return;}
 if(v.c&&m.en<v.c){_ca11(i);return;}
 var F=FXs(),e=c.e,rg=rgOf(v),eh=e.hit,h0=m.h,mm0=m.m,d0=e.dist,far=d0>0&&!isRg(e),blk=c.inv>0?'inv':(c.first?'first':''),dm=!(v.k==='x'||v.k==='f'||v.k==='b'||v.k==='v'||v.k==='h');
 e.hit=(far||blk)?-9:eh-F.ev-(shadow(c)?F.sh:0)-(c.cv>0?(isRg(e)?.7:.3):0);c.eb=(v.el==='fogo'?F.fire:0)+(rg===2?F.rd:0);
 _ca11(i);e.hit=eh;c.eb=0;var c2=S.cb;
 if(v.k==='f'&&!c2){if(S.log[0]&&/Fugiu/.test(S.log[0])){cnu('flee');chkU();}return;}
 if(!c2&&S.log[0]&&/Foi derrotado/.test(S.log[0])){cnu('def');if(phoenix(mm0)){chkU();draw();}return;}
 if(!c2||c2.e!==e)return;
 var ln=c.l.length-1,last=c.l[ln]||'';
 if(far&&!/atordoado/.test(last)){c.l[ln]=last.replace(e.n+' erra.',e.n+' se aproxima.');e.dist=Math.max(0,e.dist-1);}
 else if(blk&&!/atordoado/.test(last)){c.l[ln]=last.replace(e.n+' erra.',blk==='inv'?e.n+' não consegue vê-lo.':e.n+' não reage a tempo.');}
 var dl=h0-m.h;if(dl>0){m.h+=Math.round(dl*Math.min(.8,(1-pdf())+F.df+(c.ab>0?(c.abp||.35):0)));if(isRg(e)&&owns('escudo')){e.hp-=Math.round(dl*.35);c.l[ln]+=' O escudo espelhado reflete o ataque.';}}
 if(dm&&rg===2&&d0>=1)cnu('rk');
 if(v.el==='raio'){if(c.objs.some(function(q){return q.k==='poca'&&vis(q);})){liv(c).forEach(function(x){dmgTo(x,8,'raio');});c.l[ln]+=' A água espalha o raio.';}
  if(owns('tempest')){liv(c).forEach(function(x){if(x!==c.e)dmgTo(x,(v.p||12)*.6,'raio');});c.l[ln]+=' O raio salta para os outros inimigos.';}}
 sweep(c);if(c.e.hp<=0){killMain(c);return;}
 var u=[];(c.xs||[]).forEach(function(x){if(x.hp>0&&m.h>0)u.push(eAct(c,x));});if(u.length)c.l[ln]+=' '+u.join(' ');
 sweep(c);if(c.e.hp<=0){killMain(c);return;}
 if(dm)c.bs=0;if(c.tm>0)c.tm--;if(c.cv>0)c.cv--;if(c.inv>0)c.inv--;if(c.ab>0)c.ab--;c.first=0;
 if(m.h<=0){defeat(c);return;}cm();save();cbUpd();draw();};
var _ce11=cbEnd;cbEnd=function(){var c=S.cb,m=S.me;
 if(c&&c.objs&&c.e.hp<=0){var al=(c.xs||[]).filter(function(a){return a.hp>0;}).sort(byd);
  if(isRg(c.e))cnu('rgwin');if(!hum(c.e.n))cnu('beast');
  if(al.length){if(hum(c.e.n)){m.kh=(m.kh||0)+1;chkP();}var nx=al[0];c.xs=al.filter(function(a){return a!==nx;});c.e=nx;c.l.push(nx.n+' assume a luta.');cm();save();cbUpd();draw();return;}
  cnu('win');if(m.h<=20)cnu('low');if(c.ctx==='duel')cnu('duelw');}
 _ce11();chkU();};
var _cd11=cbDraw;cbDraw=function(){_cd11();var cv=document.getElementById('cbc'),c=S.cb;if(!cv||!c||!c.objs)return;var x=cv.getContext('2d');x.save();x.fillStyle='rgba(8,10,16,.8)';x.fillRect(0,190,480,50);x.font='14px sans-serif';x.textBaseline='middle';x.fillStyle='#9ab';x.fillText(ENV[c.env].n,6,198);x.fillText(c.inv>0?'👻':'🧍',14,222);
 c.objs.filter(vis).forEach(function(o,i){x.fillText(OBJ[o.k].e,90+i*28,198);});
 var X=[90,210,340];liv(c).forEach(function(en,i){var ex=X[en.dist]+(i%2)*14,ey=222;x.fillStyle=en===c.e?'#ffd34a':'#c55';x.beginPath();x.arc(ex,ey,9,0,6.28);x.fill();x.fillStyle='#fff';x.font='bold 11px sans-serif';x.fillText(en.n.charAt(0),ex-3,ey);x.fillStyle='#e55';x.fillRect(ex-10,ey-16,20*Math.max(0,en.hp)/en.mhp,3);});x.restore();};
var _cu11=cbUpd;cbUpd=function(){_cu11();var c=S.cb;if(!c||!c.objs)return;var h=document.getElementById('cbh');if(!h)return;var p=document.getElementById('cbe');if(!p){p=document.createElement('p');p.id='cbe';p.style.cssText='margin:4px;max-width:760px;color:#9fb0d0;font-size:.9rem';if(h.parentNode)h.parentNode.insertBefore(p,h.nextSibling);}
 var ot=(c.xs||[]).filter(function(a){return a.hp>0;});p.textContent='Ambiente: '+ENV[c.env].n+'. Alvo: '+c.e.n+' ('+DL[c.e.dist]+')'+(ot.length?'. Outros: '+ot.map(function(a){return a.n+' '+a.hp+'/'+a.mhp+' ('+DL[a.dist]+')';}).join(', '):'')+'. Objetos: '+(c.objs.filter(vis).map(function(o){return OBJ[o.k].e+' '+OBJ[o.k].n;}).join(', ')||'nenhum')+(c.tm>0?'. Arma temperada.':'')+(c.cv>0?'. Em cobertura.':'')+(c.ab>0?'. Protegido.':'')+(c.inv>0?'. Invisível.':'')+(c.bs?'. Golpe pelas costas preparado.':'');};
