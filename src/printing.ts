import { ref } from 'vue'

export const printing = ref(false)

addEventListener('beforeprint', () => printing.value = true)
addEventListener('afterprint', () => printing.value = false)
