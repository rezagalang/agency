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
      { id: 1, title: 'Preparing your business for growth and uncertainty', category: 'Insights', date: 'January 11, 2026', slug: 'preparing-for-growth', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop' },
      { id: 2, title: 'How technology is changing financial management', category: 'Industry news', date: 'June 22, 2025', slug: 'technology-financial-management', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop' },
      { id: 3, title: 'Expanding our financial advisory services', category: 'Company news', date: 'March 26, 2025', slug: 'expanding-advisory', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop' },
      { id: 4, title: 'Why proactive tax planning matters for business success', category: 'Expert advice', date: 'January 17, 2025', slug: 'proactive-tax-planning', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop' },
    ],
  },
  footer: {
    description: '',
    phone: '+1-234-234-5678',
    email: 'info@mywebsite.com',
    address: '100 Business Plaza, Suite 200, New Rochelle, NY 10801',
    info: ['About us', 'Case studies', 'News & articles', 'Contact', 'Terms & conditions'],
    services: ['Business financial advisory', 'Financial planning & strategy', 'Tax planning & optimization', 'Investment strategy & planning', 'Risk management & compliance', 'Budgeting & cash flow management'],
    social: ['X', 'Facebook', 'YouTube', 'Instagram'],
    copyright: '© 2026 Business. All rights reserved.',
  },
}
