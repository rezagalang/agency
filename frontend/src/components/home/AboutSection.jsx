import { Check } from 'lucide-react'
import Container from '../common/Container.jsx'
import Media from '../common/Media.jsx'

export default function AboutSection({ data }) {
  const [a, b, c] = data.images ?? []
  return (
    <section className="bg-soft section-y">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="grid grid-cols-12 gap-4" aria-hidden={!(data.images ?? []).some(Boolean)}>
          <Media reveal src={a} alt="" className="col-span-5 mt-12 aspect-[7/13] w-full self-start" />
          <div className="col-span-7 flex flex-col gap-4">
            <Media reveal={0.12} src={b} alt="" className="aspect-[3/4] w-3/4" />
            <Media reveal={0.24} src={c} alt="" className="aspect-square w-full" />
          </div>
        </div>
        <div data-reveal-group>
          <p className="mb-3 text-sm font-medium text-accent">{data.eyebrow}</p>
          <h2 className="text-3xl lg:text-h2">{data.title}</h2>
          <p className="mt-5 text-sm lg:text-base">{data.description}</p>
          <ul className="mt-7 space-y-3">
            {(data.bullets ?? []).map((x) => (
              <li key={x} className="flex items-center gap-3 text-sm text-heading"><Check size={16} className="text-accent" aria-hidden="true" />{x}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
