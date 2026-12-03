import Container from '../common/Container.jsx'
import Media from '../common/Media.jsx'

export default function PartnerLogos({ data }) {
  return (
    <section className="pb-16 lg:pb-24" aria-labelledby="partners-title">
      <Container>
        <h2 id="partners-title" className="text-center text-base font-normal">{data.title}</h2>
        <ul className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {data.items.map((p) => (
            <li key={p.id} className="flex h-12 items-center justify-center text-lg font-semibold text-[#9aa9c4]">
              {p.logo ? <Media src={p.logo} alt={p.name} className="max-h-10 w-auto object-contain" /> : p.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
