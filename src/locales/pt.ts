import type { Copy } from './en'

export const pt: Copy = {
  title: { hired: 'Não desliguem Caio', unhired: 'Sem serviço' },
  languages: 'Idiomas',
  noSignal: 'Sem serviço',
  greeting: company => company ? `Oi, ${company}.` : 'Oi.',
  greetingMyself: 'Oi, eu.',
  pitch: {
    hired: 'Trabalho com frontend em Hostalric, uma cidadezinha que vocês vão ter que procurar no mapa. Faço apps com Vue e gosto da parte chata, tipo campo de telefone.',
    unhired: 'Ah. Tá. A página ficou sem sinal, sem fontes e quase sem autoestima. Tudo o que ela diz sobre mim continua sendo verdade.',
  },
  backDoor: {
    question: 'Procurando a porta dos fundos?',
    answer: 'Só tem um gato, e ele não está com as chaves.',
    guard: 'segurança',
  },
  offline: {
    pitch: 'Desta vez não fui eu. Vocês ficaram sem internet. Eu volto quando ela voltar.',
    caption: 'eu, sem wi-fi',
  },
  printed: 'Vocês me imprimiram. Agora têm que me contratar.',
  devtools: {
    greeting: 'Procurando bugs? Estão em “Antes que vocês descubram”.',
    hire: 'contratar',
    fire: 'demitir',
  },
  cat: {
    smallHours: 'eu também não durmo',
    hired: {
      caption: 'eu, se vocês me contratarem (remoto)',
      description: 'Gato mal desenhado, de óculos escuros, trabalhando com um notebook numa cadeira de praia.',
    },
    unhired: {
      caption: 'eu, se não me contratarem',
      description: 'Gato triste e mal desenhado na chuva, dentro de uma caixa de papelão que diz: centralizo divs por atum.',
    },
    boxSign: ['CENTRALIZO', 'DIVS POR ATUM'],
  },
  hireSwitch: {
    label: 'Contratar Caio',
    untouched: 'por favor, não mexam aqui',
    off: 'Eu pedi com educação. Me ligam de novo?',
    backOn: 'valeu. nunca mais',
    playingOn: 'vocês estão brincando com a minha carreira',
    playingOff: 'tá divertido?',
  },
  workTitle: 'Coisas que eu fiz',
  topSecret: 'Ultrassecreto',
  work: {
    obehotel: {
      name: 'Obehotel',
      fact: 'Hotéis usam para receber reservas no próprio site. Faço parte da equipe, principalmente no frontend. Desenvolvi vários dos templates em Nuxt que os hóspedes veem hoje.',
      hiredNote: 'então já sei que quem viaja tem pressa',
      unhiredNote: 'ainda é o meu trabalho, por sorte',
    },
    kiosk: {
      name: 'O totem',
      fact: 'Um app touchscreen para o Poble Espanyol, em Barcelona, em seis idiomas. Eu liderei. É um dos maiores frontends que já comecei com uma pasta vazia e escrevi à mão.',
      hiredNote: 'esse até fui eu que escrevi',
      unhiredNote: 'a tela é grande. dá para chorar nela',
    },
    teselia: {
      name: 'Teselia',
      fact: 'Oito campos de formulário acessíveis no npm. São testados em três navegadores e depois por mim, com o mouse desconectado.',
      hiredNote: 'sim, faço campo de telefone por diversão',
      unhiredNote: 'o campo número nove vai ser triste',
    },
    agam: {
      name: 'AGAM Girona',
      fact: 'O site de uma associação cultural de Girona. Design, código e lançamento.',
      hiredNote: 'eles existem desde 1981. eu não',
      unhiredNote: 'eles ainda gostam de mim',
    },
    indomable: {
      name: 'Grande projeto supersecreto',
      fact: 'Codinome Indomable, ainda em desenvolvimento. Um CMS com editor visual de páginas, em Nuxt. É a maior coisa que já fiz com IA: Claude escreve quase todo o código, eu decido o que tem que ser e mando refazer muitas vezes.',
      hiredNote: 'já falei demais',
      unhiredNote: 'agora vocês nunca vão saber',
    },
  },
  evidence: {
    description: 'O editor de páginas do Indomable com a página de uma marca de carros inventada: a estrutura à esquerda, um carro vermelho em 3D no centro e as configurações à direita.',
    credit: 'Carro 3D: Car Concept, de Eric Chadwick / DGG, CC BY 4.0, modificado. A marca é inventada.',
  },
  confessionsTitle: 'Antes que vocês descubram',
  confessions: [
    'Tenho um pouco mais de 3 anos de experiência. Se a vaga diz "de 3 a 5", eu sou o 3.',
    'Meu inglês é um B2 de Cambridge. Dá para defender um pull request. As piadas ainda estão em beta.',
    'Quase todos os meus testes automatizados vivem nos meus projetos, onde ninguém pode me impedir.',
    'Fiz esta página com Claude Code. Ele também desenhou o gato, o que explica o gato.',
  ],
  realCats: 'Os de verdade estão mais abaixo.',
  officeTitle: 'Conheçam o escritório',
  staff: {
    review: {
      job: 'Code review',
      description: 'Gato preto e branco na frente de um monitor, encarando a câmera com os olhos arregalados.',
    },
    standUp: {
      job: 'A daily',
      description: 'Dois gatos dormindo profundamente em cima de um monte de cobertores.',
    },
    async: {
      job: 'Comunicação assíncrona',
      description: 'Dois gatos deitados num terraço, se ignorando.',
    },
  },
  meme: ['O gato viu', 'o que você fez'],
  goodbye: { hired: 'Então, segunda?', monday: 'Hoje?', unhired: 'Tá. Então tchau.' },
  contact: { email: 'Escrevam para', github: 'Meu código está no', linkedin: 'e minha cara séria, no' },
}
