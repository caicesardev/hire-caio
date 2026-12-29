<template>
  <footer>
    <p class="last-words">{{ farewell(hired) }}</p>
    <p>
      {{ copy.contact.email }} <a :href="contactLinks.email">caicesardev@gmail.com</a>.
      {{ copy.contact.github }} <a :href="contactLinks.github">GitHub</a> {{ copy.contact.linkedin }}
      <a :href="contactLinks.linkedin">LinkedIn</a>.
    </p>
  </footer>
</template>

<script setup lang="ts">
import { farewell } from '../farewell'
import { contactLinks } from '../links'
import { copy } from '../locale'

defineProps<{ hired: boolean }>()
</script>

<style scoped>
footer {
  display: grid;
  gap: 1.5rem;
  padding-top: var(--section);
  font-size: clamp(1.25rem, 1.9vw, 1.6rem);
}

.last-words {
  font: 400 clamp(1.6rem, 7.4vw, 8rem) / 1 var(--display);
  font-variation-settings: 'YEAR' var(--melt);
}

@media print {
  .last-words {
    display: none;
  }

  a[href^='http']::after {
    content: ' (' attr(href) ')';
  }
}
</style>
