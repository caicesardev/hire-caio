<template>
  <section>
    <template v-if="hired">
      <h2>{{ copy.officeTitle }}</h2>
      <ul>
        <li v-for="colleague in staff" :key="colleague.id">
          <img :key="reconnections" :src="colleague.photo" :alt="copy.staff[colleague.id].description" width="768" height="768" loading="lazy">
          <p>{{ copy.staff[colleague.id].job }}</p>
        </li>
      </ul>
    </template>

    <figure v-else>
      <img :key="reconnections" :src="witness.photo" :alt="copy.staff[witness.id].description" width="768" height="768">
      <figcaption>
        <span>{{ copy.meme[0] }}</span>
        <span>{{ copy.meme[1] }}</span>
      </figcaption>
    </figure>
  </section>
</template>

<script setup lang="ts">
import { staff, witness } from '../content'
import { copy } from '../locale'
import { reconnections } from '../online'

defineProps<{ hired: boolean }>()
</script>

<style scoped>
section {
  padding-top: var(--section);
}

h2 {
  font-size: clamp(2.2rem, 6vw, 5.5rem);
  line-height: 0.95;
  letter-spacing: -0.035em;
}

ul {
  display: grid;
  grid-template-columns: 1.35fr 1fr 1fr;
  gap: 1.5rem;
  align-items: start;
  margin-top: 2rem;
  padding: 0;
  list-style: none;
}

li:nth-child(2) {
  margin-top: 3rem;
}

li:nth-child(3) {
  margin-top: 1.5rem;
}

img {
  display: block;
  width: 100%;
  height: auto;
  border: var(--line) solid var(--ink);
}

li p {
  margin-top: 0.6rem;
  font: 400 2.1rem/1 var(--hand);
}

figure {
  position: relative;
  max-width: 34rem;
  margin-inline: auto;
}

figcaption span {
  position: absolute;
  inset-inline: 0;
  top: 0.75rem;
  color: #fff;
  font: 400 clamp(2.2rem, 9vw, 4rem) / 1 Impact, 'Arial Narrow Bold', sans-serif;
  text-align: center;
  text-transform: uppercase;
  paint-order: stroke fill;
  -webkit-text-stroke: 0.42rem #000;
}

figcaption span:last-child {
  top: auto;
  bottom: 0.9rem;
}

@media (max-width: 760px) {
  ul {
    grid-template-columns: 1fr;
  }

  li:nth-child(n) {
    margin-top: 0;
  }
}

@media print {
  section {
    display: none;
  }
}
</style>
