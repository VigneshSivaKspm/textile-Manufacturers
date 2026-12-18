import React from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#101722] text-white min-h-[620px] lg:min-h-[760px] flex items-center"
    >
      {/* Background Cinematic Manufacturing Photography */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-loom-facility.webp"
          alt="Automated industrial weaving looms and organised cotton warp yarn systems inside a modern textile manufacturing facility"
          fetchPriority="high"
          className="w-full h-full object-cover object-center hero-image-reveal"
        />
        {/* Subtle dark architectural overlay for crisp editorial readability */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101722]/94 via-[#101722]/78 to-[#101722]/45"
          aria-hidden="true"
        />
        {/* Subtle close-up woven fabric texture overlay */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(0deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl lg:max-w-[660px]" data-aos="fade-up" data-aos-duration="900">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-[1px] w-8 bg-[#B8734C]" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D8CCB8]">
              LEO Textile Industries · Engineered for Quality
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.07] tracking-tight text-white">
            From Fibre to Fabric.
            <span className="block mt-1 text-[#D8CCB8]">
              Precision in Every Thread.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#D8CCB8]/90 leading-relaxed max-w-xl">
            Designed for businesses that demand consistency, craftsmanship and dependable
            textile production. Discover premium fabrics manufactured with attention to
            quality, performance and responsible processes.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#fabrics"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#B8734C] hover:bg-[#9F5F3C] text-white font-heading font-semibold text-sm tracking-wide rounded-[6px] transition-colors duration-200"
            >
              <span>Explore Our Fabrics</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#manufacturing"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/8 hover:bg-white/15 text-white border border-white/25 font-heading font-semibold text-sm tracking-wide rounded-[6px] backdrop-blur-xs transition-colors duration-200"
            >
              <span>Discover Our Manufacturing</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating Woven Cotton Macro Detail (Desktop/Tablet only) */}
      <div
        className="hidden md:block absolute right-6 lg:right-12 bottom-8 lg:bottom-12 z-10 w-56 lg:w-64 floating-swatch-motion"
        data-aos="fade-left"
        data-aos-delay="200"
      >
        <div className="rounded-[6px] overflow-hidden border border-white/20 bg-[#101722]/90 shadow-xl">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="/images/fabric-woven-cotton-macro.webp"
              alt="Close-up texture of premium woven cotton fabric"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-3.5 py-2.5 flex items-center justify-between border-t border-white/10">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#D8CCB8]">
              100% Woven Cotton
            </span>
            <span className="w-2 h-2 rounded-full bg-[#B8734C]" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#capabilities-band"
        aria-label="Scroll to manufacturing capabilities"
        className="hidden sm:flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D8CCB8]/70 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </section>
  )
}
