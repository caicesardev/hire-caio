import type { Copy } from './en'

export const es: Copy = {
  title: { hired: 'No apaguéis a Caio', unhired: 'Sin servicio' },
  languages: 'Idiomas',
  noSignal: 'Sin servicio',
  greeting: company => company ? `Hola, ${company}.` : 'Hola.',
  greetingMyself: 'Hola, yo.',
  pitch: {
    hired: 'Hago frontend desde Hostalric, un pueblo que tendréis que buscar en el mapa. Hago apps con Vue y me gusta lo aburrido, como los campos de teléfono.',
    unhired: 'Ah. Vale. La página se ha quedado sin cobertura, sin fuentes y casi sin autoestima. Todo lo que dice de mí sigue siendo verdad.',
  },
  backDoor: {
    question: '¿Buscabais la puerta de atrás?',
    answer: 'Solo hay un gato, y no tiene las llaves.',
    guard: 'seguridad',
  },
  offline: {
    pitch: 'Esta vez no he sido yo. Os habéis quedado sin internet. Vuelvo cuando vuelva.',
    caption: 'yo, sin wifi',
  },
  printed: 'Me habéis impreso. Ahora tenéis que contratarme.',
  devtools: {
    greeting: '¿Buscando errores? Están en «Antes de que lo descubráis vosotros».',
    hire: 'contratar',
    fire: 'despedir',
  },
  cat: {
    smallHours: 'yo tampoco duermo',
    hired: {
      caption: 'yo, si me contratáis (en remoto)',
      description: 'Gato mal dibujado, con gafas de sol, trabajando con un portátil en una tumbona.',
    },
    unhired: {
      caption: 'yo, si no me contratáis',
      description: 'Gato triste y mal dibujado bajo la lluvia, dentro de una caja de cartón que dice: centro divs por atún.',
    },
    boxSign: ['CENTRO DIVS', 'POR ATÚN'],
  },
  hireSwitch: {
    label: 'Contratar a Caio',
    untouched: 'por favor, no tocar',
    off: 'Lo pedí por favor. ¿Me encendéis?',
    backOn: 'gracias. nunca más',
    playingOn: 'estáis jugando con mi carrera',
    playingOff: '¿os divertís?',
  },
  workTitle: 'Cosas que he hecho',
  topSecret: 'Alto secreto',
  work: {
    obehotel: {
      name: 'Obehotel',
      fact: 'Los hoteles lo usan para recibir reservas en su propia web. Formo parte del equipo, sobre todo en el frontend. He desarrollado varias de las plantillas de Nuxt que hoy ven los huéspedes.',
      hiredNote: 'así que ya sé que quien viaja tiene prisa',
      unhiredNote: 'sigue siendo mi trabajo, por suerte',
    },
    kiosk: {
      name: 'El kiosko',
      fact: 'Una app táctil para el Poble Espanyol de Barcelona, en seis idiomas. La lideré yo. Es uno de los frontends más grandes que he empezado con una carpeta vacía y escrito a mano.',
      hiredNote: 'este hasta lo escribí yo',
      unhiredNote: 'la pantalla es grande. puedo llorar encima',
    },
    teselia: {
      name: 'Teselia',
      fact: 'Ocho campos de formulario accesibles en npm. Se prueban en tres navegadores y luego los pruebo yo, con el ratón desenchufado.',
      hiredNote: 'sí, hago campos de teléfono por gusto',
      unhiredNote: 'el campo número nueve será triste',
    },
    agam: {
      name: 'AGAM Girona',
      fact: 'La web de una asociación cultural de Girona. Diseño, código y lanzamiento.',
      hiredNote: 'existen desde 1981. yo no',
      unhiredNote: 'ellos aún me quieren',
    },
    indomable: {
      name: 'Gran proyecto supersecreto',
      fact: 'Nombre en clave: Indomable. Sigue en desarrollo. Un CMS con editor visual de páginas, en Nuxt. Es lo más grande que he hecho con IA: Claude escribe casi todo el código, yo decido qué tiene que ser y se lo devuelvo muchas veces.',
      hiredNote: 'ya he hablado demasiado',
      unhiredNote: 'ahora nunca lo sabréis',
    },
  },
  evidence: {
    description: 'El editor de páginas de Indomable con la página de una marca de coches inventada: la estructura a la izquierda, un coche rojo en 3D en el centro y sus ajustes a la derecha.',
    credit: 'Coche 3D: Car Concept, de Eric Chadwick / DGG, CC BY 4.0, modificado. La marca es inventada.',
  },
  confessionsTitle: 'Antes de que lo descubráis vosotros',
  confessions: [
    'Tengo algo más de 3 años de experiencia. Si vuestra oferta dice «de 3 a 5», yo soy el 3.',
    'Mi inglés es un B2 de Cambridge. Me da para defender una pull request. Los chistes siguen en beta.',
    'Casi todos mis tests automáticos viven en mis proyectos, donde nadie puede impedírmelo.',
    'He hecho esta página con Claude Code. También dibujó el gato, y eso explica el gato.',
  ],
  realCats: 'Los de verdad están más abajo.',
  officeTitle: 'Os presento la oficina',
  staff: {
    review: {
      job: 'Code review',
      description: 'Gato blanco y negro delante de un monitor, mirando a la cámara con los ojos muy abiertos.',
    },
    standUp: {
      job: 'La daily',
      description: 'Dos gatos profundamente dormidos sobre un montón de mantas.',
    },
    async: {
      job: 'Comunicación asíncrona',
      description: 'Dos gatos tumbados en una terraza, ignorándose.',
    },
  },
  meme: ['El gato vio', 'lo que hiciste'],
  goodbye: { hired: '¿El lunes?', monday: '¿Hoy?', unhired: 'Vale. Pues adiós.' },
  contact: { email: 'Escribidme a', github: 'Mi código está en', linkedin: 'y mi cara seria, en' },
}
