// Data awal halaman Case studies: kategori + case study contoh (gambar diunggah lewat admin).
export const caseCategories = [
  { name: 'Financial advisory', slug: 'financial-advisory' },
  { name: 'Investment', slug: 'investment' },
  { name: 'Risk & compliance', slug: 'risk-compliance' },
  { name: 'Tax optimization', slug: 'tax-optimization' },
]

export const caseProjects = [
  {
    title: '18% reduction in business tax liabilities', slug: 'tax-liabilities-reduction',
    description: 'A structured tax strategy helped Lumora Laser Technologies reduce liabilities, improve compliance, and increase cash flow.',
    categories: ['tax-optimization'],
    industry: 'Manufacturing', location: 'Austin, TX, USA', website: 'www.client-website.com',
    clientAbout: 'Lumora Laser Technologies designs and manufactures precision laser equipment for industrial customers.',
    challengesIntro: 'Lumora was growing quickly, but its tax position had not kept pace with the business. Liabilities were rising and planning was mostly reactive.',
    challenges: [
      { heading: 'Rising tax liabilities', body: 'Year-over-year growth pushed the company into higher brackets without a plan to offset the impact.' },
      { heading: 'Fragmented records', body: 'Financial data was spread across several tools, which made it hard to identify eligible deductions and credits.' },
      { heading: 'Limited cash flow visibility', body: 'Tax payments arrived unexpectedly and put pressure on working capital.' },
    ],
    approachIntro: 'We built a structured tax strategy tied directly to the company’s operating and cash flow plan.',
    approach: [
      { heading: 'Tax position review', body: 'We reviewed prior filings and current structure to find gaps and missed opportunities.' },
      { heading: 'Strategy and timing', body: 'We planned deductions, credits, and payment timing to smooth cash flow across the year.' },
      { heading: 'Ongoing guidance', body: 'Quarterly reviews keep the plan aligned with growth and regulatory changes.' },
    ],
    results: 'Within the first year, Lumora reduced its business tax liabilities by 18%, improved compliance, and gained clearer visibility into its cash flow.',
  },
  { title: 'Achieved full compliance across all locations', slug: 'full-compliance-all-locations', description: 'Creating stronger compliance oversight and greater operational control across Wander Wave Stores locations.', categories: ['risk-compliance'] },
  { title: '15% improvement in capital allocation efficiency', slug: 'capital-allocation-efficiency', description: 'Strategic financial advisory helped Vertex Group Developments strengthen planning, forecasting, and investment decisions.', categories: ['financial-advisory'] },
  { title: 'Improved financial planning and forecasting', slug: 'financial-planning-forecasting', description: 'Grizzly Natural Foods partnered with us to improve forecasting, strengthen planning, and support long-term growth.', categories: ['financial-advisory'] },
  { title: 'Reduced investment risk exposure by 20%', slug: 'investment-risk-exposure', description: 'Helping Summit Systems Engineering strengthen investment oversight, risk management, and compliance processes.', categories: ['investment', 'risk-compliance'] },
  { title: 'Improved tax efficiency across operations', slug: 'tax-efficiency-operations', description: 'Helping Evolution Academy reduce tax liabilities, improve compliance, and strengthen financial planning.', categories: ['investment', 'tax-optimization'] },
  { title: 'Strengthened financial oversight across operations', slug: 'financial-oversight-operations', description: 'Helping Vertex Cargo Solutions improve financial visibility, risk management, and compliance.', categories: ['financial-advisory', 'risk-compliance'] },
  { title: 'Optimizing investments and tax strategy', slug: 'investments-tax-strategy', description: 'Helping Evora Software Startup improve investment planning and tax efficiency through strategic guidance.', categories: ['investment', 'tax-optimization'] },
]