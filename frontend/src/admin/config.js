const t = (name, label, extra = {}) => ({ name, label, type: 'text', ...extra })
const area = (name, label, extra = {}) => ({ name, label, type: 'textarea', ...extra })
const img = (name, label = 'Gambar') => ({ name, label, type: 'image' })
const pub = { name: 'published', label: 'Dipublikasikan', type: 'checkbox', hint: 'Item yang tidak dipublikasikan disembunyikan dari situs web.' }
const slug = t('slug', 'Slug', { required: true, hint: 'Huruf kecil, angka, dan tanda hubung, mis. perencanaan-pajak', pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, patternMessage: 'Gunakan huruf kecil, angka, dan tanda hubung' })
const icon = t('icon', 'Nama ikon', { required: true, hint: 'Nama ikon Lucide, mis. BadgeCheck, Briefcase, Network' })
const cta = (p, label) => [t(`${p}.label`, `Teks ${label}`), t(`${p}.href`, `URL ${label}`)]

// Koleksi (CRUD)
export const modules = {
  'hero-slides': { title: 'Gambar hero', singular: 'gambar hero', icon: 'Image', reorder: true, max: 5,
    columns: [{ key: 'image', type: 'image' }, { key: 'alt', label: 'Teks alternatif' }],
    fields: [{ ...img('image', 'Gambar'), required: true }, t('alt', 'Teks alternatif', { hint: 'Deskripsi singkat gambar untuk pembaca layar. Boleh dikosongkan.' }), pub] },
  services: { title: 'Layanan', singular: 'layanan', icon: 'Briefcase', reorder: true,
    columns: [{ key: 'image', type: 'image' }, { key: 'title', label: 'Judul' }, { key: 'slug', label: 'Slug' }],
    fields: [t('title', 'Judul', { required: true }), slug, area('description', 'Deskripsi', { required: true }), img('image'), pub] },
  'trust-indicators': { title: 'Indikator kepercayaan', singular: 'indikator', icon: 'BadgeCheck', reorder: true,
    columns: [{ key: 'icon', label: 'Ikon' }, { key: 'text', label: 'Teks' }],
    fields: [icon, t('text', 'Teks', { required: true }), pub] },
  'target-clients': { title: 'Target klien', singular: 'kategori klien', icon: 'Users', reorder: true,
    columns: [{ key: 'title', label: 'Judul' }, { key: 'icon', label: 'Ikon' }],
    fields: [t('title', 'Judul', { required: true }), icon, area('description', 'Deskripsi', { required: true }), pub] },
  benefits: { title: 'Manfaat', singular: 'manfaat', icon: 'ListChecks', reorder: true,
    columns: [{ key: 'title', label: 'Judul' }],
    fields: [t('title', 'Judul', { required: true }), area('description', 'Deskripsi', { required: true }), pub] },
  stats: { title: 'Statistik', singular: 'statistik', icon: 'ChartColumn', reorder: true,
    columns: [{ key: 'value', label: 'Nilai' }, { key: 'label', label: 'Label' }],
    fields: [t('value', 'Nilai', { required: true, hint: 'mis. 20+ atau 97,5%' }), t('label', 'Label', { required: true }), pub] },
  'case-studies': { title: 'Kisah klien (beranda)', singular: 'kisah klien', icon: 'FileText', reorder: true,
    columns: [{ key: 'photo', type: 'image' }, { key: 'headline', label: 'Judul utama' }, { key: 'clientName', label: 'Klien' }],
    fields: [t('headline', 'Pencapaian keuangan', { required: true }), area('description', 'Deskripsi', { required: true }), t('clientName', 'Nama klien', { required: true }), t('clientRole', 'Jabatan klien', { required: true }), img('photo', 'Foto klien'), pub] },
  cases: { title: 'Studi kasus', singular: 'studi kasus', icon: 'Folder', reorder: true,
    options: { categories: { path: 'case-categories', label: 'name' } },
    columns: [{ key: 'image', type: 'image' }, { key: 'title', label: 'Judul' }, { key: 'slug', label: 'Slug' }],
    fields: [
      t('title', 'Judul', { required: true }), slug, area('description', 'Deskripsi singkat', { required: true, rows: 3, hint: 'Ditampilkan pada kartu studi kasus.' }),
      img('image', 'Gambar kartu / header'), { name: 'categoryIds', label: 'Kategori', type: 'multiSelect', optionsKey: 'categories' },
      t('industry', 'Industri'), t('location', 'Lokasi'), { name: 'website', label: 'Situs web klien', type: 'url' },
      area('clientAbout', 'Tentang klien', { rows: 3 }),
      area('challengesIntro', 'Tantangan: pengantar', { rows: 3 }),
      { name: 'challenges', label: 'Tantangan', type: 'blockList', headingPlaceholder: 'Judul tantangan', addLabel: 'Tambah tantangan' },
      area('approachIntro', 'Pendekatan kami: pengantar', { rows: 3 }),
      { name: 'approach', label: 'Pendekatan kami', type: 'blockList', headingPlaceholder: 'Judul langkah', addLabel: 'Tambah langkah' },
      area('results', 'Hasilnya', { rows: 4 }), pub,
    ] },
  'case-categories': { title: 'Kategori studi kasus', singular: 'kategori', icon: 'Tag', reorder: true,
    columns: [{ key: 'name', label: 'Nama' }, { key: 'slug', label: 'Slug' }],
    fields: [t('name', 'Nama', { required: true }), slug, pub] },
  'team-members': { title: 'Anggota tim', singular: 'anggota tim', icon: 'Users', reorder: true,
    columns: [{ key: 'photo', type: 'image' }, { key: 'name', label: 'Nama' }, { key: 'role', label: 'Jabatan' }],
    fields: [t('name', 'Nama', { required: true }), t('role', 'Jabatan', { required: true }), img('photo', 'Foto'), pub] },
  milestones: { title: 'Tonggak sejarah', singular: 'tonggak sejarah', icon: 'History', reorder: true,
    columns: [{ key: 'image', type: 'image' }, { key: 'year', label: 'Tahun' }, { key: 'title', label: 'Judul' }],
    fields: [t('year', 'Tahun', { required: true, hint: 'mis. 2012' }), t('title', 'Judul', { required: true }),
      area('body', 'Teks', { required: true, rows: 6, hint: 'Pisahkan paragraf dengan satu baris kosong.' }), img('image', 'Gambar'), pub] },
  partners: { title: 'Logo mitra', singular: 'mitra', icon: 'Handshake', reorder: true,
    columns: [{ key: 'logo', type: 'image' }, { key: 'name', label: 'Nama' }],
    fields: [t('name', 'Nama', { required: true }), img('logo', 'Logo'), { name: 'url', label: 'Situs web', type: 'url' }, pub] },
  'blog-posts': { title: 'Artikel blog', singular: 'artikel', icon: 'Newspaper', reorder: false,
    columns: [{ key: 'image', type: 'image' }, { key: 'title', label: 'Judul' }, { key: 'category', label: 'Kategori' }, { key: 'publishedAt', label: 'Tanggal', type: 'date' }],
    fields: [t('title', 'Judul', { required: true }), slug, t('category', 'Kategori', { required: true }), area('excerpt', 'Ringkasan', { rows: 3 }), area('body', 'Isi artikel', { rows: 10 }), img('image'),
      { name: 'publishedAt', label: 'Tanggal terbit', type: 'date' }, t('seoTitle', 'Judul SEO'), area('seoDesc', 'Deskripsi SEO', { rows: 2 }), pub] },
  'social-links': { title: 'Tautan sosial', singular: 'tautan sosial', icon: 'Share2', reorder: true,
    columns: [{ key: 'platform', label: 'Platform' }, { key: 'url', label: 'URL' }],
    fields: [t('platform', 'Platform', { required: true }), { name: 'url', label: 'URL', type: 'url', required: true }, pub] },
  'nav-items': { title: 'Menu navigasi', singular: 'item menu', icon: 'Menu', reorder: true,
    columns: [{ key: 'label', label: 'Label' }, { key: 'href', label: 'Tautan' }],
    fields: [t('label', 'Label', { required: true }), t('href', 'Tautan', { required: true, hint: 'mis. /blog atau https://…' }),
      { name: 'parentId', label: 'Item induk', type: 'parent', hint: 'Pilih induk agar item ini tampil di dropdown-nya.' }, pub] },
}

// Section beranda (konten JSON per key)
export const sectionDefs = {
  hero: { title: 'Hero', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul utama', { required: true }), area('description', 'Deskripsi'), ...cta('primaryCta', 'tombol utama'), ...cta('secondaryCta', 'tombol kedua'), { ...img('image', 'Gambar cadangan'), hint: 'Dipakai hanya jika belum ada gambar di Koleksi → Gambar hero.' }] },
  servicesIntro: { title: 'Judul layanan', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true })] },
  about: { title: 'Tentang', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), area('description', 'Deskripsi', { rows: 5 }), { name: 'bullets', label: 'Poin-poin', type: 'stringList' }, { name: 'images', label: 'Gambar kolase', type: 'imageList', count: 3 }] },
  targetClientsIntro: { title: 'Pengantar target klien', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), area('description', 'Deskripsi', { rows: 5 })] },
  benefitsIntro: { title: 'Judul manfaat', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true })] },
  testimonial: { title: 'Testimoni', fields: [area('quote', 'Kutipan'), t('name', 'Nama'), t('role', 'Jabatan'), img('image', 'Foto')] },
  expertise: { title: 'Kepercayaan & keahlian', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), area('description', 'Deskripsi', { rows: 5 }), { name: 'images', label: 'Gambar kolase', type: 'imageList', count: 3 }] },
  casesIntro: { title: 'Judul studi kasus', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true })] },
  cta: { title: 'Banner CTA', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), ...cta('primaryCta', 'tombol utama'), ...cta('secondaryCta', 'tombol kedua'), img('image', 'Gambar latar')] },
  partnersIntro: { title: 'Judul mitra', fields: [t('title', 'Judul', { required: true })] },
  blogIntro: { title: 'Judul blog', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), ...cta('link', 'tautan')] },
}

// Halaman About (konten JSON per key). group: 'about' -> muncul di menu "Konten halaman About" pada sidebar.
// Daftar anggota tim & tonggak sejarah dikelola di Koleksi (Anggota tim, Tonggak sejarah).
Object.assign(sectionDefs, {
  aboutIntro: { group: 'about', title: 'Pengantar (Siapa kami)', fields: [t('pageTitle', 'Judul halaman', { required: true, hint: 'Ditampilkan pada banner biru di bagian atas halaman.' }), t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), area('description', 'Deskripsi', { rows: 8, hint: 'Pisahkan paragraf dengan satu baris kosong.' }), ...cta('link', 'tautan'), { name: 'images', label: 'Gambar kolase', type: 'imageList', count: 3 }] },
  aboutStats: { group: 'about', title: 'Statistik', fields: [{ name: 'items', label: 'Statistik', type: 'statList', hint: 'Angka atau persentase beserta label singkat, mis. 15+ / Tahun pengalaman.' }] },
  aboutPhilosophy: { group: 'about', title: 'Filosofi bisnis', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), area('description', 'Deskripsi', { rows: 5 }), { name: 'items', label: 'Prinsip', type: 'blockList', headingPlaceholder: 'Judul prinsip', addLabel: 'Tambah prinsip', hint: 'Diberi nomor otomatis (1, 2, 3…).' }] },
  aboutWhy: { group: 'about', title: 'Mengapa bekerja dengan kami', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), { name: 'bullets', label: 'Poin-poin', type: 'stringList' }, ...cta('button', 'tombol'), { name: 'images', label: 'Gambar kolase', type: 'imageList', count: 3 }] },
  aboutTeam: { group: 'about', title: 'Judul tim', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), area('description', 'Deskripsi', { rows: 4, hint: 'Daftar anggota tim dikelola di Koleksi → Anggota tim.' })] },
  aboutHistory: { group: 'about', title: 'Judul riwayat', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true })] },
  aboutCta: { group: 'about', title: 'Banner CTA (About)', fields: [t('eyebrow', 'Teks pembuka'), t('title', 'Judul', { required: true }), ...cta('primaryCta', 'tombol utama'), ...cta('secondaryCta', 'tombol kedua'), img('image', 'Gambar latar')] },
})

// Pengaturan situs
// Halaman Kontak: teks halaman. Telepon/email/alamat ada di Situs → Footer & kontak, ikon sosial di Koleksi → Tautan sosial.
sectionDefs.contactPage = { group: 'contact', title: 'Halaman kontak', fields: [
  t('pageTitle', 'Judul halaman', { required: true, hint: 'Ditampilkan pada banner biru di bagian atas halaman.' }),
  t('eyebrow', 'Teks pembuka'),
  t('title', 'Judul', { required: true }),
  t('formTitle', 'Judul kartu formulir'),
  area('formDescription', 'Deskripsi kartu formulir', { rows: 3 }),
  area('hours', 'Jam operasional', { rows: 2, hint: 'Kosongkan untuk menyembunyikan. Telepon, email, dan alamat diambil dari Footer & kontak.' }),
] }

export const settingDefs = {
  general: { title: 'Umum', fields: [t('siteName', 'Nama situs', { required: true }), t('ctaLabel', 'Teks tombol header', { hint: 'Bawaan: Jadwalkan konsultasi' }), t('ctaHref', 'Tautan tombol header', { hint: 'Bawaan: /contact' })] },
  branding: { title: 'Logo & branding', fields: [img('logo', 'Gambar logo'), t('logoText', 'Teks logo', { hint: 'Ditampilkan di samping logo. Kosongkan untuk memakai nama situs.' })] },
  seo: { title: 'SEO', fields: [t('title', 'Judul halaman', { required: true }), area('description', 'Meta deskripsi', { rows: 3, hint: 'Usahakan 120–160 karakter.' })] },
  terms: { title: 'Syarat & ketentuan', fields: [t('title', 'Judul halaman', { required: true }), { name: 'sections', label: 'Bagian', type: 'blockList', hint: 'Setiap bagian punya judul dan teks. Pisahkan paragraf dengan satu baris kosong.' }] },
  footer: { title: 'Footer & kontak', fields: [area('description', 'Deskripsi perusahaan', { rows: 3 }), t('phone', 'Telepon'), t('email', 'Email'), area('address', 'Alamat', { rows: 2 }), { name: 'info', label: 'Tautan info', type: 'linkList', hint: 'Kosongkan tautan untuk menampilkan teks biasa. Kolom Layanan terisi otomatis dari Layanan.' }, t('copyright', 'Teks hak cipta')] },
}

export function crumbsFor(pathname) {
  const [, , a, b] = pathname.split('/')
  if (!a) return ['Dasbor']
  if (a === 'sections') return [{ about: 'Konten halaman About', contact: 'Konten halaman kontak' }[sectionDefs[b]?.group] ?? 'Konten beranda', sectionDefs[b]?.title ?? 'Tidak ditemukan']
  if (a === 'settings') return ['Pengaturan', settingDefs[b]?.title ?? 'Tidak ditemukan']
  if (a === 'media') return ['Pustaka media']
  if (a === 'messages') return ['Pesan']
  return ['Koleksi', modules[a]?.title ?? 'Tidak ditemukan']
}