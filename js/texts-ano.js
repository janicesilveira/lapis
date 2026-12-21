/* Lápis — textos do relatório Ano pessoal (trânsitos dos próximos 12 meses). */
(function (root) {
  const T = {};

  T.intro = 'O mapa de nascimento é a semente. Os trânsitos são o tempo: os planetas que andam no céu hoje tocam os pontos do seu mapa e despertam, um a um, temas que já estavam em você. Os planetas lentos marcam as estações do ano; os eclipses, as viradas. Nada aqui é destino fechado. É um calendário de convites.';

  /* Profecção anual: técnica helenística (Vettius Valens, século II). A cada aniversário, uma casa do mapa assume o ano. */
  T.profeccaoIntro = 'Os astrólogos antigos, como Vettius Valens no século II, usavam uma técnica simples e bonita, a profecção: a cada aniversário, o Ascendente avança uma casa, e a sala que ele alcança dá o tema do ano. O planeta que rege essa sala é o senhor do ano, e tudo o que ele vive no céu fala mais alto para você.';
  T.prof = [null,
    'Um ano de recomeço centrado em você: corpo, imagem, iniciativa. A vida pede que você se coloque em primeiro lugar e escolha um novo rumo.',
    'Um ano para os recursos: dinheiro, talentos, o que você valoriza. Bom para firmar a base material e o senso de valor próprio.',
    'Um ano de movimento, estudo e conversa. Irmãos, vizinhos, cursos, escrita e pequenas viagens ganham peso.',
    'Um ano voltado para as raízes: casa, família, origem. Mudanças no lar e no mundo interior.',
    'Um ano de criação e de alegria: filhos, romances, arte, o prazer de se expressar. O coração quer brincar.',
    'Um ano de ajustes no cotidiano: trabalho, saúde, rotinas. Pequenos hábitos bem cuidados mudam muito.',
    'Um ano dos encontros: parcerias, casamento, sociedades, também os rivais. O outro vira espelho.',
    'Um ano de profundidade: crises que transformam, heranças, intimidade, recursos partilhados. Algo velho precisa ir.',
    'Um ano de horizonte: viagens longas, estudos superiores, fé, filosofia. A alma quer ampliar o sentido.',
    'Um ano de carreira e de visibilidade. Responsabilidades, reconhecimento e escolhas sobre o seu lugar no mundo.',
    'Um ano de amizades, grupos e projetos de futuro. Os sonhos coletivos ganham forma.',
    'Um ano de recolhimento e de preparação. Silêncio, espiritualidade, cuidado com o que está escondido. Encerra um ciclo de doze anos.'
  ];

  /* Planetas em trânsito: tema, convite harmônico, convite tenso. */
  T.pl = {
    jupiter: { nome: 'Júpiter', tema: 'crescimento, fé e oportunidade', harm: 'As portas se abrem com facilidade: aceite o convite, estude, viaje, diga sim.', tens: 'O excesso é o risco: prometer demais, gastar demais, esperar demais. Cresça com medida.', conj: 'Um novo ciclo de expansão começa aqui. Plante grande.' },
    saturno: { nome: 'Saturno', tema: 'amadurecimento, limites e responsabilidade', harm: 'O esforço rende e a estrutura se firma. Bom tempo para compromissos sérios.', tens: 'A vida testa o que é sólido. Pode haver peso, atraso ou cansaço: é o mestre pedindo foco e paciência.', conj: 'Uma fase de dar forma e assumir. O que você construir agora é para durar.' },
    urano: { nome: 'Urano', tema: 'liberdade, mudança e despertar', harm: 'Ideias novas chegam e a mudança vem com leveza. Experimente.', tens: 'Rupturas e surpresas sacodem o que estava preso. Mude por escolha antes que a vida mude por você.', conj: 'Um despertar: algo em você pede para ser autêntico, já.' },
    netuno: { nome: 'Netuno', tema: 'sensibilidade, sonho e espiritualidade', harm: 'A intuição e a inspiração crescem. Arte, oração e compaixão fluem.', tens: 'Confusão, cansaço ou desilusão podem aparecer. Não decida no nevoeiro; espere a névoa baixar.', conj: 'As fronteiras ficam finas. Um chamado espiritual ou artístico pede espaço.' },
    plutao: { nome: 'Plutão', tema: 'transformação profunda, poder e renascimento', harm: 'Uma força de regeneração está disponível. Mudanças profundas acontecem com menos dor.', tens: 'O que está podre vem à tona para ser transformado. Solte o controle e vá à raiz.', conj: 'Uma morte simbólica e um renascimento. Nada será como antes, e isso é bom.' },
    quiron: { nome: 'Quíron', tema: 'a ferida que cura', harm: 'Uma cura chega por meio de alguém, de um estudo ou de um gesto de cuidado.', tens: 'Uma dor antiga é tocada. Acolha-a com gentileza: é por ela que passa a cura.', conj: 'A ferida e o dom se encontram. Você pode ensinar o que mais lhe doeu.' }
  };
  T.asp = { conjuncao: 'em conjunção com', sextil: 'em sextil com', quadratura: 'em quadratura com', trigono: 'em trígono com', oposicao: 'em oposição a' };
  /* pontos natais */
  T.pt = {
    sol: { nome: 'o seu Sol', area: 'a sua identidade, a vitalidade e o propósito' },
    lua: { nome: 'a sua Lua', area: 'as emoções, a família e o que nutre você' },
    mercurio: { nome: 'o seu Mercúrio', area: 'a mente, a palavra, os estudos e os contratos' },
    venus: { nome: 'a sua Vênus', area: 'o amor, a beleza, os afetos e o dinheiro' },
    marte: { nome: 'o seu Marte', area: 'a coragem, o desejo e a energia de agir' },
    jupiter: { nome: 'o seu Júpiter', area: 'a fé, o crescimento e a visão de mundo' },
    saturno: { nome: 'o seu Saturno', area: 'as responsabilidades, as estruturas e o tempo' },
    asc: { nome: 'o seu Ascendente', area: 'o corpo, a imagem e o modo de começar' },
    mc: { nome: 'o seu Meio do Céu', area: 'a carreira, a vocação e o lugar no mundo' }
  };

  T.eclipse = {
    solar: 'Um eclipse solar é uma lua nova potente: uma semente plantada no escuro, que brota ao longo de seis meses.',
    lunar: 'Um eclipse lunar é uma lua cheia potente: algo chega ao fim, se revela ou se completa.',
    toca: 'Este eclipse cai perto {pt}, a {orb}° de distância: o tema {area} entra em virada.',
    casa: 'Ele acontece na sua sala {n}, {campo}.'
  };
  T.jupCasa = 'Júpiter, o planeta que abre caminhos, passa pela sua sala {n}: {campo}. É ali que a vida oferece mais neste período.';
  T.satCasa = 'Saturno, o mestre, passa pela sua sala {n}: {campo}. É ali que a vida pede mais trabalho e mais verdade.';
  T.perguntas = [
    'O que eu quero que este ano tenha feito por mim quando ele terminar?',
    'Que porta está se abrindo, e o que eu preciso largar para passar por ela?',
    'Onde a vida está me pedindo mais paciência, e onde está me pedindo mais coragem?',
    'Que semente eu planto no próximo eclipse?'
  ];
  T.semente = 'O céu propõe. Você escolhe o que plantar em cada estação.';

  root.LapisTextosAno = T;
})(window);
