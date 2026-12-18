import React from 'react'
import {
  Grid,
  Sliders,
  Layers,
  ShieldCheck,
  CalendarClock,
  Handshake,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const ADVANTAGES = [
  {
    title: 'Consistent Fabric Construction',
    description: 'A production philosophy focused on repeatable fabric characteristics.',
    icon: Grid,
  },
  {
    title: 'Customisation Flexibility',
    description:
      'Material, weight, construction and colour options tailored to different commercial applications.',
    icon: Sliders,
  },
  {
    title: 'Bulk Manufacturing Approach',
    description: 'A structured approach to volume-based textile supply requirements.',
    icon: Layers,
  },
  {
    title: 'Quality-Focused Processes',
    description:
      'Inspection concepts designed around fabric performance and visual consistency.',
    icon: ShieldCheck,
  },
  {
    title: 'Production Planning',
    description:
      'Clear manufacturing stages and practical coordination for commercial orders.',
    icon: CalendarClock,
  },
  {
    title: 'Long-Term B2B Relationships',
    description:
      'A customer-focused approach to communication and repeat supply requirements.',
    icon: Handshake,
  },
]

export default function WhyChooseUs() {
  return (
    <section
      id="why-leo"
      className="bg-[#F7F5F0] py-20 sm:py-24 lg:py-28 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Manufacturing Advantage"
          title="Built Around Business Requirements."
          description="Practical operational pillars designed to support garment factories, textile wholesalers and private-label brands."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DBD6CD]">
          {ADVANTAGES.map((adv, idx) => {
            const Icon = adv.icon
            return (
              <div
                key={adv.title}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 80, 200)}
                className="p-7 sm:p-8 bg-[#F7F5F0] hover:bg-white transition-colors duration-200 border-r border-b border-[#DBD6CD]"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="w-10 h-10 rounded-[6px] bg-white border border-[#DBD6CD] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#B8734C]" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-xs text-[#626B75]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#20252C]">
                  {adv.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#626B75] leading-relaxed">
                  {adv.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
