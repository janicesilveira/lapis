/* Lápis — textos do relatório Ano pessoal (os próximos 12 meses).
   Leitura esotérica: fala do ser, não do que vai acontecer. O trânsito é um chamado da alma à consciência
   (Alice Bailey, grupo LOGOS). Regra para texto novo: nada de previsão, de susto nem de promessa; nada de
   "vai vir", "pode aparecer", "chega". Só o que a alma aprende, e um convite ou uma pergunta.
   Cada frase aparece uma vez só na leitura. */
(function (root) {
  const T = {};

  /* As casas como campos de consciência. Completa "a casa 6, a ...". */
  T.sala = [null, 'da presença', 'do valor', 'da palavra', 'das raízes', 'da criação', 'do serviço', 'do encontro', 'da transformação', 'da busca de sentido', 'da obra no mundo', 'dos ideais', 'do silêncio'];

  /* Profecção anual (Vettius Valens, século II) lida como o campo onde a alma trabalha neste ano. */
  T.prof = [null,
    'Este ano a alma trabalha <b>na sua própria presença</b>. Antes de qualquer papel, existe alguém que olha pelos seus olhos. O trabalho é deixar que esse alguém ocupe o corpo inteiro, sem se defender e sem se desculpar.',
    'Este ano a alma trabalha <b>no sentido do valor</b>. Tudo o que você tem é emprestado, e só o que você é não se perde. O trabalho é soltar a mão do que dá segurança por fora, até sentir o que sustenta por dentro.',
    'Este ano a alma trabalha <b>na mente e na palavra</b>. A mente é uma ponte: de um lado, o que a alma sabe; do outro, o que se consegue dizer. O trabalho é aquietar o ruído para que a palavra saia limpa.',
    'Este ano a alma trabalha <b>nas raízes</b>. Existe uma casa por dentro, mais antiga do que a família e do que a infância. O trabalho é honrar de onde você veio e, ainda assim, lembrar que a sua origem é maior.',
    'Este ano a alma trabalha <b>no coração que cria</b>. Criar é o modo como a luz ganha forma por meio de você. O trabalho é deixar a alegria ser verdadeira, sem pedir licença nem aplauso.',
    'Este ano a alma trabalha <b>no serviço</b>. O sagrado se esconde no que se repete: o cuidado com o corpo, o ofício, o gesto simples. O trabalho é pôr presença onde havia só costume.',
    'Este ano a alma trabalha <b>no encontro</b>. O outro é um espelho, e às vezes mostra o que a gente ainda não reconhece como seu. O trabalho é olhar sem acusar e sem se perder.',
    'Este ano a alma trabalha <b>na entrega</b>. Há em você uma forma antiga que já cumpriu o seu papel. O trabalho é soltá-la com gratidão, porque o que você é de verdade não morre com ela.',
    'Este ano a alma trabalha <b>na busca de sentido</b>. A pergunta deixou de ser o que fazer e passou a ser para quê. O trabalho é caminhar em direção a uma verdade que você possa viver, e não apenas defender.',
    'Este ano a alma trabalha <b>na obra que você oferece ao mundo</b>. A vocação é a alma assumindo um compromisso. O trabalho é perguntar, diante de cada responsabilidade, a quem ela serve.',
    'Este ano a alma trabalha <b>no que é de todos</b>. Você faz parte de um grupo que talvez nunca se reúna numa sala, feito de gente que serve ao mesmo ideal. O trabalho é pertencer sem se apagar.',
    'Este ano a alma trabalha <b>em silêncio</b>. É o fim de um ciclo de doze, o momento em que a semente se recolhe com tudo o que aprendeu. O trabalho é escutar o que só se ouve quando a gente para de se explicar.'
  ];
  /* O que muda no aniversário. Completa "a alma passa a trabalhar ...". */
  T.vira = [null, 'na sua própria presença, e um ciclo novo de doze anos se abre', 'no sentido do valor', 'na mente e na palavra', 'nas raízes', 'no coração que cria', 'no serviço', 'no encontro', 'na entrega', 'na busca de sentido', 'na obra que você oferece ao mundo', 'no que é de todos', 'em silêncio, para fechar o ciclo'];

  /* As duas chaves. alma: o que o Ascendente chama a ser; pessoal: o que o Sol já sabe ser e oferece à alma. */
  T.alma = [
    'Ela chama você a deixar que a vontade nasça de uma ideia clara, e não da pressa.', 'Ela chama você a transformar desejo em aspiração, com a paciência de quem forja metal.', 'Ela chama você a reconciliar as duas vozes que tem por dentro.',
    'Ela chama você a alargar o colo, até que caiba nele quem não é da família.', 'Ela chama você a dizer "eu sou" com o coração, e a deixar que essa luz aqueça outros.', 'Ela chama você a guardar e nutrir, em silêncio, uma luz que ainda não tem nome.',
    'Ela chama você ao caminho do meio, onde os opostos deixam de brigar.', 'Ela chama você a vencer a si, com coragem e sem dureza.', 'Ela chama você a fixar os olhos numa meta que valha a vida.',
    'Ela chama você a subir, e a lembrar que a luz do alto é para iluminar o vale.', 'Ela chama você a verter o que sabe para quem tem sede.', 'Ela chama você a soltar as amarras e a servir por compaixão.'
  ];
  T.pessoal = [
    'É a parte sua que sabe começar, e que aprende a perguntar por quê.', 'É a parte sua que sabe sustentar, e que aprende a não segurar.', 'É a parte sua que sabe ligar tudo, e que aprende a se aquietar.', 'É a parte sua que sabe cuidar, e que aprende a não se esconder no cuidado.',
    'É a parte sua que sabe brilhar, e que aprende a brilhar para alguém.', 'É a parte sua que sabe aperfeiçoar, e que aprende a ter compaixão pelo que é imperfeito.', 'É a parte sua que sabe harmonizar, e que aprende a escolher.', 'É a parte sua que sabe ir ao fundo, e que aprende a voltar com as mãos abertas.',
    'É a parte sua que sabe buscar, e que aprende a chegar.', 'É a parte sua que sabe construir, e que aprende para quem constrói.', 'É a parte sua que sabe ver longe, e que aprende a ver quem está perto.', 'É a parte sua que sabe sentir o todo, e que aprende a ter contorno.'
  ];
  T.chama = {
    alma: 'Este ano o céu fala mais com a <b>chave da alma</b>. Deixe que ela vá à frente, mesmo sem entender tudo.',
    pessoal: 'Este ano o céu fala mais com a <b>chave pessoal</b>. A personalidade está sendo afinada, como um instrumento, para que a alma possa tocar.',
    ambas: 'Este ano o céu fala <b>com as duas ao mesmo tempo</b>. É uma oportunidade rara de pô-las na mesma direção, com a alma à frente.',
    nenhuma: 'Este ano o céu <b>não força nenhuma das duas</b>. A união entre elas fica a cargo da sua atenção, um pouco a cada dia.'
  };

  /* O senhor do ano como guia interior. */
  T.senhor = {
    sol: 'Ele guia pela pergunta mais simples de todas: quem está escolhendo, a alma ou o hábito?',
    lua: 'Ela guarda a memória e o que já foi. Ensina a acolher o passado sem morar nele.',
    mercurio: 'Ele é o mensageiro entre a alma e a mente. Ensina a escutar antes de explicar.',
    venus: 'Ela é o amor inteligente, que une o que parecia separado. Ensina a reconhecer a beleza como sinal do caminho.',
    marte: 'Ele é a força do guerreiro. Ensina que a verdadeira batalha é interior, e se vence com lealdade ao que é mais alto em você.',
    jupiter: 'Ele é a energia do amor e da sabedoria. Ensina a confiar e a compreender, em vez de acumular respostas.',
    saturno: 'Ele é o senhor das portas, o mestre que oferece oportunidade a quem aceita responsabilidade. Ensina que limite também é forma, e que sem forma a luz não pousa.'
  };

  /* Uma casa que concentra os chamados: a via do ano. */
  T.fio = [null,
    'Seja qual for o assunto de fora, a pergunta de dentro é uma só: quem é você, antes de qualquer resposta?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: o que em você não tem preço?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: que verdade pede a sua voz?',
    'Seja qual for o assunto de fora, a pergunta de dentro é uma só: onde você se sente em casa em si?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: o que quer nascer por meio de você?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: a quem serve o que você faz?',
    'Seja qual for o assunto de fora, a pergunta de dentro é uma só: o que o outro revela de você?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: o que já pode morrer em paz?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: em que você acredita quando ninguém pergunta?',
    'Seja qual for o assunto de fora, a pergunta de dentro é uma só: que obra leva a assinatura da sua alma?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: com quem você partilha o mesmo ideal?', 'Seja qual for o assunto de fora, a pergunta de dentro é uma só: o que o silêncio sabe a seu respeito?'
  ];

  /* Júpiter (onde a alma se abre) e Saturno (onde ela amadurece) pelas casas. */
  T.jup = [null,
    '<b>Quando você se permite ser</b>, sem encolher para caber.', '<b>Quando você reconhece a abundância que já existe</b>, e a deixa circular.', '<b>Quando você aprende com humildade</b> e ensina com simplicidade.', '<b>Na intimidade da sua casa interior</b>, onde nada precisa ser provado.',
    '<b>Pela alegria</b>. Criar, para você, é uma forma de oração.', '<b>Pelas mãos</b>. O amor cabe inteiro numa tarefa bem feita.', '<b>Diante do outro</b>, quando você o vê como alma também.', '<b>Na confiança</b>, quando você deixa de vigiar o que sente.',
    '<b>Quando a fé deixa de ser resposta</b> e volta a ser caminho.', '<b>Quando o seu trabalho vira oferta</b>.', '<b>Entre os que sonham junto</b>, sem precisar ser maior nem menor que ninguém.', '<b>No recolhimento</b>, onde a graça trabalha sem ser vista.'];
  T.sat = [null,
    '<b>Quando você assume a própria presença</b> e para de esperar permissão para ser.', '<b>Quando você separa o que vale do que apenas pesa</b>.', '<b>Quando a sua palavra e a sua vida dizem a mesma coisa</b>.', '<b>Quando você se torna o próprio abrigo</b>.',
    '<b>Quando você cria por fidelidade</b>, e não por aprovação.', '<b>Na constância</b>. A disciplina, aqui, é uma forma de amor.', '<b>Quando você ama o outro como ele é</b>, e não como espelho do que falta.', '<b>Quando você entrega o controle</b> e descobre que nada essencial se perde.',
    '<b>Quando a sua verdade aceita ser perguntada</b>.', '<b>Quando a autoridade nasce do serviço</b>.', '<b>Quando você escolhe a que ideal ser fiel</b>.', '<b>Na solidão bem vivida</b>, aquela que não é fuga.'];

  /* A nota de base: o planeta que domina a carta. */
  T.nota = {
    sol: 'a consciência de si, que ilumina sem precisar convencer', lua: 'a sensibilidade, que guarda e nutre', mercurio: 'a mente, que faz pontes entre o alto e o cotidiano', venus: 'o amor, que une', marte: 'a coragem, que se consagra a uma causa',
    jupiter: 'a sabedoria do coração, que amplia tudo o que toca', saturno: 'a responsabilidade, que dá forma ao espírito', urano: 'a liberdade, que desperta', netuno: 'a compaixão, que dissolve fronteiras', plutao: 'a vontade profunda, que liberta do que já morreu'
  };

  /* Os mestres do ano: que energia é essa e como a consciência responde a ela. f: aspectos fluidos; t: tensos. */
  T.voz = {
    jupiter: {
      f: 'Júpiter traz a energia do amor e da sabedoria. Ele não dá coisas: dá espaço por dentro. <b>Abra-se ao que é maior que você</b> e perceba como a compreensão cresce sem esforço.',
      t: 'Júpiter traz a energia do amor e da sabedoria, e aqui ela pede medida. O desejo de crescer é da alma; a pressa de possuir é da personalidade. <b>Aprenda a sentir a diferença</b>.'
    },
    saturno: {
      f: 'Saturno guarda a porta entre a personalidade e a alma. Este ano ela está entreaberta para quem se compromete. <b>Dê forma ao que você já sabe por dentro</b>, com paciência.',
      t: 'Saturno guarda a porta entre a personalidade e a alma, e pergunta com que intenção você quer passar. O limite que ele mostra é um professor. <b>Onde você endureceu, há um medo antigo pedindo luz</b>.'
    },
    urano: {
      f: 'Urano é o despertador da consciência. Com delicadeza, ele mostra que você é mais livre do que a imagem que fez de si. <b>Escute a intuição antes do hábito</b>.',
      t: 'Urano é o despertador da consciência. Ele sacode a forma para que a vida que mora nela respire. <b>Pergunte o que em você é essência e o que é só costume</b>, e fique do lado da essência.'
    },
    netuno: {
      f: 'Netuno é a sensibilidade que nos une a tudo. Ele afina o coração para a oração, a arte e a compaixão. <b>Deixe a fronteira entre você e o mundo ficar mais suave</b>.',
      t: 'Netuno dissolve as imagens, inclusive as que mais amamos. Quando o véu fica fino, é fácil confundir anseio com visão. <b>Peça clareza em silêncio</b> e deixe que a verdade se revele no seu tempo.'
    },
    plutao: {
      f: 'Plutão desce ao que ficou enterrado e devolve a força que estava presa ali. Para a alma, morte é libertação da forma. <b>Entregue o que já cumpriu o seu papel</b>.',
      t: 'Plutão toca o apego mais fundo, aquele que se confunde com identidade. A alma não teme esse fogo, porque sabe que ele só consome o que não é ela. <b>Solte, e veja o que permanece</b>.'
    },
    quiron: {
      f: 'Quíron é o curador ferido. Ele lembra que a sua sabedoria nasceu também do que doeu. <b>Ofereça essa sabedoria</b>, a começar por você.',
      t: 'Quíron é o curador ferido. Ele aponta o lugar onde você se julgou insuficiente, porque é por essa fresta que a compaixão entra. <b>Olhe para ela com a ternura que daria a uma criança</b>.'
    }
  };

  /* O chamado de cada encontro, em uma frase para a consciência. */
  T.toque = {
    jupiter: {
      sol: 'O seu eu se alarga até perceber que a luz que tem não é só sua.', lua: 'O coração aprende que nutrir e ser nutrido são o mesmo gesto.', mercurio: 'O pensamento se abre à sabedoria: menos opinião, mais compreensão.', venus: 'O amor se amplia, do afeto por alguém para a capacidade de amar.',
      marte: 'A sua força pede uma direção que inclua os outros.', jupiter: 'Um ciclo de sentido recomeça. Que fé é sua, vivida, e não herdada?', saturno: 'A confiança e a prudência se sentam à mesma mesa dentro de você.', asc: 'A alma pede mais espaço no seu modo de estar com os outros.', mc: 'A vocação pergunta se o que você faz é grande o bastante para o que você é.'
    },
    saturno: {
      sol: 'Quem é você sem o esforço de ser alguém? Dessa resposta nasce a autoridade verdadeira.', lua: 'A criança interior e o mestre interior aprendem a se falar com respeito.', mercurio: 'O silêncio educa a mente. Só depois dele a palavra tem peso.', venus: 'O amor se torna escolha: menos encanto, mais fidelidade ao essencial.',
      marte: 'A vontade aprende a esperar a hora da alma.', jupiter: 'O ideal pede encarnação: um passo real em nome do que você acredita.', saturno: 'Você se vê diante da própria estrutura. O que nela serve à alma, e o que serve ao medo?', asc: 'A máscara cansa, e a presença descansa. Deixe a segunda aparecer.', mc: 'A responsabilidade se revela como vocação: responder ao que a vida pede de você.'
    },
    urano: {
      sol: 'A identidade que você construiu se abre. Atrás dela há alguém mais livre, e mais você.', lua: 'O apego ao conhecido afrouxa, e a segurança passa a morar mais dentro.', mercurio: 'A intuição atravessa o raciocínio como um relâmpago. Confie no clarão e depois o traduza.', venus: 'Amar sem prender: a alma ensina que o vínculo verdadeiro respira.',
      marte: 'O impulso pede consciência, para que a força liberte em vez de ferir.', jupiter: 'A sua visão de mundo se alarga para além do que foi ensinado.', saturno: 'O antigo e o novo conversam em você. Guarde o princípio, renove a forma.', asc: 'O modo como você se mostra quer alcançar quem você já é.', mc: 'O seu lugar no mundo pede verdade, mais do que reconhecimento.'
    },
    netuno: {
      sol: 'O eu se torna transparente. O que passa por você é maior do que você.', lua: 'A sua sensibilidade se afina. Sinta com o outro sem deixar de sentir a si.', mercurio: 'A mente se cala e contempla. Há saberes que só se dão por imagem.', venus: 'O amor pessoal toca o amor sem objeto, aquele que simplesmente é.',
      marte: 'A vontade se rende e se oferece. Agir também pode ser uma prece.', jupiter: 'A fé se despe das imagens e fica só a presença.', saturno: 'As certezas amolecem, e aí cabe a confiança.', asc: 'As fronteiras se afinam. Que a sua presença seja um lugar de paz, também para você.', mc: 'O trabalho pergunta pelo sagrado que há nele.'
    },
    plutao: {
      sol: 'Uma imagem de si se consome, e o centro permanece. Descanse nesse centro.', lua: 'O que foi guardado na memória pede luz e libertação.', mercurio: 'O pensamento desce à raiz e deixa de temer o que encontra.', venus: 'O amor se purifica da posse e descobre a sua profundidade.',
      marte: 'O poder pessoal se ajoelha diante de uma vontade maior.', jupiter: 'A verdade que você defende passa pelo fogo. O que restar é seu.', saturno: 'As defesas antigas podem descansar. Já cumpriram o seu dever.', asc: 'O olhar se aprofunda. Você se vê sem disfarce, e isso é liberdade.', mc: 'A obra se purifica da ambição e mostra a sua razão de ser.'
    },
    quiron: {
      sol: 'O direito de ser não precisa ser conquistado. Você já o tem.', lua: 'A alma acolhe no colo a parte sua que se sentiu sem colo.', mercurio: 'A sua voz, com todas as falhas, é o instrumento que a alma escolheu.', venus: 'O amor vem antes de qualquer merecimento. Sempre veio.',
      marte: 'A força que se feriu aprende a proteger sem atacar.', jupiter: 'A fé ferida se torna mais humana, e por isso mais verdadeira.', saturno: 'A exigência se converte em cuidado. O mestre em você também sabe ser gentil.', asc: 'A sua vulnerabilidade é uma porta, e não uma falha.', mc: 'A ferida se faz ofício: o que você compreendeu sofrendo pode servir a alguém.'
    }
  };
  T.retorno = {
    jupiter: 'Júpiter reencontra o lugar que ocupava quando você nasceu. A alma renova a sua confiança na vida.',
    saturno: 'Saturno reencontra o lugar que ocupava quando você nasceu. A alma pergunta, com seriedade e amor: esta vida que você construiu é sua?'
  };

  /* Mês a mês: a luz do signo em que o Sol caminha e a casa que ela ilumina. */
  T.luz = [
    'É o <b>primeiro impulso</b>, a hora em que a alma decide nascer.', 'O <b>olho se abre</b>, e a matéria se revela sagrada.', 'Dois irmãos conversam em você: <b>o que passa e o que fica</b>.', 'A alma constrói <b>um abrigo</b> para morar no mundo.',
    'O <b>coração desperta</b> e sabe quem é.', 'Algo divino <b>cresce em segredo</b>, no que é humilde.', 'Entre uma respiração e outra, os opostos se olham. É o tempo da <b>pausa</b>.', 'Na <b>prova</b>, a alma se descobre mais forte do que o medo.',
    '<b>Um só alvo</b>, e o silêncio de quem mira.', 'No <b>alto da montanha</b>, a ambição se ajoelha.', 'O que é meu <b>pertence ao todo</b>.', 'A <b>compaixão</b> devolve todas as águas ao mar.'
  ];
  T.ilumina = [null,
    'Como é estar em si, sem nenhum papel?', 'O que continuaria tendo valor se ninguém mais o visse?', 'Antes de falar, escute de onde vem a voz.', 'Agradeça aos que vieram antes, e sinta-se livre.',
    'Que alegria é só sua, e pede espaço?', 'Escolha um gesto de todo dia e faça-o como quem reza.', 'O que você vê no outro que também mora em você?', 'Fique ao lado do que se transforma, sem apressar.',
    'Para onde aponta o seu desejo mais limpo?', 'O que na sua obra é oferta, e o que ainda é prova?', 'Por que futuro o seu coração já trabalha?', 'Dê ao silêncio alguns minutos por dia, sem pedir nada.'];
  T.mesmaSala = ['A casa é a mesma do mês anterior. Escute se algo amadureceu ali.', 'A casa se repete. Fique um pouco mais, há camadas aqui.', 'A casa não muda. Muda quem olha.'];

  /* Eclipses: solar, a luz de fora se cala; lunar, a memória se cala. */
  T.solar = ['No eclipse solar, a luz de fora se cala por um instante. Acenda a de dentro.', 'De novo o Sol se cobre. O que em você continua brilhando sem ele?', 'Mais uma vez a luz se recolhe, e a alma aprende a ver no escuro.'];
  T.lunar = ['No eclipse lunar, a Lua, que guarda o passado, fica na sombra. Deixe descansar uma lembrança que ainda define você.', 'A Lua se cobre outra vez. Quem é você sem a história que costuma contar a seu respeito?', 'Outro véu passa pela Lua. Respire, e agradeça ao que foi.', 'A Lua se recolhe mais uma vez, e o presente fica nítido.'];
  T.eclToca = 'Ele acontece perto {pt}: leve essa contemplação mais a fundo.';

  T.pl = { jupiter: 'Júpiter', saturno: 'Saturno', urano: 'Urano', netuno: 'Netuno', plutao: 'Plutão', quiron: 'Quíron' };
  T.asp = { conjuncao: 'em conjunção com', sextil: 'em sextil com', quadratura: 'em quadratura com', trigono: 'em trígono com', oposicao: 'em oposição a' };
  T.pt = { sol: 'o seu Sol', lua: 'a sua Lua', mercurio: 'o seu Mercúrio', venus: 'a sua Vênus', marte: 'o seu Marte', jupiter: 'o seu Júpiter', saturno: 'o seu Saturno', asc: 'o seu Ascendente', mc: 'o seu Meio do Céu' };
  /* O que cada ponto é em você. */
  T.ser = { sol: 'quem você é', lua: 'a sua memória', mercurio: 'a sua mente', venus: 'o seu amor', marte: 'a sua vontade', jupiter: 'a sua fé', saturno: 'a sua maturidade', asc: 'o chamado da alma', mc: 'a sua vocação' };

  /* Para refletir: a pergunta da casa do ano. */
  T.pergSala = [null,
    'O que muda em você quando não precisa ser ninguém?', 'O que você continua segurando por medo, e não por amor?', 'Que palavra sua ainda não teve coragem de nascer?', 'O que você herdou que já pode agradecer, e devolver?',
    'O que você criaria se ninguém fosse olhar?', 'O que há de sagrado no que você faz todos os dias?', 'Em que relação você consegue aparecer por inteiro?', 'O que já terminou, e você ainda carrega?',
    'Que certeza sua pede para morrer, para que a fé cresça?', 'Se o cargo e o nome sumissem, o que da sua obra ficaria?', 'A que ideal a sua vida já serve, mesmo sem você perceber?', 'O que o seu silêncio tenta dizer há muito tempo?'];
  T.pergPl = {
    jupiter: 'Onde você confunde ter mais com ser mais?', saturno: 'Que responsabilidade, se aceita com amor, deixaria de ser peso?', urano: 'De que imagem de si você já pode se libertar?',
    netuno: 'O que em você sabe, mesmo sem provas?', plutao: 'Se tudo o que é forma passasse, o que ainda seria você?', quiron: 'Que ferida sua já se tornou compaixão?'
  };
  /* "Como você chega a este ano?": a única pergunta que não vem do céu. A resposta muda o tom da leitura.
     nome: botão; abre: a primeira fala; sala: encontro com o ano (quieto, ativo ou de trato com a vida);
     visita: diante do mestre mais forte do ano, em aspecto fluido (f) ou tenso (t); meses: como ler o calendário; pergunta: a reflexão. */
  T.momento = {
    comecando: { nome: 'Começando algo', abre: 'você chega a este ano <b>com algo nas mãos que ainda está no começo</b>. É normal ter mais vontade do que certeza.',
      sala: { quieto: 'O ano, porém, é mais de raiz do que de folha. Comece sem pressa de mostrar.', ativo: 'E o ano combina com isso: ele chama a alma a se afirmar.', trato: 'O ano pede que o começo ganhe corpo no cotidiano e na relação com os outros.' },
      visita: { f: 'Para quem está começando, é um apoio discreto: firme a intenção antes da forma.', t: 'Para quem está começando, este mestre pergunta se o começo nasce do desejo ou da alma. Fique com a pergunta sem pressa.' },
      meses: 'Como você está começando, volte de vez em quando ao primeiro mês e pergunte se a intenção continua a mesma.', pergunta: 'O que você precisa proteger neste começo, até que ele se sustente?' },
    colhendo: { nome: 'Colhendo', abre: 'você chega a este ano <b>na hora da colheita</b>. Houve trabalho antes, e ele merece ser visto, a começar por você.',
      sala: { quieto: 'O ano é quieto, bom para saborear o fruto por dentro antes de plantar de novo.', ativo: 'O ano chama você a mais. Responda com o que em você já amadureceu.', trato: 'O ano convida a pôr a colheita a serviço.' },
      visita: { f: 'Para quem está colhendo, ele ensina a receber com humildade e a repartir com alegria.', t: 'Para quem está colhendo, ele ensina a distinguir a obra de quem a fez. Você é mais do que os seus frutos.' },
      meses: 'Como você está colhendo, leia cada mês como um agradecimento.', pergunta: 'O que esta colheita ensinou a você sobre quem você é?' },
    crise: { nome: 'Atravessando uma crise', abre: 'você chega a este ano <b>no meio de uma travessia difícil</b>. Então vamos devagar. Nada do que vem a seguir é cobrança.',
      sala: { quieto: 'O ano não pede pressa nem desempenho. Pede que você se escute.', ativo: 'O ano chama a vontade, e hoje a sua vontade pode ser só continuar respirando. Basta.', trato: 'O ano se apoia no que é simples: um gesto, uma presença, uma tarefa feita com cuidado.' },
      visita: { f: 'Você não está só nesta travessia. Há em você um lugar que a crise não alcança, e este mestre conhece o caminho até lá.', t: 'Este mestre não cobra nada de quem está sofrendo. Ele só senta ao lado e lembra: você é quem atravessa, não o que está desabando.' },
      meses: 'Leia um mês por vez, só o que está perto. E, se o peso for grande demais, procure alguém de confiança ou um profissional: atravessar com companhia é mais leve.', pergunta: 'Quem pode atravessar isto com você, e o que você poderia pedir a essa pessoa?' },
    transicao: { nome: 'Em transição', abre: 'você chega a este ano <b>entre uma margem e outra</b>. O que era já não serve, o que vem ainda não tem nome, e isso cansa.',
      sala: { quieto: 'O ano protege quem está no meio do caminho: ele pede silêncio antes de resposta.', ativo: 'O ano chama para a outra margem. Vá, mesmo sem ver tudo.', trato: 'O ano lembra que ninguém atravessa sem o outro e sem os pés no chão.' },
      visita: { f: 'Para quem está em transição, ele é uma ponte entre quem você foi e quem está se tornando.', t: 'Para quem está em transição, ele guarda a porta. Só passa o essencial, e o essencial é o que você é.' },
      meses: 'Como você está em transição, demore-se nos eclipses: neles a luz some por um instante, e a gente aprende a confiar no escuro.', pergunta: 'O que você ainda carrega da margem de onde saiu?' },
    calmaria: { nome: 'Em calmaria', abre: 'você chega a este ano <b>em águas calmas</b>. Que bom. Nem toda fase precisa de um grande acontecimento.',
      sala: { quieto: 'O ano segue no mesmo tom, e o convite é ir mais para dentro, sem se acomodar.', ativo: 'O ano pede mais presença. A sua calma pode sustentar isso.', trato: 'O ano convida a levar essa calma para os gestos de cada dia.' },
      visita: { f: 'Para quem está em calmaria, ele convida a descer um andar: a superfície já está em paz.', t: 'Para quem está em calmaria, ele pergunta se a paz é presença ou sono. Só você sabe responder.' },
      meses: 'Como você está em calmaria, escolha uma só destas perguntas e more nela o ano inteiro.', pergunta: 'Esta calma é descanso ou é espera?' },
    energia: { nome: 'Com energia e motivação', abre: 'você chega a este ano <b>com o tanque cheio</b>. Há vontade, e a vontade é a centelha com que a alma acende a vida.',
      sala: { quieto: 'O ano é mais quieto do que você, e pede que essa força trabalhe para dentro primeiro.', ativo: 'O ano acompanha o seu passo. O cuidado é escolher uma direção e não se espalhar.', trato: 'O ano mostra onde pôr a sua força: no serviço e no encontro.' },
      visita: { f: 'Para quem está com energia, ele pede uma oferta: a quem serve toda essa força?', t: 'Para quem está com energia, ele ensina o intervalo. A alma também fala entre um gesto e outro.' },
      meses: 'Como você está com energia, faça de cada mês uma pausa: leia, feche os olhos, e só depois aja.', pergunta: 'Para onde vai a sua força quando ninguém está pedindo nada?' }
  };
  T.jeitoSala = [null, 'ativo', 'trato', 'ativo', 'quieto', 'ativo', 'trato', 'trato', 'quieto', 'ativo', 'ativo', 'trato', 'quieto'];
  T.semente = 'O céu não decide por você. Ele chama, e a alma responde.';

  root.LapisTextosAno = T;
})(typeof window !== 'undefined' ? window : globalThis);
