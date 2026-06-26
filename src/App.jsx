import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import MainLayout from './layouts/MainLayout.jsx'

// ── Lazy-load pages for code splitting ──────────────────────────────────────
const Home     = lazy(() => import('./pages/Home.jsx'))
const About    = lazy(() => import('./pages/About.jsx'))
const Courses  = lazy(() => import('./pages/Courses.jsx'))
const Careers  = lazy(() => import('./pages/Careers.jsx'))
const Gallery  = lazy(() => import('./pages/Gallery.jsx'))
const FAQ      = lazy(() => import('./pages/FAQ.jsx'))
const Contact  = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

// ── Page loading spinner ─────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#006B3F] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#006B3F] font-medium text-sm">Loading...</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><Home /></Suspense></MainLayout>}     path="/" />
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><About /></Suspense></MainLayout>}    path="/about" />
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><Courses /></Suspense></MainLayout>}  path="/courses" />
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><Careers /></Suspense></MainLayout>}  path="/careers" />
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><Gallery /></Suspense></MainLayout>}  path="/gallery" />
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><FAQ /></Suspense></MainLayout>}      path="/faq" />
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><Contact /></Suspense></MainLayout>}  path="/contact" />
          <Route element={<MainLayout><Suspense fallback={<PageLoader />}><NotFound /></Suspense></MainLayout>} path="*" />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
