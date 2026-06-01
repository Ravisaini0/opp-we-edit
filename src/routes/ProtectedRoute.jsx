import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingScreen from '../components/common/LoadingScreen'
import AdminLayout from '../components/admin/AdminLayout'

export default function ProtectedRoute() {
  const { user, loading, isAdmin } = useAuth()

  if (loading) return <LoadingScreen />
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  )
}
