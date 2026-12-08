import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import { ServicesListPage, CaseStudiesListPage, CaseCategoryPage, CaseDetailPage, ContactPage, ServiceDetailPage, BlogListPage, BlogPostPage, TermsPage } from './pages/ContentPages.jsx'

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesListPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="case-studies" element={<CaseStudiesListPage />} />
        <Route path="case-studies/category/:slug" element={<CaseCategoryPage />} />
        <Route path="case-studies/:slug" element={<CaseDetailPage />} />
        <Route path="blog" element={<BlogListPage />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="/admin/*" element={<Suspense fallback={null}><AdminApp /></Suspense>} />
    </Routes>
  )
}