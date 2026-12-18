import React, { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null)

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="divide-y divide-[#DBD6CD] border-y border-[#DBD6CD]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id
        const panelId = `faq-panel-${item.id}`
        const buttonId = `faq-btn-${item.id}`

        return (
          <div key={item.id} className="bg-transparent">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full py-5 sm:py-6 flex items-start justify-between gap-6 text-left group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-[#B8734C] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-heading text-base sm:text-lg font-semibold transition-colors ${
                      isOpen
                        ? 'text-[#202B45]'
                        : 'text-[#20252C] group-hover:text-[#B8734C]'
                    }`}
                  >
                    {item.question}
                  </span>
                </div>
                <span
                  className={`mt-0.5 p-1.5 rounded-[4px] border shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-[#202B45] text-white border-[#202B45]'
                      : 'bg-white text-[#20252C] border-[#DBD6CD] group-hover:border-[#B8734C]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={isOpen ? 'pb-6 pl-8 sm:pl-9 pr-4 panel-fade-in' : ''}
            >
              <p className="text-sm sm:text-[15px] text-[#626B75] leading-relaxed max-w-3xl">
                {item.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
