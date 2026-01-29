import { motion } from 'framer-motion'

export function Card({ children, className = '', hover = true }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={hover ? { y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.22)' } : {}}
      className={`group rounded-3xl border border-lightGold/60 bg-softBeige/70 backdrop-blur-sm shadow-sm ${className}`}
    >
      {children}
    </motion.article>
  )
}

export default Card

