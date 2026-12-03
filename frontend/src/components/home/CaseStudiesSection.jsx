import Container from '../common/Container.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import Carousel from '../common/Carousel.jsx'
import TestimonialCard from '../common/TestimonialCard.jsx'

export default function CaseStudiesSection({ data }) {
  return (
    <section className="section-y">
      <Container>
        <SectionHeading eyebrow={data.eyebrow} title={data.title} className="max-w-2xl" />
        <div className="mt-12">
          <Carousel label="Client success stories">
            {data.items.map((c) => <TestimonialCard key={c.id} item={c} />)}
          </Carousel>
        </div>
      </Container>
    </section>
  )
}
