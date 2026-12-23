import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { createServer } from 'vite'

const template = await readFile('dist/index.html', 'utf8')
const urls = []
for (const language of ['tr', 'en']) {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, watch: null },
    appType: 'custom',
    define: { 'import.meta.env.VITE_RENDER_LANGUAGE': JSON.stringify(language) },
  })
  try {
    const { render, pages, pageUrl, styles } = await server.ssrLoadModule('/src/prerender.tsx')
    for (const path of Object.keys(pages)) {
      const url = pageUrl(path, language)
      const pathname = new URL(url).pathname
      const file = 'dist' + pathname + (pathname.endsWith('/') ? 'index.html' : '.html')
      const markup = render(path)
      const boundary = markup.indexOf('<header')
      if (boundary < 0 || !markup.includes('<h1>')) throw new Error('Missing page content for ' + url)
      const html = template
        .replace('lang="tr"', 'lang="' + language + '"')
        .replace('</head>', () => markup.slice(0, boundary) + '<style>' + styles + '</style></head>')
        .replace('<div id="root"></div>', () => '<div id="root">' + markup.slice(boundary) + '</div>')
      await mkdir(dirname(file), { recursive: true })
      await writeFile(file, html)
      urls.push(url)
    }
  } finally {
    await server.close()
  }
}
const entries = urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n')
