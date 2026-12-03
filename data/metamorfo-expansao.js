/* ===== DADOS: expansão da classe Metamorfo (biologia, evolução, genética, ecologia, instinto, especialização) =====
   Complementa data/metamorfo-dados.js sem alterar nada dele. A lógica fica em js/25-metamorfo-biologia.js
   (catálogo, aquisição, ecologia, evolução, genética) e js/26-metamorfo-instinto.js (instinto, especialização,
   exploração, feralização por espécie, interface). */

/* --- novas formas (somadas ao MMF original) --- */
var MMNEW={
 crocodilo:{n:'Crocodilo',e:'🐊',t:2,rx:'Crocodilo|Jacaré',fx:{df:.14,dm:.1},bm:[180,0,0],
  pt:{cabeca:['Mandíbulas de Crocodilo',{dm:.06}],pele:['Couro de Crocodilo',{df:.07}],cauda:['Cauda de Crocodilo',{dm:.04}]},
  sk:[['m_cro_c','Mandíbulas de Crocodilo','A cabeça vira mandíbulas de crocodilo: uma mordida esmagadora.','cabeca',9,0,30,'fis','m',{st:.3}],
      ['m_cro_ca','Chicote de Cauda','A cauda varre todos os inimigos próximos.','cauda',8,0,18,'fis','a',{}],
      ['m_cro_f','Rolo da Morte','Só na forma completa: agarra o alvo e o rola até desfalecer.','full',16,0,40,'fis','m',{st:1}]],
  pv:[['Pele Reptiliana','Menos dano recebido enquanto transformado.',{df:.04}],['Sangue Frio','Permanente: mais resistência.',{df:.03}]]},
 toupeira:{n:'Toupeira',e:'🦡',t:1,rx:'Toupeira|Texugo',fx:{df:.1,ev:.06},bm:[90,0,0],
  pt:{garras:['Garras Escavadoras',{dm:.04}],cabeca:['Focinho de Toupeira',{ev:.03}]},
  sk:[['m_tou_g','Garras Escavadoras','As mãos viram pás afiadas: cortes rasteiros que sangram.','garras',6,0,18,'fis','m',{dot:[3,.2]}],
      ['m_tou_c','Faro Subterrâneo','O focinho sente vibrações: o próximo golpe pega mais forte.','cabeca',7,2,0,'fis','b',{bs:1.5}],
      ['m_tou_f','Abalo Subterrâneo','Só na forma completa: o chão sob os inimigos desaba.','full',12,2,20,'fis','a',{st:.5}]],
  pv:[['Toca Segura','Menos dano recebido enquanto transformado.',{df:.03}],['Faro de Toupeira','Permanente: esquiva e furtividade.',{ev:.02,sh:.02}]]},
 escorpiao:{n:'Escorpião',e:'🦂',t:2,rx:'Escorpi',fx:{dm:.14,df:.08},bm:[170,0,0],
  pt:{cauda:['Cauda de Escorpião',{dm:.06}],garras:['Pinças de Escorpião',{dm:.04}],pele:['Carapaça de Escorpião',{df:.06}]},
  sk:[['m_esc_c','Ferroada de Escorpião','A cauda vira ferrão: veneno que consome.','cauda',9,0,26,'nat','m',{dot:[4,.3]}],
      ['m_esc_g','Pinças de Escorpião','As mãos viram pinças que seguram e atordoam.','garras',8,0,22,'fis','m',{st:.4}],
      ['m_esc_f','Tempestade de Areia Venenosa','Só na forma completa: areia e veneno cobrem todos.','full',16,2,22,'nat','a',{dot:[4,.28]}]],
  pv:[['Carapaça Dura','Menos dano recebido enquanto transformado.',{df:.04}],['Veneno Latente','Permanente: mais dano.',{dm:.03}]]},
 basilisco:{n:'Basilisco',e:'🐉',t:4,rx:'Basilisco',fx:{dm:.14,df:.12,ev:.04},bm:null,
  pt:{cabeca:['Olhar de Basilisco',{dm:.05}],pele:['Couro de Basilisco',{df:.08}]},
  sk:[['m_bas_c','Olhar Petrificante','Os olhos brilham: o alvo enrijece e perde a vez.','cabeca',12,2,24,'arc','m',{st:.8}],
      ['m_bas_p','Couro Petrificado','A pele vira pedra viva: dano recebido cai muito por 4 turnos.','pele',10,2,0,'fis','b',{ab:[4,.5]}],
      ['m_bas_f','Hálito Peçonhento','Só na forma completa: um hálito de veneno e pedra sobre todos.','full',18,2,26,'nat','a',{dot:[4,.3],st:.4}]],
  pv:[['Olhar Mortal','Mais dano enquanto transformado.',{dm:.04}],['Sangue Venenoso','Permanente: resistência e dano.',{df:.03,dm:.02}]]},
 manticora:{n:'Mantícora',e:'🐆',t:4,rx:'Mantícora|Manticora',fx:{dm:.2,ev:.06,df:.06},bm:null,
  pt:{garras:['Garras de Mantícora',{dm:.06}],cauda:['Cauda Espinhosa',{dm:.06}],asas:['Asas de Mantícora',{ev:.05}]},
  sk:[['m_man_g','Garras de Mantícora','Garras enormes que rasgam armaduras.','garras',10,0,32,'fis','m',{dot:[3,.25]}],
      ['m_man_c','Chuva de Espinhos','A cauda dispara espinhos contra todos.','cauda',12,2,18,'fis','a',{dot:[3,.2]}],
      ['m_man_f','Fúria da Mantícora','Só na forma completa: garras, espinhos e asas contra todos.','full',20,2,30,'fis','a',{st:.4,tm:4}]],
  pv:[['Predador Alado','Mais dano enquanto transformado.',{dm:.04}],['Espinhos Eternos','Permanente: mais dano.',{dm:.03}]]},
 hipogrifo:{n:'Hipogrifo',e:'🐴',t:3,rx:'Hipogrifo',fx:{ev:.1,dm:.1,rd:.06},bm:null,
  pt:{asas:['Asas de Hipogrifo',{ev:.06}],pernas:['Cascos de Hipogrifo',{ev:.04}],cabeca:['Bico de Hipogrifo',{dm:.04}]},
  sk:[['m_hip_a','Galope Aéreo','Asas de hipogrifo: um rasante veloz.','asas',10,2,26,'fis','m',{ds:1}],
      ['m_hip_c','Coice de Hipogrifo','Cascos poderosos: um coice que atordoa.','pernas',8,0,24,'fis','m',{st:.4}],
      ['m_hip_f','Investida Alada','Só na forma completa: uma investida alada contra todos.','full',16,2,28,'fis','a',{st:.3}]],
  pv:[['Leveza','Mais esquiva enquanto transformado.',{ev:.04}],['Orgulho Alado','Permanente: esquiva e precisão à distância.',{ev:.02,rd:.02}]]}
};
/* fusões escondidas: descobertas por experimentação, além das receitas de MMFU */
var MMFUH=[['serpente','golem','basilisco'],['tigre','wyvern','manticora'],['cervo','aguia','hipogrifo']];

/* --- espaços novos para características: visão/sentidos e órgãos --- */
var MMNS=[['olhos','Olhos'],['orgao','Órgãos']];
/* etiquetas de cada espaço, usadas na compatibilidade e nas sinergias */
var MMGT={garras:['ofensa','escalada'],cabeca:['ofensa'],pele:['defesa','resistente'],asas:['voo'],cauda:['ofensa'],pernas:['velocidade','veloz'],olhos:['sentido','sentidos'],orgao:[]};

/* --- compatibilidade genética entre famílias (chave em ordem alfabética). Famílias iguais somam +1. --- */
var MMCP={'ave|mamifero':1,'draconico|reptil':1,'constructo|draconico':1,'mamifero|mistico':1,'ave|mistico':1,
 'constructo|mamifero':-1,'ave|constructo':-1,'constructo|mistico':-1,'constructo|reptil':-1,'aracnideo|constructo':-1,
 'aracnideo|mamifero':-1,'aracnideo|ave':-1,'aracnideo|mistico':-1,'mistico|reptil':-1};
/* sinergias: [id, etiquetas, nome, efeitos, habilidade derivada (ou null)]. A habilidade derivada é mais fraca que as das espécies. */
var MMSN=[
 ['rg_def',['regen','defesa'],'Carne Reforçada',{rg:1,df:.04},['sn_rg','Regeneração Blindada','A carne se fecha e endurece.','syn',10,2,0,'fis','h',{hl:16,ab:[2,.3]}]],
 ['sen_vel',['sentido','velocidade'],'Predador Veloz',{ev:.05,dm:.03},['sn_sv','Golpe Visado','Você enxerga o ponto fraco e chega antes do golpe.','syn',8,2,22,'fis','m',{ds:1,st:.3}]],
 ['elem',['res_elem','fogo'],'Fúria Elemental',{fire:.1,df:.03},['sn_el','Chama Resistente','Você queima sem se ferir.','syn',12,2,24,'fogo','a',{dot:[3,.25]}]],
 ['voo_of',['voo','ofensa'],'Rapina Aérea',{dm:.04,ev:.03},['sn_vo','Rapina Aérea','Você cai do alto sobre o alvo.','syn',10,2,26,'fis','m',{ds:1}]],
 ['voo_sen',['voo','sentido'],'Olhar do Alto',{rd:.08,sh:.03},null],
 ['res_res',['res_elem','res_fis'],'Estrutura Defensiva',{df:.1},['sn_ed','Muralha de Escamas','Escamas e pedra formam uma barreira.','syn',10,2,0,'fis','b',{ab:[3,.45]}]],
 ['ven_vel',['veneno','velocidade'],'Picada Veloz',{dm:.04,ev:.02},null],
 ['aqua_def',['aquatico','defesa'],'Couraça Anfíbia',{df:.05,rg:1},null]
];

/* --- habitats e estações --- */
var MMEST=['Primavera','Verão','Outono','Inverno'];
/* ex: características que abrem as áreas profundas (segredos); lt: ouro recolhido; per: risco de emboscada */
var MMHB={
 floresta:{n:'Floresta',ex:['sentidos','escalada'],lt:[8,20],per:.25,seg:'clareiras antigas e ninhos escondidos'},
 montanha:{n:'Montanha',ex:['voo','escalada'],lt:[12,28],per:.3,seg:'picos e ninhos inacessíveis por terra'},
 planicie:{n:'Planície',ex:['veloz','sentidos'],lt:[6,16],per:.2,seg:'rastros distantes e tocas de caça'},
 agua:{n:'Pântano e rios',ex:['aquatico'],lt:[10,26],per:.25,seg:'cavernas e tesouros submersos'},
 subterraneo:{n:'Subsolo',ex:['subterraneo','pequeno'],lt:[14,30],per:.3,seg:'túneis estreitos e câmaras fechadas'},
 gelido:{n:'Terras geladas',ex:['resistente','sentidos'],lt:[12,26],per:.3,seg:'grutas de gelo e rastros sob a neve'},
 deserto:{n:'Deserto',ex:['resistente','subterraneo'],lt:[10,24],per:.25,seg:'oásis ocultos e ruínas enterradas'},
 arcano:{n:'Ruínas arcanas',ex:['sentidos','voo'],lt:[16,34],per:.3,seg:'câmaras de mana e relíquias antigas'}
};
/* ambiente do combate -> habitat (vantagens e desvantagens ambientais das formas) */
var MMENV={floresta:'floresta',estrada:'planicie',acampamento:'planicie',masmorra:'subterraneo',caverna:'subterraneo',ruinas:'arcano',pantano:'agua'};

/* --- ecologia e catálogo de cada espécie ---
   cl classificação, fam família genética, hb habitats, est estações em que está presente ([] = o ano todo), rar população base,
   rep taxa de reprodução, pr presas, pd predadores, aq aquisição (livre: derrotar ensina; estudo: exige estudar amostras;
   raro: exige condições e amostras; fusao: nasce de fusão), cond condições (hb habitat, est estação), cap capacidades,
   vb vantagens ambientais (habitats), ds desvantagens ambientais, fr ritmo de feralização, cr criatura de encontro,
   or origem, ft características físicas, es características especiais, mv movimentação, ss sentidos, cm comportamento,
   gx características novas [espaço, nome, efeitos, etiquetas] */
var MMX={
 lobo:{cl:'Mamífero predador',fam:'mamifero',hb:['floresta','gelido','montanha'],est:[],rar:9,rep:.12,pr:['cervo','javali','raposa'],pd:[],aq:'livre',cap:['sentidos','veloz'],vb:['floresta','gelido'],ds:['deserto'],fr:1.1,
  cr:['Lobo selvagem',55,8,14,28],or:'Matilhas das florestas e das montanhas geladas.',ft:'Pelagem espessa, presas e garras curvas.',es:'Olfato e audição apurados; caça em matilha.',mv:'Corrida veloz e longa resistência.',ss:'Olfato que acha rastros e objetos escondidos.',cm:'Caça em grupo e marca território.',
  gx:[['olhos','Visão Noturna de Predador',{rd:.04},['sentido']],['orgao','Olfato de Lobo',{ev:.03},['sentido']]]},
 javali:{cl:'Mamífero onívoro',fam:'mamifero',hb:['floresta','planicie'],est:[],rar:12,rep:.2,pr:[],pd:['lobo','urso','tigre'],aq:'livre',cap:['resistente'],vb:['floresta','planicie'],ds:['gelido'],fr:.9,
  cr:['Javali gigante',60,7,12,24],or:'Bandos das matas e dos campos.',ft:'Couro grosso, presas e corpo compacto.',es:'Resiste a ferimentos e investe sem recuar.',mv:'Investidas curtas e potentes.',ss:'Olfato bom e visão fraca.',cm:'Defende o território e destrói plantações.',
  gx:[['orgao','Estômago de Ferro',{df:.03},['resistencia']]]},
 urso:{cl:'Mamífero onívoro',fam:'mamifero',hb:['floresta','montanha','gelido'],est:[0,1,2],rar:6,rep:.08,pr:['javali','cervo'],pd:[],aq:'livre',cap:['resistente'],vb:['montanha','gelido'],ds:['deserto'],fr:1,
  cr:['Urso cavernoso',90,10,16,40],or:'Cavernas das montanhas; hiberna no inverno.',ft:'Corpo imenso, garras largas e pelagem espessa.',es:'Força bruta e acúmulo de gordura para hibernar.',mv:'Passos pesados, sobe encostas com facilidade.',ss:'Olfato excelente.',cm:'Solitário e territorial.',
  gx:[['orgao','Gordura de Hibernação',{rg:1},['regen']]]},
 raposa:{cl:'Mamífero ágil',fam:'mamifero',hb:['floresta','planicie','deserto'],est:[],rar:10,rep:.18,pr:[],pd:['lobo','aguia','coruja'],aq:'livre',cap:['furtivo','pequeno'],vb:['floresta','planicie'],ds:['agua'],fr:.8,
  cr:['Raposa-fogo',45,6,11,22],or:'Tocas nas bordas das matas.',ft:'Corpo pequeno, cauda longa e olhos astutos.',es:'Chamas fracas na cauda, nas raposas-fogo.',mv:'Passos silenciosos e saltos curtos.',ss:'Audição apurada.',cm:'Esperta e oportunista.',
  gx:[['olhos','Olhos de Raposa-Fogo',{fire:.04},['sentido','fogo']]]},
 cervo:{cl:'Mamífero herbívoro',fam:'mamifero',hb:['floresta','planicie','arcano'],est:[],rar:12,rep:.2,pr:[],pd:['lobo','tigre','urso'],aq:'livre',cap:['veloz','sentidos'],vb:['floresta','planicie'],ds:['subterraneo'],fr:.7,
  cr:['Cervo de cristal',50,6,10,24],or:'Manadas das florestas; os de cristal vivem perto de mana.',ft:'Chifres ramificados e pernas longas.',es:'Os cervos de cristal refletem luz e curam ferimentos.',mv:'Galope e saltos longos.',ss:'Audição e olfato atentos.',cm:'Foge do perigo em manada.',
  gx:[['orgao','Coração Resiliente',{rg:1},['regen']]]},
 coruja:{cl:'Ave noturna',fam:'ave',hb:['floresta','arcano','montanha'],est:[],rar:8,rep:.12,pr:['morcego'],pd:['aguia'],aq:'livre',cap:['voo','sentidos','furtivo'],vb:['floresta','arcano'],ds:['deserto'],fr:.6,
  cr:['Coruja arcana',40,7,12,26],or:'Árvores antigas e ruínas com mana.',ft:'Olhos grandes, plumagem macia e garras curtas.',es:'As corujas arcanas sentem magia.',mv:'Voo silencioso.',ss:'Visão e audição noturnas.',cm:'Caça à noite.',
  gx:[['olhos','Visão Noturna Total',{rd:.04},['sentido']]]},
 morcego:{cl:'Mamífero voador',fam:'mamifero',hb:['subterraneo','floresta'],est:[],rar:14,rep:.25,pr:[],pd:['coruja','aguia'],aq:'livre',cap:['voo','pequeno','sentidos','furtivo'],vb:['subterraneo'],ds:['deserto'],fr:.8,
  cr:['Morcego gigante',30,5,9,16],or:'Cavernas e ruínas escuras.',ft:'Asas de membrana e dentes finos.',es:'Navega por sonar.',mv:'Voo ágil e pouso em tetos.',ss:'Sonar que enxerga no escuro.',cm:'Vive em bandos e foge da luz.',
  gx:[['orgao','Sonar de Morcego',{ev:.03},['sentido']]]},
 serpente:{cl:'Réptil peçonhento',fam:'reptil',hb:['floresta','planicie','deserto','agua'],est:[0,1,2],rar:11,rep:.2,pr:['raposa'],pd:['aguia','coruja'],aq:'livre',cap:['furtivo','pequeno'],vb:['floresta','deserto'],ds:['gelido'],fr:.9,
  cr:['Serpente das ravinas',48,6,12,22],or:'Ravinas, desertos e margens de rios.',ft:'Corpo longo e escamas lisas.',es:'Veneno forte e bote veloz.',mv:'Desliza e se esconde em frestas.',ss:'Sente calor e vibrações.',cm:'Embosca e se esconde.',
  gx:[['orgao','Glândulas de Veneno',{dm:.03},['veneno']]]},
 aranha:{cl:'Aracnídeo',fam:'aracnideo',hb:['subterraneo','floresta'],est:[],rar:12,rep:.22,pr:['morcego'],pd:['coruja'],aq:'livre',cap:['pequeno','escalada','furtivo'],vb:['subterraneo','floresta'],ds:['gelido'],fr:.9,
  cr:['Aranha gigante',50,7,12,24],or:'Cavernas e matas fechadas.',ft:'Oito patas e quelíceras.',es:'Teias resistentes.',mv:'Escala qualquer superfície.',ss:'Sente vibrações na teia.',cm:'Armadilheira paciente.',
  gx:[['olhos','Oito Olhos',{rd:.04},['sentido']]]},
 tigre:{cl:'Mamífero predador (felino)',fam:'mamifero',hb:['floresta','planicie'],est:[],rar:5,rep:.06,pr:['cervo','javali'],pd:[],aq:'livre',cap:['veloz','sentidos','furtivo'],vb:['floresta','planicie'],ds:['gelido'],fr:1.2,
  cr:['Tigre',80,10,16,36],or:'Predador solitário das matas densas.',ft:'Corpo musculoso, listras e garras retráteis.',es:'Ataque de surpresa e força de salto.',mv:'Saltos e corridas curtas.',ss:'Visão e audição noturnas.',cm:'Caçador solitário e territorial.',
  gx:[['olhos','Olhos de Felino',{sh:.04,rd:.03},['sentido']]]},
 aguia:{cl:'Ave de rapina',fam:'ave',hb:['montanha','planicie'],est:[0,1,2],rar:7,rep:.1,pr:['serpente','raposa','coruja'],pd:[],aq:'livre',cap:['voo','sentidos'],vb:['montanha','planicie'],ds:['subterraneo'],fr:.6,
  cr:['Águia real',45,8,13,26],or:'Picos e planícies abertas.',ft:'Asas largas, bico em gancho e garras fortes.',es:'Visão de longo alcance.',mv:'Voo planado e rasantes.',ss:'Visão aguçada.',cm:'Caça do alto.',
  gx:[['olhos','Visão de Águia Aguçada',{rd:.06},['sentido']]]},
 grifo:{cl:'Quimera natural',fam:'quimerico',hb:['montanha'],est:[0,1,2],rar:3,rep:.04,pr:['cervo','javali'],pd:[],aq:'estudo',cond:{hb:['montanha']},cap:['voo','resistente','sentidos'],vb:['montanha'],ds:['subterraneo'],fr:1,
  cr:['Grifo ferido',100,11,18,60],or:'Ninhos nos picos mais altos.',ft:'Corpo de felino, asas e cabeça de águia.',es:'Combina a força do felino com o voo da ave.',mv:'Voo potente.',ss:'Visão de ave de rapina.',cm:'Guarda o ninho.',
  gx:[['olhos','Visão de Grifo',{rd:.05},['sentido']]]},
 unicornio:{cl:'Criatura mística',fam:'mistico',hb:['arcano','floresta'],est:[0,1],rar:2,rep:.03,pr:[],pd:[],aq:'estudo',cond:{hb:['arcano']},cap:['veloz','sentidos'],vb:['arcano'],ds:['subterraneo','deserto'],fr:.5,
  cr:['Unicórnio ferido',90,8,14,60],or:'Clareiras em ruínas arcanas.',ft:'Corpo de cavalo e um chifre de luz.',es:'Cura e purifica.',mv:'Galope silencioso.',ss:'Sente a pureza das coisas.',cm:'Foge de quem tem sede de sangue.',
  gx:[['orgao','Pureza Curativa',{rg:2},['regen']]]},
 golem:{cl:'Constructo',fam:'constructo',hb:['arcano','montanha','subterraneo'],est:[],rar:5,rep:.05,pr:[],pd:[],aq:'livre',cap:['resistente','subterraneo'],vb:['subterraneo','montanha'],ds:['agua'],fr:.3,
  cr:['Golem de pedra',120,9,15,50],or:'Guardiões criados em ruínas antigas.',ft:'Corpo de pedra e núcleo mágico.',es:'Imune a fadiga.',mv:'Lento, mas incansável.',ss:'Sente movimentos próximos.',cm:'Obedece o último comando.',
  gx:[['orgao','Núcleo de Pedra',{df:.05},['res_fis','defesa']]]},
 wyvern:{cl:'Dracônico menor',fam:'draconico',hb:['montanha','arcano','agua'],est:[0,1,2],rar:2,rep:.03,pr:['cervo','javali','urso'],pd:[],aq:'estudo',cond:{hb:['montanha','agua']},cap:['voo','resistente'],vb:['montanha'],ds:['gelido'],fr:1.2,
  cr:['Wyvern',130,12,20,90],or:'Penhascos e pântanos antigos.',ft:'Asas membranosas, cauda com ferrão.',es:'Veneno poderoso.',mv:'Voo rápido.',ss:'Visão aguçada.',cm:'Caça do alto.',
  gx:[['orgao','Veneno de Wyvern',{dm:.04},['veneno']]]},
 fenix:{cl:'Criatura mística (fogo)',fam:'mistico',hb:['arcano','deserto'],est:[1],rar:1,rep:.02,pr:[],pd:[],aq:'raro',cond:{hb:['deserto'],est:[1]},cap:['voo','resistente'],vb:['deserto','arcano'],ds:['gelido','agua'],fr:1,
  cr:['Fênix',140,11,18,100],or:'Renasce nas brasas dos desertos no verão.',ft:'Plumagem em chamas.',es:'Renasce das cinzas.',mv:'Voo ardente.',ss:'Sente calor e vida.',cm:'Evita multidões.',
  gx:[['orgao','Chama Regenerativa',{rg:2,fire:.04},['regen','res_elem','fogo']]]},
 dragao:{cl:'Dracônico maior',fam:'draconico',hb:['montanha','subterraneo','arcano'],est:[],rar:1,rep:.02,pr:['urso','grifo'],pd:[],aq:'raro',cond:{hb:['montanha','subterraneo'],lv:4},cap:['voo','resistente'],vb:['montanha','subterraneo'],ds:['agua'],fr:1.3,
  cr:['Dragão',200,14,22,150],or:'Covas profundas e picos remotos.',ft:'Escamas, asas imensas e chifres.',es:'Sopro de fogo.',mv:'Voo poderoso.',ss:'Todos os sentidos aguçados.',cm:'Acumula tesouros.',
  gx:[['orgao','Fornalha Dracônica',{fire:.06},['fogo','res_elem']]]},
 crocodilo:{cl:'Réptil aquático',fam:'reptil',hb:['agua'],est:[0,1,2],rar:6,rep:.1,pr:['javali','cervo'],pd:[],aq:'livre',cap:['aquatico','resistente'],vb:['agua'],ds:['deserto','gelido'],fr:1,
  cr:['Crocodilo do pântano',90,9,15,40],or:'Pântanos e rios turvos.',ft:'Mandíbulas largas e couro blindado.',es:'Mordida esmagadora.',mv:'Nada em silêncio.',ss:'Sente movimentos na água.',cm:'Embosca na margem.',
  gx:[['orgao','Pulmões Anfíbios',{df:.02},['aquatico']]]},
 toupeira:{cl:'Mamífero escavador',fam:'mamifero',hb:['subterraneo'],est:[],rar:10,rep:.15,pr:[],pd:['lobo'],aq:'livre',cap:['subterraneo','pequeno'],vb:['subterraneo'],ds:['agua'],fr:.7,
  cr:['Toupeira-gigante',50,6,11,22],or:'Túneis profundos.',ft:'Garras largas e focinho sensível.',es:'Escava rápido.',mv:'Cava túneis.',ss:'Sente vibrações do solo.',cm:'Evita a luz.',
  gx:[['orgao','Escavação Veloz',{ev:.03},['velocidade']]]},
 escorpiao:{cl:'Aracnídeo peçonhento',fam:'aracnideo',hb:['deserto'],est:[],rar:8,rep:.12,pr:[],pd:['serpente'],aq:'livre',cap:['resistente','pequeno'],vb:['deserto'],ds:['gelido','agua'],fr:.9,
  cr:['Escorpião gigante',60,8,13,30],or:'Dunas e ruínas do deserto.',ft:'Carapaça, pinças e cauda com ferrão.',es:'Veneno latente.',mv:'Anda de lado e se enterra.',ss:'Sente vibrações na areia.',cm:'Embosca de dentro da areia.',
  gx:[['orgao','Glândula de Veneno',{dm:.04},['veneno']]]},
 basilisco:{cl:'Réptil lendário',fam:'reptil',hb:['subterraneo','arcano'],est:[],rar:2,rep:.03,pr:['serpente'],pd:[],aq:'raro',cond:{hb:['subterraneo','arcano'],lv:4},cap:['resistente','sentidos'],vb:['subterraneo'],ds:['gelido'],fr:1.1,
  cr:['Basilisco',140,12,19,100],or:'Câmaras seladas sob ruínas antigas.',ft:'Corpo de serpente enorme e olhos que petrificam.',es:'Olhar petrificante.',mv:'Rasteja e escala.',ss:'Percebe presas pelo calor.',cm:'Vive recluso.',
  gx:[['olhos','Olhar Petrificante',{dm:.03},['sentido','veneno']]]},
 manticora:{cl:'Quimera natural',fam:'quimerico',hb:['deserto','montanha'],est:[],rar:2,rep:.03,pr:['cervo','javali'],pd:[],aq:'raro',cond:{hb:['deserto','montanha'],lv:4},cap:['voo','sentidos'],vb:['deserto','montanha'],ds:['gelido'],fr:1.2,
  cr:['Mantícora',140,13,20,100],or:'Ruínas de desfiladeiros e dunas altas.',ft:'Corpo de felino, asas e cauda de espinhos.',es:'Espinhos em chuva.',mv:'Voo curto e saltos.',ss:'Visão e olfato de predador.',cm:'Caça tudo o que se move.',
  gx:[['orgao','Espinhos Venenosos',{dm:.03},['veneno']]]},
 hipogrifo:{cl:'Quimera natural',fam:'quimerico',hb:['planicie','montanha'],est:[0,1],rar:3,rep:.04,pr:[],pd:[],aq:'estudo',cond:{hb:['planicie','montanha']},cap:['voo','veloz'],vb:['planicie','montanha'],ds:['subterraneo'],fr:.8,
  cr:['Hipogrifo',100,9,15,64],or:'Vales ventosos e planícies altas.',ft:'Corpo de cavalo, asas e cabeça de águia.',es:'Orgulhoso e veloz.',mv:'Galope e voo.',ss:'Visão de ave.',cm:'Orgulhoso, só aceita quem o respeita.',
  gx:[['olhos','Visão de Hipogrifo',{rd:.04},['sentido']]]}
};

/* --- linhagens evolutivas ---
   MMEV[id] = lista de níveis; cada nível tem uma ou mais opções: [nome, afinidade, exigências, efeitos, habilidade (lendária)].
   Afinidade ('pred','res','vel','elem','sens','def') escolhe o ramo; 'lg' marca o estágio lendário.
   Exigências: xp, ms (domínio), hb [habitat, visitas], dev (carcaças devoradas), lv (nível de classe), wev [evento, vezes], lend (chave de evento lendário), item (relíquia) */
var MMEV={
 lobo:[[['Lobo Alfa','',{xp:30,ms:2},{dm:.04,ev:.02}]],
       [['Lobo-Sombrio','sens',{xp:90,hb:['floresta',3]},{ev:.06,sh:.06}],['Lobo-de-Gelo','elem',{xp:90,hb:['gelido',3]},{df:.06,dm:.04}],['Lobo-Feroz','pred',{xp:90,dev:2},{dm:.08,bd:.05}]],
       [['Fenrir','lg',{xp:250,ms:3,lv:5,lend:'fenrir'},{dm:.14,df:.08,ev:.06},['ev_fenrir','Uivo de Fenrir','Só na forma completa de Fenrir: um uivo que paralisa e fere todos.','full',20,2,60,'fis','a',{st:.7,tm:4}]]]],
 javali:[[['Javali Furioso','',{xp:30,ms:2},{dm:.05,df:.03}]],[['Javali-Colosso','res',{xp:90,dev:2},{df:.09}],['Javali de Guerra','pred',{xp:90,wev:['guerra',1]},{dm:.09}]]],
 urso:[[['Urso Veterano','',{xp:30,ms:2},{df:.05,dm:.03}]],[['Urso de Guarda','def',{xp:90,hb:['montanha',3]},{df:.1,rg:1}],['Urso Devastador','pred',{xp:90,dev:2},{dm:.1}]],
       [['Urso Ancestral','lg',{xp:250,ms:3,lv:5,lend:'ursoanc'},{dm:.12,df:.14,rg:2},['ev_ursoanc','Terremoto Ancestral','Só na forma completa de Urso Ancestral: o chão racha sob todos.','full',20,2,56,'fis','a',{st:.8}]]]],
 raposa:[[['Raposa Astuta','',{xp:30,ms:2},{ev:.05,sh:.03}]],[['Raposa-Espírito','sens',{xp:90,hb:['arcano',2]},{sh:.06,rd:.05}],['Raposa de Fogo Branco','elem',{xp:90,hb:['deserto',2]},{fire:.1,ev:.03}]]],
 cervo:[[['Cervo Real','',{xp:30,ms:2},{ev:.04,rg:1}]],[['Cervo-Aurora','elem',{xp:90,hb:['arcano',2]},{rg:2,df:.04}],['Cervo Veloz','vel',{xp:90,hb:['planicie',3],item:'botas'},{ev:.09}]]],
 coruja:[[['Coruja Sábia','',{xp:30,ms:2},{rd:.05,sh:.03}]],[['Coruja-Rúnica','elem',{xp:90,hb:['arcano',3]},{rd:.08,fire:.04}],['Coruja Caçadora','pred',{xp:90,dev:2},{dm:.06,rd:.05}]]],
 morcego:[[['Morcego Sanguessuga','',{xp:35,ms:2},{ev:.05,sh:.04}]]],
 serpente:[[['Víbora Maior','',{xp:30,ms:2},{dm:.05,ev:.03}]],[['Naja Real','pred',{xp:90,dev:2},{dm:.1}],['Serpente de Pedra','res',{xp:90,hb:['deserto',2]},{df:.09}]]],
 aranha:[[['Aranha Tecelã','',{xp:30,ms:2},{ev:.04,sh:.04}]],[['Viúva Negra','pred',{xp:90,dev:2},{dm:.09}],['Aranha-Sombra','sens',{xp:90,hb:['subterraneo',3]},{sh:.08,ev:.04}]]],
 tigre:[[['Predador Aprimorado','',{xp:30,ms:2},{dm:.06,ev:.03}]],[['Rei dos Felinos','pred',{xp:100,dev:2},{dm:.12}],['Tigre-Fantasma','sens',{xp:100,hb:['floresta',3]},{ev:.08,sh:.06}]],
        [['Tigre Primordial','lg',{xp:260,ms:3,lv:5,lend:'tigreprim'},{dm:.18,ev:.08,df:.06},['ev_tigre','Garra Primordial','Só na forma completa de Tigre Primordial: um golpe que rasga o campo inteiro.','full',20,2,62,'fis','a',{dot:[4,.3]}]]]],
 aguia:[[['Águia Real Adulta','',{xp:30,ms:2},{rd:.05,ev:.04}]],[['Águia-Tempestade','elem',{xp:90,hb:['montanha',3],item:'tempest'},{rd:.08,ev:.04}],['Águia Caçadora','pred',{xp:90,dev:2},{dm:.08}]],
        [['Roc','lg',{xp:250,ms:3,lv:5,lend:'roc'},{rd:.12,ev:.1,dm:.08},['ev_roc','Mergulho do Roc','Só na forma completa de Roc: um mergulho de tempestade sobre todos.','full',20,2,58,'raio','a',{st:.6}]]]],
 grifo:[[['Grifo Real','',{xp:60,ms:2},{dm:.05,df:.04}]],[['Grifo de Guerra','pred',{xp:140,wev:['guerra',1]},{dm:.1}],['Grifo Guardião','def',{xp:140,hb:['montanha',4]},{df:.1}]]],
 unicornio:[[['Unicórnio Radiante','',{xp:60,ms:2},{rg:2,df:.04}]]],
 golem:[[['Golem Reforçado','',{xp:40,ms:2},{df:.08}]],[['Golem de Ferro','res',{xp:100,hb:['subterraneo',3]},{df:.12}],['Golem de Guerra','pred',{xp:100,wev:['guerra',1]},{dm:.1,df:.05}]]],
 wyvern:[[['Wyvern Adulta','',{xp:60,ms:2},{dm:.06,ev:.03}]],[['Wyvern Venenosa','pred',{xp:140,dev:2},{dm:.1}],['Wyvern de Tempestade','elem',{xp:140,hb:['montanha',4]},{ev:.08,rd:.05}]]],
 fenix:[[['Fênix Radiante','',{xp:80,ms:2},{fire:.1,rg:2}]],[['Fênix Eterna','lg',{xp:260,ms:3,lv:5,lend:'fenixet'},{fire:.2,rg:4,df:.08},['ev_fenix','Chama Eterna','Só na forma completa de Fênix Eterna: chamas que curam você e queimam os inimigos.','full',22,2,50,'fogo','a',{hl:30,dot:[4,.3]}]]]],
 dragao:[[['Dragão Adulto','',{xp:80,ms:2},{dm:.07,df:.05}]],[['Dragão Rubro','elem',{xp:160,hb:['montanha',4]},{fire:.15,dm:.06}],['Dragão de Ferro','res',{xp:160,hb:['subterraneo',4]},{df:.12}]],
         [['Dragão Ancestral','lg',{xp:300,ms:3,lv:5,lend:'dragaoanc'},{dm:.2,df:.14,fire:.2},['ev_dragao','Cataclismo Ancestral','Só na forma completa de Dragão Ancestral: a mais devastadora das artes do Metamorfo.','full',26,2,80,'fogo','a',{dot:[5,.3],st:.5}]]]],
 crocodilo:[[['Crocodilo Anciano','',{xp:30,ms:2},{df:.06,dm:.04}]],[['Dracossauro','pred',{xp:90,dev:2},{dm:.1}],['Jacaré Blindado','res',{xp:90,hb:['agua',3]},{df:.1}]]],
 toupeira:[[['Toupeira Escavadora','',{xp:30,ms:2},{df:.05,ev:.04}]]],
 escorpiao:[[['Escorpião Real','',{xp:30,ms:2},{dm:.06,df:.04}]],[['Escorpião-Rei','pred',{xp:90,dev:2},{dm:.1}],['Escorpião de Obsidiana','res',{xp:90,hb:['deserto',3]},{df:.1}]]],
 basilisco:[[['Basilisco Primevo','',{xp:100,ms:2},{dm:.08,df:.06}]]],
 manticora:[[['Mantícora Sanguinária','',{xp:100,ms:2},{dm:.1,ev:.04}]]],
 hipogrifo:[[['Hipogrifo Nobre','',{xp:60,ms:2},{ev:.06,rd:.04}]]]
};
/* eventos lendários: raros, em habitat e estação específicos, contra uma criatura única */
var MMLEND={
 fenrir:{id:'lobo',hb:'gelido',est:[3],n:'Fenrir, o Lobo Ancestral',cr:['Fenrir, o Lobo Ancestral',240,15,24,220]},
 ursoanc:{id:'urso',hb:'montanha',est:[0,1,2],n:'O Urso Ancestral',cr:['Urso Ancestral',260,15,24,220]},
 tigreprim:{id:'tigre',hb:'floresta',est:[],n:'O Tigre Primordial',cr:['Tigre Primordial',240,15,25,220]},
 roc:{id:'aguia',hb:'montanha',est:[1],n:'O Roc',cr:['Roc, a Águia da Tempestade',240,14,24,220]},
 fenixet:{id:'fenix',hb:'deserto',est:[1],n:'A Fênix Eterna',cr:['Fênix Eterna',260,15,24,240]},
 dragaoanc:{id:'dragao',hb:'subterraneo',est:[],n:'O Dragão Ancestral',cr:['Dragão Ancestral',320,17,27,300]}
};

/* --- instinto bestial ---
   p: [familiaridade necessária, nome, descrição, efeitos]; a familiaridade cresce com o tempo na forma.
   x: técnica exclusiva, liberada pelo domínio das habilidades da espécie (usos) */
var MMIN={
 lobo:{p:[[20,'Sentidos de Caça','Você reconhece presas e rastros com facilidade.',{ev:.03,rd:.02}],[60,'Fôlego de Matilha','Aguenta lutas longas sem perder o ritmo.',{rg:1,dm:.02}]],x:['mx_lobo','Cerco da Matilha','Você ataca de todos os lados, como uma matilha inteira.','full',14,2,30,'fis','a',{dot:[3,.2]}]},
 javali:{p:[[20,'Couro Calejado','O corpo se acostuma a pancadas.',{df:.03}],[60,'Fúria Cega','Quanto mais apanha, mais bate.',{dm:.04}]],x:['mx_javali','Investida Devastadora','Uma carga que derruba tudo à frente.','full',14,2,36,'fis','m',{st:.8,ds:1}]},
 urso:{p:[[20,'Gordura Armazenada','Menos cansaço em lutas longas.',{rg:1}],[60,'Força Descomunal','Seus golpes pesam mais.',{dm:.04,df:.03}]],x:['mx_urso','Rugido do Urso','Um rugido que faz os inimigos recuarem.','full',12,2,20,'fis','a',{st:.6,push:1}]},
 raposa:{p:[[20,'Passos Leves','Move-se sem fazer ruído.',{sh:.03,ev:.02}],[60,'Faro de Fogo','Sente armadilhas e emboscadas.',{ev:.03,fire:.03}]],x:['mx_raposa','Dança das Mil Caudas','Ilusões de fogo confundem todos.','full',14,2,22,'fogo','a',{inv:2,dot:[3,.25]}]},
 cervo:{p:[[20,'Passo Leve','Salta e foge com facilidade.',{ev:.03}],[60,'Coração da Floresta','Recupera forças mais depressa.',{rg:1,df:.02}]],x:['mx_cervo','Galope do Vento','Um galope que corta o campo e recupera o fôlego.','full',12,2,24,'fis','m',{ds:1,hl:10}]},
 coruja:{p:[[20,'Visão Noturna','Enxerga no escuro.',{sh:.03,rd:.02}],[60,'Sentido Arcano','Percebe magia e ameaças ocultas.',{rd:.04}]],x:['mx_coruja','Julgamento da Coruja','Um olhar que expõe o ponto fraco de todos.','full',14,2,24,'arc','a',{st:.4}]},
 morcego:{p:[[20,'Sonar Afiado','Ouve o que ninguém ouve.',{ev:.03}],[60,'Escuridão Aliada','Some com facilidade nas sombras.',{sh:.04}]],x:['mx_morcego','Chuva de Guinchos','Guinchos que desorientam o campo.','full',12,2,16,'arc','a',{st:.6}]},
 serpente:{p:[[20,'Calor Sentido','Percebe presas pelo calor.',{rd:.03}],[60,'Veneno Refinado','Seu veneno é mais forte.',{dm:.04}]],x:['mx_serpente','Bote Mortal','Um bote preciso no ponto mais fraco.','full',14,2,38,'nat','m',{dot:[5,.3]}]},
 aranha:{p:[[20,'Teia Sensível','Sente cada vibração à volta.',{ev:.03}],[60,'Veneno Paralisante','Seus golpes imobilizam mais.',{dm:.03,sh:.02}]],x:['mx_aranha','Teia Mortal','Todos ficam presos numa só teia.','full',14,2,16,'fis','a',{st:.8}]},
 tigre:{p:[[20,'Instinto Predador','Sabe o momento certo de atacar.',{dm:.04}],[60,'Passo de Sombra','Ataca sem ser notado.',{sh:.04,ev:.03}]],x:['mx_tigre','Salto Mortal','Um salto de caçador sobre o alvo mais fraco.','full',14,2,40,'fis','m',{ds:1,dot:[3,.25]}]},
 aguia:{p:[[20,'Percepção Aérea','Vê tudo do alto.',{rd:.04}],[60,'Domínio dos Ventos','Controla o voo com facilidade.',{ev:.04,rd:.02}]],x:['mx_aguia','Rasante Cruel','Um rasante que arranca e escapa.','full',14,2,38,'fis','m',{ds:1,dr:.3}]},
 grifo:{p:[[20,'Orgulho de Grifo','Ganha confiança ao lutar.',{dm:.03}],[60,'Guarda dos Picos','Defende o território com fúria.',{df:.04}]],x:['mx_grifo','Rugido do Alto','Um rugido que fere e atordoa.','full',16,2,32,'fis','a',{st:.5}]},
 unicornio:{p:[[20,'Aura Calma','Sua presença acalma a si mesmo.',{rg:1}],[60,'Pureza Radiante','A luz protege você.',{df:.04}]],x:['mx_unicornio','Luz Purificadora','Uma onda de luz cura você e fere os impuros.','full',16,2,24,'luz','a',{hl:18}]},
 golem:{p:[[20,'Corpo de Pedra','Dores se tornam distantes.',{df:.04}],[60,'Vontade Inabalável','Nada o move.',{df:.04,dm:.02}]],x:['mx_golem','Muralha Viva','Um bloco de pedra protege você por vários turnos.','full',16,2,0,'fis','b',{ab:[5,.6]}]},
 wyvern:{p:[[20,'Faro de Caça','Reconhece presas de longe.',{rd:.03}],[60,'Veneno Profundo','O veneno age mais rápido.',{dm:.04}]],x:['mx_wyvern','Rasante Venenoso','Um rasante que deixa veneno por toda parte.','full',16,2,36,'nat','m',{ds:1,dot:[4,.3]}]},
 fenix:{p:[[20,'Calor Interior','O fogo não o fere.',{fire:.04}],[60,'Cinzas Vivas','Recupera forças das próprias brasas.',{rg:1,df:.03}]],x:['mx_fenix','Renascer das Cinzas','Você queima e renasce no mesmo gesto.','full',20,2,20,'fogo','a',{hl:25,dot:[3,.25]}]},
 dragao:{p:[[20,'Escamas Antigas','Suas escamas endurecem com o tempo.',{df:.04}],[60,'Fôlego de Fogo','O fogo responde ao seu desejo.',{fire:.06,dm:.03}]],x:['mx_dragao','Rugido Dracônico','Um rugido que paralisa quem o ouve.','full',20,2,34,'fogo','a',{st:.7}]},
 crocodilo:{p:[[20,'Imobilidade Paciente','Espera o momento exato.',{sh:.03}],[60,'Mordida de Aço','Sua mordida não solta.',{dm:.04}]],x:['mx_croc','Mordida da Morte','Uma mordida que arrasta o alvo para o fim.','full',14,0,42,'fis','m',{st:1}]},
 toupeira:{p:[[20,'Faro das Profundezas','Sente túneis e vibrações.',{ev:.03}],[60,'Toca Firme','Defende melhor em espaços fechados.',{df:.04}]],x:['mx_toup','Desabamento','O teto desaba sobre todos.','full',12,2,22,'fis','a',{st:.5}]},
 escorpiao:{p:[[20,'Carapaça Calejada','Resiste mais a golpes.',{df:.03}],[60,'Veneno Mortal','Seu veneno age mais rápido.',{dm:.04}]],x:['mx_escor','Ferrão Duplo','Dois ferrões ao mesmo tempo.','full',14,0,38,'nat','m',{dot:[4,.3]}]},
 basilisco:{p:[[20,'Olhar Pesado','Seu olhar pesa sobre quem o encara.',{dm:.03}],[60,'Pele Petrificada','O corpo endurece com a idade.',{df:.04}]],x:['mx_basil','Olhar da Morte','Um olhar que paralisa todos.','full',20,2,28,'arc','a',{st:.8}]},
 manticora:{p:[[20,'Instinto Alado','Caça do alto e do chão.',{dm:.03}],[60,'Espinhos Afiados','Os espinhos ferem mais.',{dm:.04}]],x:['mx_mant','Tempestade de Espinhos','Uma tempestade de espinhos sobre o campo.','full',20,2,28,'fis','a',{dot:[4,.25]}]},
 hipogrifo:{p:[[20,'Leveza no Ar','Voa com graça.',{ev:.03}],[60,'Orgulho Inabalável','A confiança o protege.',{df:.03,ev:.02}]],x:['mx_hipog','Investida Orgulhosa','Uma investida que atravessa as linhas inimigas.','full',16,2,32,'fis','m',{ds:1,st:.4}]}
};

/* --- especializações: pontos de especialização vêm de níveis de classe e de evoluções.
   MMSP[caminho].nos = [id, nome, descrição, custo, nível de classe, efeitos fixos, habilidade ou null, marca] */
var MMSP={
 pred:{n:'Predador',e:'🐾',d:'Caça, perseguição e ataques especializados.',nos:[
  ['pr1','Faro de Presa','Reconhece a fraqueza das feras e rastreia melhor.',1,1,{bd:.06,dm:.02},null,'rastro'],
  ['pr2','Perseguição','Alcança a presa antes que ela fuja.',1,2,{ev:.03},['sp_pers','Perseguição','Você alcança a presa antes que fuja.','any',6,2,22,'fis','m',{ds:1,st:.3}],''],
  ['pr3','Técnica de Caça','Um golpe especializado no ponto fraco.',2,3,{dm:.03},['sp_cac','Golpe de Caçador','Ataque especializado no ponto fraco.','any',9,0,34,'fis','m',{dot:[3,.25]}],''],
  ['pr4','Marca da Presa','Marca o alvo para um golpe devastador.',2,4,{},['sp_marc','Marca da Presa','Marca o alvo: o próximo golpe pega muito mais forte.','any',7,2,0,'fis','b',{bs:1.8}],''],
  ['pr5','Predador Alfa','O ápice do caçador.',3,5,{dm:.06,hd:.06,bd:.06},null,'alfa']]},
 guard:{n:'Guardião',e:'🛡️',d:'Defesa, resistência e proteção.',nos:[
  ['gu1','Pele Reforçada','O corpo endurece contra golpes.',1,1,{df:.05},null,''],
  ['gu2','Postura Protetora','Planta os pés e segura a linha.',1,2,{},['sp_post','Postura Protetora','Planta os pés: o dano recebido cai por 3 turnos.','any',7,2,0,'fis','b',{ab:[3,.45]}],''],
  ['gu3','Instinto Protetor','Quanto mais companheiros, mais firme.',2,3,{df:.04,rg:1},null,'protetor'],
  ['gu4','Interposição','Você se coloca na frente do golpe e contra-ataca.',2,4,{},['sp_inter','Interposição','Reduz muito o dano e contra-ataca.','any',9,2,24,'fis','m',{ab:[2,.6]}],''],
  ['gu5','Bastião Vivo','As formas defensivas rendem muito mais.',3,5,{df:.08,rg:1},null,'bastiao']]},
 quim:{n:'Quimérico',e:'🧬',d:'Combinações, híbridos e quimeras complexas.',nos:[
  ['qu1','Afinidade Genética','Melhora a estabilidade das combinações.',1,1,{},null,'estab8'],
  ['qu2','Sutura Rápida','Reduz o custo de manter formas complexas.',1,2,{},null,'custo1'],
  ['qu3','Sinergia Ampliada','As sinergias rendem 50% mais.',2,3,{},null,'sin15'],
  ['qu4','Gene Raro','Permite mais uma característica em híbridos e quimeras.',2,4,{},null,'gene1'],
  ['qu5','Mestre das Quimeras','Complexidade pesa menos e a estabilidade sobe.',3,5,{},['sp_quim','Surto Quimérico','Todas as partes respondem juntas.','any',14,2,30,'arc','a',{tm:3}],'mestre']]}
};
