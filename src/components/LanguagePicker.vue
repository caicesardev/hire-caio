<template>
  <nav :aria-label="copy.languages">
    <a
      v-for="{ code, label, name } in locales"
      :key="code"
      :href="urlFor(code)"
      :lang="code"
      :hreflang="code"
      :aria-label="`${label}, ${name}`"
      :aria-current="code === locale ? 'true' : undefined"
      @click.exact.prevent="switchLocale(code)"
    >{{ label }}</a>
  </nav>
</template>

<script setup lang="ts">
import { copy, locale, locales, switchLocale, urlFor } from '../locale'
</script>

<style scoped>
nav {
  display: flex;
}

nav a,
:root[data-signal='none'] nav a:not(:hover) {
  padding: 0.1rem 0.4rem;
  color: var(--page);
  text-decoration: none;
}

nav a:hover {
  text-decoration: underline;
}

nav a[aria-current],
:root[data-signal='none'] nav a[aria-current]:not(:hover) {
  background: var(--page);
  color: var(--ink);
}

nav a:focus-visible {
  outline-color: var(--page);
  outline-offset: 0;
}
</style>
