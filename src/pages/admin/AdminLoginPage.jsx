import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function AdminLoginPage() {
  const [form, setForm] = useState({ email: 'admin@oopsweedit.com', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return toast.error('Fill all fields')
    setLoading(true)
    try {
      await login(form.email, form.password)
      toast.success('Welcome back, Admin!')
      navigate('/admin')
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid credentials'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#F5C518]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#F5C518]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-sm relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-[#F5C518] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#F5C518]/30">
            <span className="text-black text-3xl font-black" style={{fontFamily:'Bebas Neue'}}>OO</span>
          </div>
          <h1 className="text-[#F5C518] text-2xl font-black" style={{fontFamily:'Bebas Neue',letterSpacing:'2px'}}>OOPS! WE-EDIT</h1>
          <p className="text-gray-500 text-sm mt-1">Admin Login</p>
          <div className="mt-2 text-gray-600 text-xs">Secure access only for admin.</div>
        </div>

        <div className="bg-[#111] border border-white/5 rounded-3xl p-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="text-gray-400 text-sm mb-2 block">Email</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input
                  type="email"
                  className="form-input pl-10"
                  placeholder="admin@oopsweedit.com"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="text-gray-400 text-sm mb-2 block">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input pl-10 pr-10"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#F5C518] text-black py-3 rounded-xl font-bold hover:bg-[#D4A017] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div> Logging in...</>
              ) : (
                <>🔐 Login Securely</>
              )}
            </button>
          </form>
          <p className="text-center text-gray-600 text-xs mt-6">
            This area is restricted. Unauthorized access is prohibited.
          </p>
        </div>

        <div className="text-center mt-6">
          <a href="/" className="text-gray-500 text-sm hover:text-[#F5C518] transition-colors">← Back to website</a>
        </div>
      </div>
    </div>
  )
}
