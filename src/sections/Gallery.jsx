import React, { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import GalleryLightbox from '../components/GalleryLightbox'
import { GALLERY_ITEMS } from '../data/manufacturing'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section
      id="gallery"
      className="bg-white py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Manufacturing Gallery"
            title="Inside the World of Textile Manufacturing."
            description="An editorial visual survey across fibre preparation, loom floors, colouration, laboratory checks and commercial roll dispatch."
          />
          <p className="font-mono-tech text-[11px] text-[#626B75] lg:text-right">
            All imagery is illustrative demonstration photography. Select any frame to inspect.
          </p>
        </div>

        {/* Asymmetric Masonry-Style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 auto-rows-auto">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              data-aos="zoom-in"
              data-aos-delay={Math.min((idx % 3) * 80, 200)}
              className={`group relative overflow-hidden rounded-[6px] border border-[#DBD6CD] bg-[#101722] ${item.span}`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open full view of ${item.title}`}
                className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-[#B8734C]"
              >
                <div className={`w-full overflow-hidden img-zoom-wrap ${item.aspect}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Subtle caption bar & hover expand icon */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101722]/90 via-[#101722]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />

                <div className="absolute top-3 right-3 p-2 rounded-[4px] bg-[#101722]/75 text-white border border-white/15 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>

                <figcaption className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D8CCB8] block">
                    {item.category}
                  </span>
                  <div className="font-heading text-sm sm:text-base font-bold text-white mt-0.5">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs text-[#D8CCB8]/85 line-clamp-2 hidden sm:block">
                    {item.caption}
                  </p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}
