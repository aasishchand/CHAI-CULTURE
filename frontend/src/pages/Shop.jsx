import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getProducts } from '../services/api'
import ProductGrid from '../components/shop/ProductGrid'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => {
        setError(err.message)
        setProducts([])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-2xl font-medium text-deepBrown sm:text-title lg:text-[3rem]">
          Our Collection
        </h1>
        <p className="mt-1.5 text-sm text-charcoal/80 sm:mt-2 sm:text-body">
          Handcrafted blends from royal kitchens.
        </p>
      </motion.div>
      {error && (
        <p className="mt-3 text-small text-red-600 sm:mt-4" role="alert">
          {error} — showing placeholder content.
        </p>
      )}
      <div className="mt-6 sm:mt-10">
        <ProductGrid products={products} loading={loading} />
      </div>
    </main>
  )
}
