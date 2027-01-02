import { createApp, createSSRApp } from 'vue'
import { buildApp } from './app'
import { trackContacts } from './utils/goal'

// В готовой сборке HTML уже внутри #app — Vue его оживляет, а не рисует заново.
export function mountApp(Root, props) {
  const prerendered = document.getElementById('app').hasChildNodes()
  buildApp(prerendered ? createSSRApp : createApp, Root, props).mount('#app')
  trackContacts()
}
