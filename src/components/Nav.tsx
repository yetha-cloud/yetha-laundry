import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Shirt, Moon, Sun } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PageId } from '../types'

const links: { id: PageId; label: string }[] = [
  { id: 'landing', label: 'Home' },
  { id: 'prices', label: 'Price List' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'pickup', label: 'Pickup & Delivery' },
  { id: 'payment', label: 'Payment' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const { page, navigate, theme, toggleTheme, totalQuantity } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: PageId) => {
    navigate(id)
    setOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-surface-dark/85 backdrop-blur-md shadow-softer'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between h-16 sm:h-20">
        <button
          onClick={() => go('landing')}
          className="flex items-center gap-2 font-display font-bold text-lg sm:text-xl text-primary dark:text-white"
        >
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary text-white shadow-soft">
            <Shirt size={18} strokeWidth={2.4} />
          </span>
          Yetha <span className="text-accent">Laundry</span>
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                page === l.id
                  ? 'text-primary dark:text-accent'
                  : 'text-ink/70 dark:text-ink-dark/70 hover:text-primary dark:hover:text-accent'
              }`}
            >
              {l.label}
              {page === l.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-primary/10 dark:bg-accent/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            className="grid place-items-center w-10 h-10 rounded-full border border-primary/15 dark:border-white/15 text-primary dark:text-accent hover:bg-primary/5 dark:hover:bg-white/5 transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -60 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 60 }}
                transition={{ duration: 0.25 }}
                className="grid place-items-center"
              >
                {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            onClick={() => go('calculator')}
            className="hidden sm:inline-flex relative items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-white text-sm font-semibold shadow-soft hover:bg-primary-dark active:scale-95 transition-all"
          >
            Calculate Order
            {totalQuantity > 0 && (
              <span className="grid place-items-center min-w-[20px] h-5 px-1 rounded-full bg-accent text-primary text-xs font-bold">
                {totalQuantity}
              </span>
            )}
          </button>

          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full border border-primary/15 dark:border-white/15 text-primary dark:text-white"
          >
            <Menu size={19} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-primary/95 backdrop-blur-sm text-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex justify-between items-center px-5 h-16">
              <span className="font-display font-bold text-lg">Yetha Laundry</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="w-10 h-10 grid place-items-center">
                <X size={22} />
              </button>
            </div>
            <motion.div
              className="flex flex-col px-6 pt-6 gap-2"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {links.map((l) => (
                <motion.button
                  key={l.id}
                  variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                  onClick={() => go(l.id)}
                  className={`text-left text-2xl font-display font-semibold py-3 border-b border-white/10 ${
                    page === l.id ? 'text-accent' : 'text-white'
                  }`}
                >
                  {l.label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
