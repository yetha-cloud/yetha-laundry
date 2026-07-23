import { motion } from 'framer-motion'
import { Shirt } from 'lucide-react'

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-primary"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center gap-4">
        <motion.span
          className="grid place-items-center w-16 h-16 rounded-2xl bg-white/10 text-accent"
          animate={{ rotate: [0, -12, 12, -8, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Shirt size={30} />
        </motion.span>
        <div className="font-display font-bold text-white text-lg tracking-wide">Yetha Laundry</div>
        <div className="h-1 w-40 rounded-full bg-white/15 overflow-hidden">
          <motion.div
            className="h-full bg-accent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
