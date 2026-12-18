import React from 'react'
import { Layers, Ruler, Palette, Info } from 'lucide-react'

export default function FabricSelector({ samples, selectedId, onSelect }) {
  const activeSample = samples.find((s) => s.id === selectedId) || samples[0]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Column: Swatch Visual & Selector Controls */}
      <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
        {/* Material Tabs */}
        <div
          role="tablist"
          aria-label="Select fabric material sample"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5"
        >
          {samples.map((sample) => {
            const isSelected = sample.id === activeSample.id
            return (
              <button
                key={sample.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelect(sample.id)}
                className={`text-left px-4 py-3.5 rounded-[6px] border transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#202B45] text-white border-[#202B45]'
                    : 'bg-white text-[#20252C] border-[#DBD6CD] hover:border-[#B8734C]'
                }`}
              >
                <div
                  className={`font-mono-tech text-[10px] uppercase tracking-[0.16em] ${
                    isSelected ? 'text-[#D8CCB8]' : 'text-[#626B75]'
                  }`}
                >
                  {sample.code}
                </div>
                <div className="font-heading font-semibold text-sm sm:text-base mt-0.5">
                  {sample.name}
                </div>
              </button>
            )
          })}
        </div>

        {/* Tactile Swatch Display */}
        <div className="relative overflow-hidden rounded-[8px] border border-[#DBD6CD] bg-[#E8E5DF]">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              key={activeSample.id}
              src={activeSample.image}
              alt={activeSample.alt}
              className="w-full h-full object-cover panel-fade-in"
            />
          </div>
          <div className="bg-[#101722]/90 text-[#F7F5F0] px-5 py-3.5 flex items-center justify-between gap-4 border-t border-white/10">
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D8CCB8] block">
                Active Material Sample
              </span>
              <span className="font-heading font-semibold text-sm sm:text-base">
                {activeSample.name}
              </span>
            </div>
            <span className="font-mono-tech text-xs px-2.5 py-1 rounded-[4px] bg-[#B8734C]/20 text-[#D8CCB8] border border-[#B8734C]/40">
              {activeSample.gsm}
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Technical Specification Sheet */}
      <div
        className="lg:col-span-6 bg-white border border-[#DBD6CD] rounded-[8px] p-6 sm:p-8 lg:p-10"
        data-aos="fade-left"
      >
        <div
          key={activeSample.id}
          role="tabpanel"
          className="panel-fade-in space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#DBD6CD]">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#B8734C]">
                {activeSample.code} · Technical Sheet
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#20252C] mt-1">
                {activeSample.name}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-3 py-1.5 rounded-[4px] bg-[#F7F5F0] text-[#202B45] border border-[#DBD6CD]">
              <Layers className="w-3.5 h-3.5 text-[#B8734C]" aria-hidden="true" />
              Illustrative Sample
            </span>
          </div>

          <dl className="divide-y divide-[#DBD6CD]/80">
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75]">
                Fabric Composition
              </dt>
              <dd className="sm:col-span-7 text-sm sm:text-[15px] font-medium text-[#20252C]">
                {activeSample.composition}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75]">
                GSM
              </dt>
              <dd className="sm:col-span-7 font-mono-tech text-sm font-medium text-[#20252C]">
                {activeSample.gsm}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75]">
                Construction
              </dt>
              <dd className="sm:col-span-7 text-sm sm:text-[15px] font-medium text-[#20252C]">
                {activeSample.construction}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75] flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-[#B8734C]" aria-hidden="true" />
                Example Width
              </dt>
              <dd className="sm:col-span-7 font-mono-tech text-sm font-medium text-[#20252C]">
                {activeSample.exampleWidth}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#B8734C]" aria-hidden="true" />
                Available Colour Concepts
              </dt>
              <dd className="sm:col-span-7 flex flex-wrap gap-1.5">
                {activeSample.colourConcepts.map((colour) => (
                  <span
                    key={colour}
                    className="px-2.5 py-1 text-xs font-medium bg-[#F7F5F0] text-[#20252C] border border-[#DBD6CD] rounded-[4px]"
                  >
                    {colour}
                  </span>
                ))}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75]">
                Recommended Applications
              </dt>
              <dd className="sm:col-span-7 text-sm sm:text-[15px] text-[#20252C]">
                {activeSample.applications}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75]">
                Surface Texture
              </dt>
              <dd className="sm:col-span-7 text-sm sm:text-[15px] text-[#20252C]">
                {activeSample.surfaceTexture}
              </dd>
            </div>

            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-5 font-mono-tech text-xs uppercase tracking-wider text-[#626B75]">
                Illustrative MOQ
              </dt>
              <dd className="sm:col-span-7 font-mono-tech text-sm font-medium text-[#202B45]">
                {activeSample.moq}
              </dd>
            </div>
          </dl>

          <div className="mt-4 p-4 rounded-[6px] bg-[#F7F5F0] border border-[#DBD6CD] flex items-start gap-3">
            <Info className="w-4 h-4 text-[#B8734C] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-[#626B75] leading-relaxed">
              Specifications are illustrative and subject to actual production requirements.
              Presentation-only demonstration; no live ordering or pricing is connected.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
