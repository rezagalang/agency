import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import Media from '../common/Media.jsx'
import { paragraphs } from '../../lib/text.js'

// "Who we are": kolase 3 foto di kiri, teks + tautan di kanan.
export default function WhoWeAre({ data }) {
  const [a, b, c] = data.images ?? []
  return (
    <section className="section-y">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="grid grid-cols-12 items-start gap-4" aria-hidden={!(data.images ?? []).some(Boolean)}>
          <Media reveal src={a} alt="" className="col-span-6 mt-10 aspect-[9/10] w-full" />
          <div className="col-span-6 flex flex-col gap-4">
            <Media reveal={0.12} src={b} alt="" className="aspect-[7/8] w-3/4" />
            <Media reveal={0.24} src={c} alt="" className="aspect-square w-full" />
          </div>
        </div>
        <div data-reveal-group>
          {data.eyebrow && <p className="mb-3 text-sm font-medium text-accent">{data.eyebrow}</p>}
          <h2 className="text-3xl lg:text-h2">{data.title}</h2>
          <div className="mt-5 space-y-4 text-sm lg:text-base">
            {paragraphs(data.description).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {data.link?.href && (
            <Link to={data.link.href} className="mt-6 inline-block text-sm font-medium text-accent hover:underline">{data.link.label}</Link>
          )}
        </div>
      </Container>
    </section>
  )
}
