import React from 'react'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#101722] text-white py-24 sm:py-32">
      {/* Background Image of Layered Fabric Rolls */}
      <div className="absolute inset-0">
        <img
          src="/images/home-textile-rolls.webp"
          alt="Layered rolls of neutral woven textile fabrics"
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101722]/94 via-[#101722]/84 to-[#101722]/70"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl" data-aos="fade-up">
          <span className="inline-flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#D8CCB8] mb-4">
            <span className="w-6 h-[1px] bg-[#B8734C]" aria-hidden="true" />
            B2B Manufacturing Partnership
          </span>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-white">
            Let&apos;s Create Your Next Fabric Collection.
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#D8CCB8] leading-relaxed max-w-2xl">
            From initial material concepts to bulk manufacturing requirements, explore a
            professional textile partnership designed around your business.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#B8734C] hover:bg-[#9F5F3C] text-white font-heading font-semibold text-sm tracking-wide rounded-[6px] transition-colors"
            >
              <span>Request a Fabric Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#fabrics"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 hover:bg-white/18 text-white border border-white/25 font-heading font-semibold text-sm tracking-wide rounded-[6px] transition-colors"
            >
              <span>Explore Fabric Categories</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
