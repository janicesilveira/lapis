/* Lápis — textos do Mapa da Alma.
   Linha: astrologia psicológica e esotérica (Liz Greene, Howard Sasportas, Stephen Arroyo, Alice Bailey, Annick de Souzenelle, C. G. Jung). */
(function (root) {
  const T = {};

  /* Os signos em três papéis: o Sol (propósito), a Lua (nutrição e memória), o Ascendente (a porta de entrada). */
  T.signo = [
    { nome: 'Áries', sol: 'Sua essência é pioneira: começar, abrir caminho, ter coragem de ser a primeira faísca.', lua: 'Você encontra segurança quando pode agir. A emoção vem rápida, quente e direta, e precisa de movimento para não virar raiva.', asc: 'Você chega ao mundo com iniciativa e franqueza. As pessoas percebem energia e vontade antes de qualquer palavra.', oferece: 'coragem e começo', pede: 'paciência e escuta', pergunta: 'O que você começaria hoje se não tivesse medo de errar?' },
    { nome: 'Touro', sol: 'Sua essência é de quem cultiva: dar forma, tornar fértil, criar beleza que dura.', lua: 'Você se nutre de estabilidade, conforto e presença do corpo. Comida, natureza e toque acalmam a sua alma.', asc: 'Você chega ao mundo com calma e firmeza. Transmite segurança e um senso natural de valor.', oferece: 'constância e presença', pede: 'abertura para o novo', pergunta: 'O que você segura por medo de perder, e não por amor?' },
    { nome: 'Gêmeos', sol: 'Sua essência é mensageira: ligar ideias e pessoas, perguntar, traduzir o mundo em palavras.', lua: 'Você se sente bem quando pode falar sobre o que sente. A curiosidade é o seu abrigo, e a variedade, o seu alimento.', asc: 'Você chega ao mundo com leveza, curiosidade e conversa. Parece mais jovem e mais ágil do que se sente.', oferece: 'curiosidade e conexão', pede: 'profundidade e foco', pergunta: 'Qual pergunta tem acompanhado você há anos sem resposta?' },
    { nome: 'Câncer', sol: 'Sua essência é de quem acolhe: proteger, nutrir, criar um lar onde a vida pode crescer.', lua: 'A Lua está em casa aqui. Você sente tudo com intensidade, guarda memórias e precisa de um ninho seguro.', asc: 'Você chega ao mundo com sensibilidade e cuidado. Percebe o clima emocional de um lugar antes de entrar.', oferece: 'cuidado e memória', pede: 'coragem de sair da concha', pergunta: 'Quem cuida de você quando você cuida de todos?' },
    { nome: 'Leão', sol: 'O Sol está em casa aqui. Sua essência é criadora: irradiar, expressar o coração, dar calor ao que toca.', lua: 'Você se nutre de reconhecimento e de afeto expresso. Precisa de olhares de reconhecimento e de amor para florescer.', asc: 'Você chega ao mundo com presença e brilho. Mesmo em silêncio, ocupa o espaço com dignidade.', oferece: 'generosidade e alegria', pede: 'humildade e escuta do outro', pergunta: 'O que o seu coração criaria se ninguém estivesse olhando?' },
    { nome: 'Virgem', sol: 'Sua essência é a de quem aperfeiçoa e cura: servir, discernir o essencial do excesso.', lua: 'Você se acalma pondo as coisas em ordem e sendo útil. A emoção passa pelo corpo e pela mente antes de se mostrar.', asc: 'Você chega ao mundo com discrição, atenção e cuidado com os detalhes. Inspira confiança pela competência.', oferece: 'discernimento e serviço', pede: 'aceitar a imperfeição', pergunta: 'O que mudaria se você se tratasse com a gentileza que dedica ao trabalho?' },
    { nome: 'Libra', sol: 'Sua essência é de quem harmoniza: buscar equilíbrio, beleza e justiça no encontro com o outro.', lua: 'Você se sente bem em relações harmoniosas e ambientes bonitos. O conflito abala mais do que parece.', asc: 'Você chega ao mundo com graça, diplomacia e charme. As pessoas se sentem bem-vindas perto de você.', oferece: 'harmonia e senso de justiça', pede: 'coragem de escolher e desagradar', pergunta: 'Onde você cede para manter a paz e se perde de si?' },
    { nome: 'Escorpião', sol: 'Sua essência é de quem transforma: mergulhar fundo, atravessar a crise e renascer.', lua: 'Você sente com uma intensidade rara e guarda tudo. Precisa de confiança total para se abrir.', asc: 'Você chega ao mundo com magnetismo e reserva. Os outros sentem a sua profundidade mesmo sem entendê-la.', oferece: 'profundidade e poder de regeneração', pede: 'soltar o controle e perdoar', pergunta: 'O que precisa morrer em você para que algo novo nasça?' },
    { nome: 'Sagitário', sol: 'Sua essência é buscadora: encontrar sentido, ampliar horizontes, ensinar o que aprendeu.', lua: 'Você se nutre de liberdade, viagem e fé. O confinamento entristece; um horizonte aberto cura.', asc: 'Você chega ao mundo com entusiasmo e franqueza. Parece estar sempre a caminho de algum lugar.', oferece: 'fé e visão', pede: 'compromisso com o aqui e agora', pergunta: 'Qual verdade você defende e qual você ainda vive de verdade?' },
    { nome: 'Capricórnio', sol: 'Sua essência é construtora: subir a montanha com paciência e deixar algo sólido para os outros.', lua: 'Você se protege com responsabilidade e autocontrole. A emoção existe, mas pede um lugar seguro e tempo.', asc: 'Você chega ao mundo com seriedade e maturidade. Parece confiável desde cedo e costuma rejuvenescer com a idade.', oferece: 'estrutura e perseverança', pede: 'permitir-se receber cuidado', pergunta: 'Para quem você ainda está tentando provar o seu valor?' },
    { nome: 'Aquário', sol: 'Sua essência é visionária: pensar o futuro, libertar, servir ao coletivo com originalidade.', lua: 'Você se sente bem com espaço e amizade. Às vezes observa as próprias emoções de longe, como quem observa um experimento.', asc: 'Você chega ao mundo com originalidade e um ar de independência. Sua marca é ser diferente.', oferece: 'visão e fraternidade', pede: 'calor e intimidade', pergunta: 'Onde a sua liberdade virou distância de quem você ama?' },
    { nome: 'Peixes', sol: 'Sua essência é mística: dissolver fronteiras, sentir o todo, servir pela compaixão e pela arte.', lua: 'Você absorve o que os outros sentem como uma esponja. Precisa de silêncio, água e espiritualidade para se limpar.', asc: 'Você chega ao mundo com suavidade e empatia. As pessoas confiam em você sem saber por quê.', oferece: 'compaixão e imaginação', pede: 'limites e chão', pergunta: 'O que é seu e o que é do outro naquilo que você sente?' }
  ];

  /* As 12 salas da vida: o campo de experiência de cada casa, na linha de Howard Sasportas. */
  T.casa = [null,
    { nome: 'A porta de entrada', campo: 'o corpo, a aparência e o jeito de começar as coisas', texto: 'É a sala onde você se apresenta. Fala do corpo, da vitalidade e da maneira espontânea de reagir à vida.' },
    { nome: 'O cofre', campo: 'os recursos, o dinheiro e o senso de valor próprio', texto: 'É a sala do que você possui e do que você vale. Inclui talentos, bens e a segurança que a terra dá.' },
    { nome: 'A sala de estudos', campo: 'a mente, a palavra, os irmãos e o entorno próximo', texto: 'É a sala da comunicação do dia a dia: aprender, escrever, conversar, transitar pelo bairro e pela cidade.' },
    { nome: 'O porão das raízes', campo: 'a casa, a família, a origem e a memória ancestral', texto: 'É a sala mais íntima e mais funda. Guarda a herança emocional da família e o lugar onde você se recolhe.' },
    { nome: 'O jardim', campo: 'o amor, a criatividade, o prazer e os filhos', texto: 'É a sala onde o coração brinca e cria. Fala de romances, de filhos, de arte e de tudo o que fazemos por alegria.' },
    { nome: 'A oficina', campo: 'o trabalho diário, a saúde, os hábitos e o serviço', texto: 'É a sala do cotidiano: rotina, corpo, ofício e a arte de colocar a vida em ordem para servir bem.' },
    { nome: 'A sala de encontro', campo: 'o casamento, as parcerias e os inimigos declarados', texto: 'É a sala do outro. Mostra o que buscamos e o que projetamos em quem caminha ao nosso lado.' },
    { nome: 'A câmara secreta', campo: 'as crises, a sexualidade, as heranças e a transformação', texto: 'É a sala da intimidade profunda e do que é partilhado. Fala de morte e renascimento simbólicos.' },
    { nome: 'O templo', campo: 'a filosofia, a fé, as viagens longas e o ensino superior', texto: 'É a sala da busca de sentido. Abre a visão para outras culturas, outras ideias e o sagrado.' },
    { nome: 'O alto da torre', campo: 'a carreira, a vocação, a reputação e o lugar no mundo', texto: 'É a sala mais visível do mapa. Mostra o que você veio realizar diante dos outros.' },
    { nome: 'O salão dos amigos', campo: 'os amigos, os grupos, os ideais e os projetos de futuro', texto: 'É a sala da tribo e dos sonhos coletivos. Fala de pertencimento e de colaboração.' },
    { nome: 'O santuário', campo: 'o inconsciente, o retiro, a espiritualidade e o que fica oculto', texto: 'É a sala do bastidor da alma. Guarda o que não mostramos, o que herdamos sem saber e a ligação com o todo.' }
  ];
  T.planetaPapel = { sol: 'o seu propósito', lua: 'as suas emoções e necessidades', mercurio: 'a sua mente e a sua palavra', venus: 'o seu jeito de amar e de dar valor', marte: 'a sua coragem e o seu desejo', jupiter: 'a sua fé e o seu crescimento', saturno: 'as suas lições e a sua disciplina', urano: 'a sua originalidade', netuno: 'a sua sensibilidade e os seus sonhos', plutao: 'o seu poder de transformação', quiron: 'a sua ferida e o seu dom de cura', nodoNorte: 'o seu caminho de crescimento' };

  /* Elementos e temperamentos (Arroyo e a tradição hipocrática). */
  T.elemento = {
    fogo: { nome: 'Fogo', funcao: 'energia vital, entusiasmo e fé', temp: 'Colérico', tempTexto: 'O temperamento colérico é quente e seco: age rápido, lidera, se inflama e se apaga. Tem coragem e iniciativa, e precisa aprender a esperar.', falta: 'Com pouco fogo, pode faltar entusiasmo e confiança para começar. A alma ganha com o movimento do corpo, o sol e pequenos atos de coragem.' },
    terra: { nome: 'Terra', funcao: 'forma, corpo e senso prático', temp: 'Melancólico', tempTexto: 'O temperamento melancólico é frio e seco: profundo, cuidadoso, persistente, perfeccionista. Constrói com seriedade e precisa aprender a confiar e a soltar.', falta: 'Com pouca terra, as ideias custam a virar realidade e o corpo fica esquecido. A alma ganha com rotina, contato com a natureza e tarefas concretas.' },
    ar: { nome: 'Ar', funcao: 'mente, linguagem e relação', temp: 'Sanguíneo', tempTexto: 'O temperamento sanguíneo é quente e úmido: sociável, curioso, otimista, comunicativo. Faz pontes entre pessoas e precisa aprender a aprofundar e a concluir.', falta: 'Com pouco ar, fica difícil ver as coisas de fora e pôr o que se sente em palavras. A alma ganha com leitura, conversa e escrita.' },
    agua: { nome: 'Água', funcao: 'sentimento, empatia e memória', temp: 'Fleumático', tempTexto: 'O temperamento fleumático é frio e úmido: calmo, receptivo, sensível, acolhedor. Sente o outro por dentro e precisa aprender a se proteger e a agir.', falta: 'Com pouca água, as emoções podem ficar guardadas ou parecer distantes. A alma ganha com arte, música, cuidado com alguém e permissão para chorar.' }
  };
  T.mistura = {
    'fogo+ar': 'Fogo e ar se alimentam: muita energia, ideias e vontade de viver. O desafio é descer ao corpo e ao sentimento.',
    'fogo+terra': 'Fogo e terra dão garra e realização: a visão encontra o trabalho. O desafio é não endurecer e não confundir valor com resultado.',
    'fogo+agua': 'Fogo e água criam vapor: paixão, intensidade e intuição forte. O desafio é não oscilar entre explosão e mágoa.',
    'terra+ar': 'Terra e ar unem mente e prática: planejar e executar com clareza. O desafio é deixar espaço para a emoção e o imprevisto.',
    'terra+agua': 'Terra e água são fértil e profunda: cuidado, lealdade e sensibilidade prática. O desafio é não se fechar em segurança e saudade.',
    'ar+agua': 'Ar e água juntam pensamento e sentimento: empatia, imaginação e arte. O desafio é ganhar chão e decisão.'
  };
  T.modalidade = {
    cardinal: { nome: 'Cardinal', texto: 'Ritmo de iniciar: você abre caminhos e reage aos desafios agindo.' },
    fixo: { nome: 'Fixo', texto: 'Ritmo de sustentar: você persiste, aprofunda e leva até o fim o que começa.' },
    mutavel: { nome: 'Mutável', texto: 'Ritmo de adaptar: você muda de forma, aprende rápido e faz a transição entre fases.' }
  };

  /* Regentes esotéricos (Alice Bailey, Astrologia Esotérica): o Ascendente como intenção da alma. */
  T.esoterico = [
    { regente: 'mercurio', texto: 'Mercúrio, o mensageiro dos deuses. A alma de Áries quer transformar a força bruta em ideia iluminada: a vontade de começar se torna vontade de compreender e de servir.' },
    { regente: 'vulcano', texto: 'Vulcano, o ferreiro que trabalha nas profundezas. A alma de Touro quer forjar a matéria até que ela revele a luz: o desejo se torna aspiração.' },
    { regente: 'venus', texto: 'Vênus, o amor que une opostos. A alma de Gêmeos quer reconciliar as duas metades de si, unindo mente e coração.' },
    { regente: 'netuno', texto: 'Netuno, o senhor das águas. A alma de Câncer quer que o cuidado com a própria família se amplie até abraçar a humanidade.' },
    { regente: 'sol', texto: 'O Sol, que vela Netuno e Urano. A alma de Leão quer passar do eu que brilha sozinho ao eu que ilumina os outros.' },
    { regente: 'lua', texto: 'A Lua, que vela Vulcano. A alma de Virgem guarda e gesta em silêncio a luz interior, como a mãe que carrega a criança.' },
    { regente: 'urano', texto: 'Urano, o despertar. A alma de Libra quer encontrar o equilíbrio que liberta, uma nova ordem nas relações.' },
    { regente: 'marte', texto: 'Marte, o guerreiro. A alma de Escorpião passa pelas provas para vencer a si mesma e se tornar o discípulo triunfante.' },
    { regente: 'terra', texto: 'A Terra, o campo de serviço. A alma de Sagitário aprende que a flecha da busca só acerta o alvo quando serve à vida concreta.' },
    { regente: 'saturno', texto: 'Saturno, o senhor das portas. A alma de Capricórnio sobe a montanha da iniciação para transformar ambição em responsabilidade espiritual.' },
    { regente: 'jupiter', texto: 'Júpiter, a generosidade. A alma de Aquário quer verter a água da vida para todos, como o servidor do mundo.' },
    { regente: 'plutao', texto: 'Plutão, a morte do velho. A alma de Peixes quer libertar-se das amarras para se tornar salvadora e servidora pela compaixão.' }
  ];

  /* Nodo Norte por signo (o Nodo Sul fica no signo oposto). */
  T.nodo = [
    'Caminhar para Áries: aprender a agir por si, afirmar a própria vontade e não viver só em função do outro. A alma já sabe agradar; agora precisa ousar.',
    'Caminhar para Touro: buscar simplicidade, calma e valores próprios. A alma já conhece a intensidade e a crise; agora precisa de paz e de chão.',
    'Caminhar para Gêmeos: ouvir, perguntar, aprender com o cotidiano. A alma já tem convicções e verdades; agora precisa de curiosidade e diálogo.',
    'Caminhar para Câncer: cultivar o lar, a intimidade e o sentir. A alma já sabe conquistar e responder ao mundo; agora precisa nutrir e ser nutrida.',
    'Caminhar para Leão: criar, brilhar e seguir o próprio coração. A alma já sabe viver no grupo; agora precisa ousar ser única.',
    'Caminhar para Virgem: servir com método, cuidar do corpo e do concreto. A alma já sabe sonhar e se dissolver; agora precisa de forma e de rotina.',
    'Caminhar para Libra: aprender a cooperar e a ver o outro. A alma já sabe se virar sozinha; agora precisa de parceria e de delicadeza.',
    'Caminhar para Escorpião: aceitar a transformação e a profundidade, partilhar e soltar. A alma já sabe acumular conforto; agora precisa de renascimento.',
    'Caminhar para Sagitário: buscar sentido, fé e horizonte. A alma já sabe colher informações; agora precisa de uma verdade que oriente a vida.',
    'Caminhar para Capricórnio: assumir a própria autoridade e construir no mundo. A alma já conhece o colo e a família; agora precisa de missão pública.',
    'Caminhar para Aquário: servir ao coletivo e ao futuro. A alma já sabe brilhar sozinha; agora precisa pertencer a algo maior.',
    'Caminhar para Peixes: confiar, entregar e abrir-se ao mistério. A alma já sabe analisar e controlar; agora precisa de fé e de compaixão.'
  ];
  T.eixoNodal = {
    '1-7': 'O eixo da identidade e da relação: equilibrar quem você é com quem você encontra.',
    '2-8': 'O eixo dos recursos: equilibrar o que é seu com o que é partilhado.',
    '3-9': 'O eixo do saber: equilibrar a informação do dia a dia com a busca de sentido.',
    '4-10': 'O eixo da origem e do destino: equilibrar a casa interior com o lugar no mundo.',
    '5-11': 'O eixo do coração: equilibrar a criação pessoal com o sonho coletivo.',
    '6-12': 'O eixo do serviço: equilibrar o trabalho concreto com a entrega espiritual.'
  };

  /* Saturno, o mestre, por signo (Liz Greene: o desafio como iniciação). */
  T.saturno = [
    'Em Áries, o mestre ensina a agir com autoridade própria, sem esperar permissão e sem precisar brigar.',
    'Em Touro, o mestre ensina a construir segurança verdadeira e a confiar que haverá o suficiente.',
    'Em Gêmeos, o mestre ensina a confiar na própria inteligência e a dar peso à própria palavra.',
    'Em Câncer, o mestre ensina a aceitar a própria necessidade de cuidado e a construir um lar interior.',
    'Em Leão, o mestre ensina a se expressar sem medo do julgamento e a criar com disciplina.',
    'Em Virgem, o mestre ensina a servir sem se anular e a aceitar a imperfeição como parte da obra.',
    'Em Libra, o mestre ensina a construir relações justas e compromissos maduros.',
    'Em Escorpião, o mestre ensina a confiar, a partilhar o poder e a atravessar a crise sem se fechar.',
    'Em Sagitário, o mestre ensina a construir uma fé própria, provada pela experiência.',
    'Em Capricórnio, Saturno está em casa: o mestre ensina a ocupar o seu lugar com integridade e paciência.',
    'Em Aquário, o mestre ensina a pertencer sem perder a individualidade e a dar forma às ideias.',
    'Em Peixes, o mestre ensina a dar contorno à sensibilidade e a transformar medo difuso em fé.'
  ];
/* Saturno por casa, com os dois lados: onde trava e que porta abre (blog LOGOS, sobre as casas e sobre Saturno). */
  T.saturnoCasa = [null,
    ['chegar com armadura, por medo de não estar à altura', 'uma presença séria e atenta, que não precisa se impor'],
    ['contar o que falta, mesmo quando há', 'descobrir o que tem valor quando nada precisa ser provado'],
    ['calar por medo de errar', 'uma palavra pensada, que os outros sabem que podem ouvir'],
    ['carregar a família como dever', 'fazer dentro de si a casa firme que talvez tenha faltado'],
    ['criar e amar com medo do julgamento', 'uma alegria que amadurece e dá frutos que duram'],
    ['trabalhar até se esgotar, como se nunca bastasse', 'o ofício bem feito como caminho de paz'],
    ['ver no outro a dureza ou a cobrança que é sua', 'um compromisso escolhido, em que cada um responde por si'],
    ['fechar a mão na hora de confiar', 'atravessar o fim das coisas sem perder o centro'],
    ['agarrar-se a uma certeza ou desistir de acreditar', 'uma fé simples, provada na vida'],
    ['medir o próprio valor pelo cargo', 'uma autoridade que serve'],
    ['sentir-se de fora, mesmo entre amigos', 'poucos laços, fiéis, a serviço de algo que é de todos'],
    ['isolar-se com uma culpa que não tem nome', 'o silêncio como retiro, e não como prisão']
  ];
  /* As duas maneiras de viver uma sala cheia: onde ela prende e onde liberta (casas no blog LOGOS). */
  T.salaDois = [null,
    ['girar em torno de si', 'dar corpo ao que a alma veio começar'],
    ['ter para se sentir em segurança', 'saber o que vale e deixar circular'],
    ['falar muito e escutar pouco', 'a conversa que aproxima o dentro e o fora'],
    ['ficar preso ao passado', 'compreender a herança e fazer dela um dom'],
    ['precisar ser especial', 'uma luz própria que dá coragem aos outros'],
    ['a cobrança sem descanso', 'o cuidado com o pequeno, que também é amor'],
    ['esperar que o outro complete você', 'perguntar o que você faria no lugar dele'],
    ['controlar para não perder', 'soltar uma ideia velha e ficar mais leve'],
    ['a verdade que não escuta', 'a mente livre, que age conforme o que acredita'],
    ['subir por subir', 'pôr no mundo o que amadureceu por dentro'],
    ['apagar-se para pertencer', 'servir com o grupo, sem deixar de ser quem é'],
    ['fugir do mundo', 'recolher-se e voltar com algo para dar']
  ];

  /* A sombra: Plutão por casa. */
  T.plutaoCasa = [null,
    'Plutão na porta de entrada: uma presença intensa que assusta e atrai. A sombra é o medo do próprio poder.',
    'Plutão no cofre: o valor próprio passa por crises e reconstruções. A sombra é o apego ou a culpa em relação ao dinheiro.',
    'Plutão na sala de estudos: palavras com força de transformação. A sombra são segredos e pensamentos obsessivos.',
    'Plutão no porão das raízes: há histórias de família não contadas. A sombra mora na herança emocional dos antepassados.',
    'Plutão no jardim: amores e criações intensos, que transformam. A sombra é o controle no lugar da entrega.',
    'Plutão na oficina: o corpo e o trabalho como campo de transformação. A sombra é a compulsão por controle e perfeição.',
    'Plutão na sala de encontro: relações que transformam a fundo. A sombra é projetar o próprio poder no outro.',
    'Plutão na câmara secreta: profundidade e capacidade de renascer. A sombra é o medo de perder o controle e a confiança.',
    'Plutão no templo: crenças que morrem e renascem. A sombra é o fanatismo ou a descrença ferida.',
    'Plutão no alto da torre: vocação de transformar o coletivo. A sombra é a luta por poder e reconhecimento.',
    'Plutão no salão dos amigos: grupos que transformam a sua vida. A sombra é a desconfiança ou a manipulação no coletivo.',
    'Plutão no santuário: um tesouro escondido no inconsciente. A sombra é o que ficou reprimido e pede para ser olhado.'
  ];
  T.sombraIntro = 'Para Jung, a sombra é tudo aquilo que não reconhecemos em nós mesmos e por isso projetamos nos outros. Ela não é má: é energia que ainda não foi integrada.';

  /* Quíron, a ferida que cura, por casa (ou pelo signo, sem hora). */
  T.quiron = [null,
    'A ferida toca a identidade e o direito de existir como você é. O dom é ajudar outros a se aceitarem.',
    'A ferida toca o valor próprio e a segurança material. O dom é ensinar que o valor não depende do que se tem.',
    'A ferida toca a palavra e a inteligência, talvez ter sido calada ou desacreditada. O dom é dar voz a quem não tem.',
    'A ferida toca a família e o sentimento de pertencer a um lar. O dom é criar lares para os outros.',
    'A ferida toca a alegria, a criatividade e o direito ao prazer. O dom é ajudar outros a brincar e a criar.',
    'A ferida toca o corpo, a saúde e o trabalho. O dom é a vocação para cuidar e curar.',
    'A ferida toca as relações e a confiança no outro. O dom é a escuta e o aconselhamento.',
    'A ferida toca a intimidade, as perdas e as crises. O dom é acompanhar outros nas suas travessias.',
    'A ferida toca a fé e o sentido da vida. O dom é guiar quem busca.',
    'A ferida toca a vocação e o reconhecimento. O dom é exercer um ofício que cura.',
    'A ferida toca o pertencimento ao grupo. O dom é acolher quem se sente diferente.',
    'A ferida toca a solidão e o invisível. O dom é a compaixão e a intuição espiritual.'
  ];

  /* Vocação pelo signo do Meio do Céu. */
  T.mc = [
    'O Meio do Céu em Áries chama para liderar, empreender e abrir caminhos novos.',
    'O Meio do Céu em Touro chama para construir com as mãos, cuidar de recursos e criar beleza durável.',
    'O Meio do Céu em Gêmeos chama para comunicar, ensinar, escrever e conectar pessoas.',
    'O Meio do Céu em Câncer chama para cuidar, nutrir, acolher e proteger.',
    'O Meio do Céu em Leão chama para criar, inspirar e estar à frente com o coração.',
    'O Meio do Céu em Virgem chama para servir com excelência, curar e aperfeiçoar.',
    'O Meio do Céu em Libra chama para harmonizar, mediar, embelezar e fazer justiça.',
    'O Meio do Céu em Escorpião chama para investigar, transformar e acompanhar crises.',
    'O Meio do Céu em Sagitário chama para ensinar, viajar, orientar e ampliar horizontes.',
    'O Meio do Céu em Capricórnio chama para organizar, dirigir e construir instituições.',
    'O Meio do Céu em Aquário chama para inovar, servir ao coletivo e pensar o futuro.',
    'O Meio do Céu em Peixes chama para a arte, a espiritualidade, a cura e o cuidado com quem sofre.'
  ];

  /* Vênus e Marte por signo. */
  T.venus = ['Vênus em Áries ama com impulso e franqueza, e precisa de paixão.', 'Vênus em Touro ama com lealdade e sensualidade, e precisa de constância.', 'Vênus em Gêmeos ama pela conversa e pela leveza, e precisa de troca.', 'Vênus em Câncer ama cuidando, e precisa de segurança afetiva.', 'Vênus em Leão ama com generosidade e drama, e precisa de admiração.', 'Vênus em Virgem ama servindo nos detalhes, e precisa de cuidado prático.', 'Vênus em Libra, em casa, ama com graça e parceria, e precisa de harmonia.', 'Vênus em Escorpião ama com intensidade total, e precisa de fusão e verdade.', 'Vênus em Sagitário ama com liberdade e aventura, e precisa de horizonte.', 'Vênus em Capricórnio ama com seriedade e compromisso, e precisa de tempo.', 'Vênus em Aquário ama com amizade e liberdade, e precisa de espaço.', 'Vênus em Peixes ama sem fronteiras, e precisa de romance e de alma.'];
  T.marte = ['Marte em Áries, em casa, age rápido e direto.', 'Marte em Touro age devagar, firme e com persistência.', 'Marte em Gêmeos age pela palavra e pela agilidade.', 'Marte em Câncer age para proteger, às vezes de modo indireto.', 'Marte em Leão age com orgulho, coragem e teatralidade.', 'Marte em Virgem age com método, precisão e esforço.', 'Marte em Libra age buscando acordo, e pode adiar o conflito.', 'Marte em Escorpião age com estratégia, intensidade e resistência.', 'Marte em Sagitário age por ideais e com entusiasmo.', 'Marte em Capricórnio age com disciplina, ambição e paciência.', 'Marte em Aquário age por causas e de forma original.', 'Marte em Peixes age pela intuição e pela compaixão, às vezes sem rumo claro.'];

  /* O corpo que fala: o simbolismo dos signos no corpo, inspirado em Annick de Souzenelle. */
  T.corpo = [
    { parte: 'a cabeça', texto: 'A cabeça é o primeiro a nascer e o lugar do comando. Fala de iniciar e de assumir a direção da própria vida.' },
    { parte: 'a garganta e o pescoço', texto: 'A garganta é a passagem entre o pensar e o sentir, e o lugar da voz. Fala de dar forma ao que se sente.' },
    { parte: 'os ombros, os braços e as mãos', texto: 'Braços e mãos tocam, trocam e dão. Falam da ligação com o outro e de fazer a mente agir.' },
    { parte: 'o peito e o estômago', texto: 'O peito acolhe e o estômago digere. Falam de nutrir e de assimilar o que a vida dá.' },
    { parte: 'o coração e as costas', texto: 'O coração é o centro solar do corpo e as costas o sustentam. Falam de coragem e de amor.' },
    { parte: 'os intestinos', texto: 'Os intestinos separam o que nutre do que deve ser deixado. Falam de discernimento e de soltar.' },
    { parte: 'os rins e a região lombar', texto: 'Os rins filtram e equilibram. Falam do equilíbrio entre dar e receber.' },
    { parte: 'o sexo e os órgãos de eliminação', texto: 'São os lugares da criação e da renovação. Falam da força de transformação e de vida nova.' },
    { parte: 'as coxas e os quadris', texto: 'As coxas são a força que leva adiante. Falam de avançar com fé na direção do sentido.' },
    { parte: 'os joelhos e os ossos', texto: 'Para Souzenelle, o joelho é o lugar onde nos curvamos e onde nos erguemos. Fala de humildade e de estrutura.' },
    { parte: 'os tornozelos e a circulação', texto: 'Os tornozelos dão mobilidade ao passo. Falam de liberdade e de circulação entre as pessoas.' },
    { parte: 'os pés', texto: 'Os pés tocam a terra e carregam o corpo inteiro. Falam de confiança, de entrega e de enraizar o espírito.' }
  ];

  /* Frase-semente pelo signo solar. */
  T.semente = ['Eu ouso ser o começo.', 'Eu floresço no meu tempo.', 'Minha palavra une mundos.', 'Eu sou casa para mim e para os outros.', 'Meu coração ilumina o caminho.', 'Na entrega do serviço, encontro a minha inteireza.', 'Eu busco o equilíbrio sem me perder de mim.', 'Eu morro e renasço com mais verdade.', 'Eu sigo a flecha do sentido.', 'Eu subo a minha montanha com fé.', 'Minha liberdade serve à humanidade.', 'Eu sou uma gota que contém o oceano.'];

  if (typeof module !== 'undefined') module.exports = T; else root.LapisTextosAlma = T;
})(typeof window !== 'undefined' ? window : globalThis);
