import { motion } from 'framer-motion'

export default function ComingSoonBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.45 }}
      className="relative inline-flex items-center gap-2 rounded-full border-2 border-mutedGold/80 bg-softBeige/90 px-4 py-2.5 shadow-[0_4px_20px_rgba(212,175,55,0.15)] sm:gap-2.5 sm:px-6 sm:py-3"
    >
      <span className="absolute inset-0 rounded-full bg-mutedGold/5" aria-hidden />
      <span className="relative h-2 w-2 animate-pulse rounded-full bg-mutedGold shadow-[0_0_8px_rgba(212,175,55,0.5)]" aria-hidden />
      <span className="relative font-display text-[0.7rem] font-medium uppercase tracking-[0.18em] text-deepBrown sm:text-small sm:tracking-[0.24em]">
        Coming Soon
      </span>
    </motion.div>
  )
}
