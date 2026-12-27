/* Lápis — textos de aprofundamento do Mapa da Alma.
   Linha: Liz Greene, Howard Sasportas, Stephen Arroyo, Dane Rudhyar, Alice Bailey, C. G. Jung, Annick de Souzenelle.
   Textos originais, escritos para o Lápis. */
(function (root) {
  const T = {};

  /* Fases da Lua ao nascer (Dane Rudhyar, retomado por Arroyo): ângulo Lua − Sol. */
  T.fase = [
    { nome: 'Lua Nova', ate: 45, texto: 'Você nasceu perto da Lua Nova, quando Sol e Lua caminham juntos. Rudhyar via aqui uma alma que age por impulso e instinto, como semente que rompe a terra sem saber ainda o que será. A vida se aprende fazendo: a clareza vem depois do passo, não antes.' },
    { nome: 'Lua Crescente', ate: 90, texto: 'Você nasceu na Lua Crescente. É a fase do broto que precisa se firmar contra o peso do passado: há uma luta interior entre o velho e o novo, e a sua força cresce cada vez que você escolhe o novo sem pedir licença.' },
    { nome: 'Quarto Crescente', ate: 135, texto: 'Você nasceu no Quarto Crescente, a fase da crise da ação. É a alma que constrói, que derruba estruturas gastas e ergue outras. A tensão faz parte do seu motor: você cresce quando precisa decidir.' },
    { nome: 'Lua Gibosa', ate: 180, texto: 'Você nasceu na Lua Gibosa, quase cheia. É a fase de quem aperfeiçoa: analisa, ajusta, busca o sentido do que faz. A tarefa é confiar que o caminho já está certo o bastante para ser vivido, sem esperar a perfeição.' },
    { nome: 'Lua Cheia', ate: 225, texto: 'Você nasceu na Lua Cheia, com Sol e Lua frente a frente. Arroyo e Rudhyar descrevem essa fase como consciência pelo espelho: você se conhece no encontro com o outro, e as relações são o grande laboratório da sua alma. O trabalho é unir por dentro os dois polos que a vida mostra por fora.' },
    { nome: 'Lua Disseminadora', ate: 270, texto: 'Você nasceu na Lua Disseminadora, logo depois da cheia. É a fase de quem recebeu uma visão e precisa repartir: ensinar, comunicar, espalhar o que compreendeu. A alma floresce quando o que você sabe chega a outras pessoas.' },
    { nome: 'Quarto Minguante', ate: 315, texto: 'Você nasceu no Quarto Minguante, a fase da crise de consciência. Há em você um impulso de rever crenças e desmontar o que já não tem verdade. A alma pede coerência entre o que pensa e o que vive, mesmo que isso custe mudar de rumo.' },
    { nome: 'Lua Balsâmica', ate: 360, texto: 'Você nasceu na Lua Balsâmica, a última antes da nova. Rudhyar falava de uma alma de fim de ciclo, que carrega sementes para o futuro e sente as coisas antes que aconteçam. Há algo de profético e de solitário aqui: o recolhimento é fonte, não fuga.' }
  ];

  /* Seita: mapa diurno ou noturno (tradição helenística). */
  T.seita = {
    dia: 'O seu mapa é diurno: o Sol estava acima do horizonte quando você nasceu. Na tradição antiga, isso dá a liderança ao Sol, a Júpiter e a Saturno. A sua vida tende a se organizar pelo propósito, pela visão e pelo dever, e Saturno, por ser da mesma equipe, costuma ser um mestre mais justo do que cruel.',
    noite: 'O seu mapa é noturno: o Sol estava abaixo do horizonte quando você nasceu. Na tradição antiga, isso dá a liderança à Lua, a Vênus e a Marte. A sua vida tende a se organizar pelo sentir, pela memória e pelo vínculo, e Marte, por ser da mesma equipe, costuma servir mais à coragem do que à briga.'
  };

  /* Sol e Lua como casamento interior (Jung): relação entre os elementos. */
  T.casamento = {
    igual: 'O Sol e a Lua falam o mesmo elemento. O que você quer e o que você precisa caminham juntos, e isso dá unidade e força. O risco é não enxergar o que fica de fora: o casamento interior já existe, e a tarefa é abri-lo para o diferente.',
    amigo: 'O Sol e a Lua estão em elementos que se alimentam: fogo com ar, ou terra com água. A vontade e a emoção cooperam, e a vida interior tende a ser mais fluida. Jung lembraria que até o casamento feliz precisa de conversa: escute a Lua mesmo quando o Sol já decidiu.',
    tenso: 'O Sol e a Lua estão em elementos que não se entendem com facilidade. O que você quer e o que você precisa puxam para lados diferentes. Para Jung, é justamente esse par de opostos que move a individuação: quando a consciência acolhe a necessidade da alma, sem sufocá-la, nasce uma pessoa inteira.'
  };

  /* Aspectos: o núcleo de cada encontro entre um planeta pessoal e um planeta lento. */
  T.par = {
    sol: {
      jupiter: 'A sua identidade se expande pela fé e pelo sentido. Há generosidade, otimismo e a sensação de que a vida tem um plano maior.',
      saturno: 'A sua identidade foi forjada pela responsabilidade. Liz Greene descreve aqui a figura do pai interior que exige: a autoridade que você busca fora precisa ser construída dentro.',
      urano: 'A sua identidade pede liberdade e originalidade. Você não cabe em moldes, e a vida costuma trazer rupturas que, no fundo, te devolvem a você.',
      netuno: 'A sua identidade é porosa ao invisível. Há sensibilidade artística ou espiritual, e o desafio de ter contorno sem perder a inspiração.',
      plutao: 'A sua identidade passa por mortes e renascimentos. Liz Greene leria aqui uma vontade que se forja em crises de poder: o que não te destrói, de fato, te transforma.',
      quiron: 'A sua identidade carrega uma ferida no próprio direito de brilhar. E é exatamente por ela que você aprende a curar e a orientar outras pessoas.'
    },
    lua: {
      jupiter: 'As suas emoções são generosas e protetoras. Há fé que nutre, e a capacidade de acolher quem chega como quem abre a casa inteira.',
      saturno: 'As suas emoções aprenderam cedo a se conter. No automático, elas repetem uma velha defesa e perguntam "por que eu?". Vividas com consciência, a solidão ganha nobreza: você descobre o que é seu, solta o que não é e oferece a si o cuidado que dá aos outros.',
      urano: 'As suas emoções precisam de espaço e de ar. Você se sente sufocada ou sufocado em vínculos que prendem, e o desafio é conciliar liberdade e pertencimento.',
      netuno: 'As suas emoções são oceânicas: você sente o que os outros sentem. É um dom de empatia e intuição que pede proteção, limites e tempo de silêncio.',
      plutao: 'As suas emoções não conhecem meio-termo. Os vínculos são totais e as perdas, profundas. É a alma que aprende, como na lenda da fênix, que sentir até o fundo também regenera.',
      quiron: 'A sua ferida mora no ninho, no sentir-se em casa. Ao cuidar dela com paciência, você ganha um dom raro de acolher quem também se sentiu sem lugar.'
    },
    mercurio: {
      jupiter: 'A sua mente traduz o complexo em simples. Há dom para ensinar, escrever e enxergar o sentido por trás dos fatos.',
      saturno: 'A sua mente é séria, profunda e autocrítica. Você pensa devagar e pensa bem, e precisa aprender que a sua palavra tem valor mesmo antes de estar perfeita.',
      urano: 'A sua mente é rápida e inventiva. As ideias chegam como relâmpagos, e o desafio é dar tempo para que elas virem obra.',
      netuno: 'A sua mente pensa por imagens e intuições. Há talento poético e espiritual, e a necessidade de ancorar o que se capta para não se perder no nevoeiro.',
      plutao: 'A sua mente vai ao fundo das coisas. Você investiga, desconfia do superficial e tem uma palavra que pode transformar, ou ferir, quem a escuta.',
      quiron: 'Houve uma ferida em torno da fala ou do aprendizado. Ela se transforma em dom quando você ensina com a paciência que faltou a você.'
    },
    venus: {
      jupiter: 'O seu jeito de amar é generoso e confiante. Há graça, alegria e uma facilidade natural para atrair o que você valoriza.',
      saturno: 'O seu jeito de amar é leal, lento e sério. Há a sensação antiga de precisar merecer amor. Com o tempo, o amor que você constrói fica, e esse é o seu presente.',
      urano: 'O seu jeito de amar pede liberdade e surpresa. Os vínculos mais vivos são os que deixam espaço, e a alma aprende que intimidade não é prisão.',
      netuno: 'O seu jeito de amar é romântico e idealista. Você enxerga o divino no outro, e o trabalho é amar também a pessoa real, com as suas falhas.',
      plutao: 'O seu jeito de amar é intenso e transformador. Os amores mexem com o fundo da alma, e a lição é amar sem possuir nem se deixar possuir.',
      quiron: 'A ferida está no valor próprio e no prazer. A cura vem quando você se permite receber, brincar e criar sem precisar justificar.'
    },
    marte: {
      jupiter: 'A sua força tem fé. Você age com entusiasmo, coragem e um senso de missão, e precisa de uma direção para que o fogo não se espalhe.',
      saturno: 'A sua força foi treinada pela resistência. Há uma vontade que freia e acelera ao mesmo tempo. Quando aprende a esperar a hora certa, ela se torna disciplina indestrutível.',
      urano: 'A sua força é súbita e libertária. Você reage rápido à injustiça e precisa canalizar esse raio para causas que mereçam a sua coragem.',
      netuno: 'A sua força serve a um ideal. Você age em nome de algo maior, como quem peregrina, e o risco é a ação se dispersar quando o ideal não tem chão.',
      plutao: 'A sua força é vulcânica. Há uma potência de regeneração e de liderança em crises, e a lição de usá-la para transformar e não para dominar.',
      quiron: 'A ferida está no direito de afirmar o próprio desejo. Quando você o assume, ensina outras pessoas a fazer o mesmo.'
    }
  };
  T.solLua = {
    conj: 'O Sol e a Lua estão unidos: vontade e sentimento nasceram juntos. Há inteireza e foco, e o desafio de enxergar a si mesmo de fora.',
    harm: 'O Sol e a Lua conversam em harmonia: o que você quer e o que você precisa colaboram. É uma base de equilíbrio interior que se pode oferecer aos outros.',
    tens: 'O Sol e a Lua estão em tensão: o que você quer e o que você precisa puxam para lados diferentes. Esse é o motor da sua busca, e cada vez que os dois se reconciliam, você amadurece.'
  };
  /* Como o planeta lento age, conforme o tipo de aspecto. */
  T.familia = {
    jupiter: { conj: 'Com a conjunção, essa expansão é parte do seu jeito de ser.', harm: 'Em harmonia, essa expansão chega como bênção e proteção.', tens: 'Em tensão, pede medida: o excesso é a sombra da fé.' },
    saturno: { conj: 'Com a conjunção, o mestre mora dentro de você.', harm: 'Em harmonia, a disciplina vem como aliada e dá estrutura.', tens: 'Em tensão, a prova chega como medo e cobrança, e amadurece com o tempo.' },
    urano: { conj: 'Com a conjunção, a liberdade é parte da sua natureza.', harm: 'Em harmonia, a originalidade flui e abre caminhos.', tens: 'Em tensão, a mudança chega de repente, e ensina a não se apegar.' },
    netuno: { conj: 'Com a conjunção, o invisível faz parte do seu modo de ser.', harm: 'Em harmonia, a inspiração vem fácil e protege.', tens: 'Em tensão, pede discernimento: nem toda ilusão é sonho.' },
    plutao: { conj: 'Com a conjunção, a intensidade é parte da sua natureza.', harm: 'Em harmonia, há poder de regeneração e de profundidade.', tens: 'Em tensão, a transformação vem por crise, e cada crise aproxima você de si.' },
    quiron: { conj: 'Com a conjunção, a ferida e o dom são inseparáveis.', harm: 'Em harmonia, a cura vem por caminhos suaves.', tens: 'Em tensão, a ferida pede atenção, e é ela que forma a curadora ou o curador em você.' }
  };

  /* Dignidades essenciais (domicílio, exaltação, exílio, queda). Índices dos signos 0=Áries. */
  T.dign = {
    sol: { dom: [4], exa: [0], exi: [10], que: [6] },
    lua: { dom: [3], exa: [1], exi: [9], que: [7] },
    mercurio: { dom: [2, 5], exa: [5], exi: [8, 11], que: [11] },
    venus: { dom: [1, 6], exa: [11], exi: [7, 0], que: [5] },
    marte: { dom: [0, 7], exa: [9], exi: [6, 1], que: [3] },
    jupiter: { dom: [8, 11], exa: [3], exi: [2, 5], que: [9] },
    saturno: { dom: [9, 10], exa: [6], exi: [3, 4], que: [0] }
  };
  T.dignTexto = {
    dom: 'Está em casa, no próprio domicílio. É um ponto de força natural da sua carta: aqui as coisas fluem sem esforço, e você pode confiar nesse recurso.',
    exa: 'Está em exaltação: aqui a força aparece com brilho. Por vir fácil, tende ao excesso, e se suaviza quando serve a alguém além de você.',
    exi: 'Está longe de casa, em exílio. Precisa aprender outra língua para se expressar. É mais difícil, e por isso mesmo forma uma sabedoria rara.',
    que: 'Está no signo onde perde força, e isso não é fraqueza. Mostra o que precisa ceder para que o ser apareça: ali, a personalidade não tem como se impor, e a alma encontra espaço.'
  };

  /* Lemas da alma por signo do Ascendente (paráfrase livre de Alice Bailey, Astrologia Esotérica). */
  T.lema = [
    'Em Áries, a alma diz que se adianta e, a partir do plano da mente, governa.',
    'Em Touro, a alma diz que vê e, quando o olho se abre, tudo se ilumina.',
    'Em Gêmeos, a alma reconhece o outro eu e, no declínio desse eu, cresce e brilha.',
    'Em Câncer, a alma constrói uma casa iluminada e nela passa a morar.',
    'Em Leão, a alma reconhece que é Aquilo, e que Aquilo é ela.',
    'Em Virgem, a alma se reconhece como a mãe e o filho, e como a forma que guarda a luz.',
    'Em Libra, a alma escolhe o caminho que passa entre as duas grandes linhas de força.',
    'Em Escorpião, a alma se descobre guerreira e sai vitoriosa da batalha.',
    'Em Sagitário, a alma vê a meta, alcança essa meta e então vê outra.',
    'Em Capricórnio, a alma sobe ao topo da montanha e, cheia de luz, desce para servir.',
    'Em Aquário, a alma se torna água de vida derramada para quem tem sede.',
    'Em Peixes, a alma deixa a casa do Pai e, voltando, salva.'
  ];

  /* Regentes tradicionais por signo, para o dispositor final. */
  T.regente = ['marte', 'venus', 'mercurio', 'lua', 'sol', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'saturno', 'jupiter'];
  T.dispositor = {
    sol: 'O Sol é o dono final do seu mapa: tudo converge para o propósito e para a consciência de si. A vida pede que você ocupe o centro com dignidade.',
    lua: 'A Lua é a dona final do seu mapa: tudo converge para o sentir, a memória e o cuidado. A sua bússola é emocional, e ela raramente erra quando é escutada.',
    mercurio: 'Mercúrio é o dono final do seu mapa: tudo converge para a mente, a palavra e o aprendizado. Você entende a vida contando-a.',
    venus: 'Vênus é dona final do seu mapa: tudo converge para o amor, a beleza e o valor. A sua alma busca harmonia e se realiza no que cria e no que une.',
    marte: 'Marte é o dono final do seu mapa: tudo converge para a coragem e o desejo. A sua alma se realiza agindo, e cresce a cada escolha corajosa.',
    jupiter: 'Júpiter é o dono final do seu mapa: tudo converge para a fé, o sentido e o crescimento. Você precisa de um porquê maior para viver bem.',
    saturno: 'Saturno é o dono final do seu mapa: tudo converge para a responsabilidade e o tempo. A sua obra se constrói devagar e fica.'
  };

  /* Quem sustenta a carta. Só um planeta pode ser o dono final; se há mais de um no próprio signo, o comando é partilhado. */
  const FORCA = { sol: ['o Sol', 'o propósito'], lua: ['a Lua', 'o sentir e a memória'], mercurio: ['Mercúrio', 'a mente e a palavra'], venus: ['Vênus', 'o amor e o valor'], marte: ['Marte', 'a coragem e o desejo'], jupiter: ['Júpiter', 'a fé e o sentido'], saturno: ['Saturno', 'a responsabilidade e o tempo'] };
  T.sustenta = (finais, unico) => {
    if (unico) return T.dispositor[finais[0]];
    const f = finais.map(k => `${FORCA[k][0]} (${FORCA[k][1]})`);
    if (f.length === 1) return `Uma parte da sua carta se apoia em ${f[0]}, forte no próprio signo. Os outros planetas se sustentam entre si, em círculo, sem um dono único. A alma pede que essa força sirva ao conjunto, sem querer decidir tudo.`;
    return `O comando da sua carta é partilhado entre ${f.slice(0, -1).join(', ')} e ${f[f.length - 1]}. Cada um está forte no próprio signo, e nenhum manda sozinho. A alma pede que você os faça conversar, para que a força de um não cale a do outro.`;
  };

  /* Parte da Fortuna por casa. */
  T.fortuna = [null,
    'A sua fortuna está no próprio corpo e na iniciativa: a sorte aparece quando você se apresenta.',
    'A sua fortuna está nos talentos e no trabalho concreto: a sorte vem do que você valoriza e constrói.',
    'A sua fortuna está na palavra e na vizinhança: conversas, irmãos e estudos abrem portas.',
    'A sua fortuna está na casa e na família: as raízes sustentam a sua prosperidade.',
    'A sua fortuna está na criação e na alegria: o que você faz por prazer tende a prosperar.',
    'A sua fortuna está no ofício diário e no cuidado: a sorte vem do serviço bem feito.',
    'A sua fortuna está no encontro: parcerias, clientes e o casamento trazem o seu bem.',
    'A sua fortuna está no que é partilhado: heranças, sociedades e as crises que transformam.',
    'A sua fortuna está longe: viagens, estudos superiores, fé e outras culturas.',
    'A sua fortuna está na vocação: a sorte acompanha o seu lugar no mundo.',
    'A sua fortuna está nos amigos e nos grupos: as redes e os ideais coletivos te favorecem.',
    'A sua fortuna está no silêncio: no retiro, no cuidado com quem sofre e na vida interior.'
  ];


  /* Astrologia esotérica: as três cruzes (Bailey; grupo LOGOS de astrologia esotérica). */
  T.cruz = {
    cardinal: { nome: 'Cruz Cardinal', texto: 'a cruz do espírito e da vida: a energia que inicia, abre caminhos e põe o propósito em movimento' },
    fixo: { nome: 'Cruz Fixa', texto: 'a cruz da alma e da consciência: a grande mediadora, que ilumina ao mesmo tempo a personalidade e o espírito, e que se firma pela persistência' },
    mutavel: { nome: 'Cruz Mutável', texto: 'a cruz da personalidade e da aparência: a energia que se adapta, experimenta e aprende pela variedade da vida' }
  };
  T.possivel = 'Na leitura esotérica, o Sol é o sol da probabilidade: o que você tende a ser, o caminho já conhecido. O Ascendente é o sol da possibilidade: o que você pode vir a ser, se responder ao chamado da alma. O possível nem sempre é o provável, e é nessa distância que mora o trabalho espiritual.';
  T.complementar = 'A personalidade ganha expressão espiritual quando o signo do Sol se integra ao seu signo complementar, o oposto no zodíaco. Para você, isso significa unir {sol} e {oposto}: {oferece}, junto com {ofereceOposto}.';
  T.casa12 = 'Para a astrologia esotérica, a casa 12 guarda o que a alma já foi, e a casa 1 aponta o que ela está se tornando. Os planetas no santuário são memórias antigas: talentos e medos que você já traz prontos e que pedem para ser trazidos à luz com delicadeza.';


  /* Os quatro temperamentos na leitura de Robert Ambelain, Scala Philosophorum,
     capítulo "Da Alquimia à Androquimia" (paráfrase; só a parte dos temperamentos). */
  T.ambelain = {
    intro: 'Robert Ambelain, no <em>Scala Philosophorum</em>, lê o ser humano como um pequeno universo, feito dos mesmos quatro elementos do mundo. Cada elemento corresponde a um humor do corpo e a um temperamento, com seus dons e com o risco do excesso.',
    fogo: { nome: 'Colérico', outro: 'bilioso', humor: 'bile amarela', q: 'quente e seco', dons: 'coragem, ambição, ousadia, entusiasmo e dedicação', excesso: 'irritação, orgulho, impaciência, impulsividade e vontade de dominar' },
    ar: { nome: 'Sanguíneo', outro: '', humor: 'sangue', q: 'quente e úmido', dons: 'generosidade, simpatia, vivacidade, sagacidade e altruísmo', excesso: 'inconstância, exagero nos prazeres e uma inteligência mais brilhante do que profunda' },
    terra: { nome: 'Melancólico', outro: 'nervoso', humor: 'bile negra', q: 'frio e seco', dons: 'reflexão, prudência, gosto pelo estudo, modéstia e invenção', excesso: 'desconfiança, tristeza, isolamento e inércia' },
    agua: { nome: 'Fleumático', outro: 'linfático', humor: 'linfa', q: 'frio e úmido', dons: 'sensibilidade, flexibilidade, paz e receptividade', excesso: 'indecisão, vontade frouxa, preguiça e timidez' },
    oposto: { fogo: 'agua', agua: 'fogo', ar: 'terra', terra: 'ar' },
    equilibrio: 'Ambelain lembra que o melancólico é o oposto do sanguíneo; pela mesma lógica das qualidades, o colérico é o oposto do fleumático. Na tradição dos humores, o excesso de um temperamento se equilibra cultivando as qualidades do seu oposto.'
  };


  /* Comunicação por temperamento: como se expressar e como os outros chegam até a pessoa. */
  T.comunica = {
    fogo: { fala: 'Diga o essencial sem atropelar o outro. Antes de decidir por todos, pergunte. Quando a pressa virar irritação, baixe o tom: a sua força convence mais quando chega com calor e menos com pressão.', ouvir: 'Quem fala com você deve ir direto ao ponto, trazer propostas e reconhecer a sua competência. Rodeios e drama demais fazem você perder a paciência. Desafios honestos despertam o seu melhor.', cuida: 'O seu cuidado é mão na massa: se vê que algo pesa para alguém, você já pensa no que pode tirar das costas da pessoa, e compra a briga de quem ama. Vale lembrar de perguntar se ela quer ajuda antes de resolver tudo sozinho.' },
    ar: { fala: 'Escute até o fim antes de responder, cumpra o que promete e escolha um tema para ir fundo. A sua leveza ganha peso quando vem com constância.', ouvir: 'Quem fala com você deve chegar com calor, conversa e um elogio sincero. Frieza e críticas secas apagam a sua luz. E nem todo dia é dia de festa: às vezes você só quer ser ouvido, e quem percebe isso ganha a sua confiança.', cuida: 'O seu cuidado é presença leve: mandar mensagem só porque bateu saudade, comemorar de verdade a conquista do outro, até a pequena, e ajudar alguém a tirar a cabeça do problema com uma boa risada.' },
    terra: { fala: 'Diga o que sente antes de remoer sozinho e aceite que o bom já basta, sem esperar a perfeição para falar. Compartilhar o processo, e não só o resultado, aproxima as pessoas de você.', ouvir: 'Quem fala com você deve chegar com tempo, sinceridade e coerência. Promessas vagas e críticas em público ferem a sua confiança, porque as palavras ficam guardadas por muito tempo. Respeitar o seu silêncio é um modo de ganhar a sua porta.', cuida: 'O seu cuidado é atenção: lembrar de perguntar sobre a preocupação que o outro comentou de passagem e ouvir a tristeza sem mudar de assunto. Como você lê muito nas entrelinhas, vale confirmar com a pessoa como ela está, em vez de adivinhar.' },
    agua: { fala: 'Diga não quando precisar e dê a sua opinião antes que os outros decidam por você. Ceder por carinho é bonito; sentir que sempre precisa ceder é outra coisa.', ouvir: 'Quem fala com você deve chegar com gentileza, sem gritos nem pressão, e dar tempo para você responder. Cobranças bruscas fazem você se fechar. Você se abre para quem valoriza a paz que você traz.', cuida: 'O seu cuidado é silencioso: ficar por perto sem precisar puxar assunto, pegar para si um pouco do trabalho de quem está cansado sem alardear, e topar um programa só porque ele importa para o outro.' }
  };

  root.LapisTextosAlma2 = T;
})(typeof window !== 'undefined' ? window : globalThis);
