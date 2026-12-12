import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { buildApp } from './app'

export const render = () => renderToString(buildApp(createSSRApp))
