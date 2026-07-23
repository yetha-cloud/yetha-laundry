import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from './context/AppContext'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import LoadingScreen from './components/LoadingScreen'
import LandingPage from './pages/LandingPage'
import PriceListPage from './pages/PriceListPage'
import CalculatorPage from './pages/CalculatorPage'
import PickupDeliveryPage from './pages/PickupDeliveryPage'
import PaymentPage from './pages/PaymentPage'
import ConfirmationPage from './pages/ConfirmationPage'
import ContactPage from './pages/ContactPage'
import AdminDashboardPage from './pages/AdminDashboardPage'

export default function App() {
  const { page } = useApp()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  const pages: Record<string, JSX.Element> = {
    landing: <LandingPage />,
    prices: <PriceListPage />,
    calculator: <CalculatorPage />,
    pickup: <PickupDeliveryPage />,
    payment: <PaymentPage />,
    confirmation: <ConfirmationPage />,
    contact: <ContactPage />,
    admin: <AdminDashboardPage />,
  }

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      {!loading && (
        <div className="min-h-screen flex flex-col">
          <Nav />
          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {pages[page]}
              </motion.div>
            </AnimatePresence>
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      )}
    </>
  )
}
