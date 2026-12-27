import AboutApp from './AboutApp.vue'
import { mountApp } from './mount'

mountApp(AboutApp, { path: window.location.pathname })
