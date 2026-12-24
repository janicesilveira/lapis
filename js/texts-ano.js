/* Lápis — textos do relatório Ano pessoal (os próximos 12 meses).
   A voz é de conversa: curta, concreta, de quem fala com uma pessoa. Cada frase aparece uma vez só na leitura:
   o que é de cada planeta fica em "voz", o que acontece em cada mês fica em "toque", "solar" e "lunar". */
(function (root) {
  const T = {};

  /* As salas em poucas palavras. Completa "a sala 6, de ...". */
  T.sala = [null, 'corpo e identidade', 'dinheiro e valor próprio', 'palavra e aprendizado', 'casa e família', 'amor e criação', 'trabalho e saúde',
    'parcerias', 'intimidade e mudanças profundas', 'estudos, fé e viagens', 'carreira', 'amigos e projetos', 'silêncio e vida interior'];

  /* Profecção anual: técnica helenística (Vettius Valens, século II). A cada aniversário, uma casa do mapa assume o ano. */
  T.prof = [null,
    'Este é um ano em que <b>a história volta para você</b>. Talvez você tenha passado muito tempo cuidando do que era dos outros. Agora o corpo, a aparência e a vontade pedem a sua atenção, e é uma boa hora para começar algo com a sua cara.',
    'Este é um ano para <b>olhar de frente o que é seu</b>: o dinheiro, sim, mas também os talentos que você oferece barato demais. Arrumar as contas e arrumar a autoestima costumam ser, aqui, a mesma tarefa.',
    'Este é um ano <b>de conversa</b>. Um curso, um texto, um irmão que reaparece, um caminho novo até o trabalho: as coisas importantes chegam por vias pequenas. Leia, pergunte, escreva.',
    'Este é um ano que <b>leva você para casa</b>. Pode ser uma mudança, uma reforma, um assunto de família, ou só a vontade de ter um canto onde descansar de verdade. O que você resolver nas raízes vai segurar o resto.',
    'Este é um ano para <b>gostar da vida</b>. Um amor, um filho, uma obra, uma brincadeira levada a sério. Se faz tempo que você só cumpre obrigações, comece por aí.',
    'Este é um ano que se decide <b>no dia comum</b>. O sono, a comida, a agenda, o jeito de trabalhar: um hábito que você mudar agora vai render mais do que qualquer grande promessa.',
    'Este é um ano que se vive <b>a dois</b>. Um casamento, uma sociedade, uma amizade próxima ou até um adversário vai mostrar a você algo que, sem companhia, não daria para ver.',
    'Este é um ano <b>de ir ao fundo</b>. Alguma coisa chega ao fim, e pode doer. Também é quando se fala do que ninguém falava: dívidas, heranças, desejo, medo. Do outro lado, você sai com menos peso.',
    'Este é um ano que <b>pede horizonte</b>. Uma viagem, uma faculdade, uma fé que você quer entender melhor. A vida de sempre fica apertada, e isso é sinal de crescimento, não de ingratidão.',
    'Este é um ano em que <b>as pessoas veem o que você faz</b>. Vêm mais responsabilidade e mais reconhecimento, quase sempre juntos. Vale escolher bem por qual trabalho você quer que lembrem de você.',
    'Este é um ano <b>de turma</b>. Amigos novos, um grupo, um projeto que não caberia em uma pessoa só. Repare também em quem já não combina com o futuro que você imagina.',
    'Este é um ano <b>de recolhimento</b>. Ele fecha um ciclo de doze, e por isso é natural querer menos barulho. Durma, reze, escreva, deixe terminar o que já terminou. O próximo começo está se formando sem fazer alarde.'
  ];

  /* O que muda no aniversário, dentro destes doze meses. Completa "começa ...". */
  T.vira = [null, 'um ciclo novo de doze anos, com você no centro', 'um ano mais prático, de dinheiro e valor próprio', 'um ano mais leve e falante', 'um ano mais voltado para a casa e a família',
    'um ano com mais alegria e criação', 'um ano de pôr a rotina em ordem', 'um ano mais voltado para o outro', 'um ano mais fundo, de encerrar e transformar', 'um ano de estudo, fé e estrada',
    'um ano mais visível, de carreira', 'um ano mais coletivo, de amigos e planos', 'um ano mais quieto, de fechar o ciclo'];

  /* O senhor do ano: quem conduz. */
  T.senhor = {
    sol: 'Quando é ele que conduz, a pergunta de cada escolha fica simples: isto tem a ver comigo?',
    lua: 'Com ela à frente, o ano anda conforme o seu humor e o seu descanso. Quando você se cuida, tudo flui melhor.',
    mercurio: 'Com ele à frente, muita coisa se resolve falando. Um telefonema pode valer por um mês de preocupação.',
    venus: 'Com ela à frente, o caminho passa pelo que você gosta. Desconfie do que exige que você deixe de gostar.',
    marte: 'Com ele à frente, o ano responde a quem dá o primeiro passo. Só escolha bem as brigas.',
    jupiter: 'Com ele à frente, o ano é generoso, e a dificuldade fica em escolher uma coisa entre muitas.',
    saturno: 'Com ele à frente, o ano anda devagar e bem. O que você fizer com capricho não vai precisar ser refeito.'
  };

  /* Uma sala que concentra quase tudo. */
  T.fio = [null,
    'Os assuntos mudam, mas a pergunta por trás é a mesma: quem é você quando não está respondendo a ninguém?',
    'Por trás de assuntos bem diferentes, você vai encontrar a mesma dúvida: quanto eu acho que mereço?',
    'Quase tudo vai pedir que você diga em voz alta o que por enquanto só pensa.',
    'Mesmo quando o assunto parecer trabalho ou amor, olhe para a sua casa. É dela que ele vem.',
    'Mesmo nos assuntos sérios, o que desata é a alegria. Não a deixe para o fim da lista.',
    'O que quer que aconteça vai aparecer primeiro no corpo e na agenda. Quando um dos dois reclamar, escute.',
    'Vai ser difícil, este ano, separar o que é seu do que é da relação. Comece pela conversa honesta.',
    'O que muda este ano muda por baixo, antes de aparecer. Não se assuste com o silêncio que vem antes.',
    'Tudo vai pedir um porquê. Se você souber para que está fazendo, aguenta bem o resto.',
    'De um jeito ou de outro, os assuntos vão bater na porta do seu trabalho e do nome que você construiu.',
    'As respostas vêm pelas pessoas. Não tente resolver em particular o que pede companhia.',
    'Boa parte do que importa vai acontecer dentro de você, sem plateia. Reserve tempo para perceber.'
  ];

  /* Júpiter e Saturno pelas salas. */
  T.jup = [null,
    '<b>Você aparece mais</b>, e as pessoas recebem bem. Aproveite para se apresentar ao que ainda não conhece você.',
    '<b>O dinheiro circula melhor</b>, na entrada e na saída. Guarde uma parte antes de comemorar.',
    '<b>Uma ideia sua encontra ouvidos</b>. É um bom tempo para fazer um curso, escrever ou reatar com um irmão.',
    '<b>A casa fica maior</b>, por dentro ou por fora. Receba gente, melhore o que der, faça as pazes com quem puder.',
    '<b>O coração fica mais solto</b>. Namoro, filhos, arte: aqui a vida sorri para quem se permite.',
    '<b>O trabalho de todo dia melhora</b>. Uma ajuda, uma vaga, um tratamento que funciona. Só não aceite todas as tarefas de uma vez.',
    '<b>Chega gente boa</b>. Uma parceria pode abrir uma porta que, sem companhia, você nem veria.',
    '<b>O que estava preso se solta</b>: um acerto de contas, um empréstimo, uma conversa íntima que faltava.',
    '<b>O mundo fica maior</b>. Marque a viagem, faça a matrícula, publique o que está na gaveta.',
    '<b>O seu trabalho é notado</b>. Se houver um convite para subir, é bem possível que você já tenha preparo.',
    '<b>Os amigos trazem sorte</b>. Diga em voz alta o que você sonha: alguém conhece alguém.',
    '<b>Existe uma proteção silenciosa</b>. A ajuda vem de onde você não procurou, e o descanso rende mais do que a pressa.'
  ];
  T.sat = [null,
    'A vida anda exigindo mais do seu corpo e da sua postura. <b>Assuma menos coisas</b>, mas assuma por inteiro.',
    'É hora de <b>fazer contas com calma</b> e gastar com critério. O que parece aperto está ensinando o que tem valor.',
    'As palavras passam a pesar. <b>Prometa pouco e cumpra</b>, e estude o que você sempre adiou por achar difícil.',
    'Um dever de família pode cair no seu colo. <b>Cuide sem carregar o mundo</b>, e conserte o alicerce antes da fachada.',
    'A alegria fica mais séria, às vezes tímida. <b>Crie com disciplina</b>: meia hora por dia vale mais do que esperar inspiração.',
    'A rotina cobra o que foi deixado para depois. <b>Marque o exame, arrume o horário</b>, diga não ao que é demais.',
    'As relações pedem definição. <b>Fica o que é verdadeiro</b>, e isso costuma ser menos gente e mais compromisso.',
    'Há contas antigas para acertar, de dinheiro ou de afeto. <b>Olhe para elas sem se castigar</b>.',
    'As certezas passam por uma prova. <b>Fique com a fé que resiste às perguntas</b>, e solte a que era só costume.',
    'O trabalho pesa e também se firma. <b>Este é o topo de uma subida longa</b>, então ande no seu passo.',
    'O círculo de amigos diminui e melhora. <b>Escolha um projeto</b> e vá até o fim com ele.',
    'Há cansaços que só passam com silêncio. <b>Tire um peso das costas</b> antes de aceitar outro.'
  ];
  T.anda = {
    volta: ['{P} volta por uns meses à sala {n}, de {c}. <b>Termine o que ficou aberto</b> ali.', '{P} dá um passo atrás, para a sala {n}, de {c}. <b>Revise antes de seguir</b>.'],
    retoma: ['{P} retoma a sala {n}, de {c}, e <b>o que estava parado anda</b>.', '{P} está de novo na sala {n}, de {c}. Agora <b>é para valer</b>.']
  };

  /* Cada planeta lento: quem é a visita e como recebê-la. f: aspectos fluidos; t: tensos. */
  T.voz = {
    jupiter: {
      f: 'Júpiter é a visita alegre do ano: chega com convites e deixa a casa mais clara. Como tudo parece fácil, muita gente deixa passar. <b>Escolha uma porta e entre</b>, em vez de admirar todas.',
      t: 'Júpiter chega com fome de mais: mais planos, mais compromissos, mais gasto. O desejo de crescer é verdadeiro. <b>Cuide só da medida</b>, porque um sim dito por entusiasmo também precisa ser cumprido.'
    },
    saturno: {
      f: 'Saturno, este ano, está do seu lado. É aquele professor exigente que finalmente reconhece o esforço. <b>Assine, organize, assuma</b>: o que você firmar com ele por perto costuma ficar de pé.',
      t: 'Saturno vai testar algumas paredes da sua vida. Vem com demora, com cansaço, com um "ainda não". Costuma ser duro na hora e fazer sentido depois. <b>Faça uma coisa por vez</b> e não se compare com ninguém.'
    },
    urano: {
      f: 'Urano abre uma janela onde você só via parede. A mudança vem sem quebrar nada: uma ideia, uma pessoa diferente, um jeito novo de fazer o de sempre. <b>Experimente antes de julgar</b>.',
      t: 'Urano não bate na porta. O que estava rígido se mexe, e às vezes de um dia para o outro. Se há algo que você sabe que precisa mudar, <b>mude você primeiro</b>, com calma, e o susto será menor.'
    },
    netuno: {
      f: 'Netuno afina a sua sensibilidade. Os sonhos ficam mais nítidos, a música toca mais fundo, a oração vem mais fácil. <b>Dê um lugar a isso na semana</b>, mesmo que pequeno.',
      t: 'Netuno traz neblina. Você pode se cansar sem saber por quê, ou ver em alguém o que gostaria de ver. Vai passar. Enquanto dura, <b>adie as decisões grandes</b> e peça a opinião de quem tem os pés no chão.'
    },
    plutao: {
      f: 'Plutão trabalha por baixo da terra, e desta vez a favor. Há uma força funda à disposição para largar um vício, uma mágoa, um papel antigo. <b>Use-a com intenção</b>: ela não aparece todo ano.',
      t: 'Plutão mexe no que é mais fundo, e nada do que ele toca continua igual. Pode aparecer como disputa, como perda de controle, como um fim. <b>Solte antes que precisem arrancar</b>. O que é seu de verdade ele não leva.'
    },
    quiron: {
      f: 'Quíron é o curador ferido dos gregos. Este ano ele traz algum alívio para uma dor antiga: a palavra certa, um bom terapeuta, um gesto simples. <b>Aceite a ajuda</b>.',
      t: 'Quíron encosta num ponto que já doeu antes. Você vai reconhecer. Desta vez há mais idade e mais recursos do que quando a ferida se abriu, então <b>trate-se como trataria alguém que ama</b>.'
    }
  };

  /* O que cada encontro costuma trazer, em uma ou duas frases. */
  T.toque = {
    jupiter: {
      sol: { f: '<b>A confiança volta</b>. É um bom mês para pedir, propor e se mostrar.', t: 'Você pode querer abraçar tudo. <b>Fique com o que cabe na sua semana</b>.' },
      lua: { f: '<b>O coração descansa</b>. Boas notícias em casa, ou uma saudade que se resolve com um abraço.', t: 'A emoção transborda, e com ela a vontade de compensar comendo, comprando ou cuidando demais. <b>Vá devagar com você</b>.' },
      mercurio: { f: '<b>Uma conversa abre caminho</b>. Mande a mensagem, envie o currículo, comece o curso.', t: 'Muita ideia e pouco detalhe. <b>Leia até o fim antes de assinar</b>.' },
      venus: { f: '<b>O afeto vem fácil</b>, e o dinheiro também respira. Aceite o convite para sair.', t: 'O coração exagera e o cartão acompanha. <b>Espere uma noite antes de comprar ou declarar</b>.' },
      marte: { f: '<b>Sobra energia</b>. Comece o que dava preguiça só de pensar.', t: 'A pressa pode atropelar alguém, ou você. <b>Gaste a força no corpo</b> antes de gastar na discussão.' },
      jupiter: { f: 'A fé e os planos se entendem. <b>Pense grande sem culpa</b> e anote para onde quer ir.', t: 'O que você acreditava pode ficar pequeno para o que você quer agora. <b>Reveja o plano</b>, sem jogar tudo fora.' },
      saturno: { f: '<b>Um peso antigo fica mais leve</b>. Alguém mais experiente pode ajudar.', t: 'Um lado seu quer ir e o outro quer garantias. <b>Avance um degrau</b>, não a escada inteira.' },
      asc: { f: '<b>As pessoas se aproximam</b>. O seu jeito de chegar abre portas.', t: 'Muita gente chamando, muitos compromissos. <b>Nem todo convite é para você</b>.' },
      mc: { f: '<b>O trabalho dá um passo à frente</b>. Uma indicação ou um elogio pode virar oportunidade.', t: 'Uma proposta maior do que parece. <b>Pergunte quanto tempo ela vai custar</b> à sua vida em casa.' }
    },
    saturno: {
      sol: { f: '<b>Você se sente em terreno firme</b>. Bom momento para assumir algo que exija constância.', t: '<b>A energia cai e a cobrança sobe</b>. Corte o que é supérfluo e proteja o descanso.' },
      lua: { f: '<b>A emoção encontra chão</b>. Uma conversa adulta em família resolve mais do que se esperava.', t: 'Pode vir uma sensação de estar sem companhia no que sente. <b>Fale com alguém</b>, mesmo sem saber explicar.' },
      mercurio: { f: '<b>A cabeça fica clara</b>. Ótimo para estudar, revisar e fechar um contrato.', t: 'O pensamento pesa e as respostas demoram. <b>Escreva em vez de remoer</b>.' },
      venus: { f: '<b>O amor fica mais sério, no bom sentido</b>. Combinem, planejem, acertem as contas da casa.', t: 'Uma relação ou o orçamento passa por um teste. <b>Pergunte o que ainda é troca</b> e o que virou só hábito.' },
      marte: { f: '<b>A força obedece</b>. Aquilo que exige paciência e repetição sai bem feito.', t: 'Você acelera e a vida segura. <b>Não force a porta</b>: use o tempo para preparar melhor.' },
      jupiter: { f: '<b>O sonho ganha prazo</b>. Um plano antigo cabe, enfim, numa agenda.', t: 'Um plano esbarra na realidade. <b>Diminua o tamanho, mantenha a direção</b>.' },
      saturno: { f: '<b>O que você construiu se sustenta</b>. Dá para melhorar um acordo ou dividir um encargo.', t: 'É mês de conferir a estrutura. <b>Conserte agora</b> o que você vinha remendando.' },
      asc: { f: '<b>As pessoas confiam em você</b>. A sua palavra tem peso sem precisar de volume.', t: 'O corpo pede outro ritmo, e as relações também. <b>Diga até onde você pode ir</b>.' },
      mc: { f: '<b>O reconhecimento vem por mérito</b>. Peça o que é justo, com calma e com dados.', t: 'Uma responsabilidade grande no trabalho. <b>Aceite se fizer sentido daqui a cinco anos</b>, não só hoje.' }
    },
    urano: {
      sol: { f: '<b>Dá vontade de se reinventar</b>, e dá para fazer isso sem romper com ninguém.', t: 'O papel que você vinha fazendo aperta. <b>Mude um pedaço por escolha</b>, antes que a inquietação escolha por você.' },
      lua: { f: '<b>A casa respira</b>. Uma mudança pequena no jeito de viver muda o seu humor.', t: 'O humor vira de repente, ou algo em casa sai do lugar. <b>Não decida no susto</b>.' },
      mercurio: { f: '<b>Vem uma ideia que você não teria no ano passado</b>. Anote na hora.', t: 'A mente dispara e o sono some. <b>Desligue o celular mais cedo</b> e guarde a resposta atravessada.' },
      venus: { f: '<b>Alguém ou algo diferente encanta você</b>. Deixe a surpresa entrar.', t: 'O amor quer ar. <b>Fale da liberdade que falta</b> antes de falar em ir embora.' },
      marte: { f: '<b>A coragem vem de um lugar novo</b>. Tente do jeito que nunca tentou.', t: 'Impulso forte, paciência curta. <b>Cuidado com a pressa</b>, no trânsito e nas palavras.' },
      jupiter: { f: '<b>Uma sorte fora do roteiro</b>. O convite estranho pode ser o melhor.', t: 'Uma oportunidade aparece e some depressa. <b>Teste em escala pequena</b> antes de apostar.' },
      saturno: { f: '<b>O velho e o novo se dão as mãos</b>. Dá para modernizar sem demolir.', t: 'Uma regra que você sempre seguiu deixa de servir. <b>Troque a regra</b>, preserve o cuidado que havia nela.' },
      asc: { f: '<b>Mude o visual, o caminho, o cumprimento</b>. As pessoas vão notar algo leve em você.', t: 'Você já não cabe na imagem que os outros têm. <b>Avise quem está perto</b> de que algo está mudando.' },
      mc: { f: '<b>O trabalho pega um atalho inesperado</b>. Olhe para áreas que você não considerava.', t: 'A carreira pode dar uma guinada. <b>Tenha uma reserva e um plano B</b>, e a mudança vira escolha.' }
    },
    netuno: {
      sol: { f: '<b>Você se sente parte de algo maior</b>. Bom para arte, serviço e oração.', t: 'Fica difícil saber o que você quer. <b>Não se defina agora</b>: descanse e observe.' },
      lua: { f: '<b>Você sente o que os outros não dizem</b>. Use isso para acolher, inclusive a si.', t: 'As dores alheias grudam. <b>Feche a porta um pouco</b> e pergunte: isto é meu?' },
      mercurio: { f: '<b>A imaginação está solta</b>. Escreva, desenhe, preste atenção aos sonhos.', t: 'Mal-entendidos e esquecimentos. <b>Confirme por escrito</b> o que for importante.' },
      venus: { f: '<b>O amor ganha poesia</b>. Um filme, uma música, um olhar mais demorado.', t: 'O encanto pode esconder um detalhe. <b>Ame a pessoa que está ali</b>, não a que você imagina.' },
      marte: { f: '<b>A vontade serve a uma causa</b>. Você age melhor quando é por alguém.', t: 'A energia escorre pelos dedos. <b>Faça menos</b>, e não insista onde ninguém responde.' },
      jupiter: { f: '<b>A fé se aprofunda</b>. Uma leitura ou um retiro pode marcar você.', t: 'Promessas bonitas demais. <b>Peça o número, a data e o nome</b> antes de acreditar.' },
      saturno: { f: '<b>Um sonho aceita ter forma</b>. Comece pequeno e com hora marcada.', t: 'Uma certeza de anos se desfaz devagar. <b>Deixe ir sem pressa</b> de pôr outra no lugar.' },
      asc: { f: '<b>A sua presença acalma</b>. As pessoas vão querer contar coisas a você.', t: 'Você absorve o ambiente inteiro. <b>Água, sono e menos gente</b> ajudam mais do que explicações.' },
      mc: { f: '<b>O trabalho pede alma</b>. Leve para ele algo que você ama fazer.', t: 'O rumo profissional fica nublado. <b>Não peça demissão na neblina</b>.' }
    },
    plutao: {
      sol: { f: '<b>Uma força calma sustenta você</b>. Dá para mudar algo que parecia parte da sua natureza.', t: 'Uma versão sua está terminando. <b>Não brigue para mantê-la</b>.' },
      lua: { f: '<b>Um sentimento antigo se cura na raiz</b>. Falar da infância pode ajudar.', t: 'Emoções fortes, vindas de longe. <b>Deixe que passem por você</b> com alguém de confiança por perto.' },
      mercurio: { f: '<b>Você enxerga o que está por trás</b>. Bom para pesquisa, terapia e conversas francas.', t: 'Um pensamento gira sem parar. <b>Diga em voz alta</b>: ele perde força.' },
      venus: { f: '<b>O amor vai mais fundo</b>. O que era simpatia pode virar entrega.', t: 'Ciúme, posse, tudo ou nada. <b>Pergunte do que você tem medo</b> antes de cobrar.' },
      marte: { f: '<b>A sua determinação impressiona</b>. Aponte-a para uma coisa só.', t: 'Uma queda de braço aparece. <b>Nem toda disputa merece você</b>.' },
      jupiter: { f: '<b>Uma ambição ganha raiz</b>. Os recursos aparecem para o que é bem pensado.', t: 'A vontade de vencer pode cegar. <b>Veja quem paga o preço</b> do seu plano.' },
      saturno: { f: '<b>Você reforma por dentro sem derrubar a casa</b>. Um dever antigo muda de sentido.', t: 'Uma estrutura velha não aguenta mais. <b>Ajude-a a terminar</b> com dignidade.' },
      asc: { f: '<b>O seu olhar fica mais firme</b>. As pessoas percebem e respeitam.', t: 'Você sai desta fase com outro rosto. <b>Escolha com cuidado quem anda ao seu lado</b> agora.' },
      mc: { f: '<b>A sua influência cresce sem alarde</b>. Use-a a favor de alguém.', t: 'Jogo de poder no trabalho, ou o fim de uma etapa. <b>Guarde a sua integridade</b>, que o cargo se refaz.' }
    },
    quiron: {
      sol: { f: '<b>Você se perdoa por algo</b>. Talvez nem lembre o dia em que parou de doer.', t: 'Volta a dúvida de não ser o bastante. <b>Ela é antiga, e você cresceu</b>.' },
      lua: { f: '<b>Alguém cuida de você do jeito que faltou</b>. Deixe.', t: 'Uma saudade ou uma mágoa de família vem à tona. <b>Chore se vier o choro</b>, e depois procure colo.' },
      mercurio: { f: '<b>Uma frase cura</b>. Pode ser dita a você, ou dita por você.', t: 'Alguém corrige ou interrompe, e dói mais do que deveria. <b>A sua palavra vale</b>, mesmo tremendo.' },
      venus: { f: '<b>Você volta a acreditar que merece afeto</b>. Repare em quem trata você bem.', t: 'Aparece o medo de não merecer amor. <b>Não aceite menos por causa dele</b>.' },
      marte: { f: '<b>Você consegue dizer não sem pedir desculpa</b>. É uma pequena libertação.', t: 'Uma raiva guardada se mexe. <b>Dê a ela um movimento</b>: uma caminhada, uma carta, uma conversa.' },
      jupiter: { f: '<b>A esperança volta depois de uma decepção</b>. Um professor ou um livro ajuda.', t: 'Uma crença que machucou pede revisão. <b>Fique com o que ainda consola</b>.' },
      saturno: { f: '<b>Você faz as pazes com uma autoridade</b>, ou com a sua própria exigência.', t: 'Uma cobrança toca onde dói. <b>Separe o que é dever do que é culpa</b>.' },
      asc: { f: '<b>Você se olha no espelho com mais carinho</b>. O corpo agradece.', t: 'Uma insegurança com o corpo ou com a imagem reaparece. <b>Ninguém está olhando tanto quanto você</b>.' },
      mc: { f: '<b>O que você sofreu vira ofício</b>. Alguém vai pedir justamente o que você aprendeu.', t: 'Uma crítica no trabalho mexe com algo antigo. <b>Ouça a parte útil</b>, devolva o resto.' }
    }
  };
  T.retorno = {
    jupiter: '<b>Começa um ciclo novo de doze anos</b>, e o começo dele é agora. Escolha uma semente que valha a espera.',
    saturno: '<b>É uma das grandes viradas da vida</b>, e só acontece a cada 29 anos. Fica o que é verdadeiro, sai o que era expectativa dos outros.'
  };

  /* Eclipses: solar (sol) planta, lunar (lua) mostra ou encerra. Por sala. */
  T.solar = [null,
    '<b>Comece algo que leve o seu nome</b>. Um corte de cabelo já conta.', '<b>Abra uma nova fonte</b>: de renda, de talento ou de respeito por si.', '<b>Puxe a conversa</b> ou comece a aprender o que dá curiosidade.', '<b>Um novo começo em casa</b>, de endereço ou de clima.',
    '<b>Dê início ao que faz o seu olho brilhar</b>, mesmo sem saber aonde vai dar.', '<b>Escolha um hábito</b> e comece no dia seguinte.', '<b>Uma relação começa ou recomeça</b>. Diga o que espera dela.', '<b>Prepare o terreno para um desapego</b>. Pode ser uma gaveta, pode ser uma mágoa.',
    '<b>Planeje a viagem ou o estudo</b> que você vem adiando.', '<b>Um rumo novo no trabalho</b> quer nascer. Dê o primeiro telefonema.', '<b>Entre num grupo, chame os amigos</b>, conte o plano.', '<b>Comece uma prática só sua</b>: oração, diário, dez minutos de silêncio.'];
  T.lunar = [null,
    'Você percebe <b>que imagem sua já não serve</b>. Deixe-a ir.', 'Fica claro <b>onde o dinheiro ou a energia vazam</b>. Feche a torneira.', '<b>Uma verdade é dita</b>, por você ou para você.', '<b>Um assunto de família chega a uma conclusão</b>.',
    'Um romance ou uma criação <b>mostra o que é de verdade</b>.', 'O corpo ou a rotina <b>dá um recado claro</b>. Leve a sério.', 'Uma parceria <b>se define</b>, para ficar ou para terminar bem.', '<b>Algo guardado vem à luz</b>. Alivia, mesmo quando assusta.',
    'Uma busca ou um curso <b>chega ao ponto em que faz sentido</b>.', '<b>Você colhe no trabalho</b> o que plantou há meses, e pode querer outra coisa depois.', '<b>Alguém sai da roda, alguém fica</b>. Agradeça aos dois.', 'Um sonho ou uma lembrança <b>explica algo que você sentia</b> sem entender.'];
  T.solarSem = ['<b>Plante alguma coisa</b>. O que começa por estes dias cresce ao longo de meio ano.', '<b>Bom dia para o primeiro passo</b> que você vem ensaiando.', '<b>Faça um pedido e um plano</b>, nessa ordem.'];
  T.lunarSem = ['<b>Algo se mostra ou se completa</b>. Observe antes de agir.', '<b>Um assunto amadurece</b> e pede para ser encerrado com carinho.', '<b>O que estava escondido aparece</b>, e fica mais simples decidir.'];
  T.eclToca = 'Ele cai perto {pt}, então mexe com você mais do que com a maioria.';
  T.eclTocaMais = 'Também cai perto {pt}: é o mesmo assunto, um passo adiante.';

  /* Quando o mesmo encontro se repete por causa da retrogradação. */
  T.volta = [
    '{p} toca de novo {x}, como em {m}. <b>Veja o que mudou de lá para cá</b>.',
    'Lembra de {m}? {p} retoma a conversa com {x}, e <b>agora você já conhece o assunto</b>.',
    '{p} visita outra vez {x}. <b>O que ficou pela metade em {m} pode andar</b>.',
    '{p} reencontra {x}, depois de {m}. <b>Responda diferente</b>, se da outra vez não gostou da resposta.',
    'O tema de {m} reaparece, com {p} e {x}. Desta vez, <b>decida o que fica</b>.',
    '{p} ainda tem algo a dizer a respeito do que tocou em {m}: {x}. <b>Escute com calma</b>.',
    'Desde {m}, {p} e {x} ficaram com uma conversa em aberto. <b>Agora dá para terminar a frase</b>.',
    '{p} passa de novo por aqui: {x}, como em {m}. <b>Confira se a decisão daquela época ainda vale</b>.',
    'O que {p} mostrou em {m} volta por outro ângulo: {x}. <b>Repare no detalhe que escapou</b>.'
  ];
  T.vazio = [
    'Nada de grande passa por aqui. <b>Descanse sem culpa</b>.',
    'O céu está quieto. Bom para <b>pôr em dia o que é simples</b>.',
    'Mês de vida comum, e isso é um presente. <b>Veja os amigos, durma cedo</b>.',
    'Sem visitas importantes. <b>Deixe assentar</b> o que os outros meses trouxeram.',
    'Um intervalo. <b>Releia o que escreveu ou prometeu</b> no começo do ano.',
    'Silêncio lá em cima. <b>Aproveite para fazer só o que gosta</b>.',
    'Nenhum prazo do céu. <b>Ande no seu ritmo</b>.'
  ];

  /* O assunto do mês, em duas ou três palavras. */
  T.assunto = { sol: 'você e os seus planos', lua: 'casa e emoções', mercurio: 'conversas e estudos', venus: 'amor e dinheiro', marte: 'energia e coragem', jupiter: 'fé e futuro', saturno: 'deveres e estrutura', asc: 'corpo e presença', mc: 'trabalho e rumo' };

  T.pl = { jupiter: 'Júpiter', saturno: 'Saturno', urano: 'Urano', netuno: 'Netuno', plutao: 'Plutão', quiron: 'Quíron' };
  T.asp = { conjuncao: 'em conjunção com', sextil: 'em sextil com', quadratura: 'em quadratura com', trigono: 'em trígono com', oposicao: 'em oposição a' };
  T.pt = { sol: 'o seu Sol', lua: 'a sua Lua', mercurio: 'o seu Mercúrio', venus: 'a sua Vênus', marte: 'o seu Marte', jupiter: 'o seu Júpiter', saturno: 'o seu Saturno', asc: 'o seu Ascendente', mc: 'o seu Meio do Céu' };

  /* Para refletir: uma pergunta da sala do ano e uma do trânsito mais forte. */
  T.pergSala = [null,
    'O que você começaria este ano se não precisasse da aprovação de ninguém?', 'O que você faz tão bem que esqueceu de cobrar, ou de valorizar?', 'Qual conversa, se acontecesse esta semana, deixaria o seu ano mais leve?', 'O que faria a sua casa parecer mais sua?',
    'Quando foi a última vez que você perdeu a hora fazendo algo de que gosta?', 'Qual hábito de hoje a pessoa que você quer ser não teria?', 'Quem conhece você de verdade, e quando foi a última conversa sem pressa?', 'O que já acabou e continua ocupando espaço?',
    'O que você quer entender antes de o ano terminar?', 'Por qual trabalho você gostaria que lembrassem de você?', 'Quem estaria na mesa do futuro que você imagina?', 'O que você ouviria se passasse um dia inteiro em silêncio?'];
  T.pergPl = {
    jupiter: 'Entre tantas portas, qual você abriria mesmo que ninguém ficasse sabendo?', saturno: 'O que merece ser feito devagar, mesmo que ninguém elogie?', urano: 'O que você já sabe que vai mudar, e ainda não contou a ninguém?',
    netuno: 'O que você está vendo, e o que gostaria de estar vendo?', plutao: 'Se você soltasse o controle de uma só coisa, qual seria?', quiron: 'Que cuidado você oferece aos outros e ainda não ofereceu a si?'
  };
  /* "Como você chega a este ano?": a única pergunta que não vem do céu. A resposta muda o tom da leitura.
     nome: botão; abre: a primeira fala; sala: encontro com o ano (quieto, ativo ou de trato com a vida);
     visita: diante de um ano que flui (f) ou que aperta (t); meses: como ler o calendário; pergunta: a reflexão. */
  T.momento = {
    comecando: { nome: 'Começando algo', abre: 'você chega a este ano <b>com algo nas mãos que ainda está no começo</b>. É normal ter mais vontade do que certeza.',
      sala: { quieto: 'O ano, porém, é mais de raiz do que de folha. Comece sem pressa de mostrar.', ativo: 'E o ano combina com isso: ele gosta de quem dá o primeiro passo.', trato: 'O ano ajuda pelo lado prático: o seu começo vai precisar de método e de boas companhias.' },
      visita: { f: 'Para quem está começando, é um bom vento. Use-o para firmar a base, não só para correr.', t: 'Para quem está começando, isso pode dar vontade de desistir cedo. Dê ao que nasceu o tempo de um ano antes de julgar.' },
      meses: 'Como você está começando, repare nos meses em que um assunto volta: eles mostram se a raiz pegou.', pergunta: 'O que você precisa proteger neste começo, até que ele se sustente?' },
    colhendo: { nome: 'Colhendo', abre: 'você chega a este ano <b>na hora da colheita</b>. Houve trabalho antes, e ele merece ser visto, a começar por você.',
      sala: { quieto: 'O ano é quieto, bom para saborear o que deu certo antes de plantar de novo.', ativo: 'O ano vai chamar você para mais. Aceite o que combina com o que já amadureceu.', trato: 'O ano convida a repartir e organizar o que chegou, para que dure.' },
      visita: { f: 'Para quem está colhendo, é tempo de receber sem achar que foi sorte.', t: 'Para quem está colhendo, isso funciona como uma peneira: separa o que é fruto do que já é só peso.' },
      meses: 'Como você está colhendo, use os meses calmos para agradecer e descansar. Colheita também cansa.', pergunta: 'Do que você colheu, o que quer guardar e o que quer repartir?' },
    crise: { nome: 'Atravessando uma crise', abre: 'você chega a este ano <b>no meio de uma travessia difícil</b>. Então vamos devagar. Nada do que vem a seguir é cobrança.',
      sala: { quieto: 'O ano não pede pressa nem desempenho, e isso já é um alívio.', ativo: 'O ano tem movimento, mas ninguém precisa correr. Um passo pequeno por semana já é andar.', trato: 'O ano se apoia em coisas simples: a rotina, uma conversa, uma conta resolvida por vez.' },
      visita: { f: 'Há uma ajuda real por perto. Você não precisa merecê-la, só aceitar.', t: 'Sei que já está pesado. Leia isto como um mapa do terreno, para que nada pegue você de surpresa, e não como aviso de mais dor.' },
      meses: 'Leia um mês por vez, só o que está perto. E, se o peso ficar grande demais, procure alguém de confiança ou um profissional: atravessar com companhia é mais leve.', pergunta: 'Quem pode atravessar isto com você, e o que você poderia pedir a essa pessoa?' },
    transicao: { nome: 'Em transição', abre: 'você chega a este ano <b>entre uma margem e outra</b>. O que era já não serve, o que vem ainda não tem nome, e isso cansa.',
      sala: { quieto: 'O ano protege quem está no meio do caminho: ele pede silêncio antes de resposta.', ativo: 'O ano empurra para a outra margem. Vá, mesmo sem ver tudo.', trato: 'O ano oferece apoios concretos para a passagem: pessoas, tarefas, combinados.' },
      visita: { f: 'Para quem está em transição, é uma ponte. Atravesse enquanto ela está firme.', t: 'Para quem está em transição, isso apressa o que já ia mudar. Leve com você só o essencial.' },
      meses: 'Como você está em transição, olhe com carinho para os eclipses: costumam marcar os pontos em que a margem muda.', pergunta: 'O que você ainda carrega da margem de onde saiu?' },
    calmaria: { nome: 'Em calmaria', abre: 'você chega a este ano <b>em águas calmas</b>. Que bom. Nem toda fase precisa de um grande acontecimento.',
      sala: { quieto: 'O ano segue no mesmo tom, e o convite é ir mais para dentro, sem se acomodar.', ativo: 'O ano vai soprar um pouco mais forte. Você tem descanso de sobra para aproveitar.', trato: 'O ano ajuda a cuidar bem do que já está de pé.' },
      visita: { f: 'Para quem está em calmaria, há aqui um convite que não faz barulho. Seria fácil não perceber.', t: 'Para quem está em calmaria, isso pode soar como um despertador. Você tem sossego para responder bem.' },
      meses: 'Como você está em calmaria, escolha um único mês para ousar. Os outros podem continuar mansos.', pergunta: 'Esta calma é descanso ou é espera?' },
    energia: { nome: 'Com energia e motivação', abre: 'você chega a este ano <b>com o tanque cheio</b>. Dá para sentir a vontade de fazer acontecer.',
      sala: { quieto: 'O ano é mais quieto do que você, e vai pedir que essa força trabalhe para dentro primeiro.', ativo: 'O ano acompanha o seu passo. O cuidado é escolher uma direção e não se espalhar.', trato: 'O ano dá à sua energia onde trabalhar: gente, rotina, coisas concretas.' },
      visita: { f: 'Com a sua disposição, isso rende muito. Escolha onde pôr a força antes que os outros escolham.', t: 'Com a sua disposição, a tentação é passar por cima. Desta vez, a força está em saber a hora.' },
      meses: 'Como você está com energia, marque já os meses de abrir caminho e respeite os de descanso.', pergunta: 'Para onde vai a sua força quando ninguém está pedindo nada?' }
  };
  T.jeitoSala = [null, 'ativo', 'trato', 'ativo', 'quieto', 'ativo', 'trato', 'trato', 'quieto', 'ativo', 'ativo', 'trato', 'quieto'];
  T.semente = 'O céu propõe. Você escolhe o que plantar em cada estação.';

  root.LapisTextosAno = T;
})(typeof window !== 'undefined' ? window : globalThis);
