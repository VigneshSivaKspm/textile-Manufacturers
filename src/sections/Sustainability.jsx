import React from 'react'
import { Droplets, Leaf, Zap, Recycle, SlidersHorizontal, Package } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const PRIORITIES = [
  {
    title: 'Efficient Water Management',
    description:
      'Evaluating dyeing bath ratios and closed-loop water reuse concepts during textile processing.',
    icon: Droplets,
  },
  {
    title: 'Responsible Material Selection',
    description:
      'Prioritising traceable cotton, blended and durable yarn sources suited to long-life garments.',
    icon: Leaf,
  },
  {
    title: 'Energy-Efficient Production',
    description:
      'Focusing on modernised loom drives, thermal heat recovery and balanced production scheduling.',
    icon: Zap,
  },
  {
    title: 'Fabric Waste Reduction',
    description:
      'Minimising selvedge trim, batch offcuts and reprocessing through controlled preparation.',
    icon: Recycle,
  },
  {
    title: 'Process Optimisation',
    description:
      'Refining recipe precision and right-first-time shade matching to reduce unnecessary rework.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Responsible Packaging',
    description:
      'Utilising recyclable roll cores and protective bulk wrapping designed for commercial transit.',
    icon: Package,
  },
]

export default function Sustainability() {
  return (
    <section
      id="sustainability"
      className="bg-[#D8CCB8]/25 py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & Priorities */}
          <div className="lg:col-span-7" data-aos="fade-right">
            <SectionHeading
              eyebrow="Responsible Textile Manufacturing"
              title="Better Fabrics. More Responsible Thinking."
              description="Modern textile production balances material performance with mindful resource stewardship. The practices below illustrate key manufacturing priorities rather than verified environmental achievements."
            />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PRIORITIES.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="p-5 bg-[#F7F5F0] border border-[#DBD6CD] rounded-[6px]"
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="w-8 h-8 rounded-[4px] bg-[#EBF0EC] border border-[#4B6A58]/25 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#4B6A58]" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#20252C]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#626B75] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>

            <p className="mt-6 font-mono-tech text-[11px] text-[#626B75]">
              Note: Listed practices represent illustrative manufacturing priorities for demonstration purposes.
            </p>
          </div>

          {/* Right Natural Cotton & Textile Imagery */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-left">
            <div className="overflow-hidden rounded-[8px] border border-[#DBD6CD] bg-white img-zoom-wrap">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/raw-cotton-fibres.webp"
                  alt="Natural raw cotton fibres and unbleached woven texture"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-[8px] border border-[#DBD6CD] bg-white img-zoom-wrap">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/yarn-cones-creel.webp"
                  alt="Natural ecru cotton yarn cones staged for efficient production"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
