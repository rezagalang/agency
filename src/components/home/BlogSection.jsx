import { Link } from 'react-router-dom'
import Container from '../common/Container.jsx'
import BlogCard from '../common/BlogCard.jsx'

export default function BlogSection({ data }) {
  return (
    <section className="pb-20 lg:pb-28">
      <Container>
        <div data-reveal-group className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-medium text-accent">{data.eyebrow}</p>
            <h2 className="text-3xl lg:text-h2">{data.title}</h2>
          </div>
          {data.link?.href && <Link to={data.link.href} className="text-sm text-accent underline-offset-4 transition-colors hover:underline">{data.link.label}</Link>}
        </div>
        <div data-reveal-group className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {data.items.map((p) => <BlogCard key={p.id} post={p} />)}
        </div>
      </Container>
    </section>
  )
}
