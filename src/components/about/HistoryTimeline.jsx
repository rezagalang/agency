import Container from '../common/Container.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import Media from '../common/Media.jsx'
import { paragraphs } from '../../lib/text.js'

// Timeline: tahun (biru) + garis penghubung ke garis vertikal, teks di tengah, foto di kanan.
// Data dari Admin → History milestones. Disembunyikan bila belum ada milestone.
export default function HistoryTimeline({ data }) {
  const items = data.items ?? []
  if (!items.length) return null
  return (
    <section className="section-y">
      <Container>
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />
        <ol className="relative mt-14 space-y-14 lg:mt-20 lg:space-y-20 lg:before:absolute lg:before:inset-y-0 lg:before:left-48 lg:before:w-px lg:before:bg-line">
          {items.map((m) => (
            <li key={m.id} data-reveal className="grid gap-5 lg:grid-cols-[12rem_minmax(0,1fr)_24rem] lg:gap-0">
              <div className="flex h-10 items-center gap-4">
                <span className="text-4xl font-normal leading-none text-accent lg:text-[2.5rem]">{m.year}</span>
                <span className="hidden h-px flex-1 bg-accent-soft lg:block" aria-hidden="true" />
              </div>
              <div className="lg:px-12">
                <h3 className="text-h3 lg:flex lg:h-10 lg:items-center">{m.title}</h3>
                <div className="mt-3 space-y-4 text-sm lg:mt-2">
                  {paragraphs(m.body).map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
              <Media src={m.image} alt={m.title} className="aspect-[16/9] w-full rounded-sm" />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
