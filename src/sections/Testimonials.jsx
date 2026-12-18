import React from 'react'
import { Quote } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { TESTIMONIALS } from '../data/testimonials'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#F7F5F0] py-20 sm:py-24 lg:py-28 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Partnership Perspective"
            title="What Manufacturing Partnerships Should Deliver."
          />
          <span className="inline-block font-mono-tech text-xs px-3.5 py-2 rounded-[4px] bg-[#E8E5DF] text-[#202B45] border border-[#DBD6CD]">
            Illustrative client testimonials — fictional demonstration content.
          </span>
        </div>

        {/* Editorial Quotation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="flex flex-col justify-between pt-6 border-t-2 border-[#202B45]"
            >
              <div>
                <Quote className="w-6 h-6 text-[#B8734C] mb-4" aria-hidden="true" />
                <p className="font-heading text-lg sm:text-xl font-medium text-[#20252C] leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-8 pt-4 border-t border-[#DBD6CD]">
                <cite className="not-italic font-heading font-bold text-sm text-[#202B45] block">
                  {item.partnerType}
                </cite>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#626B75] mt-1 block">
                  {item.focus}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
