/* Lápis — textos do relatório Vocação da Alma.
   Regra para texto novo: falar do ser e do que a alma aprende, nunca do que vai acontecer (nada de previsão, sorte ou promessa). */
(function (root) {
  const T = {};

  T.intro = 'Vocação vem do latim vocare, chamar. Não é só o que você faz para viver: é <b>aquilo que a vida chama você a ser e a oferecer</b>. No mapa:';
  T.introPontos = [['O chamado', 'aparece no alto do céu (no Meio do Céu e na sala 10).'], ['O trabalho de cada dia', 'mora na sala 6.'], ['Os talentos e o valor que você dá a eles', 'moram na sala 2.']];
  T.introFim = 'E por trás de tudo está a pergunta que Alice Bailey fazia: <b>a que serviço a alma veio?</b>';

  /* Campos de trabalho por signo (para MC, Sol e regente do MC). */
  T.campos = [
    ['empreender e liderar', 'esporte e movimento', 'cirurgia, emergência e resgate', 'começar projetos e negócios'],
    ['finanças e patrimônio', 'gastronomia, agricultura e natureza', 'arte, música e design', 'construção, artesanato e beleza'],
    ['comunicação e jornalismo', 'ensino e escrita', 'comércio e vendas', 'tecnologia, redes e tradução'],
    ['cuidado e acolhimento', 'educação infantil e família', 'nutrição, hotelaria e casa', 'história, memória e patrimônio'],
    ['artes cênicas e criação', 'direção e liderança visível', 'trabalho com crianças e juventude', 'moda, entretenimento e cultura'],
    ['saúde e terapias', 'análise, pesquisa e organização', 'serviço, qualidade e ofícios minuciosos', 'nutrição, ecologia e cuidado com o corpo'],
    ['direito, mediação e diplomacia', 'arte, estética e design', 'relações públicas e parcerias', 'aconselhamento e consultoria'],
    ['psicologia e psicanálise', 'investigação e pesquisa', 'finanças, heranças e crises', 'medicina, cura e transformação'],
    ['ensino superior e filosofia', 'viagens, turismo e culturas', 'direito, ética e espiritualidade', 'editoras e grandes ideias'],
    ['gestão e administração', 'política e instituições', 'engenharia e arquitetura', 'carreiras de longo prazo e autoridade'],
    ['tecnologia e inovação', 'ciência e pesquisa de ponta', 'causas sociais e coletivos', 'astrologia e saberes de vanguarda'],
    ['artes, música e cinema', 'terapias, cura e espiritualidade', 'trabalho social e voluntariado', 'oceano, fotografia e imaginação']
  ];

  /* Regente do Meio do Céu nas casas. */
  T.regCasa = [null,
    'O regente do seu Meio do Céu está na sala 1: a vocação passa pela sua própria pessoa. Você é a sua obra; o seu jeito de ser é o seu cartão de visita.',
    'O regente do seu Meio do Céu está na sala 2: a vocação se realiza ao dar forma e valor aos seus talentos, e o trabalho tende a ter ligação direta com recursos e dinheiro.',
    'O regente do seu Meio do Céu está na sala 3: a vocação passa pela palavra, pelo ensino, pela troca e pelo movimento.',
    'O regente do seu Meio do Céu está na sala 4: a vocação tem raiz na casa, na família ou na origem. Trabalhar em casa ou com o que é seu pode ser o caminho.',
    'O regente do seu Meio do Céu está na sala 5: a vocação pede criação, alegria e expressão pessoal. Trabalho sem coração não serve.',
    'O regente do seu Meio do Céu está na sala 6: a vocação se cumpre no serviço, no ofício bem feito e na arte do cuidado diário.',
    'O regente do seu Meio do Céu está na sala 7: a vocação acontece com o outro: sociedades, clientes, parcerias e atendimento.',
    'O regente do seu Meio do Céu está na sala 8: a vocação mexe com o que é profundo: crises, recursos alheios, psicologia e transformação.',
    'O regente do seu Meio do Céu está na sala 9: a vocação pede horizonte: ensinar, viajar, publicar, buscar sentido.',
    'O regente do seu Meio do Céu está na própria sala 10: a vocação é forte e clara, e pede visibilidade e responsabilidade pública.',
    'O regente do seu Meio do Céu está na sala 11: a vocação se cumpre em grupo, em redes e em projetos que servem ao futuro coletivo.',
    'O regente do seu Meio do Céu está na sala 12: a vocação tem algo de oculto ou espiritual. Hospitais, retiros, arte silenciosa e serviço aos que sofrem.'
  ];

  /* Planetas na sala 10. */
  T.na10 = {
    sol: 'O Sol na sala 10 pede que você brilhe em público: a carreira é parte da sua identidade.',
    lua: 'A Lua na sala 10 traz uma vocação de cuidado e contato com o público, e uma carreira que muda por fases.',
    mercurio: 'Mercúrio na sala 10 faz da palavra e da inteligência o seu instrumento de trabalho.',
    venus: 'Vênus na sala 10 traz graça, diplomacia e talento para a beleza no trabalho.',
    marte: 'Marte na sala 10 dá ambição e coragem: você precisa conquistar o seu lugar com as próprias mãos.',
    jupiter: 'Júpiter na sala 10 pede uma obra que tenha sentido: a vocação tem a ver com ensinar, orientar e ampliar.',
    saturno: 'Saturno na sala 10 constrói devagar uma autoridade sólida. O tempo, aqui, não é atraso: é o mestre que ensina o ofício por dentro.',
    urano: 'Urano na sala 10 pede uma carreira livre e original. Cada mudança de rumo pergunta o que é essência e o que era só costume.',
    netuno: 'Netuno na sala 10 traz uma vocação de inspiração, arte ou serviço espiritual. O cuidado é não se perder em ilusões.',
    plutao: 'Plutão na sala 10 dá força de transformação e poder. A vocação se purifica quando a ambição dá lugar ao propósito.',
    quiron: 'Quíron na sala 10 transforma uma ferida ligada ao reconhecimento em vocação de cura e ensino.',
    nodoNorte: 'O Nodo Norte na sala 10 diz que a alma veio para assumir um lugar no mundo, com responsabilidade.'
  };

  /* Elemento dominante: o modo de trabalhar. */
  T.modo = {
    fogo: 'Com fogo forte, você trabalha por entusiasmo. Precisa de desafio, autonomia e sentido; a rotina sem propósito apaga a sua chama.',
    terra: 'Com terra forte, você trabalha por construção. Precisa de resultados concretos, método e tempo para fazer bem feito.',
    ar: 'Com ar forte, você trabalha por ideias e contatos. Precisa de troca, variedade e espaço para pensar e comunicar.',
    agua: 'Com água forte, você trabalha por vínculo. Precisa sentir que o que faz cuida de alguém e tem alma.'
  };

  /* Signo na porta da sala 6: o trabalho de cada dia. */
  T.casa6 = [
    'Com Áries na porta da sala 6, o dia a dia pede ritmo rápido, iniciativa e tarefas que tenham começo e fim.',
    'Com Touro na porta da sala 6, o dia a dia pede constância, conforto e tempo: você rende melhor sem pressa.',
    'Com Gêmeos na porta da sala 6, o dia a dia pede variedade, conversa e várias tarefas ao mesmo tempo.',
    'Com Câncer na porta da sala 6, o dia a dia pede um ambiente acolhedor, quase familiar, para render.',
    'Com Leão na porta da sala 6, o dia a dia pede reconhecimento e espaço para pôr o seu toque pessoal no que faz.',
    'Com Virgem na porta da sala 6, o ofício é um caminho de aperfeiçoamento: método, cuidado e utilidade.',
    'Com Libra na porta da sala 6, o dia a dia pede harmonia, beleza no ambiente e trabalho em parceria.',
    'Com Escorpião na porta da sala 6, o dia a dia pede profundidade e foco total; tarefas superficiais cansam.',
    'Com Sagitário na porta da sala 6, o dia a dia pede liberdade, movimento e um sentido maior para cada tarefa.',
    'Com Capricórnio na porta da sala 6, o dia a dia pede estrutura, metas claras e responsabilidade.',
    'Com Aquário na porta da sala 6, o dia a dia pede autonomia, horários flexíveis e espaço para inovar.',
    'Com Peixes na porta da sala 6, o dia a dia pede um trabalho com alma, sensível, e pausas para recarregar.'
  ];

  /* Signo na porta da sala 2: talentos e dinheiro, pelo elemento. */
  T.casa2 = {
    fogo: 'O seu valor circula quando você tem iniciativa e coragem de se lançar. O seu talento maior é inspirar.',
    terra: 'O seu valor circula pelo trabalho paciente e pelo que é concreto. O seu talento maior é construir valor que dura.',
    ar: 'O seu valor circula pelas ideias, pela palavra e pelas conexões. O seu talento maior é ligar pessoas e saberes.',
    agua: 'O seu valor circula pelo cuidado, pela intuição e pela confiança. O seu talento maior é perceber o que o outro precisa.'
  };

  T.ondeIntro = 'O mesmo céu do seu nascimento, visto de outra cidade, muda de lugar nas casas. Na relocação, procuramos as cidades onde os planetas da vocação ficam no alto do céu, perto do Meio do Céu ou dentro da sala 10. O lugar não muda quem você é: ele põe à vista uma parte sua que, em casa, trabalha mais escondida.';
  T.ondePl = { sol: 'o Sol, o brilho próprio', jupiter: 'Júpiter, a expansão', venus: 'Vênus, o talento e o prazer', mercurio: 'Mercúrio, a palavra', lua: 'a Lua, o público', saturno: 'Saturno, a autoridade', marte: 'Marte, a força de conquista' };
  T.quandoIntro = 'O tempo da vocação também tem estações. Júpiter amplia o sentido, Saturno amadurece, Urano desperta. As datas abaixo não anunciam acontecimentos: mostram quando, nos próximos cinco anos, o céu conversa com o seu Meio do Céu, o regente dele e o seu Sol, e que pergunta cada mestre traz.';
  /* Em cada passagem: a palavra vem do planeta e do aspecto; a pergunta, do planeta e do ponto tocado (mc, sol ou regente do Meio do Céu). */
  T.quando = {
    jupiter: { harm: 'confiança', tens: 'medida', conj: 'abertura' },
    saturno: { harm: 'maturidade', tens: 'prova interior', conj: 'compromisso' },
    urano: { harm: 'renovação', tens: 'despertar', conj: 'liberdade' },
    netuno: { harm: 'inspiração', tens: 'escuta', conj: 'entrega' },
    plutao: { harm: 'raiz', tens: 'desapego', conj: 'purificação' }
  };
  T.quandoPerg = {
    jupiter: { mc: 'que sentido maior a sua obra pode servir?', sol: 'você quer crescer por dentro ou só ocupar mais espaço?', reg: 'o que no seu ofício já está pronto para ser partilhado?' },
    saturno: { mc: 'que responsabilidade é realmente sua?', sol: 'quem é você sem o esforço de ser alguém?', reg: 'a que você quer ser fiel, um dia depois do outro?' },
    urano: { mc: 'que lugar no mundo combina com quem você já é?', sol: 'que imagem de si ficou pequena para você?', reg: 'que costume já pode dar lugar à intuição?' },
    netuno: { mc: 'o que você faria como oferenda, sem assinar?', sol: 'o que é visão da alma, e o que é só desejo de fugir?', reg: 'o que há de sagrado no que você faz?' },
    plutao: { mc: 'tirando o cargo e o nome, o que da sua obra fica?', sol: 'o que em você permanece quando a ambição descansa?', reg: 'que força antiga pode voltar ao seu ofício?' }
  };

  /* "A quem o seu trabalho serve": o Ascendente é a chave da alma, e o seu regente esotérico (Alice Bailey) mostra por onde ela trabalha.
     guia: [planeta, como aparece no texto]. */
  T.guia = [['mercurio', 'Mercúrio'], ['vulcano', 'Vulcano, que caminha junto do Sol'], ['venus', 'Vênus'], ['netuno', 'Netuno'], ['sol', 'o próprio Sol'], ['lua', 'a Lua'], ['urano', 'Urano'], ['marte', 'Marte'], ['terra', 'a Terra, o ponto oposto ao Sol'], ['saturno', 'Saturno'], ['jupiter', 'Júpiter'], ['plutao', 'Plutão']];
  T.serve = [
    'O seu trabalho serve <b>a quem ainda não se atreveu</b>. Você abre a trilha, e o que a alma pede é que a coragem venha de uma ideia clara, para que outros possam passar depois.',
    'O seu trabalho serve <b>a quem precisa ver para crer</b>. Você dá corpo ao que era só valor ou beleza, e o que a alma pede é que a matéria, nas suas mãos, deixe passar luz.',
    'O seu trabalho serve <b>a quem está separado</b>: duas pessoas, duas ideias, dois mundos. Você é ponte, e o que a alma pede é que a palavra una em vez de apenas circular.',
    'O seu trabalho serve <b>a quem está sem abrigo</b>, por fora ou por dentro. Você sabe acolher, e o que a alma pede é que esse colo se alargue para além dos seus.',
    'O seu trabalho serve <b>a quem esqueceu a própria luz</b>. Você aquece, e o que a alma pede é que o seu brilho acenda o dos outros, em vez de pedir que olhem para ele.',
    'O seu trabalho serve <b>ao que está nascendo e ainda é frágil</b>. Você cuida do detalhe, e o que a alma pede é lembrar que, por trás da tarefa, há uma vida sendo guardada.',
    'O seu trabalho serve <b>a quem perdeu a medida do outro</b>. Você escuta os dois lados, e o que a alma pede é uma justiça que liberte, e não só uma paz que agrade.',
    'O seu trabalho serve <b>a quem atravessa o escuro</b>. Você não se assusta com o fundo, e o que a alma pede é que essa força, já vencida em você, ajude outros a sair de lá.',
    'O seu trabalho serve <b>a quem perdeu o rumo</b>. Você enxerga longe, e o que a alma pede é que a visão desça ao chão e vire caminho para os pés de alguém.',
    'O seu trabalho serve <b>a quem precisa de um chão firme</b>. Você sabe subir, e o que a alma pede é que, lá do alto, você se lembre do vale e volte com o que viu.',
    'O seu trabalho serve <b>a muitos, inclusive a quem você nunca vai conhecer</b>. Você pensa no conjunto, e o que a alma pede é que a ideia chegue como água, a quem tem sede.',
    'O seu trabalho serve <b>a quem sofre sem saber dizer</b>. Você sente com o outro, e o que a alma pede é que a compaixão tenha margem, para curar sem se afogar.'
  ];
  T.serveSala = [null,
    'a da presença: antes de qualquer tarefa, o que serve é o modo como você está inteiro diante de alguém',
    'a do valor: o que você tem e sabe fazer está nas suas mãos para circular, e não para provar quanto você vale',
    'a da palavra: uma conversa, uma aula, um texto simples podem carregar mais alma do que um grande projeto',
    'a das raízes: a obra de fora só se sustenta quando a casa de dentro está habitada',
    'a da criação: o que você faz com alegria verdadeira serve mais do que aquilo que faz para ser visto',
    'a do serviço: o sagrado se esconde no gesto repetido, no cuidado com o corpo e no ofício bem feito',
    'a do encontro: é diante de alguém, um de cada vez, que o seu trabalho encontra o seu motivo',
    'a da entrega: o seu ofício toca o que termina e recomeça, e pede que você também saiba soltar',
    'a da busca de sentido: o que você faz precisa responder a um para quê, e ajudar outros a fazerem a mesma pergunta',
    'a da obra no mundo: a responsabilidade diante de todos é, para você, o próprio caminho espiritual',
    'a dos ideais: a sua obra cresce entre companheiros, a serviço de algo que não é de ninguém',
    'a do silêncio: uma parte do seu serviço ninguém vê, e talvez seja a mais importante'
  ];
  T.serveUne = {
    mesma: 'O regente do seu Meio do Céu mora nessa mesma sala. A profissão e o serviço da alma passam pela mesma porta, e o que se pede é distinguir, a cada passo, qual dos dois está conduzindo.',
    outra: 'O regente do seu Meio do Céu mora em outra sala, a {n}: ali a vocação ganha forma e nome. A profissão é o corpo, e este serviço é o sentido. Repare no que muda em você quando os dois se falam.'
  };
  T.transformar = 'Para Bailey, a vocação da alma não é um cargo, é uma qualidade de serviço. Ela aparece quando o que você faz bem (os talentos), o que o mundo precisa (o Meio do Céu) e o que a alma veio aprender (o Nodo Norte) se encontram.';
  T.perguntas = [
    'O que eu faço que me faz perder a noção do tempo?',
    'Que dor do mundo me toca tanto que eu gostaria de ajudar a curar?',
    'Se ninguém precisasse saber que fui eu, que trabalho eu ainda faria?',
    'A quem serve o que eu faço hoje, e que pequeno passo o deixaria mais verdadeiro?'
  ];
  T.semente = 'O trabalho é o amor tornado visível. (Khalil Gibran)';

  root.LapisTextosVocacao = T;
})(window);
