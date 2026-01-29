import { motion } from 'framer-motion'
import Card from '../ui/Card'

const PLACEHOLDER_IMAGES = {
  '1': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600',
  '2': 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600',
  '3': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600',
}

export default function ProductCard({ product, index = 0 }) {
  const imageUrl = product.image?.startsWith('http') ? product.image : PLACEHOLDER_IMAGES[product.id] || PLACEHOLDER_IMAGES['1']

  return (
    <Card>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.4 }}
        className="flex min-w-[280px] flex-col overflow-hidden sm:min-w-[320px]"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-softBeige">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <h3 className="font-display text-subtitle font-medium text-deepBrown">{product.name}</h3>
          <p className="line-clamp-2 text-small text-charcoal/80">{product.description}</p>
          <p className="mt-auto font-display text-body font-semibold text-mutedGold">
            ${product.price}
          </p>
        </div>
      </motion.div>
    </Card>
  )
}
