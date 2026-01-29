import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import ProductCard from '../shop/ProductCard'

export default function FeaturedSection({ products = [] }) {
  const featured = products.slice(0, 3)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="featured-heading">
      <motion.h2
        id="featured-heading"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-title font-medium text-deepBrown"
      >
        Our Heritage Blends
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-2 text-body text-charcoal/80"
      >
        A glimpse of our handcrafted collection.
      </motion.p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 flex justify-center"
      >
        <Link to="/shop">
          <Button variant="primary">Explore All</Button>
        </Link>
      </motion.div>
    </section>
  )
}
