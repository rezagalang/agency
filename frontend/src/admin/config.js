const t = (name, label, extra = {}) => ({ name, label, type: 'text', ...extra })
const area = (name, label, extra = {}) => ({ name, label, type: 'textarea', ...extra })
const img = (name, label = 'Image') => ({ name, label, type: 'image' })
const pub = { name: 'published', label: 'Published', type: 'checkbox', hint: 'Unpublished items are hidden from the website.' }
const slug = t('slug', 'Slug', { required: true, hint: 'Lowercase letters, numbers and hyphens, e.g. tax-planning', pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, patternMessage: 'Use lowercase letters, numbers and hyphens' })
const icon = t('icon', 'Icon name', { required: true, hint: 'A Lucide icon name, e.g. BadgeCheck, Briefcase, Network' })
const cta = (p, label) => [t(`${p}.label`, `${label} label`), t(`${p}.href`, `${label} link`)]

// Koleksi (CRUD)
export const modules = {
  services: { title: 'Services', singular: 'service', icon: 'Briefcase', reorder: true,
    columns: [{ key: 'image', type: 'image' }, { key: 'title', label: 'Title' }, { key: 'slug', label: 'Slug' }],
    fields: [t('title', 'Title', { required: true }), slug, area('description', 'Description', { required: true }), img('image'), pub] },
  'trust-indicators': { title: 'Trust indicators', singular: 'indicator', icon: 'BadgeCheck', reorder: true,
    columns: [{ key: 'icon', label: 'Icon' }, { key: 'text', label: 'Text' }],
    fields: [icon, t('text', 'Text', { required: true }), pub] },
  'target-clients': { title: 'Target clients', singular: 'client category', icon: 'Users', reorder: true,
    columns: [{ key: 'title', label: 'Title' }, { key: 'icon', label: 'Icon' }],
    fields: [t('title', 'Title', { required: true }), icon, area('description', 'Description', { required: true }), pub] },
  benefits: { title: 'Benefits', singular: 'benefit', icon: 'ListChecks', reorder: true,
    columns: [{ key: 'title', label: 'Title' }],
    fields: [t('title', 'Title', { required: true }), area('description', 'Description', { required: true }), pub] },
  stats: { title: 'Statistics', singular: 'statistic', icon: 'ChartColumn', reorder: true,
    columns: [{ key: 'value', label: 'Value' }, { key: 'label', label: 'Label' }],
    fields: [t('value', 'Value', { required: true, hint: 'e.g. 20+ or 97.5%' }), t('label', 'Label', { required: true }), pub] },
  'case-studies': { title: 'Client stories (home)', singular: 'client story', icon: 'FileText', reorder: true,
    columns: [{ key: 'photo', type: 'image' }, { key: 'headline', label: 'Headline' }, { key: 'clientName', label: 'Client' }],
    fields: [t('headline', 'Financial achievement', { required: true }), area('description', 'Description', { required: true }), t('clientName', 'Client name', { required: true }), t('clientRole', 'Client role', { required: true }), img('photo', 'Client photo'), pub] },
  cases: { title: 'Case studies', singular: 'case study', icon: 'Folder', reorder: true,
    options: { categories: { path: 'case-categories', label: 'name' } },
    columns: [{ key: 'image', type: 'image' }, { key: 'title', label: 'Title' }, { key: 'slug', label: 'Slug' }],
    fields: [
      t('title', 'Title', { required: true }), slug, area('description', 'Short description', { required: true, rows: 3, hint: 'Shown on the case study cards.' }),
      img('image', 'Card / header image'), { name: 'categoryIds', label: 'Categories', type: 'multiSelect', optionsKey: 'categories' },
      t('industry', 'Industry'), t('location', 'Location'), { name: 'website', label: 'Client website', type: 'url' },
      area('clientAbout', 'About the client', { rows: 3 }),
      area('challengesIntro', 'Challenges: intro', { rows: 3 }),
      { name: 'challenges', label: 'Challenges', type: 'blockList', headingPlaceholder: 'Challenge title', addLabel: 'Add challenge' },
      area('approachIntro', 'Our approach: intro', { rows: 3 }),
      { name: 'approach', label: 'Our approach', type: 'blockList', headingPlaceholder: 'Step title', addLabel: 'Add step' },
      area('results', 'The results', { rows: 4 }), pub,
    ] },
  'case-categories': { title: 'Case categories', singular: 'category', icon: 'Tag', reorder: true,
    columns: [{ key: 'name', label: 'Name' }, { key: 'slug', label: 'Slug' }],
    fields: [t('name', 'Name', { required: true }), slug, pub] },
  'team-members': { title: 'Team members', singular: 'team member', icon: 'Users', reorder: true,
    columns: [{ key: 'photo', type: 'image' }, { key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }],
    fields: [t('name', 'Name', { required: true }), t('role', 'Role', { required: true }), img('photo', 'Photo'), pub] },
  milestones: { title: 'History milestones', singular: 'milestone', icon: 'History', reorder: true,
    columns: [{ key: 'image', type: 'image' }, { key: 'year', label: 'Year' }, { key: 'title', label: 'Title' }],
    fields: [t('year', 'Year', { required: true, hint: 'e.g. 2012' }), t('title', 'Title', { required: true }),
      area('body', 'Text', { required: true, rows: 6, hint: 'Separate paragraphs with a blank line.' }), img('image', 'Image'), pub] },
  partners: { title: 'Partner logos', singular: 'partner', icon: 'Handshake', reorder: true,
    columns: [{ key: 'logo', type: 'image' }, { key: 'name', label: 'Name' }],
    fields: [t('name', 'Name', { required: true }), img('logo', 'Logo'), { name: 'url', label: 'Website', type: 'url' }, pub] },
  'blog-posts': { title: 'Blog articles', singular: 'article', icon: 'Newspaper', reorder: false,
    columns: [{ key: 'image', type: 'image' }, { key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'publishedAt', label: 'Date', type: 'date' }],
    fields: [t('title', 'Title', { required: true }), slug, t('category', 'Category', { required: true }), area('excerpt', 'Excerpt', { rows: 3 }), area('body', 'Body', { rows: 10 }), img('image'),
      { name: 'publishedAt', label: 'Publish date', type: 'date' }, t('seoTitle', 'SEO title'), area('seoDesc', 'SEO description', { rows: 2 }), pub] },
  'social-links': { title: 'Social links', singular: 'social link', icon: 'Share2', reorder: true,
    columns: [{ key: 'platform', label: 'Platform' }, { key: 'url', label: 'URL' }],
    fields: [t('platform', 'Platform', { required: true }), { name: 'url', label: 'URL', type: 'url', required: true }, pub] },
  'nav-items': { title: 'Navigation menu', singular: 'menu item', icon: 'Menu', reorder: true,
    columns: [{ key: 'label', label: 'Label' }, { key: 'href', label: 'Link' }],
    fields: [t('label', 'Label', { required: true }), t('href', 'Link', { required: true, hint: 'e.g. /blog or https://…' }),
      { name: 'parentId', label: 'Parent item', type: 'parent', hint: 'Choose a parent to show this item in its dropdown.' }, pub] },
}

// Section beranda (konten JSON per key)
export const sectionDefs = {
  hero: { title: 'Hero', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Headline', { required: true }), area('description', 'Description'), ...cta('primaryCta', 'Primary button'), ...cta('secondaryCta', 'Secondary button'), img('image', 'Hero image')] },
  servicesIntro: { title: 'Services heading', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true })] },
  about: { title: 'About', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), area('description', 'Description', { rows: 5 }), { name: 'bullets', label: 'Bullet points', type: 'stringList' }, { name: 'images', label: 'Collage images', type: 'imageList', count: 3 }] },
  targetClientsIntro: { title: 'Target clients intro', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), area('description', 'Description', { rows: 5 })] },
  benefitsIntro: { title: 'Benefits heading', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true })] },
  testimonial: { title: 'Testimonial', fields: [area('quote', 'Quote'), t('name', 'Name'), t('role', 'Role'), img('image', 'Portrait')] },
  expertise: { title: 'Trust & expertise', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), area('description', 'Description', { rows: 5 }), { name: 'images', label: 'Collage images', type: 'imageList', count: 3 }] },
  casesIntro: { title: 'Case studies heading', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true })] },
  cta: { title: 'CTA banner', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), ...cta('primaryCta', 'Primary button'), ...cta('secondaryCta', 'Secondary button'), img('image', 'Background image')] },
  partnersIntro: { title: 'Partners heading', fields: [t('title', 'Heading', { required: true })] },
  blogIntro: { title: 'Blog heading', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), ...cta('link', 'Link')] },
}

// Halaman About (konten JSON per key). group: 'about' -> muncul di menu "About page" pada sidebar.
// Daftar anggota tim & milestone dikelola di Collections (Team members, History milestones).
Object.assign(sectionDefs, {
  aboutIntro: { group: 'about', title: 'Intro (Who we are)', fields: [t('pageTitle', 'Page title', { required: true, hint: 'Shown in the blue banner at the top of the page.' }), t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), area('description', 'Description', { rows: 8, hint: 'Separate paragraphs with a blank line.' }), ...cta('link', 'Link'), { name: 'images', label: 'Collage images', type: 'imageList', count: 3 }] },
  aboutStats: { group: 'about', title: 'Statistics', fields: [{ name: 'items', label: 'Statistics', type: 'statList', hint: 'A number or percentage plus a short label, e.g. 15+ / Years of experience.' }] },
  aboutPhilosophy: { group: 'about', title: 'Business philosophy', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), area('description', 'Description', { rows: 5 }), { name: 'items', label: 'Principles', type: 'blockList', headingPlaceholder: 'Principle title', addLabel: 'Add principle', hint: 'Numbered automatically (1, 2, 3…).' }] },
  aboutWhy: { group: 'about', title: 'Why work with us', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), { name: 'bullets', label: 'Bullet points', type: 'stringList' }, ...cta('button', 'Button'), { name: 'images', label: 'Collage images', type: 'imageList', count: 3 }] },
  aboutTeam: { group: 'about', title: 'Team heading', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), area('description', 'Description', { rows: 4, hint: 'The people themselves are managed under Collections → Team members.' })] },
  aboutHistory: { group: 'about', title: 'History heading', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true })] },
  aboutCta: { group: 'about', title: 'CTA banner (About)', fields: [t('eyebrow', 'Eyebrow'), t('title', 'Heading', { required: true }), ...cta('primaryCta', 'Primary button'), ...cta('secondaryCta', 'Secondary button'), img('image', 'Background image')] },
})

// Pengaturan situs
// Halaman Contact: teks halaman. Telepon/email/alamat ada di Site → Footer & contact, ikon sosial di Collections → Social links.
sectionDefs.contactPage = { group: 'contact', title: 'Contact page', fields: [
  t('pageTitle', 'Page title', { required: true, hint: 'Shown in the blue banner at the top of the page.' }),
  t('eyebrow', 'Eyebrow'),
  t('title', 'Heading', { required: true }),
  t('formTitle', 'Form card title'),
  area('formDescription', 'Form card description', { rows: 3 }),
  area('hours', 'Business hours', { rows: 2, hint: 'Leave empty to hide. Phone, email and address come from Footer & contact.' }),
] }

export const settingDefs = {
  general: { title: 'General', fields: [t('siteName', 'Site name', { required: true }), t('ctaLabel', 'Header button label', { hint: 'Default: Book a consultation' }), t('ctaHref', 'Header button link', { hint: 'Default: /contact' })] },
  branding: { title: 'Logo & branding', fields: [img('logo', 'Logo image'), t('logoText', 'Logo text', { hint: 'Shown next to the logo. Leave empty to use the site name.' })] },
  seo: { title: 'SEO', fields: [t('title', 'Page title', { required: true }), area('description', 'Meta description', { rows: 3, hint: 'Aim for 120–160 characters.' })] },
  terms: { title: 'Terms & conditions', fields: [t('title', 'Page title', { required: true }), { name: 'sections', label: 'Sections', type: 'blockList', hint: 'Each section has a heading and text. Separate paragraphs with a blank line.' }] },
  footer: { title: 'Footer & contact', fields: [area('description', 'Company description', { rows: 3 }), t('phone', 'Phone'), t('email', 'Email'), area('address', 'Address', { rows: 2 }), { name: 'info', label: 'Info links', type: 'linkList', hint: 'Leave the link empty to show plain text. The Services column is filled automatically from Services.' }, t('copyright', 'Copyright text')] },
}

export function crumbsFor(pathname) {
  const [, , a, b] = pathname.split('/')
  if (!a) return ['Dashboard']
  if (a === 'sections') return [{ about: 'About page content', contact: 'Contact page content' }[sectionDefs[b]?.group] ?? 'Homepage content', sectionDefs[b]?.title ?? 'Not found']
  if (a === 'settings') return ['Settings', settingDefs[b]?.title ?? 'Not found']
  if (a === 'media') return ['Media library']
  if (a === 'messages') return ['Messages']
  return ['Collections', modules[a]?.title ?? 'Not found']
}