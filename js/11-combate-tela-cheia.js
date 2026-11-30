/* ===== v8: combate em tela cheia, armas, guerra hexagonal, torre de magos ===== */
var TAGN={hum:'humanos',fera:'feras',mort:'mortos-vivos',const:'constructos',drag:'dragões',esp:'espíritos',visc:'viscosos'};
var EL={fis:{a:['hum','visc'],d:['esp','const']},fogo:{a:['mort','visc','fera'],d:['drag','esp']},gelo:{a:['fera','drag'],d:['mort','visc']},raio:{a:['const','drag'],d:['visc','fera']},luz:{a:['mort','esp'],d:['drag']},sombra:{a:['hum','fera'],d:['esp','mort']},nat:{a:['const','mort'],d:['drag','visc']},arc:{a:['esp','const'],d:['hum']}};
var ENT=['Ki: golpes ≥28 de poder o deixam exposto','Mana: conjurar o deixa frágil (+15% de dano sofrido)','Espiritual: causar dano custa 3 de saúde','Vital: o dano chega aos poucos (60% agora, 40% depois)'];
var DEF_EL=['fis','arc','luz','nat'];
function eln(n,e){var r=[[/Fogo|Chama|Inferno|Bola|Ardente|Meteoro/,'fogo'],[/Gelo|Nevasca|Prisão de Gelo/,'gelo'],[/Raio|Elétrica|Trov/,'raio'],[/Sagrad|Luz|Divin|Bênção|Fé|Prece|Milagre|Escudo da Fé/,'luz'],[/Sombr|Drenar|Negra|Mortos|Necro|Véu de Sombras|Silêncio/,'sombra'],[/Espinho|Raiz|Casca|Enxame|Matilha|Uivo|Selvag/,'nat'],[/Arcan|Cataclismo|Mana|Seta/,'arc']];for(var i=0;i<r.length;i++)if(r[i][0].test(n))return r[i][1];return DEF_EL[e===undefined?0:e];}
function modT(a,d,tag){return a&&a.indexOf(tag)>=0?1.3:d&&d.indexOf(tag)>=0?.75:1;}
function tgs(l){return l.map(function(t){return TAGN[t];}).join('/');}
var WP={'Espada':{a:['hum'],d:['const'],fx:'slash',b:10,t:[['Corte Cruzado',16,'d',26,'slash'],['Estocada Rápida',12,'d',20,'pierce']],u:'esp'},'Lança':{a:['fera','drag'],d:['mort'],fx:'pierce',b:11,t:[['Investida de Lança',16,'d',28,'pierce'],['Barreira de Lanças',14,'b',0,'shield']],u:'lan'},'Machado':{a:['const','mort'],d:['esp'],fx:'smash',b:14,open:1,t:[['Golpe Devastador',20,'d',36,'smash'],['Fúria do Machado',16,'d',26,'smash']],u:'esp'},'Arco':{a:['drag','esp'],d:['hum'],fx:'arrow',b:9,t:[['Chuva de Flechas',18,'d',30,'arrow'],['Tiro Certeiro',14,'d',24,'arrow']],u:'arq'},'Adaga':{a:['hum'],d:['const','drag'],fx:'flurry',b:8,t:[['Golpe Furtivo',14,'d',24,'flurry'],['Lâmina Envenenada',16,'o',26,'flurry']],u:'esp'},'Maça':{a:['mort'],d:['fera'],fx:'smash',b:12,t:[['Esmagar Ossos',18,'d',30,'smash'],['Golpe Atordoante',16,'s',22,'smash']],u:'esp'},'Cajado':{a:['esp'],d:['hum'],fx:'arc',b:7,t:[['Pancada Arcana',14,'d',24,'arc'],['Canalizar',12,'h',18,'heal']],u:'mag'}};
var FXE={fis:'slash',fogo:'fire',gelo:'ice',raio:'bolt',luz:'holy',sombra:'shadow',nat:'nat',arc:'arc'};
FOES.push(['Javali',50,8,12,.7],['Urso das cavernas',70,10,15,.65],['Zumbi',60,7,12,.65],['Slime ácido',45,5,10,.75],['Orc saqueador',65,9,14,.68],['Wyvern jovem',80,11,17,.65],['Espectro errante',50,8,13,.7]);
CR.push(['Javali furioso',55,8,13,45],['Urso das cavernas',70,10,16,60],['Wyvern jovem',85,12,19,90]);
function mon(n){var r=[[/Lobo|Raposa|Javali|Urso|Cervo/,'wolf','fera'],[/Coruja/,'owl','esp'],[/Esqueleto|Zumbi/,'skel','mort'],[/Morcego/,'bat','fera'],[/Golem|Guardi|Elemental/,'golem','const'],[/Aranha/,'spider','visc'],[/Espectro/,'ghost','esp'],[/Lodo|Slime/,'slime','visc'],[/Dragão|Wyvern/,'dragon','drag']];for(var i=0;i<r.length;i++)if(r[i][0].test(n))return{k:r[i][1],tg:r[i][2]};return{k:'human',tg:'hum'};}
var SPR={human:function(p){return[[6,2,4,4,p.s],[6,2,4,1,p.d],[7,4,1,1,'#000'],[9,4,1,1,'#000'],[5,6,6,5,p.c],[4,6,1,4,p.c],[11,6,1,4,p.c],[6,11,2,4,p.d],[8,11,2,4,p.d],[12,3,1,8,'#cfd8dc']];},
wolf:function(p){return[[3,7,10,5,p.c],[10,4,4,4,p.c],[10,3,1,2,p.d],[13,3,1,2,p.d],[14,6,2,2,p.d],[12,5,1,1,'#f33'],[4,12,2,3,p.d],[7,12,2,3,p.d],[10,12,2,3,p.d],[1,6,3,2,p.c]];},
bat:function(p){return[[6,6,4,5,p.c],[1,5,5,3,p.d],[10,5,5,3,p.d],[0,8,3,2,p.d],[13,8,3,2,p.d],[6,4,1,2,p.d],[9,4,1,2,p.d],[7,7,1,1,'#f33'],[9,7,1,1,'#f33']];},
skel:function(p){return[[6,2,4,4,'#eee'],[7,3,1,1,'#222'],[9,3,1,1,'#222'],[7,6,2,6,'#ddd'],[5,7,6,1,'#ddd'],[5,9,6,1,'#ddd'],[4,7,1,4,'#ddd'],[11,7,1,4,'#ddd'],[6,12,1,3,'#ddd'],[9,12,1,3,'#ddd'],[12,4,1,8,'#9ab']];},
slime:function(p){return[[5,7,6,2,p.c],[4,9,8,3,p.c],[3,11,10,3,p.c],[6,10,1,2,'#000'],[9,10,1,2,'#000'],[5,8,1,1,'#fff']];},
golem:function(p){return[[4,5,8,7,'#8a8f98'],[6,2,4,3,'#9aa0aa'],[2,5,2,6,'#767b84'],[12,5,2,6,'#767b84'],[5,12,2,3,'#767b84'],[9,12,2,3,'#767b84'],[7,3,1,1,'#f80'],[9,3,1,1,'#f80'],[6,7,4,1,'#5d626b']];},
spider:function(p){return[[6,7,4,4,p.d],[7,5,2,2,p.c],[2,6,4,1,p.d],[10,6,4,1,p.d],[1,9,5,1,p.d],[10,9,5,1,p.d],[2,11,3,1,p.d],[11,11,3,1,p.d],[7,5,1,1,'#f33'],[8,5,1,1,'#f33']];},
ghost:function(p){return[[5,3,6,9,'rgba(200,220,255,.8)'],[4,10,8,3,'rgba(200,220,255,.6)'],[6,5,1,2,'#124'],[9,5,1,2,'#124'],[7,8,2,1,'#124']];},
dragon:function(p){return[[4,6,8,5,p.c],[10,3,4,3,p.c],[10,2,1,1,p.d],[13,2,1,1,p.d],[1,2,3,6,p.d],[1,10,3,1,p.c],[5,11,2,3,p.d],[9,11,2,3,p.d],[12,4,1,1,'#ff0'],[14,5,2,1,'#f60']];},
owl:function(p){return[[5,5,6,7,p.c],[5,3,6,3,p.d],[6,4,1,1,'#ff0'],[9,4,1,1,'#ff0'],[7,5,2,1,'#fa0'],[3,6,2,5,p.d],[11,6,2,5,p.d],[6,12,1,2,'#fa0'],[9,12,1,2,'#fa0']];}};
function hsh(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h;}
function drawSpr(x,k,ox,oy,sc,pal,fl,flip){x.save();if(flip){x.translate(ox+16*sc,oy);x.scale(-1,1);ox=0;oy=0;x.translate(0,oy);}
 (SPR[k]||SPR.human)(pal).forEach(function(r){x.fillStyle=fl?'#fff':r[4];x.fillRect(ox+r[0]*sc,oy+r[1]*sc,r[2]*sc,r[3]*sc);});x.restore();}
var CV=null,CVT=null;
function fxp(t,self){if(!CV)CV={P:[],shk:0,fl:0,pf:0,ef:0};var P=CV.P,ex=370,ey=130,px=110,py=130,i;
 if(t==='slash'){P.push({t:'ln',x1:ex-60,y1:ey-70,x2:ex+60,y2:ey+70,w:7,c:'#fff',l:12,m:12});P.push({t:'ln',x1:ex-50,y1:ey-60,x2:ex+70,y2:ey+80,w:3,c:'#9cf',l:14,m:14});}
 else if(t==='pierce')P.push({t:'ln',x1:px+50,y1:py,x2:ex-20,y2:ey,w:9,c:'#e8e8e8',l:10,m:10});
 else if(t==='smash'){P.push({t:'ring',x:ex,y:ey+30,r:0,l:16,m:16,c:'#fa0'});CV.shk=10;}
 else if(t==='arrow'){for(i=0;i<5;i++)P.push({t:'pt',x:px+40,y:py-20+i*10,vx:20,vy:0,l:16,c:'#ccc',s:3,w:14});}
 else if(t==='flurry'){for(i=0;i<9;i++){var a=ex-30+Math.random()*60,b=ey-40+Math.random()*80;P.push({t:'ln',x1:a-12,y1:b-12,x2:a+12,y2:b+12,w:3,c:'#fff',l:6+i,m:6+i});}}
 else if(t==='claw'){for(i=0;i<3;i++)P.push({t:'ln',x1:ex-40+i*22,y1:ey-60,x2:ex-10+i*22,y2:ey+60,w:5,c:'#e33',l:14,m:14});}
 else if(t==='fire'){for(i=0;i<45;i++)P.push({t:'pt',x:ex-40+Math.random()*80,y:ey+50,vx:Math.random()*2-1,vy:-2-Math.random()*4,c:pk(['#f80','#fc0','#f33']),s:7,l:26});}
 else if(t==='ice'){for(i=0;i<26;i++)P.push({t:'pt',x:ex-50+Math.random()*100,y:ey-110,vx:0,vy:4+Math.random()*3,c:pk(['#9df','#cef','#6bf']),s:6,l:24});}
 else if(t==='bolt'){var x0=ex,y0=0;for(i=0;i<6;i++){var x1=ex+Math.random()*50-25,y1=y0+(ey+40)/6;P.push({t:'ln',x1:x0,y1:y0,x2:x1,y2:y1,w:5,c:'#ff6',l:10,m:10});x0=x1;y0=y1;}CV.fl=4;}
 else if(t==='holy'){for(i=0;i<3;i++)P.push({t:'ln',x1:ex-40+i*40,y1:0,x2:ex-40+i*40,y2:ey+60,w:16,c:'rgba(255,240,150,.8)',l:14,m:14});}
 else if(t==='shadow'){for(i=0;i<30;i++){var an=Math.random()*6.28;P.push({t:'pt',x:ex+Math.cos(an)*90,y:ey+Math.sin(an)*90,vx:-Math.cos(an)*4,vy:-Math.sin(an)*4,c:pk(['#506','#306','#a2c']),s:7,l:22});}}
 else if(t==='nat'){for(i=0;i<30;i++)P.push({t:'pt',x:ex-40+Math.random()*80,y:ey+60,vx:Math.random()*2-1,vy:-1-Math.random()*3,c:pk(['#3c4','#7d5','#2a3']),s:6,l:28});}
 else if(t==='arc'){for(i=0;i<28;i++){var an2=Math.random()*6.28;P.push({t:'pt',x:ex+Math.cos(an2)*80,y:ey+Math.sin(an2)*80,vx:-Math.cos(an2)*3.6,vy:-Math.sin(an2)*3.6,c:pk(['#a6f','#6af','#f8f']),s:6,l:22});}}
 else if(t==='ki'){P.push({t:'pt',x:px+40,y:py,vx:15,vy:0,c:'#6cf',s:22,l:16});for(i=0;i<10;i++)P.push({t:'pt',x:px+40,y:py+Math.random()*20-10,vx:10+Math.random()*4,vy:0,c:'#cff',s:5,l:14});}
 else if(t==='heal'){for(i=0;i<14;i++)P.push({t:'tx',txt:'+',x:px-30+Math.random()*60,y:py+40,vy:-1.5-Math.random(),c:'#4f6',l:28,m:28});}
 else if(t==='shield')P.push({t:'ring',x:px,y:py,r:60,l:18,m:18,c:'#6af',f:1});
 else if(t==='wind'){for(i=0;i<8;i++)P.push({t:'ln',x1:px-40+Math.random()*30,y1:py-50+i*14,x2:px+60,y2:py-50+i*14,w:2,c:'#fff',l:10,m:10});}}
function dmgNum(n,self,c){if(!CV)CV={P:[],shk:0,fl:0,pf:0,ef:0};CV.P.push({t:'tx',txt:n,x:self?110:370,y:self?60:60,vy:-1.2,c:c,l:34,m:34});CV[self?'pf':'ef']=5;if(!self)CV.fl=4;}
function cbDraw(){var cv=document.getElementById('cbc');if(!cv||!S.cb){return;}var x=cv.getContext('2d'),c=S.cb,m=S.me,t=Date.now()/300,sh=CV.shk>0?(Math.random()-.5)*CV.shk:0;if(CV.shk>0)CV.shk--;
 x.fillStyle='#222c3d';x.fillRect(0,0,480,240);x.fillStyle='#1a2130';x.fillRect(0,185,480,55);x.fillStyle='#2b3550';for(var i=0;i<12;i++)x.fillRect(i*42,185,2,55);
 var h=m.hue||200,pp={c:'hsl('+h+',55%,45%)',d:'hsl('+h+',40%,25%)',s:'#e0b890'},mo=mon(c.e.n),eh=hsh(c.e.n),ep={c:'hsl('+eh+',40%,45%)',d:'hsl('+eh+',40%,26%)',s:'#d9b08c'},boss=c.boss||/Guardi|Dragão|Mestre/.test(c.e.n),es=boss?11:9;
 x.save();x.translate(sh,0);drawSpr(x,'human',40,60+Math.sin(t)*2-(CV.pf>0?3:0),9,pp,CV.pf>0);drawSpr(x,mo.k,300-(boss?20:0),(boss?50:80)+Math.sin(t+1)*3,es,ep,CV.fl>0,true);if(CV.fl>0)CV.fl--;if(CV.pf>0)CV.pf--;
 if(c.mgs)for(var q=0;q<c.mgs;q++){x.fillStyle='hsl('+(q*120+200)+',70%,60%)';x.fillRect(30,150-q*20,10,10);}
 CV.P=CV.P.filter(function(p){return p.l>0;});CV.P.forEach(function(p){p.l--;var a=Math.max(0,Math.min(1,p.l/(p.m||24)));x.globalAlpha=Math.max(.15,a);
  if(p.t==='ln'){var f=Math.min(1,(p.m-p.l+3)/(p.m*.5));x.strokeStyle=p.c;x.lineWidth=p.w;x.beginPath();x.moveTo(p.x1,p.y1);x.lineTo(p.x1+(p.x2-p.x1)*f,p.y1+(p.y2-p.y1)*f);x.stroke();}
  else if(p.t==='ring'){p.r+=p.f?0:7;x.strokeStyle=p.c;x.lineWidth=5;x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.stroke();}
  else if(p.t==='tx'){p.y+=p.vy;x.globalAlpha=Math.max(.2,a);x.fillStyle=p.c;x.font='bold 22px sans-serif';x.fillText(p.txt,p.x-10,p.y);}
  else{p.x+=p.vx;p.y+=p.vy;x.fillStyle=p.c;if(p.w){x.fillRect(p.x,p.y,p.w,3);}else x.fillRect(p.x,p.y,p.s,p.s);}x.globalAlpha=1;});x.restore();
 x.fillStyle='#f55';x.fillRect(300,12,170*Math.max(0,c.e.hp)/c.e.mhp,10);x.strokeStyle='#fff';x.strokeRect(300,12,170,10);x.fillStyle='#5d6';x.fillRect(10,12,170*Math.max(0,m.h)/100,10);x.strokeRect(10,12,170,10);x.fillStyle='#6af';x.fillRect(10,26,170*Math.max(0,m.en)/100,6);}
function moves(){var m=S.me,L=[],wp=m.wp&&WP[m.wp];
 L.push(wp?{n:'Atacar ('+m.wp+')',c:0,k:'d',p:wp.b+lvl(0)*3+2*nt('forca'),el:'fis',fx:wp.fx,a:wp.a,d:wp.d,open:wp.open,w:1}:{n:'Soco',c:0,k:'d',p:7+lvl(0)*3+2*nt('forca'),el:'fis',fx:'smash'});
 if(wp)wp.t.forEach(function(t,i){if(i===0||(m.wu&&m.wu[m.wp]>=10))L.push({n:t[0],c:t[1],k:t[2],p:t[3]+lvl(0)*2,el:'fis',fx:t[4],a:wp.a,d:wp.d,w:1,e:0});});
 if(lvl(0)>0)L.push({n:'Técnica de Ki',c:15,k:'d',p:16+lvl(0)*4,el:'fis',fx:'ki',e:0});
 if(lvl(1)>0)L.push({n:'Magia',c:15,k:'d',p:16+lvl(1)*4,el:'arc',fx:'arc',e:1});
 (m.tq||[]).forEach(function(t){var el=eln(t.n,t.e);L.push({n:t.n,c:t.c,k:t.k==='b'?'b':t.k,p:t.p,el:el,fx:FXE[el],e:t.e});});
 myPaths().forEach(function(P){P.p.forEach(function(q,i){if(lvl(P.e)>i){var el=eln(q[0],P.e);L.push({n:q[0],c:q[1],k:q[2],p:q[3],el:el,fx:q[2]==='h'?'heal':q[2]==='b'?'shield':q[2]==='v'?'wind':FXE[el],e:P.e});}});});
 if(nt('cura')>0)L.push({n:'Curar-se',c:15,k:'h',p:14+lvl(2)*2,fx:'heal'});
 L.push({n:'Defender',c:0,k:'x'},{n:'Fugir',c:0,k:'f'});return L;}
function mvTip(v){var s=v.a||v.d?'Forte vs '+tgs(v.a||[])+'; fraco vs '+tgs(v.d||[]):v.el?'Forte vs '+tgs(EL[v.el].a)+'; fraco vs '+tgs(EL[v.el].d):'';if(v.e!==undefined)s+=(s?'. ':'')+ENT[v.e];if(v.open)s+='. Machado: deixa você exposto';return s;}
function cbUpd(){var c=S.cb,m=S.me;if(!c)return;var q=function(i){return document.getElementById(i);};if(!q('cbt'))return;q('cbt').textContent='Combate: '+c.e.n+' ('+mon(c.e.n).tg.replace('hum','humano')+')';q('cbh').textContent=c.e.n+' '+Math.max(0,c.e.hp)+'/'+c.e.mhp+' | Você: '+m.h+' de saúde, '+m.en+' de energia';q('cbl').textContent=c.l.slice(-3).join(' ');
 q('cbm').innerHTML=moves().map(function(v,i){return'<button class="btn alt" style="background:#2c3858;color:#fff;border:1px solid #6a7aa8;padding:8px 12px;border-radius:8px;cursor:pointer" title="'+mvTip(v).replace(/"/g,'')+'" onclick="cbAct('+i+')">'+v.n+(v.c?' ('+v.c+')':'')+'</button>';}).join('');}
function cbo(){var c=S.cb,o=document.getElementById('cbo');if(c){if(!o){o=document.createElement('div');o.id='cbo';o.style.cssText='position:fixed;inset:0;z-index:90;background:linear-gradient(#0d1018,#1a2132);display:flex;flex-direction:column;align-items:center;padding:8px;overflow:auto;color:#e8ecf4';o.innerHTML='<h2 id="cbt" style="margin:4px;color:#fff"></h2><canvas id="cbc" width="480" height="240" style="width:min(100%,760px);image-rendering:pixelated;border:1px solid var(--line)"></canvas><p id="cbh" style="margin:6px"></p><div id="cbm" class="btns" style="max-width:760px;justify-content:center"></div><p id="cbl" style="color:#b8c2da;max-width:760px"></p>';document.body.appendChild(o);CV={P:[],shk:0,fl:0,pf:0,ef:0};clearInterval(CVT);CVT=setInterval(cbDraw,40);}cbUpd();}
 else if(o&&!o.dataset.rm){o.dataset.rm=1;setTimeout(function(){o.remove();clearInterval(CVT);},900);}}
function cbHtml(){return'<div class="ev"><h2>Combate em andamento</h2></div>';}
cbAct=function(i){var c=S.cb,m=S.me,e=c.e,v=moves()[i];if(!c||!v||c.busy)return;if(v.c&&m.en<v.c){c.l.push('Energia insuficiente.');cbUpd();return;}m.en-=v.c||0;var t='',d=0,tag=mon(e.n).tg,cr=CC.indexOf(m.job)>=0?3:0;
 if(v.k==='f'){if(rnd()<.45+(nt('percepcao')?.2:0)){var ls=Math.min(m.m,ri(0,10));m.m-=ls;lg('Fugiu de '+e.n+(ls?' e perdeu '+ls+' no caminho':'')+'.');cbEnd();return;}t='Não conseguiu fugir.';}
 else if(v.k==='x'){c.d=1;m.en=Math.min(100,m.en+5);t='Você se defende.';fxp('shield');}
 else if(v.k==='b'){c.d=1;t='Você usa '+v.n+' e reforça a guarda.';fxp('shield');}
 else if(v.k==='v'){c.ev=1;t='Você usa '+v.n+' e ganha esquiva.';fxp('wind');}
 else if(v.k==='h'){var hh=ri(10,20)+lvl(2)*2+Math.round((v.p||0)/3);m.h=Math.min(100,m.h+hh);t='Você se cura em '+hh+'.';fxp('heal');dmgNum('+'+hh,1,'#5f6');}
 else{if(v.w&&rnd()>.92)t='Você erra o golpe.';else{var mm=v.a||v.d?modT(v.a,v.d,tag):modT(EL[v.el||'fis'].a,EL[v.el||'fis'].d,tag);d=Math.round((v.p+ri(-2,3)+cr)*pdm()*mm);if(v.k==='o'||v.e===3){c.dn=2;c.dot=Math.round(d*.4);d=Math.round(d*.6);}if(v.k==='s'&&rnd()<.5)c.st=1;if(v.k==='l'){var lh=Math.round(d/2);m.h=Math.min(100,m.h+lh);}if(v.k==='r')c.mn=3;if(v.e===0&&v.p>=28)c.open=1;if(v.e===1)c.frag=1;if(v.e===2){m.h-=3;}if(v.open)c.open=1;t=v.n+' causa '+d+(mm>1?' (vantagem)':mm<1?' (desvantagem)':'')+'.';fxp(v.fx||'slash');dmgNum('-'+d,0,mm>1?'#ff6':mm<1?'#9ab':'#f66');if(v.w){m.wu=m.wu||{};m.wu[m.wp]=(m.wu[m.wp]||0)+1;}}}
 if(c.mn>0){var md=8;d+=md;c.mn--;t+=' Mortos-vivos invocados causam '+md+'.';}
 (m.mg||[]).forEach(function(g){var gd=Math.round((6+g.lv*3)*modT(EL[g.el].a,EL[g.el].d,tag));d+=gd;t+=' '+g.n+' ('+g.el+') causa '+gd+'.';fxp(FXE[g.el]);});
 if(c.dn>0&&c.dot){d+=c.dot;c.dn--;if(!c.dn)c.dot=0;}
 e.hp-=d;
 if(e.hp<=0){var rw=Math.round(c.rw*(c.ctx==='hunt'?1.5:1));m.m+=rw;if(c.ctx==='hunt')m.sk++;lg('Derrotou '+e.n+' e ganhou '+rw+'.');dmgNum('Vitória!',0,'#fff');cbUpd();cbEnd();return;}
 var u='';if(c.st){c.st=0;u=e.n+' está atordoado.';}else{var ph=e.hit-.06*Math.min(nt('percepcao'),4)-(c.d?.2:0)+(c.open?.1:0);if(c.ev){c.ev=0;u=e.n+' erra (esquiva).';}else if(rnd()<ph){var x=ri(e.a[0],e.a[1]);if(c.d)x=Math.round(x/2);if(c.frag)x=Math.round(x*1.15);m.h-=x;u=e.n+' acerta '+x+'.';dmgNum('-'+x,1,'#f66');CV.shk=6;}else u=e.n+' erra.';}
 c.d=0;c.open=0;c.frag=0;c.l.push(t+' '+u);
 if(m.h<=0){m.h=8;m.m=Math.floor(m.m/2);lg('Foi derrotado por '+e.n+', roubado e deixado ferido.');cbEnd();return;}
 cm();save();draw();};
var _dr5=draw;draw=function(){_dr5();cbo();};
/* armas */
NA.arma=function(){var m=S.me,w=$('pl').value;if(!WP[w]){msg('Escolha uma arma.');return false;}m.wo=m.wo||[];if(m.wo.indexOf(w)<0){if(m.m<60){msg('Comprar a arma custa 60.');return false;}m.m-=60;m.wo.push(w);}m.wp=w;m.en-=5;lg('Equipou: '+w+'. Forte vs '+tgs(WP[w].a)+'; fraca vs '+tgs(WP[w].d)+'.');return true;};
ACTS.push({v:'arma',c:'Treino',n:'Escolher ou comprar arma',d:'Cada arma tem vantagens e desvantagens, em combate e na guerra. Domine uma para liberar a 2ª técnica.'});
AV.arma=function(m){return m.age>=14;};
/* torre de magos */
var MGN=['Alvor','Ismeria','Torvald','Lysandre','Quillon','Zeran'];
NA.torre=function(){var m=S.me,w=W();m.en-=5;XP=function(){var ds=(m.ins&&m.ins[1])?.7:1,c1=Math.round(80*ds),c2=Math.round(100*ds);return{x:'Torre dos Magos',d:'Contratos da corte: '+(w.cm||0)+'/3. Magos pessoais: '+(m.mg||[]).length+'/2. Mantê-los custa ouro toda semana.',o:[
 ob('Contrato para a corte ('+c1+' + 10/sem)',function(){if((w.cm||0)>=3||m.m<c1){lg('Limite atingido ou falta dinheiro.');return;}lm(c1);w.cm=(w.cm||0)+1;fa(1);lg('Um mago da Torre passou a servir a sua corte (influência acadêmica e magos na guerra).');}),
 ob('Contratar um mago pessoal ('+c2+' + 8/sem)',function(){m.mg=m.mg||[];if(m.mg.length>=2||m.m<c2){lg('Limite atingido ou falta dinheiro.');return;}lm(c2);var el=pk(['fogo','gelo','raio','luz','sombra','arc']);m.mg.push({n:pk(MGN),el:el,lv:ri(1,3)});lg('Contratou o mago '+m.mg[m.mg.length-1].n+' ('+el+'): ele luta ao seu lado.');}),
 ob('Dispensar todos os contratos',function(){w.cm=0;m.mg=[];lg('Você dispensou os magos.');}),ob('Sair',function(){})]};};return true;};
ACTS.push({v:'torre',c:'Poder',n:'Torre dos Magos: contratar magos',d:'Magos para a corte (guerra e influência) ou para lutar ao seu lado.'});
AV.torre=function(m){return(m.fm||0)>=15||lvl(1)>=1;};
var _iv2=infVal;infVal=function(k){return _iv2(k)+(k==='aca'?6*(W().cm||0):0);};
/* guerra hexagonal */
var UT={lan:['Lanceiros',20],esp:['Espadachins',25],arq:['Arqueiros',25],cav:['Cavalaria',40],mag:['Magos',45],ki:['Guerreiros Ki',40],cle:['Clérigos',35],bes:['Feras',30]};
var UA={lan:{cav:1.5},cav:{arq:1.4,mag:1.3},arq:{lan:1.25,mag:1.2,cle:1.2},esp:{lan:1.2,arq:1.2},mag:{esp:1.3,lan:1.3,ki:1.2},ki:{mag:1.3,arq:1.2},cle:{bes:1.2},bes:{arq:1.3,cle:1.2}};
var UEN={ki:0,mag:1,cle:2,bes:3},RT={'Humano':'plan','Elfo':'flor','Anão':'mont','Povo-fera':'pant'},TC={plan:'#8a7a4a',flor:'#3d7a4a',mont:'#7d8088',pant:'#4a7a72'},TN={plan:'Planície',flor:'Floresta',mont:'Montanha',pant:'Pântano'};
var RS={Elfo:['arq'],'Anão':['esp','lan'],'Povo-fera':['cav','bes']};
var HX=[],HK={};(function(){for(var q=-3;q<=3;q++)for(var r=Math.max(-3,-q-3);r<=Math.min(3,-q+3);r++){HK[q+','+r]=HX.length;HX.push([q,r]);}})();
var HD=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
function hnb(i){return HD.map(function(d){var k=(HX[i][0]+d[0])+','+(HX[i][1]+d[1]);return HK[k];}).filter(function(x){return x!==undefined;});}
function hd(a,b){var dq=HX[a][0]-HX[b][0],dr=HX[a][1]-HX[b][1];return(Math.abs(dq)+Math.abs(dr)+Math.abs(dq+dr))/2;}
function ustr(ty,sp,o){var m=S.me,s=10;if(o===0){var e=UEN[ty];s*=1+(e!==undefined?lvl(e)*.12:lvl(0)*.05);var wp=m.wp&&WP[m.wp];if(wp&&wp.u===ty)s*=1.1;s*=1+({'Ferreiro':.05,'Mestre de Armas':.08,'Guarda':.04,'Guarda Real':.06}[m.job]||0)+eqv('dm')*.5;if(ty==='mag')s*=1+.1*(W().cm||0);}else s=9+W().nq*2+ri(0,4);
 s*=(RS[sp]&&RS[sp].indexOf(ty)>=0)?1.15:1.05;return Math.round(s);}
NA.kwar=function(){var R=S.rk,w=W(),i=+$('pl').value,k=w.kg[i];if(!k||!k.f||k.al){msg('Escolha um reino conhecido e não aliado.');return false;}if(R.g<100){msg('Custa 100 de ouro do reino.');return false;}R.g-=100;k.wr=99;k.rel=-60;
 var T=HX.map(function(h,j){return pk(['plan','flor','mont','pant','plan','flor']);}),own=HX.map(function(h){return h[0]<0?0:h[0]>0?1:-1;}),mc=HK['-3,1'],ec=HK['3,-1'],ar=[];
 ar.push({o:0,ty:'lan',sp:S.me.sp,s:ustr('lan',S.me.sp,0),c:mc,t:null},{o:0,ty:'esp',sp:S.me.sp,s:ustr('esp',S.me.sp,0),c:hnb(mc)[0],t:null});if(w.cm)ar.push({o:0,ty:'mag',sp:S.me.sp,s:ustr('mag',S.me.sp,0)+4,c:hnb(mc)[1]||mc,t:null});
 [['lan',hnb(ec)[0]],['arq',hnb(ec)[1]],['cav',hnb(ec)[2]]].forEach(function(u){ar.push({o:1,ty:u[0],sp:k.sp,s:ustr(u[0],k.sp,1),c:u[1],t:null});});
 R.hw={e:i,T:T,own:own,init:own.slice(),mc:mc,ec:ec,ar:ar,t:0};R.mode='mov';R.ut=null;R.ur=S.me.sp;R.sel=null;lg('Guerra declarada a '+k.n+'! Veja o mapa hexagonal no painel Reino.');return true;};
AV.kwar=function(m){return S.rk&&S.rk.on&&!S.rk.hw&&W().kg.some(function(k){return k.f&&!k.al;});};
function hmult(a,d,ci,dc){var V=S.rk.hw,m=UA[a.ty]&&UA[a.ty][d.ty]||1,r=UA[d.ty]&&UA[d.ty][a.ty]||1,x=m/Math.sqrt(r),tr=V.T[ci];if(RT[a.sp]===V.T[a.c])x*=1.25;if(a.ty==='cav'&&(V.T[dc]==='flor'||V.T[dc]==='mont'))x*=.8;return x;}
function hmv(a,c){var V=S.rk.hw,ar=V.ar,d=ar.find(function(x){return x.c===c&&x.o!==a.o;});
 if(d){var dm=1+(V.T[c]==='mont'?.25:V.T[c]==='flor'?.15:0)*(V.own[c]===d.o?1:0)+(RT[d.sp]===V.T[c]?.25:0),p1=a.s*hmult(a,d,a.c,c)*(.8+rnd()*.5),p2=d.s*dm*hmult(d,a,c,a.c)*(.8+rnd()*.5);
  if(p1>=p2){ar.splice(ar.indexOf(d),1);a.s=Math.max(1,Math.round(a.s-p2*.5));a.c=c;V.own[c]=a.o;if(a.o===0)lg(UT[a.ty][0]+' venceu em '+TN[V.T[c]]+'.');}else{ar.splice(ar.indexOf(a),1);d.s=Math.max(1,Math.round(d.s-p1*.5));if(a.o===0)lg(UT[a.ty][0]+' foi destruído.');}}
 else{var f=ar.find(function(x){return x.c===c&&x.o===a.o&&x!==a;});if(f&&f.ty===a.ty){f.s+=a.s;ar.splice(ar.indexOf(a),1);}else if(!f){a.c=c;V.own[c]=a.o;}}}
function hwTick(){var R=S.rk,m=S.me,V=R&&R.hw;if(!V)return;var w=W(),k=w.kg[V.e],ar=V.ar,me=ar.filter(function(a){return a.o===0;}),sm=me.reduce(function(a,b){return a+b.s;},0),i;
 R.f-=Math.round(sm/6);R.g-=Math.round(sm/8);if(R.f<0){R.f=0;me.forEach(function(a){a.s=Math.max(1,Math.round(a.s*.9));});lg('Falta de comida enfraquece seus exércitos.');}if(R.g<0){R.g=0;w.md-=1;}
 me.forEach(function(a){if(a.ty==='cle')a.s+=1;});
 me.slice().forEach(function(a){if(a.t!=null&&ar.indexOf(a)>=0){var t=a.t;a.t=null;if(hd(a.c,t)===1)hmv(a,t);}});
 ar.filter(function(a){return a.o===1;}).forEach(function(a){if(ar.indexOf(a)<0||rnd()>.5)return;var nb=hnb(a.c).sort(function(x,y){return hd(x,V.mc)-hd(y,V.mc);});if(nb.length&&hd(nb[0],V.mc)<hd(a.c,V.mc))hmv(a,nb[0]);});
 V.t++;if(V.t%3===0&&ar.filter(function(a){return a.o===1;}).length<6&&!ar.some(function(a){return a.c===V.ec;})){var ty=pk(['lan','esp','arq','cav','cav','lan']);ar.push({o:1,ty:ty,sp:k.sp,s:ustr(ty,k.sp,1),c:V.ec,t:null});}
 R.sel=null;
 if(V.own[V.mc]===1){lg('A capital caiu! Você foi deposto.');S.lord=0;m.of=0;m.ti=Math.min(m.ti,2);fa(-20);m.m=Math.floor(m.m/2);k.wr=0;k.rel=-30;S.rk=null;}
 else if(V.own[V.ec]===0){var gn=0;for(i=0;i<HX.length;i++)if(V.init[i]===1&&V.own[i]===0)gn++;var lt=150+w.nq*50;R.g+=lt;R.land=Math.min(12,R.land+Math.floor(gn/3));fa(10);k.wr=0;k.rel=-10;R.hw=null;lg('Vitória contra '+k.n+'! Despojos: '+lt+' de ouro e '+Math.floor(gn/3)+' regiões anexadas.');}}
function rkh(i){var R=S.rk,V=R.hw;if(!V)return;var a=V.ar.find(function(x){return x.o===0&&x.c===i;});
 if(R.sel!=null&&R.sel!==i){var s=V.ar.find(function(x){return x.o===0&&x.c===R.sel;});if(s&&hd(R.sel,i)===1){s.t=i;R.sel=null;draw();return;}}
 if(R.ut&&V.own[i]===0&&!V.ar.some(function(x){return x.c===i;})){var c=UT[R.ut][1];if(R.g<c||R.f<8){msg('Falta ouro ou comida.');return;}R.g-=c;R.f-=8;V.ar.push({o:0,ty:R.ut,sp:R.ur,s:ustr(R.ut,R.ur,0),c:i,t:null});draw();return;}
 R.sel=a?i:null;R.ut=a?null:R.ut;draw();}
function rkut(t){var R=S.rk;R.ut=R.ut===t?null:t;R.sel=null;draw();}function rkur(r){S.rk.ur=r;draw();}
var _tk5=tick;tick=function(){_tk5();var m=S.me,w=W();m.m-=(w.cm||0)*10+(m.mg||[]).length*8;if(m.m<0){m.m=0;if(w.cm||(m.mg||[]).length){w.cm=0;m.mg=[];lg('Sem dinheiro: os magos contratados partiram.');}}hwTick();};
var _dr6=draw;draw=function(){_dr6();var R=S.rk,el=$('rkp'),m=S.me;if(!R||!R.on||!R.hw||!el)return;var V=R.hw,s=22,h='<h2>Guerra contra '+W().kg[V.e].n+'</h2><div class="kv"><span>Ouro / Comida</span><span>'+Math.round(R.g)+' / '+Math.round(R.f)+'</span></div><div class="btns" style="margin:6px 0"><button class="btn alt" onclick="rktx()">Impostos: '+['baixos','normais','altos'][R.tx]+'</button><button class="btn alt" onclick="rkf()">Comprar comida (30 ouro)</button></div><div class="btns" style="margin-bottom:6px">'+Object.keys(UT).map(function(t){return'<button class="btn alt'+(R.ut===t?' on':'')+'" onclick="rkut(\''+t+'\')">'+UT[t][0]+' ('+UT[t][1]+')</button>';}).join('')+'</div><div class="btns" style="margin-bottom:6px">'+SPN.map(function(r){return'<button class="btn alt'+(R.ur===r?' on':'')+'" onclick="rkur(\''+r+'\')">'+r+'</button>';}).join('')+'</div>';
 h+='<svg viewBox="-140 -125 280 250" style="width:100%;max-width:520px">';HX.forEach(function(q,i){var cx=s*1.732*(q[0]+q[1]/2),cy=s*1.5*q[1],pts=[0,1,2,3,4,5].map(function(k){var an=(60*k-30)*Math.PI/180;return(cx+s*Math.cos(an)).toFixed(1)+','+(cy+s*Math.sin(an)).toFixed(1);}).join(' '),a=V.ar.find(function(x){return x.c===i;}),ow=V.own[i];
  h+='<polygon points="'+pts+'" fill="'+TC[V.T[i]]+'" stroke="'+(R.sel===i?'#fff':ow===0?'#4d4':ow===1?'#e55':'#555')+'" stroke-width="'+(R.sel===i?3:1.6)+'" onclick="rkh('+i+')" style="cursor:pointer"/>';
  if(i===V.mc||i===V.ec)h+='<text x="'+cx+'" y="'+(cy-8)+'" font-size="9" text-anchor="middle" fill="#fc0" pointer-events="none">★</text>';
  if(a)h+='<circle cx="'+cx+'" cy="'+(cy+1)+'" r="9" fill="'+(a.o===0?'#2a7':'#b33')+'" pointer-events="none"/><text x="'+cx+'" y="'+(cy+4)+'" font-size="8" text-anchor="middle" fill="#fff" pointer-events="none">'+a.ty[0].toUpperCase()+a.s+'</text>'+(a.t!=null?'<text x="'+cx+'" y="'+(cy+16)+'" font-size="7" text-anchor="middle" fill="#fff" pointer-events="none">→'+HX[a.t].join(',')+'</text>':'');});
 h+='</svg><p style="color:var(--mute);font-size:.82rem">Escolha um tipo de tropa e uma raça, depois clique num hexágono seu vazio para recrutar. Clique num exército seu e depois num hexágono vizinho para ordenar. Raças rendem mais no seu terreno (humano: planície, elfo: floresta, anão: montanha, povo-fera: pântano); floresta e montanha defendem. Lança vence cavalaria, cavalaria vence arqueiros e magos, arqueiros vencem lanceiros, magos vencem infantaria, guerreiros Ki vencem magos. Capital inimiga: ★ à direita.</p>';el.innerHTML=h;};
