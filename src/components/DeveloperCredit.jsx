import React from 'react'
import { BRAND } from '../config/brand'

/**
 * Mandatory attribution component for Legendary One.
 * Preserves exact spelling, capitalisation, fixed gradient CSS variable,
 * single-line centering, and clickable link exclusively on "Legendary One".
 */
export default function DeveloperCredit() {
  return (
    <div className="border-t border-white/10 pt-6 mt-8 text-center">
      <p className="text-xs sm:text-sm tracking-wide text-[#9BA3AE] whitespace-nowrap">
        {BRAND.developer.prefix}{' '}
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  )
}
