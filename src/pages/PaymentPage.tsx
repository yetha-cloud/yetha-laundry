import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Landmark,
  Copy,
  Check,
  UploadCloud,
  FileText,
  QrCode,
  Info,
  ArrowRight,
  MapPin,
  Truck,
  Clock,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatNaira } from '../utils/order'
import { deliveryOptions } from '../data/priceList'

const bank = {
  bankName: 'Access Bank',
  accountName: 'Yetha Laundry Services',
  accountNumber: '0123456789',
}

export default function PaymentPage() {
  const { subtotal, deliveryFee, discount, grandTotal, receiptFile, setReceiptFile, submitOrder, navigate, totalQuantity, customer, deliverySpeed, cart } =
    useApp()
  const [copied, setCopied] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const speed = deliveryOptions.find((d) => d.id === deliverySpeed)!

  const copyAccount = () => {
    navigator.clipboard?.writeText(bank.accountNumber).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleFile = (file: File | null) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setReceiptFile({ name: file.name, dataUrl: String(reader.result) })
    }
    reader.readAsDataURL(file)
  }

  const canSubmit = totalQuantity > 0 && !!receiptFile

  const handleSubmit = () => {
    if (!canSubmit) return
    setSubmitting(true)
    setTimeout(() => {
      submitOrder()
      setSubmitting(false)
      navigate('confirmation')
    }, 900)
  }

  if (totalQuantity === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display font-bold text-2xl mb-3">Nothing to pay for yet</h1>
        <p className="text-sm text-ink/60 dark:text-ink-dark/60 mb-8">Build your order in the calculator first.</p>
        <button onClick={() => navigate('calculator')} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold shadow-soft">
          Go to Calculator <ArrowRight size={16} />
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-8 py-14 sm:py-20">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-accent-dark dark:text-accent font-semibold text-sm tracking-wide uppercase">Payment</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3">Pay by bank transfer</h1>
        <p className="text-sm text-ink/60 dark:text-ink-dark/60 mt-3">
          Transfer the total below, then upload your receipt so we can verify it.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="bg-card dark:bg-card-dark rounded-card p-6 shadow-softer border border-primary/5 dark:border-white/5">
            <h2 className="font-display font-semibold text-lg mb-4">Cost Breakdown</h2>
            <div className="space-y-2.5 text-sm">
              <Row label="Laundry Cost" value={formatNaira(subtotal)} />
              <Row label="Delivery Cost" value={deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)} />
              <Row label="Discount" value={discount === 0 ? '—' : `- ${formatNaira(discount)}`} />
              <div className="flex justify-between items-center pt-3 border-t border-dashed border-primary/15 dark:border-white/15">
                <span className="font-display font-bold">Total Amount</span>
                <span className="font-mono font-bold text-xl text-primary dark:text-accent">{formatNaira(grandTotal)}</span>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-card p-6 bg-gradient-to-br from-primary to-primary-dark text-white shadow-soft">
            <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none" />
            <div className="relative flex items-center gap-2 mb-5">
              <Landmark size={18} className="text-accent" />
              <h2 className="font-display font-semibold text-lg">Bank Details</h2>
            </div>
            <div className="relative grid gap-4">
              <div>
                <div className="text-xs text-white/60 uppercase tracking-wide">Bank Name</div>
                <div className="font-medium mt-0.5">{bank.bankName}</div>
              </div>
              <div>
                <div className="text-xs text-white/60 uppercase tracking-wide">Account Name</div>
                <div className="font-medium mt-0.5">{bank.accountName}</div>
              </div>
              <div>
                <div className="text-xs text-white/60 uppercase tracking-wide">Account Number</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="font-mono font-bold text-lg tracking-wider">{bank.accountNumber}</span>
                  <button
                    onClick={copyAccount}
                    aria-label="Copy account number"
                    className="grid place-items-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            </div>
            <div className="relative mt-6 flex items-center gap-4 pt-5 border-t border-white/15">
              <div className="grid place-items-center w-16 h-16 rounded-xl bg-white/10 border border-dashed border-white/25 shrink-0">
                <QrCode size={28} className="text-white/50" />
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Scan to transfer via your banking app (QR code provided at pickup / on request).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 px-5 py-4 rounded-card bg-accent/10 text-accent-dark dark:text-accent text-sm">
            <Info size={17} className="shrink-0 mt-0.5" />
            <p>
              <strong>Important Notice:</strong> After making payment, upload your payment receipt or screenshot below.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg mb-3">Payment Upload</h2>
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragOver(true)
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragOver(false)
                handleFile(e.dataTransfer.files?.[0] ?? null)
              }}
              onClick={() => fileRef.current?.click()}
              className={`cursor-pointer rounded-card border-2 border-dashed p-8 text-center transition-colors ${
                dragOver ? 'border-primary bg-primary/5' : 'border-primary/20 dark:border-white/20 bg-card dark:bg-card-dark'
              }`}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
              />
              <UploadCloud size={26} className="mx-auto text-primary dark:text-accent mb-3" />
              <p className="text-sm font-medium">Click to upload or drag & drop</p>
              <p className="text-xs text-ink/45 dark:text-ink-dark/45 mt-1">JPG, PNG or PDF</p>
            </div>

            {receiptFile && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-4 bg-card dark:bg-card-dark rounded-card p-4 border border-primary/10 dark:border-white/10"
              >
                {receiptFile.dataUrl.startsWith('data:image') ? (
                  <img src={receiptFile.dataUrl} alt="Receipt preview" className="w-16 h-16 object-cover rounded-xl border border-primary/10" />
                ) : (
                  <div className="grid place-items-center w-16 h-16 rounded-xl bg-primary/8 dark:bg-accent/10 text-primary dark:text-accent">
                    <FileText size={22} />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{receiptFile.name}</div>
                  <div className="text-xs text-green-600 dark:text-green-400 mt-0.5">Ready to submit</div>
                </div>
                <button onClick={() => setReceiptFile(null)} className="text-xs text-ink/40 hover:text-red-500 shrink-0">
                  Remove
                </button>
              </motion.div>
            )}
          </div>
        </div>

        <div className="lg:sticky lg:top-28">
          <div
            className="ticket bg-card dark:bg-card-dark rounded-card p-6 shadow-soft border border-primary/5 dark:border-white/5"
            style={{ ['--tear-top' as any]: '182px' }}
          >
            <span className="ticket-notch-l" />
            <span className="ticket-notch-r" />
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-lg">Order Summary</h2>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-accent/15 text-accent-dark dark:text-accent font-semibold">
                Awaiting Verification
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <Row label="Laundry Items" value={String(Object.values(cart).filter((q) => q > 0).length)} />
              <Row label="Total Quantity" value={String(totalQuantity)} />
              <Row label="Laundry Cost" value={formatNaira(subtotal)} />
              <Row label="Delivery Fee" value={deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)} />
              <Row label="Discount" value={discount === 0 ? '—' : formatNaira(discount)} />
            </div>

            <div className="pt-8 mt-2 space-y-3 text-sm">
              <div className="flex items-start gap-2 text-ink/70 dark:text-ink-dark/70">
                <MapPin size={14} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
                <span>{customer.address || 'Pickup address'}{customer.city ? `, ${customer.city}` : ''}</span>
              </div>
              <div className="flex items-center gap-2 text-ink/70 dark:text-ink-dark/70">
                <Truck size={14} className="shrink-0 text-primary dark:text-accent" />
                <span>{speed.name} · {speed.eta}</span>
              </div>
              <div className="flex items-center gap-2 text-ink/70 dark:text-ink-dark/70">
                <Clock size={14} className="shrink-0 text-primary dark:text-accent" />
                <span>{customer.pickupDate || 'Pickup date'} {customer.pickupTime && `at ${customer.pickupTime}`}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t-2 border-primary/10 dark:border-white/10">
              <span className="font-display font-bold">Grand Total</span>
              <span className="font-mono font-bold text-xl text-primary dark:text-accent">{formatNaira(grandTotal)}</span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-primary text-white font-semibold shadow-soft hover:bg-primary-dark disabled:opacity-40 disabled:pointer-events-none active:scale-95 transition-all"
          >
            {submitting ? 'Submitting Order…' : 'Submit Order'}
            {!submitting && <ArrowRight size={17} />}
          </button>
          {!receiptFile && (
            <p className="text-center text-xs text-ink/40 dark:text-ink-dark/40 mt-3">
              Upload your payment receipt to enable submission.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-ink/65 dark:text-ink-dark/65">
      <span>{label}</span>
      <span className="font-mono font-medium text-ink dark:text-ink-dark">{value}</span>
    </div>
  )
}
