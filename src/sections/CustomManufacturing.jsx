import React from 'react'
import { ArrowRight, Check } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const CUSTOM_CAPABILITIES = [
  'Custom fabric composition',
  'GSM and width requirements',
  'Colour development',
  'Design and pattern requirements',
  'Bulk manufacturing',
  'Private-label supply',
  'Sampling and development',
  'Commercial packaging preferences',
]

const DEMO_B2B_PROCESS = [
  'Share your requirements.',
  'Discuss material specifications.',
  'Review sample concepts.',
  'Confirm proposed production details.',
  'Plan bulk manufacturing and delivery.',
]

export default function CustomManufacturing() {
  return (
    <section
      id="custom-manufacturing"
      className="bg-white py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Visual Workspace & Swatches */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-right">
            <div className="overflow-hidden rounded-[8px] border border-[#DBD6CD] bg-[#E8E5DF] img-zoom-wrap">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/fabric-sampling-workspace.webp"
                  alt="B2B textile sample development desk with colour swatches, folded fabric samples and specification sheets"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-[6px] border border-[#DBD6CD] img-zoom-wrap">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/cotton-twill-macro.webp"
                    alt="Warm beige folded cotton twill swatch sample"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-[6px] border border-[#DBD6CD] img-zoom-wrap">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/polyester-technical-weave.webp"
                    alt="Slate indigo woven fabric swatch sample"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Specifications & Process */}
          <div className="lg:col-span-6" data-aos="fade-left">
            <SectionHeading
              eyebrow="Custom B2B Solutions"
              title="Your Requirements. Our Manufacturing Approach."
              description="Built to support commercial buyers seeking tailored fabric development from initial swatch alignment through scheduled bulk roll supply."
            />

            {/* 8 Custom Capabilities */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CUSTOM_CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-2.5 py-2 border-b border-[#DBD6CD]/80"
                >
                  <Check className="w-4 h-4 text-[#B8734C] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium text-[#20252C]">{cap}</span>
                </div>
              ))}
            </div>

            {/* Demonstration B2B Process */}
            <div className="mt-8 p-6 bg-[#F7F5F0] border border-[#DBD6CD] rounded-[8px]">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B8734C]">
                Demonstration B2B Process
              </span>
              <ol className="mt-4 space-y-2.5">
                {DEMO_B2B_PROCESS.map((step, idx) => (
                  <li key={step} className="flex items-baseline gap-3 text-sm text-[#20252C]">
                    <span className="font-mono-tech text-xs font-semibold text-[#202B45]">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#202B45] hover:bg-[#101722] text-white font-heading font-semibold text-sm tracking-wide rounded-[6px] transition-colors"
              >
                <span>Discuss Your Fabric Requirements</span>
                <ArrowRight className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
