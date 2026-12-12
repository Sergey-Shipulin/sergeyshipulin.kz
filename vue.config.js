const { defineConfig } = require('@vue/cli-service')

// Вторая сборка, которую запускает scripts/prerender.js: та же страница, но для Node.
const prerender = Boolean(process.env.PRERENDER_DIR)

module.exports = defineConfig({
  transpileDependencies: true,
  ...(prerender && {
    outputDir: process.env.PRERENDER_DIR,
    productionSourceMap: false,
    chainWebpack: config => {
      config.entryPoints.delete('app')
      config.entry('prerender').add('./src/entry-prerender.js')
      config.target('node')
      config.output.filename('[name].js').libraryTarget('commonjs2')
      config.optimization.splitChunks(false).minimize(false)
      config.plugins.delete('html').delete('copy')
    }
  })
})
