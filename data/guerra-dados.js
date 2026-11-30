/* ===== DADOS: eventos mundiais (guerra, epidemia, fome, horda) =====
   Só tabelas. A lógica fica em js/21-eventos-mundiais.js, que também registra
   no REG as habilidades, passivas, medalhas e honras definidas aqui. */

/* --- Perfil de cada país, pela espécie do reino ('H' é o próprio Aldeburgo) ---
   conv: 'obrig' (convocação oficial obrigatória), 'vol' (chamado voluntário) ou 'lei' (segue a lei S.lw.con)
   pen:  o que acontece a quem recusa: crime | edital | honra | exilio | respeito
   des:  quanto a desonra pesa na fama (1 = normal)       sold: soldo semanal base
   pat:  nomes das 7 patentes                              med: medalha patriótica do país */
var WPS={
 'Humano':{n:'reino humano',conv:'obrig',pen:'crime',des:1,sold:12,med:'patria_h',lema:'Pela coroa e pela pátria!',
  pat:['Recruta','Soldado','Cabo','Sargento','Tenente','Capitão','Comandante'],
  cul:'A coroa convoca por decreto. Quem falta à convocação oficial é tratado como desertor.'},
 'Anão':{n:'clã anão',conv:'obrig',pen:'honra',des:1.5,sold:14,med:'patria_a',lema:'Pela forja e pelo clã!',
  pat:['Aprendiz de Escudo','Guerreiro do Clã','Martelo Jurado','Mestre de Muralha','Capitão de Forja','Senhor da Vanguarda','Marechal do Clã'],
  cul:'O clã não prende ninguém: apaga o nome de quem o abandona. Comprar substituto é vergonha.'},
 'Elfo':{n:'bosque élfico',conv:'vol',pen:'respeito',des:2,sold:10,med:'patria_e',lema:'Pela mata e pelas estrelas!',
  pat:['Noviço do Arco','Sentinela','Batedor','Guardião da Mata','Lança-Estrela','Capitão do Bosque','General das Folhas'],
  cul:'O Bosque pede, não obriga. Mas os elfos lembram por séculos quem virou as costas, e desprezam a crueldade.'},
 'Povo-fera':{n:'clã de garras',conv:'obrig',pen:'exilio',des:.7,sold:11,med:'patria_f',lema:'Pelo clã e pela matilha!',
  pat:['Filhote de Guerra','Caçador do Clã','Presa Jovem','Garra Veterana','Líder de Matilha','Alfa de Guerra','Alfa dos Clãs'],
  cul:'Quem foge da caçada coletiva enfrenta o campeão do clã em duelo de honra, ou é exilado.'},
 'H':{n:'Baronato de Aldeburgo',conv:'lei',pen:'edital',des:1,sold:11,med:'patria_h',lema:'Por Aldeburgo!',
  pat:['Recruta','Miliciano','Cabo','Sargento','Tenente','Capitão da Milícia','Comandante da Marca'],
  cul:'O Barão decide por edital. A lei de convocação pode ser mudada por quem governa ou é Magistrado.'}
};
var WPEN={
 crime:'Faltar à convocação oficial é crime de deserção: caça ao desertor, prisão e multa.',
 edital:'Quem recusa o edital paga multa e fica marcado como procurado.',
 honra:'Quem recusa é riscado do clã: perde o nome, o respeito e o apoio dos anões.',
 exilio:'Quem recusa deve enfrentar o campeão do clã em duelo de honra, ou aceitar o exílio.',
 respeito:'Ninguém prende quem recusa, mas o povo perde o respeito por quem se omite.'
};
var WPTS=[0,10,30,60,110,180,280];

/* --- Papel de cada profissão: combate (convocado ao front), apoio (serviço de retaguarda),
       merc (contrato de mercenário), civil (requisição e esforço de guerra) --- */
var WROLE={'Guarda':'combate','Guarda Real':'combate','Mago':'combate','Mago da Corte':'combate','Artista Marcial':'combate','Mestre de Armas':'combate',
 'Mercenário':'merc','Ferreiro':'apoio','Curandeiro':'apoio','Curandeiro da Corte':'apoio','Sacerdote':'apoio','Mensageiro':'apoio'};

/* --- Tipos de evento mundial ---
   dur: duração em semanas   cb/ap: quem é chamado como combatente / apoio em cada calamidade */
var WEV={
 guerra:{n:'Guerra',e:'⚔️',dur:[14,34],cat:'Guerra',
  txt:'A pátria está em guerra. Guardas, magos e lutadores são convocados; os demais sofrem requisições e impostos de guerra.'},
 epidemia:{n:'Epidemia',e:'☠️',dur:[8,16],cat:'Calamidade',
  cb:['Guarda','Guarda Real'],ap:['Curandeiro','Curandeiro da Corte','Sacerdote','Estudioso','Mago'],
  txt:'Uma peste varre a região. Curandeiros e sacerdotes são chamados à quarentena; guardas fecham o cordão sanitário.'},
 fome:{n:'Grande Fome',e:'🌾',dur:[10,20],cat:'Calamidade',
  cb:['Guarda','Guarda Real','Mercenário'],ap:['Agricultor','Pescador','Comerciante','Mercador da Guilda','Mensageiro'],
  txt:'As colheitas falharam. Quem produz e transporta comida é requisitado; guardas escoltam os comboios.'},
 horda:{n:'Horda de monstros',e:'🐺',dur:[8,18],cat:'Calamidade',
  cb:['Guarda','Guarda Real','Mago','Mago da Corte','Artista Marcial','Mestre de Armas','Mercenário'],ap:['Ferreiro','Curandeiro','Curandeiro da Corte','Sacerdote'],
  txt:'Uma horda de feras desce das montanhas. Quem sabe lutar defende a muralha; ferreiros e curandeiros apoiam.'}
};
/* ações das calamidades: papel -> ação (v, nome, descrição, energia, ganho, pts de controle, fama, luta, cura) */
var WCAL={
 epidemia:{
  ap:{v:'e_tratar',n:'Tratar doentes na quarentena',d:'Ajuda a conter a peste. Rende fama e controle, com risco de contágio.',en:18,g:[8,20],pn:5,fm:2,risco:.18},
  cb:{v:'e_cordao',n:'Manter o cordão sanitário',d:'Impede fugas e saques na quarentena. Pode render briga com saqueadores.',en:15,g:[6,14],pn:3,fm:1,luta:['Saqueador de quarentena',45,6,11,20]}},
 fome:{
  ap:{v:'e_distribuir',n:'Distribuir e transportar comida',d:'Entrega grãos aos famintos. Pouco lucro, muita gratidão.',en:15,g:[2,10],pn:5,fm:3,risco:0},
  cb:{v:'e_escoltar',n:'Escoltar comboios de comida',d:'Protege os carros de grãos de bandos famintos.',en:15,g:[8,18],pn:4,fm:1,luta:['Bandoleiro faminto',50,7,12,22]}},
 horda:{
  ap:{v:'e_reparar',n:'Reparar a muralha e tratar feridos',d:'Mantém a defesa de pé: ferreiros reforçam, curandeiros tratam.',en:15,g:[8,18],pn:5,fm:2,risco:.1},
  cb:{v:'e_muralha',n:'Defender a muralha',d:'Combate contra a horda. A recompensa é boa e a fama também.',en:20,g:[10,22],pn:6,fm:2,luta:['Lobo da horda',55,8,14,28]}}
};
var WCALM={epidemia:'miseric',fome:'povo',horda:'bravura'};

/* --- Inimigos de guerra: [nome, vida, dano mín, dano máx, recompensa]. Todos humanos. --- */
var WENM={
 comum:[['Soldado Inimigo',45,6,11,18],['Lanceiro Inimigo',50,7,12,20],['Arqueiro Inimigo',38,6,11,22],['Miliciano Inimigo',40,5,10,14]],
 veterano:[['Veterano Inimigo',75,9,15,34],['Cavaleiro Inimigo',90,10,17,40],['Mago de Guerra Inimigo',60,10,16,44],['Sentinela Inimigo',70,9,14,30]],
 chefe:[['Capitão Inimigo',130,12,20,80],['Campeão Inimigo',150,13,21,90]]
};
/* tipos de luta: ambiente, quantos extras [mín,máx], banco de inimigos, recompensa em pontos/honra/avanço, chefe, golpe pelas costas inicial */
var WLUTA={
 campal:{n:'Batalha campal',env:['praca','floresta','acampamento'],xs:[1,2],pool:'comum',pts:6,hon:2,pn:5},
 patrulha:{n:'Escaramuça de patrulha',env:['floresta','estrada'],xs:[0,1],pool:'comum',pts:3,hon:1,pn:2},
 emboscada:{n:'Emboscada ao comboio',env:['estrada'],xs:[1,2],pool:'comum',pts:5,hon:1,pn:4,bs:1.5},
 pilhagem:{n:'Resistência da vila',env:['praca','taverna'],xs:[0,1],pool:'comum',pts:3,hon:0,pn:2},
 cerco:{n:'Assalto à fortaleza',env:['castelo'],xs:[1,2],pool:'veterano',pts:18,hon:4,pn:12,boss:1,cerco:1}
};

/* --- Habilidades e passivas exclusivas de guerra (só se obtêm durante guerras) ---
   [id, tipo ('tec' habilidade, 'hpa' passiva), nome, raridade 1-5, emoji, descrição, efeitos fixos,
    como obter, poder de combate, extras]. extras: gw (sempre 1), tg ('des' desonrosa, 'pat' patriótica),
    c (custo), rg (alcance como em TCM), p (poder base), cls (classe exigida para cair em pergaminho) */
var WSK=[
 ['costas','tec','Facada pelas Costas',1,'🗡️','Um golpe covarde contra quem não vê: devastador contra humanos.',{dm:.02},
  'Pergaminho de guerra (desonroso). Só cai durante guerras.','Ataque pelas costas: dano enorme em humanos (×2 se o alvo estiver atordoado ou desprevenido). Desonroso. Custa 8.',
  {tg:'des',c:8,rg:0,p:30}],
 ['brado','tec','Brado da Pátria',1,'📣','O grito de guerra do seu país: o inimigo vacila e os seus golpes pesam mais.',{dm:.02},
  'Pergaminho de guerra (patriótico). Só cai durante guerras.','Inimigos a até 1 de distância tomam dano e têm 50% de chance de perder a vez; golpes 40% mais fortes por 4 turnos. Custa 8.',
  {tg:'pat',c:8,rg:'a',p:16}],
 ['emboscada','tec','Salva de Emboscada',2,'🏹','Uma saraivada vinda do escuro, sem aviso nem piedade.',{rd:.05},
  'Pergaminho de guerra (desonroso). Só cai durante guerras.','Dano a todos os humanos à distância (×1,5 se você preparou golpe pelas costas). Desonroso. Custa 12.',
  {tg:'des',c:12,rg:2,p:22}],
 ['veneno','tec','Lâmina Envenenada',2,'🧪','Aço untado de veneno: o inimigo definha mesmo depois do corte.',{dm:.03},
  'Pergaminho de guerra (desonroso). Só cai durante guerras.','Golpe corpo a corpo forte em humanos e veneno por 4 turnos. Desonroso. Custa 10.',
  {tg:'des',c:10,rg:0,p:26}],
 ['muralha','tec','Muralha de Escudos',2,'🛡️','Você planta os pés e fecha a linha: nada passa, e o que bate volta.',{df:.03},
  'Pergaminho de guerra (patriótico). Só cai durante guerras.','Por 3 turnos, reduz em 50% o dano recebido e contra-ataca o alvo com dano alto em humanos. Custa 10.',
  {tg:'pat',c:10,rg:2,p:28}],
 ['fogogrego','tec','Fogo Grego',3,'🔥','Uma mistura que gruda e não apaga: a arma dos cercos sem honra.',{fire:.1},
  'Pergaminho de guerra (desonroso, raro). Só cai durante guerras.','Dano de fogo altíssimo em todos os humanos e queimadura por 3 turnos. Desonroso. Custa 16.',
  {tg:'des',c:16,rg:2,p:40}],
 ['refem','tec','Escudo Humano',3,'🧍','Usar um inimigo como escudo: cruel, eficiente e jamais perdoado.',{df:.03},
  'Pergaminho de guerra (desonroso, raro). Só cai durante guerras.','Atordoa o alvo, causa dano e reduz em 60% o dano recebido por 2 turnos. Desonroso. Custa 10.',
  {tg:'des',c:10,rg:0,p:22}],
 ['carga','tec','Carga Heroica',3,'🐎','Você avança à frente da linha e rompe a formação inimiga.',{dm:.03},
  'Pergaminho de guerra (patriótico, raro). Só cai durante guerras.','Fecha a distância e causa dano muito alto no alvo e 60% no seguinte. Custa 14.',
  {tg:'pat',c:14,rg:2,p:48}],
 ['degola','tec','Degola no Escuro',4,'🩸','Um corte limpo na garganta de quem já está caído ou distraído.',{dm:.03},
  'Pergaminho de guerra (desonroso, épico). Só cai durante guerras.','Dano brutal pelas costas; executa na hora um alvo (menos chefes) com metade da vida ou menos que esteja atordoado, desprevenido ou na sombra. Desonroso. Custa 14.',
  {tg:'des',c:14,rg:0,p:60}],
 ['trovao','tec','Trovão de Cerco',4,'⚡','A magia dos magos de guerra, feita para derrubar fileiras inteiras.',{dm:.03},
  'Pergaminho de guerra (épico, para magos). Só cai durante guerras.','Dano arcano altíssimo a todos os humanos e 40% de chance de atordoar cada um. Custa 22.',
  {tg:null,c:22,rg:2,p:62,cls:'mago'}],
 ['quebraossos','tec','Punho Quebra-Ossos',4,'👊','O golpe de quem treinou a vida inteira para parar um homem armado.',{dm:.04},
  'Pergaminho de guerra (desonroso, épico, para lutadores). Só cai durante guerras.','Golpe devastador em humanos; 60% de chance de atordoar. Desonroso se o alvo estiver atordoado. Custa 16.',
  {tg:null,c:16,rg:0,p:70,cls:'marcial'}],
 ['raiopatria','tec','Raio da Pátria',4,'🌩️','Um raio sagrado concedido a quem luta pela sua terra: o castigo dos invasores.',{df:.03},
  'Pergaminho de guerra (patriótico, épico, para paladinos). Só cai durante guerras.','Dano sagrado altíssimo no alvo e alto nos demais humanos; cura 8 de saúde. Custa 20.',
  {tg:'pat',c:20,rg:2,p:68,cls:'paladino'}],
 ['terra','tec','Terra Arrasada',5,'🌋','Queimar tudo, matar tudo: a mais infame das artes de guerra.',{fire:.15},
  'Pergaminho de guerra (desonroso, lendário). Só cai durante guerras.','Uma vez por combate: dano de fogo monstruoso a todos os humanos e queimadura por 4 turnos. Muito desonroso. Custa 24.',
  {tg:'des',c:24,rg:2,p:95}],
 ['juramento','tec','Juramento de Sangue',5,'🩸','Você jura vencer ou morrer pela pátria, e o juramento responde.',{df:.04,dm:.04},
  'Pergaminho de guerra (patriótico, lendário). Só cai durante guerras.','Por 4 turnos: golpes 35% mais fortes e -50% de dano recebido; recupera 15 de saúde. Custa 18.',
  {tg:'pat',c:18,rg:2,p:0}],
 /* passivas de guerra (hpa) */
 ['calos','hpa','Calos de Veterano',1,'🪖','Meses de lama e ferro endurecem o corpo e o olhar.',{df:.04,hd:.06},
  'Pergaminho de guerra: servir numa guerra.',null,{tg:null}],
 ['sede','hpa','Sede de Sangue',2,'🩸','Você aprendeu a gostar do que faz, e todos percebem.',{hd:.12,fm:-1},
  'Pergaminho de guerra (desonroso): matar sem honra.',null,{tg:'des'}],
 ['devoto','hpa','Devoção à Pátria',3,'🏳️','Cada golpe seu carrega a certeza de estar do lado certo.',{hd:.1,df:.06,fm:1},
  'Pergaminho de guerra (patriótico, raro).',null,{tg:'pat'}],
 ['algoz','hpa','Algoz de Guerra',4,'💀','O inimigo teme seu nome mais do que suas armas.',{hd:.2,dm:.04,fm:-1},
  'Pergaminho de guerra (desonroso, épico).',null,{tg:'des'}],
 ['lendap','hpa','Lenda da Pátria',5,'👑','Os soldados contam histórias de você ao redor das fogueiras.',{hd:.15,df:.1,dm:.05,fm:2},
  'Pergaminho de guerra (patriótico, lendário).',null,{tg:'pat'}]
];

/* --- Medalhas (itens) e honras (status permanentes) de guerra --- */
var WMED=[
 ['bravura','itm','Medalha de Bravura',3,'🎖️','Prêmio de bravura: vencer à beira da morte ou derrubar um capitão inimigo.',{df:.03,fm:1},'Vencer uma batalha de guerra com 30 de saúde ou menos, ou derrotar um capitão inimigo.'],
 ['sangue','itm','Cicatriz de Guerra',2,'🩹','Ferida honrosa, ganha no campo de batalha.',{df:.03},'Ser derrotado e retirado ferido do campo de uma guerra.'],
 ['merito','itm','Ordem do Mérito Militar',4,'🏅','Para quem serviu bem, semana após semana.',{dm:.03,fm:1},'Acumular 100 pontos de mérito numa carreira militar.'],
 ['miseric','itm','Cruz da Misericórdia',3,'✚','Para quem salvou vidas, amigas ou inimigas.',{fm:2},'Poupar ou salvar civis e feridos 3 vezes, ou servir bem numa epidemia.'],
 ['cerco','itm','Honra do Cerco',4,'🏰','Pelo assalto a uma fortaleza inimiga.',{dm:.04},'Vencer um assalto a fortaleza numa guerra.'],
 ['povo','itm','Medalha do Povo',2,'🌾','Dada a quem ajudou o povo a atravessar a fome.',{fm:1},'Servir na Grande Fome.'],
 ['patria_h','itm','Ordem da Coroa',4,'👑','Honraria dos reinos humanos e do Baronato de Aldeburgo.',{df:.04,fm:1},'Alcançar 12 pontos de honra servindo a um reino humano ou a Aldeburgo.'],
 ['patria_a','itm','Ordem do Martelo',4,'🔨','Honraria dos clãs anões.',{df:.04,fm:1},'Alcançar 12 pontos de honra servindo a um clã anão.'],
 ['patria_e','itm','Ordem da Folha Eterna',4,'🍃','Honraria dos bosques élficos.',{df:.04,fm:1},'Alcançar 12 pontos de honra servindo a um bosque élfico.'],
 ['patria_f','itm','Colar de Presas',4,'🦷','Honraria dos clãs de garras.',{df:.04,fm:1},'Alcançar 12 pontos de honra servindo a um clã de garras.'],
 ['heroi','stt','Herói de Guerra',4,'🛡️','Seu nome é cantado nas tavernas.',{fm:2,dm:.03},'Alcançar 30 pontos de honra e vencer 3 batalhas numa carreira militar.'],
 ['protetor','stt','Protetor do Povo',3,'🕊️','Quem lutou sem esquecer quem sofre.',{fm:1,df:.03},'Poupar civis 5 vezes e ter 10 pontos de honra.'],
 ['veterano','stt','Veterano de Guerra',2,'🪖','Quem voltou de uma guerra é respeitado.',{df:.02,fm:1},'Servir até o fim de uma guerra.'],
 ['carniceiro','stt','Carniceiro de Guerra',2,'🩸','Lembrado pelo que fez nas vilas inimigas.',{hd:.05,fm:-2},'Acumular 12 pontos de desonra.']
];
/* status de castigo (têm duração em semanas): id, nome, emoji, descrição, efeitos, origem, semanas */
var WCST=[
 ['desertor','Marca de Desertor','⛓️','Quem fugiu do dever é lembrado.',{fm:-1},'Desertar ou ser preso por faltar a uma convocação.',60],
 ['semcla','Sem-Clã','🚫','Seu nome foi riscado do clã.',{fm:-1},'Recusar a convocação de um clã anão.',40],
 ['exilado','Exilado do Clã','🏜️','Expulso pela matilha.',{fm:-1},'Aceitar o exílio de um clã de garras.',40]
];
