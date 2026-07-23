import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Twitter, Shirt } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Footer() {
  const { navigate } = useApp()
  return (
    <footer className="bg-primary text-white/85">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-xl text-white mb-3">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-white/10">
              <Shirt size={18} />
            </span>
            Yetha Laundry
          </div>
          <p className="text-sm leading-relaxed text-white/65 max-w-xs">
            Fast pickup, honest prices, and quality cleaning — delivered right to your doorstep.
          </p>
          <div className="flex gap-3 mt-5">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media"
                className="grid place-items-center w-9 h-9 rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 text-white/70"><Phone size={15} /> +234 9022675270</li>
            <li className="flex items-center gap-2 text-white/70"><MessageCircle size={15} /> WhatsApp: +234 9022675270</li>
            <li className="flex items-center gap-2 text-white/70"><Mail size={15} /> idowestha@gmail.com</li>
            <li className="flex items-center gap-2 text-white/70"><MapPin size={15} /> Abuja, Nigeria, Nigeria</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {(['prices', 'calculator', 'pickup', 'payment'] as const).map((p) => (
              <li key={p}>
                <button onClick={() => navigate(p)} className="text-white/70 hover:text-accent transition-colors capitalize">
                  {p === 'pickup' ? 'Pickup & Delivery' : p}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Working Hours</h4>
          <p className="text-sm text-white/70">Monday – Saturday</p>
          <p className="text-sm text-white/70 mb-4">8:00 AM – 7:00 PM</p>
          <button
            onClick={() => navigate('pickup')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent text-primary text-sm font-semibold hover:bg-accent-light transition-colors"
          >
            Schedule Pickup
          </button>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-6 flex flex-col sm:flex-row gap-2 items-center justify-between text-xs text-white/50 mx-auto max-w-7xl">
        <span>© {new Date().getFullYear()} Yetha Laundry Services. All rights reserved.</span>
        <button onClick={() => navigate('admin')} className="hover:text-white/80 transition-colors">
          Admin Dashboard
        </button>
      </div>
    </footer>
  )
}
