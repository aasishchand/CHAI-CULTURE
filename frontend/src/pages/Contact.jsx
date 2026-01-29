import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Instagram } from 'lucide-react'
import { Button } from '../components/ui/Button'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (!form.message.trim()) next.message = 'Message is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    console.log('Contact form submitted:', form)
    setForm(initialForm)
    setErrors({})
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-2xl font-medium text-deepBrown sm:text-title lg:text-[3rem]">
          Get in Touch
        </h1>
        <p className="mt-1.5 text-sm text-charcoal/80 sm:mt-2 sm:text-body">
          We’d love to hear from you. Send us a message and we’ll respond as soon as we can.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 sm:mt-10 sm:space-y-6"
      >
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-small font-medium text-deepBrown">
            Full Name <span className="text-mutedGold">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-lightGold/70 bg-warmCream px-4 py-3.5 text-base text-charcoal placeholder:text-charcoal/50 focus:border-mutedGold focus:outline-none focus:ring-2 focus:ring-mutedGold/30 min-h-[44px] sm:min-h-0"
            placeholder="Your name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-small text-red-600" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-small font-medium text-deepBrown">
            Email <span className="text-mutedGold">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-lightGold/70 bg-warmCream px-4 py-3.5 text-base text-charcoal placeholder:text-charcoal/50 focus:border-mutedGold focus:outline-none focus:ring-2 focus:ring-mutedGold/30 min-h-[44px] sm:min-h-0"
            placeholder="you@example.com"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-small text-red-600" role="alert">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-2 block text-small font-medium text-deepBrown">
            Message <span className="text-mutedGold">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className="w-full min-h-[120px] resize-y rounded-xl border border-lightGold/70 bg-warmCream px-4 py-3.5 text-base text-charcoal placeholder:text-charcoal/50 focus:border-mutedGold focus:outline-none focus:ring-2 focus:ring-mutedGold/30"
            placeholder="Your message"
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-small text-red-600" role="alert">
              {errors.message}
            </p>
          )}
        </div>
        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          Send Message
        </Button>
        {submitted && (
          <p className="text-small text-mutedGold" role="status">
            Thank you. Your message has been received (demo—not sent).
          </p>
        )}
      </motion.form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-lightGold/40 pt-6 sm:gap-6 sm:pt-8"
      >
        <a
          href="mailto:hello@chaiculture.com"
          className="flex items-center gap-2 text-small text-charcoal/80 transition hover:text-mutedGold"
          aria-label="Email us"
        >
          <Mail className="h-5 w-5" />
          hello@chaiculture.com
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-small text-charcoal/80 transition hover:text-mutedGold"
          aria-label="Instagram"
        >
          <Instagram className="h-5 w-5" />
        </a>
      </motion.div>
    </main>
  )
}
