/* Lápis — textos do Mapa da Alma.
   Linha: astrologia psicológica e esotérica (Liz Greene, Howard Sasportas, Stephen Arroyo, Alice Bailey, Annick de Souzenelle, C. G. Jung). */
(function (root) {
  const T = {};

  /* Os signos em três papéis: o Sol (propósito), a Lua (nutrição e memória), o Ascendente (a porta de entrada). */
  T.signo = [
    { nome: 'Áries', sol: 'Você é de começar. Quando uma ideia aparece, a vontade é ir logo ver no que dá, e muita gente só se mexe depois que você se mexeu.', lua: 'O que acalma você é poder agir. A emoção vem depressa e passa depressa, e, quando você fica sem se mexer, ela vira irritação.', asc: 'Você chega com iniciativa e fala direto. As pessoas percebem a sua energia antes de você dizer qualquer coisa.', oferece: 'coragem e começo', pede: 'paciência e escuta', pergunta: 'O que você começaria hoje se não tivesse medo de errar?' },
    { nome: 'Touro', sol: 'Você é de construir com calma. Gosta do que é bem feito, do que dura, e não abandona fácil aquilo de que cuida.', lua: 'O que acalma você é a estabilidade: casa em ordem, boa comida, um abraço, contato com a natureza.', asc: 'Você chega com calma e passa segurança. É difícil alguém apressar você.', oferece: 'constância e presença', pede: 'abertura para o novo', pergunta: 'O que você segura por medo de perder, e não por amor?' },
    { nome: 'Gêmeos', sol: 'Você é de perguntar e de contar. Aprende conversando, junta pessoas e assuntos, e se cansa quando tudo fica igual.', lua: 'O que acalma você é falar do que sente. Se ficar sem conversa ou sem novidade, o humor cai.', asc: 'Você chega com leveza e puxa assunto. Costuma parecer mais jovem do que é.', oferece: 'curiosidade e conexão', pede: 'profundidade e foco', pergunta: 'Qual pergunta tem acompanhado você há anos sem resposta?' },
    { nome: 'Câncer', sol: 'Você é de cuidar. Protege, lembra das datas, percebe quem não está bem, e precisa de um lugar que possa chamar de seu.', lua: 'A Lua está no próprio signo, e por isso você sente tudo com força e guarda lembranças por muito tempo. O que acalma você é a casa e quem é de confiança.', asc: 'Você chega com cuidado, sentindo primeiro o clima do lugar. Só depois se solta.', oferece: 'cuidado e memória', pede: 'coragem de sair da concha', pergunta: 'Quem cuida de você quando você cuida de todos?' },
    { nome: 'Leão', sol: 'O Sol está no próprio signo. Você é de criar e de animar: quando faz algo com o coração, as pessoas em volta se animam também.', lua: 'O que acalma você é o carinho demonstrado. Quando ninguém nota o que você fez, dói mais do que você admite.', asc: 'Você chega e as pessoas notam, mesmo que não diga nada.', oferece: 'generosidade e alegria', pede: 'humildade e escuta do outro', pergunta: 'O que o seu coração criaria se ninguém estivesse olhando?' },
    { nome: 'Virgem', sol: 'Você é de melhorar as coisas. Vê o detalhe que ninguém viu, gosta de ser útil e não faz questão de aparecer por isso.', lua: 'O que acalma você é pôr ordem e resolver algo. A preocupação costuma aparecer primeiro no corpo.', asc: 'Você chega com discrição e observa antes de falar. As pessoas confiam porque você faz direito.', oferece: 'discernimento e serviço', pede: 'aceitar a imperfeição', pergunta: 'O que mudaria se você se tratasse com a gentileza que dedica ao trabalho?' },
    { nome: 'Libra', sol: 'Você é de aproximar as pessoas. Procura o que é justo para os dois lados e se incomoda de verdade com grosseria e injustiça.', lua: 'O que acalma você é a boa companhia e um ambiente bonito. Uma briga estraga o seu dia mais do que parece.', asc: 'Você chega com gentileza, e as pessoas se sentem à vontade ao seu lado.', oferece: 'harmonia e senso de justiça', pede: 'coragem de escolher e desagradar', pergunta: 'Onde você cede para manter a paz e se perde de si?' },
    { nome: 'Escorpião', sol: 'Você é de ir até o fundo. Não se contenta com a primeira explicação, e já precisou recomeçar mais de uma vez.', lua: 'Você sente com muita força e quase não conta. O que acalma você é ter alguém em quem confiar por inteiro.', asc: 'Você chega com reserva e olha muito. As pessoas sentem que há mais do que você mostra.', oferece: 'profundidade e poder de regeneração', pede: 'soltar o controle e perdoar', pergunta: 'O que precisa morrer em você para que algo novo nasça?' },
    { nome: 'Sagitário', sol: 'Você é de procurar um sentido. Gosta de aprender, de viajar, de ensinar o que descobriu, e perde o ânimo quando a vida fica pequena.', lua: 'O que acalma você é ter para onde ir: um plano, uma viagem, um estudo. Ficar sem saída entristece você.', asc: 'Você chega com entusiasmo e diz o que pensa. Parece sempre a caminho de alguma coisa.', oferece: 'fé e visão', pede: 'compromisso com o aqui e agora', pergunta: 'Qual verdade você defende e qual você ainda vive de verdade?' },
    { nome: 'Capricórnio', sol: 'Você é de construir a longo prazo. Aguenta a parte difícil, cumpre o que promete e quer deixar algo que sirva a mais alguém.', lua: 'Você se protege assumindo responsabilidades. A emoção existe, mas só aparece quando há tempo e confiança.', asc: 'Você chega com seriedade e passa confiança desde cedo. Com os anos, costuma ficar mais leve.', oferece: 'estrutura e perseverança', pede: 'permitir-se receber cuidado', pergunta: 'Para quem você ainda está tentando provar o seu valor?' },
    { nome: 'Aquário', sol: 'Você é de pensar por conta própria. Vê adiante, se interessa pelo que é bom para todos e não gosta de fazer algo só porque sempre foi assim.', lua: 'O que acalma você é ter espaço e amigos. Às vezes você olha para o que sente como se fosse com outra pessoa.', asc: 'Você chega do seu jeito, um pouco diferente, e não faz força para se encaixar.', oferece: 'visão e fraternidade', pede: 'calor e intimidade', pergunta: 'Onde a sua liberdade virou distância de quem você ama?' },
    { nome: 'Peixes', sol: 'Você é de sentir junto. Percebe o que os outros não dizem, tem muita imaginação e se comove com o que é bonito e com quem sofre.', lua: 'Você absorve o que os outros sentem. O que acalma você é o silêncio, a água, a música e um tempo sem ninguém.', asc: 'Você chega com suavidade. As pessoas confiam em você e contam coisas, muitas vezes sem saber por quê.', oferece: 'compaixão e imaginação', pede: 'limites e chão', pergunta: 'O que é seu e o que é do outro naquilo que você sente?' }
  ];

  /* As 12 casas da vida: o campo de experiência de cada casa, na linha de Howard Sasportas. */
  T.casa = [null,
    { nome: 'Corpo e jeito de ser', campo: 'o corpo, a aparência e o jeito de começar as coisas', texto: 'É a casa onde você se apresenta. Fala do corpo, da vitalidade e da maneira espontânea de reagir à vida.' },
    { nome: 'Dinheiro e valor', campo: 'os recursos, o dinheiro e o senso de valor próprio', texto: 'É a casa do que você possui e do que você vale. Inclui talentos, bens e a segurança que a terra dá.' },
    { nome: 'Mente e conversas', campo: 'a mente, a palavra, os irmãos e o entorno próximo', texto: 'É a casa da comunicação do dia a dia: aprender, escrever, conversar, transitar pelo bairro e pela cidade.' },
    { nome: 'Família e raízes', campo: 'a casa, a família, a origem e a memória ancestral', texto: 'É a casa mais íntima e mais funda. Guarda a herança emocional da família e o lugar onde você se recolhe.' },
    { nome: 'Amor e criação', campo: 'o amor, a criatividade, o prazer e os filhos', texto: 'É a casa onde o coração brinca e cria. Fala de romances, de filhos, de arte e de tudo o que fazemos por alegria.' },
    { nome: 'Trabalho e saúde', campo: 'o trabalho diário, a saúde, os hábitos e o serviço', texto: 'É a casa do cotidiano: rotina, corpo, ofício e a arte de colocar a vida em ordem para servir bem.' },
    { nome: 'Relações a dois', campo: 'o casamento, as parcerias e o espelho do outro', texto: 'É a casa do outro. Nela uma voz pequena pergunta: e você, o que faria no lugar dele?' },
    { nome: 'Crises e intimidade', campo: 'as crises, a sexualidade, as heranças e a transformação', texto: 'É a casa da intimidade profunda e do que é partilhado. Fala de morte e renascimento simbólicos.' },
    { nome: 'Estudos, viagens e fé', campo: 'a filosofia, a fé, as viagens longas e o ensino superior', texto: 'É a casa da busca de sentido. Abre a visão para outras culturas, outras ideias e o sagrado.' },
    { nome: 'Carreira e vocação', campo: 'a carreira, a vocação, a reputação e o lugar no mundo', texto: 'É a casa mais visível do mapa. Mostra o que você veio realizar diante dos outros.' },
    { nome: 'Amigos e planos', campo: 'os amigos, os grupos, os ideais e os projetos de futuro', texto: 'É a casa da tribo e dos sonhos coletivos. Fala de pertencimento e de colaboração.' },
    { nome: 'Vida interior', campo: 'o inconsciente, o retiro, a espiritualidade e o que fica oculto', texto: 'É a casa do bastidor da alma. Guarda o que não mostramos, o que herdamos sem saber e a ligação com o todo.' }
  ];
  T.planetaPapel = { sol: 'o seu propósito', lua: 'as suas emoções e necessidades', mercurio: 'a sua mente e a sua palavra', venus: 'o seu jeito de amar e de dar valor', marte: 'a sua coragem e o seu desejo', jupiter: 'a sua fé e o seu crescimento', saturno: 'as suas lições e a sua disciplina', urano: 'a sua originalidade', netuno: 'a sua sensibilidade e os seus sonhos', plutao: 'o seu poder de transformação', quiron: 'a sua ferida e o seu dom de cura', nodoNorte: 'o seu caminho de crescimento' };

  /* Elementos e temperamentos (Arroyo e a tradição hipocrática). */
  T.elemento = {
    fogo: { nome: 'Fogo', funcao: 'energia vital, entusiasmo e fé', temp: 'Colérico', tempTexto: 'O temperamento colérico é quente e seco: age rápido, lidera, se inflama e se apaga. Tem coragem e iniciativa, e precisa aprender a esperar.', falta: 'Com pouco fogo, pode faltar entusiasmo e confiança para começar. Ajuda muito mexer o corpo, tomar sol e fazer pequenas coisas que pedem coragem.' },
    terra: { nome: 'Terra', funcao: 'forma, corpo e senso prático', temp: 'Melancólico', tempTexto: 'O temperamento melancólico é frio e seco: profundo, cuidadoso, persistente, perfeccionista. Constrói com seriedade e precisa aprender a confiar e a soltar.', falta: 'Com pouca terra, as ideias custam a virar realidade e o corpo fica esquecido. Ajuda muito ter rotina, contato com a natureza e tarefas feitas com as mãos.' },
    ar: { nome: 'Ar', funcao: 'mente, linguagem e relação', temp: 'Sanguíneo', tempTexto: 'O temperamento sanguíneo é quente e úmido: sociável, curioso, otimista, comunicativo. Faz pontes entre pessoas e precisa aprender a aprofundar e a concluir.', falta: 'Com pouco ar, fica difícil ver as coisas de fora e pôr o que se sente em palavras. Ajuda muito ler, conversar e escrever.' },
    agua: { nome: 'Água', funcao: 'sentimento, empatia e memória', temp: 'Fleumático', tempTexto: 'O temperamento fleumático é frio e úmido: calmo, receptivo, sensível, acolhedor. Sente o outro por dentro e precisa aprender a se proteger e a agir.', falta: 'Com pouca água, as emoções podem ficar guardadas ou parecer distantes. Ajuda muito a música, cuidar de alguém e se permitir chorar.' }
  };
  T.mistura = {
    'fogo+ar': 'É uma mistura de muita energia e muitas ideias. Você se anima depressa, e precisa lembrar de cuidar do corpo e do que sente.',
    'fogo+terra': 'É uma mistura de vontade e trabalho. Você quer e faz. Só não meça o seu valor pelo resultado.',
    'fogo+agua': 'É uma mistura de paixão e sensibilidade. Você sente forte e reage forte, e por isso pode ir da raiva à mágoa muito rápido.',
    'terra+ar': 'É uma mistura de cabeça e prática. Você pensa, planeja e executa, e precisa deixar espaço para a emoção e para o que não estava no plano.',
    'terra+agua': 'É uma mistura de cuidado e lealdade. Você ajuda de um jeito concreto, e precisa ter atenção para não se fechar no que já conhece.',
    'ar+agua': 'É uma mistura de pensamento e sentimento. Você tem imaginação e entende os outros com facilidade, mas pode demorar a decidir.'
  };

  /* Como cada elemento percebe o mundo, segundo Jung: [quando é o mais forte, quando é o mais fraco]. */
  T.jung = {
    fogo: ['Jung diria que você percebe o mundo primeiro pela intuição: enxerga uma possibilidade antes de ter as provas.', 'O que dá mais trabalho é confiar no que ainda não dá para ver.'],
    terra: ['Jung diria que você percebe o mundo primeiro pelos sentidos: confia no que dá para ver, tocar e fazer.', 'O que dá mais trabalho é o lado prático: rotina, corpo, prazos e contas.'],
    ar: ['Jung diria que você percebe o mundo primeiro pelo pensamento: precisa entender para ficar em paz.', 'O que dá mais trabalho é ver a situação de fora, com calma, e pôr em palavras o que está acontecendo.'],
    agua: ['Jung diria que você percebe o mundo primeiro pelo sentimento: sabe se algo é bom ou ruim antes de saber explicar.', 'O que dá mais trabalho é reconhecer o que sente e mostrar isso a alguém.']
  };
  T.modalidade = {
    cardinal: { nome: 'Cardinal', texto: 'O seu ritmo é o de quem começa: diante de um problema, você age.' },
    fixo: { nome: 'Fixo', texto: 'O seu ritmo é o de quem sustenta: você insiste e leva até o fim.' },
    mutavel: { nome: 'Mutável', texto: 'O seu ritmo é o de quem se adapta: você aprende rápido e muda com facilidade.' }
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
  /* As duas maneiras de viver uma casa cheia: onde ela prende e onde liberta (casas no blog LOGOS). */
  T.salaDois = [null,
    ['pensar só em si', 'usar essa força para começar algo que faça sentido'],
    ['só se sentir em segurança quando há dinheiro', 'saber o que tem valor para você e dividir um pouco'],
    ['falar muito e escutar pouco', 'uma conversa de cada vez, com atenção'],
    ['viver olhando para o passado', 'entender a sua história e ficar com o que ela tem de bom'],
    ['precisar de plateia', 'fazer o que você gosta e animar os outros a fazerem também'],
    ['a cobrança sem descanso', 'descobrir que o cuidado simples já é suficiente'],
    ['esperar que o outro complete você', 'pensar no que você faria no lugar dele'],
    ['controlar por medo de perder', 'deixar ir uma coisa de cada vez'],
    ['achar que a sua verdade é a única', 'viver de acordo com o que você acredita, sem precisar convencer ninguém'],
    ['só pensar em chegar ao alto', 'lembrar para quem você faz o que faz'],
    ['fazer de tudo para ser do grupo', 'ajudar sem deixar de ser quem você é'],
    ['fugir do mundo', 'ficar a sós o tempo necessário e depois voltar']
  ];

  /* A sombra: Plutão por casa. */
  T.plutaoCasa = [null,
    'Plutão na casa da presença: uma presença intensa que assusta e atrai. A sombra é o medo do próprio poder.',
    'Plutão no cofre: o valor próprio passa por crises e reconstruções. A sombra é o apego ou a culpa em relação ao dinheiro.',
    'Plutão na biblioteca: palavras com força de transformação. A sombra são segredos e pensamentos obsessivos.',
    'Plutão no porão das raízes: há histórias de família não contadas. A sombra mora na herança emocional dos antepassados.',
    'Plutão no jardim: amores e criações intensos, que transformam. A sombra é o controle no lugar da entrega.',
    'Plutão na oficina: o corpo e o trabalho como campo de transformação. A sombra é a compulsão por controle e perfeição.',
    'Plutão no encontro: relações que transformam a fundo. A sombra é projetar o próprio poder no outro.',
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
    { parte: 'a cabeça', texto: 'É a primeira parte a nascer, e fala de começar e de tomar as próprias decisões.' },
    { parte: 'a garganta e do pescoço', texto: 'É por ali que passa a voz, e por isso fala de dizer o que se sente.' },
    { parte: 'os ombros, dos braços e das mãos', texto: 'É com eles que a gente toca, dá e recebe. Falam da troca com os outros.' },
    { parte: 'o peito e do estômago', texto: 'O peito acolhe e o estômago digere. Falam do que alimenta você e do que ainda está difícil de engolir.' },
    { parte: 'o coração e das costas', texto: 'Falam de amor e de coragem, e também do peso que você aceita carregar.' },
    { parte: 'os intestinos', texto: 'Eles separam o que alimenta do que precisa ir embora. Falam de escolher e de soltar.' },
    { parte: 'os rins e da região lombar', texto: 'Os rins filtram e equilibram. Falam da medida entre dar e receber.' },
    { parte: 'o sexo e dos órgãos de eliminação', texto: 'São os lugares da vida nova e do que o corpo já não precisa. Falam de se renovar.' },
    { parte: 'as coxas e dos quadris', texto: 'São a força que leva o corpo para a frente. Falam de avançar com confiança.' },
    { parte: 'os joelhos e dos ossos', texto: 'O joelho dobra e levanta, e os ossos sustentam. Falam de humildade e de firmeza.' },
    { parte: 'os tornozelos e da circulação', texto: 'São eles que dão liberdade ao passo. Falam de se mover entre as pessoas sem se prender.' },
    { parte: 'os pés', texto: 'Eles carregam o corpo inteiro. Falam de confiança e de saber onde se pisa.' }
  ];

  /* Frase-semente pelo signo solar. */
  T.semente = ['Eu ouso ser o começo.', 'Eu floresço no meu tempo.', 'Minha palavra une mundos.', 'Eu sou casa para mim e para os outros.', 'Meu coração ilumina o caminho.', 'Na entrega do serviço, encontro a minha inteireza.', 'Eu busco o equilíbrio sem me perder de mim.', 'Eu morro e renasço com mais verdade.', 'Eu sigo a flecha do sentido.', 'Eu subo a minha montanha com fé.', 'Minha liberdade serve à humanidade.', 'Eu sou uma gota que contém o oceano.'];

  if (typeof module !== 'undefined') module.exports = T; else root.LapisTextosAlma = T;
})(typeof window !== 'undefined' ? window : globalThis);
