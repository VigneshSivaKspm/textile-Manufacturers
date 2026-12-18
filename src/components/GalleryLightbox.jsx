import React, { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length)
      }
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, items.length, onClose, onNavigate])

  if (activeIndex === null || !items[activeIndex]) return null
  const current = items[activeIndex]

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101722]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${current.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#101722] border border-white/15 rounded-[8px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B8734C]">
              {current.category}
            </span>
            <span className="text-white/30">·</span>
            <span className="font-mono-tech text-xs text-[#D8CCB8]">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image lightbox"
            className="p-2 rounded-[6px] text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
          <img
            src={current.image}
            alt={current.alt}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous gallery image"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-[6px] bg-[#101722]/80 text-white border border-white/20 hover:bg-[#B8734C] hover:border-[#B8734C] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next gallery image"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-[6px] bg-[#101722]/80 text-white border border-white/20 hover:bg-[#B8734C] hover:border-[#B8734C] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Caption */}
        <div className="px-4 sm:px-6 py-4 bg-[#101722] border-t border-white/10">
          <h3 className="font-heading text-base sm:text-lg font-semibold text-white">
            {current.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#B8C0CB]">
            {current.caption}
          </p>
        </div>
      </div>
    </div>
  )
}
