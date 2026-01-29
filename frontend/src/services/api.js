const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function getProducts() {
  const res = await fetch(`${API_BASE}/products`)
  if (!res.ok) throw new Error('Failed to fetch products')
  const json = await res.json()
  return json.success ? json.data : []
}

export async function getProductById(id) {
  const res = await fetch(`${API_BASE}/products/${id}`)
  if (!res.ok) throw new Error('Product not found')
  const json = await res.json()
  return json.success ? json.data : null
}
