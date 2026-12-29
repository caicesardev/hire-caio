<template>
  <SignalBar :hired="hired" />

  <main>
    <header class="hero">
      <h1>
        <span>Caio</span>
        <span>Gomes</span>
      </h1>

      <CatScene :hired="hired" />

      <div class="pitch">
        <p v-if="hired">{{ copy.greeting(company) }} {{ copy.pitch.hired }}</p>
        <p v-else>{{ copy.pitch.unhired }}</p>
        <HireSwitch v-model="hired" :flips="flips" />
      </div>
    </header>

    <WorkList :hired="hired" />
    <ConfessionList />
    <HomeOffice :hired="hired" />
    <GoodbyeNote :hired="hired" />
  </main>
</template>

<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue'
import CatScene from './components/CatScene.vue'
import ConfessionList from './components/ConfessionList.vue'
import GoodbyeNote from './components/GoodbyeNote.vue'
import HireSwitch from './components/HireSwitch.vue'
import HomeOffice from './components/HomeOffice.vue'
import SignalBar from './components/SignalBar.vue'
import WorkList from './components/WorkList.vue'
import { companyFromPath } from './company'
import { copy, locale } from './locale'

const company = companyFromPath(location.pathname)

const hired = ref(true)
const flips = ref(0)

watch(hired, () => flips.value++)

watchEffect(() => {
  document.documentElement.lang = locale.value
  document.documentElement.dataset.signal = hired.value ? 'full' : 'none'
  document.title = hired.value ? copy.value.title.hired : copy.value.title.unhired
})
</script>

<style scoped>
main {
  padding: 0 var(--edge) var(--section);
}

.hero {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: clamp(1.75rem, 4vh, 3rem) 2rem;
  align-items: center;
  padding-top: 1.5rem;
}

h1 {
  grid-column: 1 / -1;
  font: 400 clamp(2.2rem, min(13.4vw, 19vh), 15rem) / 0.86 var(--display);
  font-variation-settings: 'YEAR' var(--melt);
  text-transform: uppercase;
  transition: font-variation-settings 1.4s cubic-bezier(0.3, 0, 0.2, 1);
}

h1 span {
  display: block;
}

.pitch {
  display: grid;
  gap: 1.75rem;
  padding-bottom: 1rem;
  font-size: clamp(1.25rem, 1.9vw, 1.7rem);
  line-height: 1.3;
}

@media (max-width: 760px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .pitch {
    grid-row: 2;
  }
}

@media (prefers-reduced-motion: reduce) {
  h1 {
    transition: none;
  }
}
</style>
