<template>
  <section>
    <h2>{{ copy.workTitle }}</h2>
    <ul>
      <li v-for="{ id, link, evidence } in projects" :key="id">
        <h3>
          <a v-if="link" :href="link">{{ copy.work[id].name }}</a>
          <template v-else>{{ copy.work[id].name }}</template>
        </h3>
        <p>{{ copy.work[id].fact }}</p>
        <p class="note">{{ hired ? copy.work[id].hiredNote : copy.work[id].unhiredNote }}</p>
        <figure v-if="evidence">
          <div class="evidence">
            <img
              :key="reconnections"
              :src="evidence.image"
              :srcset="`${evidence.image} 1600w, ${evidence.largeImage} 3200w`"
              sizes="min(94vw, 150vh)"
              :alt="copy.evidence.description"
              width="1600"
              height="1000"
              loading="lazy"
            >
            <span aria-hidden="true">{{ copy.topSecret }}</span>
          </div>
          <figcaption>{{ copy.evidence.credit }}</figcaption>
        </figure>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { projects } from '../content'
import { copy } from '../locale'
import { reconnections } from '../online'

defineProps<{ hired: boolean }>()
</script>

<style scoped>
section {
  margin-top: var(--section);
}

h2 {
  margin-bottom: 0.75rem;
  font-size: 1.1875rem;
}

ul {
  padding: 0;
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: 1.1fr 1.3fr 0.9fr;
  gap: 0.5rem 2rem;
  align-items: center;
  padding: 1.1rem 0;
  border-top: var(--line) solid var(--ink);
}

li:last-child {
  padding-bottom: 0;
}

h3 {
  font-size: clamp(2rem, 4.2vw, 3.75rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
}

.note {
  font: 400 1.9rem/0.95 var(--hand);
  rotate: -2deg;
}

:root[data-signal='none'] .note {
  font-size: 1.1875rem;
  rotate: none;
}

figure {
  grid-column: 1 / -1;
  justify-self: center;
  width: min(100%, 150vh);
  margin-top: 1rem;
}

figcaption {
  margin-top: 0.6rem;
  font-size: 0.95rem;
}

.evidence {
  position: relative;
}

.evidence img {
  display: block;
  width: 100%;
  height: auto;
  border: var(--line) solid var(--ink);
}

.evidence span {
  position: absolute;
  top: 88%;
  left: 50%;
  padding: 0.2em 0.5em;
  border: var(--line) solid var(--ink);
  background: var(--sticker);
  font: 400 clamp(1.1rem, 4.2vw, 3.6rem) / 1.1 var(--display);
  font-variation-settings: 'YEAR' var(--melt);
  white-space: nowrap;
  translate: -50% -50%;
  rotate: -7deg;
}

@media (max-width: 760px) {
  li {
    grid-template-columns: 1fr;
  }
}

@media print {
  li {
    break-inside: avoid;
  }

  h3 {
    font-size: 1.5rem;
  }

  h3 a::after {
    display: block;
    margin-top: 0.3rem;
    font-size: 0.75rem;
    letter-spacing: 0;
    content: attr(href);
  }

  figure {
    display: none;
  }
}
</style>
