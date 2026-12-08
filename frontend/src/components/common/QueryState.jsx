import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import Container from './Container.jsx'
import Button from './Button.jsx'

// Loading / error wrapper for public pages that fetch a single query.
export default function QueryState({ query, children }) {
  if (query.isLoading) return <main id="main" className="flex min-h-[50vh] items-center justify-center"><Loader2 className="animate-spin text-accent" aria-label="Memuat" /></main>
  if (query.isError) return (
    <main id="main"><Container className="section-y text-center">
      <h1 className="text-h2">Tidak ditemukan</h1>
      <p className="mt-3">Halaman ini tidak ada atau belum dipublikasikan.</p>
      <Button as={Link} to="/" className="mt-8">Kembali ke beranda</Button>
    </Container></main>
  )
  return children
}
