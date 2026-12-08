import { Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'

export default function NotFoundPage() {
  return (
    <Container className="section-y text-center">
      <h1 className="text-h2">Halaman tidak ditemukan</h1>
      <p className="mt-3">Halaman yang Anda cari tidak ada atau telah dipindahkan.</p>
      <Button as={Link} to="/" className="mt-8">Kembali ke beranda</Button>
    </Container>
  )
}
