// Data awal halaman Studi kasus: kategori + studi kasus contoh (gambar diunggah lewat admin).
export const caseCategories = [
  { name: 'Konsultasi keuangan', slug: 'konsultasi-keuangan' },
  { name: 'Investasi', slug: 'investasi' },
  { name: 'Risiko & kepatuhan', slug: 'risiko-kepatuhan' },
  { name: 'Optimalisasi pajak', slug: 'optimalisasi-pajak' },
]

export const caseProjects = [
  {
    title: 'Beban pajak bisnis turun 18%', slug: 'penurunan-beban-pajak',
    description: 'Strategi pajak yang terstruktur membantu Lumora Laser Technologies menurunkan beban pajak, meningkatkan kepatuhan, dan memperbesar arus kas.',
    categories: ['optimalisasi-pajak'],
    industry: 'Manufaktur', location: 'Bandung, Jawa Barat', website: 'www.client-website.com',
    clientAbout: 'Lumora Laser Technologies merancang dan memproduksi peralatan laser presisi untuk pelanggan industri.',
    challengesIntro: 'Lumora tumbuh dengan cepat, tetapi posisi pajaknya belum mengikuti laju bisnis. Beban pajak terus naik dan perencanaannya sebagian besar bersifat reaktif.',
    challenges: [
      { heading: 'Beban pajak yang terus naik', body: 'Pertumbuhan dari tahun ke tahun mendorong perusahaan ke tarif yang lebih tinggi tanpa rencana untuk mengimbangi dampaknya.' },
      { heading: 'Catatan keuangan yang terpecah', body: 'Data keuangan tersebar di beberapa aplikasi sehingga sulit mengidentifikasi pengurang dan insentif pajak yang bisa dimanfaatkan.' },
      { heading: 'Visibilitas arus kas yang terbatas', body: 'Pembayaran pajak datang tanpa terduga dan menekan modal kerja.' },
    ],
    approachIntro: 'Kami menyusun strategi pajak terstruktur yang terhubung langsung dengan rencana operasional dan arus kas perusahaan.',
    approach: [
      { heading: 'Tinjauan posisi pajak', body: 'Kami meninjau laporan pajak sebelumnya dan struktur saat ini untuk menemukan celah serta peluang yang terlewat.' },
      { heading: 'Strategi dan waktu pelaksanaan', body: 'Kami merencanakan pengurang, insentif, dan waktu pembayaran pajak agar arus kas lebih stabil sepanjang tahun.' },
      { heading: 'Pendampingan berkelanjutan', body: 'Tinjauan tiap kuartal menjaga rencana tetap selaras dengan pertumbuhan dan perubahan regulasi.' },
    ],
    results: 'Dalam tahun pertama, Lumora menurunkan beban pajak bisnisnya sebesar 18%, meningkatkan kepatuhan, dan memperoleh gambaran arus kas yang lebih jelas.',
  },
  { title: 'Kepatuhan penuh di seluruh lokasi', slug: 'kepatuhan-penuh-semua-lokasi', description: 'Membangun pengawasan kepatuhan yang lebih kuat dan kendali operasional yang lebih baik di seluruh lokasi Wander Wave Stores.', categories: ['risiko-kepatuhan'] },
  { title: 'Efisiensi alokasi modal meningkat 15%', slug: 'efisiensi-alokasi-modal', description: 'Konsultasi keuangan strategis membantu Vertex Group Developments memperkuat perencanaan, peramalan, dan keputusan investasi.', categories: ['konsultasi-keuangan'] },
  { title: 'Perencanaan dan peramalan keuangan yang lebih baik', slug: 'perencanaan-peramalan-keuangan', description: 'Grizzly Natural Foods bermitra dengan kami untuk memperbaiki peramalan, memperkuat perencanaan, dan mendukung pertumbuhan jangka panjang.', categories: ['konsultasi-keuangan'] },
  { title: 'Eksposur risiko investasi turun 20%', slug: 'eksposur-risiko-investasi', description: 'Membantu Summit Systems Engineering memperkuat pengawasan investasi, manajemen risiko, dan proses kepatuhan.', categories: ['investasi', 'risiko-kepatuhan'] },
  { title: 'Efisiensi pajak yang lebih baik di seluruh operasional', slug: 'efisiensi-pajak-operasional', description: 'Membantu Evolution Academy menurunkan beban pajak, meningkatkan kepatuhan, dan memperkuat perencanaan keuangan.', categories: ['investasi', 'optimalisasi-pajak'] },
  { title: 'Pengawasan keuangan yang lebih kuat di seluruh operasional', slug: 'pengawasan-keuangan-operasional', description: 'Membantu Vertex Cargo Solutions meningkatkan transparansi keuangan, manajemen risiko, dan kepatuhan.', categories: ['konsultasi-keuangan', 'risiko-kepatuhan'] },
  { title: 'Mengoptimalkan investasi dan strategi pajak', slug: 'investasi-strategi-pajak', description: 'Membantu Evora Software Startup meningkatkan perencanaan investasi dan efisiensi pajak lewat panduan strategis.', categories: ['investasi', 'optimalisasi-pajak'] },
]