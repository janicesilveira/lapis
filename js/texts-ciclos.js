/* Lápis — textos do relatório Ciclos da vida. */
(function (root) {
  const T = {};

  T.intro = 'A vida tem fases. Os planetas lentos voltam aos mesmos pontos do seu mapa em idades parecidas para todo mundo, e cada volta marca uma mudança. Para a astrologia esotérica, a crise não é castigo: ela tira uma satisfação antiga e, nessa falta, você começa a escutar a alma. Saber em que fase você está não apressa nada, mas ajuda a passar por ela com mais calma.';

  /* Fases do ciclo de Saturno, lidas como as fases da Lua (Rudhyar). */
  T.fase = [
    { ate: 45, nome: 'Semeadura', txt: 'Um ciclo acabou de começar. As escolhas de agora vão pesar nos próximos anos, mesmo que ainda não dê para ver o resultado.' },
    { ate: 90, nome: 'Brotar', txt: 'É uma fase de esforço. O novo já começou, mas o jeito antigo de viver ainda puxa você de volta.' },
    { ate: 135, nome: 'Crescente', txt: 'O que você começou pede ação. É tempo de construir, decidir e assumir compromissos, mesmo com problemas no caminho.' },
    { ate: 180, nome: 'Amadurecer', txt: 'É uma fase de ajustes: estudar, corrigir e melhorar o que você vem construindo.' },
    { ate: 225, nome: 'Plenitude', txt: 'O que você construiu nos últimos anos fica visível, para você e para os outros. É tempo de aproveitar o que deu certo e de reconhecer o que não deu.' },
    { ate: 270, nome: 'Partilha', txt: 'É tempo de dividir: ensinar, passar adiante o que aprendeu e entender o que viveu.' },
    { ate: 315, nome: 'Revisão', txt: 'O ciclo começa a terminar. É tempo de rever o que importa e deixar de lado o que já não serve.' },
    { ate: 360, nome: 'Recolhimento', txt: 'É o fim do ciclo. Uma fase mais quieta, boa para descansar, encerrar assuntos e preparar o próximo começo.' }
  ];

  /* Septênios: as estações de sete anos (Steiner e Lievegoed), com a ideia antiga das idades planetárias de Ptolomeu. */
  T.setenio = [
    { de: 0, ate: 7, nome: 'O corpo', pl: 'lua', txt: 'A criança forma o corpo e aprende pelo exemplo. O mundo deve ser bom.' },
    { de: 7, ate: 14, nome: 'O sentimento', pl: 'mercurio', txt: 'Tempo da imaginação, das histórias e da autoridade amorosa. O mundo deve ser belo.' },
    { de: 14, ate: 21, nome: 'O juízo', pl: 'venus', txt: 'A adolescência busca o próprio pensamento e os ideais. O mundo deve ser verdadeiro.' },
    { de: 21, ate: 28, nome: 'A alma que sente', pl: 'sol', txt: 'O jovem adulto experimenta, viaja, ama e erra. É tempo de descobrir.' },
    { de: 28, ate: 35, nome: 'A alma que organiza', pl: 'sol', txt: 'Depois do primeiro retorno de Saturno, chega a fase de construir: carreira, casa, família, competência.' },
    { de: 35, ate: 42, nome: 'A alma consciente', pl: 'sol', txt: 'A pergunta muda de "o que conquistei" para "quem eu sou". É o começo da crise do meio da vida.' },
    { de: 42, ate: 49, nome: 'A imaginação', pl: 'marte', txt: 'A força física começa a ceder e a força interior cresce. É hora de mudar o que for preciso, com coragem.' },
    { de: 49, ate: 56, nome: 'A inspiração', pl: 'jupiter', txt: 'A experiência vira sabedoria, e ensinar e aconselhar passam a dar sentido aos dias.' },
    { de: 56, ate: 63, nome: 'A intuição', pl: 'saturno', txt: 'Com o segundo retorno de Saturno, a vida pede o essencial: fica só o que é importante de verdade.' },
    { de: 63, ate: 200, nome: 'A liberdade', pl: 'saturno', txt: 'Steiner dizia que, a partir daqui, a vida é um presente. Cada ano pode ser vivido com mais liberdade, sem precisar provar nada.' }
  ];

  /* Eventos. cls: 'maior' entra nos grandes ritos; 'menor' só na linha do tempo. */
  T.ev = {
    sat90: { pl: 'saturno', nome: 'Quadratura crescente de Saturno', curto: 'primeiro teste do ciclo',
      txt: n => n === 1 ? 'Por volta dos 7 anos, a criança percebe que o mundo tem regras e que ela é alguém separado da família. Começa a vida escolar e a primeira consciência do dever.'
        : n === 2 ? 'Por volta dos 36 anos, o que foi escolhido no retorno de Saturno é posto à prova. É hora de firmar a estrutura ou corrigir o rumo com coragem.'
          : 'Por volta dos 66 anos, a vida pede que você decida o que ainda quer construir. Uma crise de ação: largar o que pesa e investir no essencial.' },
    sat180: { pl: 'saturno', nome: 'Oposição de Saturno', curto: 'o espelho do ciclo',
      txt: n => n === 1 ? 'Por volta dos 14 anos, a adolescência confronta pais, escola e regras. É o primeiro encontro com o mundo como algo a ser enfrentado.'
        : n === 2 ? 'Por volta dos 44 anos, você colhe o que construiu desde os 29 e vê com clareza o que funciona e o que não funciona. Os outros servem de espelho.'
          : 'Por volta dos 73 anos, é o tempo de olhar a obra da vida inteira com serenidade e reconhecer o que você deixa para os outros.' },
    sat270: { pl: 'saturno', nome: 'Quadratura minguante de Saturno', curto: 'revisão de valores',
      txt: n => n === 1 ? 'Por volta dos 21 anos, você deixa a adolescência e escolhe valores próprios. É o começo da vida adulta e de uma responsabilidade real.'
        : n === 2 ? 'Por volta dos 51 anos, o ciclo pede uma revisão profunda: o que fica, o que vai. Muitos mudam de vida para ser mais fiéis a si.'
          : 'Por volta dos 80 anos, é tempo de fazer um balanço e ficar com menos coisas e mais presença.' },
    sat0: { pl: 'saturno', nome: 'Retorno de Saturno', curto: 'a entrada numa nova idade', maior: true,
      txt: n => n === 1 ? 'Entre os 28 e os 30 anos, Saturno volta ao ponto onde estava quando você nasceu. É a verdadeira entrada na vida adulta: o que foi escolhido por pressão da família ou do meio cai, e fica o que é seu. Relações, trabalho e endereço costumam mudar. Liz Greene lembra que Saturno não castiga: ele ensina, e o que começa agora costuma durar.'
        : n === 2 ? 'Entre os 58 e os 60 anos, Saturno completa a segunda volta. É tempo de olhar para o que construiu, deixar as ambições que já não fazem sentido e orientar quem vem depois. Para Erin Sullivan, é quando você se torna a pessoa que um dia procurou para pedir conselho.'
          : 'Perto dos 88 anos, o terceiro retorno de Saturno fecha um grande ciclo. Nessa idade a vida se resume ao que foi verdadeiro e ao amor que você deu.',
      atravessar: n => n === 1 ? 'Ajuda escolher poucas coisas, fazer bem cada uma e aceitar que leva tempo.'
        : n === 2 ? 'Ajuda fazer um balanço com gratidão, ensinar o que sabe e simplificar a casa e a agenda.'
          : 'Ajuda contar a sua história a quem quiser ouvir e aceitar ajuda sem vergonha.' },
    ura90: { pl: 'urano', nome: 'Quadratura crescente de Urano', curto: 'o despertar da liberdade',
      txt: () => 'Por volta dos 21 anos, Urano pede independência. É a hora de romper com o que foi herdado e experimentar o próprio caminho, às vezes de forma brusca.' },
    ura180: { pl: 'urano', nome: 'Oposição de Urano', curto: 'o meio da vida', maior: true,
      txt: () => 'Entre os 38 e os 45 anos, conforme o ano em que se nasceu, Urano chega ao ponto oposto ao do seu nascimento. É o centro da crise do meio da vida. Jung dizia que, nessa idade, a energia que ia toda para fora começa a voltar para dentro. O que você deixou de lado para dar conta de tudo pede para ser vivido, e aparece uma vontade grande de liberdade.',
      atravessar: () => 'Não é preciso mudar tudo de uma vez. Comece pelo talento esquecido ou pela viagem adiada, e vá aos poucos.' },
    ura270: { pl: 'urano', nome: 'Quadratura minguante de Urano', curto: 'a liberdade madura',
      txt: () => 'Por volta dos 63 anos, Urano traz um novo sopro de liberdade. Aposentadoria, mudança de casa ou um novo estudo podem abrir uma fase surpreendentemente criativa.' },
    ura0: { pl: 'urano', nome: 'Retorno de Urano', curto: 'o ciclo completo',
      txt: () => 'Por volta dos 84 anos, Urano completa a sua volta. É uma chance de olhar a vida inteira e se sentir livre.' },
    net90: { pl: 'netuno', nome: 'Quadratura de Netuno', curto: 'o sonho em revisão', maior: true,
      txt: () => 'Por volta dos 41 anos, junto com a oposição de Urano, Netuno desfaz ilusões. Alguns ideais da juventude perdem a graça, e isso dói. Howard Sasportas, em Os deuses da mudança, mostra o outro lado: sai o que era falso e abre-se espaço para uma vida mais espiritual e mais atenta aos outros.',
      atravessar: () => 'Ajuda aceitar a tristeza pelos sonhos que não se cumpriram, cuidar do sono e ter momentos de silêncio, de arte ou de oração.' },
    net180: { pl: 'netuno', nome: 'Oposição de Netuno', curto: 'a entrega',
      txt: () => 'Por volta dos 80 anos, Netuno convida à entrega e à contemplação. As preocupações do dia a dia pesam menos.' },
    plu90: { pl: 'plutao', nome: 'Quadratura de Plutão', curto: 'um fim e um recomeço', maior: true,
      txt: a => `Aos ${a} anos, Plutão faz quadratura ao ponto onde estava no seu nascimento. Alguma coisa na sua vida chega ao fim para que outra possa começar. Assuntos de poder, de controle e de medo aparecem para ser resolvidos. A idade varia, porque Plutão anda mais depressa ou mais devagar em cada geração.`,
      atravessar: () => 'Ajuda não lutar contra o que já acabou e procurar a causa das coisas, com terapia, com escrita ou com uma conversa sincera. O que fica depois disso é muito firme.' },
    qui0: { pl: 'quiron', nome: 'Retorno de Quíron', curto: 'a ferida que cura', maior: true,
      txt: () => 'Por volta dos 50 anos, Quíron volta ao ponto do seu nascimento. Quíron é o centauro curador que não conseguia curar a própria ferida, e por isso ensinava a curar os outros. Melanie Reinhart mostra que, nesse retorno, a dor mais antiga volta a aparecer, e agora você já tem maturidade para entendê-la. Muitas pessoas descobrem aqui uma vontade de cuidar ou de ensinar.',
      atravessar: () => 'Ajuda falar dessa dor sem vergonha e dividir o que você aprendeu com ela.' },
    qui180: { pl: 'quiron', nome: 'Oposição de Quíron', curto: 'a ferida vista no outro',
      txt: () => 'Quíron chega ao ponto oposto ao do seu nascimento. Um ponto sensível aparece nas relações e pede para ser reconhecido, sem culpa.' },
    nod0: { pl: 'nodoNorte', nome: 'Retorno dos Nodos', curto: 'o reencontro com o propósito',
      txt: () => 'A cada 18 anos e meio, os Nodos da Lua voltam à posição do seu nascimento. São momentos de reencontro com a direção da alma: pessoas, chamados e oportunidades que lembram por que você veio.' },
    nod180: { pl: 'nodoNorte', nome: 'Inversão dos Nodos', curto: 'o caminho visto do avesso',
      txt: () => 'Os Nodos ficam invertidos em relação ao seu nascimento. É uma fase de soltar o passado e corrigir o rumo, às vezes por meio de despedidas.' },
    jup0: { pl: 'jupiter', nome: 'Retorno de Júpiter', curto: 'um novo ciclo de crescimento',
      txt: n => `A cada 12 anos, Júpiter volta ao seu lugar e abre um novo ciclo de crescimento, fé e expansão. ${['', 'Aos 12 anos, a criança se abre para o mundo.', 'Aos 24, vem a vontade de estudar, viajar e ver o mundo.', 'Aos 36, a vida pede mais sentido e generosidade.', 'Aos 48, a experiência vira sabedoria compartilhada.', 'Aos 60, a fé se renova.', 'Aos 72, a gratidão amplia o olhar.', 'Aos 84, a confiança que você cultivou faz companhia.'][n] || ''}` }
  };

  /* O que cada grande rito pede que se solte (n: qual das voltas de Saturno). */
  T.soltar = {
    sat0: n => n === 1 ? 'A alma pede que você deixe para trás a vida que os outros imaginaram para você. Pode agradecer por ela, porque ela também protegeu você. Mas agora a escolha é sua.'
      : n === 2 ? 'A alma pede que você pare de tentar provar alguma coisa. O que você fez já fala por si, e agora o prazer está em ajudar os outros a fazerem.'
        : 'A alma pede que você solte quase tudo, menos o amor. O nome e o que foi construído já não precisam de defesa.',
    ura180: () => 'O que pede para ir embora é a imagem que você criou para ter lugar entre os outros. Ela ajudou por muito tempo. A sua vida não está errada: ela só ficou pequena para quem você é hoje.',
    net90: () => 'O que vai embora é o sonho que servia só para impressionar. Fica aquilo em que você acredita mesmo quando ninguém confirma.',
    plu90: () => 'O que é preciso soltar é o controle. Você continua a ser quem é, mesmo quando muda tudo em volta.',
    qui0: () => 'Aqui não é preciso ter pressa de ficar sem a ferida. Você já é uma pessoa inteira com ela, e é por causa dela que entende tão bem a dor dos outros.'
  };

  T.agoraNada = 'Neste momento, nenhum grande ciclo está tocando o seu mapa. É um tempo para aproveitar, com calma, o que as últimas mudanças trouxeram.';
  T.casa = ['No seu mapa, isso acontece na <b>casa {n}</b>, {assunto}.', 'Você sente isso mais na <b>casa {n}</b>, {assunto}.', 'A área da vida que mais muda é a da <b>casa {n}</b>, {assunto}.', 'O assunto, para você, é o da <b>casa {n}</b>, {assunto}.'];
  T.perguntas = [
    'O que, na minha vida, ainda é escolha dos outros e precisa virar escolha minha?',
    'O que eu sinto que está terminando, e o que está começando ao mesmo tempo?',
    'O que eu quero ter construído quando chegar a próxima passagem?',
    'O que já me doeu e hoje me ajuda a entender os outros?'
  ];
  T.semente = 'Cada idade tem a sua beleza. A alma não envelhece: amadurece.';

  root.LapisTextosCiclos = T;
})(window);
