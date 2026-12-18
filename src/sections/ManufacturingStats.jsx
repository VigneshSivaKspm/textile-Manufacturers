import React from 'react'
import { MANUFACTURING_CAPABILITIES } from '../data/manufacturing'

export default function ManufacturingStats() {
  return (
    <section
      id="capabilities-band"
      aria-label="Illustrative manufacturing capability overview"
      className="bg-white border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-8 gap-x-6 lg:gap-0 lg:divide-x lg:divide-[#DBD6CD]">
          {MANUFACTURING_CAPABILITIES.map((item, idx) => (
            <div
              key={item.label}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className={`lg:px-6 first:lg:pl-0 last:lg:pr-0 ${
                idx === MANUFACTURING_CAPABILITIES.length - 1
                  ? 'col-span-2 lg:col-span-1 border-t lg:border-t-0 pt-6 lg:pt-0 border-[#DBD6CD]'
                  : ''
              }`}
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#B8734C] block">
                {item.code}
              </span>
              <div className="font-heading text-2xl sm:text-3xl font-bold text-[#202B45] mt-1.5 tracking-tight">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-[#626B75] mt-1 font-medium">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-[#DBD6CD]/70 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-tech text-[11px] text-[#626B75] tracking-wide">
            Illustrative manufacturing capabilities — demonstration data.
          </p>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#626B75]">
            B2B Production Overview
          </span>
        </div>
      </div>
    </section>
  )
}
