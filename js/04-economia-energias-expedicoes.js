var DC=[['taxup','Aumentar impostos'],['taxdn','Reduzir impostos'],['wall','Construir muralha (200)'],['acad','Fundar academia (250)'],['war','Declarar guerra ao reino vizinho (100)'],['feast','Dar um grande festival (80)'],['patrol','Reforçar a guarda da cidade (120)'],['road','Construir estradas comerciais (180)']];
function initActs(){$('act').innerHTML=ACTS.map(function(a){return'<option value="'+a.v+'">'+a.n+'</option>';}).join('');$('pa').innerHTML=PA.map(function(p){return'<option value="'+p.id+'">'+p.n+' ('+EN[p.e]+', '+MST(p)+'): '+p.d+'</option>';}).join('');$('dc').innerHTML=DC.map(function(d){return'<option value="'+d[0]+'">'+d[1]+'</option>';}).join('');}
JX['_rei']=[EV('Conspiração contra você','Nobres insatisfeitos planejam derrubar seu governo.',[ob('Executar os suspeitos',function(){var a=S.npcs.filter(function(p){return!p.dead&&p.w>80&&p.sx!=='me';});for(var i=0;i<2;i++){var v=a.length?a.splice(Math.floor(rnd()*a.length),1)[0]:null;if(v){v.dead=1;lg(v.n+' foi executado por conspiração.');}}fa(-6);S.npcs.forEach(function(p){if(!p.dead)p.rel-=3;});}),ob('Investigar (30)',function(){lm(30);if(rnd()<.5){fa(4);lg('A conspiração foi descoberta e desfeita.');}else lg('A investigação não achou nada.');}),ob('Ignorar',function(){if(rnd()<.3){S.lord=0;S.me.of=0;fa(-10);lg('A conspiração deu certo: você foi deposto.');lordChk();}else lg('Nada aconteceu desta vez.');})]),
EV('Embaixada do reino vizinho','Um enviado propõe uma aliança.',[ob('Aceitar a aliança',function(){gn(30,60,'A aliança rendeu presentes');fa(2);}),ob('Recusar',function(){lg('Recusou a aliança.');})]),
function(){var d=S.dc||{};if(!(d.tx>=2))return null;return{x:'Revolta contra os impostos',d:'O povo protesta contra os impostos altos.',o:[ob('Reduzir os impostos',function(){S.dc.tx=1;fa(2);lg('Reduziu os impostos para acalmar o povo.');}),ob('Reprimir',function(){foe('duel');})]};},
EV('Pedido de anistia','Presos pedem perdão ao novo governo.',[ob('Conceder',function(){for(var i=0;i<3;i++){var p=npcR();if(p)p.rel=Math.min(100,p.rel+5);}fa(2);lg('Concedeu anistia.');}),ob('Negar',function(){lg('Negou a anistia.');})])];
JOBS['Desempregado']=0;
var GJ={f:['Agricultor','Pescador'],t:['Ferreiro','Artesão'],l:['Comerciante'],r:['Curandeiro','Sacerdote']},GW={f:1,t:.35,l:.25,r:.25},GC={f:4,t:1.4,l:2,r:1},GN={f:'Comida',t:'Ferramentas',l:'Artigos de luxo',r:'Remédios'};
var BG={'Barraca':'f','Oficina':'t','Loja':'l','Casa de Avaliações':'l','Consultório de Curas':'r','Mensageria':'t','Taverna':'f','Estalagem':'f','Ferraria':'t','Alquimia':'r','Caravana':'l','Casa de Câmbio':'l'};
function ec(){S.ec=S.ec||{pr:{f:100,t:100,l:100,r:100},un:0};return S.ec;}
var SZN={f:[1.05,.95,.85,1.2],t:[1,1,.95,1.05],l:[1.05,1.1,1,.9],r:[1,.95,1,1.25]},WZN={f:1.1,t:1.25,l:.9,r:1.15};
function atWar(){try{return W().kg.some(function(k){return k.wr;});}catch(e){return false;}}
function pxm(g){var x=SZN[g][Math.floor((S.week%52)/13)],dd=S.lord==='me'&&S.dc?S.dc:{};if(g==='f'&&dd.sf)x*=.85;if(g==='r'&&dd.sr)x*=.85;if(g==='l'&&dd.tl)x*=1.1;if(g==='f'&&S.hv)x*=S.hv>0?.85:1.3;if(atWar())x*=WZN[g];return x;}
function livx(){return(PX('f')*.5+PX('t')*.15+PX('l')*.15+PX('r')*.2)/100;}
function jw(j){var g=jg(j);return g?jx(j):Math.max(.8,Math.min(1.3,livx()));}
function rentc(){return Math.round(1.5*livx());}
function foodc(){return Math.max(1,Math.round(2*PX('f')/100));}
function npcCosts(p){var f=p.rt?.7:1;p.w=Math.max(0,Math.round(p.w-f*(foodc()+(p.ho!==0?rentc():0)+p.w*.01)));}
function harvest(){if(S.week%52===26&&S.hvw!==S.week){S.hvw=S.week;var r=rnd();S.hv=r<.2?-1:r<.4?1:0;if(S.hv)lg(S.hv<0?'A colheita deste ano foi ruim: a comida vai custar mais até a próxima.':'A colheita deste ano foi farta: a comida vai custar menos até a próxima.');}}
function ecoNotes(){var z=['Primavera','Verão','Outono','Inverno'][Math.floor((S.week%52)/13)],n=[];n.push('Estação: '+z+' (comida '+(SZN.f[Math.floor((S.week%52)/13)]>1?'mais cara':'mais barata')+', remédios '+(SZN.r[Math.floor((S.week%52)/13)]>1?'mais caros':'normais')+')');n.push('Colheita: '+(S.hv>0?'farta':S.hv<0?'ruim':'normal'));n.push('Guerra: '+(atWar()?'ativa (ferramentas e remédios mais caros)':'nenhuma'));return n;}
function PX(g){return Math.round(ec().pr[g]*pxm(g));}
function jg(j){for(var g in GJ)if(GJ[g].indexOf(j)>=0)return g;return null;}
function jx(j){var g=jg(j);return g?Math.max(.7,Math.min(1.4,PX(g)/100)):1;}
function hot(){var b=null;for(var g in GJ)if(!b||PX(g)>PX(b))b=g;return b;}
function econ(){harvest();var E=ec(),al=S.npcs.filter(function(p){return!p.dead&&p.age>=16;}),ad=al.length;
 for(var g in GJ){var sp=0;al.forEach(function(p){if(GJ[g].indexOf(p.job)>=0)sp+=1;if(p.bz&&(p.bg||'l')===g)sp+=2;});S.me.biz.forEach(function(b){if(BG[b.t]===g)sp+=(b.lv||1);});sp=Math.max(1,sp*GC[g]);var tg=Math.max(50,Math.min(220,100*ad*GW[g]/sp));E.pr[g]=Math.max(40,Math.min(250,Math.round(E.pr[g]+(tg-E.pr[g])*.15+ri(-3,3))));}
 if(rnd()<.04){var gx=pk(Object.keys(GJ)),f=rnd()<.5?1.3:.75;E.pr[gx]=Math.round(Math.max(40,Math.min(250,E.pr[gx]*f)));lg((f>1?'Escassez de ':'Excesso de ')+GN[gx].toLowerCase()+': os preços '+(f>1?'dispararam':'despencaram')+'.');}
 al.forEach(function(p){if(p.job==='Criança'||p.hb)return;var g=jg(p.job);if(g)p.w=Math.max(0,p.w+Math.round((PX(g)-100)/25));
  if(g&&PX(g)<75&&rnd()<.03){lg(p.n+' perdeu o emprego de '+p.job+'.');p.job='Desempregado';}
  else if(p.job==='Desempregado'&&rnd()<.06){var hg=hot();p.job=pk(GJ[hg]);lg(p.n+' conseguiu emprego como '+p.job+'.');}
  var g2=p.bg||'l';
  if(p.bz&&PX(g2)<70&&rnd()<.04){p.bz=0;lg(p.n+' fechou o negócio por falta de lucro.');}
  else if(!p.bz&&p.w>80&&rnd()<.02){var hg2=hot();if(PX(hg2)>125){p.bz=1;p.bg=hg2;p.w-=40;lg(p.n+' abriu um negócio de '+GN[hg2].toLowerCase()+'.');}}});
 E.un=ad?al.filter(function(p){return p.job==='Desempregado';}).length/ad:0;}
function renderEco(){var E=ec(),m=S.me,al=S.npcs.filter(function(p){return!p.dead&&p.age>=16;}),h='',gs=m.gs||{};
 if(!$('gd').options.length)$('gd').innerHTML=Object.keys(GN).map(function(g){return'<option value="'+g+'">'+GN[g]+'</option>';}).join('');
 for(var g in GJ){var v=PX(g);h+='<div class="kv"><span>'+GN[g]+(gs[g]>0?' (seu estoque: '+Math.round(gs[g])+')':'')+'</span><span>'+v+(v>130?' (caro)':v<75?' (barato)':' (normal)')+'</span></div>';}
 h+=histHtml()+bestHtml()+ctHtml()+regHtml();ecoNotes().forEach(function(x){h+='<p class="sd" style="margin:2px 0">'+x+'</p>';});h+='<div class="kv"><span>Custo de vida de um NPC por semana</span><span>comida '+foodc()+' + aluguel '+rentc()+' + 1% do que possui</span></div><div class="kv"><span>Tratamento de saúde</span><span>'+Math.round(10*PX('r')/100)+'</span></div>';h+='<div class="kv"><span>Mana no ambiente</span><span>'+Math.round((S.amb||1)*100)+'%</span></div>';h+='<div class="kv"><span>Desemprego</span><span>'+Math.round((E.un||0)*100)+'%</span></div><div class="kv"><span>Negócios de NPCs</span><span>'+al.filter(function(p){return p.bz;}).length+'</span></div>';
 $('eco').innerHTML=h;}
ACTS.push({v:'buyg',c:'Negócios',n:'Comprar um lote de mercadorias',d:'Custa 50 ao preço atual. Escolha o item abaixo.'},{v:'sellg',c:'Negócios',n:'Vender o estoque de mercadorias',d:'Vende tudo ao preço atual. Escolha o item abaixo.'});
function src(i){var m=S.me;return!!((m.acl&&m.acl[i]>=3)||m.gd||(S.dc&&S.dc.ac)||(m.af||[]).some(function(a){return a.e===i;})||Object.keys(m.ms||{}).some(function(id){var P=PA.find(function(x){return x.id===id;});return P&&P.e===i&&m.ms[id]>=1;}));}
function emax(i){var m=S.me;return 20+10*lvl(i)+Math.round((m.ap[i]||0)/10)+(i===3&&m.sp==='Povo-fera'?10:0)+10*(m.af||[]).filter(function(a){return a.e===i;}).length;}
function ee(){var m=S.me;if(!m.ee)m.ee=[0,1,2,3].map(emax);return m.ee;}
function spend(i,c){var m=S.me,E=ee(),r=E[i];if(r>=c){E[i]=r-c;return 1;}if(i===2)return 0;var d=c-r;E[i]=0;if(i===1){m.h-=d;lg('Sobrecarga arcana: o excesso de Mana feriu você.');}else if(i===0){m.h-=Math.round(d/2);lg('Você forçou o Ki além do limite do corpo.');}else{m.h-=Math.round(d*1.5);lg('Você consumiu a própria vitalidade.');}return 1;}
function erec(){var m=S.me,E=ee();for(var i=0;i<4;i++){var mx=emax(i),r;if(i===0)r=Math.round(mx*.15);else if(i===1)r=Math.round(mx*.25*(S.amb||1));else if(i===2)r=Math.round(mx*.08)+S.npcs.filter(function(p){return!p.dead&&p.rel>=50;}).length;else r=Math.round(mx*.2*Math.max(.3,m.h/100));E[i]=Math.min(mx,E[i]+r);}
 if(rnd()<.012){var q=ri(0,3);if(m.ap[q]<70){m.ap[q]+=ri(15,25);lg('Um acontecimento despertou um potencial oculto em '+EN[q]+'.');}}
 if((m.tq||[]).length&&!m.gd&&rnd()<.01){var lt=m.tq.splice(ri(0,m.tq.length-1),1)[0];m.lost=m.lost||[];m.lost.push(lt);lg('Você esqueceu a técnica '+lt.n+'. Talvez possa redescobri-la.');}}
function capR(i){var m=S.me,t=Math.floor(m.tr[i]/15);if(t<=lvl(i))return'';return 1+Math.floor(m.k/8)<=lvl(i)?', limitado por conhecimento':', precisa de mestre, guilda, academia ou artefato';}
function renderTq(){var m=S.me,th=(m.tq||[]).map(function(t,x){return'<option value="'+x+'">'+t.n+'</option>';}).join('')||'<option value="">(nenhuma)</option>';if($('tq').dataset.h!==th){$('tq').innerHTML=th;$('tq').dataset.h=th;}}
var AFN=['Cinto de Treino Antigo','Cristal de Mana','Relicário Sagrado','Presa Ancestral'],ESC=['Escola Marcial','Academia Arcana','Templo-Escola','Círculo da Natureza'];
var FN={'01':'Lâmina Encantada','02':'Punho Sagrado','03':'Corpo Bestial','12':'Prisão Ritual','13':'Veneno Arcano','23':'Cura Espiritual'},FK={'01':'d','02':'l','03':'u','12':'s','13':'o','23':'h'},FP={'01':28,'02':26,'03':0,'12':24,'13':16,'23':34};
function ruins(){var m=S.me;return{x:'Ruínas antigas',d:'Você encontra um santuário esquecido, com inscrições e um possível artefato.',o:[ob('Explorar o santuário',function(){if(rnd()<.3){foe('amb');lg('Um guardião despertou no santuário.');return;}var e=ri(0,3);m.af=m.af||[];m.af.push({n:AFN[e],e:e});m.k+=3;lg('Encontrou um artefato: '+AFN[e]+' ('+EN[e]+'). Ele aumenta seu limite de energia e serve de fonte de aprendizado.');}),ob('Decifrar as inscrições',function(){m.k+=5;var e=ri(0,3);m.tr[e]+=3;if((m.lost||[]).length){m.tq=m.tq||[];m.tq.push(m.lost.pop());lg('Decifrou um pergaminho e redescobriu uma técnica perdida.');}else lg('As inscrições ensinaram algo sobre '+EN[e]+'.');}),ob('Ignorar',function(){lg('Deixou as ruínas em paz.');})]};}
function wild(){return rnd()<.3?ruins():wild0();}
ACTS.push({v:'fuse',c:'Caminhos',n:'Combinar duas energias (experimental)',d:'Escolha as duas energias abaixo. Algumas combinações são mais difíceis.'},{v:'academy',c:'Caminhos',n:'Estudar numa escola ou academia',d:'Custa 30. Escolha a energia abaixo. 3 aulas viram fonte de aprendizado.'},{v:'tsell',c:'Caminhos',n:'Vender, divulgar ou guardar uma técnica',d:'Escolha a técnica abaixo.'});
var INF=[['pol','Política','pol'],['sub','Submundo','sub'],['mil','Militar','mil'],['aca','Acadêmica','aca'],['eco','Econômica','eco'],['rel','Religiosa','rel']];
function infVal(k){var m=S.me;
 if(k==='pol')return Math.round((m.fm||0)+(m.of||0)*12+(m.ti||0)*8+(hasRa('Coroa de Cinzas')?15:0));
 if(k==='sub')return(m.sb||0)*4+(m.gg||0)*12;
 if(k==='mil')return(m.st||[]).length*8+(m.gd?m.gd.lv*10:0)+(CC.indexOf(m.job)>=0?15:0)+(m.vw||0)*2+((m.pets||[]).indexOf('Dragão')>=0?25:0);
 if(k==='aca')return m.k+(m.acl||[]).reduce(function(a,b){return a+b;},0)*3+(S.dc&&S.dc.ac?15:0);
 if(k==='eco')return Math.round(m.m/20)+m.biz.length*8;
 return lvl(2)*8+(m.job==='Sacerdote'?15:0)+S.npcs.filter(function(p){return!p.dead&&p.rel>=70;}).length*2;}
function infB(){return Math.min(40,Math.round(infVal($('inf').value)*.4));}
function useInf(){var m=S.me,k=$('inf').value,b=infB();
 if(k==='sub'){m.ht=(m.ht||0)+2;m.sb=(m.sb||0)+1;lg('Você usou contatos do submundo.');if(rnd()<.25){fa(-3);lg('Seus métodos vazaram e abalaram sua reputação.');}}
 else if(k==='mil'){for(var i=0;i<2;i++){var p=npcR();if(p)p.rel-=2;}lg('Você usou a força como argumento.');}
 else if(k==='eco'){if(m.m>=40)m.m-=40;else b=Math.round(b/2);lg('Você usou dinheiro para abrir portas.');}
 else if(k==='aca')lg('Você usou seu prestígio acadêmico.');
 else if(k==='rel')lg('Você usou sua influência religiosa.');
 else lg('Você usou sua influência política.');
 return b;}
var LAWN={ser1:'servidão legalizada',ser0:'servidão abolida',arm1:'porte de armas liberado',arm0:'porte de armas proibido'};
var BMA={'Lobo-lunar':[80,0,0],'Cervo de cristal':[100,0,0],'Raposa-fogo':[90,0,0],'Coruja arcana':[110,0,0],'Grifo':[450,8,.15],'Unicórnio':[550,10,.2],'Fênix':[1000,14,.3],'Wyvern':[1400,18,.35],'Dragão':[3200,25,.5]};
var RA=[['Coroa de Cinzas','+15 de influência política'],['Espada Sem Nome','+15% de dano em combate'],['Tomo Proibido','+10 de conhecimento e +20 de reserva de Mana'],['Amuleto do Dragão','-10% de dano recebido'],['Olho do Oráculo','revela a personalidade de todos'],['Anel da Guilda Perdida','+4 por nível de guilda a cada semana']];
function hasRa(n){return(S.me.ra||[]).indexOf(n)>=0;}
function giveRa(r){var m=S.me;m.ra=m.ra||[];m.ra.push(r[0]);fa(3);if(r[0]==='Tomo Proibido')m.k+=10;if(r[0]==='Olho do Oráculo')S.npcs.forEach(function(p){p.kn=1;});lg('Obteve o artefato raro '+r[0]+': '+r[1]+'.');}
function pdm(){return 1+myPaths().reduce(function(a,p){return a+(p.dm||0);},0)+(hasRa('Espada Sem Nome')?.15:0);}
function pdf(){return 1-Math.min(.5,myPaths().reduce(function(a,p){return a+(p.df||0);},0)+(hasRa('Amuleto do Dragão')?.1:0));}
function emax(i){var m=S.me;return 20+10*lvl(i)+Math.round((m.ap[i]||0)/10)+(i===3&&m.sp==='Povo-fera'?10:0)+10*(m.af||[]).filter(function(a){return a.e===i;}).length+(i===1&&hasRa('Tomo Proibido')?20:0);}
var PP={'Grifo':6,'Unicórnio':6,'Fênix':9,'Wyvern':12,'Dragão':25},PCST={'Wyvern':3,'Dragão':6};
function petp(){return(S.me.pets||[]).reduce(function(a,n){return a+(PP[n]||3);},0);}
function petc(){return(S.me.pets||[]).reduce(function(a,n){return a+(PCST[n]||1);},0);}
function pimp(){var m=S.me;myPaths().forEach(function(p){m.m+=p.w||0;if(S.week%4===0&&p.f)fa(p.f);if(p.s){var q=npcR();if(q)q.rel+=p.s;}});
 var s=m.sv||0;for(var i=0;i<s;i++)m.m+=ri(4,8);if(s&&rnd()<.04*s){m.sv--;lg('Um servo fugiu durante a noite.');}
 if(m.gg){m.m+=ri(8,16)*m.gg;if(rnd()<.3)m.ht=(m.ht||0)+1;}
 if(m.ht>0&&rnd()<.2)m.ht--;
 if(hasRa('Anel da Guilda Perdida')&&m.gd)m.m+=4*m.gd.lv;
 if((m.pets||[]).indexOf('Dragão')>=0&&S.week%4===0)fa(1);}
var RR=[['Dragão',260,22,36,1000,.004],['Wyvern',140,14,22,300,.015],['Fênix',110,12,18,260,.02],['Unicórnio',80,8,13,180,.04],['Grifo',90,10,16,150,.06]];
function rare(c){var m=S.me;return{x:c[0]+' à vista!',d:'Uma criatura lendária cruza seu caminho. Poucos viram algo assim.',o:[ob('Enfrentar',function(){foe('wild',c);}),ob('Tentar domesticar',function(){var ch=5+(nt('animais')?20:0)+lvl(3)*6+lvl(2)*3+(m.pa&&m.pa[3]==='domador'?15:0)+(c[0]==='Dragão'?-10:0);m.pets=m.pets||[];if(c[0]!=='Dragão'&&m.pets.length>=4){lg('Você já tem 4 companheiros.');return;}if(c[0]==='Dragão'&&lvl(3)<4){m.h-=25;lg('Sem domínio suficiente da energia vital, o dragão quase matou você.');return;}if(rnd()*100<Math.min(60,ch)){m.pets.push(c[0]);fa(c[0]==='Dragão'?15:6);lg(c[0]+' aceitou acompanhar você. Uma lenda nasce.');}else{m.h-=15;lg(c[0]+' recusou e feriu você.');}}),ob('Observar com respeito',function(){m.k+=4;fa(2);lg('Observou '+c[0]+' à distância e aprendeu muito.');})]};}
function wild(){if(rnd()<.3)return ruins();var bo=1+lvl(3)*.3+(nt('percepcao')?.3:0);for(var i=0;i<RR.length;i++)if(rnd()<RR[i][5]*bo)return rare(RR[i]);return wild0();}
function ruins(){var m=S.me;return{x:'Ruínas antigas',d:'Você encontra um santuário esquecido, com inscrições e um possível artefato.',o:[ob('Explorar o santuário',function(){if(rnd()<.3){foe('amb');lg('Um guardião despertou no santuário.');return;}if(rnd()<.08){var av=RA.filter(function(r){return(m.ra||[]).indexOf(r[0])<0;});if(av.length){giveRa(pk(av));return;}}var e=ri(0,3);m.af=m.af||[];m.af.push({n:AFN[e],e:e});m.k+=3;lg('Encontrou um artefato: '+AFN[e]+' ('+EN[e]+'). Ele aumenta seu limite de energia e serve de fonte de aprendizado.');}),ob('Decifrar as inscrições',function(){m.k+=5;var e=ri(0,3);m.tr[e]+=3;if((m.lost||[]).length){m.tq=m.tq||[];m.tq.push(m.lost.pop());lg('Decifrou um pergaminho e redescobriu uma técnica perdida.');}else lg('As inscrições ensinaram algo sobre '+EN[e]+'.');}),ob('Ignorar',function(){lg('Deixou as ruínas em paz.');})]};}
function renderTq(){var m=S.me,th=(m.tq||[]).map(function(t,x){return'<option value="'+x+'">'+t.n+'</option>';}).join('')||'<option value="">(nenhuma)</option>';if($('tq').dataset.h!==th){$('tq').innerHTML=th;$('tq').dataset.h=th;}if(!$('an').dataset.h){$('an').innerHTML=Object.keys(BMA).map(function(k){return'<option value="'+k+'">'+k+' ('+BMA[k][0]+(BMA[k][1]?', exige submundo '+BMA[k][1]:'')+')</option>';}).join('');$('an').dataset.h='1';}}
JX['_crime']=[EV('Investigação da guarda','A guarda suspeita das suas atividades.',[ob('Pagar a multa (50)',function(){lm(50);S.me.ht=Math.max(0,S.me.ht-3);fa(-1);lg('Pagou a multa e a investigação foi encerrada.');}),ob('Subornar o capitão (60)',function(){if(S.me.m>=60){lm(60);S.me.ht=Math.max(0,S.me.ht-3);lg('O capitão fechou os olhos.');}else{lm(50);S.me.ht=Math.max(0,S.me.ht-2);lg('Sem dinheiro para o suborno, pagou a multa.');}}),ob('Fugir da cidade por um tempo',function(){if(rnd()<.5){S.me.ht=Math.max(0,S.me.ht-4);lg('Escapou e a atenção diminuiu.');}else{lm(80);S.me.h-=15;lg('Foi capturado na fuga.');}})])];
ACTS.push({v:'lobby',c:'Poder',n:'Fazer lobby (ganhar favores políticos)',d:'Escolha a influência abaixo. Exige cargo, título ou governo.'},{v:'law',c:'Poder',n:'Propor uma lei',d:'Escolha a lei e a influência abaixo. Custa 40.'},{v:'embassy',c:'Poder',n:'Enviar embaixada ao reino vizinho',d:'Aliança: guerras mais fáceis e renda extra. Custa 80.'},
{v:'blackm',c:'Submundo',n:'Chantagear a pessoa selecionada',d:'Exige afeto 20+ ou segredos conhecidos. Arriscado.'},{v:'smug',c:'Submundo',n:'Organizar contrabando',d:'Custa 60. Lucro alto, risco de apreensão.'},{v:'buyp',c:'Submundo',n:'Comprar um contrato de servidão',d:'Custa 120. Gera renda, mas o povo reprova.'},{v:'freeslv',c:'Submundo',n:'Libertar seus servos',d:'Ganha fama e afeto. Perde a renda deles.'},{v:'buya',c:'Submundo',n:'Comprar um animal no mercado negro',d:'Escolha o animal abaixo. Animais raros podem ser fraude.'},{v:'buyr',c:'Submundo',n:'Comprar um artefato raro',d:'Custa 500. Exige submundo 10. Pode ser falso.'},{v:'gang',c:'Submundo',n:'Fundar ou ampliar uma rede criminosa',d:'Renda semanal. Aumenta o risco de ser procurado.'},{v:'bribe',c:'Submundo',n:'Subornar autoridades',d:'Custa 60 e reduz o quanto você é procurado.'});
CT=['Trabalho','Negócios','Equipe','Pessoas','Treino','Caminhos','Aventura','Prestígio','Poder','Submundo'];
