import React from 'react'
import {
  Sprout,
  CircleDot,
  Grid,
  Droplets,
  Palette,
  Sparkles,
  Microscope,
  PackageCheck,
} from 'lucide-react'

const ICON_MAP = {
  Sprout,
  CircleDot,
  Grid,
  Droplets,
  Palette,
  Sparkles,
  Microscope,
  PackageCheck,
}

export default function ProcessTimeline({ stages }) {
  return (
    <div className="relative">
      {/* Subtle vertical thread-inspired guide line on mobile/tablet and desktop center */}
      <div
        className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-[#B8734C]/30 via-[#DBD6CD] to-[#B8734C]/30"
        aria-hidden="true"
      />
      <div
        className="lg:hidden absolute left-4 sm:left-5 top-2 bottom-2 w-[1px] bg-[#DBD6CD]"
        aria-hidden="true"
      />

      <div className="space-y-8 lg:space-y-10">
        {stages.map((stage, idx) => {
          const IconComponent = ICON_MAP[stage.icon] || CircleDot
          const isEven = idx % 2 === 0

          return (
            <div
              key={stage.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center pl-11 sm:pl-14 lg:pl-0"
            >
              {/* Thread Node Marker */}
              <div
                className="absolute left-4 sm:left-5 lg:left-1/2 -translate-x-1/2 top-6 lg:top-1/2 lg:-translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#F7F5F0] border border-[#B8734C] flex items-center justify-center shadow-xs"
                aria-hidden="true"
              >
                <IconComponent className="w-4 h-4 text-[#202B45]" />
              </div>

              {/* Text Column */}
              <div
                className={`lg:col-span-5 ${
                  isEven
                    ? 'lg:col-start-1 lg:text-right lg:pr-8'
                    : 'lg:col-start-8 lg:text-left lg:pl-8 lg:order-2'
                }`}
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B8734C]">
                  Stage · {stage.id.replace('-', ' ')}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#20252C] mt-1">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#626B75] leading-relaxed">
                  {stage.description}
                </p>
              </div>

              {/* Visual Column */}
              <div
                className={`lg:col-span-5 ${
                  isEven
                    ? 'lg:col-start-8 lg:pl-8'
                    : 'lg:col-start-1 lg:pr-8 lg:order-1'
                }`}
              >
                <div className="overflow-hidden rounded-[6px] border border-[#DBD6CD] bg-[#E8E5DF] img-zoom-wrap">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={stage.image}
                      alt={stage.alt}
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
  )
}
