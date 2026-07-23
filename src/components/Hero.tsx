import { motion } from 'framer-motion'
import { ArrowRight, ListChecks, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Hero() {
  const { navigate } = useApp()
  return (
    <section className="relative overflow-hidden bg-primary">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=1800&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/85 to-primary" />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-accent/20 blur-3xl animate-float" />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 pt-16 pb-24 sm:pt-24 sm:pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-xs sm:text-sm font-medium mb-6 border border-white/15"
        >
          <Sparkles size={14} className="text-accent" />
          Trusted by families across Abuja, Nigeria
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight max-w-4xl mx-auto"
        >
          Professional Laundry &amp; <span className="text-gradient-gold">Dry Cleaning</span> Services
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-white/75 text-base sm:text-lg max-w-2xl mx-auto"
        >
          Fast pickup. Affordable prices. Quality cleaning delivered to your doorstep.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            onClick={() => navigate('pickup')}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-primary font-semibold shadow-gold hover:bg-accent-light active:scale-95 transition-all"
          >
            Schedule Pickup
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => navigate('prices')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/20 active:scale-95 transition-all"
          >
            <ListChecks size={17} />
            View Price List
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto text-white"
        >
          {[
            ['4.9★', 'Customer rating'],
            ['12k+', 'Orders completed'],
            ['24hr', 'Express turnaround'],
          ].map(([stat, label]) => (
            <div key={label}>
              <div className="font-mono font-bold text-2xl sm:text-3xl">{stat}</div>
              <div className="text-xs sm:text-sm text-white/60 mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <svg viewBox="0 0 1440 60" className="relative block w-full text-surface dark:text-surface-dark" fill="currentColor">
        <path d="M0 60L60 51.4C120 43 240 26 360 21.4C480 17 600 26 720 34.3C840 43 960 51 1080 47.1C1200 43 1320 26 1380 17.1L1440 8V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" />
      </svg>
    </section>
  )
}
