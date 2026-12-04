import { Quote } from 'lucide-react'
import Media from './Media.jsx'
import { slide } from './Carousel.jsx'

export default function TestimonialCard({ item }) {
  return (
    <article className={`${slide} flex flex-col`}>
      <div className="relative flex-1 bg-soft p-8 transition-[scale,box-shadow] duration-300 motion-safe:hover:scale-[1.02] hover:shadow-card">
        <Quote className="absolute right-6 top-6 text-line" size={36} fill="currentColor" aria-hidden="true" />
        <h3 className="max-w-[85%] text-h3">{item.headline}</h3>
        <p className="mt-4 text-sm">{item.description}</p>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <Media src={item.photo} alt={item.name} className="h-10 w-10 rounded-full" />
        <div>
          <p className="text-sm font-medium text-heading">{item.name}</p>
          <p className="text-xs">{item.role}</p>
        </div>
      </div>
    </article>
  )
}
