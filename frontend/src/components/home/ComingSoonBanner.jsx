import { motion } from 'framer-motion'

export default function ComingSoonBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      className="inline-flex items-center gap-2 rounded-full border-2 border-mutedGold bg-softBeige/80 px-5 py-2.5 shadow-sm"
    >
      <span className="h-2 w-2 animate-pulse rounded-full bg-mutedGold" aria-hidden />
      <span className="text-small font-medium uppercase tracking-[0.2em] text-deepBrown">
        Coming Soon
      </span>
    </motion.div>
  )
}
