<template>
  <figure>
    <svg viewBox="4 -12 640 490" preserveAspectRatio="xMinYMid meet" role="img" :aria-label="scene.description">
      <filter id="shaky-hand">
        <feTurbulence type="turbulence" baseFrequency="0.018" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="11" />
      </filter>

      <g v-if="hired" filter="url(#shaky-hand)" class="drawing">
        <template v-if="isSmallHours">
          <path d="M560 40a48 48 0 1 0 24 78 42 42 0 0 1-24-78z" fill="#fff" />
          <path d="M470 45v18M461 54h18M620 60v14M613 67h14M440 130v14M433 137h14" stroke-width="5" />
        </template>
        <template v-else>
          <circle cx="545" cy="85" r="48" fill="#ffe14a" />
          <path d="M545 15V-5M600 40l18-18M615 95h25M490 40l-18-18M475 90h-25" />
        </template>
        <path d="M10 385q160-28 310-8t310-10v90H10z" fill="#ffe14a" />
        <path d="M95 385q-12-120 22-225" stroke-width="15" />
        <path d="M117 160q-60-45-105 5 60-15 105-5-20-65-75-75 60 20 75 75 25-65 85-55-60 10-85 55 65-20 95 40-45-40-95-40z" fill="#fff" />
        <path d="M225 400 285 240M225 400h280l45-75" stroke-width="11" />
        <path d="M285 250q60 105 235 90l-10 40q-180 25-250-45z" fill="#fff" />
        <path d="M505 365q75 5 70-60" stroke-width="13" />
        <path d="M262 215 268 98l48 38h48l50-36 2 118q-75 55-154-3z" fill="#fff" />
        <g class="eyes" :class="{ uncovered: glassesFell }">
          <path d="M288 146h38M360 146h38" />
          <circle cx="307" cy="175" r="17" />
          <circle cx="379" cy="175" r="17" />
          <circle cx="307" cy="175" r="3" />
          <circle cx="379" cy="175" r="3" />
        </g>
        <path d="M333 212q8 9 14 0 8 9 16-1M262 205l-46-8M263 218l-44 12M416 205l45-10M416 218l46 10" />
        <path d="M395 330l22-78h112l-20 78z" fill="#e3240f" />
        <path d="M352 322h155" stroke-width="11" />
        <path
          class="sunglasses"
          :class="{ fallen: glassesFell }"
          d="M278 158h58l-6 34h-42zM350 158h58l-9 34h-42zM336 166h15"
          fill="#16120f"
          @click="pokeGlasses"
        />
      </g>

      <g v-else filter="url(#shaky-hand)" class="drawing">
        <path d="M60 30l-14 44M150 60l-14 44M250 15l-14 44M365 40l-14 44M470 20l-14 44M570 55l-14 44M95 150l-14 44M520 150l-14 44M600 210l-14 44M40 260l-14 44" />
        <path d="M235 260 240 138l50 40h50l52-38 2 122z" fill="#fff" />
        <path d="M262 212l30-14M368 212l-32-14" />
        <circle cx="282" cy="228" r="7" fill="#000" />
        <circle cx="348" cy="228" r="7" fill="#000" />
        <path d="M282 240v26" stroke-width="4" />
        <path d="M302 254q14-13 27 0" />
        <path d="M140 262h350l-28 170H168z" fill="#ddd" />
        <path d="M140 262l-48 44M490 262l52 40" stroke-width="9" />
        <text x="315" y="338" text-anchor="middle">{{ copy.cat.boxSign[0] }}</text>
        <text x="315" y="388" text-anchor="middle">{{ copy.cat.boxSign[1] }}</text>
      </g>
    </svg>
    <figcaption>{{ caption ?? timelyCaption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { isSmallHours } from '../clock'
import { copy } from '../locale'

const POKES_TO_FALL = 5

const props = defineProps<{ hired: boolean, caption?: string }>()

const scene = computed(() => props.hired ? copy.value.cat.hired : copy.value.cat.unhired)
const timelyCaption = computed(() => props.hired && isSmallHours ? copy.value.cat.smallHours : scene.value.caption)

const pokes = ref(0)
const glassesFell = computed(() => pokes.value === POKES_TO_FALL)

function pokeGlasses() {
  pokes.value = glassesFell.value ? 0 : pokes.value + 1
}
</script>

<style scoped>
figure {
  min-width: 0;
}

svg {
  --glasses-travel: 0.5s;

  display: block;
  width: 100%;
  max-height: 48vh;
  overflow: visible;
}

.drawing {
  fill: none;
  stroke: var(--ink);
  stroke-width: 7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.eyes {
  visibility: hidden;
  transition: visibility 0s var(--glasses-travel);
}

.eyes.uncovered {
  visibility: visible;
  transition-delay: 0s;
}

.sunglasses {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform var(--glasses-travel) cubic-bezier(0.5, 0, 0.9, 0.6);
}

.sunglasses.fallen {
  transform: translate(-125px, 245px) rotate(-14deg);
}

@media (prefers-reduced-motion: reduce) {
  svg {
    --glasses-travel: 0s;
  }
}

text {
  fill: #000;
  stroke: none;
  font: 700 32px 'Comic Sans MS', 'Reenie Beanie', cursive;
}

figcaption {
  margin-top: 1rem;
  font: 400 2rem/1 var(--hand);
}

:root[data-signal='none'] figcaption {
  font-size: 1.1875rem;
}
</style>
