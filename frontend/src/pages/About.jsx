import { motion } from 'framer-motion'
import { Leaf, HandMetal, Sprout } from 'lucide-react'
import ScrollProgress from '../components/ui/ScrollProgress'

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
    <>
      <ScrollProgress />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <h1 className="font-display text-title font-medium text-deepBrown sm:text-[3rem]">
          Our Story
        </h1>
        <p className="mt-2 text-subtitle text-charcoal/80">Where tradition meets luxury.</p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 space-y-6 text-body text-charcoal/90"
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
        className="mt-20 grid gap-8 sm:grid-cols-3"
        aria-label="Our values"
      >
        {values.map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center rounded-2xl border border-lightGold/50 bg-softBeige/60 p-6 text-center"
          >
            <item.icon className="h-10 w-10 text-mutedGold" aria-hidden />
            <h3 className="mt-4 font-display text-subtitle font-medium text-deepBrown">
              {item.title}
            </h3>
            <p className="mt-2 text-small text-charcoal/80">{item.description}</p>
          </div>
        ))}
      </motion.section>

      <motion.blockquote
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-20 border-l-4 border-mutedGold pl-8 font-serif text-subtitle italic text-deepBrown/90"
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
    </>
  )
}
