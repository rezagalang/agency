import { Image as ImageIcon } from 'lucide-react'
import { assetUrl } from '../../lib/api.js'

// Renders an uploaded image, or a neutral placeholder when none is set yet.
// `reveal` -> fade-in/slide saat masuk viewport (angka = delay dalam detik).
export default function Media({ src, alt = '', className = '', reveal = false }) {
  const motion = reveal ? { 'data-reveal-img': '', 'data-reveal-delay': reveal === true ? undefined : reveal } : {}
  if (src) return <img src={assetUrl(src)} alt={alt} loading="lazy" className={`object-cover ${className}`} {...motion} />
  return (
    <div role="img" aria-label={alt || 'Image placeholder'} className={`flex items-center justify-center bg-[#e6ecf5] text-[#9aa9c4] ${className}`} {...motion}>
      <ImageIcon size={32} strokeWidth={1.25} aria-hidden="true" />
    </div>
  )
}
