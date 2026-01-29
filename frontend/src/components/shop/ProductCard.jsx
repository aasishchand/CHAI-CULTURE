import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Card from '../ui/Card'

const PLACEHOLDER_IMAGES = {
  '1': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600',
  '2': 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600',
  '3': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600',
}

const overlayTransition = { duration: 0.28, ease: 'easeOut' }
const panelTransition = { duration: 0.3, ease: 'easeOut' }

export default function ProductCard({ product, index = 0 }) {
  const [expanded, setExpanded] = useState(false)
  const [overlayMounted, setOverlayMounted] = useState(false)
  const imageUrl = product.image?.startsWith('http') ? product.image : PLACEHOLDER_IMAGES[product.id] || PLACEHOLDER_IMAGES['1']

  const openOverlay = () => {
    setExpanded(true)
    setOverlayMounted(true)
  }
  const closeOverlay = () => setExpanded(false)

  useEffect(() => {
    if (!expanded) return
    const onKeyDown = (e) => { if (e.key === 'Escape') closeOverlay() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expanded])

  const enlargedOverlay = (
    <AnimatePresence onExitComplete={() => setOverlayMounted(false)}>
      {expanded && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={overlayTransition}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 p-4 sm:p-6 [transform:translateZ(0)]"
          onMouseLeave={closeOverlay}
          onPointerDown={(e) => e.target === e.currentTarget && closeOverlay()}
          role="dialog"
          aria-modal="true"
          aria-label={`View ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={panelTransition}
            className="relative flex h-[75vh] w-[75vw] max-h-[90vh] max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-mutedGold/60 bg-softBeige shadow-2xl sm:rounded-3xl [transform:translateZ(0)] [backface-visibility:hidden] [contain:paint]"
            onMouseLeave={closeOverlay}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <div className="relative flex flex-1 flex-col overflow-hidden sm:flex-row">
              <div className="relative h-40 min-h-0 flex-1 overflow-hidden bg-softBeige sm:h-auto sm:min-h-0 sm:min-w-[45%]">
                <img
                  src={imageUrl}
                  alt={product.name}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full border border-mutedGold/70 bg-warmCream/95 px-2.5 py-1 font-display text-[0.65rem] uppercase tracking-[0.2em] text-deepBrown backdrop-blur-sm sm:left-4 sm:top-4 sm:text-small">
                  Heritage Blend
                </span>
              </div>
              <div className="flex flex-col justify-center gap-4 p-5 sm:p-8">
                <h3 className="font-display text-xl font-medium text-deepBrown sm:text-2xl lg:text-3xl">
                  {product.name}
                </h3>
                <p className="text-body leading-relaxed text-charcoal/80 sm:text-lg">
                  {product.description}
                </p>
                <div className="flex items-baseline gap-2 border-t border-lightGold/40 pt-4">
                  <span className="font-display text-xl font-semibold text-mutedGold sm:text-2xl">
                    ${product.price}
                  </span>
                  <span className="text-body text-charcoal/50">per tin</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <div className="h-full" onMouseEnter={openOverlay}>
        <Card>
          <motion.div
            data-product-card
            tabIndex={0}
            role="button"
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openOverlay() } }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 cursor-pointer flex-col overflow-hidden"
            onClick={openOverlay}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-softBeige">
              <img
                src={imageUrl}
                alt={product.name}
                className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deepBrown/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 + 0.2 }}
                className="absolute left-2 top-2 rounded-full border border-mutedGold/70 bg-warmCream/95 px-2 py-0.5 font-display text-[0.6rem] uppercase tracking-[0.15em] text-deepBrown backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[0.65rem] sm:tracking-[0.2em]"
              >
                Heritage Blend
              </motion.span>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
              <h3 className="font-display text-lg font-medium text-deepBrown sm:text-subtitle">{product.name}</h3>
              <p className="line-clamp-2 text-small leading-relaxed text-charcoal/80">{product.description}</p>
              <div className="mt-auto flex items-baseline gap-2 border-t border-lightGold/40 pt-3">
                <span className="font-display text-body font-semibold text-mutedGold">${product.price}</span>
                <span className="text-small text-charcoal/50">per tin</span>
              </div>
            </div>
          </motion.div>
        </Card>
      </div>
      {overlayMounted && createPortal(enlargedOverlay, document.body)}
    </>
  )
}
