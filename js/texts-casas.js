/* Lápis — as casas em profundidade (Mapa da Alma): o campo de experiência, o tom do signo na cúspide, o que cada planeta
   ativa e convida a viver ali, e para que casa o regente da cúspide leva. Textos do Lápis, na linha de Alice Bailey, do blog LOGOS
   e de Howard Sasportas. Cada frase mostra um convite: nunca dizer em que ponto do caminho a pessoa está. */
(function (root) {
  const T = {};

  /* O campo de experiência, para além do assunto. */
  T.campo = [null,
    'Aqui a vida pergunta quem está chegando. O corpo, o gesto e a primeira palavra são o modo como a alma toma forma.',
    'Aqui a vida pergunta o que tem valor. O dinheiro e os bens são a superfície; por baixo está aquilo que você considera digno de ser guardado.',
    'Aqui o mundo de perto ensina. Uma conversa, um irmão, um caminho repetido: é no miúdo que a mente aprende a fazer pontes.',
    'Aqui está o chão de dentro. A família e a casa são a primeira forma que a alma veio habitar, e também o que ela veio compreender.',
    'Aqui a consciência se acende e cria. Um filho, uma obra, um amor ou um jogo dizem a mesma coisa: existo, e tenho algo a dar.',
    'Aqui o espírito encontra a matéria de todo dia. O trabalho e o corpo mostram, sem enfeite, se aquilo em que você acredita cabe na sua rotina.',
    'Aqui o "eu sou" descobre o "tu és". O outro mostra o que, a sós, ainda não se vê.',
    'Aqui se troca de pele. O que é partilhado a fundo, na intimidade, na perda ou na herança, pede que se solte uma forma antiga de ser.',
    'Aqui a alma alarga o horizonte. O estudo, a viagem e a fé têm o mesmo sentido: sair do que já se sabe e voltar maior.',
    'Aqui aparece o que amadureceu por dentro. A profissão é o gesto visível de uma pergunta mais funda: a que eu sirvo?',
    'Aqui o coração encontra companheiros de ideal. O que era sonho de uma pessoa aprende a ser de muitas.',
    'Aqui o mundo silencia. O que foi vivido e ainda não foi compreendido espera, no escuro, por um pouco de luz.'
  ];

  /* O tom: o signo na cúspide. Completa "X na cúspide ...". */
  T.tom = ['pede coragem de começar', 'pede tempo, presença e raiz', 'pede curiosidade e escuta', 'pede cuidado e memória', 'pede coração inteiro e nome próprio', 'pede atenção e serviço silencioso',
    'pede medida e um olhar para o outro', 'pede verdade até o fundo', 'pede horizonte e sentido', 'pede responsabilidade e paciência', 'pede liberdade e visão do todo', 'pede entrega e compaixão'];

  /* A analogia: o que o elemento do signo da cúspide faz com o campo daquela casa. */
  T.elo = [null,
    { fogo: 'O fogo só se conhece quando arde: você descobre quem é ao agir.', terra: 'A terra se conhece pelo que sustenta: a sua presença é um chão, e quem chega sente firmeza.', ar: 'O ar não se vê, mas move tudo: a sua presença circula, pergunta e aproxima.', agua: 'A água toma a forma do que a recebe: você sente o ambiente antes de entrar nele, e a tarefa é lembrar da própria margem.' },
    { fogo: 'O fogo não se guarda em cofre, só se mantém aceso: o seu valor cresce quando é usado.', terra: 'A terra dá a quem cultiva: o que tem valor para você leva estações inteiras para amadurecer.', ar: 'O ar só vale quando circula: a sua riqueza passa por ideias, trocas e gente.', agua: 'A água parada se turva, e a que corre alimenta: o que você tem está ligado ao que sente, e pede para fluir.' },
    { fogo: 'O fogo passa de uma tocha a outra sem diminuir: a sua palavra acende quem escuta.', terra: 'A terra guarda a semente em silêncio: a sua palavra amadurece antes de sair, e por isso se pode contar com ela.', ar: 'O ar é o próprio sopro da fala: o pensamento vai e volta, e aprende no movimento.', agua: 'A água leva o que as palavras não alcançam: você escuta também o que ficou por dizer.' },
    { fogo: 'O fogo é a lareira: a raiz é um calor que se mantém aceso, e que também pode queimar se ninguém cuidar dele.', terra: 'A terra é a própria raiz: o que foi plantado antes de você sustenta, e cabe a você escolher o que continua a regar.', ar: 'O ar abre as janelas da casa: conversar sobre a origem faz circular o que estava fechado.', agua: 'A água vem de uma fonte que não se vê: a história da família corre por baixo do que você sente.' },
    { fogo: 'O fogo cria luz do que consome: aquilo que você ama pede entrega inteira.', terra: 'A terra gera devagar e em segredo: a sua criação precisa de mãos, matéria e tempo.', ar: 'O ar faz a música existir: a sua criação nasce da ideia e vive quando é partilhada.', agua: 'A água guarda a vida antes do nascimento: você cria a partir do que sentiu fundo.' },
    { fogo: 'O fogo transforma o que toca, como a forja transforma o ferro: o trabalho pede uma chama, e perde o sentido quando ela se apaga.', terra: 'A terra ensina pelo ritmo: plantar, esperar, colher. No cuidado repetido, a matéria se torna sagrada.', ar: 'O ar renova o que ficou abafado: o trabalho respira quando há troca, ideia e sentido em comum.', agua: 'A água lava e cura sem fazer barulho: o corpo e o trabalho sentem o que você sente, e servem melhor quando isso é escutado.' },
    { fogo: 'O fogo ilumina os dois lados: o outro desperta em você uma chama que parecia ser só dele.', terra: 'A terra se conhece ao caminhar sobre ela: o encontro se prova no gesto concreto, dia após dia.', ar: 'O ar é o que existe entre duas pessoas: o encontro vive da conversa e do espaço que se deixa.', agua: 'A água reflete quem se inclina sobre ela: no outro, você encontra o fundo do próprio sentir.' },
    { fogo: 'O fogo não destrói, muda o estado das coisas: da perda sobra uma luz que antes estava presa na forma.', terra: 'A terra recebe a folha caída e a faz virar solo: o que termina alimenta o que vem.', ar: 'O ar entra quando se abre o que estava fechado: dizer o que se escondia já começa a libertar.', agua: 'A água não tem medo do fundo: você atravessa as mudanças por dentro, e sai delas com outra pele.' },
    { fogo: 'O fogo sobe sempre: o estudo, a viagem e a fé são uma flecha, e a alma vai atrás dela.', terra: 'A terra pede que se caminhe a pé: a sua verdade é a que foi vivida, provada e trazida para o uso.', ar: 'O ar não conhece fronteira: cada povo e cada ideia abrem uma janela, e a verdade cresce na comparação.', agua: 'A água une a profundidade à expansão: é fundo e é horizonte. Um livro ou uma viagem mergulham em você, e quem volta já não é quem partiu.' },
    { fogo: 'O fogo no alto é farol: a sua obra serve quando orienta, e não só quando brilha.', terra: 'A terra no alto é montanha: a obra se ergue pedra sobre pedra, e o tempo trabalha a seu favor.', ar: 'O ar no alto é vento que leva longe: a sua obra se faz de palavra, ideia e encontro.', agua: 'A água no alto é nuvem, e desce para nutrir: a sua obra amadurece quando chega a quem tem sede.' },
    { fogo: 'O fogo reúne gente à sua volta: o ideal se espalha pelo entusiasmo, e pede quem cuide da brasa.', terra: 'A terra dá chão ao sonho: o ideal comum só se cumpre quando alguém o constrói.', ar: 'O ar é de todos ao mesmo tempo: a amizade nasce das ideias, e cada um respira livre.', agua: 'A água faz de muitas gotas um só rio: os amigos entram no seu coração, e o ideal começa pela compaixão.' },
    { fogo: 'O fogo aqui é a chama da lamparina: pequena, constante, acesa por dentro, sem ninguém ver.', terra: 'A terra aqui é a semente no escuro: o que parece parado está criando raiz.', ar: 'O ar aqui é a respiração de quem se recolhe: o silêncio clareia o pensamento e abre a intuição.', agua: 'A água aqui é o oceano: o que é seu e o que é de todos se tocam, e a alma descansa no que é maior.' }
  ];

  /* O matiz: o signo onde o planeta está, quando não é o mesmo da cúspide. Completa "Em X, ...". */
  T.matiz = [
    'o fogo dá ímpeto: tudo isso pede um primeiro passo seu.',
    'a terra dá corpo: só é verdadeiro aqui o que se pode tocar, saborear e construir.',
    'o ar dá movimento: o que se vive se compreende quando vira palavra e troca.',
    'a água dá memória: o que se vive toca a raiz e desperta o cuidado.',
    'o fogo dá brilho e calor: nada disso se faz pela metade, porque o coração quer estar inteiro.',
    'a terra dá minúcia: a profundidade está no cuidado com cada parte.',
    'o ar dá medida: tudo amadurece na conversa com o que é diferente.',
    'a água dá profundidade: desce-se até onde dói, e volta-se com mais vida.',
    'o fogo dá alcance: o que se vive vira busca, e a busca vira ensinamento.',
    'a terra dá estrutura: o que se vive pede maturidade e deixa obra.',
    'o ar dá visão: o gosto pessoal se põe a serviço de algo maior.',
    'a água dá amplidão: o que se vive se expande para além do que se explica.'
  ];

  /* As casas em silêncio (sem planetas): [o essencial, o que o silêncio diz]. Não dizer que a alma "já resolveu" aquela casa. */
  T.panorama = ['Uma casa sem planetas <b>não é uma casa sem vida</b>. O planeta mostra onde a consciência é chamada a trabalhar com mais força. Na casa em silêncio nenhuma voz se impõe: quem fala ali é o signo da cúspide, e você a vive com mais liberdade.',
    'Duas chaves abrem cada uma. O <b>regente comum</b> do signo mostra onde você a vive. O <b>regente da alma</b>, na lista de Alice Bailey, mostra onde ela ganha sentido. E toda casa desperta quando o céu passa por ela: a cada ano, o Sol a ilumina durante algumas semanas.'];
  T.silencio = [null,
    ['Você é mais do que a imagem que passa.', 'Nenhum planeta fala por você na chegada. É o próprio Ascendente que se apresenta, sem intermediário, e a alma pode vestir o corpo com simplicidade.'],
    ['O valor existe antes de ser provado.', 'O ter e o valer não chamam atenção para si. Por isso vale perguntar de vez em quando o que sustenta você de verdade, antes que uma falta faça a pergunta.'],
    ['A palavra também nasce do silêncio.', 'A mente de todo dia trabalha sem alarde. Uma conversa simples, um irmão ou um caminho conhecido podem trazer a resposta que se procurava longe.'],
    ['A raiz sustenta sem aparecer.', 'A origem age por baixo, como a raiz que ninguém vê. O silêncio aqui convida a visitar a própria história por escolha, com gratidão, e não só quando ela dói.'],
    ['A alegria não precisa de motivo.', 'O coração cria sem que nada o obrigue. O que nasce aqui é gratuito, e por isso pede que você reserve lugar para o que não serve para nada além de dar vida.'],
    ['O sagrado cabe num dia comum.', 'O cuidado com o corpo e com a rotina acontece sem pedir licença. O silêncio convida a pôr presença no gesto repetido, para que ele não vire só costume.'],
    ['O outro é um mistério, e não uma tarefa.', 'Casa 7 em silêncio não quer dizer solidão. O encontro chega sem um roteiro já escrito, e é o signo da cúspide que mostra a qualidade que você procura no outro e guarda em si.'],
    ['O que termina também cuida de você.', 'As mudanças profundas trabalham em segredo. O silêncio aqui pede confiança: soltar uma forma antiga aos poucos, sem esperar que a vida peça de uma vez.'],
    ['A fé pode ser uma pergunta aberta.', 'A busca de sentido não se anuncia. O horizonte se abre quando você o procura: um estudo, uma viagem ou uma oração escolhidos por amor, e não por dever.'],
    ['A obra fala mais do que o cargo.', 'Casa 10 em silêncio não quer dizer falta de vocação. O Meio do Céu continua a chamar, e o faz pela qualidade do seu signo, e não por um papel já definido.'],
    ['A alma tem companheiros, mesmo de longe.', 'O laço com os grupos e com o futuro é livre. Você pode escolher a quem se juntar pelo ideal, sem que a tribo diga quem você é.'],
    ['No silêncio, o invisível se deixa ouvir.', 'O mundo interior fica quieto, como um lago sem vento. O recolhimento não se impõe, e por isso é um presente que você se dá: alguns minutos sem som já abrem esta casa.']
  ];
  /* As três casas de cada elemento, vistas em conjunto. */
  T.triade = {
    fogo: [[1, 5, 9], 'do fogo', 'São os lugares da presença, da criação e da fé. A chama arde baixa e constante, e pede que você a alimente por escolha: um gesto seu, algo criado com alegria, um horizonte.'],
    terra: [[2, 6, 10], 'da terra', 'São os lugares do valor, do ofício e da obra. O mundo concreto não é o centro do barulho, e pede que você lhe dê forma de propósito, para que o que vive dentro encontre chão.'],
    ar: [[3, 7, 11], 'do ar', 'São os lugares da palavra, do encontro e do ideal partilhado. A troca não acontece sozinha, e pede que você abra a janela: perguntar, ouvir, juntar-se a alguém.'],
    agua: [[4, 8, 12], 'da água', 'São os lugares da raiz, da entrega e do recolhimento. A água corre por baixo da terra, sem ruído, e pede que você desça até ela por escolha: visitar a própria história, soltar o que pesa, ficar em silêncio.']
  };
  T.terraAqui = '<b>A Terra está aqui.</b> Ela fica sempre diante do Sol, e mostra onde o propósito ganha chão. Nenhum planeta fala nesta casa, mas é nela que a sua luz se torna vida.';
  T.nodoSul = '<b>O Nodo Sul está aqui.</b> É a bagagem da alma: o que você já conhece bem neste campo, e que serve melhor quando é oferecido do que quando é guardado.';

  /* Para onde leva: a casa onde está o regente da cúspide. */
  T.leva = [null, 'no corpo e no seu modo de estar presente', 'no que você valoriza e faz render', 'na palavra e nas conversas de perto', 'dentro de casa, com os seus',
    'no que você cria e ama', 'no trabalho e no cuidado de cada dia', 'no encontro com o outro', 'no que você partilha e solta', 'no estudo, na fé e na busca de sentido',
    'na sua obra no mundo', 'entre amigos e ideais', 'no silêncio e na vida interior'];

  /* O que o planeta ativa e convida a viver em cada casa. */
  T.planeta = {
    sol: [null,
      'A sua luz está na própria presença. O convite é existir por inteiro, sem se explicar demais, para que os outros também se autorizem a ser.',
      'A consciência se acende diante do que tem valor. O convite é descobrir que o maior bem é aquilo que você faz crescer e reparte.',
      'A sua luz passa pela palavra. O convite é aprender sempre e dizer com clareza o que ilumina quem está perto.',
      'A sua luz arde para dentro, como a lareira de uma casa. O convite é compreender a própria origem e fazer dela um lugar onde outros se aquecem.',
      'A sua luz quer criar. O convite é pôr o coração no que faz e deixar que a obra seja maior do que o aplauso.',
      'A sua luz mora no serviço. O convite é descobrir a grandeza do gesto repetido: quando há amor, o cuidado do dia vira oração.',
      'Você se reconhece diante do outro. O convite é iluminar a relação sem se perder nela, e deixar que ela mostre quem você é.',
      'A sua luz aprende a atravessar o escuro. O convite é não fugir do que termina: é ali que a consciência encontra a sua força.',
      'A sua luz procura um sentido. O convite é fazer da vida uma peregrinação, em que cada saber conquistado muda quem o conquistou.',
      'A sua luz é vista de longe. O convite é que a obra fale de algo maior do que o seu nome.',
      'A sua luz cresce em companhia. O convite é servir a um ideal comum sem apagar o que há de único em você.',
      'A sua luz trabalha em silêncio. O convite é confiar no que ninguém vê e voltar do recolhimento com algo para dar.'],
    lua: [null,
      'O sentir aparece no rosto antes de virar palavra. Ela pede que você acolha as próprias marés sem se deixar levar por elas.',
      'O coração se acalma com o que é firme e pode ser tocado. Ela pede que você distinga o que alimenta do que só tranquiliza o medo de faltar.',
      'A emoção pensa em voz alta e guarda lembranças em palavras. Ela pede escuta: muitas vezes, o que se conta por fora é o que se procura por dentro.',
      'A memória da família corre em você como um rio debaixo da terra. Ela pede que essa água seja compreendida, para nutrir em vez de arrastar.',
      'O afeto precisa brincar, criar e se ver no brilho de alguém. Ela pede que a criança de dentro tenha lugar, e que também saiba dividir o colo.',
      'Cuidar dos outros acalma o coração. Ela pede que o corpo entre nessa lista: o cansaço também é um modo de sentir.',
      'O coração procura casa em alguém. Ela pede que o vínculo seja encontro, e não a espera de que o outro adivinhe.',
      'O sentir desce até onde não há palavras. Ela pede confiança: o que se mostra a quem merece deixa de pesar.',
      'O coração tem saudade do que ainda não conhece. Ela pede uma fé que acolha, feita de experiência e não só de ideia.',
      'O cuidado se torna visível, e a vida pública mexe com o íntimo. Ela pede que você nutra muitos sem perder o lugar onde descansa.',
      'Os amigos se tornam família. Ela pede laços em que se possa também precisar, e não apenas amparar.',
      'O sentir vai além do que é seu e escuta o que ninguém disse. Ela pede recolhimento, para separar a sua dor da dor do mundo.'],
    mercurio: [null,
      'A mente chega na frente e dá nome ao que vê. Ele ensina a pensar antes de se definir: você é mais do que explica.',
      'A inteligência busca o que é útil e sabe dar valor às ideias. Ele ensina a perguntar quanto custa, e também quanto vale.',
      'A palavra está no seu próprio campo: lê, liga, traduz. Ele ensina que comunicar é fazer ponte, e que toda ponte tem dois lados.',
      'O pensamento volta sempre às origens. Ele ensina a contar a história da família de um jeito novo, que liberta quem vem depois.',
      'A mente brinca e inventa. Ele ensina que uma ideia só ganha vida quando o coração também a assina.',
      'A mente se afia no ofício: observa, ordena, corrige. Ele ensina a usar essa lucidez para cuidar, e não para se cobrar.',
      'Você pensa melhor em conversa. Ele ensina a escutar até o fim, porque a frase do outro pode trazer a parte que faltava.',
      'A mente investiga o que se esconde. Ele ensina a dizer o difícil com verdade e delicadeza, para que a palavra cure em vez de expor.',
      'A mente quer o mapa inteiro, e não só a rua. Ele ensina a transformar informação em sabedoria, e certeza em pergunta viva.',
      'A palavra tem lugar público. Ele ensina a responder pelo que se diz e a emprestar a voz ao que precisa ser ouvido.',
      'As ideias circulam entre muitos. Ele ensina a pensar junto, onde ninguém é dono da resposta.',
      'O pensamento trabalha por baixo das palavras, em imagens e sonhos. Ele ensina a silenciar até que a intuição possa falar.'],
    venus: [null,
      'A beleza está no modo de chegar. Ela convida a ser amável sem se moldar ao gosto de todos.',
      'O amor gosta de forma, sabor e textura. Ela convida a ter sem se prender, e a reconhecer o próprio valor antes de pedir que alguém o confirme.',
      'O afeto mora na delicadeza da fala. Ela convida a aproximar os diferentes com uma palavra bondosa.',
      'O amor quer fazer ninho. Ela convida a pôr beleza na raiz e a fazer as pazes com o modo como se aprendeu a amar.',
      'O amor cria, celebra e se encanta. Ela convida a dar sem calcular a resposta.',
      'O amor se mostra no cuidado discreto. Ela convida a fazer bonito o que é simples e a aceitar também o cuidado dos outros.',
      'O amor procura a medida justa entre dois. Ela convida a uma harmonia que suporte a verdade.',
      'O amor não se contenta com a superfície. Ela convida à entrega sem posse, porque o que é partilhado a fundo muda os dois.',
      'O amor tem sede de horizonte: um povo, uma arte, uma ideia. Ela convida a amar o que é estrangeiro, fora e dentro de você.',
      'A beleza se torna ofício. Ela convida a levar harmonia ao mundo sem depender da aprovação dele.',
      'O amor se espalha em amizade. Ela convida a gostar das pessoas como são, e não só do ideal que as reúne.',
      'O amor se guarda em silêncio e se dá sem testemunhas. Ela convida a uma ternura que também inclua você.'],
    marte: [null,
      'A força chega antes. A tarefa é usar a coragem para abrir caminho, e não para passar por cima.',
      'O desejo quer conquistar e fazer render. A tarefa é lutar pelo que tem valor, sem medir a vida pelo que se conquistou.',
      'A palavra tem lâmina. A tarefa é cortar a confusão sem cortar as pessoas.',
      'A força se agita nas raízes. A tarefa é proteger a casa sem repetir nela batalhas antigas.',
      'O desejo vira jogo, paixão e obra. A tarefa é criar com ardor e deixar que o outro também vença.',
      'A energia precisa de trabalho, como um rio precisa de leito. A tarefa é agir com método e descansar antes que o corpo peça.',
      'A força desperta diante do outro. A tarefa é fazer do confronto um encontro: dizer com franqueza o que se quer, e querer também o bem de quem escuta.',
      'O desejo desce às profundezas e não teme a crise. A tarefa é vencer a si, e não ao outro.',
      'A coragem serve a uma verdade. A tarefa é caminhar até ela sem fazer da fé uma arma.',
      'A vontade sobe e constrói à vista de todos. A tarefa é perguntar a quem serve a conquista.',
      'A força se multiplica no grupo. A tarefa é lutar por uma causa sem fazer um adversário de quem pensa diferente.',
      'A força age por dentro, sem aparecer. A tarefa é dar um destino consciente ao que se cala, para que vire oração, arte ou cuidado.'],
    jupiter: [null,
      'A vida se alarga na sua presença. A confiança que você tem em si pode virar confiança para quem chega perto.',
      'A abundância começa no olhar. O que você recebe se multiplica quando circula.',
      'Cada conversa pode virar aula. O saber cresce quando você ensina com a alegria de quem ainda aprende.',
      'Há generosidade na raiz. A casa, a de dentro e a de fora, se engrandece quando abre espaço para mais gente.',
      'A alegria é mestra. Criar, amar e brincar alargam a alma quando não precisam provar nada.',
      'O sentido se esconde no trabalho pequeno. O serviço se amplia quando você vê, atrás da tarefa, a pessoa que ela ajuda.',
      'O outro abre o seu horizonte. A relação cresce quando cada um aceita aprender com o que o outro sabe.',
      'Há uma fé que só aparece na travessia. A perda se torna passagem quando você confia no que continua.',
      'A busca está no seu próprio campo. A sabedoria amadurece quando a verdade encontrada não fecha o caminho de quem encontrou outra.',
      'A vocação pede grandeza de propósito. O reconhecimento faz sentido quando aquilo que você alcança abre lugar para outros.',
      'A amizade alarga o mundo. Um ideal ganha corpo quando muitos o sonham sem disputar quem chegou primeiro.',
      'Há uma generosidade escondida na vida interior. A fé se aprofunda quando você se recolhe sem pressa de entender.'],
    saturno: [null,
      'A alma se veste de seriedade para chegar ao mundo. Com o tempo, a armadura vira coluna: firmeza por dentro, leveza por fora.',
      'O valor próprio é aprendido devagar. Com o tempo, a falta ensina a diferença entre o que se quer e o que basta.',
      'A palavra pesa antes de sair. Com o tempo, o silêncio de quem pensa se torna uma voz em que se confia.',
      'A raiz pede trabalho. Com o tempo, o dever herdado pode virar alicerce escolhido.',
      'A alegria chega pela disciplina. Com o tempo, o que foi criado com paciência fica de pé sozinho.',
      'O ofício é mestre. Com o tempo, a exigência amadurece em maestria e aprende a perdoar o erro.',
      'O encontro é coisa séria. Com o tempo, o compromisso deixa de ser peso e vira um chão que os dois constroem.',
      'A entrega é lenta, porque conhece o preço. Com o tempo, o medo de perder ensina o que não se perde.',
      'A fé precisa ser provada. Com o tempo, a dúvida honesta constrói uma verdade que a vida não derruba.',
      'A montanha é o seu campo natural. Com o tempo, a ambição se depura e a autoridade vira serviço.',
      'O lugar no grupo é conquistado por dentro. Com o tempo, poucos laços fiéis sustentam um ideal melhor do que muitos aplausos.',
      'Há um mestre escondido no silêncio. Com o tempo, a solidão deixa de ser isolamento e vira um lugar de escuta.'],
    urano: [null,
      'Algo em você chega antes do seu tempo. Ele desperta quem se acostumou a caber, a começar por você.',
      'O valor não segue a medida dos outros. Ele liberta do medo de perder e mostra riquezas que não se guardam em cofre.',
      'A ideia vem como relâmpago. Ele quebra a frase pronta, e pede que a descoberta seja dita de um jeito que se entenda.',
      'A raiz não aceita ser vaso. Ele renova a história da família e mostra que pertencer não exige repetir.',
      'A criação não pede licença. Ele acende o que é original em você e liberta o amor dos papéis decorados.',
      'A rotina precisa respirar. Ele desfaz o gesto mecânico, para que o trabalho volte a ser vivo.',
      'O encontro desperta. Ele pede relações em que duas pessoas livres escolhem ficar.',
      'A mudança vem de uma vez e clareia o que estava guardado. Ele solta laços que só o medo mantinha.',
      'O pensamento salta as fronteiras. Ele rompe a crença herdada, para que a fé seja descoberta em primeira mão.',
      'A vocação não cabe num molde. Ele abre um caminho que ainda não tinha nome, e pede coragem para servir ao novo sem desprezar o que veio antes.',
      'O futuro conversa com você. Ele reúne os diferentes em torno de uma ideia, e lembra que ser livre também é fazer parte.',
      'A intuição chega sem avisar, de um lugar anterior às palavras. Ele liberta, em silêncio, do que a alma já não precisa carregar.'],
    netuno: [null,
      'Os contornos são finos, e o mundo entra. A sensibilidade vira dom quando você sabe onde termina e onde o outro começa.',
      'O que tem preço e o que tem valor se confundem. A matéria ganha alma quando é usada com clareza e desapego.',
      'A palavra carrega música e imagem. Ela toca mais fundo quando a poesia não esconde a verdade.',
      'A casa de origem tem algo de sonho ou de saudade. Essa saudade encontra repouso quando o lar passa a ser também um lugar de dentro.',
      'O amor e a arte buscam o infinito. A inspiração encontra corpo quando você ama a pessoa real e termina a obra possível.',
      'O serviço nasce da compaixão. Ele se torna cura quando o cuidado com o outro não apaga o cuidado com você.',
      'No outro brilha algo do divino. O amor amadurece quando o véu cai e a ternura continua.',
      'As margens se dissolvem na intimidade e na perda. A entrega é sabedoria quando nasce da confiança, e não do cansaço.',
      'A fé tem sede de mar aberto. O sagrado se aproxima quando a devoção caminha junto com o discernimento.',
      'A vocação escuta um chamado que não se explica. O ideal chega ao mundo quando aceita forma, prazo e mãos.',
      'O sonho é de todos. A comunhão é real quando acolhe também as falhas de quem sonha junto.',
      'A vida interior é um oceano. O mergulho fortalece quando você volta à margem com algo para contar.'],
    plutao: [null,
      'Uma força antiga olha por trás do seu rosto. Ele renova a identidade muitas vezes, até ficar só o que é essencial.',
      'O apego e o valor são postos à prova. Ele tira o excesso, para que você descubra o que ninguém pode tirar.',
      'A palavra tem raiz funda e pode mudar quem a ouve. Ele transforma o pensamento, até que a mente não tenha medo do que sabe.',
      'Na raiz há histórias que pedem luz. Ele trabalha embaixo da casa, e o que é compreendido ali deixa de se repetir.',
      'Criar e amar mexem com a vida inteira. Ele desfaz o controle, para que a criação nasça livre de quem a criou.',
      'O trabalho e o corpo são lugares de renascimento. Ele desfaz o hábito que perdeu o sentido e devolve poder ao gesto simples.',
      'O encontro transforma na raiz. Ele mostra no outro a força que é sua, para que ela volte a você sem disputa.',
      'Está no seu próprio campo: uma forma morre, e outra nasce. Ele ensina que soltar também é poder.',
      'O estudo, a viagem e a fé não passam por você sem mudar quem você é. Ele leva cada saber até a raiz: uma visão antiga morre, e nasce uma verdade que é sua porque foi vivida.',
      'A obra passa por mortes e recomeços. Ele tira o cargo do centro, para que fique o propósito.',
      'Os grupos e os ideais tocam algo profundo. Ele depura as alianças, até que reste um sonho que não precise de poder.',
      'Há um tesouro no que foi esquecido. Ele desce ao fundo da memória e traz à luz uma força que estava sem nome.']
  };
  T.remete = {
    quiron: 'É por este campo que passa a ferida que ensina a cuidar. Ela tem um texto próprio em "Desafios e dons".',
    nodoNorte: 'É neste campo que a alma cresce, porque aqui ainda há o que aprender. A direção está em "O caminho da alma".'
  };

  root.LapisTextosCasas = T;
})(typeof window !== 'undefined' ? window : globalThis);
