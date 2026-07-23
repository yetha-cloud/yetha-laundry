import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  CustomerInfo,
  DeliverySpeed,
  Order,
  PageId,
} from '../types'
import { priceList } from '../data/priceList'
import {
  cartQuantity,
  cartSubtotal,
  cartToLineItems,
  generateOrderNumber,
  qualifiesForFreeDelivery,
  standardDeliveryFee,
} from '../utils/order'
import { deliveryOptions } from '../data/priceList'

const STORAGE_KEY = 'yetha_orders_v1'
const THEME_KEY = 'yetha_theme_v1'

const emptyCustomer: CustomerInfo = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  landmark: '',
  city: '',
  state: 'Abuja, Nigeria',
  pickupDate: '',
  pickupTime: '',
  instructions: '',
}

function seedOrders(): Order[] {
  const names = ['Amina Bello', 'Chinedu Okafor', 'Fatima Sani', 'Tunde Adeyemi', 'Ngozi Eze', 'Ibrahim Musa', 'Blessing Okoro', 'Yusuf Aliyu']
  const statuses: Order['paymentStatus'][] = ['Verified', 'Verified', 'Verified', 'Pending Verification']
  const out: Order[] = []
  const now = Date.now()
  for (let i = 0; i < 18; i++) {
    const item = priceList[Math.floor(Math.random() * priceList.length)]
    const qty = 1 + Math.floor(Math.random() * 6)
    const laundryCost = item.price * qty
    const deliveryFee = standardDeliveryFee(laundryCost)
    const daysAgo = Math.floor(Math.random() * 30)
    out.push({
      orderNumber: `YL-${2026}${(10000 + i * 137) % 90000}`,
      createdAt: new Date(now - daysAgo * 86400000).toISOString(),
      items: [{ id: item.id, name: item.name, qty, price: item.price }],
      totalQuantity: qty,
      laundryCost,
      deliveryFee,
      discount: 0,
      grandTotal: laundryCost + deliveryFee,
      customer: { ...emptyCustomer, fullName: names[i % names.length] },
      deliverySpeed: 'standard',
      paymentStatus: statuses[Math.floor(Math.random() * statuses.length)],
    })
  }
  return out
}

interface AppState {
  page: PageId
  navigate: (p: PageId) => void
  theme: 'light' | 'dark'
  toggleTheme: () => void

  cart: Record<string, number>
  setQty: (id: string, qty: number) => void
  subtotal: number
  totalQuantity: number

  customer: CustomerInfo
  setCustomer: (c: Partial<CustomerInfo>) => void

  deliverySpeed: DeliverySpeed
  setDeliverySpeed: (d: DeliverySpeed) => void
  deliveryFee: number
  freeDelivery: boolean

  discount: number
  grandTotal: number

  receiptFile: { name: string; dataUrl: string } | null
  setReceiptFile: (f: { name: string; dataUrl: string } | null) => void

  currentOrder: Order | null
  submitOrder: () => Order
  orders: Order[]

  searchQuery: string
  setSearchQuery: (s: string) => void
  activeCategory: string
  setActiveCategory: (c: string) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState<PageId>('landing')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [cart, setCart] = useState<Record<string, number>>({})
  const [customer, setCustomerState] = useState<CustomerInfo>(emptyCustomer)
  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>('standard')
  const [receiptFile, setReceiptFile] = useState<{ name: string; dataUrl: string } | null>(null)
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY)
      if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme)
      const savedOrders = localStorage.getItem(STORAGE_KEY)
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders))
      } else {
        const seeded = seedOrders()
        setOrders(seeded)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
      }
    } catch {
      setOrders(seedOrders())
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page])

  const navigate = (p: PageId) => setPage(p)
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  const setQty = (id: string, qty: number) => {
    setCart((prev) => ({ ...prev, [id]: Math.max(0, Math.min(99, qty)) }))
  }

  const setCustomer = (c: Partial<CustomerInfo>) => setCustomerState((prev) => ({ ...prev, ...c }))

  const subtotal = useMemo(() => cartSubtotal(cart, priceList), [cart])
  const totalQuantity = useMemo(() => cartQuantity(cart), [cart])
  const freeDelivery = qualifiesForFreeDelivery(subtotal)

  const deliveryFee = useMemo(() => {
    if (deliverySpeed === 'standard') return standardDeliveryFee(subtotal)
    const opt = deliveryOptions.find((d) => d.id === deliverySpeed)
    return opt ? opt.flatFee : 0
  }, [deliverySpeed, subtotal])

  const discount = 0 // reserved for future promo codes; wired through the UI already
  const grandTotal = subtotal + deliveryFee - discount

  const submitOrder = (): Order => {
    const order: Order = {
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toISOString(),
      items: cartToLineItems(cart, priceList),
      totalQuantity,
      laundryCost: subtotal,
      deliveryFee,
      discount,
      grandTotal,
      customer,
      deliverySpeed,
      paymentStatus: 'Awaiting Verification',
      receiptFileName: receiptFile?.name,
    }
    setCurrentOrder(order)
    setOrders((prev) => {
      const next = [order, ...prev]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* storage unavailable — order still lives in memory for this session */
      }
      return next
    })
    return order
  }

  const value: AppState = {
    page,
    navigate,
    theme,
    toggleTheme,
    cart,
    setQty,
    subtotal,
    totalQuantity,
    customer,
    setCustomer,
    deliverySpeed,
    setDeliverySpeed,
    deliveryFee,
    freeDelivery,
    discount,
    grandTotal,
    receiptFile,
    setReceiptFile,
    currentOrder,
    submitOrder,
    orders,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
