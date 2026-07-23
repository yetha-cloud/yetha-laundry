import { useState, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Truck, Zap, Rocket, Check, PartyPopper } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { deliveryOptions, nigerianStates } from '../data/priceList'
import { formatNaira, standardDeliveryFee, qualifiesForFreeDelivery } from '../utils/order'
import { DeliverySpeed } from '../types'

const speedIcons: Record<DeliverySpeed, typeof Truck> = {
  standard: Truck,
  express: Zap,
  premium: Rocket,
}

export default function PickupDeliveryPage() {
  const { customer, setCustomer, deliverySpeed, setDeliverySpeed, subtotal, totalQuantity, navigate } = useApp()
  const [touched, setTouched] = useState(false)
  const free = qualifiesForFreeDelivery(subtotal)

  const requiredFilled =
    customer.fullName.trim() &&
    customer.phone.trim() &&
    customer.address.trim() &&
    customer.city.trim() &&
    customer.pickupDate &&
    customer.pickupTime

  const handleContinue = () => {
    setTouched(true)
    if (requiredFilled) navigate('payment')
  }

  if (totalQuantity === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display font-bold text-2xl mb-3">Your basket is empty</h1>
        <p className="text-sm text-ink/60 dark:text-ink-dark/60 mb-8">
          Add a few items in the calculator before scheduling a pickup.
        </p>
        <button
          onClick={() => navigate('calculator')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold shadow-soft"
        >
          Go to Calculator <ArrowRight size={16} />
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-6 sm:px-8 py-14 sm:py-20">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">Pickup &amp; Delivery</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">When and where should we come?</h1>
      </div>

      <div className="grid gap-10">
        <section className="bg-card dark:bg-card-dark rounded-card p-6 sm:p-8 shadow-softer border border-primary/5 dark:border-white/5">
          <h2 className="font-display font-semibold text-lg mb-5">Customer Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Full Name" required error={touched && !customer.fullName.trim()}>
              <input value={customer.fullName} onChange={(e) => setCustomer({ fullName: e.target.value })} className={inputClass} placeholder="e.g. Amina Bello" />
            </Field>
            <Field label="Phone Number" required error={touched && !customer.phone.trim()}>
              <input value={customer.phone} onChange={(e) => setCustomer({ phone: e.target.value })} className={inputClass} placeholder="080X XXX XXXX" />
            </Field>
            <Field label="Email (optional)">
              <input type="email" value={customer.email} onChange={(e) => setCustomer({ email: e.target.value })} className={inputClass} placeholder="you@example.com" />
            </Field>
            <Field label="Landmark">
              <input value={customer.landmark} onChange={(e) => setCustomer({ landmark: e.target.value })} className={inputClass} placeholder="e.g. Near City Mall" />
            </Field>
            <Field label="Pickup Address" required error={touched && !customer.address.trim()} full>
              <input value={customer.address} onChange={(e) => setCustomer({ address: e.target.value })} className={inputClass} placeholder="Street, house number" />
            </Field>
            <Field label="City" required error={touched && !customer.city.trim()}>
              <input value={customer.city} onChange={(e) => setCustomer({ city: e.target.value })} className={inputClass} placeholder="e.g. Abuja, Nigeria" />
            </Field>
            <Field label="State">
              <select value={customer.state} onChange={(e) => setCustomer({ state: e.target.value })} className={inputClass}>
                {nigerianStates.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Preferred Pickup Date" required error={touched && !customer.pickupDate}>
              <input type="date" value={customer.pickupDate} onChange={(e) => setCustomer({ pickupDate: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Preferred Pickup Time" required error={touched && !customer.pickupTime}>
              <input type="time" value={customer.pickupTime} onChange={(e) => setCustomer({ pickupTime: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Special Instructions" full>
              <textarea
                value={customer.instructions}
                onChange={(e) => setCustomer({ instructions: e.target.value })}
                rows={4}
                className={inputClass + ' resize-none'}
                placeholder="Please call before arrival."
              />
            </Field>
          </div>
        </section>

        <section>
          <h2 className="font-display font-semibold text-lg mb-5">Delivery Options</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {deliveryOptions.map((opt) => {
              const Icon = speedIcons[opt.id]
              const active = deliverySpeed === opt.id
              const showsDiscount = opt.id === 'standard'
              return (
                <button
                  key={opt.id}
                  onClick={() => setDeliverySpeed(opt.id)}
                  className={`text-left relative rounded-card p-6 border-2 transition-all ${
                    active
                      ? 'border-primary bg-primary/5 dark:bg-accent/5 shadow-soft'
                      : 'border-primary/10 dark:border-white/10 bg-card dark:bg-card-dark hover:border-primary/30'
                  }`}
                >
                  {active && (
                    <span className="absolute top-4 right-4 grid place-items-center w-6 h-6 rounded-full bg-primary text-white">
                      <Check size={13} />
                    </span>
                  )}
                  <div className="grid place-items-center w-11 h-11 rounded-2xl bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent mb-4">
                    <Icon size={19} />
                  </div>
                  <h3 className="font-display font-semibold">{opt.name}</h3>
                  <p className="text-xs text-ink/50 dark:text-ink-dark/50 mt-1">{opt.eta}</p>
                  <p className="text-xs text-ink/50 dark:text-ink-dark/50 mt-2 leading-relaxed">{opt.description}</p>
                  <div className="mt-4 font-mono font-bold text-primary dark:text-accent">
                    {showsDiscount
                      ? free
                        ? 'FREE'
                        : `from ${formatNaira(standardDeliveryFee(subtotal))}`
                      : formatNaira(opt.flatFee)}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="mt-5 grid sm:grid-cols-4 gap-3 text-xs text-ink/55 dark:text-ink-dark/55">
            {[
              ['Below ₦5,000', '₦2,000 delivery'],
              ['₦5,000 – ₦9,999', '₦1,500 delivery'],
              ['₦10,000 – ₦19,999', '₦1,000 delivery'],
              ['₦20,000+', 'FREE delivery'],
            ].map(([tier, fee]) => (
              <div key={tier} className="bg-card dark:bg-card-dark rounded-xl px-4 py-3 border border-primary/5 dark:border-white/5">
                <div className="font-medium text-ink/70 dark:text-ink-dark/70">{tier}</div>
                <div className="font-mono mt-0.5">{fee}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-ink/40 dark:text-ink-dark/40 mt-3">
            Volume discounts apply to Standard Delivery. Express and Premium Express are flat-rate speed upgrades.
          </p>

          <AnimatePresence>
            {free && deliverySpeed === 'standard' && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                className="mt-5 relative overflow-hidden flex items-center gap-3 px-5 py-4 rounded-card bg-accent/15 text-accent-dark dark:text-accent"
              >
                <PartyPopper size={20} className="shrink-0" />
                <span className="text-sm font-medium">Congratulations! You qualify for FREE delivery.</span>
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute top-0 w-1.5 h-3 rounded-sm animate-confetti"
                    style={{
                      left: `${8 + i * 9}%`,
                      background: i % 2 === 0 ? '#0B3D91' : '#F4B400',
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <div className="flex justify-end">
          <button
            onClick={handleContinue}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-semibold shadow-soft hover:bg-primary-dark active:scale-95 transition-all"
          >
            Continue to Payment
            <ArrowRight size={16} />
          </button>
        </div>
        {touched && !requiredFilled && (
          <p className="text-right text-xs text-red-500 -mt-6">Please fill in all required fields marked above.</p>
        )}
      </div>
    </div>
  )
}

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/15 bg-surface dark:bg-white/5 text-sm outline-none focus:border-primary transition-colors'

function Field({
  label,
  children,
  required,
  error,
  full,
}: {
  label: string
  children: ReactNode
  required?: boolean
  error?: boolean
  full?: boolean
}) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="block text-xs font-medium text-ink/60 dark:text-ink-dark/60 mb-1.5">
        {label} {required && <span className="text-accent-dark dark:text-accent">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-red-500 mt-1">This field is required.</p>}
    </div>
  )
}
