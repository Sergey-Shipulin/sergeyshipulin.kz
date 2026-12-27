const { defineConfig } = require('@vue/cli-service')

// Вторая сборка, которую запускает scripts/prerender.js: та же страница, но для Node.
const prerender = Boolean(process.env.PRERENDER_DIR)

module.exports = defineConfig({
  transpileDependencies: true,
  // Главная и разделы собираются отдельно, чтобы главная не тянула лишний код.
  // tools.html и about.html — заготовки: scripts/prerender.js делает из них страницы /tools/… и /about/…
  pages: {
    index: { entry: 'src/main.js', template: 'public/index.html', filename: 'index.html' },
    tools: { entry: 'src/main-tools.js', template: 'public/index.html', filename: 'tools.html' },
    about: { entry: 'src/main-about.js', template: 'public/index.html', filename: 'about.html' }
  },
  // В общий файл идёт только то, что нужно всем трём сборкам: иначе стили разделов попадут на главную.
  ...(!prerender && {
    chainWebpack: config => {
      const split = config.optimization.get('splitChunks')
      if (split) split.cacheGroups.common.minChunks = 3
    }
  }),
  ...(prerender && {
    outputDir: process.env.PRERENDER_DIR,
    productionSourceMap: false,
    chainWebpack: config => {
      config.entryPoints.delete('index').delete('tools').delete('about')
      config.entry('prerender').add('./src/entry-prerender.js')
      config.target('node')
      config.output.filename('[name].js').libraryTarget('commonjs2')
      config.optimization.splitChunks(false).minimize(false)
      config.plugins.delete('html-index').delete('html-tools').delete('html-about').delete('copy')
    }
  })
})
