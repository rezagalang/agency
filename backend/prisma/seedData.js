// Salinan satu kali dari frontend/src/data/homeContent.js, dipakai hanya sebagai data awal seed.
// Konten awal Agenxi (Bahasa Indonesia). Selanjutnya konten dikelola lewat CMS API (lihat hooks/useHomeContent.js).
// URL gambar dari Unsplash (gratis, domain publik).
export const homeContent = {
  hero: {
    eyebrow: 'Bikin urusan keuangan jadi lebih sederhana!',
    title: 'Panduan keuangan yang jelas untuk bisnis Anda',
    description: 'Kami menghadirkan panduan keuangan dari para ahli untuk mendukung kinerja, stabilitas jangka panjang, dan pertumbuhan yang berkelanjutan.',
    primaryCta: { label: 'Bicara dengan ahli kami', href: '/contact' },
    secondaryCta: { label: 'Lihat layanan kami', href: '/services' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  },
  trust: [
    { icon: 'BadgeCheck', text: 'Strategi terbukti yang didukung pengalaman' },
    { icon: 'Handshake', text: 'Memberikan hasil yang bisa dipercaya klien' },
    { icon: 'ChartColumn', text: 'Kemitraan strategis untuk dampak jangka panjang' },
    { icon: 'Award', text: 'Profesional keuangan kelas terbaik' },
  ],
  services: {
    eyebrow: 'Kenali layanan kami',
    title: 'Keahlian keuangan yang bisa Anda percaya',
    items: [
      { id: 1, title: 'Konsultasi keuangan bisnis', slug: 'konsultasi-keuangan-bisnis', description: 'Memberikan wawasan dan panduan keuangan yang jelas untuk mendukung keputusan bisnis yang tepat dan stabilitas jangka panjang.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop' },
      { id: 2, title: 'Perencanaan & strategi keuangan', slug: 'perencanaan-strategi-keuangan', description: 'Strategi keuangan praktis yang dirancang untuk menjaga stabilitas, meningkatkan kualitas pengambilan keputusan, dan mencapai tujuan jangka panjang.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop' },
      { id: 3, title: 'Perencanaan & optimalisasi pajak', slug: 'perencanaan-optimalisasi-pajak', description: 'Strategi pajak proaktif yang berfokus mengurangi beban pajak, meningkatkan efisiensi, dan mendukung pertumbuhan bisnis Anda.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop' },
      { id: 4, title: 'Manajemen risiko & kepatuhan', slug: 'manajemen-risiko-kepatuhan', description: 'Tinjauan risiko yang terstruktur dan dukungan kepatuhan agar bisnis Anda tetap terlindungi saat berkembang.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop' },
    ],
  },
  about: {
    eyebrow: 'Tentang Agenxi',
    title: 'Mitra Anda dalam perencanaan keuangan yang cerdas',
    description: 'Kami membantu bisnis dan individu dengan saran keuangan yang praktis, perencanaan yang matang, dan perspektif jangka panjang, sehingga klien dapat mengambil keputusan yang tepat, mengelola risiko, dan membangun masa depan keuangan yang kuat.',
    bullets: ['Membangun hubungan yang saling percaya', 'Puluhan tahun pengalaman di industri', 'Panduan keuangan yang praktis', 'Tim profesional yang terampil'],
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    ],
  },
  targetClients: {
    eyebrow: 'Siapa yang kami layani',
    title: 'Solusi keuangan cerdas untuk setiap bisnis',
    description: 'Kami melayani beragam klien, mulai dari usaha kecil, wirausahawan yang sedang berkembang, hingga individu, dengan panduan keuangan yang disesuaikan, solusi praktis, dan dukungan jangka panjang agar mereka mencapai stabilitas, pertumbuhan, dan rasa percaya diri atas masa depan keuangannya.',
    items: [
      { id: 1, icon: 'Network', title: 'Startup & usaha kecil', description: 'Dukungan dan perencanaan keuangan dari para ahli bagi startup dan usaha kecil untuk mengelola risiko dan berkembang.' },
      { id: 2, icon: 'HandCoins', title: 'Perusahaan menengah', description: 'Memberikan panduan yang disesuaikan dan wawasan ahli untuk mendorong pertumbuhan serta keberhasilan keuangan jangka panjang.' },
      { id: 3, icon: 'Briefcase', title: 'Klien korporat', description: 'Mendukung perusahaan besar dengan saran dan strategi ahli untuk mendorong pertumbuhan dan mengelola risiko.' },
    ],
  },
  benefits: {
    eyebrow: 'Manfaat yang Anda dapatkan',
    title: 'Manfaat dukungan dan perencanaan keuangan dari para ahli',
    items: [
      { id: 1, title: 'Meningkatkan transparansi keuangan', description: 'Pahami kondisi keuangan Anda dan temukan peluang untuk bertumbuh.' },
      { id: 2, title: 'Mengambil keputusan yang tepat', description: 'Gunakan wawasan yang andal untuk mendukung keputusan bisnis penting dengan percaya diri.' },
      { id: 3, title: 'Mengurangi ketidakpastian keuangan', description: 'Dapatkan keyakinan lebih lewat perencanaan terstruktur dan panduan para ahli.' },
      { id: 4, title: 'Merencanakan pertumbuhan berkelanjutan', description: 'Bangun fondasi yang lebih kuat untuk stabilitas, pertumbuhan, dan ketahanan jangka panjang.' },
    ],
    testimonial: { quote: 'Keputusan yang baik berawal dari angka yang jelas. Kami memberikan wawasan dan panduan yang dibutuhkan untuk melangkah maju dengan percaya diri.', name: 'Rachel Brightwood', role: 'Seven Business – Direktur Utama', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop&crop=faces&q=85' },
  },
  expertise: {
    eyebrow: 'Kepercayaan & keahlian',
    title: 'Mengubah tantangan bisnis menjadi peluang pertumbuhan',
    description: 'Komitmen kami melampaui angka. Kami membangun hubungan jangka panjang dengan panduan proaktif dan dukungan berkelanjutan agar klien dapat mengambil keputusan yang tepat, memperkuat ketahanan keuangan, dan mencapai tujuannya dengan jelas dan percaya diri.',
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    ],
    stats: [{ id: 1, value: '20+', label: 'Tahun pengalaman' }, { id: 2, value: '97,5%', label: 'Klien yang kembali' }],
  },
  caseStudies: {
    eyebrow: 'Kisah sukses klien',
    title: 'Hasil bisnis nyata, didukung panduan ahli kami',
    items: [
      { id: 1, headline: 'Membuka arus kas tahunan lebih dari Rp4 miliar', description: 'Lewat perencanaan pajak yang proaktif dan pendampingan berkelanjutan, kami memperbaiki posisi pajak dengan tetap patuh sepenuhnya. Tambahan arus kas ini memungkinkan kami berinvestasi kembali dengan percaya diri pada inisiatif bisnis utama.', name: 'Sarah Mitchell', role: 'Lumora Lasers – Direktur Utama', photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop&crop=faces&q=85' },
      { id: 2, headline: 'Beban pajak turun 18%', description: 'Tim membantu kami menemukan peluang penghematan pajak yang sebelumnya terlewat dan menerapkan pendekatan terstruktur yang menurunkan beban pajak tahunan kami lebih dari 18%.', name: 'Michael Reynolds', role: 'Evora Software – Direktur Operasional', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
      { id: 3, headline: 'Menemukan lebih dari 12 peluang penghematan pajak', description: 'Proses tinjauan memberi wawasan berharga tentang struktur keuangan kami dan menyoroti beberapa area yang perlu diperbaiki. Rekomendasi mereka langsung memberikan manfaat dan mendukung perencanaan jangka panjang yang lebih baik.', name: 'Emma Richardson', role: 'Evolution Agency – Pemilik Bisnis', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
      { id: 4, headline: 'Panduan ahli menghadapi ketentuan pajak yang rumit', description: 'Keahlian mereka membantu kami memahami regulasi pajak yang rumit dan menemukan cara praktis untuk meningkatkan efisiensi keuangan. Pendampingan berkelanjutan dari mereka sangat berharga bagi bisnis kami.', name: 'David Carter', role: 'GreenLeaf Enterprises – Direktur Keuangan', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
      { id: 5, headline: 'Penghematan berarti tanpa mengorbankan kepatuhan', description: 'Bekerja sama dengan tim mereka membuat kami lebih strategis dalam merencanakan pajak. Rekomendasi mereka membantu mengurangi beban yang tidak perlu sekaligus mendukung tujuan keuangan jangka panjang kami.', name: 'James Wallace', role: 'Lumen Innovations – Direktur Keuangan', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    ],
  },
  cta: {
    eyebrow: 'Panduan tepercaya untuk keputusan yang yakin',
    title: 'Dukungan keuangan strategis dari ahli untuk kesuksesan jangka panjang',
    primaryCta: { label: 'Bicara dengan ahli kami', href: '/contact' },
    secondaryCta: { label: 'Lihat studi kasus', href: '/case-studies' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop',
  },
  partners: { title: 'Dipercaya oleh perusahaan-perusahaan terkemuka di dunia', items: ['Evolution Academy', 'Grizzly Natural Foods', 'educore', 'Lumen Innovations', 'Evora Software', 'BuildPro Solutions', 'FinServe Consulting', 'CloudScale Systems'].map((name, i) => ({ id: i, name, logo: 'https://via.placeholder.com/150x60/f0f0f0/999?text=' + encodeURIComponent(name) })) },
  blog: {
    eyebrow: 'Berita & artikel',
    title: 'Wawasan terbaru dari blog kami',
    link: { label: 'Lihat semua artikel', href: '/blog' },
    items: [
      { id: 1, title: 'Menyiapkan bisnis Anda untuk pertumbuhan dan ketidakpastian', category: 'Wawasan', date: '2026-01-11', slug: 'mempersiapkan-bisnis-bertumbuh', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
        excerpt: 'Pertumbuhan membawa risiko sebesar peluangnya. Bisnis yang berkembang dengan mulus adalah yang merencanakan arus kas, posisi pajak, dan pelaporannya sebelum gelombang berikutnya datang.',
        body: `Pertumbuhan jarang datang pada waktu yang nyaman. Kontrak baru, akuisisi, atau lonjakan permintaan yang tiba-tiba bisa membebani bisnis yang sehat sekalipun dalam semalam.\n\nPerusahaan yang berkembang dengan mulus punya kebiasaan yang sama: mereka menyiapkan fondasi keuangan sebelum pertumbuhan itu tiba. Artinya memodelkan arus kas dalam kondisi tertekan, memahami dampak pajak dari ekspansi, dan tahu persis angka mana yang penting setiap minggunya.\n\nMulailah dengan uji ketahanan sederhana. Apa yang terjadi pada sisa dana operasional Anda jika pendapatan macet selama dua bulan sementara biaya terus naik? Jika jawabannya tidak menyenangkan, saat itulah waktu yang tepat untuk membangun cadangan, menegosiasikan ulang ketentuan, dan memperketat ritme pelaporan.\n\nKetidakpastian tidak akan hilang. Namun dengan persiapan yang tepat, ia berhenti menjadi ancaman dan menjadi sesuatu yang bisa Anda rencanakan.` },
      { id: 2, title: 'Bagaimana teknologi mengubah pengelolaan keuangan', category: 'Berita industri', date: '2025-06-22', slug: 'teknologi-manajemen-keuangan', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        excerpt: 'Otomasi dan pelaporan real-time bukan lagi kemewahan bagi tim keuangan perusahaan besar. Berikut yang sebaiknya lebih dulu diterapkan perusahaan kecil, dan yang bisa diabaikan untuk sementara.',
        body: `Teknologi keuangan telah bergeser dari sekadar kemudahan di balik layar menjadi keunggulan strategis. Dasbor real-time, rekonsiliasi otomatis, dan peramalan berbantuan AI kini dapat diakses perusahaan dari segala ukuran.\n\nGodaannya adalah menerapkan semuanya sekaligus. Itu biasanya berakhir dengan anggaran terbuang dan tim yang tidak memercayai satu pun sistemnya. Pendekatan yang lebih baik adalah mengotomatiskan hal-hal yang berulang terlebih dahulu: pemrosesan faktur, rekonsiliasi bank, dan pengelompokan biaya membebaskan jam kerja yang dibutuhkan tim Anda untuk analisis.\n\nSetelah data Anda bersih dan konsisten, alat peramalan menjadi benar-benar berguna. Prinsip "masuk sampah, keluar sampah" tetap berlaku, tetapi dengan masukan yang baik, perencanaan skenario yang dulu memakan waktu berminggu-minggu kini cukup satu sore.\n\nTujuannya bukan lebih banyak perangkat lunak. Tujuannya adalah keputusan yang lebih cepat dan jelas, didukung angka yang bisa Anda percaya.` },
      { id: 3, title: 'Memperluas layanan konsultasi keuangan kami', category: 'Berita perusahaan', date: '2025-03-26', slug: 'perluasan-layanan-konsultasi', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        excerpt: 'Kami memperluas praktik konsultasi kami untuk mencakup perencanaan strategis, manajemen risiko, dan pengawasan investasi, dengan tim yang sama dan standar layanan yang sama.',
        body: `Klien kami terus menanyakan hal yang sama dalam berbagai bentuk: bisakah Anda membantu kami mengambil keputusan berikutnya, bukan hanya membereskan pembukuan yang lalu?\n\nItulah sebabnya kami memperluas praktik konsultasi kami. Selain pekerjaan akuntansi dan pajak yang menjadi inti layanan, kini kami menawarkan perencanaan strategis, manajemen risiko, dan pengawasan investasi yang dirancang untuk bisnis yang berada di titik penentu.\n\nTim yang selama ini bekerja dengan Anda tetap sama. Yang berubah adalah kedalaman percakapannya: sesi strategi tiap kuartal, skenario yang terdokumentasi, dan gambaran jelas tentang bagaimana pilihan hari ini membentuk angka di masa depan.\n\nKlien yang sudah ada dapat menambahkan layanan konsultasi ke kerja sama mereka kapan saja. Hubungi kami untuk membahas apa yang paling berguna bagi bisnis Anda.` },
      { id: 4, title: 'Mengapa perencanaan pajak proaktif penting bagi kesuksesan bisnis', category: 'Saran ahli', date: '2025-01-17', slug: 'perencanaan-pajak-proaktif', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
        excerpt: 'Musim pelaporan terlalu terlambat untuk mengambil keputusan. Hasil pajak yang penting sudah ditentukan berbulan-bulan sebelumnya, oleh struktur, waktu, dan catatan yang Anda simpan.',
        body: `Perencanaan pajak yang dilakukan saat pelaporan sebenarnya hanyalah pelaporan pajak. Pada saat itu keputusan tahun berjalan sudah dibuat, faktur sudah dikirim, dan peluangnya sudah lewat.\n\nPerencanaan proaktif bekerja sebaliknya. Sepanjang tahun kami memperhatikan struktur, waktu, dan pencatatan: badan usaha mana yang tepat untuk tahap bisnis berikutnya, kapan mengakui pendapatan atau mempercepat pengeluaran, dan bagaimana menyimpan dokumentasi yang membuat setiap klaim dapat dipertanggungjawabkan.\n\nBagi sebagian besar usaha kecil, hasilnya memang tidak glamor tetapi nyata: pengurangan yang lebih rapi, lebih sedikit kejutan, dan musim pelaporan yang selesai dalam hitungan hari, bukan minggu.\n\nWaktu terbaik untuk mulai merencanakan adalah kuartal yang sedang berjalan, bukan kuartal yang akan Anda laporkan.` },
    ],
  },
  footer: {
    description: '',
    phone: '+62 21 555 1234',
    email: 'info@business.com',
    address: 'Jl. Jenderal Sudirman No. 100, Lantai 20, Jakarta Selatan 12190',
    info: [{ label: 'Tentang kami', href: '/about' }, { label: 'Studi kasus', href: '/case-studies' }, { label: 'Berita & artikel', href: '/blog' }, { label: 'Kontak', href: '/contact' }, { label: 'Syarat & ketentuan', href: '/terms' }],
    services: ['Konsultasi keuangan bisnis', 'Perencanaan & strategi keuangan', 'Perencanaan & optimalisasi pajak', 'Strategi & perencanaan investasi', 'Manajemen risiko & kepatuhan', 'Penganggaran & pengelolaan arus kas'],
    social: ['X', 'Facebook', 'YouTube', 'Instagram'],
    copyright: '© 2026 Agenxi. Hak cipta dilindungi.',
  },
};