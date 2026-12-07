import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'

// Logo X (Twitter lama) — lucide tidak punya logo X, jadi dibuat sebagai SVG inline.
export function XLogo({ size = 16, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...rest}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  )
}

// Peta nama platform (huruf kecil) -> komponen ikon. Dipakai di footer dan halaman Contact.
export const socialIcons = { x: XLogo, twitter: XLogo, facebook: Facebook, instagram: Instagram, youtube: Youtube, linkedin: Linkedin }