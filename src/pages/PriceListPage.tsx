import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Calculator, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { priceList, categories } from '../data/priceList'
import { formatNaira } from '../utils/order'

export default function PriceListPage() {
  const { searchQuery, setSearchQuery, activeCategory, setActiveCategory, navigate } = useApp()

  const filtered = useMemo(() => {
    return priceList.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, activeCategory])

  const grouped = useMemo(() => {
    const map = new Map<string, typeof priceList>()
    filtered.forEach((item) => {
      const list = map.get(item.category) || []
      list.push(item)
      map.set(item.category, list)
    })
    return Array.from(map.entries())
  }, [filtered])

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8 py-14 sm:py-20">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">Price List</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">Simple, itemised pricing</h1>
        <p className="text-sm text-ink/60 dark:text-ink-dark/60 mt-3">
          Every price below is per item. Head to the calculator to build your full order and see your total instantly.
        </p>
      </div>

      <div className="sticky top-16 sm:top-20 z-30 bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-md py-4 -mx-6 px-6 sm:-mx-8 sm:px-8 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for an item, e.g. Agbada"
              className="w-full pl-11 pr-9 py-3 rounded-full border border-primary/15 dark:border-white/15 bg-card dark:bg-card-dark text-sm outline-none focus:border-primary"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink">
                <X size={15} />
              </button>
            )}
          </div>
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-softer'
                  : 'bg-card dark:bg-card-dark text-ink/60 dark:text-ink-dark/60 border border-primary/10 dark:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {grouped.length === 0 ? (
        <div className="text-center py-20 text-ink/50 dark:text-ink-dark/50">
          No items match &ldquo;{searchQuery}&rdquo;. Try a different search.
        </div>
      ) : (
        <div className="space-y-12">
          {grouped.map(([cat, items]) => (
            <div key={cat}>
              <h2 className="font-display font-semibold text-xl mb-4">{cat}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}
                    className="flex items-center gap-4 bg-card dark:bg-card-dark rounded-card p-5 shadow-softer border border-primary/5 dark:border-white/5 hover:shadow-soft hover:-translate-y-0.5 transition-all"
                  >
                    <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary/8 dark:bg-accent/10 text-2xl shrink-0">
                      {item.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{item.name}</div>
                      <div className="font-mono font-semibold text-primary dark:text-accent text-sm mt-0.5">
                        {formatNaira(item.price)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-16 text-center">
        <button
          onClick={() => navigate('calculator')}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-semibold shadow-soft hover:bg-primary-dark active:scale-95 transition-all"
        >
          <Calculator size={17} />
          Calculate My Order
        </button>
      </div>
    </div>
  )
}
