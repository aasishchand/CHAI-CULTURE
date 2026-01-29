import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/home/Hero'
import FeaturedSection from '../components/home/FeaturedSection'
import { getProducts } from '../services/api'
import { Button } from '../components/ui/Button'
import SectionDivider from '../components/ui/SectionDivider'

export default function Home() {
  const [products, setProducts] = useState([])
  const [, setLoading] = useState(true)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main>
      <Hero />
      <FeaturedSection products={products} />

      <SectionDivider />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8" aria-labelledby="story-heading">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl border border-lightGold/50 bg-softBeige/60 p-6 pl-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] sm:p-8 sm:pl-12 md:p-10 md:pl-14"
        >
          <span className="absolute left-4 top-6 font-display text-4xl font-medium text-mutedGold/30 sm:left-6 sm:top-8 sm:text-5xl md:left-8 md:text-6xl" aria-hidden>
            “
          </span>
          <blockquote className="relative border-l-2 border-mutedGold/60 pl-5 font-serif text-lg leading-relaxed text-deepBrown/95 sm:pl-6 sm:text-title md:pl-8">
            <p id="story-heading">
              From Mughal tea ceremonies to your cup—we source the finest leaves from Indian estates
              and handcraft each blend with the same reverence that has defined royal tea for
              centuries.
            </p>
          </blockquote>
          <Link to="/about" className="mt-6 inline-block sm:mt-8">
            <Button variant="ghost" className="gold-glow">Learn More</Button>
          </Link>
        </motion.div>
      </section>

      <SectionDivider />

      <section
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8"
        aria-labelledby="newsletter-heading"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border-2 border-mutedGold/50 bg-gradient-to-br from-softBeige via-warmCream/95 to-lightGold/30 p-6 text-center shadow-[0_8px_32px_rgba(62,39,35,0.08)] sm:rounded-3xl sm:p-8 md:p-12"
        >
          <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-mutedGold/10" aria-hidden />
          <div className="absolute bottom-0 left-0 h-24 w-24 -translate-x-6 translate-y-6 rounded-full bg-mutedGold/10" aria-hidden />
          <h2 id="newsletter-heading" className="relative font-display text-xl font-medium text-deepBrown sm:text-title lg:text-[2.5rem]">
            Join the Tea Circle
          </h2>
          <p className="relative mt-2 text-sm text-charcoal/85 sm:mt-3 sm:text-body">
            Be the first to know when we launch. No spam—just heritage.
          </p>
          <form
            className="relative mx-auto mt-6 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email"
              className="min-h-[44px] w-full flex-1 rounded-full border-2 border-lightGold/70 bg-warmCream px-4 py-3.5 text-base text-charcoal placeholder:text-charcoal/50 transition focus:border-mutedGold focus:outline-none focus:ring-2 focus:ring-mutedGold/30 sm:min-h-0 sm:px-5 sm:text-body"
              aria-label="Email for newsletter"
            />
            <Button type="submit" variant="primary" className="gold-glow">
              Subscribe
            </Button>
          </form>
        </motion.div>
      </section>
    </main>
  )
}
