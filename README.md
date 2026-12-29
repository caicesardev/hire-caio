# hire-caio

[hire.caicesardev.com](https://hire.caicesardev.com)

One page, one switch. On: I'm hired. Off: the page loses its signal and I end up in a cardboard box.

I'm Caio Gomes, a frontend developer near Girona, and I made this to introduce myself to a company I'd like to work for.

Built with Vue 3, TypeScript and Vite. The name melts thanks to the variable font Climate Crisis. I used Claude Code to write it.

```bash
pnpm install
pnpm dev
```

The copy lives in `src/locales`, in English, Spanish, Catalan and Brazilian Portuguese. English is the default; `?lang=es`, `?lang=ca` and `?lang=pt-BR` pick the others. The greeting comes from the URL: `/airalo` says "Hi Airalo." and `/` says "Hi."

Some things are hidden for people who look: open the console, turn JavaScript off, print the page, unplug the wifi, try `/wp-admin`, visit at 3 in the morning or annoy the cat. The version without JavaScript is written at build time by `noscript.ts`, from the same English copy.

`pnpm run deploy` builds the page and publishes it to Cloudflare Workers.

## Licence

The code is MIT. The cat photos and the Indomable screenshot in `src/assets` are not: please don't reuse them. The 3D car in the screenshot is [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept) by Eric Chadwick / DGG, CC BY 4.0, modified.
