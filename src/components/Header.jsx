import React, { useState, useEffect } from 'react'
import { Menu, Mail, ArrowUpRight, Globe } from 'lucide-react'
import { BRAND } from '../config/brand'
import MobileMenu from './MobileMenu'

export default function Header({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Level 1: Utility Bar */}
        <div
          className={`bg-[#202B45] text-[#D8CCB8] border-b border-white/10 transition-all duration-300 overflow-hidden ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-14 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
            <div className="flex items-center gap-4 sm:gap-6">
              <span className="font-medium tracking-wide text-white/90">
                {BRAND.utilityBar.left}
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 text-[#D8CCB8]">
                <Globe className="w-3.5 h-3.5 text-[#B8734C]" aria-hidden="true" />
                {BRAND.utilityBar.center}
              </span>
            </div>
            <a
              href={`mailto:${BRAND.utilityBar.email}`}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[#D8CCB8] hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#B8734C]" aria-hidden="true" />
              <span>{BRAND.utilityBar.email}</span>
            </a>
          </div>
        </div>

        {/* Level 2: Main Navigation */}
        <div
          className={`bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DBD6CD] transition-all duration-300 ${
            scrolled ? 'py-2.5 shadow-sm' : 'py-3.5 sm:py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Brand Logo + Name */}
            <a
              href="#home"
              className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
              aria-label={`${BRAND.name} Home`}
            >
              <img
                src={BRAND.logoUrl}
                alt={`${BRAND.name} official logo`}
                className={`w-auto object-contain shrink-0 transition-all duration-300 ${
                  scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
                }`}
              />
              <div className="flex flex-col min-w-0">
                <span className="font-heading font-bold text-sm sm:text-base lg:text-lg text-[#202B45] tracking-tight leading-tight truncate">
                  {BRAND.name}
                </span>
                <span className="hidden xl:block text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#626B75]">
                  B2B Textile Manufacturing
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-7"
              aria-label="Primary navigation"
            >
              {BRAND.navLinks.map((item) => {
                const sectionId = item.href.replace('#', '')
                const isActive = activeSection === sectionId
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#202B45] font-semibold'
                        : 'text-[#626B75] hover:text-[#20252C]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#B8734C] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                )
              })}
            </nav>

            {/* Desktop Primary CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={BRAND.primaryCta.href}
                className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-[#202B45] hover:bg-[#101722] text-white text-xs xl:text-sm font-heading font-semibold tracking-wide rounded-[6px] border border-[#202B45] transition-all duration-200"
              >
                <span>{BRAND.primaryCta.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-[6px] border border-[#DBD6CD] bg-white text-[#20252C] hover:bg-[#E8E5DF] transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  )
}
