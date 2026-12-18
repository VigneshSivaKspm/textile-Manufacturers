import React from 'react'
import SectionHeading from '../components/SectionHeading'
import ProcessTimeline from '../components/ProcessTimeline'
import { PROCESS_STAGES } from '../data/manufacturing'

export default function ManufacturingProcess() {
  return (
    <section
      id="process"
      className="woven-bg-light py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="From Fibre to Finished Fabric"
          title="A Journey of Precision."
          description="Every commercial fabric roll follows a structured manufacturing sequence—from raw fibre grading to final inspection and protective dispatch."
          className="mb-16 lg:mb-20"
        />

        <ProcessTimeline stages={PROCESS_STAGES} />
      </div>
    </section>
  )
}
