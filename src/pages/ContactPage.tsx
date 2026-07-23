import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-8 py-14 sm:py-20">
      <div className="text-center max-w-xl mx-auto mb-14">
        <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">Contact</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">We&rsquo;d love to hear from you</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-5">
          {[
            { icon: Phone, label: 'Phone Number', value: '+234 9022675270', href: 'tel:+2349022675270' },
            { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/2349022675270' },
            { icon: Mail, label: 'Email', value: 'idowestha@gmail.com', href: 'mailto:idowestha@gmail.com' },
            { icon: MapPin, label: 'Business Address', value: 'Abuja, Nigeria, Nigeria' },
          ].map((c) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 bg-card dark:bg-card-dark rounded-card p-5 shadow-softer border border-primary/5 dark:border-white/5"
            >
              <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary/8 dark:bg-accent/10 text-primary dark:text-accent shrink-0">
                <c.icon size={19} />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-ink/45 dark:text-ink-dark/45">{c.label}</div>
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="font-medium hover:text-primary dark:hover:text-accent transition-colors">
                    {c.value}
                  </a>
                ) : (
                  <div className="font-medium">{c.value}</div>
                )}
              </div>
            </motion.div>
          ))}

          <div className="flex items-center gap-4 bg-card dark:bg-card-dark rounded-card p-5 shadow-softer border border-primary/5 dark:border-white/5">
            <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary/8 dark:bg-accent/10 text-primary dark:text-accent shrink-0">
              <Clock size={19} />
            </div>
            <div>
              <div className="text-xs text-ink/45 dark:text-ink-dark/45">Working Hours</div>
              <div className="font-medium">Monday – Saturday, 8:00 AM – 7:00 PM</div>
            </div>
          </div>

          <div className="rounded-card overflow-hidden border border-primary/5 dark:border-white/5 shadow-softer h-56 relative">
            <div className="absolute inset-0 bg-primary/5 dark:bg-white/5 grid place-items-center text-ink/30 dark:text-ink-dark/30 text-sm">
              <div className="text-center">
                <MapPin className="mx-auto mb-2" size={22} />
                Google Map placeholder — Abuja, Nigeria
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card dark:bg-card-dark rounded-card p-7 shadow-soft border border-primary/5 dark:border-white/5">
          <h2 className="font-display font-semibold text-lg mb-5">Send us a message</h2>
          {sent ? (
            <div className="py-16 text-center text-sm text-ink/60 dark:text-ink-dark/60">
              <Send className="mx-auto mb-3 text-primary dark:text-accent" size={26} />
              Thanks for reaching out — we&rsquo;ll get back to you shortly.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="space-y-4"
            >
              <input required placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/15 bg-surface dark:bg-white/5 text-sm outline-none focus:border-primary" />
              <input required type="email" placeholder="Email address" className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/15 bg-surface dark:bg-white/5 text-sm outline-none focus:border-primary" />
              <textarea required rows={4} placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/15 bg-surface dark:bg-white/5 text-sm outline-none focus:border-primary resize-none" />
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-semibold shadow-soft hover:bg-primary-dark active:scale-95 transition-all">
                Send Message
                <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
