/* Lápis — O mito da sua alma: mitologia grega e a tradição neoplatônica
   (Macróbio, Comentário ao Sonho de Cipião; Porfírio, O antro das ninfas). Textos em paráfrase. */
(function (root) {
  const M = {};

  M.intro = 'Os antigos liam o céu como um livro de histórias. Cada signo guarda um mito, cada planeta é um deus, e a carta inteira pode ser lida como uma jornada: a alma que parte, atravessa provas e volta para casa transformada.';

  /* As duas portas do céu (Porfírio e Macróbio). */
  M.portas = 'Na tradição neoplatônica que Porfírio e Macróbio transmitiram, o céu tem duas portas no solstício. Câncer é a <b>Porta dos Homens</b>, por onde a alma desce à matéria para nascer. Capricórnio é a <b>Porta dos Deuses</b>, por onde ela sobe de volta ao alto.';
  M.portaCasa = 'No seu mapa, a porta de descida (Câncer) se abre na casa {d}, {cd}: é ali que a alma se encarna, cria raízes e aprende a pertencer. A porta de subida (Capricórnio) fica na casa {s}, {cs}: é ali que a vida pede elevação, responsabilidade e sentido.';
  M.portaLuminar = {
    3: 'Você tem {quem} em Câncer, bem na Porta dos Homens. A sua alma conhece de perto a descida: o desejo de pertencer, de cuidar e de ter um lugar no mundo.',
    9: 'Você tem {quem} em Capricórnio, bem na Porta dos Deuses. A sua alma carrega a memória da subida: a vontade de se elevar, de construir algo que dure e de dar sentido ao esforço.'
  };
  M.duasPortas = 'Você nasceu com um luminar em cada porta. A vida inteira se joga no eixo entre pertencer e transcender, entre o ninho e a montanha.';

  /* A descida pelas esferas: as faculdades que a alma recebe de cada planeta (Macróbio I, 12). */
  M.esferasIntro = 'Macróbio conta que, ao descer pela Porta dos Homens, a alma atravessa as sete esferas e recebe um dom de cada planeta. O signo em que cada um estava quando você nasceu mostra o tom com que esse dom chegou até você.';
  M.esfera = {
    saturno: 'a razão e o entendimento',
    jupiter: 'a força de agir e de governar a própria vida',
    marte: 'o ardor, a coragem e o ímpeto',
    sol: 'a capacidade de sentir e de imaginar',
    venus: 'o desejo, que move para a beleza e para o outro',
    mercurio: 'a palavra e a arte de interpretar',
    lua: 'a força de crescer e de nutrir o corpo'
  };

  /* O herói do Sol: o mito que o signo solar encena. */
  M.heroi = [
    { mito: 'Jasão e o Velocino de Ouro', txt: 'O carneiro de lã dourada salvou Frixo e virou constelação; Jasão partiu com os argonautas para buscá-lo. O seu Sol encena a busca corajosa: a vida chama você a partir primeiro e a provar o seu valor na estrada.' },
    { mito: 'Europa e o touro branco', txt: 'Zeus se fez touro manso e belo para levar Europa através do mar, e dela nasceu um continente. O seu Sol encena a força que conquista pela doçura e pela beleza, e que transforma o que toca em terra fértil.' },
    { mito: 'Castor e Pólux', txt: 'Um gêmeo era mortal e o outro imortal. Quando Castor morreu, Pólux dividiu com ele a própria imortalidade, e os dois passaram a viver metade do tempo no céu e metade na terra. O seu Sol encena o diálogo entre duas naturezas que não se separam.' },
    { mito: 'O caranguejo e a Porta dos Homens', txt: 'O caranguejo que Hera mandou contra Héracles foi pequeno diante do herói, mas ganhou um lugar no céu, justamente na porta por onde as almas descem para nascer. O seu Sol encena a força de quem protege, guarda a memória e faz da casa um lugar sagrado.' },
    { mito: 'Héracles e o leão de Nemeia', txt: 'O primeiro trabalho de Héracles foi vencer o leão de pele invulnerável, que ele depois vestiu como manto. O seu Sol encena o coração que enfrenta a própria fera e transforma a força em nobreza e generosidade.' },
    { mito: 'Astreia e Perséfone', txt: 'Astreia, a virgem da justiça, foi a última divindade a deixar a terra; Perséfone, filha de Deméter, desce e volta a cada ano trazendo a colheita. O seu Sol encena a pureza que serve, cuida da colheita e devolve ordem ao mundo.' },
    { mito: 'Têmis e a balança', txt: 'A balança de Têmis pesa as coisas com justiça e foi posta no céu junto da virgem Astreia. O seu Sol encena a busca da harmonia: a alma aprende a si mesma no encontro e na medida justa entre o eu e o outro.' },
    { mito: 'Órion e o escorpião', txt: 'Órion, o caçador que se gabava de vencer qualquer criatura, foi vencido por um pequeno escorpião, e os dois foram postos em lados opostos do céu. O seu Sol encena a descida às profundezas, onde a morte de uma forma antiga faz nascer outra.' },
    { mito: 'Quíron, o centauro sábio', txt: 'Quíron, meio homem e meio cavalo, foi mestre de heróis e médico ferido que não podia curar a si mesmo. Abriu mão da imortalidade e virou estrelas. O seu Sol encena o arqueiro que mira o sentido e o mestre que ensina a partir da própria ferida.' },
    { mito: 'Pã e a cabra Amalteia', txt: 'A cabra Amalteia amamentou Zeus menino numa caverna; Pã, para fugir de Tífon, virou metade cabra e metade peixe. O seu Sol encena a escalada paciente da montanha, com os pés na terra e a memória das águas.' },
    { mito: 'Ganimedes, o portador da água', txt: 'Ganimedes foi levado ao Olimpo para servir a bebida dos deuses a todos. O seu Sol encena aquele que leva o que vem do alto para muitos: ideias, causas e futuros que pertencem a todos.' },
    { mito: 'Afrodite e Eros nos peixes', txt: 'Fugindo do monstro Tífon, Afrodite e Eros se lançaram no rio e viraram dois peixes unidos por um laço. O seu Sol encena a alma que se dissolve no todo para se salvar, e que aprende a amar sem perder o fio que a liga a si mesma.' }
  ];

  /* Ítaca: a Lua como a casa para onde a alma sempre volta (a imagem da Odisseia). */
  M.itacaIntro = 'Como Odisseu na <i>Odisseia</i>, toda alma faz a sua viagem movida pela saudade de casa. Ítaca, na sua carta, é a Lua em {signo}.';
  M.itaca = [
    'Voltar para casa, para você, é voltar a agir: estar em movimento, decidir rápido e sentir o próprio fogo aceso.',
    'Voltar para casa é voltar ao corpo: a mesa posta, a terra, o toque, o tempo lento das coisas que duram.',
    'Voltar para casa é ter com quem conversar: palavras, livros, perguntas e a leveza de ser ouvido.',
    'Voltar para casa é literalmente a casa: a família de sangue ou de escolha, a memória, o colo e o cuidado.',
    'Voltar para casa é ser visto e celebrado: brincar, criar e sentir que o coração tem lugar.',
    'Voltar para casa é pôr ordem: a rotina bem cuidada, o trabalho útil e o corpo em equilíbrio.',
    'Voltar para casa é estar em boa companhia: a harmonia, a beleza e o encontro em que há medida.',
    'Voltar para casa é a intimidade profunda: poucos vínculos, mas inteiros, e a verdade que não precisa se esconder.',
    'Voltar para casa é ter horizonte: viagem, estudo, fé e a sensação de que a vida tem sentido.',
    'Voltar para casa é ter chão firme: responsabilidade, uma obra para construir e a segurança que vem do esforço.',
    'Voltar para casa é estar entre os seus: amigos, grupos e a liberdade de ser diferente sem ser excluído.',
    'Voltar para casa é o silêncio que acolhe: a oração, a música, o mar e o sonho, onde a alma descansa no todo.'
  ];

  /* O deus que governa a carta (regente do Ascendente). */
  M.deus = {
    sol: 'Hélio, o Sol que tudo vê, conduz o seu carro de fogo de um lado a outro do céu. Ser governado por ele pede que você brilhe no seu lugar, sem medo de ocupar o centro.',
    lua: 'Selene percorre a noite e renova a sua luz a cada mês. Ser governado por ela pede que você honre os seus ciclos, as suas marés e a sua memória.',
    mercurio: 'Hermes, o mensageiro de sandálias aladas, é o único que transita entre o Olimpo, a terra e o mundo dos mortos. Ser governado por ele pede que você seja ponte e tradutor.',
    venus: 'Afrodite nasceu da espuma do mar e faz florescer o que toca. Ser governado por ela pede que você deixe a beleza e o amor conduzirem as escolhas.',
    marte: 'Ares é o deus da coragem e do combate. Ser governado por ele pede que você lute pelo que importa e aprenda a usar a força com propósito.',
    jupiter: 'Zeus, senhor do Olimpo, governa com largueza e generosidade. Ser governado por ele pede que você confie, amplie e se torne guia para outros.',
    saturno: 'Cronos, senhor do tempo e da antiga Idade de Ouro, ensina com lentidão e rigor. Ser governado por ele pede paciência, estrutura e a coragem de envelhecer bem.'
  };

  root.LapisMito = M;
})(typeof window !== 'undefined' ? window : globalThis);
