import React, { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import FabricCard from '../components/FabricCard'
import { FABRIC_CATEGORIES, FABRIC_FILTER_TABS } from '../data/fabrics'

export default function FabricCollections() {
  const [activeTab, setActiveTab] = useState('All Fabrics')

  const filteredFabrics =
    activeTab === 'All Fabrics'
      ? FABRIC_CATEGORIES
      : FABRIC_CATEGORIES.filter((item) => item.categoryTags.includes(activeTab))

  return (
    <section
      id="fabrics"
      className="bg-[#F7F5F0] py-20 sm:py-24 lg:py-32 border-b border-[#DBD6CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DBD6CD]">
          <SectionHeading
            eyebrow="Fabric Portfolio"
            title="Fabrics Built for Every Application."
            description="Explore a versatile demonstration portfolio of woven, knitted, blended and speciality textiles designed for diverse commercial requirements."
          />

          {/* Frontend-Only Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter fabric categories"
            className="flex flex-wrap gap-2"
          >
            {FABRIC_FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-[6px] text-xs sm:text-sm font-medium border transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#202B45] text-white border-[#202B45]'
                      : 'bg-white text-[#626B75] border-[#DBD6CD] hover:border-[#B8734C] hover:text-[#20252C]'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

        {/* Editorial Asymmetric Fabric Catalogue */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
          {filteredFabrics.map((fabric, idx) => (
            <div
              key={fabric.id}
              className={
                fabric.featured && activeTab === 'All Fabrics' && idx === 3
                  ? 'lg:col-span-2'
                  : ''
              }
            >
              <FabricCard fabric={fabric} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
