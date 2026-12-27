/* Lápis — textos do relatório Astro Kids (mapa da criança, para os pais). Sem rótulos: tendências e necessidades, nunca sentenças. */
(function (root) {
  const T = {};

  T.intro = 'Este não é um retrato para encaixar a criança numa caixa. É um mapa para os adultos que cuidam dela: um jeito de entender do que ela precisa, como ela aprende e que dons ela traz. Rudolf Steiner dizia que, nos primeiros anos, a criança aprende pelo exemplo e pela imitação; Jung via em cada criança a imagem do novo, daquilo que ainda pode nascer. Leia com o coração aberto e confira com a criança real, que sempre sabe mais do que o mapa.';

  /* As doze casas na vida de uma criança (as de texts-alma.js são para adultos: não usar aqui). */
  T.casa = [null,
    'o corpo, o movimento e o jeito de chegar às coisas novas',
    'as coisas de que ela gosta, os cinco sentidos e a confiança no próprio valor',
    'as palavras, as perguntas, os irmãos, os colegas e a vizinhança',
    'a casa, a família, o colo e as histórias dos avós',
    'a brincadeira, a arte, o faz de conta e a alegria de criar',
    'a rotina, o cuidado com o corpo, os bichos e o gosto de ajudar',
    'a amizade a dois, o aprender a dividir e a escutar',
    'os sentimentos mais fundos, a confiança em quem cuida dela e a coragem de atravessar mudanças',
    'as histórias, os porquês, os passeios e o encanto com o sagrado',
    'o gosto de fazer bem feito e os exemplos que ela admira',
    'os amigos, a turma e a vontade de fazer parte',
    'o sono, os sonhos, o silêncio e a imaginação'
  ];
  /* O que cada planeta é no mapa da criança: aparece ao tocar na mandala. */
  T.papel = { sol: 'o brilho dela', lua: 'o que lhe dá segurança', mercurio: 'o jeito de pensar e de falar', venus: 'o que a encanta', marte: 'a energia dela', jupiter: 'a alegria de crescer', saturno: 'o ponto que pede apoio e paciência', urano: 'a originalidade', netuno: 'a imaginação', plutao: 'a força que ela traz por dentro', quiron: 'um ponto sensível, que pede carinho', nodoNorte: 'a direção em que a alma quer crescer' };

  T.sol = [
    'Tem uma chama de começo: gosta de ser a primeira, de testar, de correr na frente. Brilha quando pode tentar sozinha.',
    'Tem um ritmo próprio, calmo e firme. Brilha quando pode fazer as coisas com as mãos, sem pressa, e sentir que algo é seu.',
    'Tem uma mente que não para: pergunta, conta, imita vozes. Brilha quando tem com quem conversar e coisas novas para descobrir.',
    'Tem um coração que acolhe: cuida dos brinquedos, dos irmãos, dos bichos. Brilha quando se sente em casa e pertencendo.',
    'Tem um sol por dentro: gosta de criar, aparecer e ser vista. Brilha quando recebe atenção sincera pelo que faz.',
    'Tem um olhar atento aos detalhes: arruma, separa, ajuda. Brilha quando pode ser útil e fazer bem feito.',
    'Tem um senso de justiça e de beleza: quer que todos brinquem juntos e que tudo seja bonito. Brilha em companhia.',
    'Tem uma intensidade rara: sente fundo e percebe o que não é dito. Brilha quando confia e pode guardar os seus segredos.',
    'Tem sede de horizonte: quer saber o porquê de tudo, ama histórias e aventuras. Brilha quando tem espaço para explorar.',
    'Tem uma seriedade bonita, às vezes de gente grande. Brilha quando recebe responsabilidades na medida e vê o próprio progresso.',
    'Tem um jeito único, inventivo, às vezes do contra. Brilha quando pode ser diferente sem ser corrigida por isso.',
    'Tem uma imaginação sem bordas: sonha, inventa mundos, sente o que os outros sentem. Brilha com arte, música e ternura.'
  ];
  T.lua = [
    'Para se sentir segura, precisa de movimento e de poder gastar energia. A raiva vem rápido e passa rápido; ajude a pôr em palavras.',
    'Para se sentir segura, precisa de rotina, colo, comida gostosa e um cantinho só seu. Mudanças bruscas a desorganizam.',
    'Para se sentir segura, precisa conversar sobre o que sente. Ler juntos antes de dormir acalma a mente agitada.',
    'Para se sentir segura, precisa de muito afeto e da presença da família. Sente o clima da casa como uma esponja.',
    'Para se sentir segura, precisa ser vista e elogiada com verdade. Um "eu vi o que você fez" vale ouro.',
    'Para se sentir segura, precisa de ordem e de saber o que vai acontecer. Pode se preocupar demais: tranquilize com calma.',
    'Para se sentir segura, precisa de harmonia em volta. Brigas em casa pesam muito; ela pode tentar agradar a todos.',
    'Para se sentir segura, precisa de confiança total. Sente tudo com intensidade e não esquece uma promessa quebrada.',
    'Para se sentir segura, precisa de liberdade e de bom humor. Ficar presa em casa a deixa inquieta: leve para o ar livre.',
    'Para se sentir segura, precisa de limites claros e de adultos confiáveis. Pode esconder o que sente para parecer forte.',
    'Para se sentir segura, precisa de espaço e de amigos. Às vezes quer ficar sozinha: isso não é rejeição.',
    'Para se sentir segura, precisa de calma, sono e silêncio. Absorve as emoções dos outros; ajude a separar o que é dela.'
  ];
  T.asc = [
    'Chega ao mundo com pressa e coragem: é das que se jogam.',
    'Chega ao mundo com calma: observa antes de entrar na brincadeira.',
    'Chega ao mundo curiosa e falante: faz amizade em qualquer fila.',
    'Chega ao mundo tímida e sensível: precisa de tempo para se abrir.',
    'Chega ao mundo radiante: as pessoas notam quando ela entra.',
    'Chega ao mundo discreta e atenta: percebe tudo antes de falar.',
    'Chega ao mundo gentil e encantadora: busca agradar.',
    'Chega ao mundo reservada e magnética: escolhe bem em quem confiar.',
    'Chega ao mundo alegre e aventureira: tudo é convite.',
    'Chega ao mundo séria e cuidadosa: parece mais velha do que é.',
    'Chega ao mundo original: faz as coisas do seu próprio jeito.',
    'Chega ao mundo doce e sonhadora: às vezes parece estar em outro lugar.'
  ];

  /* Por elemento dominante. */
  T.el = {
    fogo: { nome: 'fogo', acalmar: 'Movimento antes do descanso: correr, pular, nadar. Depois, um ritual curto e firme para dormir.', motivar: 'Desafios e metas curtas. "Será que você consegue?" funciona melhor que ordens.', brincar: 'Esportes, aventuras, teatro, jogos de competição saudável.', aprender: 'Aprende fazendo e se movendo. Aulas paradas demais apagam o interesse.' },
    terra: { nome: 'terra', acalmar: 'Rotina previsível, banho morno, comida caseira, contato com a natureza e com a terra.', motivar: 'Resultados que ela possa ver e tocar: uma planta que cresce, um cofrinho que enche.', brincar: 'Massinha, cozinhar juntos, jardinagem, construir, montar.', aprender: 'Aprende com as mãos e com exemplos concretos. Precisa de tempo para fixar.' },
    ar: { nome: 'ar', acalmar: 'Conversa, histórias, música suave. Desacelerar a cabeça antes do corpo.', motivar: 'Curiosidade e companhia. Explique o porquê das coisas e deixe perguntar.', brincar: 'Jogos de palavras, quebra-cabeças, brincar com amigos, desenhar ideias.', aprender: 'Aprende conversando e trocando. Explicar o que aprendeu a alguém fixa o conteúdo.' },
    agua: { nome: 'água', acalmar: 'Colo, voz baixa, água (banho, piscina), um bichinho de pelúcia, luz suave.', motivar: 'Vínculo: faz tudo por quem ama e confia. Elogie o esforço com carinho.', brincar: 'Faz de conta, arte, música, cuidar de bichos e de bonecos.', aprender: 'Aprende pelo afeto: o professor importa tanto quanto a matéria. Imagens e histórias ajudam.' }
  };

  T.mercurio = {
    fogo: 'A mente é rápida e entusiasmada: pega a ideia no voo e se cansa da repetição.',
    terra: 'A mente é prática e cuidadosa: precisa entender passo a passo, e guarda bem o que aprende.',
    ar: 'A mente é curiosa e verbal: adora perguntas, palavras e conversas.',
    agua: 'A mente é intuitiva e imaginativa: aprende por imagens, sentimentos e histórias.'
  };
  T.venus = {
    fogo: 'O que encanta: brilho, cor forte, música animada, dança.',
    terra: 'O que encanta: texturas, sabores, natureza, coisas bonitas e duráveis.',
    ar: 'O que encanta: amigos, desenho, palavras bonitas, jogos em grupo.',
    agua: 'O que encanta: música suave, bichos, carinho, arte que emociona.'
  };
  T.marte = {
    fogo: 'A energia é alta e direta. Precisa de esporte e de espaço para extravasar.',
    terra: 'A energia é constante e resistente. Persiste no que começa, no seu ritmo.',
    ar: 'A energia vai para a cabeça e para a fala. Discute, argumenta, negocia.',
    agua: 'A energia oscila com as emoções. Quando se sente segura, tem uma força surpreendente.'
  };
  T.saturno = {
    fogo: 'Pode duvidar da própria coragem. Ela cresce quando os adultos confiam nela e deixam tentar.',
    terra: 'Pode se sentir pressionada a fazer tudo certo. Mostre que errar faz parte de aprender.',
    ar: 'Pode ter medo de falar ou de ser mal compreendida. Escute com paciência até o fim.',
    agua: 'Pode guardar as emoções para não incomodar. Diga muitas vezes que todo sentimento é bem-vindo.'
  };

  T.pais = 'Khalil Gibran escreveu, em O Profeta, que os filhos não são nossos: são filhos da vida, que anseia por si mesma. Os pais são o arco, e a criança, a flecha. O mapa ajuda a entender a direção dessa flecha, nunca a decidir por ela.';
  /* Uma frase para quem cuida, pelo signo do Sol. Sem termos técnicos. */
  T.frasePais = [
    'Quando essa criança teimar em ir na frente, lembre que ela não está fugindo de você: está aprendendo a confiar na própria coragem, e olha para trás para ver se você ficou.',
    'Quando essa criança demorar, demore um pouco com ela: é nesse passo lento que ela guarda o mundo por dentro.',
    'Quando essa criança perguntar pela décima vez, escute a pergunta que mora atrás da pergunta: quase sempre ela quer saber se você está ali.',
    'Quando essa criança cuidar de todos, cuide dela sem que precise pedir: quem acolhe tão cedo também precisa de um colo onde descansar.',
    'Quando essa criança disser "olha para mim", olhe de verdade: ela não pede aplauso, pede para existir no seu olhar.',
    'Quando essa criança se zangar por ter errado, mostre que o seu amor não mudou de tamanho: é assim que ela aprende a se tratar com carinho.',
    'Quando essa criança disser que tanto faz, espere um pouco: ajudá-la a dizer o que quer é um dos maiores presentes que você pode dar.',
    'Quando essa criança se calar, fique por perto sem forçar a porta: ela abre para quem sabe esperar do lado de fora.',
    'Quando essa criança quiser ir longe, vá com ela até onde der: quem teve companhia no começo do caminho leva essa confiança consigo.',
    'Quando essa criança parecer grande demais para a idade, convide-a para brincar: ela precisa saber que é amada também quando não ajuda em nada.',
    'Quando essa criança fizer tudo de outro jeito, tente ver com os olhos dela antes de corrigir: ali há um mundo novo pedindo licença para existir.',
    'Quando essa criança parecer longe, não a chame com pressa: ela volta dos seus mundos trazendo algo bonito, e gosta de ter para quem contar.'
  ];
  T.passIntro = 'Algumas passagens do céu acontecem na mesma idade para todas as crianças. Saber quando elas chegam ajuda a acolher as mudanças de humor e de interesse.';
  T.perguntas = [
    'Do que o meu filho ou a minha filha precisa para se sentir em casa no mundo?',
    'Que dom eu vejo nessa criança que ainda não está sendo nutrido?',
    'O que, em mim, eu projeto sobre ela e que não é dela?',
    'Como posso celebrar o jeito único dela, mesmo quando é diferente do meu?'
  ];
  T.semente = ['Eu nasci para ousar.', 'Eu cresço no meu tempo.', 'Eu pergunto o mundo.', 'Eu guardo quem eu amo.', 'Eu brilho do meu jeito.', 'Eu cuido do que faço.', 'Eu uno as pessoas.', 'Eu sinto fundo e sou forte.', 'Eu vejo longe.', 'Eu construo passo a passo.', 'Eu sou livre para ser eu.', 'Eu sonho o mundo mais bonito.'];

  /* Planeta dominante: o "tom" da carta, como a tradição chamava o almuten ou o regente da natividade. */
  T.domIntro = 'Todo mapa tem um planeta que fala mais alto: o que rege o Ascendente, o Sol e a Lua, o que está forte no próprio signo, em conjunção com um dos ângulos do mapa ou ligado a muitos pontos. Os astrólogos antigos o chamavam de regente da natividade. Na criança, ele mostra o tom que colore tudo: o jeito de brincar, de reagir e de pedir amor.';
  T.dom = {
    sol: { adj: 'solar', txt: 'Uma criança solar tem presença: gosta de ser vista, de criar e de liderar a brincadeira. Tem calor, generosidade e um orgulho que se fere fácil.', precisa: 'Precisa de reconhecimento sincero e de pequenas lideranças, como escolher o passeio ou cuidar de uma planta.', cuidado: 'Evite comparações: elas apagam o brilho que ela tem.' },
    lua: { adj: 'lunar', txt: 'Uma criança lunar é feita de sentimento: percebe o clima da casa, se apega, lembra de tudo. A imaginação e a ternura são os seus dons.', precisa: 'Precisa de ritmo, colo e de um lugar seguro para voltar. Rotinas de dormir e comer são remédio.', cuidado: 'O humor muda como a Lua: acolha as fases sem rotular como "manha".' },
    mercurio: { adj: 'mercurial', txt: 'Uma criança mercurial é curiosa e rápida: fala cedo, pergunta tudo, imita, inventa jogos de palavras. A mente é o seu brinquedo favorito.', precisa: 'Precisa de livros, conversa, jogos de raciocínio e de alguém que responda aos seus porquês.', cuidado: 'Ajude a terminar o que começa e a descansar a cabeça antes de dormir.' },
    venus: { adj: 'venusiana', txt: 'Uma criança venusiana ama o que é belo e harmonioso: música, cores, roupas, carinho. Tem um talento natural para fazer amigos e para a arte.', precisa: 'Precisa de beleza à volta, de afeto demonstrado e de espaço para criar com as mãos.', cuidado: 'Pode evitar conflitos para agradar. Ensine que dizer "não" também é amor.' },
    marte: { adj: 'marciana', txt: 'Uma criança marciana tem força e coragem: corre, sobe, disputa, defende quem ama. A energia é grande e quer sair pelo corpo.', precisa: 'Precisa de esporte, desafios físicos e de limites claros, firmes e sem humilhação.', cuidado: 'A raiva vem rápido: ensine a dar nome a ela e a gastar a energia antes que exploda.' },
    jupiter: { adj: 'jupiteriana', txt: 'Uma criança jupiteriana é expansiva, otimista e cheia de fé: ama aventuras, histórias de heróis e lugares novos. Tem um jeito generoso de ver a vida.', precisa: 'Precisa de horizonte: passeios, viagens, perguntas sobre o mundo e sobre Deus, e adultos que a inspirem.', cuidado: 'Pode exagerar e prometer mais do que cumpre. Ajude a medir o tamanho das coisas.' },
    saturno: { adj: 'saturnina', txt: 'Uma criança saturnina é séria e responsável cedo, às vezes parece pequena adulta. É constante, observadora e muito confiável.', precisa: 'Precisa de segurança, de tempo para fazer do seu jeito e de muita permissão para brincar e errar.', cuidado: 'Pode se cobrar demais. Ria junto, elogie o esforço e mostre que ninguém precisa ser perfeito.' },
    urano: { adj: 'uraniana', txt: 'Uma criança uraniana é original, inventiva e independente: faz tudo diferente, questiona as regras e se encanta com tecnologia e descobertas.', precisa: 'Precisa de liberdade com combinados claros e de espaço para experimentar e inventar.', cuidado: 'Não tente encaixá-la no comum: o diferente nela é dom, não defeito.' },
    netuno: { adj: 'netuniana', txt: 'Uma criança netuniana é sonhadora, sensível e intuitiva: vive em mundos imaginários, sente a dor dos outros e se encanta com música, água e arte.', precisa: 'Precisa de calma, sono, ambientes protegidos e de arte para dar forma ao que sente.', cuidado: 'Absorve o ambiente como esponja. Ajude a separar o que é dela do que é dos outros.' },
    plutao: { adj: 'plutoniana', txt: 'Uma criança plutoniana é intensa e profunda: percebe segredos, sente tudo com força e tem uma vontade enorme. Pode ser muito reservada.', precisa: 'Precisa de confiança total, de verdade (nada de mentiras "para proteger") e de privacidade.', cuidado: 'Não entre em disputas de poder: ofereça escolhas e respeite o seu tempo.' }
  };

  root.LapisTextosKids = T;
})(window);
