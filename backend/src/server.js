import express from 'express'
import cors from 'cors'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import productsRouter from './routes/products.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')

// Load favicon once at startup so /favicon.ico responds instantly (avoids NS_BINDING_ABORTED)
let faviconBuffer = null
try {
  faviconBuffer = readFileSync(join(publicDir, 'favicon.ico'))
} catch {
  // no favicon file
}

const app = express()
const PORT = process.env.PORT || 5000

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json())

// Favicon first, instant response from memory so the browser doesn't abort the request
app.get('/favicon.ico', (req, res) => {
  res.set('Cache-Control', 'public, max-age=86400')
  if (faviconBuffer) {
    res.type('image/png').send(faviconBuffer)
  } else {
    res.status(204).end()
  }
})
app.use(express.static(publicDir))

app.use('/api/products', productsRouter)

// Inline SVG favicon (data URI) — no separate request, so no NS_BINDING_ABORTED
const faviconDataUri =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="%233E2723" stroke="%23D4AF37" stroke-width="2"/><text x="16" y="21" font-family="serif" font-size="14" font-weight="bold" fill="%23D4AF37" text-anchor="middle">CC</text></svg>'
  )

// Root: serve HTML with inline favicon so the browser never requests /favicon.ico
app.get('/', (req, res) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chai Culture API</title>
  <link rel="icon" type="image/svg+xml" href="${faviconDataUri}">
</head>
<body style="font-family:system-ui;max-width:40rem;margin:2rem auto;padding:1rem;color:#3E2723;">
  <h1>Chai Culture API</h1>
  <p>Use the frontend at <a href="http://localhost:5173">http://localhost:5173</a>.</p>
  <p>Endpoints: <a href="/api/products">/api/products</a>, <a href="/api/health">/api/health</a></p>
</body>
</html>`
  res.type('html').send(html)
})

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`Chai Culture API running at http://localhost:${PORT}`)
})
