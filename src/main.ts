import '@fontsource-variable/familjen-grotesk/index.css'
import '@fontsource/reenie-beanie/index.css'
import './style.css'
import { createApp } from 'vue'
import App from './App.vue'
import { greetDevelopers } from './console'

createApp(App).mount('#app')
greetDevelopers()
