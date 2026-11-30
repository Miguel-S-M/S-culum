/* ===== v10: técnicas, energias, casas e mundo que cresce ===== */
var CBB=0,CMB=[['fogo','nat','Queimada'],['gelo','raio','Congelamento'],['luz','sombra','Eclipse'],['arc','fogo','Explosão Arcana'],['fis','raio','Impacto Elétrico'],['nat','gelo','Geada Viva'],['sombra','fis','Golpe Sombrio'],['luz','fis','Lâmina Sagrada']];
var ET={0:[[2,'Punho Sísmico',18,'d',30,'smash'],[3,'Passo do Vento',12,'v',0,'wind'],[4,'Fúria Marcial',30,'d',55,'ki']],1:[[2,'Bola de Fogo',18,'d',32,'fire'],[3,'Lança de Gelo',20,'d',38,'ice'],[4,'Tempestade Arcana',32,'d',58,'arc']],2:[[2,'Toque Sagrado',16,'h',24,'heal'],[3,'Raio Divino',22,'d',40,'holy'],[4,'Julgamento',34,'d',60,'holy']],3:[[2,'Garras Selvagens',16,'d',30,'claw'],[3,'Casca Protetora',14,'b',0,'shield'],[4,'Fúria da Natureza',30,'o',56,'nat']]};
var ASP=[[['Berserker','ofensivo','+20% de dano nos golpes de Ki'],['Monge','defensivo','+2 saúde por semana'],['Estrategista','sábio','+1 conhecimento a cada 4 semanas']],[['Elementalista','ofensivo','+20% de dano nas magias'],['Abjurador','defensivo','+2 saúde por semana'],['Arcanista','sábio','+1 conhecimento a cada 4 semanas']],[['Inquisidor','ofensivo','+20% de dano sagrado'],['Sacerdote','defensivo','+2 saúde por semana'],['Profeta','sábio','+1 conhecimento a cada 4 semanas']],[['Caçador','ofensivo','+20% de dano da natureza'],['Druida','defensivo','+2 saúde por semana'],['Herbalista','sábio','+1 conhecimento a cada 4 semanas']]];
var _mv2=moves;moves=function(){var m=S.me,L=_mv2(),ins=L.length-2,add=[];
 [0,1,2,3].forEach(function(e){ET[e].forEach(function(t){if(lvl(e)>=t[0])add.push({n:t[1],c:t[2],k:t[3],p:t[4]+lvl(e)*2,el:eln(t[1],e),fx:t[5],e:e});});});
 L.splice.apply(L,[ins,0].concat(add));
 L.forEach(function(v){v.id=v.id||v.n;var u=(m.tu||{})[v.id]||0,a=(m.asp||{})[v.e];if(v.k==='d'||v.k==='o'||v.k==='s'||v.k==='l'){if(a==='ofensivo')v.p=Math.round(v.p*1.2);if(u>=10)v.p=Math.round(v.p*1.1);if(u>=25){v.p=Math.round(v.p*1.2);v.c=Math.max(0,v.c-2);}}v.n=v.n+(u>=25?' ★★':u>=10?' ★':'');});return L;};
var _pd4=pdm;pdm=function(){return _pd4()+CBB;};
var _ca=cbAct;cbAct=function(i){var c=S.cb;if(!c)return;var v=moves()[i],m=S.me;if(!v)return;
 if(v.k==='d'||v.k==='o'||v.k==='s'||v.k==='l'){var el=v.el||'fis',cb=CMB.find(function(x){return x[0]===c.last&&x[1]===el;});if(cb){CBB=.25;c.l.push('COMBO: '+cb[2]+'!');}c.last=el;}else if(v.k!=='f')c.last=null;
 _ca(i);CBB=0;if(v.k!=='x'&&v.k!=='f'){m.tu=m.tu||{};m.tu[v.id]=(m.tu[v.id]||0)+1;var u=m.tu[v.id];if(u===10||u===25)lg('Dominou: '+v.id+(u===25?' (aperfeiçoada)':' (★)')+'.');}};
function aspEv(e){var m=S.me;return{x:'Despertar de '+EN[e],d:'Sua '+EN[e].toLowerCase()+' atingiu o nível 3. Escolha o seu aspecto: a escolha é para sempre.',o:ASP[e].map(function(a){return ob(a[0]+': '+a[2],function(){m.asp=m.asp||{};m.asp[e]=a[1];lg('Despertou: '+a[0]+' ('+EN[e]+').');});})};}
/* casas */
var _hm=hm;hm=function(i){var p=_hm(i),w=W(),H=w.fh[i],m=S.me,ex=[];
 if(m.hm===undefined||m.hm===null)ex.push(ob('Jurar lealdade à casa (relação 50+)',function(){if(H.r<50){lg('A casa não confia em você o bastante.');return;}m.hm=i;lg('Você jurou lealdade à '+H.n+'. Receberá apoio e acompanhará a sorte da casa.');}));
 else if(m.hm===i)ex.push(ob('Deixar a casa',function(){m.hm=null;H.r-=25;lg('Você deixou a '+H.n+'.');}),ob('Contribuir com ouro (100)',function(){if(m.m<100)return;lm(100);H.pw=Math.min(120,(H.pw||50)+6);H.r+=5;lg('A '+H.n+' ficou mais forte.');}));
 p.o.splice.apply(p.o,[p.o.length-1,0].concat(ex));p.d+=' Poder: '+Math.round(H.pw||50)+'.'+(H.gen?' Geração '+H.gen+'.':'')+(m.hm===i?' Você é membro.':'');return p;};
function chr(t){var w=W();w.ch=w.ch||[];w.ch.unshift('Sem '+S.week+': '+t);if(w.ch.length>8)w.ch.pop();lg(t);}
function kgWar(){var w=W(),K=w.kg,a=ri(0,K.length-1),b=ri(0,K.length-1);if(a===b)return;var A=K[a],B=K[b],wn=(A.pw||50)+ri(-12,12)>(B.pw||50)?a:b,ls=wn===a?b:a,vs=w.pl.filter(function(p){return p.k===ls;});K[wn].pw=(K[wn].pw||50)+6;K[ls].pw=(K[ls].pw||50)-10;
 if(vs.length){var v=pk(vs);v.k=wn;chr('O reino '+K[wn].n+' tomou a vila '+v.n+' de '+K[ls].n+'.');}else chr('Guerra entre reinos: '+K[wn].n+' venceu '+K[ls].n+'.');}
function houseGrow(){var w=W(),H=pk(w.fh);if(H.t.length<6){var t=[H.n.replace('Casa ','')+' '+pk(['Ascendente','Dourada','Ancestral','Sombria','Real'])+' '+(H.t.length+1),H.t[0][1],'d',30+Math.round((H.pw||50)/3),22];H.t.push(t);chr('A '+H.n+' desenvolveu uma nova técnica: '+t[0]+'.');}
 if(H.rq.length<4){var k=pk(['dm','h','en','m','f']),v={dm:.08,h:2,en:4,m:5,f:1}[k],r=[pk(['Anel','Elmo','Estandarte','Manto'])+' da '+H.n.replace('Casa ',''),k,v];H.rq.push(r);chr('A '+H.n+' forjou uma relíquia: '+r[0]+'.');}}
function houseSplit(){var w=W(),F=w.fh;if(F.length>=9)return;var pi=0;F.forEach(function(h,i){if((h.pw||0)>(F[pi].pw||0))pi=i;});var P=F[pi];if((P.pw||0)<80)return;
 var N={n:'Casa '+pk(S1)+pk(S2),sp:P.sp,c:P.c,g:P.g,p:P.p,bm:rnd()<.4?1:0,t:P.t.slice(0,2),rq:[],r:ri(-5,10),f:P.f,pt:0,dw:0,pw:40,gen:1};P.pw-=25;F.push(N);fxa(pi,F.length-1,-20);chr('A '+P.n+' se dividiu: nasce a '+N.n+'.');}
function newKing(){var w=W(),sp=pk(SPN),nm='Reino de '+pk(S1)+pk(S2);w.kg.push({n:nm,sp:sp,rel:ri(-10,10),f:0,al:0,wr:0,pw:40});w.pl.push({n:'Vila '+pk(S1)+pk(S2),k:w.kg.length-1,d:ri(3,5),f:0});chr('Rumores: uma revolta fundou um novo reino além das fronteiras.');}
function npcMaster(){var p=pk(aliveN().filter(function(x){return x.age>=25&&!x.mt;}));if(!p)return;p.mt=1;chr(p.n+' abriu uma escola e virou mestre local.');revM();}
function townGrow(){var w=W();if(w.md>=60){newOp();newOp();if(S.npcs.length<popCap()+10)imm(pk(SPN));chr('Aldeburgo prosperou: novas vagas e novos moradores.');}else if(w.md<35){var ex=aliveN().filter(function(p){return!p.pf&&!p.hb&&p.id!==S.me.sx&&p.id!==S.lord&&p.age>=18;});if(ex.length){var e=pk(ex);S.npcs=S.npcs.filter(function(x){return x!==e;});chr('Aldeburgo encolheu: '+e.n+' partiu em busca de dias melhores.');}}}
function wAuto(){var w=W(),F=w.fh,m=S.me,i,j,wk=S.week;F.forEach(function(h){if(h.pw===undefined)h.pw=40+ri(0,30);h.pw=Math.max(10,Math.min(120,h.pw+(rnd()<.2?ri(-2,3):0)));if(wk%52===0)h.gen=(h.gen||1)+1;});if(w.kr===undefined)w.kr=0;w.kg.forEach(function(k){if(k.pw===undefined)k.pw=50+ri(0,30);});
 if(m.hm!==undefined&&m.hm!==null&&F[m.hm])m.m+=3+Math.floor(F[m.hm].pw/20);
 if(wk%40===17)kgWar();if(wk%60===11)houseGrow();if(wk%100===50)houseSplit();if(wk%120===30)newKing();if(wk%50===25)npcMaster();if(wk%26===13)townGrow();
 if(wk%12!==5)return;var k=ri(0,4),ps=F.map(function(h,x){return x;});i=pk(ps);j=pk(ps);if(i===j)return;var A=F[i],B=F[j];
 if(k===0&&fxr(i,j)>-10){fxa(i,j,22);A.pw+=4;B.pw+=4;chr('Aliança: a '+A.n+' e a '+B.n+' uniram forças.');}
 else if(k===1&&fxr(i,j)<10){fxa(i,j,-30);var wn=A.pw+ri(-10,10)>B.pw?A:B,ls=wn===A?B:A;wn.pw+=8;ls.pw-=10;w.md=Math.max(0,w.md-2);chr('Guerra entre casas: a '+wn.n+' derrotou a '+ls.n+'.');if(m.hm!==undefined&&m.hm!==null){if(F[m.hm]===wn){m.m+=40;fa(1);lg('Sua casa venceu: você recebeu 40 e prestígio.');}else if(F[m.hm]===ls){m.m=Math.max(0,m.m-30);lg('Sua casa perdeu a guerra: você perdeu 30.');}}}
 else if(k===2&&i!==w.kr&&A.pw>=F[w.kr].pw-8&&rnd()<.6)coupH(i);
 else if(k===3){fxa(i,j,15);chr('Casamento entre as casas '+A.n+' e '+B.n+' selou a paz.');}
 else if(k===4&&A.bm){A.pw-=8;A.bm=rnd()<.5?0:1;chr('Escândalo: o mercado negro da '+A.n+' foi exposto'+(A.bm?'':' e a casa abandonou o negócio')+'.');}}
var _tk7=tick;tick=function(){_tk7();var m=S.me;
 if(m.pd>=0&&m.tr[m.pd]>0)m.tr[m.pd]+=.3;
 [0,1,2,3].forEach(function(e){var a=(m.asp||{})[e];if(a==='defensivo')m.h=Math.min(100,m.h+2);if(a==='sábio'&&S.week%4===0)m.k+=1;});
 if(!pend&&!XP&&!S.cb&&!S.over){for(var e=0;e<4;e++)if(lvl(e)>=3&&!(m.asp&&m.asp[e])){pend=aspEv(e);break;}}};
var _dr8=draw;draw=function(){_dr8();var w=W(),el=$('wp');if(!el)return;var h='<h2 style="margin-top:10px">Grandes casas</h2>'+w.fh.map(function(x,i){return x.f?'<div class="kv"><span>'+(i===w.kr?'👑 ':'')+x.n+'</span><span>poder '+Math.round(x.pw||50)+(x.bm?', mercado negro':'')+'</span></div>':'';}).join('');
 if((w.ch||[]).length)h+='<h2 style="margin-top:10px">Crônica do mundo</h2><ul class="log">'+w.ch.slice(0,5).map(function(x){return'<li>'+x+'</li>';}).join('')+'</ul>';el.insertAdjacentHTML('beforeend',h);};

/* ===== v11: ressonância de energias, missões de casa, eras ===== */
var HY=[[0,1,'Lâmina Arcana',24,'d',46,'slash','arc'],[1,2,'Luz Arcana',24,'d',44,'holy','luz'],[0,3,'Fúria Bestial',24,'d',46,'claw','nat'],[2,3,'Cura da Natureza',20,'h',34,'heal','nat'],[0,2,'Punho Sagrado',24,'d',44,'smash','luz'],[1,3,'Magia Selvagem',24,'o',44,'nat','nat']];
function hyOk(h){return lvl(h[0])>=3&&lvl(h[1])>=3;}
var _mv3=moves;moves=function(){var L=_mv3(),ins=L.length-2,add=[];HY.forEach(function(h){if(hyOk(h))add.push({n:h[2],id:h[2],c:h[3],k:h[4],p:h[5]+Math.round((lvl(h[0])+lvl(h[1]))*1.5),el:h[7],fx:h[6],e:h[0]});});L.splice.apply(L,[ins,0].concat(add));return L;};
var HRN=['Recruta','Soldado','Capitão','Braço-direito'];
function hrank(){var m=S.me,r=m.hr||0,H=W().fh[m.hm];if(H&&r>0&&r%3===0){if(r%6===0)giveRelic(H);else giveTech(H);lg('Você foi promovido na '+H.n+': '+HRN[Math.min(3,Math.floor(r/3))]+'.');}}
function hmis(){var m=S.me,F=W().fh,H=F[m.hm];if(!H)return null;return{x:'Missão da '+H.n,d:'Seu posto: '+HRN[Math.min(3,Math.floor((m.hr||0)/3))]+'. A casa pede o seu serviço.',o:[
 ob('Caçar uma ameaça à casa (luta)',function(){foe('hunt',['Ameaça à '+H.n,70+Math.round((H.pw||50)/2),9,15,90]);S.cb.ctx='hm';S.cb.hi=m.hm;}),
 ob('Escoltar um comboio (+60)',function(){m.m+=60;m.hr=(m.hr||0)+1;H.r+=4;lg('Missão cumprida: escolta para a '+H.n+'.');hrank();}),
 ob('Investigar uma casa rival',function(){var os=F.map(function(x,i){return i;}).filter(function(i){return i!==m.hm&&F[i].f;});if(!os.length)return;var j=pk(os);F[j].pw-=3;fxa(m.hm,j,-8);m.hr=(m.hr||0)+1;lg('Você descobriu segredos da '+F[j].n+'.');hrank();}),
 ob('Recusar',function(){H.r-=6;})]};}
var _ce6=cbEnd;cbEnd=function(){var c=S.cb,won=c&&c.ctx==='hm'&&c.e.hp<=0;_ce6();if(won){var m=S.me;m.hr=(m.hr||0)+1;W().fh[c.hi].r+=6;fa(1);lg('Missão da casa cumprida.');hrank();}};
var ERA=[['Era da Paz','o ânimo do povo cresce e as guerras diminuem'],['Era da Expansão','chegam mais moradores e surgem novas masmorras'],['Era da Guerra','reinos e casas lutam mais'],['Era da Magia','magias e técnicas ficam 10% mais fortes']];
function eraI(){return Math.floor(S.week/104)%4;}
var _pd5=pdm;pdm=function(){return _pd5()+(eraI()===3?.1:0);};
var _tk8=tick;tick=function(){_tk8();var m=S.me,w=W(),ei=eraI();
 if(w.eraI!==ei){w.eraI=ei;chr('Começou a '+ERA[ei][0]+': '+ERA[ei][1]+'.');}
 if(ei===0)w.md=Math.min(100,w.md+.3);
 if(ei===1){if(rnd()<.04&&S.npcs.length<popCap()+10)imm(pk(SPN));if(S.week%40===9)revD();}
 if(ei===2&&S.week%6===1&&rnd()<.5)kgWar();
 if(S.week%60===29)revD();
 HY.forEach(function(h){m.hy=m.hy||[];if(m.hy.indexOf(h[2])<0&&hyOk(h)){m.hy.push(h[2]);lg('Desbloqueou: '+h[2]+' (ressonância entre '+EN[h[0]]+' e '+EN[h[1]]+').');}});
 if(m.hm!==undefined&&m.hm!==null&&rnd()<.04&&!pend&&!XP&&!S.cb&&!S.over){var p=hmis();if(p)pend=p;}};
var _cu=cbUpd;cbUpd=function(){_cu();var c=S.cb,t=document.getElementById('cbt');if(c&&t&&nt('percepcao')>0){var tg=mon(c.e.n).tg;t.textContent+=' — fraco a: '+Object.keys(EL).filter(function(k){return EL[k].a.indexOf(tg)>=0;}).join(', ');}};
var _dr9=draw;draw=function(){_dr9();var el=$('wp'),m=S.me;if(!el)return;el.insertAdjacentHTML('beforeend','<div class="kv"><span>Era do mundo</span><span>'+ERA[eraI()][0]+'</span></div>'+(m.hm!==undefined&&m.hm!==null&&W().fh[m.hm]?'<div class="kv"><span>Posto na '+W().fh[m.hm].n+'</span><span>'+HRN[Math.min(3,Math.floor((m.hr||0)/3))]+'</span></div>':''));};
