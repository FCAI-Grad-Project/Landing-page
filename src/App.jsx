import Navbar from './components/Navbar'
import ScrollDots from './components/ScrollDots'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import HowItWorksSection from './components/HowItWorksSection'
import BenefitsSection from './components/BenefitsSection'
import EverythingSection from './components/EverythingSection'
import CTASection from './components/CTASection'

export default function App() {
  return (
    <>
      <Navbar />
      <ScrollDots />
      <HeroSection />
      <EverythingSection />
      <FeaturesSection />
      <HowItWorksSection />
      <BenefitsSection />
      <CTASection />
    </>
  )
}
