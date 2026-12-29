import type { Copy } from './en'

export const ca: Copy = {
  title: { hired: 'No apagueu Caio', unhired: 'Sense servei' },
  languages: 'Idiomes',
  noSignal: 'Sense servei',
  greeting: company => company ? `Hola, ${company}.` : 'Hola.',
  greetingMyself: 'Hola, jo.',
  pitch: {
    hired: 'Faig frontend des d’Hostalric, un poble que haureu de buscar al mapa. Faig apps amb Vue i m’agrada la part avorrida, com els camps de telèfon.',
    unhired: 'Ah. D’acord. La pàgina s’ha quedat sense cobertura, sense fonts i gairebé sense autoestima. Tot el que diu de mi continua sent veritat.',
  },
  backDoor: {
    question: 'Buscàveu la porta del darrere?',
    answer: 'Només hi ha un gat, i no té les claus.',
    guard: 'seguretat',
  },
  offline: {
    pitch: 'Aquesta vegada no he estat jo. Us heu quedat sense internet. Torno quan torni.',
    caption: 'jo, sense wifi',
  },
  printed: 'M’heu imprès. Ara m’heu de contractar.',
  devtools: {
    greeting: 'Busqueu errors? Són a «Abans que ho descobriu vosaltres».',
    hire: 'contractar',
    fire: 'acomiadar',
  },
  cat: {
    smallHours: 'jo tampoc dormo',
    hired: {
      caption: 'jo, si em contracteu (en remot)',
      description: 'Gat mal dibuixat, amb ulleres de sol, treballant amb un portàtil en una gandula.',
    },
    unhired: {
      caption: 'jo, si no em contracteu',
      description: 'Gat trist i mal dibuixat sota la pluja, dins d’una caixa de cartró que diu: centro divs per tonyina.',
    },
    boxSign: ['CENTRO DIVS', 'PER TONYINA'],
  },
  hireSwitch: {
    label: 'Contractar Caio',
    untouched: 'si us plau, no toqueu això',
    off: 'Ho havia demanat bé. M’engegueu?',
    backOn: 'gràcies. mai més',
    playingOn: 'esteu jugant amb la meva carrera',
    playingOff: 'us divertiu?',
  },
  workTitle: 'Coses que he fet',
  topSecret: 'Alt secret',
  work: {
    obehotel: {
      name: 'Obehotel',
      fact: 'Els hotels el fan servir per rebre reserves al seu propi web. Formo part de l’equip, sobretot al frontend. He desenvolupat unes quantes de les plantilles de Nuxt que avui veuen els hostes.',
      hiredNote: 'així que ja sé que qui viatja té pressa',
      unhiredNote: 'encara és la meva feina, per sort',
    },
    kiosk: {
      name: 'El quiosc',
      fact: 'Una app tàctil per al Poble Espanyol de Barcelona, en sis idiomes. La vaig liderar jo. És un dels frontends més grans que he començat amb una carpeta buida i escrit a mà.',
      hiredNote: 'aquest fins i tot el vaig escriure jo',
      unhiredNote: 'la pantalla és gran. hi puc plorar a sobre',
    },
    teselia: {
      name: 'Teselia',
      fact: 'Vuit camps de formulari accessibles a npm. Es proven en tres navegadors i després els provo jo, amb el ratolí desendollat.',
      hiredNote: 'sí, faig camps de telèfon per gust',
      unhiredNote: 'el camp número nou serà trist',
    },
    agam: {
      name: 'AGAM Girona',
      fact: 'El web d’una associació cultural de Girona. Disseny, codi i llançament.',
      hiredNote: 'existeixen des del 1981. jo no',
      unhiredNote: 'ells encara m’estimen',
    },
    indomable: {
      name: 'Gran projecte supersecret',
      fact: 'Nom en clau: Indomable. Encara en desenvolupament. Un CMS amb editor visual de pàgines, en Nuxt. És el més gran que he fet amb IA: Claude escriu gairebé tot el codi, jo decideixo què ha de ser i l’hi torno moltes vegades.',
      hiredNote: 'ja he parlat massa',
      unhiredNote: 'ara no ho sabreu mai',
    },
  },
  evidence: {
    description: 'L’editor de pàgines d’Indomable amb la pàgina d’una marca de cotxes inventada: l’estructura a l’esquerra, un cotxe vermell en 3D al centre i els seus ajustos a la dreta.',
    credit: 'Cotxe 3D: Car Concept, d’Eric Chadwick / DGG, CC BY 4.0, modificat. La marca és inventada.',
  },
  confessionsTitle: 'Abans que ho descobriu vosaltres',
  confessions: [
    'Tinc una mica més de 3 anys d’experiència. Si la vostra oferta diu «de 3 a 5», jo soc el 3.',
    'El meu anglès és un B2 de Cambridge. Em serveix per defensar una pull request. Els acudits encara són en beta.',
    'Gairebé tots els meus tests automàtics viuen als meus projectes, on ningú m’ho pot impedir.',
    'He fet aquesta pàgina amb Claude Code. També va dibuixar el gat, i això explica el gat.',
  ],
  realCats: 'Els de veritat són més avall.',
  officeTitle: 'Us presento l’oficina',
  staff: {
    review: {
      job: 'Code review',
      description: 'Gat blanc i negre davant d’un monitor, mirant la càmera amb els ulls molt oberts.',
    },
    standUp: {
      job: 'La daily',
      description: 'Dos gats ben adormits sobre una pila de mantes.',
    },
    async: {
      job: 'Comunicació asíncrona',
      description: 'Dos gats estirats en una terrassa, ignorant-se.',
    },
  },
  meme: ['El gat ha vist', 'el que has fet'],
  goodbye: { hired: 'Doncs, dilluns?', monday: 'Avui?', unhired: 'D’acord. Adéu.' },
  contact: { email: 'Escriviu-me a', github: 'El meu codi és a', linkedin: 'i la meva cara seriosa, a' },
}
