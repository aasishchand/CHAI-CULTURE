import { motion } from 'framer-motion'
import { Leaf, HandMetal, Sprout } from 'lucide-react'

const values = [
  {
    icon: Leaf,
    title: 'Heritage Sourcing',
    description: 'We partner with estates that have nurtured tea for generations.',
  },
  {
    icon: HandMetal,
    title: 'Handcrafted Blends',
    description: 'Every blend is composed and packed with artisan care.',
  },
  {
    icon: Sprout,
    title: 'Sustainable Practices',
    description: 'From soil to cup, we honour the land and its people.',
  },
]

export default function About() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <h1 className="font-display text-2xl font-medium text-deepBrown sm:text-title lg:text-[3rem]">
          Our Story
        </h1>
        <p className="mt-1.5 text-base text-charcoal/80 sm:mt-2 sm:text-subtitle">Where tradition meets luxury.</p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 space-y-5 text-sm text-charcoal/90 sm:mt-16 sm:space-y-6 sm:text-body"
      >
        <p className="leading-relaxed">
          Chai Culture was born from a simple belief: that the ritual of tea—honed in Mughal courts
          and passed down through generations—deserves a place in modern life. We source the finest
          leaves from renowned Indian estates, from Darjeeling to Assam, and blend them with
          time-honoured spices and a commitment to quality that would make any royal taster proud.
        </p>
        <p className="leading-relaxed">
          Every tin we craft is a bridge between heritage and today. We work with smallholder
          farmers and estate partners who share our values, ensuring that from soil to cup, the
          journey is as dignified as the first sip.
        </p>
        <p className="leading-relaxed">
          We invite you to slow down, brew with intention, and taste the legacy in every cup.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8 lg:mt-20 lg:grid-cols-3"
        aria-label="Our values"
      >
        {values.map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center rounded-2xl border border-lightGold/50 bg-softBeige/60 p-5 text-center sm:p-6"
          >
            <item.icon className="h-9 w-9 text-mutedGold sm:h-10 sm:w-10" aria-hidden />
            <h3 className="mt-3 font-display text-lg font-medium text-deepBrown sm:mt-4 sm:text-subtitle">
              {item.title}
            </h3>
            <p className="mt-1.5 text-small text-charcoal/80 sm:mt-2">{item.description}</p>
          </div>
        ))}
      </motion.section>

      <motion.blockquote
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 border-l-4 border-mutedGold pl-5 font-serif text-base italic text-deepBrown/90 sm:mt-16 sm:pl-8 sm:text-subtitle lg:mt-20"
      >
        <p>
          Tea is not just a drink—it is a moment of grace. We built Chai Culture so that moment
          could be worthy of the tradition it carries.
        </p>
        <footer className="mt-4 text-body not-italic text-charcoal/70">
          — The Chai Culture Family
        </footer>
      </motion.blockquote>
    </main>
  )
}
