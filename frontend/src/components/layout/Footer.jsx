import { Link } from 'react-router-dom'
import { Instagram, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t-2 border-lightGold/50 bg-gradient-to-b from-softBeige/80 to-softBeige shadow-[0_-1px_0_rgba(212,175,55,0.2)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between md:gap-8">
          <div className="text-center md:text-left">
            <p className="font-display text-lg tracking-[0.12em] text-deepBrown sm:text-subtitle">
              Chai Culture
            </p>
            <p className="mt-0.5 text-small text-charcoal/80 sm:mt-1">Brew the Royal Tradition</p>
          </div>
          <div className="flex items-center gap-6 text-small">
            <a
              href="mailto:hello@chaiculture.com"
              className="flex items-center gap-2 text-charcoal/80 transition hover:text-mutedGold"
              aria-label="Email us"
            >
              <Mail className="h-4 w-4" />
              hello@chaiculture.com
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-charcoal/80 transition hover:text-mutedGold"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
        <nav aria-label="Footer" className="mt-6 flex flex-wrap justify-center gap-6 sm:mt-8 sm:gap-8 md:justify-end">
          <Link
            to="/shop"
            className="min-h-[44px] flex items-center text-small uppercase tracking-[0.18em] text-charcoal/70 transition hover:text-mutedGold hover:underline hover:underline-offset-4 py-2 sm:min-h-0 sm:py-0"
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="min-h-[44px] flex items-center text-small uppercase tracking-[0.18em] text-charcoal/70 transition hover:text-mutedGold hover:underline hover:underline-offset-4 py-2 sm:min-h-0 sm:py-0"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="min-h-[44px] flex items-center text-small uppercase tracking-[0.18em] text-charcoal/70 transition hover:text-mutedGold hover:underline hover:underline-offset-4 py-2 sm:min-h-0 sm:py-0"
          >
            Contact
          </Link>
        </nav>
        <p className="mt-6 text-center text-small text-charcoal/60 sm:mt-8">
          © {new Date().getFullYear()} Chai Culture. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
