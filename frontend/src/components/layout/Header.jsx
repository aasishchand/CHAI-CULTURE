import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Navigation from './Navigation'

function LogoMark() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Chai Culture home">
      <img
        src="/logo.png"
        alt="Chai Culture"
        className="h-12 w-auto max-w-[140px] object-contain"
        width={140}
        height={48}
      />
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-lightGold/40 bg-warmCream/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <LogoMark />

        <div className="flex items-center gap-6">
          <Navigation />

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-lightGold/70 bg-softBeige/80 p-2 text-charcoal/80 shadow-sm transition hover:border-mutedGold hover:text-deepBrown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mutedGold focus-visible:ring-offset-2 focus-visible:ring-offset-warmCream md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-lightGold/40 bg-warmCream/98 px-4 pb-4 pt-2 shadow-md md:hidden">
          <div className="space-y-3 text-small">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="block rounded-full px-4 py-2 tracking-[0.18em] uppercase text-charcoal/90 transition hover:bg-softBeige hover:text-deepBrown"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
