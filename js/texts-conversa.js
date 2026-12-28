/* Lápis — textos da conversa sobre o mapa (Mapa da Alma). Voz: um astrólogo diante da carta, falando com uma pessoa.
   Regras: linguagem simples, sem imagem difícil; texto corrido; nada de previsão; nunca dizer o nível de consciência; sem gênero.
   Quem junta as partes é js/conversa.js. Textos do Lápis, na linha de Alice Bailey, do blog LOGOS, de Howard Sasportas e de Liz Greene. */
(function (root) {
  const T = {};

  /* O assunto da casa, como se diz numa conversa. Completa "a casa n, ...". */
  T.assunto = [null, 'a do corpo e do seu jeito de chegar', 'a do dinheiro e do que você valoriza', 'a da mente, das conversas e dos irmãos', 'a da família e das suas raízes', 'a do amor, da criação e dos filhos', 'a do trabalho de cada dia e da saúde',
    'a das relações a dois', 'a das crises, da intimidade e do que se divide com alguém', 'a dos estudos, das viagens e da fé', 'a da carreira e do seu lugar no mundo', 'a dos amigos, dos grupos e dos planos', 'a da vida interior e do que fica escondido'];

  /* O signo na cúspide, casa por casa (Áries a Peixes). Completa "Ela começa em X, e por isso ...". */
  T.cuspide = [null,
    ['você entra nas coisas de frente e descobre o que quer enquanto faz', 'você precisa de tempo para se soltar, e o corpo avisa cedo quando algo não está bem', 'você se apresenta conversando, e muda de jeito conforme a pessoa que está à sua frente', 'você sente primeiro se o lugar é seguro, e só depois se mostra', 'a sua presença é notada mesmo quando você não faz nada para isso', 'você observa bem antes de se expor e repara no que os outros não viram',
      'você chega procurando acordo e percebe depressa o clima entre as pessoas', 'você mostra pouco de si no começo, e as pessoas percebem que há mais por trás', 'você chega com franqueza e bom humor, e precisa de espaço para se mexer', 'você passa seriedade desde cedo e costuma ficar mais leve com os anos', 'você não faz questão de se parecer com ninguém, e isso aparece de longe', 'você absorve o ambiente em que entra, e por isso precisa escolher bem onde fica'],
    ['você prefere ganhar o seu do que esperar que alguém dê, e gasta com a mesma pressa', 'você valoriza o que dura, e a segurança material acalma você de verdade', 'o seu ganho vem mais da cabeça e da palavra do que da força, muitas vezes por mais de um caminho', 'você guarda para se proteger e para proteger os seus, e o dinheiro mexe com o emocional', 'você gosta de coisas boas e gasta com generosidade com quem ama', 'você faz conta, compara e cuida do que tem, e às vezes se preocupa além do necessário',
      'você gasta com beleza e com gente, e lida melhor com dinheiro quando combina tudo às claras', 'você sabe refazer a vida financeira, e tende a contar pouco sobre ela', 'você confia que vai dar certo, e isso abre caminhos e também faz gastar por conta', 'você constrói devagar, com plano, e tem dificuldade de aproveitar sem culpa', 'você não mede a vida pelo que possui, e pode ter ganhos de um jeito pouco comum', 'o dinheiro entra e sai sem que você perceba bem, e ajuda muito anotar'],
    ['você pensa rápido, fala na hora e às vezes precisa consertar depois', 'você aprende devagar e não esquece, e só fala quando tem certeza', 'você tem curiosidade por quase tudo e faz ligações que os outros não fazem', 'você guarda conversas inteiras na memória, principalmente as que tocaram você', 'você conta as coisas com vida, e aprende melhor quando alguém escuta com interesse', 'você nota o erro, o detalhe e a palavra fora do lugar',
      'você pensa conversando e procura dizer as coisas sem ferir', 'você desconfia da primeira resposta e faz a pergunta que ninguém quis fazer', 'você enxerga o sentido geral antes dos detalhes e ensina sem perceber', 'você pesa o que diz, e as pessoas levam a sério a sua palavra', 'você pensa por conta própria e chega a ideias que os outros só entendem depois', 'você entende mais pelo clima do que pelas palavras, e pensa por imagens'],
    ['em casa você precisa de autonomia, e é ali que a sua irritação aparece primeiro', 'você precisa de um lar estável, com conforto e pouca mudança', 'a sua casa pede conversa, livros e gente entrando e saindo', 'a família marcou você profundamente, e cuidar dos seus é quase um instinto', 'você quer orgulho da sua origem, e gosta de uma casa com alegria', 'você cuida da casa nos detalhes, e às vezes fica com mais tarefas do que deveria',
      'briga em casa tira a sua paz, e você costuma fazer a ponte entre os parentes', 'há assuntos de família que não se falam, e você sente isso mesmo sem que contem', 'você se sente em casa onde há liberdade, mesmo longe do lugar onde nasceu', 'você aprendeu cedo a ter responsabilidade dentro de casa', 'a sua família, ou o seu jeito de viver em família, foge do comum', 'você tem saudade de um lar que às vezes nem sabe dizer qual é'],
    ['você se apaixona depressa e cria melhor no impulso', 'você ama com constância e gosta de criar com as mãos', 'para você o amor começa numa boa conversa, e a criação precisa de variedade', 'você ama cuidando, e o que cria tem muito da sua história', 'você ama com o coração aberto e precisa sentir que é especial para alguém', 'você demora a relaxar no prazer, porque uma parte sua continua corrigindo',
      'você gosta do romance, do gesto bonito e de criar em parceria', 'você não sabe amar pela metade, e cria a partir do que viveu de mais forte', 'você se diverte explorando, e o amor precisa ter aventura e risada', 'você leva o amor a sério e às vezes esquece de brincar', 'você ama melhor quando há amizade e espaço, e cria coisas originais', 'você ama com muita imaginação, e a arte é um bom lugar para isso'],
    ['você trabalha com rapidez e se irrita com processo lento', 'você rende quando tem ritmo próprio, e o corpo pede regularidade', 'você precisa de variedade no trabalho, e a tensão costuma ir para os nervos', 'o clima entre as pessoas pesa mais do que a tarefa, e o estômago sente', 'você precisa pôr a sua marca no que faz, e murcha onde ninguém reconhece', 'você faz bem feito mesmo quando ninguém vai conferir, e se cobra por isso',
      'você trabalha melhor em dupla e num lugar agradável', 'você mergulha no trabalho até resolver, e precisa aprender a parar', 'você precisa ver sentido na rotina, e aguenta mal um lugar apertado', 'você assume a responsabilidade toda, e o descanso acaba ficando para depois', 'você organiza o dia do seu jeito, e regra sem motivo incomoda', 'você ajuda sem medir, e por isso o cansaço chega sem aviso'],
    ['você se atrai por gente decidida, que toma a frente e não foge de uma conversa difícil', 'você procura alguém calmo e confiável, com quem possa construir', 'você precisa de alguém com quem a conversa não acabe', 'você procura colo e lealdade, mesmo quando faz pose de quem não precisa', 'você se atrai por gente calorosa, que ocupa o próprio lugar', 'você repara em quem cuida, ajuda e faz o que prometeu',
      'você busca igualdade e gentileza, e sofre com quem não sabe conversar', 'as suas relações vão fundo depressa, e a confiança é o ponto central', 'você quer alguém que faça o seu mundo crescer e que não prenda', 'você procura compromisso sério, e prefere esperar a errar', 'você precisa de alguém que seja também amigo e respeite o seu espaço', 'você se atrai por gente sensível, e às vezes vê mais o sonho do que a pessoa'],
    ['nas crises você age logo, e só depois percebe o que sentiu', 'soltar é difícil para você, e a mudança vem quando segurar cansa mais', 'você atravessa as crises falando sobre elas e tentando entender', 'as perdas mexem com lembranças antigas, e você precisa de alguém de confiança por perto', 'você tenta passar pelas crises de cabeça erguida, e nem sempre conta que está sofrendo', 'na crise você organiza, resolve e cuida, e deixa a própria dor para depois',
      'você só se abre na intimidade quando sente equilíbrio e respeito', 'você tem uma força rara para recomeçar, e percebe o que as pessoas escondem', 'você procura uma lição em cada perda, e isso ajuda a seguir', 'você enfrenta as perdas com firmeza e chora sem ninguém ver', 'você se afasta um pouco da dor para conseguir olhar para ela', 'nas crises você se entrega, e a fé ou a arte ajudam mais do que a explicação'],
    ['você aprende indo, e defende com força aquilo em que acredita', 'a sua fé precisa de prova na vida prática, e muda devagar', 'você estuda vários assuntos ao mesmo tempo e gosta de ouvir quem pensa diferente', 'a sua fé vem da família e do sentimento, e as viagens mexem com a memória', 'você se entusiasma com um mestre, um livro ou um lugar, e quer contar para todo mundo', 'você quer entender em detalhe aquilo em que acredita, e desconfia de promessa grande',
      'você busca a verdade ouvindo os dois lados', 'você só se interessa por um estudo quando ele vai à raiz do assunto', 'você nasceu com vontade de ir longe, em viagem, em estudo ou em fé', 'você leva a sério o que estuda, e quer um saber que sirva para alguma coisa', 'você questiona o que lhe ensinaram e procura ideias à frente do tempo', 'a sua fé é mais sentida do que explicada, e lugares sagrados tocam você'],
    ['você quer tomar a frente no que faz, e aceita mal alguém mandando em tudo', 'você constrói a carreira aos poucos e quer resultado que se possa ver', 'a sua profissão pede palavra, contato e mais de uma ocupação', 'você leva cuidado para a vida profissional, e muita gente se apoia em você', 'você precisa se orgulhar do que faz e quer reconhecimento pelo que tem de seu', 'você ganha respeito pela qualidade do que entrega',
      'você se destaca pelo trato com as pessoas e pelo senso de justiça', 'você lida bem com situações que outros evitam, e não aceita uma profissão superficial', 'você precisa de um trabalho que ensine, oriente ou abra horizontes', 'você tem fôlego para chegar alto, e a autoridade vem com o tempo', 'você quer um trabalho que mude alguma coisa para muita gente', 'a sua profissão precisa ter alma: cuidado, arte ou serviço a quem sofre'],
    ['você puxa os amigos para a ação e se cansa de grupo que só planeja', 'você tem poucos amigos e fica com eles por muitos anos', 'você conhece gente de todo tipo e liga uma pessoa à outra', 'os seus amigos viram família', 'você anima os grupos e gosta de sentir que faz falta', 'você é a pessoa que ajuda, organiza e lembra dos detalhes no grupo',
      'você junta pessoas diferentes e sofre quando elas brigam', 'você testa muito antes de confiar, e depois a lealdade é total', 'você se junta a quem tem um ideal, e faz planos grandes', 'você prefere poucos amigos sérios, muitas vezes mais velhos', 'você se sente bem com gente fora do padrão e com causas coletivas', 'você sente a dor dos amigos, e precisa cuidar para não carregar tudo'],
    ['você se irrita sem saber por quê quando passa muito tempo sem ficar a sós', 'você se refaz no silêncio, na natureza e no descanso do corpo', 'a sua cabeça não para nem quando você deita, e escrever ajuda', 'você guarda mágoas e lembranças que quase ninguém conhece', 'uma parte sua queria mais reconhecimento e tem vergonha de dizer', 'você se cobra em silêncio, muito mais do que os outros imaginam',
      'você esconde o incômodo para não estragar a paz', 'você tem uma força interior que só aparece quando tudo aperta', 'você tem uma fé guardada, que aparece nas horas difíceis', 'você carrega peso sem contar a ninguém', 'as suas melhores ideias chegam quando você se afasta de todo mundo', 'os sonhos e os pressentimentos são fortes em você']];

  /* O planeta na casa: o que ele faz ali e o que pede. */
  T.planeta = {
    sol: [null,
      'Com o Sol aqui, a sua vida se organiza em torno de ser quem você é. Quando tenta caber no que esperam, você perde energia.',
      'Com o Sol aqui, muito do seu crescimento passa por descobrir o próprio valor. O dinheiro importa, mas a pergunta de fundo é outra: o que eu tenho para dar?',
      'O Sol aqui mostra que você se encontra aprendendo e falando. Guardar para si o que sabe apaga você um pouco.',
      'O Sol aqui mostra uma pessoa voltada para dentro. O que você resolve com a sua história e com os seus muda todo o resto.',
      'O Sol está muito à vontade aqui. Você precisa criar alguma coisa sua, e a alegria não é um luxo: é o que mantém você de pé.',
      'O Sol aqui mostra que você se realiza sendo útil. O cuidado é não medir o seu valor só pelo que consegue entregar no dia.',
      'O Sol aqui mostra que você se conhece por meio dos outros. Uma boa relação faz você crescer, e a tarefa é não deixar que a vontade do outro decida por você.',
      'O Sol aqui mostra uma vida de recomeços. Você amadurece quando algo acaba, e aprende a não ter medo do que não controla.',
      'O Sol aqui mostra que você precisa de um porquê. Quando estuda, viaja ou acredita em alguma coisa, você volta a si.',
      'O Sol aqui pede que você apareça e assuma o que sabe fazer. O reconhecimento vem, e fica mais leve quando o trabalho serve a alguém além de você.',
      'O Sol aqui mostra que você brilha junto com outras pessoas. Um projeto em comum dá a você uma força que, a sós, não aparece.',
      'O Sol aqui mostra alguém que precisa de silêncio para saber quem é. Muito do que você faz de melhor quase ninguém vê, e tudo bem.'],
    lua: [null,
      'Com a Lua aqui, o que você sente aparece no rosto. O seu humor muda com o ambiente, e reconhecer isso já dá alívio.',
      'A Lua aqui liga emoção e segurança. Quando o dinheiro ou a rotina balançam, você balança junto, e pequenos confortos fazem muita diferença.',
      'A Lua aqui faz você precisar falar do que sente. Uma conversa com alguém próximo organiza o seu dia inteiro.',
      'A Lua está muito à vontade aqui. A família, a de origem ou a que você formou, mexe com tudo em você, e um canto só seu é uma necessidade.',
      'A Lua aqui pede afeto com alegria. Você cuida brincando, e precisa que alguém também cuide da criança que há em você.',
      'A Lua aqui leva a emoção para o corpo e para a rotina. Dormir, comer e descansar bem não são detalhes: são o seu equilíbrio.',
      'A Lua aqui faz você buscar abrigo em alguém. O cuidado é dizer do que precisa, em vez de esperar que adivinhem.',
      'A Lua aqui sente muito fundo e fala pouco sobre isso. Você percebe a dor dos outros antes que eles contem, e precisa de alguém para quem possa contar a sua.',
      'A Lua aqui se acalma quando há um horizonte. Uma viagem, um livro ou uma oração curam mais do que muito conselho.',
      'A Lua aqui liga a sua vida pública ao seu emocional. As pessoas sentem que podem contar com você, e é preciso guardar um tempo em que ninguém precise.',
      'A Lua aqui faz dos amigos um lugar de afeto. Você cuida do grupo, e merece também um grupo que cuide de você.',
      'A Lua aqui guarda o que sente. Você capta a tristeza de um lugar inteiro, e ficar um pouco a sós ajuda a separar o que é seu.'],
    mercurio: [null,
      'Mercúrio aqui faz de você uma pessoa que pensa em voz alta e aprende depressa. Só não precisa explicar tudo o que é.',
      'Mercúrio aqui dá talento para negociar, calcular e viver do que sabe. Uma ideia sua pode ter mais valor do que você costuma cobrar.',
      'Mercúrio está em casa aqui. Ler, escrever, ensinar e conversar fazem parte do seu dia, e a sua mente precisa de alimento todos os dias.',
      'Mercúrio aqui volta sempre às histórias de família. Entender o que aconteceu, e conversar sobre isso, faz bem a você e aos seus.',
      'Mercúrio aqui dá graça à sua fala e boas ideias quando você relaxa. Criar com palavras é um caminho natural.',
      'Mercúrio aqui põe a sua inteligência no trabalho: você entende como as coisas funcionam e encontra o que precisa ser corrigido.',
      'Mercúrio aqui mostra que você pensa melhor quando troca ideias. Escutar até o fim costuma trazer a parte que faltava.',
      'Mercúrio aqui investiga. Você percebe o que não foi dito, e pode ajudar muito quando fala do assunto difícil com cuidado.',
      'Mercúrio aqui quer entender o mundo, e não só os fatos. Estudar algo maior, com calma, faz bem a você.',
      'Mercúrio aqui leva a sua palavra para a vida profissional. As pessoas podem procurar você pelo que diz, escreve ou organiza.',
      'Mercúrio aqui faz as suas ideias crescerem em grupo. Você é quem liga uma pessoa à outra.',
      'Mercúrio aqui pensa em silêncio. Muitas respostas chegam no banho, no sonho ou numa caminhada, e vale anotar.'],
    venus: [null,
      'Vênus aqui dá simpatia: as pessoas gostam de estar perto de você. O cuidado é não mudar de opinião só para agradar.',
      'Vênus está muito à vontade aqui. Você tem bom gosto e atrai recursos, e aprende a diferença entre ter e precisar ter.',
      'Vênus aqui põe gentileza na sua fala. Você sabe aproximar pessoas que não se entendiam.',
      'Vênus aqui quer uma casa bonita e em paz. O jeito como você viu o amor na infância ainda influencia o jeito como ama.',
      'Vênus aqui ama com alegria e tem talento para a arte. Você ganha vida cada vez que cria ou se encanta.',
      'Vênus aqui ama em gestos: um café pronto, um problema resolvido. Vale deixar que também façam isso por você.',
      'Vênus está em casa aqui. A vida a dois é importante para você, e uma relação boa é aquela em que os dois podem dizer a verdade.',
      'Vênus aqui ama com intensidade e quer confiança total. O amor cresce quando você não precisa testar o outro.',
      'Vênus aqui se encanta com o que é diferente: outra cultura, outro pensamento, alguém que venha de longe.',
      'Vênus aqui favorece uma profissão ligada a pessoas, à beleza ou ao acordo. O cuidado é não depender do elogio.',
      'Vênus aqui traz carinho nas amizades, e muitos amores começam assim, sem pressa.',
      'Vênus aqui ama em segredo ou em silêncio. Você dá muito sem contar a ninguém, e precisa se incluir nesse cuidado.'],
    marte: [null,
      'Marte aqui dá coragem e pressa. Você toma a iniciativa, e só precisa olhar em volta antes de sair correndo.',
      'Marte aqui faz você batalhar pelo que é seu. Essa energia constrói muito, desde que o descanso não pareça perda de tempo.',
      'Marte aqui deixa a palavra rápida e afiada. Você defende bem as suas ideias, e pode escolher quais discussões valem a pena.',
      'Marte aqui mostra força, e também irritação, dentro de casa. Muito do que incomoda hoje começou em assuntos antigos da família.',
      'Marte aqui ama com paixão e gosta de desafio. Criar, praticar um esporte e competir de leve fazem bem.',
      'Marte aqui é trabalho e mais trabalho. Você resolve o que os outros adiam, e o corpo reclama quando não há pausa.',
      'Marte aqui se acende diante dos outros. Você precisa de relações em que se possa discordar, e o segredo é falar enquanto a irritação ainda é pequena.',
      'Marte aqui não foge de crise. Você tem força para começar de novo, e o desafio é não transformar a intimidade em disputa.',
      'Marte aqui luta pelo que acredita. O estudo e a viagem dão energia, e a convicção fica melhor quando sobra lugar para a dúvida.',
      'Marte aqui quer conquistar o próprio espaço no mundo. Você trabalha bem sob pressão, e vale se perguntar para que serve cada vitória.',
      'Marte aqui move os grupos. Você puxa os outros para a frente, e o cuidado é não brigar com quem está do mesmo lado.',
      'Marte aqui guarda a raiva. Você demora a perceber que se irritou, e o corpo costuma avisar primeiro. Dizer antes evita a explosão depois.'],
    jupiter: [null,
      'Júpiter aqui dá confiança e bom humor. As pessoas se animam perto de você, e o cuidado é não prometer mais do que consegue cumprir.',
      'Júpiter aqui ajuda nos ganhos e na generosidade. O que você divide costuma voltar de algum jeito.',
      'Júpiter aqui dá gosto por aprender e facilidade para explicar. Ensinar faz bem a quem ouve e a você.',
      'Júpiter aqui traz proteção que vem da família ou da fé em família. A sua casa tende a ser um lugar que acolhe mais gente.',
      'Júpiter aqui aumenta a alegria. Filhos, alunos, arte e brincadeira abrem o seu coração.',
      'Júpiter aqui faz do trabalho um lugar de crescimento. Você melhora o ambiente por onde passa, e precisa só não aceitar tudo o que pedem.',
      'Júpiter aqui traz pessoas que ensinam você. As parcerias ampliam a sua vida quando há respeito e troca.',
      'Júpiter aqui protege nas horas difíceis. Algo em você confia que há vida depois da perda, e isso ajuda também os outros.',
      'Júpiter está em casa aqui. Estudar, viajar e buscar um sentido são quase uma necessidade, e você pode ajudar outros a encontrar o deles.',
      'Júpiter aqui abre portas na carreira. O crescimento é bom quando você continua acreditando no que faz.',
      'Júpiter aqui traz bons amigos e planos grandes. Você sai ganhando quando sonha junto.',
      'Júpiter aqui é uma ajuda que não se vê. Nas horas em que tudo parecia perdido, você costuma encontrar uma fé que nem sabia que tinha.'],
    saturno: [null,
      'Saturno aqui faz você se levar muito a sério desde cedo. Há uma sensação de precisar provar que merece estar ali, e ela diminui com a idade.',
      'Saturno aqui dá medo de faltar, mesmo quando há o suficiente. Com o tempo você aprende a construir com calma e a reconhecer o quanto já tem.',
      'Saturno aqui faz você duvidar da própria palavra. Você pensa bem e fala pouco, e quando fala as pessoas podem confiar.',
      'Saturno aqui mostra responsabilidade cedo demais dentro da família. Uma parte da sua tarefa é dar a si o apoio que talvez tenha faltado.',
      'Saturno aqui põe seriedade onde devia haver brincadeira. Amar e criar ficam mais fáceis quando você para de se julgar.',
      'Saturno aqui faz de você alguém muito confiável no trabalho. O risco é achar que nunca fez o bastante.',
      'Saturno aqui faz você ir devagar nas relações, por medo de errar ou de se machucar. O compromisso que vem com o tempo costuma ser sólido.',
      'Saturno aqui segura a emoção nas horas difíceis. Confiar em alguém é a sua prova, e também o que mais alivia.',
      'Saturno aqui não aceita uma fé pronta. Você duvida, estuda e testa, e o que fica no fim é uma convicção de verdade.',
      'Saturno aqui faz a carreira andar devagar e com exigência. Você pode chegar longe, e o respeito que conquista não depende do cargo.',
      'Saturno aqui faz você se sentir de fora, às vezes até entre amigos. Poucas amizades, bem escolhidas, valem mais para você do que uma turma grande.',
      'Saturno aqui carrega um peso que você nem sempre sabe nomear, quase uma culpa. Ficar a sós faz bem quando é descanso, e faz mal quando é castigo.'],
    urano: [null,
      'Urano aqui faz de você alguém fora do padrão. Quando para de se desculpar por isso, você dá coragem a outras pessoas.',
      'Urano aqui traz altos e baixos no dinheiro e pouca vontade de se prender a ele. Você se dá bem quando inventa o seu próprio jeito de ganhar.',
      'Urano aqui dá ideias repentinas e pouca paciência com assunto repetido. Explicar o caminho que fez ajuda os outros a acompanhar.',
      'Urano aqui fala de mudanças ou de diferenças na família. Você aprendeu a pertencer do seu jeito.',
      'Urano aqui ama com liberdade e cria o que ninguém pediu. O tédio é o que mais esfria você.',
      'Urano aqui não aguenta rotina rígida. Um trabalho com autonomia faz bem até à sua saúde.',
      'Urano aqui pede relações em que ninguém é dono de ninguém. Você fica quando sente que poderia ir.',
      'Urano aqui faz as grandes mudanças chegarem depressa. No susto, você descobre que era mais livre do que imaginava.',
      'Urano aqui faz você romper com crenças que recebeu prontas. A sua fé precisa ser descoberta por você.',
      'Urano aqui pede uma carreira com liberdade. O seu caminho pode mudar de rumo mais de uma vez, e isso não é falta de foco.',
      'Urano está em casa aqui. Os amigos são de todo tipo, e você se liga a ideias que ainda vão chegar para os outros.',
      'Urano aqui traz intuições que aparecem do nada. Vale prestar atenção nelas antes de descartar.'],
    netuno: [null,
      'Netuno aqui faz de você uma pessoa muito sensível, que os outros nem sempre enxergam como é. Saber dizer "isto é meu, isto não é" protege você.',
      'Netuno aqui deixa confuso o assunto do dinheiro. Você ajuda com facilidade, e precisa de clareza para não sair perdendo.',
      'Netuno aqui dá imaginação à sua palavra. Escrever, cantar ou contar histórias é natural, e nas conversas práticas vale confirmar se todos entenderam.',
      'Netuno aqui põe um pouco de sonho ou de ausência na história da família. Você procura um lar que também acolha o seu lado espiritual.',
      'Netuno aqui ama a ideia do amor. A arte ajuda você a dar lugar a isso, e a pessoa real agradece por ser vista como é.',
      'Netuno aqui faz você sentir o ambiente de trabalho no corpo. Ajudar é a sua vocação, e pôr limite faz parte da ajuda.',
      'Netuno aqui faz você ver o melhor das pessoas, às vezes mais do que elas mostram. O amor amadurece quando a imagem cai e o carinho fica.',
      'Netuno aqui se dissolve na intimidade e na perda. A fé ajuda, e é importante não se entregar a quem não cuida de você.',
      'Netuno aqui dá uma fé profunda, com sede de algo maior. Só vale olhar com calma para quem promete ter todas as respostas.',
      'Netuno aqui pede uma profissão com sentido: arte, cura, cuidado. Você pode levar tempo para dizer o que faz, porque o chamado vem antes do nome.',
      'Netuno aqui sonha com um mundo melhor e com amigos que sintam o mesmo. Uma decepção com um grupo não apaga o ideal.',
      'Netuno está em casa aqui. A sua vida interior é rica, e o silêncio, a música ou a oração devolvem você a si.'],
    plutao: [null,
      'Plutão aqui dá uma presença forte, que pode intimidar sem você querer. Ao longo da vida você se refaz mais de uma vez.',
      'Plutão aqui faz do dinheiro e do valor próprio um assunto intenso. Você descobre o que realmente vale quando perde o medo de perder.',
      'Plutão aqui dá uma mente que vai até o fim. A sua palavra tem peso, e pode ajudar alguém a mudar.',
      'Plutão aqui fala de histórias de família que ninguém conta direito. Olhar para elas com calma impede que se repitam em você.',
      'Plutão aqui ama e cria com tudo o que tem. O aprendizado é não tentar controlar quem você ama.',
      'Plutão aqui faz do trabalho um lugar de mudança profunda. Quando um jeito de viver se esgota, o corpo avisa, e você consegue recomeçar.',
      'Plutão aqui traz relações que transformam. Você aprende a não disputar poder com quem ama.',
      'Plutão está em casa aqui. Você entende de crise por dentro, e por isso muita gente procura você quando a vida aperta.',
      'Plutão aqui faz um estudo ou uma viagem mexerem de verdade com você. Você não aprende para acumular, aprende para mudar, e cada crença que fica para trás abre espaço para outra mais sua.',
      'Plutão aqui faz a carreira passar por fases que terminam por completo. O que não muda é a vontade de fazer algo que tenha peso na vida dos outros.',
      'Plutão aqui faz alguns grupos e amizades marcarem um antes e um depois. Você percebe jogos de poder com facilidade, e não precisa entrar neles.',
      'Plutão aqui guarda uma força que você só descobre nas horas mais difíceis. O que ficou esquecido também tem algo a ensinar.']
  };

  /* Como o planeta age no signo. Completa "Em X, ...". */
  T.modo = {
    mercurio: ['ele pensa depressa e diz o que pensa', 'ele pensa com calma e não muda de ideia por pressão', 'ele quer saber de tudo e aprende conversando', 'ele lembra do que sentiu mais do que do que ouviu', 'ele fala com entusiasmo e gosta de ser ouvido', 'ele separa, compara e encontra a falha', 'ele pesa os lados e procura a palavra justa', 'ele investiga e percebe o que está escondido', 'ele olha o quadro geral e às vezes pula o detalhe', 'ele planeja, resume e fala o necessário', 'ele tem ideias diferentes e gosta de discutir o futuro', 'ele entende por intuição e pensa em imagens'],
    venus: ['ela ama com franqueza e precisa de paixão', 'ela ama com constância e gosta de toque e conforto', 'ela se apaixona pela conversa e precisa de leveza', 'ela ama cuidando e precisa se sentir segura', 'ela ama com generosidade e precisa sentir que é vista', 'ela ama nos detalhes e demonstra ajudando', 'ela ama com delicadeza e quer harmonia', 'ela ama por inteiro e precisa de verdade', 'ela ama com liberdade e quer crescer junto', 'ela ama com seriedade e prova isso com o tempo', 'ela ama como quem é amiga e precisa de espaço', 'ela ama sem medida e se comove com facilidade'],
    marte: ['ele age rápido e de frente', 'ele age devagar e não desiste', 'ele briga com palavras e faz várias coisas ao mesmo tempo', 'ele age para proteger e às vezes se magoa em silêncio', 'ele age com orgulho e coragem', 'ele age com método e capricho', 'ele evita o conflito até não dar mais', 'ele age com estratégia e vai até o fim', 'ele age por um ideal e com entusiasmo', 'ele age com disciplina e pensa a longo prazo', 'ele age por uma causa e do próprio jeito', 'ele age quando sente, e perde força quando não vê sentido'],
    jupiter: ['ele cresce quando você arrisca', 'ele cresce com paciência e com o que é concreto', 'ele cresce com perguntas e boas conversas', 'ele cresce quando há acolhimento', 'ele cresce quando você se mostra com alegria', 'ele cresce nas coisas pequenas e bem feitas', 'ele cresce em parceria', 'ele cresce quando você vai fundo', 'ele cresce longe, na viagem e no estudo', 'ele cresce com trabalho e objetivo claro', 'ele cresce quando muita gente ganha junto', 'ele cresce com fé e compaixão'],
    saturno: ['ele ensina a agir sem esperar permissão', 'ele ensina a confiar que haverá o suficiente', 'ele ensina a acreditar na própria inteligência', 'ele ensina a aceitar que você também precisa de cuidado', 'ele ensina a se mostrar sem medo do julgamento', 'ele ensina a aceitar o que ficou bom, mesmo sem ser perfeito', 'ele ensina a fazer acordos justos', 'ele ensina a confiar e a dividir o controle', 'ele ensina a ter uma fé testada na vida', 'ele ensina a ocupar o seu lugar com paciência', 'ele ensina a fazer parte sem deixar de ser quem você é', 'ele ensina a dar limite à sensibilidade']
  };

  /* A casa ligada a outra pelo planeta que a rege (par sem ordem). */
  T.liga = {
    '1-2': 'a sua segurança em si anda junto com o que você ganha e valoriza', '1-3': 'as pessoas conhecem você pela palavra', '1-4': 'a sua família está muito presente no seu jeito de ser', '1-5': 'você se sente bem quando cria, ama e se diverte', '1-6': 'o seu corpo e o seu trabalho dependem muito um do outro', '1-7': 'você se descobre no contato com alguém', '1-8': 'as crises mudam o seu jeito de ser', '1-9': 'estudar e viajar mostram quem você é', '1-10': 'a sua pessoa e a sua profissão se misturam', '1-11': 'os amigos ajudam a formar quem você é', '1-12': 'há em você um lado reservado que pouca gente conhece',
    '2-3': 'você pode ganhar com o que sabe e com o que diz', '2-4': 'o dinheiro e a família se misturam', '2-5': 'aquilo que você faz com prazer pode ter valor', '2-6': 'o seu ganho vem do trabalho constante', '2-7': 'dinheiro e relação precisam ser conversados às claras', '2-8': 'o que é seu e o que é dividido com alguém pedem acordo', '2-9': 'investir em estudo ou viagem rende mais do que parece', '2-10': 'a carreira e os ganhos caminham juntos', '2-11': 'os amigos e os contatos abrem caminhos de ganho', '2-12': 'há uma parte da sua relação com o dinheiro que você ainda não percebeu bem',
    '3-4': 'as conversas em família marcaram o seu modo de pensar', '3-5': 'a sua palavra é criativa', '3-6': 'o que você estuda serve logo ao trabalho', '3-7': 'uma relação, para você, vive de conversa', '3-8': 'você precisa pôr em palavras o que dói', '3-9': 'o que aprende perto leva você a estudos maiores', '3-10': 'comunicar faz parte da sua profissão', '3-11': 'as suas ideias encontram eco entre amigos', '3-12': 'você pensa muita coisa que não conta',
    '4-5': 'a sua infância aparece no jeito de amar e de criar', '4-6': 'a rotina da casa pesa no seu corpo e no seu humor', '4-7': 'a relação a dois repete ou cura algo da sua família', '4-8': 'as grandes mudanças da sua vida mexem com a família', '4-9': 'a sua fé e a sua origem conversam o tempo todo', '4-10': 'família e carreira disputam o seu tempo e também se ajudam', '4-11': 'os amigos entram na sua casa como parentes', '4-12': 'há lembranças antigas que ainda agem em silêncio',
    '5-6': 'o trabalho fica leve quando tem criação', '5-7': 'o namoro e o companheirismo precisam andar juntos', '5-8': 'amar transforma você', '5-9': 'a alegria cresce quando você aprende algo novo', '5-10': 'a sua criatividade pode virar profissão', '5-11': 'você cria melhor com amigos por perto', '5-12': 'a sua criação nasce no silêncio',
    '6-7': 'o cuidado diário é o que sustenta as suas relações', '6-8': 'o corpo reage às crises, e a rotina ajuda a passar por elas', '6-9': 'o que você estuda precisa servir na prática', '6-10': 'a sua carreira se constrói no dia a dia', '6-11': 'você ajuda o grupo trabalhando', '6-12': 'o seu corpo pede pausa e recolhimento',
    '7-8': 'as suas relações vão fundo e mudam os dois', '7-9': 'as pessoas com quem você se une ampliam a sua visão', '7-10': 'as parcerias influenciam a sua carreira', '7-11': 'uma boa relação, para você, começa na amizade', '7-12': 'você leva para as relações sentimentos que ainda não disse a si',
    '8-9': 'depois de uma crise, você procura entender o sentido', '8-10': 'a sua carreira muda quando você muda por dentro', '8-11': 'nas horas difíceis você descobre quem são os amigos', '8-12': 'as suas mudanças começam muito antes de aparecerem',
    '9-10': 'estudo e carreira se alimentam', '9-11': 'você procura gente que acredita no mesmo que você', '9-12': 'a sua fé precisa de silêncio',
    '10-11': 'os contatos e os projetos em grupo fazem a sua carreira andar', '10-12': 'o que você mostra ao mundo é preparado longe dos olhos dos outros', '11-12': 'até entre amigos você precisa de um tempo só seu'
  };

  /* A casa sem planetas: o que isso quer dizer ali. */
  T.silencio = [null,
    'Não há planeta aqui, então a primeira impressão que você passa vem só do signo do Ascendente.',
    'Sem planetas aqui, o dinheiro não é o grande tema da sua vida. Isso dá liberdade, e pede só que você não deixe o assunto para a última hora.',
    'Sem planetas aqui, a sua mente trabalha sem fazer alarde. As conversas simples resolvem mais do que você imagina.',
    'Uma casa 4 vazia não quer dizer falta de família. Quer dizer que as suas raízes agem de forma discreta, e que você pode visitar essa história quando quiser, sem que ela puxe você.',
    'Uma casa 5 vazia não quer dizer falta de amor, nem de filhos, nem de talento. A alegria está aí, mas não se impõe: é preciso abrir espaço para ela na agenda.',
    'Sem planetas aqui, a rotina e a saúde pedem uma atenção que você escolhe dar. É fácil esquecer do corpo quando ele não reclama.',
    'Uma casa 7 vazia não quer dizer solidão. As relações existem e são importantes, só não vêm com um roteiro pronto.',
    'Sem planetas aqui, você não vive em crise. Quando uma mudança grande chega, ela tende a ser preparada por dentro, aos poucos.',
    'Sem planetas aqui, a fé e os estudos não são uma obrigação. Eles crescem quando você procura por vontade própria.',
    'Uma casa 10 vazia não quer dizer falta de vocação. O chamado existe, e você tem mais liberdade para escolher a forma.',
    'Sem planetas aqui, você não depende de grupo para se sentir alguém. Pode escolher com quem anda, e isso é uma vantagem.',
    'Sem planetas aqui, o seu mundo interior é mais calmo do que parece. O recolhimento não é imposto pela vida: é algo que você pode se dar.'];

  T.quiron = [null,
    'Aqui também está Quíron, o ponto sensível da carta. No seu caso, a dor está em sentir que precisava ser diferente do que é. Por isso você ajuda tão bem quem não se aceita.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é achar que vale pouco, ou que nunca vai ter o bastante. Quando você cuida disso, ensina outros a se valorizarem.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é ter falado e ninguém ter escutado de verdade. Por isso você sabe dar voz a quem não consegue falar.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é a de não se sentir totalmente em casa. Por isso você sabe acolher quem chega sem lugar.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor está no direito de brincar, de criar e de ter prazer sem culpa. Quando você se permite isso, ajuda outros a se soltarem.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor passa pelo corpo ou pela sensação de nunca fazer o suficiente. É daí que vem o seu jeito de cuidar.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é a de confiar e se machucar. Por isso você escuta tão bem quem sofre por amor.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor está ligada a perdas. Quem passou por isso sabe ficar ao lado de alguém sem tentar consertar.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é a dúvida sobre o sentido das coisas. Quem já se perguntou tanto sabe orientar quem está perdido.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é trabalhar muito e sentir que ninguém vê. Por esse caminho, o seu trabalho pode virar um modo de curar.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é se sentir diferente do grupo. Por isso você percebe logo quem ficou de fora.',
    'Aqui também está Quíron, o ponto sensível da carta. A dor é uma solidão difícil de explicar. Dela vem a sua compaixão.'];

  /* Dois planetas em contato: [quando se dão bem, quando se atritam]. Só o miolo; quem está com quem é dito por js/conversa.js. */
  T.contato = {
    'sol-lua': ['o que você quer e o que você sente puxam para o mesmo lado, e isso dá paz para decidir', 'o que você quer e o que você sente às vezes puxam para lados diferentes, e escutar os dois evita que um sabote o outro'],
    'sol-marte': ['a sua vontade vira ação sem muito esforço', 'você se irrita quando alguém tenta mandar, e aprende a escolher as brigas'],
    'lua-mercurio': ['você consegue dizer o que sente, e isso ajuda quem está perto', 'a cabeça explica uma coisa e o coração sente outra'],
    'lua-venus': ['o seu carinho é natural, e as pessoas se sentem bem ao seu lado', 'você às vezes cuida para receber amor, e esquece de pedir'],
    'lua-marte': ['você defende com coragem quem ama', 'a mágoa vira irritação depressa, e respirar antes de responder faz diferença'],
    'mercurio-venus': ['a sua fala tem gentileza e bom gosto', 'você diz o que agrada e guarda o que incomoda'],
    'mercurio-marte': ['você pensa e decide rápido', 'a resposta sai antes da hora, e pode soar mais dura do que você queria'],
    'venus-marte': ['desejo e carinho andam juntos em você', 'o que você deseja e o que você ama nem sempre são a mesma coisa'],
    'sol-jupiter': ['você tem uma confiança de fundo de que a vida dá certo', 'você tende a querer demais de uma vez, e a medida é o aprendizado'],
    'sol-saturno': ['você tem constância e leva até o fim o que assume', 'você se cobra como um pai severo, e precisa aprender a reconhecer o que já fez'],
    'sol-urano': ['você tem coragem de ser diferente, e isso abre caminhos', 'você não suporta ficar sempre no mesmo papel, e de tempos em tempos muda tudo'],
    'sol-netuno': ['você tem sensibilidade e inspiração, e percebe o que não se vê', 'você às vezes não sabe bem o que quer, e precisa de tempo para se ouvir'],
    'sol-plutao': ['você tem uma força que aparece quando é preciso recomeçar', 'você passa por crises que mudam a imagem que tem de si, e sai delas com mais força'],
    'sol-quiron': ['a sua história de dor ajuda você a orientar os outros', 'uma parte sua ainda duvida do direito de brilhar'],
    'lua-jupiter': ['você acolhe com facilidade e transmite confiança a quem está mal', 'você sente tudo em tamanho grande, e às vezes promete mais cuidado do que pode dar'],
    'lua-saturno': ['você tem maturidade emocional e não se desespera à toa', 'você aprendeu a segurar o que sente, e pedir ajuda ainda custa'],
    'lua-urano': ['você precisa de liberdade para gostar, e isso faz bem às suas relações', 'você quer proximidade e, quando ela chega, sente vontade de fugir'],
    'lua-netuno': ['você sente o outro sem que ele fale', 'você pega para si a tristeza alheia, e precisa de limite e de descanso'],
    'lua-plutao': ['você sente fundo e se recupera de perdas que derrubariam muita gente', 'você sente tudo com muita força e tem medo de perder quem ama'],
    'lua-quiron': ['você consola bem porque sabe o que é precisar de consolo', 'faltou colo em algum momento, e isso ainda pede cuidado'],
    'mercurio-jupiter': ['você explica coisas difíceis de um jeito fácil', 'você pode falar mais do que sabe, ou se perder em planos grandes'],
    'mercurio-saturno': ['a sua mente é séria e organizada', 'você se critica demais e guarda ideias que mereciam ser ditas'],
    'mercurio-urano': ['você tem ideias originais e aprende sem precisar de muita explicação', 'a sua cabeça corre, e terminar um raciocínio pede calma'],
    'mercurio-netuno': ['você tem imaginação e jeito com as palavras', 'você às vezes ouve o que imaginou, e vale confirmar o que foi dito'],
    'mercurio-plutao': ['você percebe logo o que está por trás de uma história', 'um pensamento pode prender você por dias, e uma palavra sua pode ferir ou libertar'],
    'mercurio-quiron': ['você ensina com paciência, porque sabe como é não entender', 'há uma insegurança antiga com a fala ou com os estudos'],
    'venus-jupiter': ['você ama com generosidade e atrai gente boa', 'você exagera na expectativa ou nos gastos quando está feliz'],
    'venus-saturno': ['você ama com lealdade, e o que constrói fica', 'você tem a sensação de precisar merecer o amor, e isso não é verdade'],
    'venus-urano': ['você ama sem prender', 'você se encanta depressa e se assusta quando fica sério'],
    'venus-netuno': ['você tem um amor delicado e gosto pela arte', 'você ama a imagem que fez da pessoa, e depois sofre com a diferença'],
    'venus-plutao': ['os seus amores são profundos e fazem você crescer', 'o ciúme e o medo de perder pedem atenção'],
    'venus-quiron': ['você sabe fazer as pessoas se sentirem amadas', 'você tem dificuldade de acreditar que gostam de você como é'],
    'marte-jupiter': ['você age com fé e contagia os outros', 'você quer fazer tudo ao mesmo tempo'],
    'marte-saturno': ['você tem disciplina e sabe esperar a hora certa de agir', 'você acelera e freia ao mesmo tempo, e isso cansa'],
    'marte-urano': ['você resolve situações novas com rapidez', 'você explode quando sente que mandam em você'],
    'marte-netuno': ['você age por um ideal, e não só por interesse', 'você perde força quando não acredita no que faz'],
    'marte-plutao': ['você tem uma resistência fora do comum', 'você guarda uma raiva forte, e ela precisa de um destino bom'],
    'marte-quiron': ['você defende quem não consegue se defender', 'você tem receio de afirmar o que quer']
  };

  /* O planeta no signo onde é mais forte ou mais fraco. */
  T.forca = {
    dom: ['{E} está no próprio signo, e por isso tudo isso vem com naturalidade.', 'Como {e} está no signo que rege, você pode confiar nessa força.', '{E} está forte aqui: é um talento que já veio com você.'],
    exa: ['{E} é muito bem recebid{o} nesse signo, e essa qualidade aparece logo.', 'Nesse signo {e} fica mais forte, então é uma qualidade que os outros notam em você.'],
    exi: ['Nesse signo {e} não se sente à vontade, e você precisa de mais tempo para achar o seu jeito. Quando acha, é um jeito só seu.', '{E} trabalha com mais dificuldade nesse signo, e o que você aprende aqui é fruto de esforço seu.'],
    que: ['{E} fica mais frac{o} nesse signo. Isso não é defeito: mostra um ponto em que você não resolve pela força, e sim pela humildade.', 'Nesse signo {e} perde um pouco da força, e a vida pede que você vá com mais delicadeza.']
  };
  T.retro = {
    mercurio: 'Ele estava retrógrado quando você nasceu, então você pensa duas vezes e costuma entender melhor na segunda.',
    venus: 'Ela estava retrógrada quando você nasceu, então você demora a dizer que gosta e volta muito aos amores e gostos antigos.',
    marte: 'Ele estava retrógrado quando você nasceu, então a sua força vai primeiro para dentro, e você age depois de pensar muito.'
  };

  /* Os lugares de cada elemento, quando estão vazios. */
  T.triade = {
    fogo: [[1, 5, 9], 'As três falam de entusiasmo: mostrar-se, criar e acreditar. Em você, essa animação não vem pronta, e cresce quando você faz algo só porque gosta.'],
    terra: [[2, 6, 10], 'As três falam de vida prática: dinheiro, trabalho e carreira. Essa parte não anda sozinha para você, e melhora muito com um plano simples.'],
    ar: [[3, 7, 11], 'As três falam de troca: conversar, conviver e fazer parte. Você não precisa de gente em volta o tempo todo, mas ganha quando dá o primeiro passo.'],
    agua: [[4, 8, 12], 'As três falam de sentimento: a família, as perdas e a vida interior. Você sente, mas nem sempre presta atenção nisso, e reservar tempo para isso faz bem.']
  };

  /* O retrato: Sol e Lua, fase da Lua ao nascer, para que lado do céu os planetas vão. */
  T.solLua = {
    igual: 'O Sol e a Lua estão em signos do mesmo elemento. O que você quer e o que você precisa para se sentir bem são parecidos, e isso dá firmeza. O risco é achar estranho quem funciona de outro jeito.',
    amigo: 'O Sol e a Lua estão em signos que combinam. O que você quer e o que acalma você se ajudam, e na maior parte do tempo você não briga consigo.',
    tenso: 'O Sol e a Lua estão em signos bem diferentes. Uma parte sua quer uma coisa, e outra precisa de algo quase contrário para se sentir bem. Jung diria que é daí que vem o crescimento: de escutar as duas, sem calar nenhuma.'
  };
  T.fase = [
    'Você nasceu perto da Lua Nova. Quem nasce nessa fase aprende fazendo: primeiro age, depois entende por quê.',
    'Você nasceu na Lua Crescente. Quem nasce nessa fase precisa se soltar aos poucos do que recebeu pronto, para fazer do próprio jeito.',
    'Você nasceu no Quarto Crescente. Quem nasce nessa fase cresce quando tem uma decisão a tomar, mesmo que reclame dela.',
    'Você nasceu dias antes da Lua Cheia. Quem nasce nessa fase quer melhorar tudo o que toca, e precisa aprender a dizer "já está bom".',
    'Você nasceu na Lua Cheia. Quem nasce nessa fase se entende melhor quando se vê pelos olhos de outra pessoa.',
    'Você nasceu dias depois da Lua Cheia. Quem nasce nessa fase precisa repartir o que aprendeu: o que você sabe só fica completo quando chega a alguém.',
    'Você nasceu no Quarto Minguante. Quem nasce nessa fase revê o que pensa ao longo da vida, e sofre quando vive de um jeito e acredita em outro.',
    'Você nasceu nos últimos dias da Lua Minguante. Quem nasce nessa fase precisa de tempo a sós e costuma perceber as coisas antes que elas aconteçam.'
  ];
  T.lados = {
    leste: 'A maior parte dos planetas está do lado do Ascendente, então você decide por si e abre o próprio caminho.', oeste: 'A maior parte dos planetas está do lado oposto ao Ascendente, então a sua vida acontece muito no contato com os outros.',
    acima: 'E como quase todos estavam acima do horizonte, a sua vida pede presença fora de casa.', abaixo: 'E como quase todos estavam abaixo do horizonte, você amadurece as coisas por dentro antes de mostrar.'
  };

  /* O planeta mais forte da carta. */
  T.forte = {
    sol: 'Isso faz de você alguém que precisa criar, decidir e ter um lugar próprio. O ponto de atenção é não depender do elogio para saber quem é.', lua: 'Isso faz de você alguém que sente antes de pensar e que cuida quase sem perceber. O ponto de atenção é não deixar que o humor do dia, seu ou dos outros, decida tudo.',
    mercurio: 'Isso faz de você alguém que entende a vida conversando, lendo e perguntando. O ponto de atenção é não ficar só na cabeça.', venus: 'Isso faz de você alguém que une as pessoas e procura beleza no dia a dia. O ponto de atenção é não abrir mão do que quer só para agradar.',
    marte: 'Isso faz de você alguém que age, começa e enfrenta. O ponto de atenção é usar essa força para construir, e não para brigar.', jupiter: 'Isso faz de você alguém que confia, ensina e quer ver mais longe. O ponto de atenção é a medida: não prometer nem esperar demais.',
    saturno: 'Isso faz de você alguém de responsabilidade e constância, que leva a sério o que faz. O ponto de atenção é não se cobrar além do que é humano.', urano: 'Isso faz de você alguém que pensa diferente e precisa de liberdade. O ponto de atenção é não romper só por romper.',
    netuno: 'Isso faz de você alguém muito sensível, com imaginação e fé. O ponto de atenção é ter limite, para não se confundir com o que é dos outros.', plutao: 'Isso faz de você uma pessoa intensa, que vai fundo e sabe recomeçar. O ponto de atenção é soltar o controle.'
  };
  T.segundo = { sol: 'a vontade de ser quem você é', lua: 'a sensibilidade e a memória', mercurio: 'a curiosidade e a palavra', venus: 'o gosto pelo que é belo e pelas pessoas', marte: 'a coragem', jupiter: 'a confiança e a vontade de crescer', saturno: 'a seriedade e a constância', urano: 'a originalidade', netuno: 'a intuição', plutao: 'a intensidade' };

  /* Nodo Norte por signo: o que já se sabe e para onde crescer. */
  T.nodo = [
    'Você já sabe ceder, agradar e pensar no outro. O que falta aprender é dizer "eu quero" e ir.', 'Você já sabe viver com intensidade e passar por crises. O que falta aprender é a calma: ter o seu, gostar do simples, ficar.', 'Você já tem opiniões firmes e respostas prontas. O que falta aprender é perguntar, escutar e mudar de ideia.',
    'Você já sabe trabalhar, resolver e aguentar. O que falta aprender é sentir, cuidar da sua intimidade e se deixar cuidar.', 'Você já sabe fazer parte do grupo e pensar no coletivo. O que falta aprender é se mostrar e fazer algo que seja só seu.', 'Você já sabe sentir, sonhar e se entregar. O que falta aprender é a rotina: pôr ordem, cuidar do corpo, fazer uma coisa de cada vez.',
    'Você já sabe se virar por conta própria. O que falta aprender é dividir, esperar e levar o outro em conta.', 'Você já sabe guardar e se proteger. O que falta aprender é confiar, dividir e aceitar que algumas coisas acabam.', 'Você já sabe juntar informação e se adaptar a todo mundo. O que falta aprender é escolher uma direção e acreditar nela.',
    'Você já sabe cuidar da família e viver no que é íntimo. O que falta aprender é assumir o seu lugar no mundo, com a responsabilidade que vem junto.', 'Você já sabe brilhar e ser o centro. O que falta aprender é somar com os outros por algo maior.', 'Você já sabe analisar, corrigir e controlar. O que falta aprender é confiar, mesmo sem ter todas as respostas.'
  ];
  T.eixo = { '1-7': 'Entre as casas {n} e {s}, o assunto é equilibrar a sua vontade e a do outro.', '2-8': 'Entre as casas {n} e {s}, o assunto é o que é só seu e o que você divide.', '3-9': 'Entre as casas {n} e {s}, o assunto é a informação do dia a dia e aquilo em que você acredita.', '4-10': 'Entre as casas {n} e {s}, o assunto é a família e a vida profissional.', '5-11': 'Entre as casas {n} e {s}, o assunto é o que você cria e o que faz com os outros.', '6-12': 'Entre as casas {n} e {s}, o assunto é o trabalho de cada dia e a vida interior.' };

  root.LapisTextosConversa = T;
})(typeof window !== 'undefined' ? window : globalThis);
