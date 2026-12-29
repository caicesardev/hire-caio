<template>
  <footer>
    <p class="last-words">{{ hired ? copy.goodbye.hired : copy.goodbye.unhired }}</p>
    <p>
      {{ copy.contact.email }} <a href="mailto:caicesardev@gmail.com">caicesardev@gmail.com</a>.
      {{ copy.contact.github }} <a href="https://github.com/caicesardev">GitHub</a> {{ copy.contact.linkedin }}
      <a href="https://linkedin.com/in/caicesardev">LinkedIn</a>.
    </p>
  </footer>
</template>

<script setup lang="ts">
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
</style>
