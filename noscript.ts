import type { Plugin } from 'vite'
import { contactLinks, projectLinks } from './src/links.ts'
import { en } from './src/locales/en.ts'

const link = (href: string | undefined, text: string) => href ? `<a href="${href}">${text}</a>` : text

function projectItem(id: keyof typeof projectLinks): string {
  const { name, fact } = en.work[id]
  return `<li><h3>${link(projectLinks[id], name)}</h3><p>${fact}</p></li>`
}

function noscriptPage(): string {
  const { contact, noscript, workTitle, confessions, confessionsTitle, cat } = en
  const projects = Object.keys(projectLinks) as (keyof typeof projectLinks)[]

  return `
    <noscript>
      <main class="noscript">
        <h1>Caio Gomes</h1>
        <img src="/cat-in-a-box.svg" alt="${cat.unhired.description}" width="640" height="490">
        <p class="punchline">${noscript.punchline}</p>
        <p>${noscript.explanation}</p>
        <h2>${workTitle}</h2>
        <ul>${projects.map(projectItem).join('')}</ul>
        <h2>${confessionsTitle}</h2>
        <ol>${confessions.map(confession => `<li>${confession}</li>`).join('')}</ol>
        <p>
          ${contact.email} ${link(contactLinks.email, 'caicesardev@gmail.com')}.
          ${contact.github} ${link(contactLinks.github, 'GitHub')} ${contact.linkedin}
          ${link(contactLinks.linkedin, 'LinkedIn')}.
        </p>
      </main>
    </noscript>`
}

export function noscriptFallback(): Plugin {
  return {
    name: 'noscript-fallback',
    transformIndexHtml: html => html.replace('<div id="app"></div>', app => `${app}${noscriptPage()}`),
  }
}
