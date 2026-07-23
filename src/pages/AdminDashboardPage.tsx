import { useMemo, useState, ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Package,
  Clock,
  CheckCircle2,
  Wallet,
  Users,
  Search,
  Download,
  Bell,
  Filter,
  ShieldCheck,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatNaira } from '../utils/order'
import BarChart from '../components/charts/BarChart'
import LineChart from '../components/charts/LineChart'
import { priceList } from '../data/priceList'

export default function AdminDashboardPage() {
  const { orders } = useApp()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const stats = useMemo(() => {
    const totalOrders = orders.length
    const pending = orders.filter((o) => o.paymentStatus !== 'Verified').length
    const completed = orders.filter((o) => o.paymentStatus === 'Verified').length
    const todayStr = new Date().toDateString()
    const todaysRevenue = orders
      .filter((o) => new Date(o.createdAt).toDateString() === todayStr)
      .reduce((s, o) => s + o.grandTotal, 0)
    const monthlyRevenue = orders.reduce((s, o) => s + o.grandTotal, 0)
    const customers = new Set(orders.map((o) => o.customer.fullName || o.orderNumber)).size
    return { totalOrders, pending, completed, todaysRevenue, monthlyRevenue, customers }
  }, [orders])

  const dailyOrders = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const counts = days.map((label) => ({ label, value: 0 }))
    orders.forEach((o) => {
      const d = new Date(o.createdAt).getDay()
      const idx = d === 0 ? 6 : d - 1
      counts[idx].value += 1
    })
    return counts
  }, [orders])

  const monthlyRevenueTrend = useMemo(() => {
    const buckets = Array.from({ length: 6 }).map((_, i) => ({ label: `W${i + 1}`, value: 0 }))
    orders.forEach((o) => {
      const daysAgo = Math.floor((Date.now() - new Date(o.createdAt).getTime()) / 86400000)
      const week = Math.min(5, Math.floor(daysAgo / 5))
      buckets[5 - week].value += o.grandTotal
    })
    return buckets
  }, [orders])

  const popularItems = useMemo(() => {
    const counts: Record<string, number> = {}
    orders.forEach((o) => o.items.forEach((i) => (counts[i.name] = (counts[i.name] || 0) + i.qty)))
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([label, value]) => ({ label, value }))
  }, [orders])

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesQuery =
        o.orderNumber.toLowerCase().includes(query.toLowerCase()) ||
        (o.customer.fullName || '').toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === 'All' || o.paymentStatus === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [orders, query, statusFilter])

  const verificationQueue = orders.filter((o) => o.paymentStatus !== 'Verified').slice(0, 6)
  const customerList = useMemo(() => {
    const map = new Map<string, number>()
    orders.forEach((o) => {
      const name = o.customer.fullName || 'Guest'
      map.set(name, (map.get(name) || 0) + o.grandTotal)
    })
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8)
  }, [orders])

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-8 py-14 sm:py-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-3">
          <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary text-white">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl">Business Dashboard</h1>
            <p className="text-xs text-ink/50 dark:text-ink-dark/50">Internal view — UI only, for demonstration</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative grid place-items-center w-10 h-10 rounded-full bg-card dark:bg-card-dark border border-primary/10 dark:border-white/10">
            <Bell size={16} />
            <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-accent" />
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-card dark:bg-card-dark border border-primary/10 dark:border-white/10 text-sm font-medium">
            <Download size={15} /> Export
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-10">
        <StatCard icon={Package} label="Total Orders" value={String(stats.totalOrders)} />
        <StatCard icon={Clock} label="Pending Orders" value={String(stats.pending)} accent />
        <StatCard icon={CheckCircle2} label="Completed Orders" value={String(stats.completed)} />
        <StatCard icon={Wallet} label="Today's Revenue" value={formatNaira(stats.todaysRevenue)} />
        <StatCard icon={Wallet} label="Monthly Revenue" value={formatNaira(stats.monthlyRevenue)} />
        <StatCard icon={Users} label="Customers" value={String(stats.customers)} />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-10">
        <ChartCard title="Daily Orders">
          <BarChart data={dailyOrders} color="#0B3D91" />
        </ChartCard>
        <ChartCard title="Monthly Revenue Trend">
          <LineChart data={monthlyRevenueTrend} color="#F4B400" />
        </ChartCard>
        <ChartCard title="Popular Laundry Items">
          <BarChart data={popularItems} color="#0B3D91" height={200} />
        </ChartCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-10">
        <div className="lg:col-span-2 bg-card dark:bg-card-dark rounded-card p-6 shadow-softer border border-primary/5 dark:border-white/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="font-display font-semibold text-lg">Order History</h2>
            <div className="flex gap-2">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search orders"
                  className="pl-8 pr-3 py-2 rounded-full border border-primary/15 dark:border-white/15 bg-surface dark:bg-white/5 text-xs outline-none focus:border-primary w-40"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-full border border-primary/15 dark:border-white/15 bg-surface dark:bg-white/5 text-xs outline-none"
              >
                <option value="All">All statuses</option>
                <option value="Verified">Verified</option>
                <option value="Pending Verification">Pending</option>
                <option value="Awaiting Verification">Awaiting</option>
              </select>
            </div>
          </div>
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm min-w-[520px]">
              <thead>
                <tr className="text-left text-xs text-ink/40 dark:text-ink-dark/40 border-b border-primary/10 dark:border-white/10">
                  <th className="py-2 px-2 font-medium">Order #</th>
                  <th className="py-2 px-2 font-medium">Customer</th>
                  <th className="py-2 px-2 font-medium">Total</th>
                  <th className="py-2 px-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.slice(0, 10).map((o) => (
                  <tr key={o.orderNumber} className="border-b border-primary/5 dark:border-white/5 last:border-0">
                    <td className="py-3 px-2 font-mono text-xs">{o.orderNumber}</td>
                    <td className="py-3 px-2">{o.customer.fullName || 'Guest'}</td>
                    <td className="py-3 px-2 font-mono">{formatNaira(o.grandTotal)}</td>
                    <td className="py-3 px-2">
                      <StatusPill status={o.paymentStatus} />
                    </td>
                  </tr>
                ))}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-ink/40 dark:text-ink-dark/40 text-xs">
                      No matching orders.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card dark:bg-card-dark rounded-card p-6 shadow-softer border border-primary/5 dark:border-white/5">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck size={17} className="text-primary dark:text-accent" />
            <h2 className="font-display font-semibold text-lg">Payment Verification Queue</h2>
          </div>
          <div className="space-y-3">
            {verificationQueue.map((o) => (
              <div key={o.orderNumber} className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-surface dark:bg-white/5">
                <div>
                  <div className="font-mono text-xs">{o.orderNumber}</div>
                  <div className="text-xs text-ink/45 dark:text-ink-dark/45 mt-0.5">{o.customer.fullName || 'Guest'}</div>
                </div>
                <span className="font-mono text-xs font-semibold text-accent-dark dark:text-accent">{formatNaira(o.grandTotal)}</span>
              </div>
            ))}
            {verificationQueue.length === 0 && (
              <p className="text-xs text-ink/40 dark:text-ink-dark/40 text-center py-6">All caught up — nothing pending.</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-card dark:bg-card-dark rounded-card p-6 shadow-softer border border-primary/5 dark:border-white/5">
          <h2 className="font-display font-semibold text-lg mb-5">Top Customers</h2>
          <div className="space-y-3">
            {customerList.map(([name, total], i) => (
              <div key={name} className="flex items-center gap-3">
                <div className="grid place-items-center w-8 h-8 rounded-full bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent text-xs font-display font-semibold shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 text-sm">{name}</div>
                <div className="font-mono text-sm font-semibold">{formatNaira(total)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card dark:bg-card-dark rounded-card p-6 shadow-softer border border-primary/5 dark:border-white/5">
          <h2 className="font-display font-semibold text-lg mb-5">Recent Orders</h2>
          <div className="space-y-3">
            {orders.slice(0, 6).map((o) => (
              <div key={o.orderNumber} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{o.customer.fullName || 'Guest'}</div>
                  <div className="text-xs text-ink/45 dark:text-ink-dark/45 font-mono">{o.orderNumber}</div>
                </div>
                <StatusPill status={o.paymentStatus} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, accent }: { icon: any; label: string; value: string; accent?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card dark:bg-card-dark rounded-card p-5 shadow-softer border border-primary/5 dark:border-white/5"
    >
      <div className={`grid place-items-center w-9 h-9 rounded-xl mb-3 ${accent ? 'bg-accent/15 text-accent-dark dark:text-accent' : 'bg-primary/8 dark:bg-white/5 text-primary dark:text-accent'}`}>
        <Icon size={16} />
      </div>
      <div className="font-mono font-bold text-lg leading-tight">{value}</div>
      <div className="text-[11px] text-ink/45 dark:text-ink-dark/45 mt-1">{label}</div>
    </motion.div>
  )
}

function ChartCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-card dark:bg-card-dark rounded-card p-5 shadow-softer border border-primary/5 dark:border-white/5">
      <h3 className="font-display font-semibold text-sm mb-4">{title}</h3>
      {children}
    </div>
  )
}

function StatusPill({ status }: { status: string }) {
  const styles =
    status === 'Verified'
      ? 'bg-green-500/10 text-green-600 dark:text-green-400'
      : 'bg-accent/15 text-accent-dark dark:text-accent'
  return <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${styles}`}>{status}</span>
}
