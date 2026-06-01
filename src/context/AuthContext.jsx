import { createContext, useContext, useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'
import api from '../api/axios'
import { adminLogin } from '../api/services'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      try {
        const decoded = jwtDecode(token)
        if (decoded.exp * 1000 > Date.now()) {
          setUser({ ...decoded, token })
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        } else {
          localStorage.removeItem('adminToken')
        }
      } catch {
        localStorage.removeItem('adminToken')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const authData = await adminLogin({ email, password })
    if (!authData?.token) throw new Error('Login failed')
    const { token, role, username } = authData
    localStorage.setItem('adminToken', token)
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser({ email, role, username, token })
    return authData
  }

  const logout = () => {
    localStorage.removeItem('adminToken')
    delete api.defaults.headers.common['Authorization']
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAdmin: user?.role === 'ADMIN' }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
