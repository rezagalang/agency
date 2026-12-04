// Konten awal (initial content) untuk seed — bahasa Indonesia profesional.
// Struktur harus selaras dengan frontend/src/pages/HomePage.jsx dan bentuk respons
// GET /api/public/home (lihat backend/src/routes/public.js).
// Gambar memakai URL Unsplash/publik yang sudah dipakai di project ini (bukan URL palsu).
export const homeContent = {
  hero: {
    eyebrow: 'Panduan finansial untuk bisnis Anda',
    title: 'Strategi finansial yang jelas untuk bisnis yang tumbuh stabil',
    description:
      'Kami membantu perusahaan mengambil keputusan finansial yang tepat melalui analisis mendalam, perencanaan terstruktur, dan pendampingan berkelanjutan demi pertumbuhan yang berkelanjutan.',
    primaryCta: { label: 'Konsultasi dengan ahli kami', href: '/contact' },
    secondaryCta: { label: 'Lihat layanan kami', href: '/services' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  },
  trust: [
    { icon: 'BadgeCheck', text: 'Strategi teruji yang berbasis pengalaman puluhan tahun' },
    { icon: 'Handshake', text: 'Komitmen menghadirkan hasil yang dapat dipercaya' },
    { icon: 'ChartColumn', text: 'Kemitraan strategis untuk dampak jangka panjang' },
    { icon: 'Award', text: 'Tim profesional finansial terbaik di kelasnya' },
  ],
  services: {
    eyebrow: 'Temukan layanan kami',
    title: 'Keahlian finansial yang dapat Anda andalkan',
    items: [
      {
        id: 1,
        title: 'Konsultasi keuangan bisnis',
        slug: 'konsultasi-keuangan-bisnis',
        description:
          'Wawasan dan panduan keuangan yang jelas untuk mendukung pengambilan keputusan bisnis yang tepat serta stabilitas jangka panjang.',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
      },
      {
        id: 2,
        title: 'Perencanaan & strategi finansial',
        slug: 'perencanaan-strategi-finansial',
        description:
          'Strategi finansial praktis yang dirancang untuk menjaga stabilitas, meningkatkan kualitas keputusan, dan mencapai tujuan bisnis jangka panjang.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      },
      {
        id: 3,
        title: 'Perencanaan & optimasi pajak',
        slug: 'perencanaan-optimasi-pajak',
        description:
          'Strategi pajak proaktif untuk meminimalkan beban secara legal, meningkatkan efisiensi, dan memperkuat posisi keuangan perusahaan Anda.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
      },
      {
        id: 4,
        title: 'Manajemen risiko & kepatuhan',
        slug: 'manajemen-risiko-kepatuhan',
        description:
          'Tinjauan risiko terstruktur dan dukungan kepatuhan yang menjaga perlindungan bisnis Anda seiring dengan pertumbuhannya.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      },
    ],
  },
  about: {
    eyebrow: 'Tentang agensi kami',
    title: 'Mitra terpercaya dalam perencanaan keuangan yang cerdas',
    description:
      'Kami mendampingi perusahaan dan individu dengan nasihat keuangan praktis, perencanaan yang matang, dan perspektif jangka panjang — membantu klien mengambil keputusan tepat, mengelola risiko, serta membangun masa depan finansial yang stabil dan berkelanjutan sesuai dengan kebutuhan yang terus berkembang.',
    bullets: [
      'Membangun hubungan yang didasari kepercayaan',
      'Pengalaman bertahun-tahun di industri finansial',
      'Panduan keuangan yang praktis dan aplikatif',
      'Tim profesional bersertifikat dan berpengalaman',
    ],
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
    ],
  },
  targetClients: {
    eyebrow: 'Siapa yang kami dampingi',
    title: 'Solusi finansial cerdas untuk setiap skala bisnis',
    description:
      'Kami bekerja bersama beragam klien, mulai dari usaha kecil hingga perusahaan menengah dan korporasi, dengan pendekatan finansial yang disesuaikan, solusi praktis, dan dukungan jangka panjang untuk mencapai stabilitas, pertumbuhan, serta keyakinan dalam masa depan keuangan mereka.',
    items: [
      {
        id: 1,
        icon: 'Network',
        title: 'Startup & usaha kecil',
        description:
          'Dukungan dan perencanaan keuangan menyeluruh untuk startup serta usaha kecil agar mampu mengelola risiko dan berkembang dengan sehat.',
      },
      {
        id: 2,
        icon: 'HandCoins',
        title: 'Perusahaan menengah',
        description:
          'Panduan yang disesuaikan dengan kebutuhan bisnis Anda untuk mendorong pertumbuhan dan keberhasilan finansial jangka panjang.',
      },
      {
        id: 3,
        icon: 'Briefcase',
        title: 'Klien korporasi',
        description:
          'Nasihat dan strategi tingkat korporasi untuk mendorong pertumbuhan sekaligus mengelola risiko secara terukur.',
      },
    ],
  },
  benefits: {
    eyebrow: 'Apa yang akan Anda peroleh',
    title: 'Manfaat dukungan dan perencanaan finansial profesional',
    items: [
      {
        id: 1,
        title: 'Transparansi keuangan yang lebih baik',
        description: 'Pahami kondisi keuangan perusahaan Anda dan temukan peluang pertumbuhan yang selama ini terlewat.',
      },
      {
        id: 2,
        title: 'Keputusan bisnis yang lebih tepat',
        description: 'Gunakan informasi yang andal untuk mengambil keputusan penting dengan penuh keyakinan.',
      },
      {
        id: 3,
        title: 'Ketidakpastian finansial berkurang',
        description: 'Rasakan ketenangan melalui perencanaan terstruktur dan panduan dari para ahli kami.',
      },
      {
        id: 4,
        title: 'Pertumbuhan yang berkelanjutan',
        description: 'Bangun fondasi yang kuat demi stabilitas, ketahanan, dan pertumbuhan jangka panjang.',
      },
    ],
    testimonial: {
      quote:
        'Keputusan terbaik dimulai dari angka yang jelas. Kami hadir untuk memberikan wawasan dan panduan yang Anda butuhkan agar melangkah dengan percaya diri.',
      name: 'Rachel Brightwood',
      role: 'Seven Business – Managing Director',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
  },
  expertise: {
    eyebrow: 'Kepercayaan & keahlian',
    title: 'Mengubah tantangan bisnis menjadi peluang pertumbuhan',
    description:
      'Komitmen kami melampaui sekadar angka. Kami membangun hubungan jangka panjang melalui pendampingan proaktif dan dukungan berkelanjutan, sehingga klien mampu mengambil keputusan tepat, memperkuat ketahanan finansial, dan meraih tujuan dengan penuh kejelasan.',
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
    ],
    stats: [
      { id: 1, value: '20+', label: 'Tahun pengalaman' },
      { id: 2, value: '97,5%', label: 'Klien yang kembali' },
    ],
  },
  caseStudies: {
    eyebrow: 'Kisah sukses klien',
    title: 'Nyata memberikan hasil, didukung panduan ahli kami',
    items: [
      {
        id: 1,
        headline: 'Membuka arus kas tambahan lebih dari Rp3,8 miliar per tahun',
        description:
          'Melalui perencanaan pajak proaktif dan pendampingan berkelanjutan, kami memperbaiki posisi pajak klien tanpa mengorbankan kepatuhan. Arus kas tambahan tersebut kemudian diinvestasikan kembali ke inisiatif bisnis prioritas.',
        name: 'Sarah Mitchell',
        role: 'Lumora Lasers – Managing Director',
        photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      },
      {
        id: 2,
        headline: 'Penurunan beban pajak hingga 18%',
        description:
          'Tim kami membantu mengidentifikasi peluang penghematan pajak yang sebelumnya terlewat dan menerapkan pendekatan terstruktur yang menurunkan beban pajak tahunan sebesar lebih dari 18%.',
        name: 'Michael Reynolds',
        role: 'Evora Software – Operational Director',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      },
      {
        id: 3,
        headline: 'Menemukan lebih dari 12 peluang penghematan pajak',
        description:
          'Proses tinjauan memberikan wawasan berharga mengenai struktur keuangan klien dan menyoroti sejumlah area perbaikan. Rekomendasi kami memberi manfaat langsung sekaligus memperkuat perencanaan jangka panjang.',
        name: 'Emma Richardson',
        role: 'Evolution Agency – Business Owner',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      },
      {
        id: 4,
        headline: 'Panduan ahli untuk memenuhi kompleksitas perpajakan',
        description:
          'Keahlian kami membantu klien menavigasi regulasi perpajakan yang kompleks serta menemukan cara praktis meningkatkan efisiensi keuangan. Dukungan berkelanjutan ini sangat berharga bagi bisnis mereka.',
        name: 'David Carter',
        role: 'GreenLeaf Enterprises – Finance Director',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      },
      {
        id: 5,
        headline: 'Penghematan berarti tanpa mengorbankan kepatuhan',
        description:
          'Bekerja bersama tim kami memungkinkan pendekatan perencanaan pajak yang lebih strategis. Rekomendasi mereka menurunkan beban yang tidak perlu sambil mendukung tujuan keuangan jangka panjang perusahaan.',
        name: 'James Wallace',
        role: 'Lumen Innovations – Finance Director',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      },
    ],
  },
  cta: {
    eyebrow: 'Panduan terpercaya untuk keputusan yang tepat',
    title: 'Dukungan strategis finansial untuk kesuksesan jangka panjang',
    primaryCta: { label: 'Bicara dengan ahli kami', href: '/contact' },
    secondaryCta: { label: 'Lihat studi kasus', href: '/case-studies' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop',
  },
  partners: {
    title: 'Dipercaya oleh perusahaan terkemuka',
    items: [
      'Evolution Academy',
      'Grizzly Natural Foods',
      'educore',
      'Lumen Innovations',
      'Evora Software',
      'BuildPro Solutions',
      'FinServe Consulting',
      'CloudScale Systems',
    ].map((name, i) => ({
      id: i,
      name,
      logo: 'https://via.placeholder.com/150x60/f0f0f0/999?text=' + encodeURIComponent(name),
    })),
  },
  blog: {
    eyebrow: 'Kabar & artikel',
    title: 'Wawasan terbaru dari blog kami',
    link: { label: 'Lihat semua artikel', href: '/blog' },
    items: [
      {
        id: 1,
        title: 'Mempersiapkan bisnis Anda menghadapi pertumbuhan dan ketidakpastian',
        category: 'Wawasan',
        date: '2026-01-11',
        slug: 'mempersiapkan-bisnis-untuk-pertumbuhan',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
        excerpt:
          'Pertumbuhan yang sehat menuntut fondasi keuangan yang kuat. Pelajari langkah praktis untuk memastikan arus kas, anggaran, dan tata kelola siap menyambut ekspansi.',
        body:
          'Pertumbuhan yang sehat menuntut fondasi keuangan yang kuat. Banyak perusahaan yang justru mengalami tekanan arus kas justru saat pesanan meningkat.\n\nLangkah pertama adalah memastikan pembukuan dan anggaran diperbarui secara berkala, disusul dengan pemisahan kas operasional dan kas investasi. Selain itu, sediakan dana darurat minimal tiga bulan biaya operasional sebelum melakukan ekspansi.\n\nTim kami membantu meninjau kesiapan finansial Anda melalui analisis rasio, proyeksi arus kas, dan rencana pembiayaan yang realistis — agar pertumbuhan berjalan tanpa mengorbankan stabilitas.',
      },
      {
        id: 2,
        title: 'Bagaimana teknologi mengubah pengelolaan keuangan',
        category: 'Kabar industri',
        date: '2025-06-22',
        slug: 'teknologi-pengelolaan-keuangan',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        excerpt:
          'Otomasi pelaporan, dasbor real-time, dan integrasi perbankan membuat pengambilan keputusan finansial semakin cepat dan akurat.',
        body:
          'Otomasi pelaporan, dasbor real-time, dan integrasi perbankan membuat pengambilan keputusan finansial semakin cepat dan akurat.\n\nDengan sistem yang terhubung, data penjualan, biaya, dan persediaan terekam secara otomatis sehingga laporan keuangan dapat disusun tanpa proses manual yang rentan kesalahan. Perusahaan juga dapat memantau margin per produk secara langsung.\n\nNamun teknologi hanya efektif bila proses bisnisnya rapi. Kami membantu memilih alat yang sesuai skala bisnis Anda dan menyiapkan tata kelola data agar informasi yang dihasilkan benar-benar dapat dipercaya.',
      },
      {
        id: 3,
        title: 'Perluasan layanan konsultasi keuangan kami',
        category: 'Kabar perusahaan',
        date: '2025-03-26',
        slug: 'perluasan-layanan-konsultasi',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        excerpt:
          'Kami menambah tim ahli perencanaan pajak dan manajemen risiko untuk melayani klien yang berkembang lebih cepat.',
        body:
          'Kami menambah tim ahli perencanaan pajak dan manajemen risiko untuk melayani klien yang berkembang lebih cepat.\n\nPerluasan ini memungkinkan kami mendampingi klien mulai dari penyusunan anggaran tahunan, optimasi struktur perpajakan, hingga penilaian risiko operasional secara menyeluruh dalam satu pendampingan.\n\nBagi klien lama, tidak ada perubahan proses kerja — hanya kapasitas layanan yang lebih besar dan waktu respons yang lebih cepat.',
      },
      {
        id: 4,
        title: 'Mengapa perencanaan pajak proaktif penting bagi kesuksesan bisnis',
        category: 'Saran ahli',
        date: '2025-01-17',
        slug: 'perencanaan-pajak-proaktif',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
        excerpt:
          'Menunggu akhir tahun untuk mengurus pajak berarti kehilangan peluang. Perencanaan sejak awal periode menghemat biaya secara signifikan.',
        body:
          'Menunggu akhir tahun untuk mengurus pajak berarti kehilangan peluang. Perencanaan sejak awal periode menghemat biaya secara signifikan.\n\nLangkah sederhana seperti menjadwalkan pembayaran, memanfaatkan fasilitas pemotongan yang sah, dan mengelompokkan pengeluaran produktif dapat menurunkan beban pajak tanpa melanggar regulasi.\n\nKasus klien kami menunjukkan penurunan beban pajak tahunan hingga 18% setelah menerapkan pendekatan proaktif semacam ini. Konsultasi awal biasanya sudah cukup untuk menemukan peluang pertama.',
      },
    ],
  },
  footer: {
    description:
      'Business adalah agensi konsultasi finansial yang membantu perusahaan merancang strategi keuangan yang jelas, efisien, dan berkelanjutan.',
    phone: '+62-21-5000-1234',
    email: 'halo@business.co.id',
    address: 'Menara Business Plaza, Lantai 18, Jl. Jenderal Sudirman Kav. 52, Jakarta Selatan 12190',
    info: ['Tentang kami', 'Studi kasus', 'Artikel & wawasan', 'Kontak', 'Syarat & ketentuan'],
    services: [
      'Konsultasi keuangan bisnis',
      'Perencanaan & strategi finansial',
      'Perencanaan & optimasi pajak',
      'Strategi investasi & perencanaan',
      'Manajemen risiko & kepatuhan',
      'Anggaran & manajemen arus kas',
    ],
    social: [
      { platform: 'X', url: 'https://x.com' },
      { platform: 'Facebook', url: 'https://www.facebook.com' },
      { platform: 'YouTube', url: 'https://www.youtube.com' },
      { platform: 'Instagram', url: 'https://www.instagram.com' },
    ],
    copyright: '© 2026 Business. Seluruh hak cipta dilindungi.',
  },
}
