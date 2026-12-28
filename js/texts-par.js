/* Lápis — textos do relatório Encontro de almas (sinastria e mapa composto). */
(function (root) {
  const T = {};

  T.intro = 'Quando duas pessoas se encontram, dois céus se sobrepõem. Liz Greene, em <em>Relating</em>, o seu livro sobre os relacionamentos, mostrou que o outro desperta em nós aquilo que ainda não vivemos por conta própria: por isso há encontros que curam, que provocam e que fazem crescer. No Banquete de Platão, Aristófanes conta que as almas procuram a metade perdida; a astrologia psicológica prefere dizer que procuramos no outro uma parte de nós mesmos. Esta leitura vale para casais, amigos, família e sócios.';

  T.el = {
    igual: 'Vocês têm o mesmo elemento dominante. Falam a mesma língua e se entendem sem esforço, mas podem reforçar juntos o mesmo excesso.',
    amigo: 'Os elementos de vocês se alimentam, como o fogo e o ar ou a terra e a água. Há uma ajuda natural: um dá ao outro o que falta.',
    tenso: 'Os elementos de vocês são diferentes no fundo, como o fogo e a água. Isso pede tradução, e é justamente aí que cada um aprende o que não sabia.'
  };

  /* Pares de planetas (chave em ordem alfabética). */
  T.par = {
    'lua-sol': { harm: 'É um dos laços mais clássicos: um ilumina, o outro acolhe. Há uma sensação de casa, de complemento natural.', tens: 'O que um quer e o que o outro precisa nem sempre coincidem. Com escuta, a diferença vira parceria; sem ela, vira cobrança.' },
    'sol-sol': { harm: 'Os propósitos de vocês caminham na mesma direção. Há respeito e incentivo mútuo.', tens: 'Duas vontades fortes em direções diferentes. Cada um precisa de espaço para brilhar sem apagar o outro.' },
    'lua-lua': { harm: 'Vocês se sentem em casa um com o outro. As necessidades emocionais se parecem.', tens: 'Vocês se acalmam de jeitos diferentes. Aprender o "idioma emocional" do outro é a chave.' },
    'sol-venus': { harm: 'Há admiração e carinho: um enxerga beleza no outro, e o outro se sente valorizado.', tens: 'O afeto existe, mas os gostos e os valores pedem acordos. Pequenas gentilezas fazem muita diferença.' },
    'lua-venus': { harm: 'Ternura e conforto. É um laço doce, de cuidado mútuo e de prazer em estar junto.', tens: 'O carinho é real, mas um pode sentir que dá mais do que recebe. Falem do que cada um precisa.' },
    'marte-venus': { harm: 'É a faísca da atração: desejo e encanto se encontram. Há química e vontade de estar perto.', tens: 'Atração forte com atrito: a paixão pode virar briga e voltar a ser paixão. Canalizem essa energia em projetos juntos.' },
    'venus-venus': { harm: 'Vocês gostam das mesmas coisas e amam de um jeito parecido. A convivência é leve.', tens: 'Os jeitos de amar e de gastar são diferentes. Bom motivo para aprender a gostar do que o outro gosta.' },
    'marte-marte': { harm: 'Vocês agem bem juntos: fazem, constroem, se movem no mesmo ritmo.', tens: 'Duas forças que se chocam. A competição pode ser saudável se houver um objetivo comum.' },
    'marte-sol': { harm: 'Um dá energia e coragem ao outro. Juntos, vocês tiram ideias do papel.', tens: 'Há disputa de liderança. Combinar quem decide o quê evita guerras pequenas.' },
    'lua-marte': { harm: 'Um protege o outro com coragem. Há calor e iniciativa no cuidado.', tens: 'Um pode ferir sem querer a sensibilidade do outro. Pausar antes de reagir salva muitas noites.' },
    'mercurio-mercurio': { harm: 'Vocês pensam parecido e conversam fácil: as ideias fluem, o humor também.', tens: 'Vocês raciocinam de jeitos diferentes. Perguntar "o que você quis dizer?" evita mal-entendidos.' },
    'mercurio-sol': { harm: 'Um entende o outro com clareza e sabe pôr em palavras o que o outro é.', tens: 'As palavras às vezes ferem a identidade do outro. Cuidado com a crítica.' },
    'lua-mercurio': { harm: 'Dá para falar de sentimentos sem medo. Um ajuda o outro a entender o que sente.', tens: 'Um responde com a cabeça quando o outro fala com o coração. Ouvir antes de explicar.' },
    'mercurio-venus': { harm: 'Palavras doces, conversas agradáveis, gosto parecido por arte e beleza.', tens: 'Diferenças de gosto viram assunto, não briga, se houver leveza.' },
    'saturno-sol': { harm: 'Há compromisso e lealdade: Saturno dá estrutura ao propósito do outro. Um laço que dura.', tens: 'Um pode sentir o outro como peso ou cobrança. É um laço de aprendizado sério, que pede paciência dos dois.' },
    'lua-saturno': { harm: 'Há segurança e responsabilidade afetiva. Um sustenta o outro nas fases difíceis.', tens: 'Um pode se sentir frio para o outro, ou o outro pode se sentir controlado. Calor e limites, juntos.' },
    'saturno-venus': { harm: 'Um amor que amadurece com o tempo: fidelidade, constância, construção a dois.', tens: 'O afeto encontra medo ou reserva. O tempo e a palavra dada desfazem as defesas.' },
    'marte-saturno': { harm: 'Disciplina e força juntas: excelente para trabalhar e construir algo concreto.', tens: 'Um freia o outro. Frustração acumulada precisa de saída, como esporte, trabalho ou conversa franca.' },
    'jupiter-sol': { harm: 'Um faz o outro crescer, acreditar mais em si e ver mais longe.', tens: 'Generosidade com exagero: promessas grandes demais. Bom para sonhar junto, com pé no chão.' },
    'jupiter-lua': { harm: 'Há alegria e generosidade emocional. Juntos, vocês se sentem maiores.', tens: 'Um pode prometer mais apoio do que consegue dar. Melhor pouco e certo.' },
    'asc-sol': { harm: 'Um reconhece o outro logo de cara: há uma simpatia imediata, como se já se conhecessem.', tens: 'A presença de um mexe com a identidade do outro. Há fascínio e choque, e os dois se veem com mais clareza.' },
    'asc-lua': { harm: 'Um se sente à vontade com o jeito do outro. É fácil relaxar juntos.', tens: 'O jeito de um toca a sensibilidade do outro. Delicadeza no trato faz toda a diferença.' },
    'asc-venus': { harm: 'Um acha o outro bonito, agradável, fácil de gostar. Há charme no encontro.', tens: 'Atração com diferença de gosto: o charme existe, mas pede acordos.' },
    'asc-marte': { harm: 'Um dá ânimo e coragem ao outro. Juntos, vocês se movem.', tens: 'A energia de um pode parecer invasiva para o outro. Bom combinar ritmos e espaços.' },
    'asc-jupiter': { harm: 'Um faz o outro se sentir maior, mais confiante, mais otimista. Uma presença de sorte.', tens: 'Entusiasmo com excesso: um pode prometer ou esperar demais do outro.' },
    'asc-saturno': { harm: 'Há seriedade e confiança: um dá chão ao outro, e o laço tende a durar.', tens: 'Um pode se sentir julgado ou contido pelo outro. Com o tempo, o respeito transforma o peso em segurança.' },
    'asc-mercurio': { harm: 'A conversa flui desde o primeiro dia. Um entende o jeito do outro.', tens: 'As palavras de um podem soar críticas ao outro. Leveza ajuda.' },
    'jupiter-venus': { harm: 'Afeto generoso, prazer, viagens, celebração. Um laço de sorte.', tens: 'Exagero no prazer ou nos gastos. A alegria pede medida.' }
  };
  T.generico = {
    harm: 'Aqui os dois se apoiam com naturalidade.',
    tens: 'Aqui os dois se provocam, e é nesse atrito que vocês crescem.'
  };
  T.asp = { conjuncao: 'em conjunção com', sextil: 'em sextil com', quadratura: 'em quadratura com', trigono: 'em trígono com', oposicao: 'em oposição a' };

  /* Casas: onde os planetas de um caem nas casas do outro. */
  T.casaPl = { sol: 'ilumina', lua: 'aquece', venus: 'embeleza', marte: 'agita', saturno: 'estrutura e testa', jupiter: 'expande' };

  T.nodo = 'Quando o Nodo de uma pessoa toca um planeta pessoal da outra, a astrologia esotérica fala em laço de alma: um encontro que parece marcado. O Nodo Norte aponta para o que a relação veio construir; o Nodo Sul, para uma familiaridade antiga, como se vocês já se conhecessem.';
  T.compostoIntro = 'Também existe um mapa só da relação, feito com o ponto médio entre os planetas dos dois. Chama-se mapa composto. Ele não fala de nenhum de vocês em separado: fala do que vocês são juntos, e o Sol dele mostra para que vocês se encontraram.';
  T.solComposto = [
    'Vocês se dão bem quando começam alguma coisa juntos, e a relação esfria quando nada acontece.', 'Vocês se dão bem quando constroem algo com calma: uma casa, uma rotina, um projeto que dure.', 'Vocês se dão bem conversando. Enquanto houver assunto e curiosidade, há relação.',
    'Vocês se dão bem quando cuidam um do outro e têm um lugar que é dos dois.', 'Vocês se dão bem quando criam, brincam e comemoram juntos.', 'Vocês se dão bem quando se ajudam nas coisas do dia a dia, sem cobrar perfeição.',
    'Vocês se dão bem quando há equilíbrio, e cada um tem a sua vez de escolher.', 'Vocês se dão bem quando podem dizer a verdade, até a mais difícil.', 'Vocês se dão bem quando aprendem, viajam e acreditam juntos em alguma coisa.',
    'Vocês se dão bem quando têm um objetivo comum e cumprem o que combinaram.', 'Vocês se dão bem quando são amigos antes de tudo, e cada um tem o seu espaço.', 'Vocês se dão bem quando há delicadeza, e um percebe o que o outro sente sem precisar perguntar.'
  ];
  /* "A quem este encontro serve": o signo do Sol composto. */
  T.serve = [
    'Este encontro serve <b>ao que ainda não começou</b>. Juntos, vocês têm a coragem que falta a cada um a sós, e ela fica mais bonita quando abre caminho para outros.',
    'Este encontro serve <b>ao que precisa de tempo para crescer</b>. Juntos, vocês dão chão às coisas, e a alma pede que esse chão seja partilhado, e não cercado.',
    'Este encontro serve <b>à conversa entre os diferentes</b>. Juntos, vocês traduzem um mundo para o outro, e a alma pede que a palavra aproxime mais do que explique.',
    'Este encontro serve <b>a quem precisa de abrigo</b>. Juntos, vocês fazem casa, e a alma pede que a porta dessa casa saiba se abrir.',
    'Este encontro serve <b>à alegria</b>. Juntos, vocês acendem luz, e a alma pede que ninguém precise se apagar para o outro brilhar.',
    'Este encontro serve <b>ao cuidado silencioso</b>. Juntos, vocês melhoram o que tocam, e a alma pede que a mesma paciência valha para as falhas um do outro.',
    'Este encontro serve <b>à paz que é justa</b>. Juntos, vocês procuram a medida, e a alma pede verdade antes da harmonia.',
    'Este encontro serve <b>ao que precisa renascer</b>. Juntos, vocês vão ao fundo, e a alma pede que um não segure o outro lá embaixo: desçam e subam de mãos dadas.',
    'Este encontro serve <b>à busca</b>. Juntos, vocês enxergam mais longe, e a alma pede que o caminho seja vivido hoje, e não só sonhado.',
    'Este encontro serve <b>a uma obra que fica</b>. Juntos, vocês constroem, e a alma pede que o afeto não vire tarefa.',
    'Este encontro serve <b>a algo maior do que vocês dois</b>. Juntos, vocês pensam no futuro de muitos, e a alma pede que sobre calor para quem está ao lado.',
    'Este encontro serve <b>à compaixão</b>. Juntos, vocês sentem o que não se diz, e a alma pede que cada um saiba onde termina e onde o outro começa.'
  ];
  /* O que a alma de cada um traz, pelo Ascendente. Completa "traz ...". */
  T.almaTraz = ['a coragem de dar o primeiro passo', 'a calma de quem sabe ficar', 'a leveza de quem sabe perguntar', 'o colo', 'o calor do coração', 'o cuidado com o que é frágil', 'o dom de ver os dois lados', 'a verdade que não foge do escuro', 'a fé no caminho', 'a firmeza de quem cumpre', 'a liberdade de ser diferente', 'a ternura que não julga'];
  T.almaFim = 'Nenhum dos dois veio para completar o outro. Cada um veio lembrar ao outro o que ele já é.';
  T.perguntas = [
    'O que eu admiro no outro que também existe em mim, esperando para ser vivido?',
    'O que me irrita no outro, e que parte minha isso revela?',
    'O que esta relação veio construir que nenhum de nós faria sozinho?',
    'No lugar do outro, com a história dele, o que eu faria?'
  ];
  T.semente = 'Quando duas almas se encontram de verdade, as duas se transformam.';
  T.jung = 'Jung comparava o encontro de duas pessoas ao contato de duas substâncias químicas: se há reação, as duas saem transformadas.';

  root.LapisTextosPar = T;
})(window);
