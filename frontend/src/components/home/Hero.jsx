import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ComingSoonBanner from './ComingSoonBanner'

function LogoImage() {
  return (
    <img
      src="/logo.png"
      alt="Chai Culture"
      className="h-32 w-auto max-w-[200px] object-contain drop-shadow-lg sm:h-40 sm:max-w-[240px]"
      width={240}
      height={160}
    />
  )
}

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[85vh] flex-col items-center justify-center px-4 py-20 sm:py-24"
      aria-label="Hero"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-lightGold/30 via-warmCream to-softBeige/50"
        aria-hidden
      />
      <div className="relative z-10 flex flex-col items-center gap-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <LogoImage />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-display text-5xl font-semibold tracking-tight text-deepBrown sm:text-6xl"
        >
          Chai Culture
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="text-subtitle font-light tracking-[0.2em] text-charcoal/90"
        >
          Brew the Royal Tradition
        </motion.p>
        <ComingSoonBanner />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <ChevronDown className="h-8 w-8 text-charcoal/50" />
      </motion.div>
    </section>
  )
}
