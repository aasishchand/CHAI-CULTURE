import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import ProductCard from '../shop/ProductCard'
import SectionDivider from '../ui/SectionDivider'

export default function FeaturedSection({ products = [] }) {
  const featured = products.slice(0, 3)

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20 lg:px-8" aria-labelledby="featured-heading">
      <SectionDivider />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-[0.7rem] font-medium uppercase tracking-[0.2em] text-mutedGold sm:text-small sm:tracking-[0.3em]"
        >
          The Collection
        </motion.span>
        <motion.h2
          id="featured-heading"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mt-2 font-display text-2xl font-medium text-deepBrown sm:text-title lg:text-[2.75rem]"
        >
          Our Heritage Blends
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="mx-auto mt-3 max-w-xl text-sm text-charcoal/80 sm:text-body"
        >
          A glimpse of our handcrafted collection—each tin tells a story.
        </motion.p>
      </motion.div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:mt-14 lg:gap-10">
        {featured.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 flex justify-center sm:mt-12 lg:mt-14"
      >
        <Link to="/shop">
          <Button variant="primary" className="gold-glow">
            Explore All
          </Button>
        </Link>
      </motion.div>
    </section>
  )
}
