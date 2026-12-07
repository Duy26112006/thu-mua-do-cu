// Chèn HTML dựng sẵn vào từng trang trong dist/ sau khi build.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)

const pages = [
  ['/', 'dist/index.html'],
  ['/thu-mua-cua-go-cu/', 'dist/thu-mua-cua-go-cu/index.html'],
  ['/thu-mua-cua-nhom-cu/', 'dist/thu-mua-cua-nhom-cu/index.html'],
  ['/thu-mua-cua-nhom-xingfa-cu/', 'dist/thu-mua-cua-nhom-xingfa-cu/index.html'],
  ['/thu-mua-cua-cuon-cu/', 'dist/thu-mua-cua-cuon-cu/index.html'],
]

for (const [path, file] of pages) {
  const target = resolve(root, file)
  const html = readFileSync(target, 'utf8')
  if (!html.includes('<div id="root"></div>')) {
    console.warn(`Bỏ qua ${file}: không tìm thấy <div id="root"></div>`)
    continue
  }
  writeFileSync(target, html.replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`))
  console.log(`Đã dựng sẵn ${path}`)
}

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
