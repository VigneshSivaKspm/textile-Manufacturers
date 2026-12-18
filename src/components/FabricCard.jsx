import React from 'react'

export default function FabricCard({ fabric, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 100, 250)}
      className="group border-b border-[#DBD6CD] pb-8 flex flex-col justify-between"
    >
      <div>
        {/* Macro fabric photograph */}
        <div className="relative overflow-hidden rounded-[6px] bg-[#E8E5DF] border border-[#DBD6CD] img-zoom-wrap">
          <div className={`${fabric.aspect} w-full overflow-hidden`}>
            <img
              src={fabric.image}
              alt={fabric.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {fabric.categoryTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[#101722]/85 text-[#F7F5F0] font-mono-tech text-[10px] uppercase tracking-[0.14em] rounded-[4px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Category Title & Editorial Description */}
        <div className="mt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#20252C] group-hover:text-[#B8734C] transition-colors">
              {fabric.name}
            </h3>
            <span className="font-mono-tech text-[11px] text-[#626B75] shrink-0">
              0{index + 1}
            </span>
          </div>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#626B75] leading-relaxed">
            {fabric.description}
          </p>
        </div>
      </div>

      {/* Technical Specs Directly Beneath */}
      <dl className="mt-5 pt-4 border-t border-[#DBD6CD]/80 space-y-2">
        {fabric.specs.map((spec) => (
          <div
            key={spec.label}
            className="flex items-baseline justify-between gap-4 text-xs sm:text-[13px]"
          >
            <dt className="font-mono-tech uppercase tracking-wider text-[#626B75] shrink-0">
              {spec.label}
            </dt>
            <dd className="text-right font-medium text-[#20252C]">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
