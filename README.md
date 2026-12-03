# Aldeburgo: mundo vivo

Jogo de vida e estratégia medieval-fantástico que roda no navegador, sem servidor: o `index.html` carrega os arquivos de `js/` e `data/` (veja o `CODEMAP.md`).
Você começa como alguém comum numa vila, faz carreira, aprende energias e técnicas, funda instituições, convive com as grandes casas, e pode até derrubar o rei e comandar guerras num mapa de hexágonos. O mundo continua mudando mesmo quando você não faz nada.

> Este README descreve o que existe no jogo e como desbloquear cada coisa. Os números (preços, danos, chances) ainda não foram balanceados com muitas horas de jogo: se algo ficar forte, fraco ou chato demais, ajuste ou peça ajuste.

## Como jogar

- Abra o `index.html` no navegador (ou publique a pasta inteira no GitHub Pages: `index.html`, `css/`, `js/` e `data/`). Não precisa de servidor.
- Escolha uma **ação** na barra de categorias e clique no botão principal para **avançar a semana**. O botão "Tempo automático" avança sozinho.
- O jogo salva sozinho no navegador. Apagar os dados do site apaga o save.
- Só aparecem as ações que você já pode usar. Se uma ação sumiu, falta cumprir um requisito (veja as tabelas abaixo).
- Alguns eventos têm botões "Escolher e repetir automaticamente por 5 semanas". As escolhas automáticas ativas aparecem no painel "Mundo e metas" e podem ser canceladas ali.
- Quando você ganha uma habilidade (passiva, magia, técnica, relíquia, mestre, aptidão), aparece um **card dourado** no canto da tela.

## Tempo das ações

| Tipo | Tempo |
|---|---|
| Menus e escolhas: conversar, órfãos, Torre dos Magos, grandes casas, armas, edifícios, ensinar, pedir demissão, declarar guerra | **0 semanas** (não gasta tempo) |
| Viajar | tantas semanas quanto a distância do lugar (2 a 6) |
| Explorar além do mapa e explorar masmorra | 1 semana + 2 de caminhada |
| Caçar | 2 semanas |
| Plantar e colher | 3 semanas |
| Demais ações | 1 semana |

## Seu personagem

### Nascimento (só em partidas novas)

Ao começar um jogo novo, o jogo sorteia a origem. Chances aproximadas:

| Origem | Chance | O que você ganha |
|---|---|---|
| Família comum | ~68% | nada de especial |
| Família política | ~12% | cargo de Conselheiro, um pouco de dinheiro |
| Família nobre | ~12% | título de Cavaleiro, dinheiro e fama |
| **Grande casa** | ~7% | pertence a uma das 6 casas, herda uma técnica dela, boa relação e a raça da casa |
| **Filho do rei** | ~1% | título de Conde, cargo de Magistrado, dinheiro e fama, mas vira alvo |

Cada origem tem eventos próprios (ex.: o filho do rei pode sofrer **sequestro** ou **tentativa de assassinato**; quem é de uma grande casa enfrenta rivalidades; nobres sofrem intrigas; famílias políticas enfrentam escândalos).

**Predisposição:** com ~60% de chance você nasce com talento numa energia. Você pode descobrir sozinho depois de um tempo, a sua família pode ser conhecida por isso (você já começa treinado) ou a família pode contar. Quem tem predisposição treina mais rápido essa energia.

Saves antigos não ganham origem, só jogos novos.

### Status

Dinheiro, saúde, energia (fôlego), conhecimento, fama, "procurado" (atenção das autoridades), afeto das pessoas, título, cargo, ofício e influências (política, submundo, militar, acadêmica, econômica, religiosa).

### Comida

Pescar, caçar, plantar e fazer fazendas dão **porções de comida**. Cada porção guardada cobre 4 de ouro do custo semanal de vida, até 3 porções por semana. A comida guardada aparece no painel "Mundo e metas".

## Energias e níveis

Existem 4 energias: **Ki**, **Mana**, **Espiritual** e **Vital**.

O nível de uma energia (0 a 5) é o **menor** entre:
- treino ÷ 15;
- 1 + conhecimento ÷ 8;
- 3, a não ser que você tenha uma **fonte** (então o teto é 5).

**Fontes** que liberam os níveis 4 e 5: uma academia no nível 3 dessa energia, ter fundado uma guilda, decreto de academia, um artefato raro dessa energia, ou ter feito pelo menos 1 lição com um mestre dessa energia.

Como treinar: ação **Treinar uma energia**, **Estudar** (conhecimento), mestres, escolas e instituições.

### Vantagem e desvantagem de cada energia

| Energia | Estilo | Desvantagem em combate |
|---|---|---|
| Ki | físico | golpes de poder 28 ou mais deixam você exposto (inimigo acerta mais) |
| Mana | elementos variados | conjurar deixa você frágil (+15% de dano sofrido) |
| Espiritual | luz, cura, proteção | causar dano custa 3 de saúde |
| Vital | natureza | o dano chega aos poucos (60% agora, 40% depois) |

### Despertar (nível 3)

Ao chegar ao nível 3 de uma energia aparece o **Despertar**: você escolhe um **aspecto permanente** para ela. Há 3 por energia.

| Aspecto | Efeito |
|---|---|
| Ofensivo (Berserker, Elementalista, Inquisidor, Caçador) | +20% de dano nas técnicas dessa energia |
| Defensivo (Monge, Abjurador, Sacerdote, Druida) | +2 de saúde por semana |
| Sábio (Estrategista, Arcanista, Profeta, Herbalista) | +1 conhecimento a cada 4 semanas |

### Técnicas liberadas pelo nível

| Energia | Nível 2 | Nível 3 | Nível 4 |
|---|---|---|---|
| Ki | Punho Sísmico | Passo do Vento (esquiva) | Fúria Marcial |
| Mana | Bola de Fogo | Lança de Gelo | Tempestade Arcana |
| Espiritual | Toque Sagrado (cura) | Raio Divino | Julgamento |
| Vital | Garras Selvagens | Casca Protetora (defesa) | Fúria da Natureza |

### Ressonância (duas energias no nível 3)

Ter **duas energias no nível 3 ou mais** libera uma técnica híbrida:

| Combinação | Técnica |
|---|---|
| Ki + Mana | Lâmina Arcana |
| Mana + Espiritual | Luz Arcana |
| Ki + Vital | Fúria Bestial |
| Espiritual + Vital | Cura da Natureza |
| Ki + Espiritual | Punho Sagrado |
| Mana + Vital | Magia Selvagem |

Lembre que o nível 3 também depende de conhecimento (precisa de pelo menos 16).

## Combate

O combate abre em **tela cheia**: seu personagem à esquerda, o inimigo em **pixel art** à direita, barras de vida e energia, e números de dano flutuando. Cada golpe tem uma **animação própria por tipo** (corte, estocada, esmagar, flecha, golpes rápidos, garras, fogo, gelo, raio, luz, sombra, natureza, arcano, onda de Ki, cura, escudo e vento).

### Seus golpes

Os botões de golpe incluem, quando você tem acesso:
- ataque da arma equipada (ou soco) e as técnicas da arma;
- Técnica de Ki, Magia, Curar-se;
- técnicas liberadas por nível de energia, híbridas, técnicas criadas por você, magias desbloqueadas e as das casas;
- poderes dos **caminhos** que você segue;
- Defender e Fugir.

Passe o mouse sobre um botão para ver contra o que ele é **forte e fraco**.

### Tipos de inimigo e elementos

Inimigos têm um tipo: humano, fera, morto-vivo, constructo, dragão, espírito ou viscoso. Cada elemento causa +30% contra alguns tipos e -25% contra outros. O resultado mostra "(vantagem)" ou "(desvantagem)".

| Elemento | Forte contra | Fraco contra |
|---|---|---|
| Físico | humanos, viscosos | espíritos, constructos |
| Fogo | mortos-vivos, viscosos, feras | dragões, espíritos |
| Gelo | feras, dragões | mortos-vivos, viscosos |
| Raio | constructos, dragões | viscosos, feras |
| Luz | mortos-vivos, espíritos | dragões |
| Sombra | humanos, feras | espíritos, mortos-vivos |
| Natureza | constructos, mortos-vivos | dragões, viscosos |
| Arcano | espíritos, constructos | humanos |

Com a habilidade **percepção**, o título do combate mostra a fraqueza do inimigo.

### Combos

Usar dois elementos em sequência dá +25% de dano e o jogo avisa "COMBO!".

| Primeiro | Depois | Combo |
|---|---|---|
| Fogo | Natureza | Queimada |
| Gelo | Raio | Congelamento |
| Luz | Sombra | Eclipse |
| Arcano | Fogo | Explosão Arcana |
| Físico | Raio | Impacto Elétrico |
| Natureza | Gelo | Geada Viva |
| Sombra | Físico | Golpe Sombrio |
| Luz | Físico | Lâmina Sagrada |

### Domínio de técnicas

Quanto mais você usa uma técnica, mais forte ela fica: com **10 usos** ganha ★ (+10% de poder); com **25 usos** vira ★★ (mais +20% de poder e custo 2 menor). Cada marco mostra um card "Dominou".

### Monstros

Lobos, javalis, ursos, raposas, cervos, corujas arcanas, morcegos, aranhas, esqueletos, zumbis, golens, espectros, lodos e slimes, wyverns e dragões, além de bandidos, cultistas, orcs, duelistas e campeões de casas. Cada um usa um desenho de pixel art (há cerca de 10 desenhos base, com cor própria por nome).

## Armas

Ação **Escolher ou comprar arma** (categoria Treino). Comprar custa 60. Cada arma tem 2 técnicas: a primeira vem ao equipar e a segunda abre depois de **10 usos** da arma. As armas também influenciam a guerra: se a arma combina com o tipo da tropa, a tropa ganha +10%.

| Arma | Forte contra | Fraca contra | Técnicas | Observação |
|---|---|---|---|---|
| Espada | humanos | constructos | Corte Cruzado, Estocada Rápida | equilibrada |
| Lança | feras, dragões | mortos-vivos | Investida de Lança, Barreira de Lanças | boa contra cavalaria na guerra |
| Machado | constructos, mortos-vivos | espíritos | Golpe Devastador, Fúria do Machado | deixa você exposto |
| Arco | dragões, espíritos | humanos | Chuva de Flechas, Tiro Certeiro | |
| Adaga | humanos | constructos, dragões | Golpe Furtivo, Lâmina Envenenada | |
| Maça | mortos-vivos | feras | Esmagar Ossos, Golpe Atordoante | atordoa |
| Cajado | espíritos | humanos | Pancada Arcana, Canalizar | |

## Caminhos e mestres

São **15 caminhos**, 3 poderes cada. Eles liberam poderes de combate conforme o nível da energia (o poder 1 no nível 1, e assim por diante).

| Energia | Caminhos |
|---|---|
| Ki | Punho de Ferro, Estilo do Dragão, Estilo da Águia, Corpo Absoluto, Mestre de Armas |
| Mana | Mago de Fogo, Necromante, Arquimago, Mago do Gelo |
| Espiritual | Paladino (exige Ki 2), Oráculo, Clérigo |
| Vital | Domador, Druida, Berserker |

### Como encontrar e treinar com um mestre

1. Ouça um **rumor** sobre o mestre: ao explorar, viajar, conversar com NPCs aventureiros, ouvir o bardo, descobrir lugares ou quando moradores viram mestres locais.
2. Use **Buscar mestre** (Caminhos): é um minigame de pistas. Vencer **desbloqueia o mestre para sempre**.
3. Use **Estudar com um mestre**: cada mestre tem **um minigame próprio** de treino (custa 25 de dinheiro e 15 de fôlego). Precisa de 50% ou mais para a lição valer.
4. A cada 2 lições bem-sucedidas você **desbloqueia uma magia** da energia do mestre.
5. Uma lição com mestre também conta como **fonte** da energia (libera níveis 4 e 5).

### Técnicas próprias

- **Desenvolver uma técnica própria** (conhecimento 10): você cria uma técnica. Seguir um caminho melhora as técnicas criadas (mais forte e mais barata, com o nome do caminho).
- **Combinar duas energias**: conhecimento 20 e duas energias no nível 2.
- **Vender, divulgar ou guardar** uma técnica.

### Magias desbloqueáveis (13)

| Energia | Magias |
|---|---|
| Ki | Soco Trovejante, Postura do Tigre, Golpe Sísmico |
| Mana | Seta de Mana, Véu Arcano, Corrente Elétrica, Meteoro Menor |
| Espiritual | Bênção Ardente, Escudo da Fé, Palavra de Silêncio |
| Vital | Espinhos Vivos, Pele de Casca, Enxame |

Como conseguir: lições de mestre, chefes de masmorra, a bruxa da floresta e a Casa certa (técnicas próprias).

### Passivas desbloqueáveis

Elas surgem sozinhas quando você repete uma atividade muitas vezes.

| Passiva | Efeito | Como conseguir |
|---|---|---|
| Sanguinário | +20% de dano contra humanos | matar 10 humanos em combate |
| Mãos Calejadas | +10% no salário | trabalhar 30 vezes |
| Língua de Prata | o afeto das pessoas cresce sozinho | socializar ou conversar 25 vezes |
| Mente Afiada | +1 conhecimento a cada 4 semanas | estudar 25 vezes |
| Coração Generoso | +1 fama a cada 8 semanas | fazer caridade 8 vezes |
| Passos Sombrios | reduz o quanto você é procurado | contrabando ou chantagem 5 vezes |
| Pé na Estrada | expedições rendem mais rumores | viajar ou explorar 8 vezes |
| Fôlego de Ferro | +5 fôlego por semana | descansar 30 vezes |
| Diplomata Nato | relações com reinos melhoram sozinhas | diplomacia 6 vezes |
| Veterano de Guerra | +10% de dano | 15 vitórias em combate |
| Saqueador de Masmorras | +30% de saque em masmorras | concluir 3 masmorras |
| Mão de Mestre | instituições rendem +20% | ensinar 15 vezes |
| Dedos de Ouro | minigames pagam +20% | 10 desafios do ofício |

## Ofícios e minigames

**Desafio do ofício** (Trabalho) é um minigame opcional que paga mais que trabalhar normal se você for bem. Cada ofício tem o seu.

| Ofício | Minigame |
|---|---|
| Agricultor | alvos móveis (colher antes da geada) |
| Artesão | timing (moldar a peça) |
| Comerciante | cálculo rápido (dar o troco) |
| Guarda | reflexo no sinal (prender o suspeito) |
| Estudioso | ordem crescente (organizar tomos) |
| Sacerdote | pares de símbolos |
| Pescador | equilíbrio (segurar a linha) |
| Ferreiro | segurar e soltar no ponto (aquecer o metal) |
| Avaliador | digitar o nome da gema |
| Curandeiro | sequência de ingredientes |
| Mensageiro | correr (cliques rápidos) |
| Mago | digitar a palavra de poder |
| Artista Marcial | reflexo (esquiva) |

Outras ações também têm minigame:
- **Criar poção** (alquimia): juntar elementos seguindo o **livro de alquimia**, passo a passo. Depois de 3 acertos da mesma receita o livro fecha e você precisa lembrar os passos. Receitas: Poção de Cura, Poção de Energia, Antídoto, Poção de Fúria, Elixir da Visão. A poção pode ser vendida ou usada na hora.
- **Pescar**: puxar o peixe sem deixar a linha arrebentar.
- **Caçar**: reflexo no sinal.
- **Plantar e colher**: sequência das estações.
- **Desenvolver artefato, poção ou manual** (instituição): minigame por energia.
- **Mestres**: um minigame fixo de treino e outro para encontrar cada um.
- **Masmorras**: desarmar armadilhas e resolver enigmas.

Mecânicas de minigame: saco de areia (cliques), timing, runas (sequência de cores), alvos, reflexo, segurar e soltar, cálculo, ordem crescente, equilíbrio, pares, digitar, alquimia e pesca.

**Pedir demissão** (Trabalho) deixa o emprego e não gasta tempo.

## Subsistência (comer sem dinheiro)

| Ação | Tempo | Resultado |
|---|---|---|
| Pescar | 1 semana | comida e algum dinheiro |
| Caçar | 2 semanas | comida e peles |
| Plantar e colher | 3 semanas | bastante comida |
| Fazenda (edifício) | passivo | +3 comida por semana |

## Edifícios

Ação **Comprar edifícios** (Negócios). Cada obra leva 3 semanas. Só dá para ter um de cada.

| Edifício | Preço | Efeito |
|---|---|---|
| Casa | 200 | +3 fôlego e +1 saúde por semana |
| Fazenda | 250 | +3 comida por semana |
| Oficina | 300 | +8 ouro por semana |
| Armazém | 180 | +4 ouro por semana |
| Barracão de treino | 350 | +1 treino aleatório por semana |
| Posto de Guarda | 400 | +1 fama a cada 8 semanas |

## Legado: o que acontece quando o personagem morre

Ao morrer, você escolhe quem continua o legado entre os herdeiros adultos (16+): filhos, cônjuge e amigos próximos. Cada botão mostra a ambição de vida da pessoa, o dinheiro estimado que ela herda, o que acontece com os negócios e se ela mantém seus contatos.

- **Imposto de herança:** se a vila tem um senhor que não é você, ele fica com 10% do dinheiro.
- **Divisão do patrimônio (herdeiro da família):** o restante é dividido por pesos entre o herdeiro escolhido (peso 2), o cônjuge (1,5) e cada filho (1). O dinheiro dos outros vai para a riqueza deles, e fica no histórico de cada um.
- **Herdeiro de fora da família:** fica com 20% do dinheiro, sem negócios, títulos ou contatos. O restante vai para a família.
- **Negócios:** o herdeiro escolhido fica com os mais valiosos. Cada irmão adulto recebe um dos negócios de menor valor, que passa a ser dele como NPC.
- **Contatos e rancores:** para quem é da família, o afeto das pessoas diminui um pouco (amigos com 60% e inimigos com 70% do que eram), mas os amigos próximos nunca caem abaixo de 25, e os rancores continuam. Para quem é de fora, o afeto cai para um quarto.
- **Disputa pela herança:** irmãos muito ambiciosos podem ficar ressentidos e passar a ter afeto negativo por você.
- **Outros efeitos:** o nível de "procurado" cai pela metade, os contratos de entrega abertos passam ao herdeiro, e o log registra a geração, com a contagem de contatos e rancores herdados.

### Testamento, dívidas e Dinastia

- **Testamento (Pessoas, "Fazer ou mudar o testamento"):** custa 30 e não passa tempo. Você indica um herdeiro adulto (filho, cônjuge ou amigo próximo). Quem for indicado recebe peso 3 na divisão (em vez de 2), ou 35% do dinheiro se for de fora da família (em vez de 20%). Na tela de morte ele aparece marcado como "indicado no testamento". Dá para trocar (custa 30 de novo e o antigo indicado perde 5 de afeto) ou revogar.
- **Reação dos parentes:** ao fazer o testamento, filhos ambiciosos (Ambição acima de 65) podem perder 6 de afeto, e filhos leais (Lealdade acima de 60) ganham 3. Na sucessão, se o testamento for cumprido, a chance de um filho ambicioso ficar ressentido cai de 50% para 20% e os leais ganham 8 de afeto. Se você escolher outra pessoa, o indicado perde 25 de afeto e a chance de ressentimento sobe para 70%. Se o indicado morreu ou saiu da vila, o testamento fica sem efeito.
- **Empréstimos (Negócios, "Pedir empréstimo"):** uma dívida por vez, com valores de 50, 100 ou 200. O senhor da vila empresta com juros entre 0,4% e 1,2% por semana: quanto maior sua fama, menor o juro (cai 0,02 ponto por ponto de fama). Os 200 exigem fama 10 ou um negócio. Até 5 NPCs adultos com afeto 20 ou mais e posses suficientes emprestam 50 ou 100, com juros entre 0,8% e 2,5% por semana, menores quanto maior o afeto deles por você. "Pagar a dívida" paga o máximo que você puder e não passa tempo.
- **Cobrança:** depois de 8 semanas sem pagar, e a cada 4 semanas, o credor cobra. Se você tem dinheiro, ele leva 30% (senhor) ou 25% (NPC) da dívida. Se não tem, o senhor sobe seu nível de "procurado" em 1 e o NPC perde 4 de afeto por você. Se o credor morrer ou deixar de ser senhor, a dívida é esquecida.
- **Dívida na morte:** o imposto de herança é calculado primeiro, e o patrimônio paga a dívida antes da divisão. Se sobrar dívida, ela passa ao herdeiro da família. O herdeiro de fora não assume nada, e o credor NPC perde 10 de afeto pelo herdeiro. A prévia de cada herdeiro mostra quanto da dívida o patrimônio paga e quanto sobra.
- **Aba Dinastia (painel Status):** mostra a árvore de gerações, com cada antepassado, a causa da morte, o ofício, as maiores conquistas (títulos, cargos, governo, negócios, fama e maior fortuna), a dívida com que morreu e quem o sucedeu (com a relação e se foi pelo testamento). No topo aparecem o número de gerações, a maior fortuna da dinastia, o testamento atual e a dívida atual.

- **Legado no testamento (Pessoas, "Deixar um legado no testamento"):** custa 20 e não passa tempo. Você escolhe entre órfãos e protegidos, ou a sua instituição (dojo, torre, templo ou círculo). Na morte, 15% do patrimônio (depois do imposto e da dívida) vai para eles. Cada órfão ou protegido ganha afeto e ajuda. A instituição passa ao herdeiro, com +8 de reputação e +2 alunos, em vez de se perder. A prévia dos herdeiros mostra o valor.
- **Disputa de herança:** depois da sucessão, um filho ressentido (afeto -20 ou menos) tem 70% de chance de contestar a herança, de 3 a 8 semanas depois. O evento oferece três saídas: fazer acordo (paga 25% do seu dinheiro, afeto +35), recusar (50% de chance de perder 20% do dinheiro na justiça e afeto -15, senão ele desiste magoado) ou pedir mediação ao senhor da vila (30, 70% de chance de resolver). A mediação só aparece se houver senhor da vila.

## Oportunidades e missões espontâneas

- **Ofertas:** a cada semana há 12% de chance de surgir uma oferta nova (até 3 abertas ao mesmo tempo). O tipo depende do seu ofício, fama e cargo: escolta (guarda, mensageiro, comerciante, artista marcial, mago), investigação (guarda, estudioso, avaliador, mensageiro ou quem tem cargo/título), caça (guarda, artista marcial, mago, pescador, agricultor ou fama 15) e mediação (sacerdote, curandeiro, estudioso, cargo ou fama 20). Quem não se encaixa recebe escolta ou caça.
- **Quem oferece:** NPCs, grandes casas (com fama 8 ou mais) e o governo (para quem tem cargo, título ou é guarda). Casas pagam 60% a mais e o governo 40% a mais. O título soma 10 de prêmio por nível.
- **Aceitar, recusar ou perder:** na categoria Missões, "Aceitar uma oferta" (máximo de 2 ativas) e "Recusar uma oferta" (o afeto de quem ofereceu cai 4, ou 6 no caso de casa). Cada oferta aberta tem 7% de chance por semana de ser aceita por outro NPC, e vence depois de 3 a 6 semanas sem resposta.
- **Cumprir:** "Cumprir uma missão aceita" custa 20 de fôlego e abre um evento com 3 abordagens, cada uma com chance, risco de saúde e multiplicador de prêmio (por exemplo, o atalho na escolta paga 1,5 vez mais, mas fere mais). A chance sobe com a habilidade no ofício e com a saúde. Sucesso paga o prêmio, dá fama e melhora a relação. Fracasso fere (a saúde nunca cai abaixo de 1), piora a relação e tira 1 de fama. Subornar na mediação tem 20% de chance de render +1 de "procurado".
- **Prazo:** missão aceita tem de 5 a 9 semanas. Se vencer, perde 1 de fama e a relação cai 5. Missões em andamento são canceladas quando o personagem morre.
- **Aba Missões (painel Status):** lista as missões ativas e as ofertas abertas, com prazos.
- **Caça com combate:** nas caças, as três abordagens abrem o combate em tela cheia contra uma criatura (lobo-das-sombras, javali gigante, urso cavernoso, grifo ferido ou serpente das ravinas). A emboscada começa com a criatura a 75% da vida (prêmio ×1), as armadilhas a 60% (prêmio ×0,8) e a caçada direta a 100% (prêmio ×1,8). Vencer paga o prêmio da missão além do ganho normal do combate. Fugir ou ser derrotado conta como fracasso da missão.
- **Cadeias de missões:** cada NPC, casa ou o governo tem uma confiança com você. Ela sobe 1 a cada missão cumprida e cai 1 ao falhar ou deixar o prazo vencer. A cada 2 pontos o nível sobe, até o nível 4. Quem confia em você oferece missões mais bem pagas (+35% por nível) e mais arriscadas: -5 de chance e +4 de dano por nível, e se você falhar a relação cai 2 a mais por nível e a fama cai 1 a mais por nível. Sucesso também rende +1 de afeto e +1 de fama por nível. Quando há confiança, 45% das ofertas novas vêm de quem já confia em você. O log avisa quando o nível sobe, e a aba Missões lista a confiança de cada um.
- **Aviso na tela:** o botão da categoria Missões mostra 🔔 e o número de ofertas abertas. Um cartão no topo mostra a oferta que vence primeiro, com um botão "Ver ofertas" que abre a categoria. Missões a 2 semanas do prazo ganham um cartão de aviso.
- **Emboscada nas escoltas:** cada caminho tem uma chance de emboscada: estrada principal 35%, atalho pela floresta 60% e guarda contratado 25%, mais 5 pontos por nível de confiança (máximo de 85%). Se houver emboscada, abre o combate em tela cheia contra bandidos (com o guarda contratado eles começam com 70% da vida). Vencer paga o prêmio, e fugir ou perder conta como fracasso. Sem emboscada, a viagem é tranquila e o prêmio é pago na hora.
- **Missões especiais em história:** a partir do nível 3 de confiança (4 pontos), metade das ofertas de quem confia em você vira uma missão especial, com prêmio 50% maior e 3 semanas a mais de prazo. Há três histórias: O comboio desaparecido, O segredo do cofre e A disputa dos pastos. Cada uma tem 3 etapas com 3 escolhas, e cada escolha tem chance, risco de saúde e pontos próprios. A pontuação vai de 0 a 9:
  - 6 ou mais: final completo, com prêmio dobrado, +3 de fama e +1 de confiança extra.
  - de 3 a 5: final parcial, com prêmio 20% maior.
  - menos de 3: fracasso, com dano de 10 de saúde e as penalidades normais.
- **Rival de missões:** a partir da semana 12, um NPC adulto de fora da família (de preferência do mesmo ofício que o seu) passa a ser seu rival. Cada oferta aberta tem 12% de chance por semana de ser tomada por ele, o que derruba 1 ponto da sua confiança com o mandante e piora o afeto dele por você em 2. Mais 3% de chance por semana de ser tomada por outro NPC. Quando você cumpre uma missão, ele perde 3 de afeto por você com 30% de chance. O placar de vitórias aparece na aba Missões. Se o rival morrer, outro aparece depois.

## Economia: estações, colheita, guerra e custo de vida

A economia já tinha 4 mercados (comida, ferramentas, luxo e remédios) com preços por oferta e demanda. Agora há mais camadas por cima:

- **Estações:** a comida é mais barata no outono (x0,85) e mais cara no inverno (x1,2). Os remédios sobem no inverno (x1,25), e o luxo sobe no verão e cai no inverno. Ferramentas variam pouco.
- **Colheita anual:** no começo do outono sorteia-se se a colheita foi ruim (20%, comida x1,3), farta (20%, comida x0,85) ou normal, valendo até o outono seguinte.
- **Guerra:** com algum reino em guerra com você, ferramentas ficam 25% mais caras, remédios 15% e comida 10%. O luxo cai 10%.
- **Salários dos NPCs:** acompanham o preço do mercado do seu ofício. Ofícios sem mercado próprio (guarda, estudioso, mago etc.) acompanham o custo de vida geral.
- **Custo de vida dos NPCs:** toda semana cada adulto paga comida, aluguel (se tem moradia) e 1% do que possui (o padrão de vida sobe com a riqueza). Isso freia o acúmulo: a riqueza média se estabiliza em vez de crescer sem parar. Aposentados pagam 70%.
- **Tratamento e moradia:** o preço do tratamento acompanha o preço dos remédios, e o limite de dinheiro para perder ou alugar uma moradia acompanha o custo de vida.
- O painel **Economia** mostra os preços atuais já com esses efeitos, a estação, a colheita, a guerra, o custo de vida semanal e o preço do tratamento.

### Comércio entre vilas e reinos

- **Ação "Enviar mercadorias a outra vila ou reino"** (categoria Negócios). Vende o estoque do item escolhido (comida, ferramentas, luxo ou remédios) no destino escolhido. Os destinos são as vilas e os reinos que você já descobriu, e a lista mostra os preços locais e a tarifa.
- **Quem pode:** quem tem ofício de comerciante (Comerciante ou Mercador da Guilda) ou um negócio de comércio (Barraca, Oficina, Ferraria, Alquimia, Loja, Caravana, Mensageria ou Casa de Câmbio).
- **Preços regionais:** cada vila e reino tem seu próprio fator de preço por item, que oscila devagar. Comprar barato aqui e vender caro lá dá lucro, mas cada venda satura o mercado do destino (o preço cai até 30% e se recupera aos poucos).
- **Tarifas:** o reino de origem (Valdoria) cobra 3%. Aliados, 0%. Reinos com boa relação, 5%. Relação neutra, 10%. Ruim, 18%. Hostil, 25%. Uma Casa de Câmbio reduz a tarifa à metade. Reinos em guerra com você fecham as estradas.
- **Capacidade e risco:** cada viagem leva até 100 unidades (150 para comerciante, mais 50% por nível de Caravana). Há risco de bandidos, que levam de 30% a 60% da carga. O risco cresce com a distância e cai para comerciantes, com Caravana e com Mensageria.
- **Bônus:** vender um item que seus negócios produzem rende +10%, e ser comerciante rende +10%. Cada viagem bem-sucedida a um reino melhora a relação com ele em 1.
- **Comparação:** o log mostra quanto a venda renderia no mercado da vila, para você comparar.

- **Comerciantes NPC:** NPCs com ofício de Comerciante ou com negócio próprio às vezes levam mercadorias a outras vilas e reinos. Cada viagem aproxima o preço regional do preço da vila e rende lucro ao NPC. Quanto menos comerciantes, mais os preços regionais se afastam, o que cria mais oportunidades para você.
- **Histórico de preços:** o painel Economia tem um gráfico das últimas 104 semanas dos quatro mercados, com o preço atual de cada um.
- **Melhores rotas:** o painel mostra as 3 rotas com maior margem (já descontada a tarifa) em relação ao preço da vila, para quem tem ofício ou negócio de comércio.
- **Contratos de entrega:** vilas e reinos pedem quantidades de um item (50 a 100 unidades) em 8 a 14 semanas, com prêmio de 35% do valor de mercado. Para cumprir, envie ao destino pelo menos a quantidade pedida com a ação de enviar mercadorias. Cumprir melhora a relação com o reino em 5 e dá +1 de fama. Contratos vencidos custam metade do prêmio e -2 na relação. Há no máximo 3 abertos.

### Custos e decretos de preço

- **Aluguel do jogador:** adultos que não governam a vila pagam aluguel toda semana, junto com a comida.
- **Ação "Pagar um tratamento de saúde":** recupera 25 de saúde, e o preço acompanha o dos remédios.
- **Decretos (governante):** subsidiar a comida ou os remédios (-15% no preço, custa à tesouraria por semana), e taxar artigos de luxo (+10% no preço, rende à tesouraria). Os subsídios são cancelados se a tesouraria zerar.

## Vida própria dos NPCs

Cada pessoa da vila age por conta própria, mesmo sem você:

- **Necessidades:** quem fica sem dinheiro por muitas semanas passa necessidade. Ela é ajudada por um amigo mais rico ou troca de ofício para um que paga melhor. Quem não tem amigos procura companhia e faz amizade com alguém.
- **Plano de longo prazo:** cada NPC tem um plano ligado ao objetivo de vida (riqueza, aventura, família ou estudo) que avança toda semana. Ao completar, rende um marco: expandir os negócios, voltar rico (ou arruinado) de uma expedição, ter um filho, ou escrever um tratado. Quem passa necessidade avança mais devagar.
- **Família:** quem tem o objetivo de família e está solteiro procura um cônjuge da mesma espécie.
- **Moradia e saúde:** quem fica muito tempo sem dinheiro perde a casa e só aluga outra quando junta o suficiente. Fome e falta de teto desgastam a saúde, e quem tem dinheiro paga tratamento. Doenças podem aparecer e, sem cuidado, matar.
- **Pedidos a você:** NPCs com necessidade ou perto de completar o plano pedem sua ajuda: dinheiro, sociedade em negócio, patrocínio de tratado, convite para expedição ou contribuição para um casamento. Cada pedido tem escolhas e consequências.
- **Boatos:** de vez em quando a vila comenta a situação de alguém na crônica.
- **Crises e ajuda:** quem passa fome, adoece ou está prestes a perder a casa recebe dinheiro de familiares (cônjuge, pais, filhos) ou amigos mais ricos.
- **Dívidas:** se ninguém ajuda, a pessoa pega um empréstimo (25) com alguém rico e paga aos poucos quando melhora. Quem não consegue pagar por muito tempo dá o calote e vira rival do credor. A situação aparece como "endividado".
- **Traços importam:** Lealdade alta faz o NPC ajudar com mais dinheiro e Lealdade baixa o faz recusar com frequência. Ambição alta cobra juros maiores nos empréstimos. Coragem alta escala as brigas mais rápido e Coragem baixa evita o conflito. Curiosidade alta acelera os planos de estudo e aventura.
- **Você nas disputas:** quando dois rivais estão em guerra aberta, eles pedem seu apoio: você escolhe um lado ou tenta mediar. Quando um credor cobra um devedor, você pode pagar parte da dívida, apoiar o credor ou não se meter.
- **Chegadas e partidas:** recém-chegados se estabelecem na vila quando ela tem menos de 50 moradores. Quem está sem moradia há muito tempo, sozinho e sem família, pode deixar a vila.
- **Partido nas brigas:** quando alguém perde uma briga pública, até 2 familiares ou amigos leais (Lealdade acima de 50) podem tomar seu partido e passar a rivalizar com o vencedor.
- **Troca de ofício por escolha:** de vez em quando o NPC avalia qual ofício combina mais com seus traços (Ambição pesa o salário; Coragem, Lealdade e Curiosidade favorecem ofícios como Guarda, Sacerdote ou Estudioso) e troca se a diferença valer a pena.
- **Marcos de plano com variedade:** riqueza pode render expansão, grande contrato ou prejuízo; aventura pode render expedição bem-sucedida, fracasso ou tesouro; estudo pode render um tratado ou uma escola com discípulo.
- **Intensidade do mundo:** o botão "Mundo" no topo alterna entre calmo, normal e turbulento. Calmo reduz pela metade a frequência de doenças, brigas, calotes e partidas e ajuda um pouco o dinheiro dos NPCs. Turbulento quase dobra essas frequências e drena um pouco o dinheiro. A escolha fica salva no jogo.
- **Aposentadoria e herança:** NPCs idosos (a partir de 70% da expectativa de vida da espécie) se aposentam, deixam de receber salário e passam parte dos bens e o negócio a um filho adulto, ao cônjuge ou a um discípulo. Quando um NPC morre, a herança (60% das posses e o negócio) vai para os mesmos herdeiros. Quem parte da vila aparece como "partiu da vila", e não como falecido.
- **Pessoas notáveis:** um painel mostra os 3 mais ricos, os 3 mais queridos por você e os 3 mais populares (amigos e família), com clique para abrir a ficha.
- **Convites jogáveis (duram cerca de 5 semanas):**
  - **Casamentos:** vá com presente (20), de mãos vazias ou falte.
  - **Funerais:** ajude a família (10), só compareça ou falte.
  - **Batizados:** seja padrinho (20), só compareça ou falte. Ser padrinho aumenta o afeto dos pais e da criança por você.
  - **Aniversários de idosos queridos:** leve um presente (10), visite ou falte.
  - **Julgamentos de briga:** quando a guarda multa dois rivais, você pode defender um deles (ele recupera a multa e o outro perde afeto por você) ou pedir clemência para os dois, com 50% de chance de perdoar as multas.
  - **Festa de cada estação:** contribua (15), só participe ou fique em casa. Se você for adulto e solteiro, há também a opção de se aproximar de alguém solteiro de idade parecida, o que aumenta o afeto dessa pessoa (o pedido de casamento exige afeto 50+).
- **Relatório do mundo:** um painel mostra a população, a riqueza média e mediana, a porcentagem de NPCs passando necessidade, sem moradia, endividados, doentes e aposentados, as rivalidades ativas e os acontecimentos do ano atual e do anterior (doenças, brigas, empréstimos, calotes, partidas, heranças). Quando algo foge do normal, ele sugere ajustar a intensidade do mundo.
- **Teto de população e ritmo:** os botões "População" (pequena 40, média 60, grande 90) e "Ritmo" (lento, normal, rápido) controlam quantos moradores a vila comporta e a velocidade dos nascimentos e das chegadas de forasteiros. O Relatório do mundo mostra os valores atuais e avisa quando a vila está no teto ou com menos da metade dele. As escolhas ficam salvas no jogo.
- **Rivalidades que escalam:** o rival mais rico prejudica o outro nos negócios. Depois de repetidos incidentes vira briga pública (o perdedor perde saúde e dinheiro) e, por fim, a guarda multa os dois ou eles fazem as pazes e viram amigos.
- **Histórico:** os últimos 8 acontecimentos de cada pessoa ficam na ficha, com a semana, do mais recente ao mais antigo.
- Na ficha da pessoa (quando você a conhece) aparecem **Situação** e **Plano**. Os acontecimentos aparecem na crônica quando você conhece a pessoa; os demais aparecem só às vezes.

## Status e cards de conquista

- **Área "Status"** (abaixo da ficha do personagem), com 6 abas:
  - **Habilidades:** as 4 energias (Ki, Mana, Espiritual, Vital) com nível, energia máxima, as 5 habilidades de cada uma (perícia que dá e poder de combate), e as bloqueadas com o nível que as libera.
  - **Bônus:** dano em combate, dano recebido, renda dos caminhos, sustento dos companheiros e energias máximas com o multiplicador da espécie.
  - **Passivas:** o efeito de cada uma e, nas que você ainda não tem, o progresso até desbloquear.
  - **Artefatos:** os que você tem e o que cada um faz. Os que faltam aparecem só como uma contagem.
  - **Companheiros:** bônus de dano, consumo de comida e efeitos especiais (como o Dragão).
  - **Caminhos:** bônus e poderes de cada caminho escolhido.
- **Card de conquista**, no estilo dos jogos de sobrevivência: ao ganhar uma habilidade, passiva, artefato, companheiro ou caminho, aparece um card com ícone, nome, tipo e os efeitos embaixo. Há quatro cores de raridade, e artefatos são os mais raros. Enter ou espaço passam para o próximo card, e o tempo automático pausa enquanto há card aberto.
- Os ícones são emojis sobre um fundo colorido gerado a partir do nome. Para usar imagens próprias, basta trocar a função `icon`.
- Em saves antigos, o que você já tinha não gera card: só o que for conquistado a partir de agora.

## Pessoas

- **Socializar, pedir ajuda, presentear, propor parceria, pedir em casamento, ter filhos.** Casamento aparece quando há alguém solteiro, adulto e com afeto 30 ou mais (o pedido exige afeto 50).
- **Conversar:** o diálogo depende do objetivo e das lembranças do NPC e pode revelar lugares, dicas de mercado, a opinião sobre o governo e sobre as raças.
- **Apoiar e ensinar:** patrocinar, ensinar uma técnica sua, ensinar uma energia, ou tornar a pessoa **discípulo** (afeto 40+). Discípulos prestam serviços.
- As pessoas têm visão própria sobre a sua espécie (simpatia, neutralidade, desconfiança ou hostilidade).
- Pessoas conversam entre si, brigam, fazem fofoca sobre as suas decisões e chegam e partem com o tempo.

### Órfãos e protegidos

Ação **Órfãos: adotar, apoiar e educar**.
- **Adotar um jovem órfão** (30): ele vira seu protegido (12 a 15 anos).
- **Apoiar os órfãos da vila** (40): ajuda a todos, dá fama e ânimo ao povo.
- **Fundar ou ampliar o orfanato** (150 × nível, até o nível 3): custa 5 por nível por semana e traz novos órfãos sozinho.
- **Educar o protegido selecionado** (20): mais ajuda e um foco de energia.

Quanto mais ajuda eles recebem, mais devoção sentem. Aos 18 anos aparece um evento: **convidar a servi-lo**, apoiar a carreira própria ou deixar partir. Quem tem devoção alta serve você de bom grado e rende dinheiro toda semana. Os mais fanáticos podem ter eventos de **zelo excessivo**. Protegidos não podem ser escolhidos para casamento nem filhos.

## Negócios, equipe e dinheiro

Abrir e gerir negócios, propaganda, expansão, venda, desenvolver produto, contrato com a nobreza, comprar e vender lotes de mercadorias (comida, ferramentas, luxo, remédios), contratar pessoas, dar ordens, dispensar, fundar e ampliar guilda (guilda exige fama 20).

## Grandes casas

São 6 casas, cada uma com luta, magia, técnicas, relíquias e relações próprias. Você começa conhecendo só a **Casa Valmor**. As outras são descobertas ao explorar e viajar. Novas casas podem nascer com o tempo.

| Casa | Raça | Luta | Magia | Mercado negro |
|---|---|---|---|---|
| Valmor | Humana | Esgrima Real | Selos de Ordem | não |
| Khazrim | Anã | Martelo Rúnico | Runas de Forja | não |
| Sylvaren | Élfica | Arco Lunar | Magia da Lua | não |
| Rakkar | Povo-fera | Caça em Matilha | Instinto Selvagem | sim |
| Nocthar | Mista | Lâminas Sombrias | Sombras Proibidas | sim |
| Solenn | Mista | Ordem Sagrada | Preces e Milagres | não |

Técnicas de casa: Estocada Real, Guarda Real, Martelo Rúnico, Runa de Pedra, Flecha Lunar, Névoa Lunar, Investida da Matilha, Uivo Aterrador, Lâmina Sombria, Véu de Sombras, Golpe Sagrado Maior e Bênção de Solenn. Relíquias: Espada de Valmor, Brasão Real, Martelo-Trovão, Armadura Rúnica, Arco Lunar, Manto de Prata, Presa Ancestral, Pele de Alfa, Adaga do Silêncio, Anel do Contrabando, Cálice Sagrado e Cetro da Fé.

Efeitos das relíquias que você possui (somam): mais dano, saúde por semana, fôlego por semana, ouro por semana, ou fama.

### O que fazer com uma casa (ação "Relações com as grandes casas")

| Opção | Requisito | Resultado |
|---|---|---|
| Presentear (50) | | sobe a relação |
| Duelo ritual contra o campeão | saúde 50+ | vencer dá relação e, na primeira vitória, uma relíquia |
| Pedir ensinamentos (40) | relação 35+ | aprende uma técnica da casa |
| Comprar relíquia (150) | relação 25+ | ganha uma relíquia |
| Tornar-se sócio do mercado negro | relação 20+, casa com mercado negro | renda semanal, mas aumenta o "procurado" |
| Denunciar o mercado negro | casa com mercado negro | fama e ânimo, mas a casa o odeia |
| Provocar rivalidade (60) | | piora a relação entre a casa e outra |
| **Jurar lealdade** | relação 50+ | vira **membro**: renda semanal, ganha com as vitórias da casa e perde com as derrotas; tem **missões** e **postos** |
| Contribuir com ouro (100) | ser membro | fortalece a casa |

**Missões e postos da casa:** a cada tantas semanas a casa pede um serviço (caçar uma ameaça, escoltar um comboio ou investigar uma casa rival). Cada missão sobe seu posto (Recruta, Soldado, Capitão, Braço-direito). A cada 3 missões você ganha uma técnica da casa; a cada 6, uma relíquia.

## Mundo que cresce sozinho

Mesmo sem ações suas, o mundo muda e tudo aparece no painel **Mundo e metas** (Crônica do mundo, Grandes casas, Era do mundo).

- **Grandes casas:** a cada 12 semanas acontece algo entre as casas: aliança, guerra, casamento, escândalo de mercado negro ou **golpe de estado** (uma casa forte toma o reino da casa governante, marcada com 👑). Se você for o rei, aparece um evento de golpe (lutar, negociar ou fugir).
- **Gerações:** a cada 52 semanas as casas passam de geração e podem desenvolver **técnicas e relíquias novas**. Uma casa muito poderosa pode se **dividir** e gerar uma casa nova (até 9 casas).
- **Reinos:** os reinos fazem guerra entre si e tomam vilas uns dos outros. De vez em quando uma revolta funda um **reino novo**.
- **Mestres locais:** moradores abrem escolas e viram mestres, gerando rumores.
- **Aldeburgo:** prospera (novas vagas e moradores) quando o povo está contente e encolhe quando está descontente.
- **Masmorras novas** aparecem com o tempo.
- **Eras** (a cada 104 semanas, em ciclo):

| Era | Efeito |
|---|---|
| Paz | o ânimo do povo cresce e as guerras diminuem |
| Expansão | chegam mais moradores e surgem novas masmorras |
| Guerra | reinos e casas lutam mais |
| Magia | magias e técnicas ficam 10% mais fortes |

### Política, raças e reinos

- O **ânimo do povo** reage a impostos, leis e guerras. Ânimo muito baixo causa emigração e revolta.
- **Raças:** existe uma matriz de afinidade, uma tensão racial e um respeito por raça. Isso muda o afeto dos NPCs por você, as chances em vagas e eventos. A ação **Promover convivência entre raças** (fama 8+) reduz a tensão.
- **Reinos:** cada reino conhecido tem relação com você. **Diplomacia** (30) sobe a relação e pode virar **aliança** (relação 60+), que rende comércio. Relação ruim leva a ameaça e **guerra**.
- **Viajar** (a lugares descobertos): comerciar, ouvir rumores, estudar com mestres locais ou convidar alguém a morar em Aldeburgo. Pode haver perigo na estrada.
- **Mudar-se para outro reino ou vila** (40): você vai com família e equipe, e cada cidade guarda as próprias pessoas e vagas. Títulos e cargos ficam para trás.
- **Explorar além do mapa:** expedição de 3 etapas com eventos (trilha bloqueada, acampamento, criatura, ruínas, tempestade, eremita) e uma descoberta no fim.

### Eventos aleatórios (exemplos)

Mercador ambulante, briga na taverna, festival, órfão pedindo ajuda, boato sobre você, duelista rival, bruxa da floresta, eclipse, mapa de tesouro, bardo e inspeção do senhor. Além das crises que crescem com o seu poder (invasão, epidemia, cisma entre raças, ultimato de um reino).

### Metas

O jogo sempre mantém 2 metas ativas (fama, dinheiro, lugares descobertos, aliados, população, afeto, vitórias, ânimo do povo). Cumprir uma paga recompensa e gera uma meta maior, sem fim.

## Masmorras

Descubra masmorras explorando, viajando, ouvindo o bardo ou seguindo um mapa de tesouro. A ação **Explorar uma masmorra** (25 de fôlego, 50 de saúde) leva você por 4 a 6 andares:
- monstros (combate), armadilhas (minigame para desarmar), enigmas (minigame), baús (podem ser iscas), salas de descanso;
- no último andar há um **chefe**.
- **Recuar** a qualquer andar mantém o saque.
- Vencer o chefe dá fama, saque maior e uma **magia nova**.

## Instituições (carreira de energia)

Categoria **Instituição**. Para **fundar** uma (200, conhecimento 15) você precisa da energia no **nível 3**. Cada energia tem a sua: **Dojo** (Ki), **Torre da Magia** (Mana), **Templo** (Espiritual) e **Círculo da Natureza** (Vital).

| Ação | O que faz |
|---|---|
| Ensinar alunos | renda, fama e discípulos; técnicas suas rendem mais |
| Desenvolver artefato, poção ou manual | minigame; depois **vender**, **guardar em segredo** (renda e influência) ou **divulgar** ao povo (fama e afeto) |
| Desafiar uma instituição rival | combate contra o mestre rival; vencer fecha o rival, dá fama e alunos |
| Ampliar a instituição | mais alunos, renda e influência (até o nível 4) |

A influência da instituição conta no poder político: dojo (militar), torre (acadêmica), templo (religiosa) e círculo (econômica).

## Torre dos Magos

Ação **Torre dos Magos: contratar magos** (Poder), disponível com fama 15 ou Mana nível 1.
- **Contrato da corte** (80 + 10 por semana, até 3): influência acadêmica e magos mais fortes na guerra, com um mago extra no início de cada guerra.
- **Mago pessoal** (100 + 8 por semana, até 2): luta ao seu lado em todo combate, com o elemento dele.
- Quem tem a sua própria Torre da Magia paga 30% menos. Sem dinheiro, os magos vão embora.

## Poder político e o reino

| Ação | Requisito |
|---|---|
| Pleitear título de nobreza | fama aproximada de metade do exigido |
| Disputar cargo político | fama aproximada de metade do exigido |
| Fazer lobby | cargo 1+, título 1+ ou ser o senhor |
| Propor lei | ser o senhor ou ter cargo 2+ |
| Decretar uma medida | ser o senhor ou ter cargo 3+ |
| Enviar embaixada | ser o senhor ou ter cargo 3+ |
| Dar um golpe de Estado (na vila) | cargo 2+ ou título 2+ |
| **Golpe contra o rei** | ser o senhor da vila, fama 40+, 300 de dinheiro |

Títulos: Plebeu, Cavaleiro, Barão, Conde, Duque. Cargos: Sem cargo, Conselheiro da Vila, Magistrado, Governador da Vila, Chanceler do Reino.

### Golpe contra o rei

Se o golpe **falhar, você morre** (fim de jogo). Se vencer, você governa o reino: aparece o painel **Reino** com ouro, comida, terras, impostos e 12 regiões que podem ser desenvolvidas ou fortificadas.

### Guerra em hexágonos

Ação **Declarar guerra a um reino** (custa 100 de ouro do reino). Abre um mapa de 37 hexágonos com terrenos (planície, floresta, montanha, pântano). Sua capital fica à esquerda e a inimiga à direita (★).

**Como jogar:** escolha o tipo de tropa e a raça, clique num hexágono seu vazio para recrutar, clique num exército seu e depois num hexágono vizinho para dar a ordem. As ordens rodam ao avançar a semana. Exércitos gastam ouro e comida (sem comida eles enfraquecem). Tome a capital inimiga para vencer (despojos e regiões); se a sua capital cair, você é deposto.

| Tropa | Custo | Vantagem |
|---|---|---|
| Lanceiros | 20 | vencem cavalaria |
| Espadachins | 25 | vencem lanceiros e arqueiros |
| Arqueiros | 25 | vencem lanceiros, magos e clérigos |
| Cavalaria | 40 | vence arqueiros e magos (fraca em floresta e montanha) |
| Magos | 45 | vencem espadachins, lanceiros e guerreiros Ki |
| Guerreiros Ki | 40 | vencem magos e arqueiros |
| Clérigos | 35 | vencem feras; curam |
| Feras | 30 | vencem arqueiros e clérigos |

**Raças e terrenos:** humano rende mais na planície, elfo na floresta, anão na montanha, povo-fera no pântano (+25%). Floresta e montanha dão bônus de defesa. Elfos são melhores arqueiros, anões melhores infantes, povo-fera melhores cavaleiros e feras.

**O que aumenta a força das tropas:** nível das energias (Ki para guerreiros, Mana para magos, Espiritual para clérigos, Vital para feras), arma equipada compatível, profissão (Ferreiro, Mestre de Armas, Guarda), relíquias e magos contratados da corte.

## Submundo e mercado negro

O submundo se desbloqueia quando você abre uma taverna, vira mercenário, fica procurado ou tem influência no submundo. Inclui chantagem, contrabando, contrato de servidão, libertar servos, comprar animal ou artefato raro, redes criminosas e suborno. Algumas grandes casas (Rakkar, Nocthar) fazem parte do mercado negro e você pode se tornar sócio delas.

## Eventos mundiais e guerra

Às vezes o mundo muda sozinho: uma **Guerra**, uma **Epidemia**, uma **Grande Fome** ou uma **Horda de monstros** começa e dura algumas semanas. Cada evento afeta o país onde você mora (Aldeburgo ou o reino do lugar onde vive) e muda sua vida conforme sua **profissão**, a **lei** e a **cultura** do país. Uma guerra também pode nascer de um ultimato recusado, pelo sistema de reinos que já existia. Quem governa Aldeburgo ou reina decide em vez de ser convocado.

### Convocação por profissão

- **Combatentes** (Guarda, Guarda Real, Mago, Mago da Corte, Artista Marcial, Mestre de Armas) são convocados ao front.
- **Apoio** (Ferreiro, Curandeiro, Sacerdote, Mensageiro) é chamado à retaguarda, com ações próprias.
- **Mercenários** recebem um contrato: soldo dobrado, mas sem honras da pátria.
- **Civis** sofrem requisições e imposto de guerra, e podem fornecer suprimentos, doar ou se alistar como voluntários.
- Menores de 18 anos não são convocados. Em tempos de convocação obrigatória, quem está desempregado é recrutado.
- Nas calamidades, curandeiros, guardas, agricultores e outros são chamados conforme o caso, com ações próprias (tratar doentes, defender a muralha, escoltar comida).

### Aceitar ou recusar: depende do país

| País | Convocação | Quem recusa |
|---|---|---|
| Reino humano | obrigatória | **crime de deserção**: vira foragido, pode ser preso e fica marcado como Desertor |
| Clã anão | obrigatória | é riscado do clã: perde fama e respeito e vira **Sem-Clã** |
| Bosque élfico | voluntária | sem crime, mas perde o respeito do povo |
| Clã de garras | obrigatória | **desafio de honra** contra o campeão do clã, ou **exílio** |
| Aldeburgo | pela lei (padrão obrigatória) | multa e registro como procurado; se a convocação for voluntária, só perde o respeito |

A lei de Aldeburgo pode ser mudada na ação de propor leis: **convocação de guerra obrigatória** ou **voluntária**. Em países humanos também há a opção de pagar um substituto. Quem mora fora da sua espécie pode alegar ser estrangeiro, com chance de dar certo. Capturado por desertar, o personagem fica preso por algumas semanas e só tem ações de prisão (cumprir pena, subornar, tentar fugir).

### Rotina em campanha

Enquanto está alistado, o personagem **só vê ações de guerra**: batalha campal, patrulha, dormir junto à fogueira, saquear vila inimiga, emboscar comboio, assaltar fortaleza (Cabo), comandar companhia (Sargento), missão do comandante (Soldado), treino com a tropa e desertar. Cada profissão de apoio ou magia tem sua ação (forjar armas, tratar feridos, abençoar a tropa, levar mensagens, barragem arcana). O soldo cobre a vida na caserna. A guerra termina por prazo, por vitória decisiva ou por paz.

### Honra, desonra e carreira

- Cada ação dá **mérito**, **honra** ou **desonra**. Mérito leva a sete **patentes**, com nomes próprios de cada cultura (por exemplo, Recruta a Comandante entre humanos, Aprendiz de Escudo a Marechal do Clã entre anões).
- Métodos desonrosos (queimar vilas, executar prisioneiros, fugir da batalha, usar técnicas desonrosas) rendem butim ou avanço, mas custam fama. A desonra pesa mais entre elfos e anões que entre humanos e povo-fera.
- As ações também mudam o placar da guerra: o fim dela (vitória, derrota ou paz) altera o ânimo do mundo, a relação com o reino inimigo e pode custar tributo.
- Ao fim de uma guerra há uma **cerimônia**: o veterano pode seguir carreira militar como oficial (muda de ofício), voltar à vida civil ou pedir o título de **Cavaleiro**, se tiver honra suficiente.

### Recompensas

- **Medalhas** (itens): Bravura, Cicatriz de Guerra, Ordem do Mérito, Cruz da Misericórdia, Honra do Cerco e a honraria patriótica de cada país.
- **Honras** (status): Herói de Guerra, Protetor do Povo, Veterano de Guerra e o infame Carniceiro de Guerra.
- **Pergaminhos de guerra**: ensinam habilidades e passivas exclusivas. Eles **só caem durante guerras** (em vitórias, missões, promoções e no fim da guerra). Quem age com honra tende a receber habilidades patrióticas; quem age sem, desonrosas.

### Habilidades exclusivas de guerra

São 14 habilidades e 5 passivas, de Comum a Lendário. Todas causam **dano muito alto contra humanos** e pouco contra feras. As desonrosas (Facada pelas Costas, Lâmina Envenenada, Fogo Grego, Escudo Humano, Degola no Escuro, Terra Arrasada...) geram desonra ao serem usadas contra humanos. As patrióticas (Brado da Pátria, Muralha de Escudos, Carga Heroica, **Raio da Pátria** para paladinos, Juramento de Sangue...) rendem honra em campanha. Algumas só caem para a classe certa (magos, lutadores, paladinos). A lista completa, com raridade e como obter, está nas tabelas mais abaixo. A aba **Guerra** do Status mostra sua carreira, medalhas e habilidades.

## Classe Metamorfo

O Metamorfo é a classe da **evolução biológica, da adaptação e da experimentação**. Ele não só ganha formas mais fortes: descobre criaturas, estuda suas características, desenvolve linhagens e combina espécies. Dois Metamorfos podem terminar a campanha com repertórios completamente diferentes. É uma classe de fim de jogo, com um preço: quanto mais tempo passa como besta, menos humano permanece.

### Como desbloquear

Leve a **Energia Espiritual** e a **Energia Vital** ao nível máximo (5). Antes disso, um quadro na tela principal (**Caminho do Metamorfo**) mostra o seu nível nas duas energias e o que falta: treino, conhecimento ou uma **fonte** da energia (os níveis 4 e 5 exigem uma fonte, como um despertar). Quando os requisitos são cumpridos, a ação **Despertar o Metamorfo** (categoria Metamorfo) aparece, e o **Chamado da Besta** também é oferecido sozinho ao passar a semana; se recusar, ele volta depois de 20 semanas e a ação continua disponível. Há duas abas no Status (**Metamorfo** e **Catálogo**) e um quadro de feralização na tela principal.

### Níveis da classe

A experiência vem de aprender e devorar formas, de semanas e de golpes em forma animal, de fusões e de descobertas. Cada nível libera uma modalidade e dá **2 pontos de especialização**:

| Nível | Nome | Libera |
|---|---|---|
| 1 | Aprendiz da Pele | Transformação **parcial** (uma parte do corpo) |
| 2 | Mudador | Transformação **híbrida** (corpo de uma espécie com enxertos de outras) |
| 3 | Besta-Pensante | Transformação **completa** |
| 4 | Senhor das Formas | **Quimeras** (até 3 partes de espécies diferentes) |
| 5 | Primeiro Metamorfo | **Fusão** de espécimes e **Quimeras Lendárias** (até 5 partes) |

### Como adquirir espécimes

Existem seis caminhos, cada um com custos e dificuldades próprios. **A aquisição não é automática para todas as criaturas.**

1. **Derrotar**: ensina a forma (domínio 1), registra a espécie e guarda uma carcaça (até 3 por espécie). Em espécies comuns isso basta. Em espécies de **estudo** e **raras** o espécime nem sempre serve: a chance depende do habitat, da estação e do nível de classe. Quando falha, o combate rende uma **amostra**.
2. **Devorar** uma carcaça (ação *Devorar carcaça*): sobe o domínio de uma forma conhecida. Em espécie desconhecida segue as mesmas regras de condição.
3. **Mercado negro** (ação própria, exige contato com o submundo): vende animais para matar e devorar. Preço e influência exigida crescem com a raridade, há risco de fraude e sua fama de procurado aumenta. Espécies que só nascem de fusão não são vendidas.
4. **Vínculo afetivo**: companheiros ganham vínculo a cada semana, e mais ainda na ação *Passar tempo com um companheiro*. Com vínculo 10 você aprende a forma do animal (domínio 2) e com 25 a domina, sem matá-lo.
5. **Eventos especiais**: ao explorar, avistar uma **criatura rara** abre um encontro. Vencer garante o espécime; observar de longe rende amostras (exige sentidos aguçados). Há também **lendas**, encontros únicos de evolução.
6. **Exploração**: a ação *Explorar em busca de espécimes* e a exploração comum da mata revelam espécies presentes no habitat, em forma de carcaças, vestígios ou formas novas.

**Estudar amostras**: acumular 3 amostras (espécies de estudo) ou 5 (raras) permite estudá-las e aprender a forma sem depender de sorte.

### Catálogo biológico

Cada espécie registrada tem uma ficha com: classificação, raridade, origem (como você a obteve e onde ela vive naturalmente), habitat, atributos, habilidades, passivas, características físicas e especiais, movimentação, sentidos, comportamento natural, ecologia (reprodução, presas, predadores e variações regionais), vantagens e desvantagens ambientais, linhagem evolutiva, potencial de evolução (o que falta), compatibilidade com outras famílias e as transformações já liberadas. Espécimes sem forma e espécies ainda não encontradas também aparecem.

### Modalidades de transformação

- **Parcial**: transforma só uma parte (por exemplo, *Garras de Lobo* transforma só as mãos). Dá os status da parte e custa pouca feralização. Habilidades parciais também podem ser usadas **sem estar transformado**, de forma improvisada: custam 40% mais e rendem 15% menos.
- **Híbrida**: 65% dos status do corpo da espécie, suas habilidades parciais e até 1 a 3 **enxertos** de características de outras espécies (com domínio 2 ou mais). O corpo só comporta uma estrutura por espaço, então só se enxerta o que a espécie base não tem (por exemplo, asas de dragão num corpo de lobo).
- **Completa**: todos os status da forma e a **habilidade exclusiva da forma completa**, como o *Sopro do Dragão*, que só funciona com o corpo inteiro de dragão. Cada forma altera também a exploração (veja abaixo).
- **Quimera**: partes de espécies diferentes ao mesmo tempo, montadas fora de combate e guardadas (até 4, híbridos incluídos) para reaplicar em combate.

Em combate, o botão **Transformação** abre um menu (abrir o menu não gasta turno; transformar-se gasta). As habilidades aparecem agrupadas por espécie, e as derivadas de sinergias, de instinto e de especialização têm grupos próprios.

### Evolução das espécies

Cada espécie tem uma **linhagem** com estágios (nem todas têm o mesmo número: do Morcego, com 1 evolução, ao Dragão, com 3). A evolução depende de **experiência com a espécie** (turnos em combate, transformações, semanas, habilidades, abates), **domínio**, **habitats explorados**, **alimentação** (carcaças devoradas), **eventos mundiais vividos**, **artefatos** e **desafios**. Use a ação *Evoluir uma espécie*.

- **Ramos alternativos**: vários estágios têm mais de um caminho (por exemplo, Lobo-Sombrio, Lobo-de-Gelo ou Lobo-Feroz). A experiência acumula **afinidades** (predador, resistência, velocidade, elemental, sensorial, defensiva) conforme como você usa a espécie, e o jogo sugere o ramo que ela favorece. Quando há mais de um viável, você decide.
- **Evoluções lendárias**: só 6 das 23 espécies têm um estágio lendário, e ele exige um **encontro com uma lenda** em habitat e estação específicos, só nas áreas profundas, mais domínio 3, nível 5 e muita experiência:

- **Fenrir, o Lobo Ancestral**: Terras geladas, no inverno; evolução lendária de Lobo.
- **O Urso Ancestral**: Montanha; evolução lendária de Urso.
- **O Tigre Primordial**: Floresta; evolução lendária de Tigre.
- **O Roc**: Montanha, no verão; evolução lendária de Águia.
- **A Fênix Eterna**: Deserto, no verão; evolução lendária de Fênix.
- **O Dragão Ancestral**: Subsolo; evolução lendária de Dragão.

### Herança genética

Combinar características não soma tudo. Cada característica (gene) pertence a um espaço do corpo (garras, cabeça, pele, asas, cauda, pernas, **olhos** e **órgãos**) e tem etiquetas (voo, defesa, regeneração, sentido, velocidade, resistência elemental...). O resultado considera:

- **Compatibilidade entre famílias** (mamíferos, aves, répteis, aracnídeos, constructos, dracônicos, místicos e quimeras naturais). Algumas combinam (ave e mamífero; dracônico e constructo) e outras conflitam (constructo e mamífero; aracnídeo e ave).
- **Estabilidade** (0 a 100): cai com mais espécies, mais características e conflitos; sobe com afinidades e sinergias. Abaixo de 60, a forma rende 20% menos; abaixo de 40, **convulsiona** em combate (dano e feralização).
- **Custo de manutenção**: híbridos e quimeras gastam energia a cada turno e a cada semana; sem energia a forma se desfaz. Quanto mais complexa a combinação, maior o custo.
- **Bônus reduzidos**: a combinação nunca soma tudo; cada característica extra rende um pouco menos, e uma quimera complexa não supera automaticamente as formas individuais.
- **Descoberta**: a estabilidade e as sinergias de uma combinação só ficam conhecidas **depois de testá-la**.

**Herança de habilidades**: certas combinações geram sinergias, com passivas e, em alguns casos, uma habilidade derivada (sempre mais fraca que as das espécies de origem). As sinergias exigem características de espécies diferentes:

| Sinergia | Etiquetas | Efeito | Habilidade derivada |
|---|---|---|---|
| Carne Reforçada | regen + defesa | +1 recuperação por turno, +4% resistência | Regeneração Blindada |
| Predador Veloz | sentido + velocidade | +5% esquiva, +3% dano | Golpe Visado |
| Fúria Elemental | res_elem + fogo | +10% fogo, +3% resistência | Chama Resistente |
| Rapina Aérea | voo + ofensa | +4% dano, +3% esquiva | Rapina Aérea |
| Olhar do Alto | voo + sentido | +8% precisão à distância, +3% furtividade | — |
| Estrutura Defensiva | res_elem + res_fis | +10% resistência | Muralha de Escamas |
| Picada Veloz | veneno + velocidade | +4% dano, +2% esquiva | — |
| Couraça Anfíbia | aquatico + defesa | +5% resistência, +1 recuperação por turno | — |

### Fusão de espécimes e quimeras

No nível 5, a ação *Fundir espécimes* une duas formas com domínio 2 ou mais (custa 30 de energia, mais para espécies raras, e aumenta a feralização). Receitas conhecidas:

- Urso + Águia = **Grifo**
- Serpente + Morcego = **Wyvern**
- Cervo + Coruja = **Unicórnio**
- Águia + Raposa = **Fênix**
- Wyvern + Fênix = **Dragão**

Algumas receitas ficam **escondidas** e são descobertas por experimentação: Serpente + Golem revela o Basilisco; Tigre + Wyvern, a Mantícora; Cervo + Águia, o Hipogrifo. Cada espécie nascida de fusão tem nome próprio, aparência, habilidades, passivas e linhagem. Qualquer outra dupla gera uma **forma única** (por exemplo, Lobo-Tigre), com status somados e reduzidos a 65%, a melhor parte de cada espaço e as habilidades das duas espécies.

Uma quimera com **3 partes de 3 espécies diferentes** é **Lendária** e ganha um bônus. Combinações livres geram uma quimera própria; algumas receitas dão nome, bônus maior e uma habilidade exclusiva:

- **Colosso Alado** (asas de Dragão, garras de Tigre, pele de Golem): +8% dano, +10% resistência, +4% esquiva, e a habilidade **Queda do Colosso**.
- **Quimera Clássica** (cabeça de Tigre, pernas de Cervo, cauda de Serpente): +8% dano, +6% esquiva, +4% resistência, e a habilidade **Tríplice Ataque**.
- **Besta da Noite** (asas de Morcego, cabeça de Coruja, pernas de Aranha): +10% esquiva, +10% furtividade, +4% dano, e a habilidade **Emboscada Noturna**.
- **Fera Celeste** (asas de Águia, cabeça de Unicórnio, cauda de Fênix): +8% precisão à distância, +2 recuperação por turno, +6% fogo, e a habilidade **Chama Celeste**.

### Especialização

Três caminhos, sem exclusão: pontos vêm de níveis de classe e de evoluções, e você pode investir em todas as árvores. O **foco** (escolhido no nível 2) deixa os nós da árvore 1 ponto mais baratos.

**🐾 Predador**: Caça, perseguição e ataques especializados.

| Nó | Custo | Nível | Efeito |
|---|---|---|---|
| Faro de Presa | 1 | 1 | +6% dano contra feras, +2% dano |
| Perseguição | 1 | 2 | +3% esquiva · habilidade **Perseguição** |
| Técnica de Caça | 2 | 3 | +3% dano · habilidade **Golpe de Caçador** |
| Marca da Presa | 2 | 4 | habilidade **Marca da Presa** |
| Predador Alfa | 3 | 5 | +6% dano, +6% dano contra humanos, +6% dano contra feras |

**🛡️ Guardião**: Defesa, resistência e proteção.

| Nó | Custo | Nível | Efeito |
|---|---|---|---|
| Pele Reforçada | 1 | 1 | +5% resistência |
| Postura Protetora | 1 | 2 | habilidade **Postura Protetora** |
| Instinto Protetor | 2 | 3 | +4% resistência, +1 recuperação por turno |
| Interposição | 2 | 4 | habilidade **Interposição** |
| Bastião Vivo | 3 | 5 | +8% resistência, +1 recuperação por turno |

**🧬 Quimérico**: Combinações, híbridos e quimeras complexas.

| Nó | Custo | Nível | Efeito |
|---|---|---|---|
| Afinidade Genética | 1 | 1 | Melhora a estabilidade das combinações. |
| Sutura Rápida | 1 | 2 | Reduz o custo de manter formas complexas. |
| Sinergia Ampliada | 2 | 3 | As sinergias rendem 50% mais. |
| Gene Raro | 2 | 4 | Permite mais uma característica em híbridos e quimeras. |
| Mestre das Quimeras | 3 | 5 | habilidade **Surto Quimérico** |

### Instinto bestial

O jogo separa dois contadores por espécie:

- **Familiaridade** (experiência geral): cresce com o tempo na forma. Desperta **instintos** (passivas especiais, em 20 e 60) e **reduz a feralização**.
- **Domínio** (uso das habilidades da espécie): aumenta o poder e reduz o custo das habilidades e, com 30 usos, libera a **técnica exclusiva** da espécie.

Usar muito o lobo desenvolve sentidos de caça; usar muito a águia aprimora a percepção e a movimentação aérea.

### Ecologia

As criaturas vivem em 8 habitats e têm população própria em cada um. A estação do ano (primavera, verão, outono, inverno) muda quem está presente: o urso hiberna, a fênix só aparece no verão.

| Habitat | Áreas profundas exigem | Segredos |
|---|---|---|
| Floresta | sentidos, escalada | clareiras antigas e ninhos escondidos |
| Montanha | voo, escalada | picos e ninhos inacessíveis por terra |
| Planície | veloz, sentidos | rastros distantes e tocas de caça |
| Pântano e rios | aquatico | cavernas e tesouros submersos |
| Subsolo | subterraneo, pequeno | túneis estreitos e câmaras fechadas |
| Terras geladas | resistente, sentidos | grutas de gelo e rastros sob a neve |
| Deserto | resistente, subterraneo | oásis ocultos e ruínas enterradas |
| Ruínas arcanas | sentidos, voo | câmaras de mana e relíquias antigas |

Caçar demais tem consequências: a espécie **desaparece temporariamente**; **predadores sem presas passam fome e atacam povoados**; **presas sem predadores viram praga** e destroem plantações. Eventos mundiais mexem na ecologia (uma Horda multiplica predadores). Use a ação *Observar a ecologia*.

### Exploração

A ação *Explorar em busca de espécimes* leva você a um habitat. Em forma humana você só alcança a **superfície**. Formas com as capacidades certas abrem as **áreas profundas** (mais ouro, segredos, espécies raras e lendas): **voo** (águia, dragão, morcego), **natação** (crocodilo), **escavação** (toupeira, golem), **escalada** (aranha), **sentidos** (lobo, coruja, tigre), **veloz** (cervo, hipogrifo) e **resistente** (urso, golem, escorpião). Combinações também valem: asas de águia em um corpo de lobo dão voo. Em combate, o ambiente dá vantagens e desvantagens a cada forma (o crocodilo rende mais no pântano).

### Feralização

A feralização vai de 0 a 100. Sobe a cada semana e a cada turno em forma de besta, e o ritmo **varia conforme a espécie** (predadores e dracônicos mais, aves e constructos menos), com o **tempo contínuo na mesma forma** (alternar formas e voltar ao normal ajuda) e com a familiaridade. Cai sozinha em forma humana e cai muito com *Meditar para domar a besta*. Faixas: Humano (0), Instinto (25), Besta (50), Quase fera (75) e Feral (100).

- **Completa**: não conversa, não trabalha e não usa lojas humanas.
- **Híbrida** com feralização 40: as lojas recusam; com 50, não conversa mais.
- **Em forma humana**: com 75, sem conversas, trabalho e vida social; com 90, nem lojas.
- Como besta (híbrida ou completa) as pessoas passam a temer você e a relação com elas cai por semana. Lutar como besta numa guerra conta como **desonra**.
- Com feralização 50 ou mais, a **espécie assume o comportamento**: o predador sente o chamado da caça, a presa entra em pânico, o dracônico cede à ganância e a ave quer voar sem rumo. Você pode resistir (energia) ou ceder (consequências). Constructos não têm instinto.
- Com feralização alta, a besta pode **assumir o corpo sozinha**. Em **100** você perde o controle por 4 semanas e só resta vagar pela mata. Ao voltar, perde 30% do ouro, fama e a confiança de várias pessoas, e a feralização cai para 55.

### Formas de animais

Cada forma tem status próprios, partes (incluindo olhos e órgãos), 3 habilidades únicas (2 parciais e 1 exclusiva da forma completa), 2 passivas, 2 instintos e 1 técnica exclusiva. Os animais já existentes no jogo dão forma pelo nome.

| Forma | Raridade | Aquisição | Habitat | Status (completa) | Capacidades | Linhagem |
|---|---|---|---|---|---|---|
| 🐺 **Lobo** | Comum | derrotar ensina | Floresta, Terras geladas, Montanha | +12% dano, +6% esquiva, +5% dano contra feras | sentidos, veloz | Lobo Alfa → Lobo-Sombrio / Lobo-de-Gelo / Lobo-Feroz → Fenrir |
| 🐗 **Javali** | Comum | derrotar ensina | Floresta, Planície | +14% resistência, +8% dano | resistente | Javali Furioso → Javali-Colosso / Javali de Guerra |
| 🐻 **Urso** | Incomum | derrotar ensina | Floresta, Montanha, Terras geladas | +12% dano, +12% resistência | resistente | Urso Veterano → Urso de Guarda / Urso Devastador → Urso Ancestral |
| 🦊 **Raposa** | Comum | derrotar ensina | Floresta, Planície, Deserto | +10% esquiva, +8% fogo | furtivo, pequeno | Raposa Astuta → Raposa-Espírito / Raposa de Fogo Branco |
| 🦌 **Cervo** | Comum | derrotar ensina | Floresta, Planície, Ruínas arcanas | +8% esquiva, +6% resistência, +2 recuperação por turno | veloz, sentidos | Cervo Real → Cervo-Aurora / Cervo Veloz |
| 🦉 **Coruja** | Incomum | derrotar ensina | Floresta, Ruínas arcanas, Montanha | +10% precisão à distância, +10% furtividade, +5% esquiva | voo, sentidos, furtivo | Coruja Sábia → Coruja-Rúnica / Coruja Caçadora |
| 🦇 **Morcego** | Comum | derrotar ensina | Subsolo, Floresta | +10% esquiva, +8% furtividade | voo, pequeno, sentidos, furtivo | Morcego Sanguessuga |
| 🐍 **Serpente** | Comum | derrotar ensina | Floresta, Planície, Deserto, Pântano e rios | +6% esquiva, +8% dano | furtivo, pequeno | Víbora Maior → Naja Real / Serpente de Pedra |
| 🕷️ **Aranha** | Incomum | derrotar ensina | Subsolo, Floresta | +8% esquiva, +8% dano, +4% furtividade | pequeno, escalada, furtivo | Aranha Tecelã → Viúva Negra / Aranha-Sombra |
| 🐯 **Tigre** | Incomum | derrotar ensina | Floresta, Planície | +18% dano, +6% esquiva | veloz, sentidos, furtivo | Predador Aprimorado → Rei dos Felinos / Tigre-Fantasma → Tigre Primordial |
| 🦅 **Águia** | Incomum | derrotar ensina | Montanha, Planície | +12% precisão à distância, +8% esquiva | voo, sentidos | Águia Real Adulta → Águia-Tempestade / Águia Caçadora → Roc |
| 🦁 **Grifo** | Raro | estudo de amostras | Montanha | +16% dano, +10% resistência, +6% esquiva | voo, resistente, sentidos | Grifo Real → Grifo de Guerra / Grifo Guardião |
| 🦄 **Unicórnio** | Raro | estudo de amostras | Ruínas arcanas, Floresta | +10% resistência, +4 recuperação por turno, +4% esquiva | veloz, sentidos | Unicórnio Radiante |
| 🗿 **Golem** | Raro | derrotar ensina | Ruínas arcanas, Montanha, Subsolo | +20% resistência, +10% dano | resistente, subterraneo | Golem Reforçado → Golem de Ferro / Golem de Guerra |
| 🦎 **Wyvern** | Épico | estudo de amostras | Montanha, Ruínas arcanas, Pântano e rios | +16% dano, +6% esquiva, +6% resistência | voo, resistente | Wyvern Adulta → Wyvern Venenosa / Wyvern de Tempestade |
| 🔥 **Fênix** | Épico | condições e amostras | Ruínas arcanas, Deserto | +20% fogo, +5 recuperação por turno, +6% resistência | voo, resistente | Fênix Radiante → Fênix Eterna |
| 🐲 **Dragão** | Lendário | condições e amostras | Montanha, Subsolo, Ruínas arcanas | +22% dano, +16% resistência, +20% fogo | voo, resistente | Dragão Adulto → Dragão Rubro / Dragão de Ferro → Dragão Ancestral |
| 🐊 **Crocodilo** | Incomum | derrotar ensina | Pântano e rios | +14% resistência, +10% dano | aquatico, resistente | Crocodilo Anciano → Dracossauro / Jacaré Blindado |
| 🦡 **Toupeira** | Comum | derrotar ensina | Subsolo | +10% resistência, +6% esquiva | subterraneo, pequeno | Toupeira Escavadora |
| 🦂 **Escorpião** | Incomum | derrotar ensina | Deserto | +14% dano, +8% resistência | resistente, pequeno | Escorpião Real → Escorpião-Rei / Escorpião de Obsidiana |
| 🐉 **Basilisco** | Épico | condições e amostras | Subsolo, Ruínas arcanas | +14% dano, +12% resistência, +4% esquiva | resistente, sentidos | Basilisco Primevo |
| 🐆 **Mantícora** | Épico | condições e amostras | Deserto, Montanha | +20% dano, +6% esquiva, +6% resistência | voo, sentidos | Mantícora Sanguinária |
| 🐴 **Hipogrifo** | Raro | estudo de amostras | Planície, Montanha | +10% esquiva, +10% dano, +6% precisão à distância | voo, veloz | Hipogrifo Nobre |

| Forma | Parciais | Completa | Instintos | Técnica exclusiva (domínio 30) | Passivas |
|---|---|---|---|---|---|
| 🐺 Lobo | Garras de Lobo, Mordida Dilacerante | **Uivo da Alcateia** | Sentidos de Caça, Fôlego de Matilha | Cerco da Matilha | Faro de Lobo · Olfato Lupino |
| 🐗 Javali | Presas de Javali, Couro Grosso | **Investida Selvagem** | Couro Calejado, Fúria Cega | Investida Devastadora | Couro Duro · Estômago de Ferro |
| 🐻 Urso | Patada de Urso, Pelagem Espessa | **Abraço Esmagador** | Gordura Armazenada, Força Descomunal | Rugido do Urso | Vigor de Urso · Hibernação |
| 🦊 Raposa | Rabo Flamejante, Truque da Raposa | **Fogo-Fátuo** | Passos Leves, Faro de Fogo | Dança das Mil Caudas | Astúcia · Sorte de Raposa |
| 🦌 Cervo | Chifrada, Salto do Cervo | **Brilho de Cristal** | Passo Leve, Coração da Floresta | Galope do Vento | Passo Leve · Frescor da Floresta |
| 🦉 Coruja | Rajada de Penas, Visão Noturna | **Voo Arcano** | Visão Noturna, Sentido Arcano | Julgamento da Coruja | Silêncio · Sabedoria da Coruja |
| 🦇 Morcego | Guincho Sônico, Mordida Vampírica | **Nuvem de Morcegos** | Sonar Afiado, Escuridão Aliada | Chuva de Guinchos | Eco · Sangue Frio |
| 🐍 Serpente | Presas Venenosas, Constrição | **Bote da Víbora** | Calor Sentido, Veneno Refinado | Bote Mortal | Pele de Escamas · Imunidade |
| 🕷️ Aranha | Picada Paralisante, Teia | **Armadilha de Seda** | Teia Sensível, Veneno Paralisante | Teia Mortal | Oito Olhos · Teia Fina |
| 🐯 Tigre | Garras de Tigre, Salto do Predador | **Rugido do Tigre** | Instinto Predador, Passo de Sombra | Salto Mortal | Instinto de Caçador · Presença Felina |
| 🦅 Águia | Mergulho Rasante, Visão de Águia | **Rapina** | Percepção Aérea, Domínio dos Ventos | Rasante Cruel | Olhar Aguçado · Visão Longínqua |
| 🦁 Grifo | Rasante do Grifo, Bico Dilacerante | **Fúria do Grifo** | Orgulho de Grifo, Guarda dos Picos | Rugido do Alto | Nobreza do Grifo · Coração de Grifo |
| 🦄 Unicórnio | Chifre Curativo, Aura Pura | **Galope Sagrado** | Aura Calma, Pureza Radiante | Luz Purificadora | Pureza · Bênção do Unicórnio |
| 🗿 Golem | Punho de Pedra, Pele de Pedra | **Terremoto** | Corpo de Pedra, Vontade Inabalável | Muralha Viva | Pedra Viva · Núcleo Estável |
| 🦎 Wyvern | Ferrão de Wyvern, Rasante da Wyvern | **Chuva de Veneno** | Faro de Caça, Veneno Profundo | Rasante Venenoso | Couro de Wyvern · Sangue de Wyvern |
| 🔥 Fênix | Plumas Flamejantes, Lágrima da Fênix | **Renascimento** | Calor Interior, Cinzas Vivas | Renascer das Cinzas | Chama Viva · Brasa Eterna |
| 🐲 Dragão | Asas de Dragão, Escamas Dracônicas | **Sopro do Dragão** | Escamas Antigas, Fôlego de Fogo | Rugido Dracônico | Orgulho Dracônico · Sangue de Dragão |
| 🐊 Crocodilo | Mandíbulas de Crocodilo, Chicote de Cauda | **Rolo da Morte** | Imobilidade Paciente, Mordida de Aço | Mordida da Morte | Pele Reptiliana · Sangue Frio |
| 🦡 Toupeira | Garras Escavadoras, Faro Subterrâneo | **Abalo Subterrâneo** | Faro das Profundezas, Toca Firme | Desabamento | Toca Segura · Faro de Toupeira |
| 🦂 Escorpião | Ferroada de Escorpião, Pinças de Escorpião | **Tempestade de Areia Venenosa** | Carapaça Calejada, Veneno Mortal | Ferrão Duplo | Carapaça Dura · Veneno Latente |
| 🐉 Basilisco | Olhar Petrificante, Couro Petrificado | **Hálito Peçonhento** | Olhar Pesado, Pele Petrificada | Olhar da Morte | Olhar Mortal · Sangue Venenoso |
| 🐆 Mantícora | Garras de Mantícora, Chuva de Espinhos | **Fúria da Mantícora** | Instinto Alado, Espinhos Afiados | Tempestade de Espinhos | Predador Alado · Espinhos Eternos |
| 🐴 Hipogrifo | Galope Aéreo, Coice de Hipogrifo | **Investida Alada** | Leveza no Ar, Orgulho Inabalável | Investida Orgulhosa | Leveza · Orgulho Alado |

## Limitações conhecidas

- O balanceamento (preços, danos, chances, ritmo de eventos) não foi testado em partidas longas jogadas à mão.
- A pixel art dos monstros é simples (cerca de 10 desenhos base, com cor própria por nome).
- Vários minigames compartilham a mesma mecânica com temas e parâmetros diferentes.
- Origens e predisposições só valem em partidas novas.
- O código está dividido em arquivos por assunto, mas ainda é montado em camadas (veja o `CODEMAP.md`). Mudanças futuras podem precisar de reorganização do código.

## Habilidades especiais, relíquias, forja, consumíveis e combate tático

Todo item abaixo aparece num **card na tela** ao ser conquistado, com a raridade (Comum, Incomum, Raro, Épico ou Lendário), **como foi obtido**, a descrição e os efeitos. Técnicas, passivas ocultas, itens, relíquias, itens forjados, materiais e consumíveis ficam nas abas **Técnicas** e **Itens** do painel Status. As técnicas, passivas e relíquias únicas só aparecem com nome depois de conseguidas: antes disso, a aba mostra só quantas faltam descobrir. Os efeitos somam com os de caminhos, artefatos e companheiros.

Efeitos numéricos usados: dano em combate, dano recebido (redução), dano à distância, dano de objetos do ambiente, esquiva, esquiva nas sombras, dano contra feras, dano de fogo, renda por semana, fama a cada 4 semanas e energia por semana.

**Mudanças:** a passiva antiga "Passos Sombrios" (reduz o quanto você é procurado) passou a se chamar **Pés de Veludo**, com as mesmas condições, para liberar o nome à nova técnica de combate. Também passou a valer em combate a redução de dano dos caminhos e do Amuleto do Dragão, que antes não era aplicada. O minigame de poções ganhou uma terceira opção, **Guardar para batalha**.

### Relíquias únicas

São 23 relíquias, cada uma com um **poder único** (além dos efeitos numéricos) e um feito diferente para ser conquistada. Elas se desbloqueiam sozinhas ao cumprir o feito, passam ao herdeiro da família e (exceto a Pena da Fênix) **gastam e podem ser consertadas e aprimoradas na Forja**.

| Relíquia | Raridade | Poder único | Efeitos numéricos | Como obter |
|---|---|---|---|---|
| ⚜️ **Cetro do Rei** | Lendário | Autoridade: inimigos humanos têm 30% de chance de perder a primeira vez em cada combate. | +3 de fama a cada 4 semanas | Governar o reino depois de um golpe bem-sucedido. |
| 🌋 **Coração de Magma** | Lendário | As queimaduras duram 2 turnos a mais e todo dano de fogo sobe 50%. | +50% de dano de fogo | Incendiar objetos em combate 20 vezes. |
| 🧥 **Manto da Invisibilidade** | Lendário | Sumir no Manto: uma vez por combate, 3 turnos em que ninguém consegue acertá-lo e o primeiro golpe é pelas costas (×1,5). Fora de combate, reduz o nível de procurado em 1 a cada 4 semanas. | +10% de esquiva nas sombras | Teleportar-se pelas sombras 15 vezes (Passos Sombrios) tendo a passiva Pés de Veludo. |
| 🌩️ **Olho da Tempestade** | Lendário | Raios comuns saltam para todos os inimigos (60% do dano) e o Raio em Cadeia causa 50% a mais. | — | Usar Raio em Cadeia 25 vezes. |
| 🧿 **Olho que Tudo Vê** | Lendário | Ao clicar numa pessoa, você vê o sexo, o status, todas as habilidades e dons, os pensamentos e o que ela acha de você. | — | Ter 8 amigos próximos (afeto 60 ou mais) e fama 40. |
| 🪶 **Pena da Fênix** | Lendário | Uma vez, ao ser derrotado, você se levanta com 60 de saúde sem perder dinheiro (a pena se queima). | — | Derrotar uma Fênix (a pena cai dela), fazer amizade com uma Fênix (domesticar) ou completar a missão lendária O Ninho da Fênix. |
| 🏆 **Troféu do Caçador de Lendas** | Lendário | Criaturas derrotadas dão 50% a mais de materiais. | +2 de fama a cada 4 semanas | Derrotar um Dragão. |
| 👑 **Anel do Governante** | Épico | Impostos extras: +10 de dinheiro por semana para cada 10 moradores com afeto 30 ou mais. | +2 de fama a cada 4 semanas | Ser o senhor da vila por 52 semanas. |
| 💍 **Anel do Mercador Eterno** | Épico | Todo prêmio de missão rende 25% a mais. | +8 de renda por semana; +1 de fama a cada 4 semanas | Ter 4 negócios e 600 de dinheiro ao mesmo tempo. |
| 🪢 **Cinto do Domador** | Épico | Os poderes dos mascotes recarregam 1 turno mais rápido e causam 25% mais dano. | +3% de dano em combate | Ter 2 mascotes ao mesmo tempo. |
| 🏆 **Cálice da Concórdia** | Épico | Toda semana, 3 moradores aleatórios ganham +1 de afeto por você. | +1 de fama a cada 4 semanas | Cumprir 8 missões de mediação. |
| 🪞 **Escudo Espelhado** | Épico | Reflete 35% do dano de ataques à distância de volta ao atacante. | -4% de dano recebido | Derrotar 5 inimigos de ataque à distância. |
| 🏮 **Lanterna da Alma** | Épico | Revela todos os objetos escondidos nos combates e mostra o ponto fraco dos inimigos (+10% de dano). | +10% de dano em combate; +5% de esquiva nas sombras | Ter 4 passivas ocultas descobertas. |
| ⚔️ **Lâmina do Carrasco** | Épico | Execução: inimigos (menos chefes) que ficam com 20% da vida ou menos morrem na hora. | +5% de dano em combate | Derrotar 25 humanos. |
| 🔨 **Martelo do Mestre Forjador** | Épico | A forja custa 30% menos ouro e materiais. | -3% de dano recebido | Forjar 5 itens ou consertar 5 relíquias. |
| 📜 **Pergaminho do Fundador** | Épico | Suas instituições ganham +2 de reputação por semana. | +1 de fama a cada 4 semanas | Ter uma instituição própria de nível 2 ou mais. |
| 💍 **Anel do Duelista** | Raro | Nos duelos você ataca primeiro e causa 15% a mais de dano. | — | Vencer 5 duelos. |
| 👢 **Botas dos Ventos** | Raro | Golpes corpo a corpo alcançam inimigos a 1 de distância, e os inimigos nunca começam o combate a mais de 1 de distância. | +4% de esquiva | Fugir com sucesso de 8 combates tendo Salto Acrobático. |
| 🧭 **Bússola do Rei Perdido** | Raro | Cada viagem, busca ou exploração rende +15 de dinheiro e +1 de conhecimento. | — | Fazer 25 viagens ou buscas. |
| ⛑️ **Elmo do Guardião** | Raro | Proteger-se atrás de um objeto dura 3 turnos, e missões de escolta pagam 25% a mais. | -8% de dano recebido | Cumprir 10 missões de escolta. |
| 🚩 **Estandarte da Casa** | Raro | A cada 4 semanas, a relação com a sua casa sobe 1. | +1 de fama a cada 4 semanas | Chegar ao posto de Capitão (6 promoções) numa grande casa. |
| ⚗️ **Frasco do Alquimista Eterno** | Raro | Poções guardadas ficam 25% mais fortes e 20% das vezes não se gastam ao usar. | +1 de renda por semana | Criar 15 poções no minigame de alquimia. |
| 🧸 **Lanterna dos Pequenos** | Raro | Cada protegido adulto traz +2 de renda por semana (máximo de +10). | — | Apoiar 3 órfãos ou protegidos ao mesmo tempo. |

**Pena da Fênix:** a pena uma vez usada se queima, não tem durabilidade e **não pode ser consertada**. Ela só vem de uma Fênix: derrotando uma (a pena cai dela), fazendo amizade com uma (domesticar numa expedição) ou completando a missão lendária **O Ninho da Fênix**, que o Oráculo das Cinzas oferece a quem tem fama 30 ou mais (3 etapas com escolhas; pontuação 6 ou mais dá a pena, de 3 a 5 dá cinzas, menos que isso é fracasso). Se você já tem uma pena, derrotar uma Fênix dá Cinzas de Fênix.

### Conjuntos de relíquias e itens

Reunir peças do mesmo tema dá bônus extras. Só contam peças que não estão quebradas.

| Conjunto | Peças | Bônus |
|---|---|---|
| **Trilha das Sombras** | 🧥 Manto da Invisibilidade, 🧥 Capa de Sombras, 👢 Botas dos Ventos | 2 peças: +3% de esquiva; 3 peças: +10% de esquiva nas sombras; +4% de dano |
| **Chama Viva** | 🌋 Coração de Magma, 🪶 Pena da Fênix, ❤️ Coração de Fera | 2 peças: +10% de dano de fogo; 3 peças: -5% de dano recebido; +2 de energia por semana |
| **Guarda Real** | ⛑️ Elmo do Guardião, 🪞 Escudo Espelhado, 🪄 Cetro do Juiz, 🏅 Medalhão do Comboio | 2 peças: -4% de dano recebido; 3 peças: -4% de dano recebido; +1 de fama a cada 4 semanas; 4 peças: -4% de dano recebido; +4% de dano |
| **Mercador Supremo** | 💍 Anel do Mercador Eterno, 📜 Selo do Comboio, 🧭 Bússola do Rei Perdido, 📓 Caderno de Anotações | 2 peças: +3 de renda por semana; 3 peças: +3 de renda por semana; +1 de fama a cada 4 semanas; 4 peças: +4 de renda por semana |
| **Caçador Mestre** | 🦷 Presa Trabalhada, 🪤 Armadilha Ancestral, ❤️ Coração de Fera, ⚔️ Lâmina do Carrasco | 2 peças: +8% de dano contra feras; 3 peças: +4% de dano; 4 peças: +4% de dano; +8% de dano contra feras |
| **Sábio das Almas** | 🏮 Lanterna da Alma, 🧿 Olho que Tudo Vê, 🏆 Cálice da Concórdia, 🔏 Selo do Escrivão | 2 peças: +1 de fama a cada 4 semanas; 3 peças: +4% de dano; -4% de dano recebido; 4 peças: +4% de dano; -4% de dano recebido; +1 de fama a cada 4 semanas |

### Forja: consertar, aprimorar e criar

Na categoria **Forja** (exige a técnica Metalurgia, ofício de ferreiro ou artesão, ou uma ferraria; as ações são instantâneas):

- **Durabilidade:** toda relíquia consertável começa com 100% e perde de 2 a 5% ao fim de cada combate. Em 0% ela **quebra**: os efeitos e poderes se desligam, mas ela continua no inventário (e não é concedida de novo).
- As relíquias de missão (Lâmina do Salteador, Coração de Fera e outras) também gastam e podem ser consertadas e aprimoradas. A durabilidade cai ao fim de qualquer combate, inclusive quando você foge.
- **Consertar relíquia:** restaura 100% de durabilidade. Custa 30 de ouro e 1 Minério de Ferro por nível de raridade da relíquia (Comum 1, Incomum 2, Raro 3, Épico 4, Lendário 5).
- **Aprimorar relíquia:** sobe do nível 1 ao 3. Cada nível soma 25% aos efeitos numéricos. Custa 100 de ouro e 4 Minérios por nível atual (o nível 1 para o 2 custa 100 e 4; o 2 para o 3, 200 e 8).
- **Forjar item com materiais de criaturas:** veja a tabela abaixo.
- **Fabricar bombas:** cada fabricação rende 2 bombas.
- O **Martelo do Mestre Forjador** reduz em 30% o ouro e os materiais de tudo na Forja.

### Materiais e criaturas

Criaturas derrotadas largam materiais. Dragões, Wyverns, Fênix, Unicórnios e Grifos (os raros que aparecem em expedições) sempre largam. Missões também podem render Minério de Ferro. Quem tem um desses mascotes ganha 1 material dele com 4% de chance por semana.

| Criatura | Material | Quantidade | Chance |
|---|---|---|---|
| Dragão | 🐉 Escama de Dragão | 3 a 5 | 100% |
| Wyvern | 🦎 Couro de Wyvern | 2 a 3 | 100% |
| Fênix | 🔥 Cinza de Fênix | 2 a 3 | 100% |
| Unicórnio | 🦄 Crina de Unicórnio | 1 a 2 | 100% |
| Grifo | 🪶 Pena de Grifo | 2 a 3 | 100% |
| Grifo ferido | 🪶 Pena de Grifo | 1 a 2 | 80% |
| Lobo selvagem | 🐺 Pele de Lobo | 1 a 2 | 60% |
| Lobo-das-sombras | 🐺 Pele de Lobo | 1 a 2 | 70% |
| Javali gigante | 🐗 Presa de Javali | 1 a 2 | 80% |
| Urso cavernoso | 🐻 Couro de Urso | 1 a 2 | 80% |
| Serpente das ravinas | 🐍 Veneno de Serpente | 1 a 2 | 80% |
| Bandido | ⛏️ Minério de Ferro | 1 | 35% |
| Assaltante armado | ⛏️ Minério de Ferro | 1 a 2 | 40% |
| Salteador da estrada | ⛏️ Minério de Ferro | 1 | 35% |
| Bando de ladrões | ⛏️ Minério de Ferro | 1 a 2 | 40% |
| Bandoleiro armado | ⛏️ Minério de Ferro | 1 a 2 | 40% |

O Troféu do Caçador de Lendas aumenta em 50% a quantidade de todos os materiais.

### Itens forjados (cada um com habilidade e passiva próprias)

A passiva vale o tempo todo. A habilidade aparece no combate, em **Habilidades > Itens forjados**, e tem recarga.

| Item | Raridade | Criatura | Passiva | Habilidade em combate | Materiais e custo |
|---|---|---|---|---|---|
| 🐉 **Armadura de Escamas de Dragão** | Lendário | Dragão | -10% de dano recebido; +15% de dano de fogo | **Postura Escamosa**: reduz o dano em 50% por 3 turnos e queima todos os inimigos (10 de fogo). Recarga de 5 turnos. | 4× Escama de Dragão, 2× Minério de Ferro e 300 de ouro |
| 🔥 **Manto de Cinzas da Fênix** | Lendário | Fênix | +3 de energia por semana; +10% de dano de fogo | **Renascer em Chamas**: cura 30 de saúde e queima todos os inimigos (15 de fogo). Uma vez por combate. | 4× Cinza de Fênix e 350 de ouro |
| 🏹 **Arco de Penas de Grifo** | Épico | Grifo | +10% de dano à distância | **Mergulho do Grifo**: 24 de dano à distância com 40% de atordoar. Recarga de 3 turnos. | 3× Pena de Grifo, 2× Minério de Ferro e 240 de ouro |
| 🦄 **Colar de Crina de Unicórnio** | Épico | Unicórnio | +1 de fama a cada 4 semanas; -4% de dano recebido | **Pureza**: cura 25 de saúde e protege 35% do dano por 2 turnos. Recarga de 4 turnos. | 3× Crina de Unicórnio e 220 de ouro |
| 🦎 **Couraça de Wyvern** | Épico | Wyvern | +5% de esquiva; -3% de dano recebido | **Ferrão Envenenado**: 20 de dano e veneno por 4 turnos. Recarga de 3 turnos. | 3× Couro de Wyvern, 1× Minério de Ferro e 200 de ouro |
| 🛡️ **Escudo de Escamas** | Épico | Dragão | -6% de dano recebido | **Muralha de Escamas**: cobertura total por 3 turnos. Recarga de 5 turnos. | 3× Escama de Dragão e 180 de ouro |
| 🐍 **Adaga de Veneno de Serpente** | Raro | Serpente | +5% de dano contra feras | **Golpe Peçonhento**: 14 de dano e veneno por 4 turnos. Recarga de 3 turnos. | 2× Veneno de Serpente, 1× Minério de Ferro e 100 de ouro |
| 🐺 **Capa de Pelo de Lobo** | Raro | Lobo | +4% de esquiva; +8% de dano contra feras | **Uivo**: 50% de chance de atordoar cada inimigo a até 1 de distância. Recarga de 4 turnos. | 3× Pele de Lobo e 90 de ouro |
| 🐗 **Colar de Presas de Javali** | Raro | Javali | +4% de dano em combate | **Investida**: 18 de dano e empurra o alvo para longe. Recarga de 3 turnos. | 3× Presa de Javali e 90 de ouro |
| 🐻 **Peitoral de Couro de Urso** | Raro | Urso | -7% de dano recebido | **Abraço de Urso**: 16 de dano e atordoa o alvo. Recarga de 4 turnos. | 3× Couro de Urso, 1× Minério de Ferro e 110 de ouro |
| ⚙️ **Armadura de Ferro Reforçada** | Incomum | Humano | -5% de dano recebido | **Postura de Ferro**: 35% menos dano por 3 turnos. Recarga de 4 turnos. | 5× Minério de Ferro e 80 de ouro |

### Consumíveis de batalha

Ficam guardados no inventário e aparecem no combate em **Consumíveis**, separados por tipo.

| Consumível | Tipo | Efeito | Como obter |
|---|---|---|---|
| 🧪 **Poção de Cura** | Poções de cura | Recupera 25 a 60 de saúde, conforme a pureza. | Minigame de alquimia (Poção de Cura), opção Guardar para batalha |
| ⚡ **Poção de Energia** | Poções de energia | Recupera 30 a 60 de energia, conforme a pureza. | Minigame de alquimia (Poção de Energia), opção Guardar para batalha |
| 🧴 **Antídoto** | Poções de proteção | Recupera 15 de saúde e protege 35% do dano por 2 turnos. | Minigame de alquimia (Antídoto), opção Guardar para batalha |
| 💢 **Poção de Fúria** | Poções de combate | Seus golpes ficam 35% mais fortes por 4 turnos e você recupera 20 de energia. | Minigame de alquimia (Poção de Fúria), opção Guardar para batalha |
| 👁️ **Elixir da Visão** | Poções de combate | Revela todos os objetos e prepara um golpe no ponto fraco (×1,4). | Minigame de alquimia (Elixir da Visão), opção Guardar para batalha |
| 💣 **Bomba de Fogo** | Bombas | Explosão de fogo em todos os inimigos e queimadura por 3 turnos. | Forja: 1× Minério de Ferro e 20 de ouro por 2 bombas |
| 💨 **Bomba de Fumaça** | Bombas | Ninguém o acerta por 2 turnos e os inimigos se afastam. | Forja: 1× Minério de Ferro e 15 de ouro por 2 bombas |
| ⚡ **Bomba Elétrica** | Bombas | Dano de raio em todos os inimigos, com 50% de atordoar cada um. | Forja: 2× Minério de Ferro e 35 de ouro por 2 bombas |

Ao terminar o minigame de alquimia, a poção tem agora **3 opções**: vender, usar agora ou **guardar para batalha**. A pureza (o desempenho no minigame) vale também em combate. O **Frasco do Alquimista Eterno** deixa as poções 25% mais fortes e faz 20% dos frascos não se gastarem.

### Dons genéticos (raros, de nascença)

| Dom | Raridade | Efeitos | O que faz | Como conseguir |
|---|---|---|---|---|
| 🐲 **Sangue de Dragão** | Lendário | +25% de dano de fogo; -4% de dano recebido | Escamas finas sob a pele: o fogo pouco o fere e suas chamas queimam mais forte. | Nasce com o dom (muito raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 👁️ **Visão Noturna** | Raro | +12% de esquiva nas sombras | Enxerga no escuro: revela objetos escondidos nos combates e move-se melhor nas sombras. | Nasce com o dom (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🦴 **Ossos de Ferro** | Raro | -8% de dano recebido | Ossos densos que absorvem pancadas. | Nasce com o dom (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🫀 **Coração Duplo** | Épico | +4 de energia por semana | Dois ritmos de sangue: recupera energia sozinho a cada semana. | Nasce com o dom (muito raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🦅 **Olhos de Águia** | Raro | +12% de dano à distância | Mira perfeita: ataques à distância causam mais dano. | Nasce com o dom (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🌑 **Sangue das Sombras** | Épico | +6% de esquiva nas sombras | Nasce sabendo Passos Sombrios, a arte de se mover pelas sombras. | Nasce com o dom (muito raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 👊 **Punhos Ancestrais** | Raro | +7% de dano em combate | Força herdada de gerações de lutadores. | Nasce com o dom (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| ✨ **Alma Antiga** | Lendário | +5% de dano em combate; -5% de dano recebido; +2 de energia por semana | Uma alma que já viveu muitas vidas: mais dano, mais resistência e mais energia. | Nasce com o dom (muito raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🐺 **Faro de Predador** | Raro | +14% de dano contra feras | Sente o medo das feras: mais dano contra animais. | Nasce com o dom (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🧝 **Sangue Élfico Antigo** | Épico | +3 de energia por semana; +6% de dano à distância | Magia antiga nas veias: recupera energia sozinho e mira melhor à distância. | Só nasce em Elfos (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| ⛏️ **Forja no Sangue** | Épico | -6% de dano recebido | Nasce sabendo Metalurgia e com a pele dura dos anões. | Só nasce em Anões (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🐾 **Instinto Selvagem** | Raro | +10% de dano contra feras; +5% de esquiva | Reflexos de caça: mais dano contra feras e mais esquiva. | Só nasce em Povo-fera (raro). Filhos herdam com 40% de chance por pai ou mãe. |
| 🔥 **Vontade de Ferro** | Raro | +4% de dano em combate; -4% de dano recebido | Teimosia que vira força: mais dano e mais resistência. | Só nasce em Humanos (raro). Filhos herdam com 40% de chance por pai ou mãe. |

Cada pessoa tem cerca de 6% de chance de nascer com um dom. Os dons de Épico e Lendário saem menos, e há dons que só nascem em certas espécies (Elfos, Anões, Povo-fera e Humanos). Quem nasce de um casal herda cada dom dos pais com 40% de chance. O personagem novo e o herdeiro mostram o card do dom na hora. Sangue das Sombras ensina Passos Sombrios de nascença, e Forja no Sangue ensina Metalurgia.

### Técnicas especiais (ocultas até serem conquistadas)

| Técnica | Raridade | Efeito passivo | O que faz em combate | Como desbloquear |
|---|---|---|---|---|
| 🌑 **Passos Sombrios** | Raro | +10% de esquiva nas sombras | Teleporta até o alvo quando há sombra no ambiente, deixa o inimigo sem reação e prepara um golpe pelas costas (×1,6, até ×2 no nível 3). Custa 12. | Ter a passiva Pés de Veludo e vencer 3 combates. Também vem de nascença (Sangue das Sombras) ou de uma missão especial. |
| ⚒️ **Metalurgia** | Incomum | +5% de dano em combate; -5% de dano recebido | Tempera sua arma: +35% de dano por 4 turnos. Custa 14. | 12 semanas de trabalho sendo ferreiro ou tendo uma ferraria. |
| 🎯 **Pontaria Mortal** | Raro | +12% de dano à distância | Tiro Certeiro: dano que cresce 25% por nível de distância, com 25% de chance de crítico. Custa 10. | Acertar 12 ataques à distância em combate. |
| 🧰 **Mestre do Ambiente** | Raro | +50% de dano de objetos do ambiente | Passiva: revela objetos escondidos e permite acender barris e capim sem fonte de fogo. | Usar objetos do ambiente em combate 10 vezes. |
| 🤸 **Salto Acrobático** | Incomum | +4% de esquiva | Fecha a distância (ou se afasta, se já estiver colado) e esquiva do próximo golpe. Custa 8. | Fugir de 3 combates, ou ser ensinado numa missão especial. |
| 🔥 **Chama Controlada** | Raro | +20% de dano de fogo | Ataque de fogo à distância que queima por 3 turnos e detona um barril de óleo se houver. Custa 12. | Incendiar objetos 5 vezes em combate. |
| 📣 **Grito de Guerra** | Incomum | +3% de dano em combate | Inimigos a até 1 de distância têm 50% de chance de perder a vez; seus golpes ficam 30% mais fortes por 3 turnos. Custa 10. | Vencer 10 combates, ou ser ensinado numa missão especial. |
| 🗡️ **Chuva de Facas** | Raro | +6% de dano à distância | Ataque à distância contra todos os inimigos. Custa 14. | Arremessar objetos 8 vezes em combate. |
| ⚡ **Raio em Cadeia** | Épico | — | Atinge todos os inimigos; ×1,6 se houver água no ambiente. Custa 18. | Mana no nível 3 e usar objetos do ambiente 5 vezes. |
| 🗡️ **Facada pelas Costas** | Comum | +2% de dano em combate | Ataque pelas costas: dano enorme em humanos (×2 se o alvo estiver atordoado ou desprevenido). Desonroso. Custa 8. | Pergaminho de guerra (desonroso). Só cai durante guerras. |
| 📣 **Brado da Pátria** | Comum | +2% de dano em combate | Inimigos a até 1 de distância tomam dano e têm 50% de chance de perder a vez; golpes 40% mais fortes por 4 turnos. Custa 8. | Pergaminho de guerra (patriótico). Só cai durante guerras. |
| 🏹 **Salva de Emboscada** | Incomum | +5% de dano à distância | Dano a todos os humanos à distância (×1,5 se você preparou golpe pelas costas). Desonroso. Custa 12. | Pergaminho de guerra (desonroso). Só cai durante guerras. |
| 🧪 **Lâmina Envenenada** | Incomum | +3% de dano em combate | Golpe corpo a corpo forte em humanos e veneno por 4 turnos. Desonroso. Custa 10. | Pergaminho de guerra (desonroso). Só cai durante guerras. |
| 🛡️ **Muralha de Escudos** | Incomum | -3% de dano recebido | Por 3 turnos, reduz em 50% o dano recebido e contra-ataca o alvo com dano alto em humanos. Custa 10. | Pergaminho de guerra (patriótico). Só cai durante guerras. |
| 🔥 **Fogo Grego** | Raro | +10% de dano de fogo | Dano de fogo altíssimo em todos os humanos e queimadura por 3 turnos. Desonroso. Custa 16. | Pergaminho de guerra (desonroso, raro). Só cai durante guerras. |
| 🧍 **Escudo Humano** | Raro | -3% de dano recebido | Atordoa o alvo, causa dano e reduz em 60% o dano recebido por 2 turnos. Desonroso. Custa 10. | Pergaminho de guerra (desonroso, raro). Só cai durante guerras. |
| 🐎 **Carga Heroica** | Raro | +3% de dano em combate | Fecha a distância e causa dano muito alto no alvo e 60% no seguinte. Custa 14. | Pergaminho de guerra (patriótico, raro). Só cai durante guerras. |
| 🩸 **Degola no Escuro** | Épico | +3% de dano em combate | Dano brutal pelas costas; executa na hora um alvo (menos chefes) com metade da vida ou menos que esteja atordoado, desprevenido ou na sombra. Desonroso. Custa 14. | Pergaminho de guerra (desonroso, épico). Só cai durante guerras. |
| ⚡ **Trovão de Cerco** | Épico | +3% de dano em combate | Dano arcano altíssimo a todos os humanos e 40% de chance de atordoar cada um. Custa 22. | Pergaminho de guerra (épico, para magos). Só cai durante guerras. |
| 👊 **Punho Quebra-Ossos** | Épico | +4% de dano em combate | Golpe devastador em humanos; 60% de chance de atordoar. Desonroso se o alvo estiver atordoado. Custa 16. | Pergaminho de guerra (desonroso, épico, para lutadores). Só cai durante guerras. |
| 🌩️ **Raio da Pátria** | Épico | -3% de dano recebido | Dano sagrado altíssimo no alvo e alto nos demais humanos; cura 8 de saúde. Custa 20. | Pergaminho de guerra (patriótico, épico, para paladinos). Só cai durante guerras. |
| 🌋 **Terra Arrasada** | Lendário | +15% de dano de fogo | Uma vez por combate: dano de fogo monstruoso a todos os humanos e queimadura por 4 turnos. Muito desonroso. Custa 24. | Pergaminho de guerra (desonroso, lendário). Só cai durante guerras. |
| 🩸 **Juramento de Sangue** | Lendário | -4% de dano recebido; +4% de dano em combate | Por 4 turnos: golpes 35% mais fortes e -50% de dano recebido; recupera 15 de saúde. Custa 18. | Pergaminho de guerra (patriótico, lendário). Só cai durante guerras. |

### Técnicas de arma (só funcionam com a arma equipada)

| Técnica | Raridade | Efeito passivo | O que faz em combate | Como desbloquear |
|---|---|---|---|---|
| 👻 **Corte Fantasma** | Raro | +4% de dano em combate | Atinge o alvo e o inimigo mais próximo (60% do dano). Só com Espada equipada, corpo a corpo. Custa 12. | Usar golpes de Espada 40 vezes. |
| 🔱 **Estocada Longa** | Raro | +3% de dano em combate | Atinge o alvo a até 2 de distância e o puxa para perto. Só com Lança equipada. Custa 10. | Usar golpes de Lança 40 vezes. |
| 🪓 **Rachar Escudos** | Raro | +4% de dano em combate | Dano alto, 30% de atordoar, mas deixa você exposto. Só com Machado equipado, corpo a corpo. Custa 14. | Usar golpes de Machado 40 vezes. |
| 🏹 **Flecha Perfurante** | Raro | +5% de dano à distância | Ataque à distância que atinge o alvo e o inimigo seguinte. Só com Arco equipado. Custa 12. | Usar golpes de Arco 40 vezes. |
| 🗡️ **Golpe Traiçoeiro** | Raro | +3% de esquiva | Dobra o dano contra alvos atordoados ou atingidos pelas costas, com 35% de crítico. Só com Adaga equipada, corpo a corpo. Custa 10. | Usar golpes de Adaga 40 vezes. |
| 💥 **Impacto Sísmico** | Raro | -3% de dano recebido | Atinge todos os inimigos a até 1 de distância, com 40% de atordoar cada um. Só com Maça equipada. Custa 16. | Usar golpes de Maça 40 vezes. |
| 🔮 **Ressonância Arcana** | Raro | +4% de dano à distância | Dano arcano à distância que cresce com o nível de Mana e devolve 10 de energia. Só com Cajado equipado. Custa 12. | Usar golpes de Cajado 40 vezes. |

### Técnicas de energia

| Técnica | Raridade | Efeito passivo | O que faz em combate | Como desbloquear |
|---|---|---|---|---|
| 🌀 **Onda de Ki** | Raro | +3% de dano em combate | Atinge todos os inimigos a até 1 de distância; o dano cresce com o nível de Ki. Custa 14. | Ki no nível 4 e 8 vitórias em combate. |
| 🛡️ **Escudo Arcano** | Raro | -3% de dano recebido | Por 3 turnos, reduz em 60% o dano recebido. Custa 14. | Mana no nível 4 e 8 vitórias em combate. |
| 🌬️ **Sopro Espiritual** | Raro | +3% de esquiva | 50% de chance de atordoar cada inimigo e recupera 8 de saúde. Custa 12. | Espiritual no nível 4 e 8 vitórias em combate. |
| ❤️ **Fúria Vital** | Raro | +3% de dano em combate | Gasta 10 de saúde e deixa seus golpes 35% mais fortes por 4 turnos. Custa 8. | Vital no nível 4 e 8 vitórias em combate. |

**Evolução:** cada técnica sobe de nível com o uso em combate: nível 2 com 12 usos e nível 3 com 30 usos. Cada nível soma 25% aos efeitos passivos, e um card avisa a evolução. Algumas técnicas também podem ser ensinadas por missões especiais, sem precisar da condição.

### Passivas ocultas

| Passiva | Raridade | Efeitos | O que faz | Como desbloquear |
|---|---|---|---|---|
| 🧊 **Sangue Frio** | Incomum | -5% de dano recebido | Quanto mais perto da morte, mais calmo: recebe menos dano. | Vencer 3 combates com 20 de saúde ou menos. |
| 🏹 **Caçador de Feras** | Incomum | +20% de dano contra feras | Conhece os hábitos dos animais: mais dano contra feras. | Derrotar 12 feras. |
| 🎯 **Mira Firme** | Incomum | +10% de dano à distância | Mão firme: ataques à distância mais fortes. | Acertar 20 ataques à distância. |
| 🤾 **Mão Leve** | Incomum | +25% de dano de objetos do ambiente | Arremessa qualquer coisa com precisão. | Arremessar objetos 10 vezes. |
| 🛡️ **Sobrevivente** | Incomum | +5% de esquiva | Sabe a hora de sair: esquiva um pouco mais. | Fugir de 5 combates. |
| 💥 **Pirotécnico** | Raro | +15% de dano de fogo | Explosões o seguem: mais dano de fogo. | Incendiar objetos 3 vezes. |
| 🏆 **Lenda Viva** | Raro | +1 de fama a cada 4 semanas | Histórias de suas lutas correm a região: ganha fama com o tempo. | Vencer 40 combates. |
| 💰 **Faro de Barganha** | Incomum | +2 de renda por semana | Cheiro de bom negócio: renda extra por semana. | 20 semanas em ações de negócio (abrir, gerir, vender ou comprar). |
| 🧪 **Mão de Alquimista** | Incomum | +1 de renda por semana | Mãos treinadas na alquimia: renda extra com poções. | Criar 8 poções no minigame de alquimia. |
| 🔧 **Martelo Firme** | Incomum | -3% de dano recebido | Golpes certeiros na forja: resiste melhor ao dano. | Forjar 2 itens ou consertar 2 relíquias. |
| 🐾 **Domador Nato** | Incomum | +2% de dano em combate | Animais confiam em você: mais dano. | Ter um mascote. |
| 🪙 **Catador de Materiais** | Incomum | +1 de renda por semana | Nada é desperdiçado: renda extra por semana. | Coletar 20 materiais de criaturas e missões. |
| 🧨 **Pirotecnia Fina** | Incomum | +10% de dano de fogo | Bombas melhores: mais dano de fogo. | Usar 5 bombas em combate. |
| 🎖️ **Veterano** | Raro | +5% de dano em combate; -3% de dano recebido | Cicatrizes de mil combates: mais dano e resistência. | Vencer 100 combates. |
| 😤 **Teimosia** | Incomum | -4% de dano recebido | Quem cai e levanta fica mais duro. | Ser derrotado 5 vezes em combate. |
| 📇 **Rede de Contatos** | Incomum | +1 de fama a cada 4 semanas | Muitos amigos: a fama cresce sozinha. | Ter 5 amigos próximos (afeto 60 ou mais). |
| 🪖 **Calos de Veterano** | Comum | -4% de dano recebido; +6% de dano contra humanos | Meses de lama e ferro endurecem o corpo e o olhar. | Pergaminho de guerra: servir numa guerra. |
| 🩸 **Sede de Sangue** | Incomum | +12% de dano contra humanos; -1 de fama a cada 4 semanas | Você aprendeu a gostar do que faz, e todos percebem. | Pergaminho de guerra (desonroso): matar sem honra. |
| 🏳️ **Devoção à Pátria** | Raro | +10% de dano contra humanos; -6% de dano recebido; +1 de fama a cada 4 semanas | Cada golpe seu carrega a certeza de estar do lado certo. | Pergaminho de guerra (patriótico, raro). |
| 💀 **Algoz de Guerra** | Épico | +20% de dano contra humanos; +4% de dano em combate; -1 de fama a cada 4 semanas | O inimigo teme seu nome mais do que suas armas. | Pergaminho de guerra (desonroso, épico). |
| 👑 **Lenda da Pátria** | Lendário | +15% de dano contra humanos; -10% de dano recebido; +5% de dano em combate; +2 de fama a cada 4 semanas | Os soldados contam histórias de você ao redor das fogueiras. | Pergaminho de guerra (patriótico, lendário). |
| 🐺 **Dom do Metamorfo** | Lendário | — | Você aprendeu a vestir o corpo de outros seres. Mas quanto mais tempo passa como besta, menos humano permanece. | Atingir o nível máximo (5) em Energia Espiritual e em Energia Vital. |

**Herança:** só os dons genéticos e os itens e relíquias passam ao herdeiro da família (herdeiros de fora não levam os itens). Técnicas, passivas ocultas, itens forjados, materiais, consumíveis e status recomeçam do zero.

Os contadores (vitórias, derrotas, ataques à distância, objetos usados, arremessados e incendiados, fugas, duelos vencidos, poções criadas, itens forjados, relíquias consertadas, bombas usadas, materiais coletados, semanas como senhor da vila, missões de mediação e de escolta cumpridas, e assim por diante) são do personagem atual e recomeçam com um herdeiro.

### Recompensas por escolha nas missões

Quando você cumpre uma missão, a abordagem escolhida pode render um item, uma relíquia ou um status único. A chance é de 25%, mais 10 pontos por nível de confiança e mais 10 se o prêmio foi multiplicado acima de ×1 (limite de 70%). Cada abordagem rende uma recompensa diferente.

| Missão | Abordagem | Recompensa | Raridade | Efeitos |
|---|---|---|---|---|
| Escolta | Estrada principal | 📜 **Selo do Comboio** (item) | Incomum | +2 de renda por semana |
| Escolta | Atalho pela floresta | 🧭 **Bússola do Desbravador** (item) | Raro | +5% de esquiva |
| Escolta | Guarda contratado | 🛡️ **Brasão da Companhia** (status (20 semanas)) | Incomum | -8% de dano recebido |
| Investigação | Interrogar testemunhas | 📓 **Caderno de Anotações** (item) | Incomum | +1 de fama a cada 4 semanas |
| Investigação | Seguir o suspeito à noite | 🧥 **Capa de Sombras** (item) | Raro | +10% de esquiva nas sombras; +3% de esquiva |
| Investigação | Pagar informantes | 🕵️ **Rede de Informantes** (status (16 semanas)) | Incomum | +3 de renda por semana |
| Caça | Preparar uma emboscada | 🦷 **Presa Trabalhada** (item) | Incomum | +15% de dano contra feras |
| Caça | Usar armadilhas | 🪤 **Armadilha Ancestral** (item) | Raro | +20% de dano de objetos do ambiente |
| Caça | Caçada direta | ❤️ **Coração de Fera** (relíquia) | Épico | +6% de dano em combate; +10% de dano contra feras |
| Mediação | Ouvir as duas partes | ⚖️ **Selo de Árbitro** (item) | Incomum | +1 de fama a cada 4 semanas |
| Mediação | Impor uma solução | 🪄 **Cetro do Juiz** (item) | Raro | -5% de dano recebido; +1 de fama a cada 4 semanas |
| Mediação | Subornar um dos lados | 💸 **Mão Suja** (status (20 semanas)) | Incomum | +4 de renda por semana; -1 de fama a cada 4 semanas |

### Recompensas das missões especiais (histórias)

O final de cada história (pontuação 3 ou mais) dá uma recompensa conforme o **estilo** das suas escolhas: força, astúcia, misericórdia ou ganância. Vale o estilo mais escolhido, e, em empate, a ordem é força, astúcia, misericórdia, ganância. A história lendária O Ninho da Fênix não segue esta tabela (veja a Pena da Fênix).

| História | Força | Astúcia | Misericórdia | Ganância |
|---|---|---|---|---|
| O comboio desaparecido | 🗡️ Lâmina do Salteador (relíquia, Épico) | 🌑 Passos Sombrios (habilidade, Raro) | 🏅 Medalhão do Comboio (relíquia, Épico) | ☠️ Marcado pelos Ladrões (status, Raro) |
| O segredo do cofre | 🗝️ Chave Mestra (relíquia, Épico) | 🧰 Mestre do Ambiente (habilidade, Raro) | 🔏 Selo do Escrivão (relíquia, Épico) | 🪙 Ouro Manchado (status, Raro) |
| A disputa dos pastos | 🪄 Cajado do Pastor (relíquia, Épico) | 🤸 Salto Acrobático (habilidade, Incomum) | 🌼 Coroa de Flores (relíquia, Épico) | 💎 Favorito dos Ricos (status, Raro) |

### Itens, relíquias de missão e status

| Nome | Tipo | Raridade | Efeitos | Como conseguir |
|---|---|---|---|---|
| 📜 **Selo do Comboio** | Item | Incomum | +2 de renda por semana | Missão de escolta, pela estrada principal. |
| 🧭 **Bússola do Desbravador** | Item | Raro | +5% de esquiva | Missão de escolta, pelo atalho da floresta. |
| 🛡️ **Brasão da Companhia** | Status (20 semanas) | Incomum | -8% de dano recebido | Missão de escolta, com guarda contratado. |
| 📓 **Caderno de Anotações** | Item | Incomum | +1 de fama a cada 4 semanas | Missão de investigação, interrogando testemunhas. |
| 🧥 **Capa de Sombras** | Item | Raro | +10% de esquiva nas sombras; +3% de esquiva | Missão de investigação, seguindo o suspeito à noite. |
| 🕵️ **Rede de Informantes** | Status (16 semanas) | Incomum | +3 de renda por semana | Missão de investigação, pagando informantes. |
| 🦷 **Presa Trabalhada** | Item | Incomum | +15% de dano contra feras | Missão de caça, com emboscada. |
| 🪤 **Armadilha Ancestral** | Item | Raro | +20% de dano de objetos do ambiente | Missão de caça, com armadilhas. |
| ❤️ **Coração de Fera** | Relíquia | Épico | +6% de dano em combate; +10% de dano contra feras | Missão de caça, na caçada direta. |
| ⚖️ **Selo de Árbitro** | Item | Incomum | +1 de fama a cada 4 semanas | Missão de mediação, ouvindo as duas partes. |
| 🪄 **Cetro do Juiz** | Item | Raro | -5% de dano recebido; +1 de fama a cada 4 semanas | Missão de mediação, impondo uma solução. |
| 💸 **Mão Suja** | Status (20 semanas) | Incomum | +4 de renda por semana; -1 de fama a cada 4 semanas | Missão de mediação, subornando um dos lados. |
| 🗡️ **Lâmina do Salteador** | Relíquia | Épico | +7% de dano em combate; +2% de esquiva | História O comboio desaparecido, com estilo de força. |
| 🏅 **Medalhão do Comboio** | Relíquia | Épico | -6% de dano recebido; +1 de fama a cada 4 semanas | História O comboio desaparecido, com estilo de misericórdia. |
| ☠️ **Marcado pelos Ladrões** | Status (30 semanas) | Raro | +5 de renda por semana; -3% de esquiva | História O comboio desaparecido, com estilo de ganância. |
| 🗝️ **Chave Mestra** | Relíquia | Épico | +30% de dano de objetos do ambiente; +5% de esquiva nas sombras | História O segredo do cofre, com estilo de força. |
| 🔏 **Selo do Escrivão** | Relíquia | Épico | +2 de fama a cada 4 semanas | História O segredo do cofre, com estilo de misericórdia. |
| 🪙 **Ouro Manchado** | Status (30 semanas) | Raro | +6 de renda por semana; -1 de fama a cada 4 semanas | História O segredo do cofre, com estilo de ganância. |
| 🪄 **Cajado do Pastor** | Relíquia | Épico | -6% de dano recebido; +10% de dano contra feras | História A disputa dos pastos, com estilo de força. |
| 🌼 **Coroa de Flores** | Relíquia | Épico | +2 de fama a cada 4 semanas; -3% de dano recebido | História A disputa dos pastos, com estilo de misericórdia. |
| 💎 **Favorito dos Ricos** | Status (30 semanas) | Raro | +5 de renda por semana | História A disputa dos pastos, com estilo de ganância. |
| 🎖️ **Medalha de Bravura** | Item | Raro | -3% de dano recebido; +1 de fama a cada 4 semanas | Vencer uma batalha de guerra com 30 de saúde ou menos, ou derrotar um capitão inimigo. |
| 🩹 **Cicatriz de Guerra** | Item | Incomum | -3% de dano recebido | Ser derrotado e retirado ferido do campo de uma guerra. |
| 🏅 **Ordem do Mérito Militar** | Item | Épico | +3% de dano em combate; +1 de fama a cada 4 semanas | Acumular 100 pontos de mérito numa carreira militar. |
| ✚ **Cruz da Misericórdia** | Item | Raro | +2 de fama a cada 4 semanas | Poupar ou salvar civis e feridos 3 vezes, ou servir bem numa epidemia. |
| 🏰 **Honra do Cerco** | Item | Épico | +4% de dano em combate | Vencer um assalto a fortaleza numa guerra. |
| 🌾 **Medalha do Povo** | Item | Incomum | +1 de fama a cada 4 semanas | Servir na Grande Fome. |
| 👑 **Ordem da Coroa** | Item | Épico | -4% de dano recebido; +1 de fama a cada 4 semanas | Alcançar 12 pontos de honra servindo a um reino humano ou a Aldeburgo. |
| 🔨 **Ordem do Martelo** | Item | Épico | -4% de dano recebido; +1 de fama a cada 4 semanas | Alcançar 12 pontos de honra servindo a um clã anão. |
| 🍃 **Ordem da Folha Eterna** | Item | Épico | -4% de dano recebido; +1 de fama a cada 4 semanas | Alcançar 12 pontos de honra servindo a um bosque élfico. |
| 🦷 **Colar de Presas** | Item | Épico | -4% de dano recebido; +1 de fama a cada 4 semanas | Alcançar 12 pontos de honra servindo a um clã de garras. |
| 🛡️ **Herói de Guerra** | Status | Épico | +2 de fama a cada 4 semanas; +3% de dano em combate | Alcançar 30 pontos de honra e vencer 3 batalhas numa carreira militar. |
| 🕊️ **Protetor do Povo** | Status | Raro | +1 de fama a cada 4 semanas; -3% de dano recebido | Poupar civis 5 vezes e ter 10 pontos de honra. |
| 🪖 **Veterano de Guerra** | Status | Incomum | -2% de dano recebido; +1 de fama a cada 4 semanas | Servir até o fim de uma guerra. |
| 🩸 **Carniceiro de Guerra** | Status | Incomum | +5% de dano contra humanos; -2 de fama a cada 4 semanas | Acumular 12 pontos de desonra. |
| ⛓️ **Marca de Desertor** | Status (60 semanas) | Comum | -1 de fama a cada 4 semanas | Desertar ou ser preso por faltar a uma convocação. |
| 🚫 **Sem-Clã** | Status (40 semanas) | Comum | -1 de fama a cada 4 semanas | Recusar a convocação de um clã anão. |
| 🏜️ **Exilado do Clã** | Status (40 semanas) | Comum | -1 de fama a cada 4 semanas | Aceitar o exílio de um clã de garras. |

## Pessoas: sexo, habilidades e o Olho que Tudo Vê

Ao clicar numa pessoa da vila você vê, além do que já via:

- **Sexo:** sempre visível (masculino ou feminino, fixo para cada pessoa).
- **Habilidades:** só aparecem se a pessoa for **famosa por elas** (magos, guardas, artistas marciais, curandeiros e ferreiros), se vocês tiverem **afeto 60 ou mais** (aí também aparecem os dons de nascença), ou se você tiver o **Olho que Tudo Vê**. Para os outros ofícios, o jogo mostra "desconhecidas".
- **Olho que Tudo Vê** (relíquia lendária): mostra também o status (idade, posses, situação), os **pensamentos** (conforme os traços e o afeto) e **o que a pessoa acha de você**, junto com a última lembrança que ela tem de você.

| Ofício | Habilidades |
|---|---|
| Mago (famoso) | Magia de um elemento (fogo, gelo, raio ou arcano), escudo arcano |
| Guarda (famoso) | Combate com uma arma, voz de comando |
| Artista Marcial (famoso) | Técnicas de Ki, golpes de punho |
| Curandeiro (famoso) | Cura, preparo de poções |
| Ferreiro (famoso) | Metalurgia, forja de armas |
| Sacerdote, Estudioso, Agricultor, Pescador, Artesão, Comerciante, Avaliador, Mensageiro | Ocultas até haver relacionamento ou o Olho |

## Combate tático

### Interface: 4 botões

Em tela cheia, ficam sempre visíveis as ações básicas (**Atacar** ou **Soco**, **Defender** e **Fugir**) e 4 botões que abrem listas **separadas por tipo**. Cada botão mostra quantas opções tem, e o botão da lista aberta fica destacado. Usar qualquer ação fecha a lista.

| Botão | O que lista | Tipos |
|---|---|---|
| 🎒 **Consumíveis** | Poções e bombas guardadas | Poções de cura, poções de energia, poções de proteção, poções de combate e bombas |
| ✨ **Habilidades** | Tudo o que usa energia ou é técnica | Golpes de arma, Poderes de Ki, Mana, Espírito e Vital, cura, técnicas especiais, técnicas de arma, técnicas de energia, relíquias (Manto) e itens forjados |
| 🌲 **Cenário** | Movimento e objetos do lugar | Posição (aproximar, recuar, trocar alvo), objetos do cenário (arremessar, barril, capim, lustre, estante, brasas) e proteção (cobertura, armadura velha) |
| 🐾 **Mascotes** | Poderes dos seus mascotes (só aparece se você tiver algum) | Um grupo por mascote |

### Mascotes em combate

Cada mascote tem um poder próprio, com recarga em turnos. O **Cinto do Domador** reduz a recarga em 1 e aumenta o dano em 25%. O bônus de dano que os mascotes já davam continua valendo.

| Mascote | Poder | O que faz | Recarga |
|---|---|---|---|
| **Lobo-lunar** | Uivo Lunar | 50% de chance de atordoar cada inimigo a até 1 de distância. | 3 turnos |
| **Cervo de cristal** | Brilho Cristalino | Cura 20 de saúde e protege 35% do dano por 2 turnos. | 4 turnos |
| **Raposa-fogo** | Rabo de Fogo | 14 de dano de fogo em todos os inimigos e queimadura. | 3 turnos |
| **Coruja arcana** | Rajada Arcana | 18 de dano arcano à distância e devolve 10 de energia. | 3 turnos |
| **Grifo** | Mergulho do Grifo | 22 de dano com 40% de atordoar. | 3 turnos |
| **Unicórnio** | Chifre Curativo | Cura 30 de saúde e protege 35% do dano por 2 turnos. | 4 turnos |
| **Fênix** | Chama Revigorante | Cura 25 de saúde e causa 12 de fogo em todos os inimigos. | 4 turnos |
| **Wyvern** | Ferrão da Wyvern | 22 de dano e veneno por 4 turnos. | 3 turnos |
| **Dragão** | Sopro do Dragão | 26 de dano de fogo em todos os inimigos e queimadura. | 4 turnos |

### Distância, inimigos e ambiente

- **Distância:** cada inimigo está a uma distância do seu alvo: corpo a corpo, perto ou longe. Ataques corpo a corpo (soco e armas, exceto Lança e Arco) só funcionam colados no alvo. A Lança e a Técnica de Ki chegam a perto, e Arco, magias e técnicas de longe funcionam em qualquer distância. Golpes fora de alcance aparecem com ✖ e não gastam o turno. Use **Aproximar** ou **Recuar**.
- **Inimigos corpo a corpo** gastam o turno se aproximando quando estão longe. **Inimigos de longe** (cultistas, arqueiros, magos, corujas, grifos, wyverns, dragões, fênix e espectros) atacam de qualquer distância, com 80% do dano.
- **Vários inimigos espalhados:** emboscadas e bandos de feras trazem de 2 a 3 inimigos, cada um com sua distância e com 70% da vida e 80% do dano do líder. Só o alvo recebe golpes comuns. Use **Trocar alvo** para mirar o mais próximo. Quando o alvo cai, o próximo assume a luta, sem contra-ataque nesse turno. Cada inimigo derrotado paga 60% da recompensa normal. Ataques em área atingem todos de uma vez.
- **Ambiente:** cada combate acontece num lugar com objetos sorteados. Lugares: floresta, estrada, taverna, praça, masmorra, salão nobre, pântano, castelo, ruínas, acampamento e caverna. Cerca de 1 em 4 objetos está escondido; percepção, Visão Noturna, Lanterna da Alma e Mestre do Ambiente revelam todos.

| Objeto | Onde aparece | O que dá para fazer |
|---|---|---|
| 🪑 Cadeira, 🪑 banco, 🪨 pedra, 📦 caixote | Quase todos os lugares | **Arremessar**: dano (7 + 2 por nível de Ki), 25% de atordoar o alvo. O objeto é gasto. |
| 🔥 Tocha | Floresta, taverna, masmorra, salão, castelo, caverna | Arremessar com queimadura por 2 turnos. Também é fonte de fogo para barris e capim. |
| 🏕️ Fogueira | Acampamento | Fonte de fogo. **Chutar as brasas**: 10 de dano e queimadura por 3 turnos. |
| 🛢️ Barril de óleo | Estrada, taverna, praça, masmorra, salão, castelo, acampamento | Com fonte de fogo (tocha ou fogueira no ambiente, magia de fogo, Chama Controlada, Mestre do Ambiente, Sangue de Dragão ou Coração de Magma): **Incendiar** causa explosão em todos os inimigos (24 de dano) e os queima por 3 turnos. Sem fogo: **Rolar** o barril causa dano ao alvo e empurra todos os inimigos para longe. |
| 🌾 Capim seco | Floresta, pântano, ruínas, caverna | Com fonte de fogo: **Atear fogo** queima todos os inimigos (16 de dano e queimadura por 3 turnos). |
| 🕯️ Lustre | Taverna, salão nobre, castelo | **Derrubar o lustre**: 20 de dano em todos os inimigos e o alvo fica atordoado. |
| 📚 Estante | Salão nobre, castelo | **Derrubar a estante**: 14 de dano nos 2 inimigos mais próximos e todos recuam. |
| 🛡️ Armadura velha | Masmorra, castelo | **Vestir**: 35% menos dano por 3 turnos. |
| 🌳 Árvore, 🏛️ pilar, 🛒 carroça | Floresta, pântano, estrada, masmorra, salão, castelo, ruínas, caverna, acampamento | **Proteger-se** por 2 turnos (3 com o Elmo do Guardião): os inimigos acertam bem menos, e muito menos ainda à distância. |
| 💧 Poça de água | Praça, masmorra, pântano, ruínas, caverna | Qualquer ataque de raio causa mais dano: o Raio em Cadeia fica ×1,6 e raios comuns espalham 8 de dano a todos. |
| 🌑 Sombra | Todos os lugares, com chance variável (quase sempre na caverna e na masmorra, às vezes na praça) | Necessária para **Passos Sombrios**, que teleporta você até o alvo. Também dá esquiva a quem tem Passos Sombrios, Capa de Sombras, Manto da Invisibilidade ou Visão Noturna. |

- **Passos Sombrios:** com sombra no ambiente, você surge colado no alvo (a distância vira corpo a corpo), o alvo perde a vez e o seu próximo golpe causa ×1,6 de dano (×1,8 no nível 2 e ×2 no nível 3). Sem sombra, a técnica fica travada.
- **Metalurgia:** Aço Temperado dá +35% de dano por 4 turnos, e a técnica soma dano e resistência passivos.
- **Técnicas de arma:** só aparecem no combate com a arma equipada. As de corpo a corpo travam à distância, e as de área só funcionam com algum inimigo a até 1 de distância.
- **Efeitos de status no combate:** atordoado (perde a vez), queimadura ou veneno (dano por turno), invisível (ninguém acerta), cobertura e protegido (inimigos acertam menos ou causam menos dano).
- **Contadores que desbloqueiam técnicas, passivas e relíquias:** vitórias, derrotas, feras e humanos derrotados, inimigos de longe derrotados, ataques à distância, objetos usados, arremessados e incendiados, teleportes pelas sombras, fugas, duelos vencidos, bombas usadas, dragões derrotados e missões de escolta e mediação cumpridas.

