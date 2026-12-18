import React, { useEffect, useState } from 'react'
import AOS from 'aos'
import { ArrowUp } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import ManufacturingStats from './sections/ManufacturingStats'
import About from './sections/About'
import FabricCollections from './sections/FabricCollections'
import FabricShowcase from './sections/FabricShowcase'
import Infrastructure from './sections/Infrastructure'
import ManufacturingProcess from './sections/ManufacturingProcess'
import Industries from './sections/Industries'
import QualityAssurance from './sections/QualityAssurance'
import Sustainability from './sections/Sustainability'
import CustomManufacturing from './sections/CustomManufacturing'
import WhyChooseUs from './sections/WhyChooseUs'
import Gallery from './sections/Gallery'
import SupplyMarkets from './sections/SupplyMarkets'
import Testimonials from './sections/Testimonials'
import FAQ from './sections/FAQ'
import CTA from './sections/CTA'
import Contact from './sections/Contact'

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'fabrics',
  'manufacturing',
  'quality',
  'sustainability',
  'contact',
]

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    AOS.init({
      duration: 800,
      offset: 90,
      easing: 'ease-out-cubic',
      once: true,
      disable: prefersReducedMotion,
    })

    const onScroll = () => {
      setShowBackToTop(window.scrollY > 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -55% 0px' }
    )

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#20252C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#202B45] focus:text-white focus:rounded-[4px] focus:text-sm"
      >
        Skip to main content
      </a>

      <Header activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero />
        <ManufacturingStats />
        <About />
        <FabricCollections />
        <FabricShowcase />
        <Infrastructure />
        <ManufacturingProcess />
        <Industries />
        <QualityAssurance />
        <Sustainability />
        <CustomManufacturing />
        <WhyChooseUs />
        <Gallery />
        <SupplyMarkets />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 p-3 rounded-[6px] bg-[#202B45] hover:bg-[#B8734C] text-white border border-white/15 shadow-lg transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
