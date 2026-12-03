import Container from '../common/Container.jsx'
import Icon from '../common/Icon.jsx'

export default function TargetClientsSection({ data }) {
  return (
    <section className="section-y">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-3 text-sm font-medium text-accent">{data.eyebrow}</p>
          <h2 className="text-3xl lg:text-h2">{data.title}</h2>
          <p className="mt-5 text-sm">{data.description}</p>
        </div>
        <ul className="space-y-8">
          {data.items.map((c) => (
            <li key={c.id} className="flex gap-5 border-l border-line pl-5">
              <Icon name={c.icon} size={36} className="shrink-0 text-accent" />
              <div>
                <h3 className="text-h3 !text-base">{c.title}</h3>
                <p className="mt-1 text-sm">{c.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
