import { defineConfig } from 'vite'

function chunkSplittingPlugin() {
  return {
    name: 'oruro-chunk-splitting',
    config(userConfig) {
      const out = userConfig.build?.rolldownOptions?.output
      const disabled = out && !Array.isArray(out) && out.codeSplitting === false
      if (disabled) return
      return {
        build: {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [
                  {
                    name: 'react-vendor',
                    test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                  },
                  {
                    name: 'three',
                    test: /[\\/]node_modules[\\/]three[\\/]/,
                  },
                ],
              },
            },
          },
        },
      }
    },
  }
}

function preloadWalkPlugin() {
  let base = '/'
  return {
    name: 'oruro-preload-walk',
    configResolved(config) {
      base = config.base.endsWith('/') ? config.base : config.base + '/'
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html
        const chunks = Object.values(ctx.bundle).filter((item) => item.type === 'chunk')
        const walkChunk = chunks.find(
          (chunk) =>
            !chunk.isEntry &&
            (chunk.name === 'Walk' || chunk.facadeModuleId?.endsWith('/src/world/Walk.jsx')),
        )
        if (!walkChunk) return html

        const toPreload = new Set([walkChunk.fileName])
        for (const dep of walkChunk.imports) toPreload.add(dep)
        const threeChunk = chunks.find((chunk) => !chunk.isEntry && chunk.name === 'three')
        if (threeChunk) toPreload.add(threeChunk.fileName)

        const tags = []
        for (const fileName of toPreload) {
          const href = base + fileName
          if (html.includes(`href="${href}"`) || html.includes(`src="${href}"`)) continue
          tags.push({
            tag: 'link',
            attrs: { rel: 'modulepreload', crossorigin: true, href },
            injectTo: 'head',
          })
        }
        return tags.length ? { html, tags } : html
      },
    },
  }
}

export default defineConfig({
  plugins: [chunkSplittingPlugin(), preloadWalkPlugin()],
})
