import Container from './Container.jsx'
import CurveBackdrop from './CurveBackdrop.jsx'

// Banner judul halaman dalam: latar navy dengan bentuk lengkung biru di kanan.
export default function PageHero({ title }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <CurveBackdrop />
      <Container className="py-12 lg:py-16">
        <h1 data-reveal className="text-4xl font-medium text-white lg:text-5xl">{title}</h1>
      </Container>
    </section>
  )
}
