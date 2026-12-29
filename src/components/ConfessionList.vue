<template>
  <section>
    <h2>{{ copy.confessionsTitle }}</h2>
    <ol>
      <li v-for="confession in copy.confessions" :key="confession">{{ confession }}</li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { copy } from '../locale'
</script>

<style scoped>
section {
  margin: var(--section) calc(-1 * var(--edge)) 0;
  padding: var(--section) var(--edge);
  background: var(--ink);
  color: var(--page);
}

h2 {
  max-width: 16ch;
  font-size: clamp(2.2rem, 6vw, 5.5rem);
  line-height: 0.95;
  letter-spacing: -0.035em;
}

ol {
  max-width: 46rem;
  margin: 2rem 0 0 auto;
  padding-left: 1.75rem;
  font-size: clamp(1.25rem, 1.9vw, 1.6rem);
  line-height: 1.3;
}

li + li {
  margin-top: 1.1rem;
}
</style>
