import { Link } from 'react-router-dom'
import { useHomeContent } from '../../hooks/useHomeContent.js'
import { assetUrl } from '../../lib/api.js'

// Simbol Agenxi: huruf X dari dua garis. Garis biru berpanah naik (pertumbuhan) memotong garis navy.
// Ukuran mengikuti font (em) sehingga ikut membesar di footer. Warna lewat token tema (navy & accent).
export function LogoMark({ className = 'h-[1.2em] w-[1.2em]' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M8 8 17 17M23 23 32 32" className="stroke-navy" strokeWidth="5" strokeLinecap="round" />
      <path d="M8 32 32 8M20 8H32V20" className="stroke-accent" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Wordmark "Agenxi": huruf x diberi warna aksen. Nama lain dirender sebagai teks biasa.
function Wordmark({ name }) {
  const n = name.trim()
  // Dibungkus satu <span> agar menjadi SATU item flex; tanpa ini tiap potongan teks kena gap-2 dan huruf terpisah.
  if (n.toLowerCase() !== 'agenxi') return <span>{name}</span>
  return <span>{n.slice(0, 4)}<span className="text-accent">{n[4]}</span>{n.slice(5)}</span>
}

export default function Logo({ className = '' }) {
  const { data } = useHomeContent()
  const name = data?.branding?.logoText || data?.general?.siteName || 'Agenxi'
  return (
    <Link to="/" className={`flex items-center gap-2 text-xl font-semibold text-heading ${className}`} aria-label={`${name} beranda`}>
      {data?.branding?.logo
        ? <img src={assetUrl(data.branding.logo)} alt="" className="h-7 w-auto" />
        : <LogoMark />}
      <Wordmark name={name} />
    </Link>
  )
}