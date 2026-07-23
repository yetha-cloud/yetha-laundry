import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, ArrowRight, ShoppingBasket } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { priceList, categories } from '../data/priceList'
import { formatNaira, standardDeliveryFee, qualifiesForFreeDelivery } from '../utils/order'

export default function CalculatorPage() {
  const { cart, setQty, subtotal, totalQuantity, navigate } = useApp()

  const grouped = useMemo(() => {
    return categories.map((cat) => ({
      cat,
      items: priceList.filter((i) => i.category === cat),
    }))
  }, [])

  const estDeliveryFee = standardDeliveryFee(subtotal)
  const free = qualifiesForFreeDelivery(subtotal)

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8 py-14 sm:py-20">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">Laundry Calculator</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">Build your order</h1>
        <p className="text-sm text-ink/60 dark:text-ink-dark/60 mt-3">
          Adjust quantities below — your total updates instantly as you go.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        <div className="space-y-10">
          {grouped.map(({ cat, items }) => (
            <div key={cat}>
              <h2 className="font-display font-semibold text-xl mb-4">{cat}</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {items.map((item) => {
                  const qty = cart[item.id] || 0
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 rounded-card p-4 border transition-colors ${
                        qty > 0
                          ? 'bg-primary/5 dark:bg-accent/5 border-primary/20 dark:border-accent/20'
                          : 'bg-card dark:bg-card-dark border-primary/5 dark:border-white/5'
                      }`}
                    >
                      <div className="grid place-items-center w-10 h-10 rounded-xl bg-white dark:bg-white/5 text-xl shrink-0 shadow-sm">
                        {item.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{item.name}</div>
                        <div className="font-mono text-xs text-ink/50 dark:text-ink-dark/50">{formatNaira(item.price)}</div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          aria-label={`Decrease ${item.name}`}
                          onClick={() => setQty(item.id, qty - 1)}
                          disabled={qty === 0}
                          className="grid place-items-center w-8 h-8 rounded-full bg-white dark:bg-white/10 border border-primary/15 dark:border-white/15 text-primary dark:text-white disabled:opacity-30 hover:bg-primary/5 active:scale-90 transition-all"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-7 text-center font-mono font-semibold text-sm">{qty}</span>
                        <button
                          aria-label={`Increase ${item.name}`}
                          onClick={() => setQty(item.id, qty + 1)}
                          className="grid place-items-center w-8 h-8 rounded-full bg-primary text-white hover:bg-primary-dark active:scale-90 transition-all"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-28">
          <div className="bg-card dark:bg-card-dark rounded-card p-6 shadow-soft border border-primary/5 dark:border-white/5">
            <div className="flex items-center gap-2 mb-5">
              <ShoppingBasket size={18} className="text-primary dark:text-accent" />
              <h3 className="font-display font-semibold text-lg">Order Summary</h3>
            </div>

            {totalQuantity === 0 ? (
              <p className="text-sm text-ink/50 dark:text-ink-dark/50 py-6 text-center">
                Your basket is empty. Add items to see your total.
              </p>
            ) : (
              <div className="space-y-2.5 text-sm mb-5 max-h-56 overflow-y-auto pr-1">
                {priceList
                  .filter((i) => (cart[i.id] || 0) > 0)
                  .map((i) => (
                    <div key={i.id} className="flex justify-between text-ink/70 dark:text-ink-dark/70">
                      <span>{i.name} × {cart[i.id]}</span>
                      <span className="font-mono">{formatNaira(i.price * cart[i.id])}</span>
                    </div>
                  ))}
              </div>
            )}

            <div className="border-t border-dashed border-primary/15 dark:border-white/15 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-ink/60 dark:text-ink-dark/60">
                <span>Items</span>
                <span className="font-mono">{totalQuantity}</span>
              </div>
              <div className="flex justify-between text-ink/60 dark:text-ink-dark/60">
                <span>Subtotal</span>
                <span className="font-mono">{formatNaira(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink/60 dark:text-ink-dark/60">
                <span>Est. Delivery (standard)</span>
                <span className="font-mono">{free ? 'FREE' : formatNaira(estDeliveryFee)}</span>
              </div>
              <div className="flex justify-between font-display font-bold text-base pt-2 border-t border-primary/10 dark:border-white/10">
                <span>Grand Total</span>
                <span className="font-mono text-primary dark:text-accent">{formatNaira(subtotal + (free ? 0 : estDeliveryFee))}</span>
              </div>
            </div>

            <AnimatePresence>
              {free && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 px-4 py-3 rounded-xl bg-accent/15 text-accent-dark dark:text-accent text-xs font-medium text-center"
                >
                  🎉 Congratulations! You qualify for FREE delivery.
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => navigate('pickup')}
              disabled={totalQuantity === 0}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-semibold shadow-soft hover:bg-primary-dark disabled:opacity-40 disabled:pointer-events-none active:scale-95 transition-all"
            >
              Continue to Pickup Details
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
