<template>
  <div class="hire">
    <label>
      <input v-model="hired" type="checkbox" role="switch">
      <span>{{ copy.hireSwitch.label }}</span>
    </label>
    <p aria-live="polite">{{ remark }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { copy } from '../locale'

const props = defineProps<{ flips: number }>()
const hired = defineModel<boolean>({ required: true })

const PLAYING_AFTER = 5

const remark = computed(() => {
  const { untouched, off, backOn, playingOn, playingOff } = copy.value.hireSwitch
  if (props.flips >= PLAYING_AFTER) return hired.value ? playingOn : playingOff
  if (!hired.value) return off
  return props.flips ? backOn : untouched
})
</script>

<style scoped>
.hire {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  align-items: center;
}

label {
  display: inline-flex;
  gap: 1rem;
  align-items: center;
  padding: 0.75rem 1.1rem;
  border: var(--line) solid var(--ink);
  background: var(--sticker);
  font-weight: 700;
  cursor: pointer;
}

input {
  position: relative;
  flex: none;
  width: 5.25rem;
  height: 2.75rem;
  border: var(--line) solid var(--ink);
  background: var(--paper);
  appearance: none;
  cursor: pointer;
}

input::before {
  position: absolute;
  inset: 0 50% 0 0;
  background: var(--ink);
  content: '';
  transition: translate 0.16s steps(4);
}

input:checked {
  background: var(--shout);
}

input:checked::before {
  translate: 100% 0;
}

p {
  font: 400 1.9rem/1 var(--hand);
}

:root[data-signal='none'] p {
  font-size: 1.1875rem;
}

@media (max-width: 480px) {
  label {
    gap: 0.75rem;
  }

  input {
    width: 4.5rem;
    height: 2.4rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  input::before {
    transition: none;
  }
}

@media print {
  .hire {
    display: none;
  }
}
</style>
