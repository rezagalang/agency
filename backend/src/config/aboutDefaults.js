// Konten default halaman About. Dipakai sebagai data seed dan sebagai fallback bila sebuah section
// belum disimpan di admin. Gambar dikosongkan (placeholder) — unggah lewat
// Admin → Pustaka media, lalu pilih di form halaman About / Anggota tim / Riwayat.
export const ABOUT_KEYS = ['aboutIntro', 'aboutStats', 'aboutPhilosophy', 'aboutWhy', 'aboutTeam', 'aboutHistory', 'aboutCta']

export const aboutDefaults = {
  aboutIntro: {
    pageTitle: 'Tentang perusahaan kami',
    eyebrow: 'Siapa kami',
    title: 'Kami membantu bisnis mengambil keputusan keuangan yang cerdas',
    description:
      'Perusahaan kami membantu bisnis menghadapi pertumbuhan, perubahan, dan tantangan. Kami memadukan pengalaman dengan wawasan praktis untuk memahami kebutuhan setiap klien dan menghadirkan solusi yang benar-benar berdampak.\n\n' +
      'Kami berfokus pada saran yang jelas, komunikasi terbuka, dan kemitraan jangka panjang. Setiap rencana disesuaikan dengan tujuan Anda dan dirancang agar sederhana serta mudah dijalankan. Kami mengejar hasil yang bertahan lama, membantu bisnis meningkatkan kinerja, bekerja lebih efisien, dan melangkah maju dengan percaya diri.',
    link: { label: 'Kenali layanan kami', href: '/services' },
    images: [null, null, null],
  },
  aboutStats: {
    items: [
      { value: '15+', label: 'Tahun pengalaman' },
      { value: '450+', label: 'Kasus berhasil' },
      { value: '750K', label: 'Klien di seluruh dunia' },
      { value: '98,5%', label: 'Kepuasan pelanggan' },
    ],
  },
  aboutPhilosophy: {
    eyebrow: 'Nilai & prinsip utama',
    title: 'Filosofi bisnis kami',
    description:
      'Pekerjaan kami dipandu oleh prinsip-prinsip yang jelas yang membentuk cara kami berpikir, bertindak, dan bermitra dengan klien. Nilai-nilai ini menentukan pendekatan kami, menginspirasi keputusan kami, dan memastikan kami secara konsisten memberikan hasil yang bermakna dan bertahan lama.',
    items: [
      { heading: 'Transparansi keuangan', body: 'Setiap laporan disajikan secara terbuka sehingga klien dapat mengambil keputusan yang tepat.' },
      { heading: 'Layanan klien yang unggul', body: 'Kami mengutamakan klien, membangun kepercayaan dan kemitraan lewat pemahaman, ketanggapan, dan panduan yang penuh pertimbangan.' },
      { heading: 'Ketepatan & keandalan', body: 'Setiap solusi yang kami berikan dirancang dengan cermat untuk memastikan akurasi, dampak praktis, dan nilai yang bertahan lama.' },
    ],
  },
  aboutWhy: {
    eyebrow: 'Mengapa bekerja dengan kami',
    title: 'Bermitralah dengan kami untuk hasil yang praktis dan andal',
    bullets: [
      'Keputusan berdasarkan analisis yang cermat',
      'Kami berfokus pada tujuan Anda',
      'Pelaporan yang jelas dan komunikasi terbuka',
      'Solusi yang disesuaikan dengan kebutuhan Anda',
      'Profesional berpengalaman di berbagai industri',
    ],
    button: { label: 'Jadwalkan konsultasi', href: '/contact' },
    images: [null, null, null],
  },
  aboutTeam: {
    eyebrow: 'Kenali kami',
    title: 'Tim ahli yang berdedikasi untuk Anda',
    description:
      'Tim kami membawa keahlian dan pengalaman praktis untuk membantu bisnis mencapai tujuannya. Kami memberikan panduan, wawasan, dan solusi yang disesuaikan dan benar-benar berdampak.',
  },
  aboutHistory: {
    eyebrow: 'Tonggak sejarah',
    title: 'Telusuri sejarah kami',
  },
  aboutCta: {
    eyebrow: 'Saran praktis. Hasil bermakna.',
    title: 'Solusi keuangan strategis untuk kesuksesan jangka panjang',
    primaryCta: { label: 'Minta konsultasi', href: '/contact' },
    secondaryCta: { label: 'Jelajahi layanan kami', href: '/services' },
    image: null,
  },
}

export const aboutTeamMembers = [
  { name: 'Miriam Lee', role: 'Konsultan Bisnis Senior', photo: null },
  { name: 'Alexander Cole', role: 'Direktur Utama', photo: null },
  { name: 'Sophia Turner', role: 'Kepala Strategi Keuangan', photo: null },
  { name: 'Olivia Bennett', role: 'Konsultan Data dan Analitik', photo: null },
  { name: 'Tiffany Green', role: 'Konsultan Bisnis Senior', photo: null },
]

export const aboutMilestones = [
  {
    year: '2012', title: 'Langkah pertama kami', image: null,
    body:
      'Kami meluncurkan firma ini dengan fokus membantu startup dan usaha kecil menghadapi tantangan keuangan. Sejak hari pertama, tujuan kami adalah memberikan panduan yang jelas dan solusi yang praktis.\n\n' +
      'Kami membangun pendekatan kami di atas kepercayaan, transparansi, dan layanan yang personal, meletakkan fondasi bagi kemitraan klien jangka panjang.',
  },
  {
    year: '2017', title: 'Diakui atas keunggulan', image: null,
    body:
      'Karya kami diganjar penghargaan industri bergengsi atas solusi konsultasi keuangan yang inovatif, mencerminkan komitmen kami pada konsultasi yang berorientasi hasil.\n\n' +
      'Dengan memadukan analitik, perencanaan strategis, dan pendampingan langsung, kami terus membantu bisnis mengoptimalkan kinerja dan mengelola risiko secara efektif.',
  },
  {
    year: '2022', title: 'Kantor baru & layanan yang diperluas', image: null,
    body:
      'Seiring bertambahnya klien, kami membuka kantor baru untuk melayani bisnis di berbagai wilayah dengan lebih baik.\n\n' +
      'Kami juga memperluas layanan hingga mencakup perencanaan keuangan lanjutan, manajemen risiko, dan pemantauan kinerja, sehingga memberikan dukungan yang lebih menyeluruh bagi klien.',
  },
  {
    year: '2026', title: 'Ekspansi & pertumbuhan', image: null,
    body:
      'Kami terus bertumbuh, bermitra dengan lebih banyak bisnis dan memperkuat tim ahli kami.\n\n' +
      'Fokus kami tetap pada strategi keuangan yang disesuaikan, wawasan yang dapat ditindaklanjuti, dan hasil yang berkelanjutan, membantu klien berkembang di pasar yang terus berubah.',
  },
]
