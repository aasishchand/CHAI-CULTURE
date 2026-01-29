import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navigation() {
  return (
    <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-small">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            [
              'group relative pb-1 tracking-[0.18em] uppercase',
              'transition-colors duration-200',
              isActive ? 'text-deepBrown' : 'text-charcoal/80 hover:text-deepBrown',
            ].join(' ')
          }
        >
          {({ isActive }) => (
            <>
              {link.label}
              <span
                className={[
                  'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] origin-center rounded-full',
                  'bg-mutedGold transition-transform duration-200',
                  isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                ].join(' ')}
              />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
