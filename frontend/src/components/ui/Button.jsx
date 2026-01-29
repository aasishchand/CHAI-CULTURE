import { motion } from 'framer-motion'

const baseClasses =
  'inline-flex items-center justify-center px-6 py-3 rounded-full text-small tracking-[0.12em] uppercase border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mutedGold focus-visible:ring-offset-2 focus-visible:ring-offset-warmCream'

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const variantClasses =
    variant === 'ghost'
      ? 'border-transparent text-deepBrown hover:border-mutedGold/60 hover:bg-lightGold/40 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]'
      : 'border-mutedGold bg-deepBrown text-warmCream hover:bg-[#2a1916] hover:shadow-[0_8px_28px_rgba(62,39,35,0.25),0_0_24px_rgba(212,175,55,0.2)]'

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button

