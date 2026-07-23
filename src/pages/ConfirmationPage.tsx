import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Copy, Check, MessageCircle, Home, MapPin } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatNaira } from '../utils/order'

function addDays(dateStr: string, days: number) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  d.setDate(d.getDate() + days)
  return d.toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' })
}

const speedDays: Record<string, number> = { standard: 3, express: 1, premium: 0 }

export default function ConfirmationPage() {
  const { currentOrder, navigate } = useApp()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!currentOrder) navigate('landing')
  }, [currentOrder])

  if (!currentOrder) return null

  const copyOrder = () => {
    navigator.clipboard?.writeText(currentOrder.orderNumber).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const days = speedDays[currentOrder.deliverySpeed] ?? 3

  return (
    <div className="mx-auto max-w-2xl px-6 sm:px-8 py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative mx-auto w-24 h-24 mb-8"
      >
        <span className="absolute inset-0 rounded-full bg-green-400/30 animate-pulse-ring" />
        <span className="absolute inset-0 rounded-full bg-green-400/30 animate-pulse-ring" style={{ animationDelay: '0.6s' }} />
        <div className="relative grid place-items-center w-24 h-24 rounded-full bg-green-500 text-white shadow-soft">
          <CheckCircle2 size={44} strokeWidth={1.8} />
        </div>
      </motion.div>

      <div className="text-center mb-10">
        <h1 className="font-display font-bold text-3xl sm:text-4xl">Thank You!</h1>
        <p className="text-ink/60 dark:text-ink-dark/60 mt-2">Your order has been submitted successfully.</p>
      </div>

      <div
        className="ticket bg-card dark:bg-card-dark rounded-card p-7 shadow-soft border border-primary/5 dark:border-white/5"
        style={{ ['--tear-top' as any]: '148px' }}
      >
        <span className="ticket-notch-l" />
        <span className="ticket-notch-r" />
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wide text-ink/45 dark:text-ink-dark/45">Order Number</span>
          <button onClick={copyOrder} className="flex items-center gap-1.5 text-xs text-primary dark:text-accent font-medium">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="font-mono font-bold text-2xl sm:text-3xl tracking-wide mt-1 mb-6">{currentOrder.orderNumber}</div>

        <div className="pt-6 grid grid-cols-2 gap-y-5 gap-x-4 text-sm">
          <div>
            <div className="text-xs text-ink/45 dark:text-ink-dark/45">Estimated Pickup</div>
            <div className="font-medium mt-0.5">{currentOrder.customer.pickupDate ? new Date(currentOrder.customer.pickupDate).toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' }) : '—'} {currentOrder.customer.pickupTime && `· ${currentOrder.customer.pickupTime}`}</div>
          </div>
          <div>
            <div className="text-xs text-ink/45 dark:text-ink-dark/45">Estimated Delivery</div>
            <div className="font-medium mt-0.5">{addDays(currentOrder.customer.pickupDate, days)}</div>
          </div>
          <div>
            <div className="text-xs text-ink/45 dark:text-ink-dark/45">Grand Total</div>
            <div className="font-mono font-semibold mt-0.5">{formatNaira(currentOrder.grandTotal)}</div>
          </div>
          <div>
            <div className="text-xs text-ink/45 dark:text-ink-dark/45">Payment Status</div>
            <div className="mt-0.5">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent/15 text-accent-dark dark:text-accent text-xs font-semibold">
                Pending Verification
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 mt-6 pt-5 border-t border-dashed border-primary/15 dark:border-white/15 text-sm text-ink/65 dark:text-ink-dark/65">
          <MapPin size={15} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
          <span>{currentOrder.customer.address}, {currentOrder.customer.city}, {currentOrder.customer.state}</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mt-8">
        <button
          onClick={() => navigate('contact')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-dark active:scale-95 transition-all"
        >
          Track Order
        </button>
        <a
          href="https://wa.me/2348012345678"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-green-500 text-white text-sm font-semibold hover:bg-green-600 active:scale-95 transition-all"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
        <button
          onClick={() => navigate('landing')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-card dark:bg-card-dark border border-primary/15 dark:border-white/15 text-sm font-semibold hover:bg-primary/5 active:scale-95 transition-all"
        >
          <Home size={16} /> Return Home
        </button>
      </div>
    </div>
  )
}
