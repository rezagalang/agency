import Container from '../common/Container.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import Carousel, { slideSmall } from '../common/Carousel.jsx'
import Media from '../common/Media.jsx'

// Carousel anggota tim (data dari Admin → Team members). Disembunyikan bila belum ada anggota.
export default function TeamSection({ data }) {
  const items = data.items ?? []
  if (!items.length) return null
  return (
    <section className="section-y">
      <Container>
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />
        {data.description && <p data-reveal className="mx-auto mt-5 max-w-2xl text-center text-sm">{data.description}</p>}
        <div className="mt-12">
          <Carousel label="Tim kami">
            {items.map((m) => (
              <article key={m.id} className={slideSmall}>
                <Media src={m.photo} alt={m.name} className="aspect-square w-full" />
                <h3 className="mt-4 text-sm font-medium">{m.name}</h3>
                <p className="mt-0.5 text-xs">{m.role}</p>
              </article>
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  )
}
