import { Router } from 'express'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dataPath = join(__dirname, '..', 'data', 'products.json')

function getProducts() {
  const raw = readFileSync(dataPath, 'utf-8')
  return JSON.parse(raw)
}

const router = Router()

router.get('/', (req, res) => {
  try {
    const products = getProducts()
    res.json({ success: true, data: products })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

router.get('/:id', (req, res) => {
  try {
    const products = getProducts()
    const product = products.find((p) => p.id === req.params.id)
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' })
    res.json({ success: true, data: product })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

export default router
