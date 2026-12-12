import { createApp, createSSRApp } from 'vue'
import { buildApp } from './app'

// В готовой сборке HTML уже внутри #app — Vue его оживляет, а не рисует заново.
const prerendered = document.getElementById('app').hasChildNodes()
buildApp(prerendered ? createSSRApp : createApp).mount('#app')
