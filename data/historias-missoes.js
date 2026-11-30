var MQ={escolta:{n:'Escolta',d:'Proteger uma caravana ou viajante até o destino.',o:[['Seguir pela estrada principal',75,1,8,0,0],['Pegar o atalho pela floresta',55,1.5,18,0,0],['Contratar um guarda (custa 20)',85,.85,5,20,0]]},
 invest:{n:'Investigação',d:'Descobrir quem está por trás de um roubo ou de um desaparecimento.',o:[['Interrogar testemunhas',70,1,3,0,0],['Seguir o suspeito à noite',50,1.6,12,0,0],['Pagar informantes (custa 30)',85,.8,3,30,0]]},
 caca:{n:'Caça',d:'Abater ou capturar uma criatura que ameaça a região.',o:[['Preparar uma emboscada',65,1,12,0,0],['Usar armadilhas',80,.8,6,0,0],['Caçada direta, sem rodeios',45,1.8,25,0,0]]},
 media:{n:'Mediação',d:'Resolver uma disputa entre duas partes.',o:[['Ouvir as duas partes',75,1,0,0,0],['Impor uma solução',50,1.4,0,0,0],['Subornar um dos lados (custa 30)',80,.9,0,30,1]]}};
var ST=[{n:'O comboio desaparecido',s:[
 {d:'Um comboio sumiu na estrada. Por onde começar?',o:[['Seguir as pegadas na lama',70,2,0,6],['Perguntar aos viajantes da estalagem',90,1,0,0],['Vigiar a estrada à noite, do alto da colina',55,3,0,12]]},
 {d:'Você encontra o acampamento dos ladrões. O que faz?',o:[['Esperar e contar os guardas',85,1,0,0],['Entrar disfarçado de mercador',60,3,0,8],['Atacar de surpresa',45,3,0,16]]},
 {d:'O chefe do bando se rende e pede clemência.',o:[['Levá-lo preso ao mandante',80,2,1,0],['Soltá-lo em troca do paradeiro da carga',65,3,0,4],['Ficar com parte da carga em segredo',50,1,0,0]]}],
 e:['Você recuperou o comboio inteiro e o bando foi preso.','Parte da carga voltou e o mandante ficou satisfeito.','O comboio se perdeu e o bando escapou.']},
 {n:'O segredo do cofre',s:[
 {d:'Alguém abriu um cofre guardado e sumiu com seu conteúdo. Quem interrogar primeiro?',o:[['Os criados da casa',85,1,0,0],['Os vizinhos que ouviram barulho',70,2,0,3],['O próprio dono, que parece nervoso',55,3,0,0]]},
 {d:'Todas as pistas apontam para um suspeito poderoso. Como agir?',o:[['Reunir provas com calma',80,2,1,0],['Revistar a casa dele à noite',50,3,0,14],['Avisar o senhor da vila',90,1,0,0]]},
 {d:'O suspeito oferece dinheiro para você esquecer o caso.',o:[['Recusar e denunciar',75,3,0,6],['Aceitar metade e entregar o caso incompleto',60,1,0,0],['Fingir aceitar e armar uma armadilha',50,3,0,8]]}],
 e:['O culpado foi desmascarado e o cofre foi recuperado.','O caso foi resolvido pela metade, sem todas as provas.','O suspeito escapou e o mandante perdeu a confiança no caso.']},
 {n:'A disputa dos pastos',s:[
 {d:'Dois povoados brigam por um pasto. Por onde começar?',o:[['Ouvir os dois lados em público',80,2,1,0],['Visitar o pasto e medir a terra',90,1,0,0],['Conversar a sós com os líderes',65,3,0,0]]},
 {d:'Os ânimos esquentam e há ameaça de briga.',o:[['Acalmar os ânimos com palavras firmes',70,2,0,3],['Propor uma prova de força limpa entre os dois',55,3,0,10],['Chamar a guarda',90,1,0,0]]},
 {d:'Falta decidir o pasto de uma vez por todas.',o:[['Dividir o pasto ao meio',85,2,1,0],['Revezar o pasto por estações',65,3,0,0],['Dar o pasto a quem pagar mais',50,1,0,0]]}],
 e:['Os dois povoados fizeram as pazes e a região comemorou.','A briga acabou, mas ficou um ressentimento.','A disputa degringolou e o mandante ficou desapontado.']}];
