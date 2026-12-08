// Isi default halaman Syarat & ketentuan (dipakai seed dan sebagai fallback bila setting belum ada).
// body: paragraf dipisah baris kosong.
export const defaultTerms = {
  title: 'Syarat & ketentuan',
  sections: [
    { heading: 'Siapa kami', body: 'Alamat situs web kami adalah: https://website-address.com.' },
    {
      heading: 'Komentar',
      body: [
        'Ketika pengunjung memberikan komentar pada situs, kami mengumpulkan data yang ditampilkan pada formulir komentar, serta alamat IP dan string user agent browser pengunjung untuk membantu mendeteksi spam.',
        'String anonim yang dibuat dari alamat email Anda (disebut juga hash) dapat diberikan kepada layanan Gravatar untuk memeriksa apakah Anda menggunakannya. Kebijakan privasi layanan Gravatar tersedia di sini: https://automattic.com/privacy/. Setelah komentar Anda disetujui, foto profil Anda akan terlihat oleh publik di samping komentar Anda.',
      ].join('\n\n'),
    },
    {
      heading: 'Media',
      body: [
        'Jika Anda mengunggah gambar ke situs web, sebaiknya hindari mengunggah gambar yang menyertakan data lokasi tertanam (EXIF GPS). Pengunjung situs web dapat mengunduh dan mengambil data lokasi apa pun dari gambar di situs web.',
        'Jika Anda meninggalkan komentar di situs kami, Anda dapat memilih untuk menyimpan nama, alamat email, dan situs web Anda di cookie. Ini demi kenyamanan Anda agar tidak perlu mengisi ulang data saat memberikan komentar lagi. Cookie ini berlaku selama satu tahun.',
      ].join('\n\n'),
    },
    {
      heading: 'Cookie',
      body: [
        'Jika Anda mengunjungi halaman login kami, kami akan menyetel cookie sementara untuk menentukan apakah browser Anda menerima cookie. Cookie ini tidak berisi data pribadi dan akan dihapus saat Anda menutup browser.',
        'Saat Anda login, kami juga akan menyetel beberapa cookie untuk menyimpan informasi login dan pilihan tampilan layar Anda. Cookie login berlaku selama dua hari, dan cookie pilihan layar berlaku selama satu tahun. Jika Anda memilih “Ingat saya”, login Anda akan bertahan selama dua minggu. Jika Anda keluar dari akun, cookie login akan dihapus.',
        'Jika Anda menyunting atau menerbitkan artikel, cookie tambahan akan disimpan di browser Anda. Cookie ini tidak berisi data pribadi dan hanya menunjukkan ID pos dari artikel yang baru saja Anda sunting. Cookie ini kedaluwarsa setelah 1 hari.',
      ].join('\n\n'),
    },
    {
      heading: 'Konten tersemat dari situs web lain',
      body: [
        'Artikel di situs ini dapat menyertakan konten tersemat (misalnya video, gambar, artikel, dan sebagainya). Konten tersemat dari situs web lain berperilaku persis sama seperti ketika pengunjung mengunjungi situs web lain tersebut.',
        'Situs web ini dapat mengumpulkan data tentang Anda, menggunakan cookie, menyematkan pelacak pihak ketiga tambahan, dan memantau interaksi Anda dengan konten tersemat tersebut, termasuk melacak interaksi Anda jika Anda memiliki akun dan sedang login di situs web tersebut.',
      ].join('\n\n'),
    },
    { heading: 'Dengan siapa kami membagikan data Anda', body: 'Jika Anda meminta pengaturan ulang kata sandi, alamat IP Anda akan disertakan dalam email pengaturan ulang tersebut.' },
    {
      heading: 'Berapa lama kami menyimpan data Anda',
      body: [
        'Jika Anda meninggalkan komentar, komentar tersebut beserta metadatanya disimpan tanpa batas waktu. Hal ini agar kami dapat mengenali dan menyetujui komentar lanjutan secara otomatis, tanpa menahannya dalam antrean moderasi.',
        'Untuk pengguna yang mendaftar di situs web kami (jika ada), kami juga menyimpan informasi pribadi yang mereka berikan pada profil pengguna. Semua pengguna dapat melihat, menyunting, atau menghapus informasi pribadi mereka kapan saja (kecuali mereka tidak dapat mengubah nama pengguna). Administrator situs web juga dapat melihat dan menyunting informasi tersebut.',
      ].join('\n\n'),
    },
    {
      heading: 'Hak apa yang Anda miliki atas data Anda',
      body: 'Jika Anda memiliki akun di situs ini, atau pernah meninggalkan komentar, Anda dapat meminta file ekspor berisi data pribadi yang kami simpan tentang Anda, termasuk data yang telah Anda berikan kepada kami. Anda juga dapat meminta kami menghapus data pribadi apa pun yang kami simpan tentang Anda. Ini tidak mencakup data yang wajib kami simpan untuk keperluan administratif, hukum, atau keamanan.',
    },
    { heading: 'Ke mana data Anda dikirim', body: 'Komentar pengunjung dapat diperiksa melalui layanan deteksi spam otomatis.' },
  ],
}