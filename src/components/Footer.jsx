import React from 'react'
import { Linkedin, Globe, Mail } from 'lucide-react'
import { BRAND } from '../config/brand'
import DeveloperCredit from './DeveloperCredit'

export default function Footer() {
  return (
    <footer
      data-aos="fade-in"
      className="woven-bg-dark text-[#D8CCB8] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={BRAND.logoUrl}
                alt={`${BRAND.name} official logo`}
                className="h-11 w-auto object-contain shrink-0"
              />
              <div>
                <div className="font-heading font-bold text-lg text-white tracking-tight">
                  {BRAND.name}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#B8734C]">
                  {BRAND.tagline}
                </div>
              </div>
            </a>

            <p className="text-sm text-[#B8C0CB] leading-relaxed max-w-sm">
              A demonstration textile manufacturing brand showcasing premium fabrics,
              production capabilities and professional B2B textile solutions.
            </p>

            {/* Social Placeholders */}
            <div className="pt-1">
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9BA3AE] mb-2.5">
                Social Channels — Demo Placeholders
              </span>
              <div className="flex items-center gap-2.5">
                <span
                  aria-label="LinkedIn demonstration placeholder"
                  title="Demonstration placeholder — no external account"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-white/15 bg-white/5 text-[#D8CCB8]"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </span>
                <span
                  aria-label="Global B2B portal demonstration placeholder"
                  title="Demonstration placeholder — no external account"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-white/15 bg-white/5 text-[#D8CCB8]"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  aria-label="Sample sales email"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-white/15 bg-white/5 text-[#D8CCB8] hover:border-[#B8734C] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 — Company */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-[#B8C0CB] hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#manufacturing" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Manufacturing
                </a>
              </li>
              <li>
                <a href="#quality" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Quality Assurance
                </a>
              </li>
              <li>
                <a href="#sustainability" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Fabric Solutions */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Fabric Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#fabrics" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Cotton Fabrics
                </a>
              </li>
              <li>
                <a href="#fabrics" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Woven Fabrics
                </a>
              </li>
              <li>
                <a href="#fabrics" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Knitted Fabrics
                </a>
              </li>
              <li>
                <a href="#fabrics" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Blended Fabrics
                </a>
              </li>
              <li>
                <a href="#fabrics" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Speciality Fabrics
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Business Enquiries */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Business Enquiries
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#supply" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Bulk Fabric Supply
                </a>
              </li>
              <li>
                <a href="#custom-manufacturing" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Custom Manufacturing
                </a>
              </li>
              <li>
                <a href="#industries" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Private-Label Solutions
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#B8C0CB] hover:text-white transition-colors">
                  Quote Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Fictional Business Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#9BA3AE]">
          <p>Copyright © 2026 {BRAND.name}</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span>Privacy Policy — Demo</span>
            <span>Terms and Conditions — Demo</span>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-[#9BA3AE]/90 font-mono-tech">
          {BRAND.demoNotice}
        </p>

        {/* Mandatory Legendary One Developer Attribution */}
        <DeveloperCredit />
      </div>
    </footer>
  )
}
