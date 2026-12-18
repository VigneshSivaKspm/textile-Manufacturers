import React, { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import FabricSelector from '../components/FabricSelector'
import { FABRIC_SAMPLES } from '../data/specifications'

export default function FabricShowcase() {
  const [selectedId, setSelectedId] = useState(FABRIC_SAMPLES[0].id)

  return (
    <section
      id="fabric-showcase"
      className="bg-[#E8E5DF]/55 py-20 sm:py-24 lg:py-28 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Material Specification Explorer"
          title="Inspect Construction & Technical Detail."
          description="Select an illustrative material sample below to review typical fabric parameters, widths and application profiles."
          className="mb-12"
        />

        <FabricSelector
          samples={FABRIC_SAMPLES}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </section>
  )
}
