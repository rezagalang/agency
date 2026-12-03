import Container from '../common/Container.jsx'
import Media from '../common/Media.jsx'

export default function BenefitsSection({ data }) {
  const t = data.testimonial ?? { quote: '', name: '', role: '', image: null }
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white/75 section-y">
      <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-accent/25" aria-hidden="true" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <p className="mb-3 text-sm font-medium text-white/90">{data.eyebrow}</p>
          <h2 className="max-w-lg text-3xl !text-white lg:text-h2">{data.title}</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {data.items.map((b, i) => (
              <li key={b.id}>
                <p className="text-3xl text-white/90" aria-hidden="true">{i + 1}.</p>
                <h3 className="mt-3 text-lg !text-white">{b.title}</h3>
                <p className="mt-1 text-sm">{b.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure className="relative">
          <Media src={t.image} alt={t.name} className="aspect-[3/4] w-full max-w-md lg:max-w-none" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-6 pt-20 text-white">
            <blockquote className="text-sm">{t.quote}</blockquote>
            <p className="mt-4 text-sm font-medium">{t.name}</p>
            <p className="text-xs text-white/70">{t.role}</p>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
