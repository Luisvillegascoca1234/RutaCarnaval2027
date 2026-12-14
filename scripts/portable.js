import { build } from 'vite'
import { readFile, writeFile, readdir } from 'node:fs/promises'

const { output } = await build({
  logLevel: 'error',
  build: {
    write: false,
    cssCodeSplit: false,
    assetsInlineLimit: 1000000,
    rolldownOptions: { output: { codeSplitting: false } },
  },
})
const asset = (ext) => output.find((item) => item.fileName.endsWith(ext))
const data = {}
async function embed(path, mime) {
  data[path] = 'data:' + mime + ';base64,' + (await readFile('public' + path)).toString('base64')
}
for (const f of await readdir('public/escenas'))
  if (f.endsWith('.webp')) await embed('/escenas/' + f, 'image/webp')
await embed('/mascara.svg', 'image/svg+xml')
await embed('/banda.mp3', 'audio/mpeg')
const html = asset('index.html')
  .source.replace(/<link[^>]*rel="(?:stylesheet|preload|modulepreload)"[^>]*>/g, '')
  .replace('/mascara.svg', data['/mascara.svg'])
  .replace(/<script[^>]*src=[^>]*><\/script>/g, '')
  .replace('</head>', () => '<style>' + asset('.css').source + '</style></head>')
  .replace(
    '</body>',
    () =>
      '<script>globalThis.oruroAssets=' +
      JSON.stringify(data) +
      '</script><script type="module">' +
      asset('.js').code.replace(/<\/script/gi, '<\\/script') +
      '</script></body>',
  )
await writeFile('Carnaval de Oruro.html', html)
console.log('Listo · Carnaval de Oruro.html')
