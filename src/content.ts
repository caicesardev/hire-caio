import asyncCats from './assets/async.webp'
import secretProjectLarge from './assets/indomable-large.webp'
import secretProject from './assets/indomable.webp'
import reviewCat from './assets/review.webp'
import standUpCats from './assets/stand-up.webp'
import type { Copy } from './locales/en'

export interface Project {
  id: keyof Copy['work']
  link?: string
  evidence?: { image: string, largeImage: string }
}

export interface Colleague {
  id: keyof Copy['staff']
  photo: string
}

export const projects: Project[] = [
  { id: 'obehotel' },
  { id: 'kiosk', link: 'https://pe-touch-screen.efimatica.com' },
  { id: 'teselia', link: 'https://teselia.caicesardev.com' },
  { id: 'agam', link: 'https://agamgirona.cat' },
  { id: 'indomable', evidence: { image: secretProject, largeImage: secretProjectLarge } },
]

export const witness: Colleague = { id: 'review', photo: reviewCat }

export const staff: Colleague[] = [
  witness,
  { id: 'standUp', photo: standUpCats },
  { id: 'async', photo: asyncCats },
]
