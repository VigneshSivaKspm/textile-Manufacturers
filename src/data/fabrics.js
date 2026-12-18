export const FABRIC_FILTER_TABS = [
  'All Fabrics',
  'Woven',
  'Knitted',
  'Blended',
  'Processed',
  'Speciality',
]

export const FABRIC_CATEGORIES = [
  {
    id: 'cotton-fabrics',
    name: 'Cotton Fabrics',
    categoryTags: ['Woven'],
    description:
      'Soft, breathable and versatile cotton textiles suitable for apparel, casualwear, uniforms and everyday applications.',
    specs: [
      { label: 'Composition', value: '100% cotton' },
      { label: 'Weight', value: '100–240 GSM' },
      { label: 'Applications', value: 'Shirts, dresses and garments' },
    ],
    image: '/images/fabric-woven-cotton-macro.webp',
    alt: 'Macro view of 100% woven cotton fabric showing fine warp and weft thread construction',
    aspect: 'aspect-[4/3]',
    featured: true,
  },
  {
    id: 'polyester-fabrics',
    name: 'Polyester Fabrics',
    categoryTags: ['Woven', 'Processed'],
    description:
      'Durable and easy-care synthetic textiles designed for functional apparel, uniforms and commercial applications.',
    specs: [
      { label: 'Composition', value: 'Polyester' },
      { label: 'Weight', value: '90–250 GSM' },
      { label: 'Applications', value: 'Uniforms and performance textiles' },
    ],
    image: '/images/polyester-technical-weave.webp',
    alt: 'Macro close-up of engineered polyester fabric texture in slate indigo',
    aspect: 'aspect-[3/4]',
    featured: false,
  },
  {
    id: 'cotton-blend-fabrics',
    name: 'Cotton-Blend Fabrics',
    categoryTags: ['Blended', 'Woven'],
    description:
      'Blended textiles combining natural comfort with improved durability and practical performance.',
    specs: [
      { label: 'Composition', value: 'Cotton-polyester blend' },
      { label: 'Weight', value: '120–280 GSM' },
      { label: 'Applications', value: 'Apparel and workwear' },
    ],
    image: '/images/cotton-twill-macro.webp',
    alt: 'Close-up of cotton-polyester blended twill weave texture',
    aspect: 'aspect-[4/3]',
    featured: false,
  },
  {
    id: 'woven-fabrics',
    name: 'Woven Fabrics',
    categoryTags: ['Woven'],
    description:
      'Structured fabrics produced through controlled weaving techniques for consistent construction and dimensional stability.',
    specs: [
      { label: 'Constructions', value: 'Plain, twill and satin' },
      { label: 'Weight', value: '100–350 GSM' },
      { label: 'Applications', value: 'Bottomwear, shirts and furnishings' },
    ],
    image: '/images/hero-loom-facility.webp',
    alt: 'Industrial weaving loom producing structured plain and twill woven fabric',
    aspect: 'aspect-[16/10]',
    featured: true,
  },
  {
    id: 'knitted-fabrics',
    name: 'Knitted Fabrics',
    categoryTags: ['Knitted'],
    description:
      'Flexible and comfortable fabrics suitable for everyday garments, sportswear and lifestyle products.',
    specs: [
      { label: 'Constructions', value: 'Jersey, rib and interlock' },
      { label: 'Weight', value: '140–300 GSM' },
      { label: 'Applications', value: 'T-shirts, activewear and knitwear' },
    ],
    image: '/images/single-jersey-knit-macro.webp',
    alt: 'Macro texture of fine single jersey knitted cotton fabric loops',
    aspect: 'aspect-[4/3]',
    featured: false,
  },
  {
    id: 'dyed-printed-fabrics',
    name: 'Dyed and Printed Fabrics',
    categoryTags: ['Processed'],
    description:
      'Custom colourways, patterns and finishes designed for commercial textile collections.',
    specs: [
      { label: 'Finishes', value: 'Reactive dyeing and digital printing' },
      { label: 'Applications', value: 'Fashion, apparel and lifestyle textiles' },
    ],
    image: '/images/dyeing-machinery-vats.webp',
    alt: 'Modern textile dyeing equipment processing custom commercial colourways',
    aspect: 'aspect-[3/4]',
    featured: false,
  },
  {
    id: 'home-textile-fabrics',
    name: 'Home Textile Fabrics',
    categoryTags: ['Woven', 'Blended'],
    description:
      'Comfortable and functional fabrics suitable for bedding, curtains, cushion covers and furnishing applications.',
    specs: [
      { label: 'Materials', value: 'Cotton and blended fibres' },
      { label: 'Weight', value: '120–400 GSM' },
      { label: 'Applications', value: 'Residential and hospitality textiles' },
    ],
    image: '/images/home-textile-rolls.webp',
    alt: 'Stacked rolls of neutral home furnishing cotton and blended fabrics',
    aspect: 'aspect-[16/10]',
    featured: false,
  },
  {
    id: 'speciality-custom-fabrics',
    name: 'Speciality and Custom Fabrics',
    categoryTags: ['Speciality'],
    description:
      'Fabric concepts developed around customer-specific composition, construction, colour and finishing requirements.',
    specs: [
      { label: 'Weight', value: 'Custom GSM' },
      { label: 'Dimension', value: 'Custom width' },
      { label: 'Shade', value: 'Custom colour' },
      { label: 'Surface', value: 'Application-specific finishes' },
    ],
    image: '/images/fabric-sampling-workspace.webp',
    alt: 'Custom textile swatches and technical specification sample desk',
    aspect: 'aspect-[4/3]',
    featured: true,
  },
]
