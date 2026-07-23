import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Amina Bello',
    role: 'Regular customer, Abuja, Nigeria',
    quote: 'Pickup was on time and my agbada came back looking brand new. The calculator made it so easy to know the price upfront.',
    rating: 5,
  },
  {
    name: 'Chinedu Okafor',
    role: 'Busy professional',
    quote: 'I love that I never have to leave my house. Same-day express saved me before a big meeting.',
    rating: 5,
  },
  {
    name: 'Fatima Sani',
    role: 'Mother of three',
    quote: 'Affordable and reliable. The free delivery on bigger orders is a great touch for family laundry.',
    rating: 4,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 px-6 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">Customer Reviews</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3">Loved by clothes and their owners</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative bg-card dark:bg-card-dark rounded-card p-7 shadow-softer border border-primary/5 dark:border-white/5"
            >
              <Quote className="absolute top-6 right-6 text-primary/8 dark:text-white/10" size={38} />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={15}
                    className={idx < r.rating ? 'fill-accent text-accent' : 'text-primary/15 dark:text-white/15'}
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-ink/75 dark:text-ink-dark/75 mb-6">&ldquo;{r.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="grid place-items-center w-10 h-10 rounded-full bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent font-display font-semibold text-sm">
                  {r.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-ink/50 dark:text-ink-dark/50">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
