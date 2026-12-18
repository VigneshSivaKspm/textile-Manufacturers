import React from 'react'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left'
  const eyebrowColor = dark ? 'text-[#D8CCB8]' : 'text-[#B8734C]'
  const titleColor = dark ? 'text-white' : 'text-[#20252C]'
  const descColor = dark ? 'text-[#B8C0CB]' : 'text-[#626B75]'

  return (
    <div className={`max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium mb-3 ${eyebrowColor}`}
        >
          <span className="inline-block w-6 h-[1px] bg-[#B8734C]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] tracking-tight ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  )
}
