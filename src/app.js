import App from './App.vue'
import { reveal, spot, tiltable, magnetic, countUp } from './directives'
import './assets/styles/main.css'

// Общая часть для браузера (main.js) и сборки готового HTML (entry-prerender.js).
export const buildApp = create => create(App)
  .directive('reveal', reveal)
  .directive('spot', spot)
  .directive('tiltable', tiltable)
  .directive('magnetic', magnetic)
  .directive('count-up', countUp)
