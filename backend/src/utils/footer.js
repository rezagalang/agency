// Link footer lama disimpan sebagai teks saja. Label dipetakan ke rute yang ada;
// label tanpa halaman dibiarkan href kosong (dirender sebagai teks, bukan link mati).
const LEGACY_ROUTES = {
  'about us': '/about',
  'case studies': '/case-studies',
  'news & articles': '/blog',
  contact: '/contact',
  'terms & conditions': '/terms',
  home: '/',
  services: '/services',
  blog: '/blog',
}

export const normalizeInfo = (list = []) =>
  list.map((i) => (typeof i === 'string'
    ? { label: i, href: LEGACY_ROUTES[i.trim().toLowerCase()] ?? '' }
    : { label: i.label ?? '', href: i.href ?? '' }))

export const normalizeFooter = (value) => (value ? { ...value, info: normalizeInfo(value.info) } : value)