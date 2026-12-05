import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import Media from '../common/Media.jsx'

// align="center" dipakai di halaman About; beranda tetap rata kiri.
export default function CTABanner({ data, align = 'left' }) {
  const center = align === 'center'
  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <div className="relative isolate overflow-hidden bg-navy-deep">
          {data.image && <Media src={data.image} alt="" className="absolute inset-0 -z-20 h-full w-full opacity-40" />}
          <div className="absolute inset-0 -z-10 bg-navy-deep/70" aria-hidden="true" />
          <div data-reveal-group className={`px-6 py-14 text-white sm:px-10 lg:py-24 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}`}>
            <p className="mb-4 text-sm text-white/85 lg:text-base">{data.eyebrow}</p>
            <h2 className="text-3xl !text-white lg:text-5xl">{data.title}</h2>
            {(data.primaryCta?.href || data.secondaryCta?.href) && (
              <div className={`mt-8 flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
                {data.primaryCta?.href && <Button as={Link} to={data.primaryCta.href}>{data.primaryCta.label}</Button>}
                {data.secondaryCta?.href && <Button as={Link} to={data.secondaryCta.href} variant="outline">{data.secondaryCta.label}</Button>}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
