import React, { useEffect } from 'react'
import { X, ArrowRight, Mail, Globe } from 'lucide-react'
import { BRAND } from '../config/brand'

export default function MobileMenu({ isOpen, onClose, activeSection }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-[#101722]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation drawer"
    >
      <div className="w-full h-full bg-[#F7F5F0] flex flex-col justify-between overflow-y-auto">
        {/* Top bar */}
        <div>
          <div className="bg-[#202B45] text-[#D8CCB8] px-4 py-2 text-[11px] font-mono-tech flex items-center justify-between gap-2">
            <span className="truncate">{BRAND.utilityBar.center}</span>
            <span className="flex items-center gap-1.5 shrink-0">
              <Mail className="w-3 h-3 text-[#B8734C]" aria-hidden="true" />
              {BRAND.utilityBar.email}
            </span>
          </div>

          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#DBD6CD] bg-[#F7F5F0]">
            <a
              href="#home"
              onClick={onClose}
              className="flex items-center gap-3 min-w-0"
            >
              <img
                src={BRAND.logoUrl}
                alt={`${BRAND.name} official logo`}
                className="h-9 w-auto object-contain shrink-0"
              />
              <span className="font-heading font-bold text-base sm:text-lg text-[#202B45] tracking-tight truncate">
                {BRAND.name}
              </span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 rounded-[6px] border border-[#DBD6CD] text-[#20252C] hover:bg-[#E8E5DF] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="px-4 sm:px-6 py-6" aria-label="Mobile primary navigation">
            <ul className="divide-y divide-[#DBD6CD]">
              {BRAND.navLinks.map((item, idx) => {
                const isActive = activeSection === item.href.replace('#', '')
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between py-4 text-lg font-heading font-semibold transition-colors ${
                        isActive ? 'text-[#B8734C]' : 'text-[#20252C] hover:text-[#202B45]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tech text-xs text-[#626B75]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-8">
              <a
                href={BRAND.primaryCta.href}
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#202B45] hover:bg-[#101722] text-white font-heading font-semibold text-sm tracking-wide rounded-[6px] transition-colors"
              >
                <span>{BRAND.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4 text-[#B8734C]" />
              </a>
            </div>
          </nav>
        </div>

        {/* Drawer Footer */}
        <div className="px-4 sm:px-6 py-5 bg-[#E8E5DF] border-t border-[#DBD6CD] text-xs text-[#626B75] space-y-1.5">
          <div className="flex items-center gap-2 font-medium text-[#20252C]">
            <Globe className="w-3.5 h-3.5 text-[#B8734C]" aria-hidden="true" />
            <span>{BRAND.utilityBar.left}</span>
          </div>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </div>
  )
}
