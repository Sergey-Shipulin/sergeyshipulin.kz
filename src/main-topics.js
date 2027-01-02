import TopicsApp from './TopicsApp.vue'
import { mountApp } from './mount'

mountApp(TopicsApp, { path: window.location.pathname })
