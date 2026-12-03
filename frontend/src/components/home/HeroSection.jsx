import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import Media from '../common/Media.jsx'

export default function HeroSection({ data }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <Container className="relative z-10 py-12 lg:py-36">
        <div className="max-w-xl text-white lg:max-w-[64%]">
          <p className="mb-5 text-sm text-white/85">{data.eyebrow}</p>
          <h1 className="text-4xl font-medium !text-white sm:text-5xl lg:text-display">{data.title}</h1>
          <p className="mt-6 max-w-md text-sm text-white/80 lg:text-base">{data.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to={data.primaryCta.href}>{data.primaryCta.label}</Button>
            <Button as={Link} to={data.secondaryCta.href} variant="outline">{data.secondaryCta.label}</Button>
          </div>
        </div>
      </Container>
      {/* Mobile: foto di bawah teks. Desktop: foto penuh di sisi kanan. */}
      <div className="relative mt-10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[62%]">
        <Media src={data.image} alt="" className="aspect-[16/10] w-full lg:aspect-auto lg:h-full" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-navy-deep via-navy-deep/50 to-transparent lg:block" aria-hidden="true" />
      </div>
      <div className="pointer-events-none absolute -right-40 -top-40 z-[5] hidden h-[700px] w-[700px] rounded-full bg-navy/40 lg:block" aria-hidden="true" />
    </section>
  )
}
