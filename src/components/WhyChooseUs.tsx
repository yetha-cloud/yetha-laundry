import { motion } from 'framer-motion'
import { Zap, Wallet, Truck, BadgeCheck } from 'lucide-react'

const features = [
  { icon: Zap, title: 'Fast Service', desc: 'Most orders cleaned and ready within 24–72 hours.' },
  { icon: Wallet, title: 'Affordable Prices', desc: 'Transparent, itemised pricing with no hidden fees.' },
  { icon: Truck, title: 'Free Pickup Available', desc: 'Free delivery automatically applied on orders above ₦20,000.' },
  { icon: BadgeCheck, title: 'Professional Cleaning', desc: 'Trained staff and fabric-safe techniques, every time.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 px-6 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">Why Choose Us</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">
            Laundry care that fits your life
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-card dark:bg-card-dark rounded-card p-7 shadow-softer hover:shadow-soft hover:-translate-y-1.5 transition-all duration-300 border border-primary/5 dark:border-white/5"
            >
              <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary/8 dark:bg-accent/10 text-primary dark:text-accent mb-5 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                <f.icon size={22} strokeWidth={2} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-ink/60 dark:text-ink-dark/60 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
