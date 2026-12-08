import { useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import { useHomeContent } from '../hooks/useHomeContent.js'
import Container from '../components/common/Container.jsx'
import Button from '../components/common/Button.jsx'
import HeroSection from '../components/home/HeroSection.jsx'
import TrustIndicators from '../components/home/TrustIndicators.jsx'
import ServicesSection from '../components/home/ServicesSection.jsx'
import AboutSection from '../components/home/AboutSection.jsx'
import TargetClientsSection from '../components/home/TargetClientsSection.jsx'
import BenefitsSection from '../components/home/BenefitsSection.jsx'
import ExpertiseSection from '../components/home/ExpertiseSection.jsx'
import CaseStudiesSection from '../components/home/CaseStudiesSection.jsx'
import CTABanner from '../components/home/CTABanner.jsx'
import PartnerLogos from '../components/home/PartnerLogos.jsx'
import BlogSection from '../components/home/BlogSection.jsx'

export default function HomePage() {
  const { data, isLoading, isError, refetch } = useHomeContent()

  useEffect(() => {
    if (!data?.seo) return
    if (data.seo.title) document.title = data.seo.title
    if (data.seo.description) document.querySelector('meta[name="description"]')?.setAttribute('content', data.seo.description)
  }, [data])

  if (isLoading) {
    return <main id="main" aria-busy="true" className="flex min-h-[60vh] items-center justify-center"><Loader2 className="animate-spin text-accent" aria-label="Memuat" /></main>
  }
  if (isError || !data) {
    return (
      <main id="main"><Container className="section-y text-center">
        <h1 className="text-h2">Halaman ini tidak dapat dimuat</h1>
        <p className="mt-3">Periksa koneksi internet Anda lalu coba lagi.</p>
        <Button className="mt-8" onClick={() => refetch()}>Coba lagi</Button>
      </Container></main>
    )
  }
  // Section yang di-unpublish di admin datang sebagai null dan tidak dirender.
  return (
    <main id="main">
      {data.hero && <HeroSection data={data.hero} />}
      {data.trust?.length > 0 && <TrustIndicators items={data.trust} />}
      {data.services && <ServicesSection data={data.services} />}
      {data.about && <AboutSection data={data.about} />}
      {data.targetClients && <TargetClientsSection data={data.targetClients} />}
      {data.benefits && <BenefitsSection data={data.benefits} />}
      {data.expertise && <ExpertiseSection data={data.expertise} />}
      {data.caseStudies && <CaseStudiesSection data={data.caseStudies} />}
      {data.cta && <CTABanner data={data.cta} />}
      {data.partners && <PartnerLogos data={data.partners} />}
      {data.blog && <BlogSection data={data.blog} />}
    </main>
  )
}
