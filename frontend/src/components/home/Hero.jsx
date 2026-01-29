import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ComingSoonBanner from './ComingSoonBanner'

function LogoImage() {
  return (
    <motion.img
      src="/logo.png"
      alt="Chai Culture"
      className="h-24 w-auto max-w-[160px] object-contain drop-shadow-[0_8px_24px_rgba(62,39,35,0.15)] sm:h-32 sm:max-w-[200px] lg:h-40 lg:max-w-[240px]"
      width={240}
      height={160}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

/** Small decorative tea-leaf style shape */
function TeaOrnament({ delay = 0, className = '' }) {
  return (
    <motion.div
      aria-hidden
      className={`absolute rounded-full bg-mutedGold/10 ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 + delay, duration: 0.5 }}
    />
  )
}

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-4 py-16 sm:min-h-[85vh] sm:py-20 lg:py-24"
      aria-label="Hero"
    >
      {/* Layered background with depth */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-lightGold/25 via-warmCream via-60% to-softBeige/60"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(212,175,55,0.12),transparent)]"
        aria-hidden
      />
      {/* Decorative corner accents - hidden on very small screens */}
      <div className="pointer-events-none absolute left-3 top-16 hidden h-12 w-12 border-l-2 border-t-2 border-mutedGold/30 sm:left-6 sm:top-20 sm:block sm:h-16 sm:w-16 lg:left-8 lg:top-24 lg:h-20 lg:w-20" aria-hidden />
      <div className="pointer-events-none absolute right-3 top-16 hidden h-12 w-12 border-r-2 border-t-2 border-mutedGold/30 sm:right-6 sm:top-20 sm:block sm:h-16 sm:w-16 lg:right-8 lg:top-24 lg:h-20 lg:w-20" aria-hidden />
      <TeaOrnament delay={0} className="left-[12%] top-[22%] h-1.5 w-6 sm:left-[15%] sm:top-[25%] sm:h-2 sm:w-8 lg:h-3 lg:w-12" />
      <TeaOrnament delay={0.1} className="right-[18%] top-[32%] h-2 w-8 sm:right-[20%] sm:top-[35%] sm:h-3 sm:w-10 lg:h-4 lg:w-14" />
      <TeaOrnament delay={0.15} className="bottom-[28%] left-[8%] hidden h-2 w-5 sm:block lg:h-2 lg:w-6" />

      <div className="relative z-10 flex flex-col items-center gap-5 text-center sm:gap-8">
        <LogoImage />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-semibold tracking-tight text-deepBrown sm:text-5xl lg:text-6xl"
        >
          Chai Culture
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-base font-light tracking-[0.14em] text-charcoal/90 sm:text-subtitle sm:tracking-[0.22em]"
        >
          Brew the Royal Tradition
        </motion.p>
        <ComingSoonBanner />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-8"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-8 w-8 text-mutedGold/70" />
        </motion.div>
      </motion.div>
    </section>
  )
}
