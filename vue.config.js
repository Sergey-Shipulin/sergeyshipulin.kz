const { defineConfig } = require('@vue/cli-service')

// Вторая сборка, которую запускает scripts/prerender.js: та же страница, но для Node.
const prerender = Boolean(process.env.PRERENDER_DIR)

module.exports = defineConfig({
  transpileDependencies: true,
  // Главная и раздел «Инструменты» собираются отдельно, чтобы главная не тянула лишний код.
  // tools.html — заготовка: scripts/prerender.js делает из неё страницы /tools/…
  pages: {
    index: { entry: 'src/main.js', template: 'public/index.html', filename: 'index.html' },
    tools: { entry: 'src/main-tools.js', template: 'public/index.html', filename: 'tools.html' }
  },
  ...(prerender && {
    outputDir: process.env.PRERENDER_DIR,
    productionSourceMap: false,
    chainWebpack: config => {
      config.entryPoints.delete('index').delete('tools')
      config.entry('prerender').add('./src/entry-prerender.js')
      config.target('node')
      config.output.filename('[name].js').libraryTarget('commonjs2')
      config.optimization.splitChunks(false).minimize(false)
      config.plugins.delete('html-index').delete('html-tools').delete('copy')
    }
  })
})
