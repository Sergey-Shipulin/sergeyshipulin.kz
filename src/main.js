import { createApp } from 'vue'
import App from './App.vue'
import { reveal, spot, tiltable, magnetic, countUp } from './directives'
import './assets/styles/main.css'

createApp(App)
  .directive('reveal', reveal)
  .directive('spot', spot)
  .directive('tiltable', tiltable)
  .directive('magnetic', magnetic)
  .directive('count-up', countUp)
  .mount('#app')
