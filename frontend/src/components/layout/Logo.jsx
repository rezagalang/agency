import { Link } from 'react-router-dom'
import { useHomeContent } from '../../hooks/useHomeContent.js'
import { assetUrl } from '../../lib/api.js'

export default function Logo({ className = '' }) {
  const { data } = useHomeContent()
  const name = data?.branding?.logoText || data?.general?.siteName || 'Business'
  return (
    <Link to="/" className={`flex items-center gap-2 text-xl font-semibold text-heading ${className}`} aria-label={`${name} home`}>
      {data?.branding?.logo
        ? <img src={assetUrl(data.branding.logo)} alt="" className="h-7 w-auto" />
        : <span className="h-6 w-6 rounded-full border-[5px] border-accent border-r-navy" aria-hidden="true" />}
      {name}
    </Link>
  )
}
