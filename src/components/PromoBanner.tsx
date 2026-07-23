import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function PromoBanner() {
  const { navigate } = useApp()
  return (
    <section className="px-6 sm:px-8 py-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-card bg-gradient-to-r from-primary to-primary-light px-6 sm:px-10 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-soft"
      >
        <div className="absolute inset-0 shimmer-bg animate-shimmer opacity-30 pointer-events-none" />
        <div className="relative flex items-center gap-4 text-white text-center sm:text-left">
          <span className="hidden sm:grid place-items-center w-12 h-12 rounded-2xl bg-white/10 text-accent shrink-0">
            <Sparkles size={22} />
          </span>
          <div>
            <h3 className="font-display font-bold text-xl sm:text-2xl">Free delivery on orders above ₦20,000</h3>
            <p className="text-white/70 text-sm mt-1">Bundle your laundry and let the discount do the work.</p>
          </div>
        </div>
        <button
          onClick={() => navigate('calculator')}
          className="relative shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-primary font-semibold hover:bg-accent-light active:scale-95 transition-all"
        >
          Start Calculating
          <ArrowRight size={16} />
        </button>
      </motion.div>
    </section>
  )
}
