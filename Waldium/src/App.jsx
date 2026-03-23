import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HeroVisualExact from './components/HeroVisualExact'
import LogoMarquee from './components/LogoMarquee'
import BreakdownSection from './components/BreakdownSection'
import PublishingSection from './components/PublishingSection'
import PublishingAnalytics from './components/PublishingAnalytics'
import ContentDiscovery from './components/ContentDiscovery'
import DiscoveryCards from './components/DiscoveryCards'
import WorkflowSteps from './components/WorkflowSteps'
import LifecycleTabs from './components/LifecycleTabs'
import WhoUsesWaldium from './components/WhoUsesWaldium'
import TestimonialMarquee from './components/TestimonialMarquee'
import FAQSection from './components/FAQSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <HeroVisualExact />
      <LogoMarquee />
      <BreakdownSection />
      <PublishingSection />
      <PublishingAnalytics />
      <ContentDiscovery />
      <DiscoveryCards />
      <WorkflowSteps />
      <LifecycleTabs />
      <WhoUsesWaldium />
      <TestimonialMarquee />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  )
}

export default App