import React from 'react'
import { ArrowRight, Globe2, Building2, PackageCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const SUPPLY_SEGMENTS = [
  'Domestic garment manufacturers',
  'Regional textile distributors',
  'International buying houses',
  'Export-oriented businesses',
  'Institutional customers',
  'Private-label partners',
]

export default function SupplyMarkets() {
  return (
    <section
      id="supply"
      className="relative overflow-hidden bg-[#202B45] text-white py-20 sm:py-24 lg:py-32 border-b border-white/10"
    >
      {/* Subtle Decorative World-Grid Backdrop (No specific country callouts) */}
      <svg
        viewBox="0 0 1200 500"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.07]"
      >
        <pattern
          id="world-grid-dots"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.5" fill="#D8CCB8" />
        </pattern>
        <rect width="1200" height="500" fill="url(#world-grid-dots)" />
        <path
          d="M120 180 Q 340 90, 580 190 T 1060 170"
          stroke="#B8734C"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <path
          d="M180 310 Q 460 220, 740 310 T 1040 270"
          stroke="#D8CCB8"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6" data-aos="fade-right">
            <SectionHeading
              dark
              eyebrow="Domestic & International Supply"
              title="Designed for Connected Markets."
              description="Coordinated roll packaging, batch documentation and staged warehouse dispatch structured to serve diverse domestic and cross-border textile supply chains."
            />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SUPPLY_SEGMENTS.map((segment) => (
                <div
                  key={segment}
                  className="flex items-center gap-3 px-4 py-3 rounded-[6px] bg-white/5 border border-white/10"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8734C] shrink-0" aria-hidden="true" />
                  <span className="text-sm text-[#F7F5F0] font-medium">
                    {segment}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-mono-tech text-[#D8CCB8]/85">
              <span className="inline-flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
                Roll-Level Batch Labelling
              </span>
              <span className="inline-flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
                Bulk Container Readiness
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
                Illustrative Logistics Model
              </span>
            </div>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#B8734C] hover:bg-[#9F5F3C] text-white font-heading font-semibold text-sm tracking-wide rounded-[6px] transition-colors"
              >
                <span>Explore B2B Supply Opportunities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Warehouse & Packed Rolls */}
          <div className="lg:col-span-6 space-y-4" data-aos="fade-left">
            <div className="overflow-hidden rounded-[8px] border border-white/15 bg-[#101722] img-zoom-wrap">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/textile-warehouse-rolls.webp"
                  alt="Organised high-bay textile warehouse with wrapped commercial fabric rolls"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-[6px] border border-white/15 bg-[#101722] img-zoom-wrap">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/shipping-dispatch-rolls.webp"
                    alt="Packed and palletised fabric rolls staged for dispatch"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="p-5 rounded-[6px] bg-[#101722]/70 border border-white/15 flex flex-col justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#B8734C]">
                  Demonstration Scope
                </span>
                <p className="text-xs sm:text-sm text-[#D8CCB8] leading-relaxed my-3">
                  Supply workflows represent standard B2B textile distribution practices without
                  claiming active international export operations.
                </p>
                <span className="font-mono-tech text-[11px] text-[#9BA3AE]">
                  Moisture-Protected Roll Packing
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
