import React from 'react'
import { CheckSquare, Info } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { QUALITY_PARAMETERS } from '../data/manufacturing'

export default function QualityAssurance() {
  return (
    <section
      id="quality"
      className="bg-[#F7F5F0] py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Laboratory Photography */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
            <SectionHeading
              eyebrow="Quality Assurance"
              title="Quality Is Woven Into Our Process."
              description="Structured laboratory evaluation and surface inspection concepts designed to support repeatable B2B fabric standards."
            />

            <div className="overflow-hidden rounded-[8px] border border-[#DBD6CD] bg-[#E8E5DF] img-zoom-wrap">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/textile-inspection-lab.webp"
                  alt="Textile quality assurance laboratory equipped with backlit inspection table and fabric testing instruments"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-[#DBD6CD] flex items-center justify-between gap-4">
                <span className="font-mono-tech text-xs text-[#20252C]">
                  Illustrative Textile Testing Environment
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#B8734C]">
                  Multi-Stage Check
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Inspection Checklist */}
          <div
            className="lg:col-span-6 bg-white border border-[#DBD6CD] rounded-[8px] p-6 sm:p-8 lg:p-10"
            data-aos="fade-left"
          >
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DBD6CD]">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B8734C]">
                  Inspection Checklist
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#20252C] mt-1">
                  Illustrative Quality-Control Parameters
                </h3>
              </div>
              <CheckSquare className="w-5 h-5 text-[#202B45] shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-4 divide-y divide-[#DBD6CD]">
              <div className="py-2.5 grid grid-cols-12 gap-4 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#626B75]">
                <div className="col-span-5">Quality Parameter</div>
                <div className="col-span-7 text-right sm:text-left">Purpose</div>
              </div>

              {QUALITY_PARAMETERS.map((row, idx) => (
                <div
                  key={row.parameter}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono-tech text-[11px] text-[#B8734C]">
                      0{idx + 1}
                    </span>
                    <span className="font-heading font-semibold text-sm sm:text-[15px] text-[#20252C]">
                      {row.parameter}
                    </span>
                  </div>
                  <div className="sm:col-span-7 text-xs sm:text-sm text-[#626B75] font-mono-tech sm:font-sans">
                    {row.purpose}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-[6px] bg-[#F7F5F0] border border-[#DBD6CD] flex items-start gap-3">
              <Info className="w-4 h-4 text-[#B8734C] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-[#626B75] leading-relaxed">
                Quality-control procedures shown above are demonstration concepts illustrating
                standard textile evaluation practices. They do not represent third-party
                certification or accredited laboratory testing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
