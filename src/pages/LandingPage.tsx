import Hero from '../components/Hero'
import WhyChooseUs from '../components/WhyChooseUs'
import HowItWorks from '../components/HowItWorks'
import PromoBanner from '../components/PromoBanner'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Newsletter from '../components/Newsletter'

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <WhyChooseUs />
      <PromoBanner />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Newsletter />
    </div>
  )
}
