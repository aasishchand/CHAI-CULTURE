import { motion } from 'framer-motion'

export function Card({ children, className = '', hover = true }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        hover
          ? {
              y: -10,
              boxShadow: '0 24px 48px rgba(62,39,35,0.18), 0 0 0 1px rgba(212,175,55,0.2)',
              transition: { duration: 0.25 },
            }
          : {}
      }
      className={`group rounded-3xl border border-lightGold/60 bg-softBeige/80 backdrop-blur-sm shadow-md transition-shadow duration-300 hover:border-mutedGold/50 ${className}`}
    >
      {children}
    </motion.article>
  )
}

export default Card

