import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE_DIR = path.join(ROOT, 'site')
const PORT = Number(process.env.PORT || 4173)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0]
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '')
  const filePath = path.resolve(SITE_DIR, rel)
  if (!filePath.startsWith(SITE_DIR) || !fs.existsSync(filePath)) {
    res.writeHead(404)
    res.end('Not found')
    return
  }
  const ext = path.extname(filePath)
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
  fs.createReadStream(filePath).pipe(res)
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Scrapbook Icons preview: http://127.0.0.1:${PORT}/`)
  console.log(`Blog embed mode:         http://127.0.0.1:${PORT}/?embed=1`)
})
