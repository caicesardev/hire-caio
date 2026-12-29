import { ref } from 'vue'

export const online = ref(navigator.onLine)
export const reconnections = ref(0)

addEventListener('offline', () => online.value = false)
addEventListener('online', () => {
  online.value = true
  reconnections.value++
})
