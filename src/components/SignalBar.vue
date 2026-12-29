<template>
  <div class="bar">
    <span class="network" aria-hidden="true">{{ hired ? 'Hostalric 5G' : copy.noSignal }}</span>
    <LanguagePicker />
    <span class="bars" aria-hidden="true">
      <i v-for="height in 4" :key="height" :class="{ lost: !hired }" :style="{ height: `${height * 25}%` }" />
    </span>
    <span class="battery" aria-hidden="true">{{ hired ? '100%' : '1%' }}</span>
  </div>
</template>

<script setup lang="ts">
import { copy } from '../locale'
import LanguagePicker from './LanguagePicker.vue'

defineProps<{ hired: boolean }>()
</script>

<style scoped>
.bar {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  padding: 0.4rem var(--edge);
  background: var(--ink);
  color: var(--page);
  font-weight: 700;
}

.network {
  white-space: nowrap;
  margin-right: auto;
}

.bars {
  display: flex;
  gap: 0.16rem;
  align-items: end;
  height: 1rem;
}

.bars i {
  width: 0.26rem;
  background: currentColor;
}

.bars .lost {
  opacity: 0.3;
}

@media (max-width: 480px) {
  .bar {
    gap: 0.5rem;
    font-size: 0.85rem;
  }
}

@media (max-width: 370px) {
  .battery {
    display: none;
  }
}

@media print {
  .bar {
    display: none;
  }
}
</style>
