export const en = {
  title: { hired: 'Do not switch off Caio', unhired: 'No service' },
  languages: 'Languages',
  noSignal: 'No service',
  greeting: (company?: string) => company ? `Hi ${company}.` : 'Hi.',
  greetingMyself: 'Hi, me.',
  pitch: {
    hired: 'I\'m a frontend developer from Hostalric, a town you\'d need a map for. I make Vue apps and I like the boring bits, like phone number fields.',
    unhired: 'Oh. OK. The page has lost its signal, its fonts and most of its self-esteem. Everything it says about me is still true.',
  },
  backDoor: {
    question: 'Looking for the back door?',
    answer: 'There is only a cat, and he does not have the keys.',
    guard: 'security',
  },
  offline: {
    pitch: 'This time it was not me. Your internet is gone. I will be back when it is.',
    caption: 'me, without wifi',
  },
  printed: 'You printed me. Now you have to hire me.',
  noscript: {
    punchline: 'You switched JavaScript off. Respect. I make a living from it.',
    explanation: 'There is a much sillier version of this page if you turn it back on. This one works too, because it should.',
  },
  devtools: {
    greeting: 'Looking for bugs? They are listed under "Before you find out yourselves".',
    hire: 'hire',
    fire: 'fire',
  },
  cat: {
    smallHours: 'I can\'t sleep either',
    hired: {
      caption: 'me, if you hire me (fully remote)',
      description: 'Badly drawn cat with sunglasses working on a laptop from a beach chair.',
    },
    unhired: {
      caption: 'me, if you do not',
      description: 'Badly drawn sad cat in the rain, inside a cardboard box that says: will centre divs for tuna.',
    },
    boxSign: ['WILL CENTRE', 'DIVS FOR TUNA'],
  },
  hireSwitch: {
    label: 'Hire Caio',
    untouched: 'please do not touch this',
    off: 'I asked nicely. Turn me back on?',
    backOn: 'thank you. never again',
    playingOn: 'that is my career you are playing with',
    playingOff: 'having fun?',
  },
  workTitle: 'Things I have made',
  topSecret: 'Top secret',
  work: {
    obehotel: {
      name: 'Obehotel',
      fact: 'Hotels use it to take bookings on their own websites. I am one of the team, mostly on the frontend. I built several of the Nuxt templates guests see today.',
      hiredNote: 'so I already know travellers are in a hurry',
      unhiredNote: 'still my day job, luckily',
    },
    kiosk: {
      name: 'The kiosk',
      fact: 'A touchscreen app for Poble Espanyol, in Barcelona, in six languages. I led it. It is one of the biggest frontends I have started from an empty folder and typed by hand.',
      hiredNote: 'I even wrote this one myself',
      unhiredNote: 'it is a big screen. I can cry on it',
    },
    teselia: {
      name: 'Teselia',
      fact: 'Eight accessible form fields on npm. They get tested in three browsers and then by me, with the mouse unplugged.',
      hiredNote: 'yes, I do phone fields for fun',
      unhiredNote: 'field number nine will be a sad one',
    },
    agam: {
      name: 'AGAM Girona',
      fact: 'The website of a cultural association in Girona. Design, code and launch.',
      hiredNote: 'they have been around since 1981. I have not',
      unhiredNote: 'they still like me',
    },
    indomable: {
      name: 'Super secret big project',
      fact: 'Code name Indomable, still in development. A CMS with a visual page builder, in Nuxt. It is the biggest thing I have built with AI: Claude writes most of the code, I decide what it should be and send it back a lot.',
      hiredNote: 'I have said too much',
      unhiredNote: 'now you will never know',
    },
  },
  evidence: {
    description: 'The Indomable page builder editing the page of an invented car brand: the page structure on the left, a red 3D car in the centre and its settings on the right.',
    credit: '3D car: Car Concept by Eric Chadwick / DGG, CC BY 4.0, modified. The brand is invented.',
  },
  confessionsTitle: 'Before you find out yourselves',
  confessions: [
    'I have a bit over 3 years of experience. If your ad says "3 to 5", I am the 3.',
    'My English is a Cambridge B2. I can defend a pull request in it. The jokes are still in beta.',
    'Most of my automated tests live in my own projects, where nobody can stop me.',
    'I built this page with Claude Code. It also drew the cat, which explains the cat.',
  ],
  realCats: 'The real ones are below.',
  officeTitle: 'Meet the home office',
  staff: {
    review: {
      job: 'Code review',
      description: 'Black and white cat in front of a monitor, staring at the camera with huge eyes.',
    },
    standUp: {
      job: 'Daily stand-up',
      description: 'Two cats fast asleep on a pile of blankets.',
    },
    async: {
      job: 'Async communication',
      description: 'Two cats lying on a terrace, ignoring each other.',
    },
  },
  meme: ['The cat saw', 'what you did'],
  goodbye: { hired: 'So, Monday?', monday: 'Today, then?', unhired: 'OK. Bye, then.' },
  contact: { email: 'Write to me at', github: 'My code is on', linkedin: 'and my serious face is on' },
}

export type Copy = Omit<typeof en, 'noscript'>
