import React from 'react'
import SectionHeading from '../components/SectionHeading'
import { INFRASTRUCTURE_MODULES } from '../data/manufacturing'

export default function Infrastructure() {
  return (
    <section
      id="manufacturing"
      className="woven-bg-dark text-white py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <SectionHeading
            dark
            eyebrow="Manufacturing Infrastructure"
            title="Technology That Powers Every Metre."
            description="An integrated demonstration overview of the machinery stages required to convert spun yarns into uniform commercial textiles."
          />
          <p className="font-mono-tech text-xs text-[#D8CCB8]/80 max-w-xs lg:text-right">
            Illustrative demonstration capabilities. Does not represent verified ownership of physical facilities.
          </p>
        </div>

        <div className="divide-y divide-white/15">
          {INFRASTRUCTURE_MODULES.map((mod, idx) => {
            const isReversed = idx % 2 === 1
            return (
              <div
                key={mod.id}
                className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Text Block */}
                <div
                  data-aos={isReversed ? 'fade-left' : 'fade-right'}
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono-tech text-xs text-[#B8734C] tracking-[0.18em]">
                      0{idx + 1}
                    </span>
                    <span className="h-[1px] w-8 bg-white/25" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D8CCB8]">
                      {mod.detail}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-[#B8C0CB] leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                {/* Image Block */}
                <div
                  data-aos={isReversed ? 'fade-right' : 'fade-left'}
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="overflow-hidden rounded-[6px] border border-white/15 bg-[#202B45] img-zoom-wrap">
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={mod.image}
                        alt={mod.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
