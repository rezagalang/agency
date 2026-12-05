import Container from './Container.jsx'

// Banner judul halaman dalam: latar navy dengan bentuk lengkung biru di kanan.
export default function PageHero({ title }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1440 200" preserveAspectRatio="none">
        <path d="M640 0H880C1040 30 1180 110 1250 200H1000C900 120 780 40 640 0Z" fill="#0f2a70" />
        <path d="M880 0H1440V200H1250C1180 110 1040 30 880 0Z" fill="#12379b" />
      </svg>
      <Container className="py-12 lg:py-16">
        <h1 data-reveal className="text-4xl font-medium text-white lg:text-5xl">{title}</h1>
      </Container>
    </section>
  )
}