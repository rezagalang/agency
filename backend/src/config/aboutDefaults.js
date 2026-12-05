// Default content for the About page. Used as the seed data and as a fallback when a section
// has not been saved in the admin yet. Images are left empty (placeholders) — upload them via
// Admin → Media library, then pick them in the About page forms / Team members / History.
export const ABOUT_KEYS = ['aboutIntro', 'aboutStats', 'aboutPhilosophy', 'aboutWhy', 'aboutTeam', 'aboutHistory', 'aboutCta']

export const aboutDefaults = {
  aboutIntro: {
    pageTitle: 'About our company',
    eyebrow: 'Who we are',
    title: 'We help businesses make smart financial decisions',
    description:
      "Our company helps businesses handle growth, change, and challenges. We combine experience with practical insight to understand each client's needs and deliver solutions that make a real difference.\n\n" +
      'We focus on clear advice, open communication, and long-term partnerships. Every plan is tailored to your goals and designed to be simple and actionable. We aim for lasting results, helping businesses improve performance, work more efficiently, and move forward with confidence.',
    link: { label: 'Discover our services', href: '/services' },
    images: [null, null, null],
  },
  aboutStats: {
    items: [
      { value: '15+', label: 'Years of experience' },
      { value: '450+', label: 'Successful cases' },
      { value: '750K', label: 'Clients worldwide' },
      { value: '98.5%', label: 'Customers satisfaction' },
    ],
  },
  aboutPhilosophy: {
    eyebrow: 'Core values & principles',
    title: 'Our business philosophy',
    description:
      'Our work is guided by clear principles that shape how we think, act, and partner with our clients. These values define our approach, inspire our decisions, and ensure we consistently deliver meaningful, lasting results.',
    items: [
      { heading: 'Financial transparency', body: 'Every report is presented openly, enabling clients to make informed decisions.' },
      { heading: 'Excellence in client care', body: 'We put clients first, building trust and partnerships through understanding, responsiveness, and thoughtful guidance.' },
      { heading: 'Precision & reliability', body: 'Every solution we provide is carefully crafted to ensure accuracy, practical impact, and lasting value.' },
    ],
  },
  aboutWhy: {
    eyebrow: 'Why work with us',
    title: 'Partner with us for practical, reliable results',
    bullets: [
      'Decisions based on careful analysis',
      'We focus on your goals',
      'Clear reporting and open communication',
      'Solutions tailored to your needs',
      'Experienced professionals across industries',
    ],
    button: { label: 'Book a consultation', href: '/contact' },
    images: [null, null, null],
  },
  aboutTeam: {
    eyebrow: 'Get to know us',
    title: 'Your team of dedicated experts',
    description:
      'Our team brings expertise and practical experience to help businesses achieve their goals. We provide guidance, insight, and tailored solutions that make a real impact.',
  },
  aboutHistory: {
    eyebrow: 'Milestones',
    title: 'Discover our history',
  },
  aboutCta: {
    eyebrow: 'Practical advice. Meaningful results.',
    title: 'Strategic financial solutions for long-term success',
    primaryCta: { label: 'Request a consultation', href: '/contact' },
    secondaryCta: { label: 'Explore our services', href: '/services' },
    image: null,
  },
}

export const aboutTeamMembers = [
  { name: 'Miriam Lee', role: 'Senior Business Consultant', photo: null },
  { name: 'Alexander Cole', role: 'Managing Director', photo: null },
  { name: 'Sophia Turner', role: 'Financial Strategy Lead', photo: null },
  { name: 'Olivia Bennett', role: 'Data and Analytics Consultant', photo: null },
  { name: 'Tiffany Green', role: 'Senior Business Consultant', photo: null },
]

export const aboutMilestones = [
  {
    year: '2012', title: 'Our first steps', image: null,
    body:
      'We launched our firm with a focus on helping startups and small businesses navigate financial challenges. From day one, our goal has been to provide clear guidance and practical solutions.\n\n' +
      'We built our approach on trust, transparency, and personalized service, laying the foundation for long-term client partnerships.',
  },
  {
    year: '2017', title: 'Recognized for excellence', image: null,
    body:
      'Our work was recognized with a top industry award for innovative financial advisory solutions, highlighting our commitment to results-driven consulting.\n\n' +
      'By combining analytics, strategic planning, and hands-on support, we continued to help businesses optimize performance and manage risks effectively.',
  },
  {
    year: '2022', title: 'New offices & expanded services', image: null,
    body:
      'As our client base grew, we opened new offices to better serve businesses across multiple regions.\n\n' +
      'We also expanded our services to include advanced financial planning, risk management, and performance tracking, delivering more comprehensive support to our clients.',
  },
  {
    year: '2026', title: 'Expansion & growth', image: null,
    body:
      'We continue to grow, partnering with more businesses and strengthening our team of experts.\n\n' +
      'Our focus remains on providing tailored financial strategies, actionable insights, and sustainable results, helping clients thrive in an ever-changing market.',
  },
]
