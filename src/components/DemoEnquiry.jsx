import React from 'react'
import { ShieldAlert, Lock } from 'lucide-react'

const FIELD_CLASSES =
  'w-full px-3.5 py-2.5 bg-[#F7F5F0] border border-[#DBD6CD] rounded-[6px] text-sm text-[#626B75] cursor-not-allowed opacity-85'

export default function DemoEnquiry() {
  return (
    <div className="bg-white border border-[#DBD6CD] rounded-[8px] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#DBD6CD]">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#B8734C]">
            B2B Specification Preview
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#20252C] mt-1">
            Demonstration Enquiry Form
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-3 py-1.5 rounded-[4px] bg-[#E8E5DF] text-[#202B45]">
          <Lock className="w-3.5 h-3.5 text-[#B8734C]" aria-hidden="true" />
          Read-Only Demo
        </span>
      </div>

      {/* Explicit Non-Collecting Notice */}
      <div
        role="note"
        className="mb-6 p-4 rounded-[6px] bg-[#202B45]/5 border border-[#202B45]/20 flex items-start gap-3"
      >
        <ShieldAlert className="w-5 h-5 text-[#B8734C] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm font-medium text-[#20252C]">
          Demonstration enquiry interface. No information is collected or submitted.
        </p>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Demonstration B2B enquiry layout (non-submitting)"
        className="space-y-4"
      >
        <fieldset disabled className="space-y-4">
          <legend className="sr-only">
            Conceptual B2B fabric enquiry fields (disabled for demonstration)
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="demo-business-name"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
              >
                Business Name
              </label>
              <input
                id="demo-business-name"
                type="text"
                readOnly
                value=""
                placeholder="e.g., Horizon Apparel Manufacturing Ltd."
                className={FIELD_CLASSES}
              />
            </div>

            <div>
              <label
                htmlFor="demo-contact-person"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
              >
                Contact Person
              </label>
              <input
                id="demo-contact-person"
                type="text"
                readOnly
                value=""
                placeholder="e.g., Sourcing & Procurement Lead"
                className={FIELD_CLASSES}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="demo-business-email"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
              >
                Business Email
              </label>
              <input
                id="demo-business-email"
                type="email"
                readOnly
                value=""
                placeholder="procurement@example.com"
                className={FIELD_CLASSES}
              />
            </div>

            <div>
              <label
                htmlFor="demo-fabric-category"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
              >
                Fabric Category
              </label>
              <select id="demo-fabric-category" className={FIELD_CLASSES} defaultValue="Cotton Fabrics">
                <option>Cotton Fabrics</option>
                <option>Polyester Fabrics</option>
                <option>Cotton-Blend Fabrics</option>
                <option>Woven Fabrics</option>
                <option>Knitted Fabrics</option>
                <option>Dyed and Printed Fabrics</option>
                <option>Home Textile Fabrics</option>
                <option>Speciality and Custom Fabrics</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="demo-composition"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
              >
                Required Composition
              </label>
              <input
                id="demo-composition"
                type="text"
                readOnly
                value=""
                placeholder="e.g., 100% Combed Cotton"
                className={FIELD_CLASSES}
              />
            </div>

            <div>
              <label
                htmlFor="demo-gsm"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
              >
                Approximate Fabric GSM
              </label>
              <input
                id="demo-gsm"
                type="text"
                readOnly
                value=""
                placeholder="e.g., 180–220 GSM"
                className={FIELD_CLASSES}
              />
            </div>

            <div>
              <label
                htmlFor="demo-quantity"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
              >
                Estimated Quantity
              </label>
              <input
                id="demo-quantity"
                type="text"
                readOnly
                value=""
                placeholder="e.g., 3,000 Metres"
                className={FIELD_CLASSES}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="demo-timeline"
              className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
            >
              Preferred Delivery Timeline
            </label>
            <input
              id="demo-timeline"
              type="text"
              readOnly
              value=""
              placeholder="e.g., Q2 Commercial Schedule (Illustrative)"
              className={FIELD_CLASSES}
            />
          </div>

          <div>
            <label
              htmlFor="demo-requirements"
              className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#626B75] mb-1.5"
            >
              Additional Requirements
            </label>
            <textarea
              id="demo-requirements"
              rows={3}
              readOnly
              value=""
              placeholder="Width, finish, shade matching or commercial packaging notes (demonstration field)"
              className={FIELD_CLASSES}
            />
          </div>
        </fieldset>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="px-6 py-3.5 bg-[#202B45]/60 text-white font-heading font-semibold text-sm rounded-[6px] cursor-not-allowed border border-[#202B45]/40"
          >
            Request Quotation — Demo
          </button>
          <span className="font-mono-tech text-[11px] text-[#626B75]">
            Static presentation preview · No data transmitted
          </span>
        </div>
      </form>
    </div>
  )
}
