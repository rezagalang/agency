import Container from '../common/Container.jsx'

// "Our business philosophy": judul di kiri, prinsip bernomor (1., 2., 3.) di kanan.
export default function Philosophy({ data }) {
  const items = data.items ?? []
  return (
    <section className="section-y">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div data-reveal-group>
          {data.eyebrow && <p className="mb-3 text-sm font-medium text-accent">{data.eyebrow}</p>}
          <h2 className="text-3xl lg:text-h2">{data.title}</h2>
          {data.description && <p className="mt-5 max-w-md text-sm">{data.description}</p>}
        </div>
        {items.length > 0 && (
          <ol data-reveal-group className="space-y-8">
            {items.map((it, i) => (
              <li key={`${it.heading}-${i}`} className="grid grid-cols-[3rem_1fr] items-start gap-x-3 border-l border-line pl-6">
                <span className="text-3xl font-normal leading-none text-accent" aria-hidden="true">{i + 1}.</span>
                <div>
                  <h3 className="text-h3">{it.heading}</h3>
                  <p className="mt-2 text-sm">{it.body}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </section>
  )
}
