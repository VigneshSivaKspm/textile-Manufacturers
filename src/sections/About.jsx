import React from 'react'
import { Layers, CheckCircle2, Handshake, ShieldCheck, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const SUPPORTING_VALUES = [
  {
    title: 'Material Expertise',
    icon: Layers,
  },
  {
    title: 'Production Consistency',
    icon: CheckCircle2,
  },
  {
    title: 'Customer-Focused Manufacturing',
    icon: Handshake,
  },
  {
    title: 'Responsible Industrial Practices',
    icon: ShieldCheck,
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="woven-bg-subtle py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Asymmetric Photographic Composition */}
          <div className="lg:col-span-6 relative pb-10 sm:pb-14" data-aos="fade-right">
            <div className="overflow-hidden rounded-[8px] border border-[#DBD6CD] bg-[#E8E5DF]">
              <div className="aspect-[4/3] w-full overflow-hidden img-zoom-wrap">
                <img
                  src="/images/yarn-preparation-warping.webp"
                  alt="Modern textile manufacturing hall showing organised warp beam preparation"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Smaller Overlapping Close-Up of Yarn Cones */}
            <div className="relative sm:absolute sm:right-4 sm:bottom-0 mt-4 sm:mt-0 w-full sm:w-64 lg:w-72 rounded-[6px] overflow-hidden border-2 border-[#F7F5F0] shadow-lg bg-white">
              <div className="aspect-[4/3] overflow-hidden img-zoom-wrap">
                <img
                  src="/images/yarn-cones-creel.webp"
                  alt="Close-up of cotton yarn cones arranged on a stainless steel creel"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3.5 py-2 bg-[#202B45] text-[#D8CCB8] font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                Conditioned Yarn Creel · Demo View
              </div>
            </div>
          </div>

          {/* Spacious Editorial Text Column */}
          <div className="lg:col-span-6" data-aos="fade-left">
            <SectionHeading
              eyebrow="About LEO Textile Industries"
              title="Manufacturing Excellence, Thread by Thread."
            />

            <div className="mt-6 space-y-4 text-base text-[#626B75] leading-relaxed">
              <p>
                LEO Textile Industries represents a modern textile manufacturing concept built
                around material expertise, production precision and long-term business partnerships.
              </p>
              <p>
                From carefully selected raw materials to finished fabrics, our manufacturing
                philosophy focuses on consistency, durability and meeting the evolving requirements
                of garment manufacturers, fashion brands and commercial buyers.
              </p>
              <p>
                Our approach brings together textile craftsmanship and modern manufacturing
                technology to demonstrate dependable production across diverse fabric categories.
              </p>
            </div>

            {/* Supporting Values */}
            <div className="mt-8 pt-7 border-t border-[#DBD6CD] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SUPPORTING_VALUES.map((val) => {
                const Icon = val.icon
                return (
                  <div
                    key={val.title}
                    className="flex items-center gap-3 py-2"
                  >
                    <span className="w-9 h-9 rounded-[6px] bg-white border border-[#DBD6CD] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-sm sm:text-[15px] font-semibold text-[#20252C]">
                      {val.title}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="mt-9">
              <a
                href="#manufacturing"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#202B45] hover:bg-[#101722] text-white font-heading font-semibold text-sm tracking-wide rounded-[6px] transition-colors"
              >
                <span>Explore Our Production Capabilities</span>
                <ArrowRight className="w-4 h-4 text-[#B8734C]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
