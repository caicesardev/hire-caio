import { computed, ref } from 'vue'
import { ca } from './locales/ca'
import { en, type Copy } from './locales/en'
import { es } from './locales/es'
import { pt } from './locales/pt'

const DEFAULT_LOCALE = 'en'

export const copies: Record<string, Copy> = { en, es, ca, 'pt-BR': pt }

export const locales = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'ca', label: 'CA', name: 'Català' },
  { code: 'pt-BR', label: 'PT', name: 'Português (Brasil)' },
]

function localeFromUrl(): string {
  const requested = new URLSearchParams(location.search).get('lang') ?? ''
  return Object.hasOwn(copies, requested) ? requested : DEFAULT_LOCALE
}

export const locale = ref(localeFromUrl())
export const copy = computed(() => copies[locale.value])

export function urlFor(code: string): string {
  return code === DEFAULT_LOCALE ? location.pathname : `${location.pathname}?lang=${code}`
}

export function switchLocale(code: string) {
  locale.value = code
  history.replaceState(null, '', urlFor(code))
}
