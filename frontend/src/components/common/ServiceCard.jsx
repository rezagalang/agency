import { Link } from 'react-router-dom'
import Media from './Media.jsx'
import Button from './Button.jsx'
import { slide } from './Carousel.jsx'

export default function ServiceCard({ service }) {
  return (
    <article className={`${slide} flex flex-col bg-soft`}>
      <Media src={service.image} alt={service.title} className="aspect-[16/10] w-full" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-h3">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm">{service.description}</p>
        <Button as={Link} to={`/services/${service.slug}`} size="sm" className="mt-6 self-start">Learn more</Button>
      </div>
    </article>
  )
}
