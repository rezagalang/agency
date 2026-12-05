import Container from '../common/Container.jsx'
import Media from '../common/Media.jsx'

// Target minimal item per "setengah" track agar loop tidak punya celah di layar lebar.
const MIN_ITEMS = 10

function LogoList({ items, hidden = false }) {
  return (
    <ul
      className={`flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center ${hidden ? 'motion-reduce:hidden' : ''}`}
      aria-hidden={hidden || undefined}
    >
      {items.map((p, i) => (
        <li
          key={`${p.id}-${i}`}
          className="flex h-12 shrink-0 items-center justify-center whitespace-nowrap px-8 text-lg font-semibold text-[#9aa9c4] lg:px-12"
        >
          {p.logo ? <Media src={p.logo} alt={hidden ? '' : p.name} className="max-h-10 w-auto object-contain" /> : p.name}
        </li>
      ))}
    </ul>
  )
}

export default function PartnerLogos({ data }) {
  const base = data.items ?? []
  const reps = base.length ? Math.max(1, Math.ceil(MIN_ITEMS / base.length)) : 1
  const items = Array.from({ length: reps }, () => base).flat()

  return (
    <section className="pb-16 lg:pb-24" aria-labelledby="partners-title">
      <Container>
        <h2 id="partners-title" data-reveal className="text-center text-base font-normal">{data.title}</h2>
      </Container>
      {/* Marquee: dua salinan sama persis, track bergeser -50% lalu mengulang tanpa terlihat. */}
      <div data-reveal data-reveal-delay="0.1" className="marquee-mask mt-8 overflow-hidden">
        <div
          className="marquee-track flex w-max motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:justify-center"
          style={{ '--marquee-duration': `${Math.max(items.length, 1) * 4}s` }}
        >
          <LogoList items={items} />
          <LogoList items={items} hidden />
        </div>
      </div>
    </section>
  )
}
