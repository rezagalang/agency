// Salinan satu kali dari frontend/src/data/homeContent.js, dipakai hanya sebagai data awal seed.
// Placeholder content. Phase 5 replaces this with the CMS API (see hooks/useHomeContent.js).
// Image URLs from Unsplash (free, public domain).
export const homeContent = {
  hero: {
    eyebrow: "Let's make finance feel simpler!",
    title: 'Clear financial guidance for your business',
    description: 'We offer expert finance guidance designed to support performance, long-term stability, and sustainable growth.',
    primaryCta: { label: 'Talk to our expert', href: '/contact' },
    secondaryCta: { label: 'Discover services', href: '/services' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  },
  trust: [
    { icon: 'BadgeCheck', text: 'Proven strategies backed by experience' },
    { icon: 'Handshake', text: 'Delivering results clients can trust' },
    { icon: 'ChartColumn', text: 'Strategic partnerships for lasting impact' },
    { icon: 'Award', text: 'Best-in-class financial professionals' },
  ],
  services: {
    eyebrow: 'Discover our services',
    title: 'Financial expertise you can trust',
    items: [
      { id: 1, title: 'Business financial advisory', slug: 'business-financial-advisory', description: 'Providing clear financial insight and guidance to support informed business decisions and long-term stability.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop' },
      { id: 2, title: 'Financial planning & strategy', slug: 'financial-planning-strategy', description: 'Practical financial strategies designed to support stability, improve decision-making, and achieve long-term goals.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop' },
      { id: 3, title: 'Tax planning & optimization', slug: 'tax-planning-optimization', description: 'Proactive tax strategies focused on reducing liabilities, improving efficiency, and supporting your financial position.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop' },
      { id: 4, title: 'Risk management & compliance', slug: 'risk-management-compliance', description: 'Structured risk reviews and compliance support that keep your business protected as it grows.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop' },
    ],
  },
  about: {
    eyebrow: 'About our agency',
    title: "Your partners in smart financial planning",
    description: 'We support businesses and individuals with practical financial advice, thoughtful planning, and a long-term perspective, helping clients make informed decisions, manage risk, and build stable, sustainable financial futures tailored to their evolving needs.',
    bullets: ['Building trusted relationships', 'Decades of industry experience', 'Practical financial guidance', 'Team of skilled professionals'],
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    ],
  },
  targetClients: {
    eyebrow: 'Who we work with',
    title: 'Smart financial solutions for every business',
    description: 'We work with a diverse range of clients, from small businesses to growing entrepreneurs and individuals, providing tailored financial guidance, practical solutions, and long-term support to help them achieve stability, growth, and confidence in their financial future.',
    items: [
      { id: 1, icon: 'Network', title: 'Startups & small businesses', description: 'Expert financial support and planning for startups and small businesses to manage risks and thrive.' },
      { id: 2, icon: 'HandCoins', title: 'Mid-sized companies', description: 'Providing businesses tailored guidance and expert insight to drive growth and long-term financial success.' },
      { id: 3, icon: 'Briefcase', title: 'Corporate clients', description: 'Supporting large enterprises with expert advice and strategies to drive growth and manage risk.' },
    ],
  },
  benefits: {
    eyebrow: "What you'll gain",
    title: 'The benefits of expert financial support and planning',
    items: [
      { id: 1, title: 'Improve financial visibility', description: 'Understand your finances and uncover opportunities for growth.' },
      { id: 2, title: 'Make informed decisions', description: 'Use reliable insight to support important business decisions with confidence.' },
      { id: 3, title: 'Reduce financial uncertainty', description: 'Gain greater confidence through structured planning and expert guidance.' },
      { id: 4, title: 'Plan for sustainable growth', description: "Build a stronger foundation for long-term stability, growth, and resilience." },
    ],
    testimonial: { quote: 'Good decisions start with clear numbers. We provide the insight and guidance needed to move forward with confidence.', name: 'Rachel Brightwood', role: 'Seven Business – Managing Director', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop&crop=faces&q=85' },
  },
  expertise: {
    eyebrow: 'Trust & expertise',
    title: 'Turning business challenges into growth opportunities',
    description: 'Our commitment goes beyond the numbers. We build lasting relationships, providing proactive guidance and ongoing support to help clients make informed decisions, strengthen financial resilience, and achieve their goals with clarity and confidence.',
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    ],
    stats: [{ id: 1, value: '20+', label: 'Years of experience' }, { id: 2, value: '97.5%', label: 'Returning clients' }],
  },
  caseStudies: {
    eyebrow: 'Client success stories',
    title: 'Real business results, backed by our expert guidance',
    items: [
      { id: 1, headline: 'Unlocked over $250,000 in annual cash flow', description: 'Through proactive tax planning and ongoing guidance, we improved our tax position while maintaining full compliance. The additional cash flow allowed us to reinvest confidently in key business initiatives.', name: 'Sarah Mitchell', role: 'Lumora Lasers – Managing Director', photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop&crop=faces&q=85' },
      { id: 2, headline: '18% reduction in tax liabilities', description: 'The team helped us identify tax-saving opportunities we had previously overlooked and implemented a structured approach that reduced our annual tax liabilities by more than 18%.', name: 'Michael Reynolds', role: 'Evora Software – Operational Director', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
      { id: 3, headline: 'Identified more than 12 tax-saving opportunities', description: 'The review process provided valuable insight into our financial structure and highlighted several areas for improvement. Their recommendations delivered immediate benefits and supported better long-term planning.', name: 'Emma Richardson', role: 'Evolution Agency – Business Owner', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
      { id: 4, headline: 'Expert guidance through complex tax requirements', description: 'Their expertise helped us navigate complex tax regulations and identify practical ways to improve financial efficiency. The ongoing support has been invaluable to our business.', name: 'David Carter', role: 'GreenLeaf Enterprises – Finance Director', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
      { id: 5, headline: 'Meaningful savings without compromising compliance', description: 'Working with their team allowed us to take a more strategic approach to tax planning. Their recommendations helped reduce unnecessary liabilities while supporting our long-term financial goals.', name: 'James Wallace', role: 'Lumen Innovations – Finance Director', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    ],
  },
  cta: {
    eyebrow: 'Trusted guidance for confident decisions',
    title: 'Expert strategic financial support for long-term success',
    primaryCta: { label: 'Talk to our expert', href: '/contact' },
    secondaryCta: { label: 'View case studies', href: '/case-studies' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop',
  },
  partners: { title: "Trusted by the world's leading companies", items: ['Evolution Academy', 'Grizzly Natural Foods', 'educore', 'Lumen Innovations', 'Evora Software', 'BuildPro Solutions', 'FinServe Consulting', 'CloudScale Systems'].map((name, i) => ({ id: i, name, logo: 'https://via.placeholder.com/150x60/f0f0f0/999?text=' + encodeURIComponent(name) })) },
  blog: {
    eyebrow: 'News & articles',
    title: 'Latest insights from our blog',
    link: { label: 'Discover all articles', href: '/blog' },
    items: [
      { id: 1, title: 'Preparing your business for growth and uncertainty', category: 'Insights', date: 'January 11, 2026', slug: 'preparing-for-growth', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
        excerpt: 'Growth creates as much risk as opportunity. The businesses that scale cleanly are the ones that plan their cash flow, tax position, and reporting before the next wave arrives.',
        body: `Growth rarely arrives on a convenient schedule. A new contract, an acquisition, or a sudden jump in demand can strain even a healthy business overnight.\n\nThe companies that scale cleanly share a habit: they prepare the financial groundwork before the growth arrives. That means modelling cash flow under pressure, understanding the tax implications of expansion, and knowing exactly which numbers matter week to week.\n\nStart with a simple stress test. What happens to your runway if revenue stalls for two months while costs keep climbing? If the answer is uncomfortable, that is precisely the moment to build a buffer, renegotiate terms, and tighten your reporting cadence.\n\nUncertainty will not disappear. But with the right preparation it stops being a threat and becomes something you can plan around.` },
      { id: 2, title: 'How technology is changing financial management', category: 'Industry news', date: 'June 22, 2025', slug: 'technology-financial-management', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        excerpt: 'Automation and real-time reporting are no longer luxuries for enterprise finance teams. Here is what smaller firms should adopt first, and what to ignore for now.',
        body: `Financial technology has moved from back-office convenience to strategic advantage. Real-time dashboards, automated reconciliation, and AI-assisted forecasting are now accessible to firms of every size.\n\nThe temptation is to adopt everything at once. That usually ends in wasted budget and a team that trusts none of it. A better approach is to automate the repetitive first: invoice processing, bank reconciliation, and expense categorisation free up the hours your team needs for analysis.\n\nOnce your data is clean and consistent, forecasting tools become genuinely useful. Garbage in, garbage out still applies — but with good inputs, scenario planning that used to take weeks now takes an afternoon.\n\nThe goal is not more software. It is faster, clearer decisions backed by numbers you can trust.` },
      { id: 3, title: 'Expanding our financial advisory services', category: 'Company news', date: 'March 26, 2025', slug: 'expanding-advisory', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        excerpt: 'We are broadening our advisory practice to cover strategic planning, risk management, and investment oversight — with the same team, and the same standard of care.',
        body: `Our clients kept asking the same question in different forms: can you help us with the next decision, not just the last set of books?\n\nThat is why we are expanding our advisory practice. Alongside our core accounting and tax work, we now offer strategic planning, risk management, and investment oversight engagements designed for businesses at an inflection point.\n\nThe team you already work with stays the same. What changes is the depth of the conversation: quarterly strategy sessions, documented scenarios, and a clear view of how today's choices shape tomorrow's numbers.\n\nExisting clients can add advisory services to their current engagement at any time. Get in touch to talk through what would be most useful for your business.` },
      { id: 4, title: 'Why proactive tax planning matters for business success', category: 'Expert advice', date: 'January 17, 2025', slug: 'proactive-tax-planning', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
        excerpt: 'Filing season is too late to make decisions. The tax outcomes that matter are set months earlier — by structure, timing, and the records you keep along the way.',
        body: `Tax planning that happens at filing time is really tax reporting. By then the year's decisions are made, the invoices are sent, and the opportunities are gone.\n\nProactive planning works in the opposite direction. Throughout the year we look at structure, timing, and record-keeping: which entity is right for the next stage of the business, when to recognise income or accelerate expenses, and how to keep the documentation that makes every claim defensible.\n\nFor most small businesses the gains are unglamorous and real — cleaner deductions, fewer surprises, and a filing season that takes days instead of weeks.\n\nThe best time to start planning is the quarter you are in, not the one you are filing for.` },
    ],
  },
  footer: {
    description: '',
    phone: '+1-234-234-5678',
    email: 'info@mywebsite.com',
    address: '100 Business Plaza, Suite 200, New Rochelle, NY 10801',
    info: [{ label: 'About us', href: '/about' }, { label: 'Case studies', href: '/case-studies' }, { label: 'News & articles', href: '/blog' }, { label: 'Contact', href: '/contact' }, { label: 'Terms & conditions', href: '/terms' }],
    services: ['Business financial advisory', 'Financial planning & strategy', 'Tax planning & optimization', 'Investment strategy & planning', 'Risk management & compliance', 'Budgeting & cash flow management'],
    social: ['X', 'Facebook', 'YouTube', 'Instagram'],
    copyright: '© 2026 Business. All rights reserved.',
  },
}