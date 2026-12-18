import React from 'react'
import SectionHeading from '../components/SectionHeading'
import FAQAccordion from '../components/FAQAccordion'
import { FAQS } from '../data/faqs'

export default function FAQ() {
  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#DBD6CD]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clarity Across Capabilities & Specifications."
          description="Answers to common questions regarding this B2B textile manufacturing demonstration website."
          className="mb-12"
        />

        <div data-aos="fade-up">
          <FAQAccordion items={FAQS} />
        </div>
      </div>
    </section>
  )
}
