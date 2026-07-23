import { motion } from 'framer-motion'
import { Shirt, CalendarClock, CreditCard, PackageCheck, ArrowDown } from 'lucide-react'

const steps = [
  { icon: Shirt, title: 'Choose Clothes', desc: 'Browse our price list or use the calculator to build your order.' },
  { icon: CalendarClock, title: 'Schedule Pickup', desc: 'Pick a date, time and delivery speed that works for you.' },
  { icon: CreditCard, title: 'Make Payment', desc: 'Pay by bank transfer and upload your receipt in seconds.' },
  { icon: PackageCheck, title: 'We Wash & Deliver', desc: 'Sit back — your clothes are cleaned and delivered fresh.' },
]

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 px-6 sm:px-8 bg-primary/[0.035] dark:bg-white/[0.02]">
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">How It Works</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">From hamper to doorstep in four steps</h2>
        </div>

        <div className="flex flex-col items-center">
          {steps.map((s, i) => (
            <div key={s.title} className="flex flex-col items-center w-full max-w-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="w-full flex items-center gap-5 bg-card dark:bg-card-dark rounded-card p-6 shadow-softer border border-primary/5 dark:border-white/5"
              >
                <div className="relative shrink-0">
                  <div className="grid place-items-center w-14 h-14 rounded-2xl bg-primary text-white font-mono font-bold">
                    0{i + 1}
                  </div>
                  <div className="absolute -bottom-1.5 -right-1.5 grid place-items-center w-7 h-7 rounded-full bg-accent text-primary">
                    <s.icon size={14} strokeWidth={2.4} />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{s.title}</h3>
                  <p className="text-sm text-ink/60 dark:text-ink-dark/60 mt-0.5">{s.desc}</p>
                </div>
              </motion.div>
              {i < steps.length - 1 && (
                <ArrowDown className="my-3 text-primary/25 dark:text-white/20" size={20} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
