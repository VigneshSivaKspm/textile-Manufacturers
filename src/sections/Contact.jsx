import React from 'react'
import { MapPin, Phone, Mail, Clock, Building2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import DemoEnquiry from '../components/DemoEnquiry'
import { BRAND } from '../config/brand'

export default function Contact() {
  return (
    <section
      id="contact"
      className="woven-bg-light py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Enquiry"
          title="Start a Manufacturing Conversation."
          description="Explore our demonstration B2B contact details and specification enquiry interface below."
          className="mb-12 lg:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Demo Contact Information & Static Industrial Location Visual */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <div className="bg-white border border-[#DBD6CD] rounded-[8px] p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[#DBD6CD]">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#B8734C]">
                  Demonstration Contact Placeholders
                </span>
                <h3 className="font-heading text-xl font-bold text-[#20252C] mt-1">
                  {BRAND.contact.business}
                </h3>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#B8734C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] block">
                      Location (Placeholder)
                    </span>
                    <span className="font-medium text-[#20252C]">
                      {BRAND.contact.location}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#B8734C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] block">
                      Phone (Placeholder)
                    </span>
                    <span className="font-mono-tech font-medium text-[#20252C]">
                      {BRAND.contact.phone}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#B8734C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] block">
                      Sample Email
                    </span>
                    <a
                      href={`mailto:${BRAND.contact.email}`}
                      className="font-mono-tech font-medium text-[#202B45] hover:text-[#B8734C] transition-colors"
                    >
                      {BRAND.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#B8734C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] block">
                      Business Hours (Illustrative)
                    </span>
                    <span className="font-medium text-[#20252C]">
                      {BRAND.contact.hours}
                    </span>
                  </div>
                </li>
              </ul>

              <p className="pt-4 border-t border-[#DBD6CD] font-mono-tech text-[11px] text-[#626B75]">
                {BRAND.contact.placeholderNotice}
              </p>
            </div>

            {/* Static Industrial Location Schematic Placeholder */}
            <div className="bg-[#202B45] text-white border border-[#202B45] rounded-[8px] overflow-hidden">
              <div className="relative p-6 sm:p-7">
                <svg
                  viewBox="0 0 400 180"
                  className="w-full h-36 rounded-[4px] bg-[#101722] border border-white/10"
                  aria-label="Static industrial park schematic placeholder"
                  role="img"
                >
                  <defs>
                    <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="rgba(216,204,184,0.1)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="400" height="180" fill="url(#map-grid)" />
                  <path
                    d="M 0 115 L 400 115 M 140 0 L 140 180 M 285 0 L 285 180"
                    stroke="rgba(216,204,184,0.22)"
                    strokeWidth="2"
                  />
                  <rect x="165" y="45" width="95" height="52" rx="3" fill="#202B45" stroke="#B8734C" strokeWidth="1.5" />
                  <circle cx="212" cy="71" r="6" fill="#B8734C" />
                  <circle cx="212" cy="71" r="14" stroke="#B8734C" strokeOpacity="0.45" strokeWidth="1" fill="none" />
                </svg>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#D8CCB8]">
                      Sample Textile Industrial Zone · Tamil Nadu
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9BA3AE]">
                    Static Visual
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Demonstration Enquiry Form */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <DemoEnquiry />
          </div>
        </div>
      </div>
    </section>
  )
}
