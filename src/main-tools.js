import ToolsApp from './ToolsApp.vue'
import { mountApp } from './mount'

mountApp(ToolsApp, { path: window.location.pathname })
