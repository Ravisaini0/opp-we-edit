import { Routes, Route } from 'react-router-dom'
import { Suspense, lazy, useState, useEffect } from 'react'
import LoadingScreen from './components/common/LoadingScreen'
import ProtectedRoute from './routes/ProtectedRoute'

const HomePage = lazy(() => import('./pages/HomePage'))
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminUpload = lazy(() => import('./pages/admin/AdminUpload'))
const AdminPortfolio = lazy(() => import('./pages/admin/AdminPortfolio'))
const AdminServices = lazy(() => import('./pages/admin/AdminServices'))
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'))
const AdminSEO = lazy(() => import('./pages/admin/AdminSEO'))
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'))
const AdminTestimonials = lazy(() => import('./pages/admin/AdminTestimonials'))
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories'))

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <LoadingScreen />

  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route index element={<AdminDashboard />} />
          <Route path="upload" element={<AdminUpload />} />
          <Route path="portfolio" element={<AdminPortfolio />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="seo" element={<AdminSEO />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Suspense>
  )
}

export default App
