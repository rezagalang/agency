import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api.js'
import QueryState from '../components/common/QueryState.jsx'
import PageHero from '../components/common/PageHero.jsx'
import WhoWeAre from '../components/about/WhoWeAre.jsx'
import StatsBand from '../components/about/StatsBand.jsx'
import Philosophy from '../components/about/Philosophy.jsx'
import WhyWorkWithUs from '../components/about/WhyWorkWithUs.jsx'
import TeamSection from '../components/about/TeamSection.jsx'
import HistoryTimeline from '../components/about/HistoryTimeline.jsx'
import CTABanner from '../components/home/CTABanner.jsx'

// Semua blok diisi dari GET /public/about; blok yang di-unpublish di admin bernilai null dan dilewati.
export default function AboutPage() {
  const q = useQuery({ queryKey: ['about'], queryFn: () => api.get('/public/about').then((r) => r.data), retry: false })
  const d = q.data
  return (
    <QueryState query={q}>
      {d && (
        <main id="main">
          <PageHero title={d.intro?.pageTitle || 'Tentang perusahaan kami'} />
          {d.intro && <WhoWeAre data={d.intro} />}
          {d.stats && <StatsBand data={d.stats} />}
          {d.philosophy && <Philosophy data={d.philosophy} />}
          {d.why && <WhyWorkWithUs data={d.why} />}
          {d.team && <TeamSection data={d.team} />}
          {d.history && <HistoryTimeline data={d.history} />}
          {d.cta && <CTABanner data={d.cta} align="center" />}
        </main>
      )}
    </QueryState>
  )
}
