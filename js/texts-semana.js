/* Lápis — textos da leitura Influências da semana.
   Leitura esotérica: a semana é um clima de energias, e a pergunta é com que consciência você responde a elas.
   Regra para texto novo: nada de previsão nem de susto. Cada energia aparece em dois usos: no automático da
   personalidade, que repete padrões antigos, e com consciência, a serviço de algo maior. */
(function (root) {
  const T = {};

  /* O campo mais vivo da semana, por casa. curto: título; txt: abertura; auto e luz: os dois usos; perg: para levar. */
  T.foco = [null,
    { curto: 'presença', txt: 'A energia da semana se reúne <b>em você</b>: no corpo, no olhar, no modo de entrar em cada lugar. Antes do que você faz, a alma se expressa no jeito como você está.', auto: 'vestir a mesma máscara de sempre e reagir antes de sentir.', luz: 'chegar inteiro, e deixar que a sua presença fale antes das palavras.', perg: 'Quem chega primeiro, a sua presença ou a sua defesa?' },
    { curto: 'valor', txt: 'A energia da semana se reúne <b>no que você valoriza</b>: o dinheiro, o tempo, os seus talentos. A matéria é uma energia como as outras, e mostra em que você confia.', auto: 'segurar por medo de faltar, ou medir o próprio valor pelo que se tem.', luz: 'usar os seus recursos como quem cuida de algo que lhe foi confiado.', perg: 'O que você guarda por amor, e o que guarda por medo?' },
    { curto: 'palavra', txt: 'A energia da semana se reúne <b>na mente e na palavra</b>: conversas, estudos, irmãos, o caminho de todo dia. A palavra é um ato criador, e cada frase carrega uma intenção.', auto: 'responder depressa, comentar tudo e repetir opiniões prontas.', luz: 'fazer uma pausa antes de falar, e dizer só o que é verdadeiro e necessário.', perg: 'De que lugar em você nasce a sua palavra?' },
    { curto: 'raízes', txt: 'A energia da semana se reúne <b>nas raízes</b>: o lar, a família, a memória, o que você sente quando ninguém vê. Toda construção se apoia nesse chão.', auto: 'voltar ao papel de sempre na família, ou se fechar no passado.', luz: 'honrar de onde você veio e ser, por dentro, o próprio abrigo.', perg: 'O que em você precisa de colo, e não de solução?' },
    { curto: 'criação', txt: 'A energia da semana se reúne <b>no coração que cria</b>: o amor, os filhos, a arte, a alegria. Criar é deixar a luz passar por você e ganhar forma.', auto: 'criar e amar à espera de aplauso.', luz: 'oferecer o que é seu com alegria, mesmo sem plateia.', perg: 'O que você faria só pela alegria de fazer?' },
    { curto: 'serviço', txt: 'A energia da semana se reúne <b>no serviço</b>: a rotina, o ofício, o corpo e a saúde. É no gesto repetido que a alma aprende a morar na matéria.', auto: 'fazer por obrigação, cobrar perfeição e esquecer de si.', luz: 'pôr presença no que é pequeno, e cuidar do corpo como de um templo.', perg: 'A quem serve o que você faz todos os dias?' },
    { curto: 'encontro', txt: 'A energia da semana se reúne <b>no encontro</b>: o par, os sócios, quem está à sua frente. O outro é um espelho onde a alma se reconhece.', auto: 'ceder para agradar, ou acusar no outro o que é seu.', luz: 'ver a alma do outro sem perder o próprio centro.', perg: 'O que você vê no outro que também mora em você?' },
    { curto: 'transformação', txt: 'A energia da semana se reúne <b>na transformação</b>: a intimidade, o que se partilha, o que termina. O que se solta aqui volta como força.', auto: 'controlar, vigiar e guardar em silêncio o que pesa.', luz: 'confiar e deixar morrer a forma que já cumpriu o seu papel.', perg: 'O que já terminou, e só espera a sua permissão para partir?' },
    { curto: 'busca de sentido', txt: 'A energia da semana se reúne <b>na busca de sentido</b>: a fé, os estudos, as viagens, os mestres. A alma levanta os olhos e procura o horizonte.', auto: 'defender certezas e querer convencer.', luz: 'viver o que você acredita, e deixar a verdade crescer com as perguntas.', perg: 'Que verdade você já sabe, e ainda não vive?' },
    { curto: 'vocação', txt: 'A energia da semana se reúne <b>na sua obra no mundo</b>: a vocação, a responsabilidade, o lugar que você ocupa. O que você faz à vista de todos revela a quem você serve.', auto: 'buscar reconhecimento e confundir o que você é com o cargo.', luz: 'exercer a autoridade como serviço, com a alma à frente da ambição.', perg: 'O que no seu trabalho é oferta, e o que ainda é prova?' },
    { curto: 'ideais', txt: 'A energia da semana se reúne <b>nos ideais</b>: os amigos, os grupos, o futuro que se sonha junto. A alma sabe que faz parte de algo maior.', auto: 'seguir o grupo para pertencer, ou se afastar para não se misturar.', luz: 'partilhar o que você tem de único com quem serve ao mesmo ideal.', perg: 'Com quem você partilha o mesmo ideal?' },
    { curto: 'silêncio', txt: 'A energia da semana se reúne <b>no silêncio</b>: o recolhimento, o sonho, a oração, o que não se mostra. É aqui que a alma fala mais baixo, e mais claro.', auto: 'fugir, se distrair e carregar dores que não são suas.', luz: 'recolher-se por escolha, e servir sem precisar ser visto.', perg: 'O que o silêncio tenta dizer a você?' }
  ];

  /* O trabalho de cada casa, nos cartões dos campos (curto, para não repetir o foco). */
  T.campo = [null,
    'O corpo e a presença estão no centro.', 'Os recursos e o valor de si estão no centro.', 'A mente, a escuta e a palavra estão no centro.', 'O lar e a vida íntima estão no centro.',
    'O coração, a alegria e a criação estão no centro.', 'O ofício, a rotina e o corpo estão no centro.', 'As relações de um para um estão no centro.', 'A intimidade, a partilha e a entrega estão no centro.',
    'A fé, o estudo e o horizonte estão no centro.', 'A vocação e a responsabilidade estão no centro.', 'Os amigos e os projetos de grupo estão no centro.', 'O recolhimento e a vida interior estão no centro.'
  ];

  /* O que cada planeta faz na casa por onde passa. */
  T.passa = {
    sol: 'acende a consciência. O que estava à sombra pode ser visto e vivido por inteiro.',
    mercurio: 'abre a conversa. A mente faz ponte entre o que a alma sabe e o que você consegue dizer.',
    venus: 'traz o amor que compreende. Ela une, suaviza e mostra o que tem valor de verdade.',
    marte: 'traz força e iniciativa. A vontade procura uma causa que mereça o seu esforço.',
    jupiter: 'alarga. A confiança e a compreensão crescem neste campo.',
    saturno: 'dá forma. Aqui a alma amadurece pela responsabilidade.',
    urano: 'desperta. O que é só costume pede para respirar.',
    netuno: 'afina a sensibilidade. As fronteiras ficam mais leves.',
    plutao: 'desce à raiz. O que já cumpriu o seu papel se transforma.',
    quiron: 'cura pela ternura. A ferida vira compreensão.'
  };
  T.retros = { um: 'está retrógrado', mais: 'estão retrógrados', txt: 'a energia trabalha por dentro, para rever antes de agir.' };
  T.retro = 'Está retrógrado: a energia trabalha por dentro, para rever antes de agir.';

  /* Os dois usos de cada energia. */
  T.usos = {
    sol: ['querer ser o centro, ou se apagar para não incomodar.', 'iluminar sem ofuscar, e lembrar que a luz passa por você.'],
    mercurio: ['pensar em círculos e falar para preencher o vazio.', 'aquietar a mente até que ela escute, e só então traduzir.'],
    venus: ['agradar para ter afeto, ou buscar conforto para não sentir.', 'amar com lucidez, e aproximar o que estava separado.'],
    marte: ['reagir, competir, transformar a pressa em conflito.', 'pôr a força a serviço do que é mais alto em você.'],
    jupiter: ['exagerar, prometer demais e querer sempre mais.', 'confiar e repartir o que cresce em você.'],
    saturno: ['endurecer, se cobrar e obedecer ao medo.', 'assumir com amor o que é seu, um passo de cada vez.'],
    urano: ['romper por impaciência, só para sentir alívio.', 'libertar-se por dentro e renovar a forma, guardando a essência.'],
    netuno: ['se iludir, se distrair ou absorver a dor de todos.', 'sentir com o outro sem se perder, e deixar que a compaixão guie.'],
    plutao: ['controlar, insistir e se apegar ao que já acabou.', 'soltar, e usar essa força para regenerar.'],
    quiron: ['se defender no ponto que dói, ou se julgar insuficiente.', 'acolher a própria ferida, e com ela compreender a dos outros.']
  };

  /* Planetas rápidos sobre os pontos do mapa natal. Os lentos usam os textos do Ano pessoal (LapisTextosAno.toque). */
  T.toque = {
    sol: {
      sol: 'A luz de hoje conversa com a luz com que você nasceu. Lembre-se do que faz você se sentir vivo.', lua: 'A consciência ilumina o que você sente. A emoção vista com clareza deixa de governar.', mercurio: 'A mente fica clara. É um bom momento para nomear o que estava confuso.', venus: 'O coração se reconhece no que é belo. Deixe o afeto aparecer.',
      marte: 'A vontade ganha luz. Pergunte para onde ela quer ir antes de soltá-la.', jupiter: 'A fé se aquece. O sentido aparece quando você olha a vida de mais alto.', saturno: 'A luz encontra a estrutura. O que você sustenta com verdade fica à vista.', urano: 'Um clarão atravessa a rotina. A sua diferença é parte do que você veio oferecer.',
      netuno: 'A luz fica mais suave, e a inspiração se aproxima. Reserve um tempo sem barulho.', plutao: 'A consciência desce ao que é profundo. O que você olha de frente perde o poder de comandar às escondidas.', asc: 'A luz passa pelo seu modo de ser. A alma quer ser vista como é.', mc: 'A sua vocação recebe luz. Olhe para o que você constrói e lembre para quem.'
    },
    mercurio: {
      sol: 'O pensamento encontra o centro. Escute a si antes de se explicar.', lua: 'A palavra chega perto da emoção. Dar nome ao que você sente já é um cuidado.', mercurio: 'A mente conversa consigo mesma. Repare nos pensamentos que se repetem.', venus: 'A palavra se adoça. É um bom momento para dizer o afeto que ficou guardado.',
      marte: 'O pensamento ganha fio. Use-o para abrir caminho, e não para ferir.', jupiter: 'A mente se abre para o que é maior. Uma leitura ou uma conversa pode dar altura ao olhar.', saturno: 'O pensamento pede silêncio e método. Poucas palavras, com peso.', urano: 'A intuição chega antes do raciocínio. Anote o clarão, e entenda depois.',
      netuno: 'A mente pensa por imagens. Sonhos, música e oração dizem mais do que argumentos.', plutao: 'A pergunta vai à raiz. Busque compreender, sem investigar o outro.', asc: 'As suas palavras mostram quem você é. Fale devagar, com presença.', mc: 'A palavra serve à vocação. O que você sabe pode ser útil a alguém.'
    },
    venus: {
      sol: 'O amor toca o centro de quem você é. Receba, sem precisar merecer.', lua: 'A ternura encontra a memória. Cuide de si como cuidaria de quem ama.', mercurio: 'O afeto entra no pensamento. Pense no outro com gentileza.', venus: 'O amor de hoje conversa com o seu jeito de amar. O que tem valor para você, de verdade?',
      marte: 'O desejo e o afeto se encontram. Quando andam juntos, a força fica delicada.', jupiter: 'O coração se alarga. A generosidade é a sua forma de riqueza.', saturno: 'O amor se torna compromisso. A fidelidade ao essencial vale mais do que o encanto.', urano: 'O amor pede ar. Vínculo verdadeiro não aprisiona.',
      netuno: 'O amor se abre para além de um só alguém. Arte e prece são os seus idiomas.', plutao: 'O afeto desce ao fundo. Amar também é soltar a posse.', asc: 'A sua presença se suaviza. A beleza, aqui, é estar em paz consigo.', mc: 'A vocação lembra que nasceu de um amor. Ponha beleza no que você entrega.'
    },
    marte: {
      sol: 'A vontade e a identidade se encontram. A coragem que importa é a de ser fiel a si.', lua: 'A força toca o que é sensível. Sinta a irritação antes de agir: ela protege algo que pede cuidado.', mercurio: 'A palavra ganha impulso. Entre o pensamento e a fala, respire.', venus: 'O desejo se acende. Pergunte se ele aproxima ou se apenas quer ter.',
      marte: 'A força de hoje encontra a sua força de origem. O guerreiro em você escolhe a sua causa.', jupiter: 'A vontade ganha horizonte. Mire no que é grande, sem atropelar o caminho.', saturno: 'O impulso encontra o limite. A disciplina transforma a pressa em obra.', urano: 'A vontade quer se libertar. Mude com consciência, e não por explosão.',
      netuno: 'A ação pede inspiração. Se a força faltar, o convite é render-se, e não insistir.', plutao: 'Uma força antiga vem à tona. Ela serve para regenerar, e não para dominar.', asc: 'A energia passa pelo corpo. Mova-se, e deixe a firmeza ser serena.', mc: 'A vocação pede iniciativa. Dê um passo real em nome do que você serve.'
    }
  };

  /* Como as duas energias conversam. */
  T.modo = { conjuncao: 'duas energias que se fundem', sextil: 'uma energia que oferece ajuda à outra', quadratura: 'atrito que pede uma resposta nova', trigono: 'energia que corre com facilidade', oposicao: 'dois lados que pedem equilíbrio' };
  T.pt = { urano: 'o seu Urano', netuno: 'o seu Netuno', plutao: 'o seu Plutão' };

  /* O céu de todos. */
  T.ess = { sol: 'a consciência', mercurio: 'a mente', venus: 'o amor', marte: 'a vontade', jupiter: 'a fé', saturno: 'a maturidade', urano: 'a liberdade', netuno: 'a compaixão', plutao: 'a força que transforma' };
  T.entre = { conjuncao: 'se fundem', sextil: 'se oferecem ajuda', quadratura: 'se desafiam a crescer', trigono: 'correm no mesmo rio', oposicao: 'se olham de frente' };
  T.lingua = ['da coragem', 'da constância', 'da curiosidade', 'do cuidado', 'do coração', 'da humildade', 'da harmonia', 'da profundidade', 'do horizonte', 'da responsabilidade', 'do bem comum', 'da compaixão'];
  T.paraDentro = 'se volta para dentro, para rever o que foi vivido depressa';
  T.paraFora = 'retoma o passo, e o que amadureceu por dentro pode agir de novo';

  /* As fases da Lua: nome, título sem hora de nascimento, sentido, gesto da semana e frase para guardar. */
  T.fase = [
    { nome: 'Lua nova', curto: 'começo', txt: 'O Sol e a Lua se unem no escuro. É a hora da semente: a intenção vem antes da forma.', gesto: 'No dia da Lua nova, fique alguns minutos em silêncio e escreva uma só intenção. Que ela fale do que você quer ser, e não do que quer ter.', semente: 'Toda luz começa no escuro.' },
    { nome: 'Quarto crescente', curto: 'impulso', txt: 'A luz cresce e encontra resistência. O que você quer pede uma escolha.', gesto: 'Escolha um hábito que trabalha contra a sua intenção e, nesta semana, observe-o sem briga. Ver já é começar a soltar.', semente: 'A resistência mostra onde a alma quer crescer.' },
    { nome: 'Lua cheia', curto: 'plenitude', txt: 'A Lua recebe toda a luz do Sol. Na tradição de Alice Bailey, é o melhor tempo para meditar, porque a personalidade está inteira diante da alma.', gesto: 'No dia da Lua cheia, medite por alguns minutos com a coluna ereta e o coração quieto. No fim, ofereça essa luz a alguém, em pensamento.', semente: 'O que recebo de luz, eu passo adiante.' },
    { nome: 'Quarto minguante', curto: 'entrega', txt: 'A luz se recolhe. É a hora de compreender o que foi vivido e deixar ir o resto.', gesto: 'Antes de dormir, reveja o dia de trás para a frente, sem se julgar. Agradeça uma coisa e solte outra.', semente: 'Soltar também é uma forma de confiar.' }
  ];
  T.eclipse = 'Há um eclipse nesse dia: a luz se cala por um instante, e o convite é mais silêncio do que ação.';

  /* A Lua pelas casas do mapa: onde a sensibilidade está. */
  T.lua = [null,
    'A sensibilidade está à flor da pele. Escute o corpo antes de responder ao mundo.', 'A alma busca segurança. Alimente-se do que é simples e verdadeiro.', 'As emoções querem conversa. Escreva, ouça, caminhe.', 'O coração pede casa. Recolha-se perto do que lhe é íntimo.',
    'A criança interior quer brincar. Deixe a alegria ser leve.', 'O cuidado passa pelas mãos. Ponha ordem em algo pequeno, com carinho.', 'Você sente mais o outro. Acolha, e volte ao seu centro.', 'As águas ficam fundas. Não apresse o que você sente.',
    'A alma quer horizonte. Um texto, uma prece ou o céu aberto bastam.', 'O que você sente aparece no que você faz. Trabalhe com ternura.', 'O coração procura os seus. Partilhe um sonho.', 'A sensibilidade se recolhe. Descanse, sonhe e ore.'];
  T.luaToca = { sol: 'sentir e ser se encontram', lua: 'as marés de dentro recomeçam o seu ciclo', asc: 'o que você sente aparece no seu rosto', mc: 'o coração se lembra da vocação' };

  root.LapisTextosSemana = T;
})(typeof window !== 'undefined' ? window : globalThis);
