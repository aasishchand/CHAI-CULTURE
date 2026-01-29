import { motion } from 'framer-motion'

/** Decorative divider with gold motif for section breaks */
export default function SectionDivider({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mx-auto flex max-w-xs items-center justify-center gap-3 py-6 sm:gap-4 sm:py-8 ${className}`}
      aria-hidden
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-mutedGold/60 to-transparent" />
      <span className="text-mutedGold/80">◆</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-mutedGold/60 to-transparent" />
    </motion.div>
  )
}
