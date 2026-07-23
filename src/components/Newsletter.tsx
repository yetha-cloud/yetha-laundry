import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, CheckCircle2 } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="py-16 sm:py-20 px-6 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-primary/8 dark:bg-accent/10 text-primary dark:text-accent mx-auto mb-5">
          <Mail size={20} />
        </span>
        <h3 className="font-display font-bold text-2xl sm:text-3xl">Laundry tips, straight to your inbox</h3>
        <p className="text-sm text-ink/60 dark:text-ink-dark/60 mt-2 max-w-md mx-auto">
          Fabric care tips and the occasional promo — no spam, unsubscribe anytime.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-green-500/10 text-green-700 dark:text-green-400 text-sm font-medium"
          >
            <CheckCircle2 size={17} /> You're subscribed — welcome aboard!
          </motion.div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email.trim()) setSubmitted(true)
            }}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 px-5 py-3 rounded-full border border-primary/15 dark:border-white/15 bg-card dark:bg-card-dark text-sm focus:border-primary outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-dark active:scale-95 transition-all"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
