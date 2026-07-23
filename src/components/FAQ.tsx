import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'Do I need to create an account to place an order?', a: 'No. Yetha Laundry works entirely without sign-ups — just fill in your details at checkout and we\u2019ll use them for that order.' },
  { q: 'How do I pay for my order?', a: 'We currently accept bank transfer only. After transferring, upload a screenshot or PDF of your receipt on the Payment page and we\u2019ll verify it.' },
  { q: 'When do I get free delivery?', a: 'Orders with a laundry subtotal of ₦20,000 or more automatically qualify for free standard delivery. Smaller orders get a discounted tiered fee.' },
  { q: 'Can I choose same-day delivery?', a: 'Yes — select Premium Express on the Pickup & Delivery page for same-day turnaround, or Express for 24-hour delivery.' },
  { q: 'What if I need to change my pickup instructions?', a: 'Add any special notes — like gate codes or a preferred entrance — in the Special Instructions box when scheduling your pickup.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 sm:py-28 px-6 sm:px-8 bg-primary/[0.035] dark:bg-white/[0.02]">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">FAQ</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">Frequently asked questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.q} className="bg-card dark:bg-card-dark rounded-card border border-primary/5 dark:border-white/5 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-medium text-sm sm:text-base">{item.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 text-primary dark:text-accent">
                    <ChevronDown size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-ink/60 dark:text-ink-dark/60 leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
