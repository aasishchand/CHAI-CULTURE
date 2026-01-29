import { Link } from 'react-router-dom'
import { Instagram, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-lightGold/40 bg-softBeige/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="font-display text-subtitle tracking-[0.12em] text-deepBrown">
              Chai Culture
            </p>
            <p className="mt-1 text-small text-charcoal/80">Brew the Royal Tradition</p>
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
        <nav aria-label="Footer" className="mt-8 flex flex-wrap justify-center gap-6 md:justify-end">
          <Link
            to="/shop"
            className="text-small uppercase tracking-[0.18em] text-charcoal/70 transition hover:text-deepBrown"
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="text-small uppercase tracking-[0.18em] text-charcoal/70 transition hover:text-deepBrown"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-small uppercase tracking-[0.18em] text-charcoal/70 transition hover:text-deepBrown"
          >
            Contact
          </Link>
        </nav>
        <p className="mt-8 text-center text-small text-charcoal/60">
          © {new Date().getFullYear()} Chai Culture. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
