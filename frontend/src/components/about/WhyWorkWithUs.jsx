import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import Container from '../common/Container.jsx'
import Button from '../common/Button.jsx'
import Media from '../common/Media.jsx'
import CurveBackdrop from '../common/CurveBackdrop.jsx'

// Section gelap: kolase foto di kiri, daftar alasan + tombol di kanan.
export default function WhyWorkWithUs({ data }) {
  const [a, b, c] = data.images ?? []
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep section-y">
      <CurveBackdrop tall />
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="space-y-4" aria-hidden={!(data.images ?? []).some(Boolean)}>
          <Media reveal src={a} alt="" className="aspect-[16/9] w-[87%]" />
          <div className="grid grid-cols-2 gap-4 pl-[13%]">
            <Media reveal={0.12} src={b} alt="" className="aspect-square w-full" />
            <Media reveal={0.24} src={c} alt="" className="aspect-[3/2] w-full self-start" />
          </div>
        </div>
        <div data-reveal-group>
          {data.eyebrow && <p className="mb-3 text-sm font-medium text-accent-light">{data.eyebrow}</p>}
          <h2 className="text-3xl !text-white lg:text-h2">{data.title}</h2>
          <ul className="mt-7 space-y-3">
            {(data.bullets ?? []).map((x, i) => (
              <li key={`${x}-${i}`} className="flex items-center gap-3 text-sm text-white/90">
                <Check size={16} className="shrink-0 text-accent-light" aria-hidden="true" />{x}
              </li>
            ))}
          </ul>
          {data.button?.href && <Button as={Link} to={data.button.href} className="mt-8">{data.button.label}</Button>}
        </div>
      </Container>
    </section>
  )
}
