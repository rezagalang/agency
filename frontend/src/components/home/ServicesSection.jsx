import Container from '../common/Container.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import Carousel from '../common/Carousel.jsx'
import ServiceCard from '../common/ServiceCard.jsx'

export default function ServicesSection({ data }) {
  return (
    <section className="section-y" aria-labelledby="services-title">
      <Container>
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />
        <div className="mt-12 xl:px-0">
          <Carousel label="Services">
            {data.items.map((s) => <ServiceCard key={s.id} service={s} />)}
          </Carousel>
        </div>
      </Container>
    </section>
  )
}
