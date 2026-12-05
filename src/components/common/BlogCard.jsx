import { Link } from 'react-router-dom'
import Media from './Media.jsx'

export default function BlogCard({ post }) {
  return (
    <article className="group flex flex-col gap-5 sm:flex-row sm:items-center">
      <Link to={`/blog/${post.slug}`} className="block shrink-0 overflow-hidden sm:w-[44%]" tabIndex={-1} aria-hidden="true">
        <Media src={post.image} alt="" className="aspect-[4/3] w-full transition-transform duration-700 ease-out group-hover:scale-105" />
      </Link>
      <div>
        <h3 className="text-h3"><Link to={`/blog/${post.slug}`} className="transition-colors duration-200 hover:text-accent">{post.title}</Link></h3>
        <p className="mt-3 flex flex-wrap items-center gap-3 text-xs">
          <span className="bg-accent/10 px-2 py-0.5 text-accent">{post.category}</span>
          <time>{post.date}</time>
        </p>
      </div>
    </article>
  )
}
