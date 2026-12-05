import Container from '../common/Container.jsx'
import StatCard from '../common/StatCard.jsx'

// Pita statistik (4 angka) dengan latar abu muda.
export default function StatsBand({ data }) {
  const items = data.items ?? []
  if (!items.length) return null
  return (
    <section className="bg-soft py-12 lg:py-16">
      <Container>
        <div data-reveal-group className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {items.map((s, i) => <StatCard key={`${s.label}-${i}`} tone="accent" value={s.value} label={s.label} />)}
        </div>
      </Container>
    </section>
  )
}
