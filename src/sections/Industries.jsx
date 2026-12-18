import React from 'react'
import SectionHeading from '../components/SectionHeading'
import { INDUSTRIES_LIST } from '../data/industries'

export default function Industries() {
  return (
    <section
      id="industries"
      className="bg-white py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="One Manufacturing Partner. Multiple Industries."
          description="Commercial fabric production tailored for diverse B2B sectors—supporting apparel makers, institutional uniform programs, furnishing labels and international trade buyers."
          className="mb-12 lg:mb-16"
        />
      </div>

      {/* Full-Width Photographic Mosaic */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {INDUSTRIES_LIST.map((ind, idx) => (
            <article
              key={ind.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 4) * 80, 240)}
              className={`group relative overflow-hidden rounded-[6px] border border-[#DBD6CD] bg-[#101722] min-h-[260px] lg:min-h-[280px] img-zoom-wrap ${ind.layoutClass}`}
            >
              <img
                src={ind.image}
                alt={ind.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-300"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#101722]/95 via-[#101722]/55 to-[#101722]/15"
                aria-hidden="true"
              />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D8CCB8] mb-1.5">
                  Sector 0{idx + 1}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug">
                  {ind.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#D8CCB8]/90 leading-relaxed max-w-md">
                  {ind.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
