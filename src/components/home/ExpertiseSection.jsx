import Container from '../common/Container.jsx'
import Media from '../common/Media.jsx'
import StatCard from '../common/StatCard.jsx'

export default function ExpertiseSection({ data }) {
  const [a, b, c] = data.images ?? []
  return (
    <section className="bg-soft section-y">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="grid grid-cols-5 gap-4">
          <Media reveal src={a} alt="" className="col-span-4 aspect-[4/3] w-full" />
          <div className="col-span-5 grid grid-cols-5 gap-4">
            <Media reveal={0.12} src={b} alt="" className="col-span-2 aspect-[3/4] w-full" />
            <Media reveal={0.24} src={c} alt="" className="col-span-3 aspect-[4/3] w-full self-start" />
          </div>
        </div>
        <div data-reveal-group>
          <p className="mb-3 text-sm font-medium text-accent">{data.eyebrow}</p>
          <h2 className="text-3xl lg:text-h2">{data.title}</h2>
          <p className="mt-5 text-sm">{data.description}</p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
            {(data.stats ?? []).map((s) => <StatCard key={s.id} value={s.value} label={s.label} />)}
          </div>
        </div>
      </Container>
    </section>
  )
}
