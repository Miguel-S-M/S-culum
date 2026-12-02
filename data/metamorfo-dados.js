/* ===== DADOS: classe Metamorfo =====
   Só tabelas. A lógica fica em js/23-metamorfo.js (estado, acesso, feralização, interface)
   e js/24-metamorfo-combate.js (transformações e habilidades em combate). */

/* partes do corpo que podem ser transformadas sozinhas */
var MMS=[['garras','Garras'],['cabeca','Cabeça'],['pele','Pele'],['asas','Asas'],['cauda','Cauda'],['pernas','Pernas']];
/* experiência de classe para cada nível (1 a 5) e nome de cada nível */
var MMXP=[0,20,50,100,180];
var MMLN=['Aprendiz da Pele','Mudador','Besta-Pensante','Senhor das Formas','Primeiro Metamorfo'];
/* o que cada nível libera */
var MMLIB=['Transformação parcial (uma parte do corpo)','Transformação híbrida','Transformação completa','Quimeras (até 3 partes de espécies diferentes)','Fusão de espécimes e Quimeras Lendárias (até 5 partes)'];
/* faixas de feralização */
var MMFER=[[0,'Humano'],[25,'Instinto'],[50,'Besta'],[75,'Quase fera'],[100,'Feral']];
/* ações que a feralização bloqueia: conversa e vida social, e lojas humanas */
var MMSOC=['soc','help','contact','marry','child','gift','talk','orfao','ensinar','charity','title','office','lobby','diplo','embassy','hire','order','fire','guild','guildup','apply','promote','contract','teach','found','challenge','qacc','qrej','qdo','casa','torre','decree','law','work','minij','treat'];
var MMLOJA=['sell','buyg','sellg','export','product','royalc','open','manage','ad','expand','edif','arma','potion','loan','payloan','buyp','buya','buyr','smug','blackm','move'];

/* --- Formas de animais ---
   MMF[id]={n nome, e emoji, t raridade 1-5, rx expressão dos nomes que dão a forma, fx status da forma completa,
   pt partes {espaço:[nome, efeitos]}, sk habilidades, pv passivas [ativa em forma, permanente com maestria 3], bm mercado negro [preço, influência, fraude]}
   habilidade: [id, nome, descrição, espaço ('full' = só transformação completa), custo, alcance (0 corpo a corpo, 2 qualquer),
                poder, elemento, tipo (m alvo único, a todos, h cura, b efeito em si), extras]
   extras: st chance de atordoar, dot [turnos, fração do poder por turno], ab [turnos, redução], tm turnos de golpes mais fortes,
           hl cura, inv turnos de invisibilidade, bs próximo golpe multiplicado, ds fecha a distância, push afasta, dr roubo de vida, en energia, once uma vez por combate */
var MMF={
 lobo:{n:'Lobo',e:'🐺',t:1,rx:'Lobo',fx:{dm:.12,ev:.06,bd:.05},bm:[90,0,0],
  pt:{garras:['Garras de Lobo',{dm:.05}],cabeca:['Presas de Lobo',{dm:.04}],pernas:['Patas de Lobo',{ev:.04}]},
  sk:[['m_lobo_g','Garras de Lobo','As mãos viram garras de lobo: cortes rápidos que sangram.','garras',6,0,18,'fis','m',{dot:[3,.25]}],
      ['m_lobo_p','Mordida Dilacerante','A mandíbula vira presas: uma mordida que atordoa.','cabeca',8,0,22,'fis','m',{st:.35}],
      ['m_lobo_c','Uivo da Alcateia','Só na forma completa: um uivo que abala os inimigos e inflama você.','full',12,2,12,'fis','a',{st:.5,tm:4}]],
  pv:[['Faro de Lobo','Mais esquiva enquanto transformado.',{ev:.04}],['Olfato Lupino','Permanente: mais dano e esquiva.',{dm:.02,ev:.02}]]},
 javali:{n:'Javali',e:'🐗',t:1,rx:'Javali',fx:{df:.14,dm:.08},bm:[80,0,0],
  pt:{cabeca:['Presas de Javali',{dm:.05}],pele:['Couro de Javali',{df:.06}]},
  sk:[['m_jav_p','Presas de Javali','A cabeça vira presas: uma chifrada que desorienta.','cabeca',6,0,20,'fis','m',{st:.3}],
      ['m_jav_pe','Couro Grosso','A pele endurece e o dano recebido cai por 2 turnos.','pele',6,2,0,'fis','b',{ab:[2,.4]}],
      ['m_jav_c','Investida Selvagem','Só na forma completa: uma carga cega que derruba o alvo.','full',12,2,34,'fis','m',{st:.6,ds:1}]],
  pv:[['Couro Duro','Menos dano recebido enquanto transformado.',{df:.04}],['Estômago de Ferro','Permanente: mais resistência.',{df:.03}]]},
 urso:{n:'Urso',e:'🐻',t:2,rx:'Urso',fx:{dm:.12,df:.12},bm:[160,0,0],
  pt:{garras:['Garras de Urso',{dm:.06}],pele:['Pele de Urso',{df:.06}]},
  sk:[['m_urs_g','Patada de Urso','A mão vira pata de urso: um golpe pesado.','garras',8,0,28,'fis','m',{st:.2}],
      ['m_urs_pe','Pelagem Espessa','A pele vira pelagem grossa: dano recebido cai por 3 turnos.','pele',8,2,0,'fis','b',{ab:[3,.4]}],
      ['m_urs_c','Abraço Esmagador','Só na forma completa: agarra e esmaga o alvo.','full',16,0,42,'fis','m',{st:1}]],
  pv:[['Vigor de Urso','Mais resistência e recuperação enquanto transformado.',{df:.04,rg:1}],['Hibernação','Permanente: recupera saúde a cada turno de combate.',{rg:1}]]},
 raposa:{n:'Raposa',e:'🦊',t:1,rx:'Raposa',fx:{ev:.1,fire:.08},bm:[90,0,0],
  pt:{cauda:['Cauda de Raposa',{fire:.06}],cabeca:['Olhos de Raposa',{ev:.03}]},
  sk:[['m_rap_ca','Rabo Flamejante','A cauda pega fogo e varre os inimigos.','cauda',8,2,14,'fogo','a',{dot:[3,.3]}],
      ['m_rap_ol','Truque da Raposa','Os olhos brilham e você some por um turno.','cabeca',8,2,0,'fis','b',{inv:2}],
      ['m_rap_c','Fogo-Fátuo','Só na forma completa: chamas dançantes queimam todos.','full',14,2,22,'fogo','a',{dot:[4,.3]}]],
  pv:[['Astúcia','Mais esquiva enquanto transformado.',{ev:.04}],['Sorte de Raposa','Permanente: esquiva e fogo.',{ev:.02,fire:.03}]]},
 cervo:{n:'Cervo',e:'🦌',t:1,rx:'Cervo',fx:{ev:.08,df:.06,rg:2},bm:[100,0,0],
  pt:{cabeca:['Chifres de Cervo',{dm:.04}],pernas:['Pernas de Cervo',{ev:.06}]},
  sk:[['m_cer_c','Chifrada','Chifres brotam da cabeça: uma cabeçada certeira.','cabeca',6,0,20,'fis','m',{st:.2}],
      ['m_cer_p','Salto do Cervo','As pernas dão um salto e você escapa do golpe seguinte.','pernas',8,2,0,'fis','b',{inv:1,hl:6}],
      ['m_cer_f','Brilho de Cristal','Só na forma completa: o corpo reluz, cura e protege.','full',12,2,0,'luz','h',{hl:22,ab:[2,.3]}]],
  pv:[['Passo Leve','Mais esquiva enquanto transformado.',{ev:.04}],['Frescor da Floresta','Permanente: recupera saúde a cada turno de combate.',{rg:1}]]},
 coruja:{n:'Coruja',e:'🦉',t:2,rx:'Coruja',fx:{rd:.1,sh:.1,ev:.05},bm:[160,0,0],
  pt:{asas:['Asas de Coruja',{sh:.08}],cabeca:['Olhos de Coruja',{rd:.05}]},
  sk:[['m_cor_a','Rajada de Penas','Asas de coruja lançam penas afiadas contra todos.','asas',8,2,16,'arc','a',{}],
      ['m_cor_o','Visão Noturna','Os olhos de coruja revelam o ponto fraco: o próximo golpe pega mais forte.','cabeca',8,2,0,'fis','b',{bs:1.5}],
      ['m_cor_c','Voo Arcano','Só na forma completa: um voo silencioso e arcano que restaura energia.','full',14,2,26,'arc','m',{en:8}]],
  pv:[['Silêncio','Mais furtividade enquanto transformado.',{sh:.04}],['Sabedoria da Coruja','Permanente: mais precisão à distância e furtividade.',{rd:.03,sh:.02}]]},
 morcego:{n:'Morcego',e:'🦇',t:1,rx:'Morcego',fx:{ev:.1,sh:.08},bm:[90,0,0],
  pt:{asas:['Asas de Morcego',{ev:.05}],cabeca:['Sonar de Morcego',{sh:.04}]},
  sk:[['m_mor_c','Guincho Sônico','A garganta vira sonar: um guincho que atordoa todos.','cabeca',8,2,10,'arc','a',{st:.35}],
      ['m_mor_a','Mordida Vampírica','Asas e presas: um rasante que rouba vida.','asas',9,0,20,'fis','m',{dr:.5}],
      ['m_mor_f','Nuvem de Morcegos','Só na forma completa: você vira um enxame e some por um turno.','full',14,2,18,'sombra','a',{inv:1}]],
  pv:[['Eco','Mais esquiva enquanto transformado.',{ev:.04}],['Sangue Frio','Permanente: esquiva e furtividade.',{ev:.02,sh:.02}]]},
 serpente:{n:'Serpente',e:'🐍',t:1,rx:'Serpente',fx:{ev:.06,dm:.08},bm:[90,0,0],
  pt:{cabeca:['Presas Venenosas',{dm:.04}],cauda:['Cauda de Serpente',{df:.03}]},
  sk:[['m_ser_c','Presas Venenosas','A boca vira presas: veneno que consome o alvo.','cabeca',6,0,18,'nat','m',{dot:[4,.28]}],
      ['m_ser_ca','Constrição','A cauda enrola o alvo e o imobiliza.','cauda',8,0,16,'fis','m',{st:.6}],
      ['m_ser_f','Bote da Víbora','Só na forma completa: um bote veloz e venenoso.','full',12,2,34,'nat','m',{dot:[4,.3],ds:1}]],
  pv:[['Pele de Escamas','Menos dano recebido enquanto transformado.',{df:.03}],['Imunidade','Permanente: mais resistência.',{df:.03}]]},
 aranha:{n:'Aranha',e:'🕷️',t:2,rx:'Aranha',fx:{ev:.08,dm:.08,sh:.04},bm:[170,0,0],
  pt:{cabeca:['Quelíceras',{dm:.05}],pernas:['Pernas de Aranha',{ev:.05}],cauda:['Fiandeira',{sh:.03}]},
  sk:[['m_ara_c','Picada Paralisante','Quelíceras injetam veneno que paralisa.','cabeca',8,0,18,'nat','m',{st:.5,dot:[3,.2]}],
      ['m_ara_f','Teia','A fiandeira lança uma teia que prende e afasta o alvo.','cauda',6,2,8,'fis','m',{st:.5,push:1}],
      ['m_ara_t','Armadilha de Seda','Só na forma completa: teias cobrem o campo e prendem todos.','full',14,2,12,'fis','a',{st:.7}]],
  pv:[['Oito Olhos','Mais esquiva enquanto transformado.',{ev:.03}],['Teia Fina','Permanente: mais furtividade.',{sh:.03}]]},
 tigre:{n:'Tigre',e:'🐯',t:2,rx:'Tigre',fx:{dm:.18,ev:.06},bm:[190,0,0],
  pt:{garras:['Garras de Tigre',{dm:.06}],pernas:['Pernas de Tigre',{ev:.04}]},
  sk:[['m_tig_g','Garras de Tigre','As mãos viram garras de tigre: cortes profundos.','garras',8,0,30,'fis','m',{dot:[3,.25]}],
      ['m_tig_p','Salto do Predador','As pernas projetam você sobre o alvo: golpe forte e surpresa.','pernas',10,2,26,'fis','m',{ds:1,bs:1.4}],
      ['m_tig_c','Rugido do Tigre','Só na forma completa: um rugido que paralisa e enfurece.','full',14,2,14,'fis','a',{st:.6,tm:4}]],
  pv:[['Instinto de Caçador','Mais dano enquanto transformado.',{dm:.04}],['Presença Felina','Permanente: dano e esquiva.',{dm:.02,ev:.02}]]},
 aguia:{n:'Águia',e:'🦅',t:2,rx:'Águia|Aguia',fx:{rd:.12,ev:.08},bm:[170,0,0],
  pt:{asas:['Asas de Águia',{ev:.05}],garras:['Garras de Águia',{dm:.04}],cabeca:['Visão de Águia',{rd:.05}]},
  sk:[['m_agu_a','Mergulho Rasante','Asas de águia: mergulho que fecha a distância num golpe.','asas',10,2,26,'fis','m',{ds:1}],
      ['m_agu_v','Visão de Águia','Os olhos mostram o ponto fraco: o próximo golpe pega mais forte.','cabeca',6,2,0,'fis','b',{bs:1.5}],
      ['m_agu_c','Rapina','Só na forma completa: uma rapina que arranca e devora.','full',14,2,34,'fis','m',{hl:10}]],
  pv:[['Olhar Aguçado','Mais precisão à distância enquanto transformado.',{rd:.04}],['Visão Longínqua','Permanente: mais precisão à distância.',{rd:.03}]]},
 grifo:{n:'Grifo',e:'🦁',t:3,rx:'Grifo',fx:{dm:.16,df:.1,ev:.06},bm:[450,8,.15],
  pt:{asas:['Asas de Grifo',{ev:.06}],garras:['Garras de Grifo',{dm:.06}],cabeca:['Bico de Grifo',{dm:.05}]},
  sk:[['m_gri_a','Rasante do Grifo','Asas de grifo: rasante que derruba o alvo.','asas',10,2,30,'fis','m',{st:.4,ds:1}],
      ['m_gri_b','Bico Dilacerante','A cabeça vira bico: arranca pedaços.','cabeca',9,0,28,'fis','m',{dot:[3,.25]}],
      ['m_gri_c','Fúria do Grifo','Só na forma completa: garras e bico contra todos.','full',18,2,28,'fis','a',{st:.4}]],
  pv:[['Nobreza do Grifo','Mais dano e resistência enquanto transformado.',{dm:.04,df:.03}],['Coração de Grifo','Permanente: dano e resistência.',{df:.03,dm:.02}]]},
 unicornio:{n:'Unicórnio',e:'🦄',t:3,rx:'Unicórnio|Unicornio',fx:{df:.1,rg:4,ev:.04},bm:[550,10,.2],
  pt:{cabeca:['Chifre de Unicórnio',{rg:1}],pele:['Crina Pura',{df:.05}]},
  sk:[['m_uni_c','Chifre Curativo','Um chifre de luz brota da testa e cura você.','cabeca',10,2,0,'luz','h',{hl:20}],
      ['m_uni_p','Aura Pura','A crina brilha e protege por 3 turnos.','pele',8,2,0,'luz','b',{ab:[3,.4]}],
      ['m_uni_f','Galope Sagrado','Só na forma completa: um galope de luz que fere e cura.','full',16,2,28,'luz','a',{hl:15}]],
  pv:[['Pureza','Recuperação e resistência enquanto transformado.',{rg:1,df:.03}],['Bênção do Unicórnio','Permanente: recupera saúde a cada turno de combate.',{rg:1}]]},
 golem:{n:'Golem',e:'🗿',t:3,rx:'Golem|Constructo',fx:{df:.2,dm:.1},bm:[350,6,.1],
  pt:{pele:['Pele de Constructo',{df:.08}],garras:['Punhos de Pedra',{dm:.05}]},
  sk:[['m_gol_g','Punho de Pedra','A mão vira pedra: um soco esmagador.','garras',9,0,30,'fis','m',{st:.3}],
      ['m_gol_p','Pele de Pedra','A pele vira pedra: dano recebido cai muito por 4 turnos.','pele',9,2,0,'fis','b',{ab:[4,.5]}],
      ['m_gol_c','Terremoto','Só na forma completa: o chão treme sob todos.','full',16,2,26,'fis','a',{st:.5}]],
  pv:[['Pedra Viva','Menos dano recebido enquanto transformado.',{df:.05}],['Núcleo Estável','Permanente: mais resistência.',{df:.03}]]},
 wyvern:{n:'Wyvern',e:'🦎',t:4,rx:'Wyvern',fx:{dm:.16,ev:.06,df:.06},bm:[1400,18,.35],
  pt:{asas:['Asas de Wyvern',{ev:.06}],cauda:['Ferrão de Wyvern',{dm:.05}]},
  sk:[['m_wyv_c','Ferrão de Wyvern','A cauda vira ferrão: veneno forte.','cauda',10,0,28,'nat','m',{dot:[4,.28]}],
      ['m_wyv_a','Rasante da Wyvern','Asas de wyvern: um rasante que fecha a distância.','asas',10,2,30,'fis','m',{ds:1}],
      ['m_wyv_f','Chuva de Veneno','Só na forma completa: veneno cai sobre todos.','full',18,2,22,'nat','a',{dot:[4,.28]}]],
  pv:[['Couro de Wyvern','Mais resistência enquanto transformado.',{df:.04}],['Sangue de Wyvern','Permanente: mais dano.',{dm:.03}]]},
 fenix:{n:'Fênix',e:'🔥',t:4,rx:'Fênix|Fenix',fx:{fire:.2,rg:5,df:.06},bm:[1000,14,.3],
  pt:{asas:['Asas de Fênix',{fire:.08}],cauda:['Plumas de Fênix',{rg:1}]},
  sk:[['m_fen_a','Plumas Flamejantes','Asas de fogo lançam plumas incandescentes.','asas',10,2,16,'fogo','a',{dot:[3,.3]}],
      ['m_fen_l','Lágrima da Fênix','Uma lágrima de fogo cura você.','cauda',10,2,0,'luz','h',{hl:25}],
      ['m_fen_c','Renascimento','Só na forma completa: chamas renovam você e queimam todos. Uma vez por combate.','full',22,2,24,'fogo','a',{hl:40,once:1}]],
  pv:[['Chama Viva','Mais dano de fogo enquanto transformado.',{fire:.06}],['Brasa Eterna','Permanente: recupera saúde e fogo mais forte.',{rg:1,fire:.03}]]},
 dragao:{n:'Dragão',e:'🐲',t:5,rx:'Drag',fx:{dm:.22,df:.16,fire:.2},bm:[3200,25,.5],
  pt:{asas:['Asas de Dragão',{ev:.06,fire:.05}],pele:['Escamas de Dragão',{df:.1}],cabeca:['Chifres de Dragão',{dm:.05}]},
  sk:[['m_dra_a','Asas de Dragão','Asas de dragão: um rasante devastador que fecha a distância.','asas',12,2,34,'fis','m',{ds:1,st:.3}],
      ['m_dra_e','Escamas Dracônicas','A pele vira escamas: dano recebido cai muito por 4 turnos.','pele',10,2,0,'fis','b',{ab:[4,.5]}],
      ['m_dra_c','Sopro do Dragão','Só na forma completa: um sopro de fogo que consome o campo.','full',24,2,42,'fogo','a',{dot:[4,.3]}]],
  pv:[['Orgulho Dracônico','Mais dano e resistência enquanto transformado.',{dm:.05,df:.04}],['Sangue de Dragão','Permanente: dano e resistência.',{dm:.04,df:.03}]]}
};

/* fusões conhecidas: [espécie A, espécie B, resultado]. Qualquer outra dupla gera uma forma única. */
var MMFU=[['urso','aguia','grifo'],['serpente','morcego','wyvern'],['cervo','coruja','unicornio'],['aguia','raposa','fenix'],['wyvern','fenix','dragao']];

/* Quimeras Lendárias com receita: partes [espaço, espécie]. Cada uma dá bônus e uma habilidade própria. */
var MMQN=[
 {n:'Colosso Alado',e:'🗿',req:[['asas','dragao'],['garras','tigre'],['pele','golem']],fx:{dm:.08,df:.1,ev:.04},
  sk:['m_q_colosso','Queda do Colosso','As asas erguem, as garras rasgam e a pedra esmaga: o golpe mais pesado do Metamorfo.','q',22,2,60,'fis','m',{st:.6,ds:1}]},
 {n:'Quimera Clássica',e:'🦁',req:[['cabeca','tigre'],['pernas','cervo'],['cauda','serpente']],fx:{dm:.08,ev:.06,df:.04},
  sk:['m_q_classica','Tríplice Ataque','Garra, chifre e veneno de uma só vez.','q',16,0,36,'fis','m',{dot:[4,.25],st:.3}]},
 {n:'Besta da Noite',e:'🦇',req:[['asas','morcego'],['cabeca','coruja'],['pernas','aranha']],fx:{ev:.1,sh:.1,dm:.04},
  sk:['m_q_noite','Emboscada Noturna','Você cai das sombras sobre o alvo.','q',14,2,30,'sombra','m',{bs:1.6,inv:1}]},
 {n:'Fera Celeste',e:'⚡',req:[['asas','aguia'],['cabeca','unicornio'],['cauda','fenix']],fx:{rd:.08,rg:2,fire:.06},
  sk:['m_q_celeste','Chama Celeste','Luz e fogo caem do céu sobre todos.','q',20,2,32,'luz','a',{hl:12}]}
];
