import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/home/Hero'
import FeaturedSection from '../components/home/FeaturedSection'
import { getProducts } from '../services/api'
import { Button } from '../components/ui/Button'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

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
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="story-heading">
        <blockquote className="border-l-4 border-mutedGold pl-8 font-serif text-title text-deepBrown/90">
          <p id="story-heading" className="leading-relaxed">
            From Mughal tea ceremonies to your cup—we source the finest leaves from Indian estates
            and handcraft each blend with the same reverence that has defined royal tea for
            centuries.
          </p>
        </blockquote>
        <Link to="/about" className="mt-6 inline-block">
          <Button variant="ghost">Learn More</Button>
        </Link>
      </section>
      <section
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        aria-labelledby="newsletter-heading"
      >
        <div className="rounded-3xl border border-mutedGold/60 bg-softBeige/80 p-8 text-center shadow-sm md:p-12">
          <h2 id="newsletter-heading" className="font-display text-title font-medium text-deepBrown">
            Join the Tea Circle
          </h2>
          <p className="mt-2 text-body text-charcoal/80">
            Be the first to know when we launch. No spam—just heritage.
          </p>
          <form
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 rounded-full border border-lightGold/70 bg-warmCream px-4 py-3 text-body text-charcoal placeholder:text-charcoal/50 focus:border-mutedGold focus:outline-none focus:ring-2 focus:ring-mutedGold/30"
              aria-label="Email for newsletter"
            />
            <Button type="submit" variant="primary">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </main>
  )
}
