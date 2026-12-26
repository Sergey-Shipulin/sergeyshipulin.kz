import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { buildApp } from './app'
import App from './App.vue'
import ToolsApp from './ToolsApp.vue'

export { pages, tools, hub } from './data/tools'

export const render = () => renderToString(buildApp(createSSRApp, App))
export const renderTools = path => renderToString(buildApp(createSSRApp, ToolsApp, { path }))
