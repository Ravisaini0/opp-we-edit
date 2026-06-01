import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  FiHome, FiUpload, FiBriefcase, FiSettings, FiMessageSquare,
  FiLogOut, FiMenu, FiX, FiUsers, FiSearch, FiBell, FiChevronDown, FiStar, FiTag
} from 'react-icons/fi'
import toast from 'react-hot-toast'

const MENU = [
  { path:'/admin', icon:FiHome, label:'Dashboard', exact:true },
  { path:'/admin/upload', icon:FiUpload, label:'Upload Work' },
  { path:'/admin/portfolio', icon:FiBriefcase, label:'Manage Portfolio' },
  { path:'/admin/categories', icon:FiTag, label:'Categories' },
  { path:'/admin/services', icon:FiSettings, label:'Manage Services' },
  { path:'/admin/messages', icon:FiMessageSquare, label:'Messages' },
  { path:'/admin/testimonials', icon:FiStar, label:'Testimonials' },
  { path:'/admin/users', icon:FiUsers, label:'Users' },
  { path:'/admin/seo', icon:FiSearch, label:'SEO Settings' },
]

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-[#111] border-r border-white/5
        flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F5C518] rounded-xl flex items-center justify-center">
              <span className="text-black font-black text-sm" style={{fontFamily:'Bebas Neue'}}>OO</span>
            </div>
            <div>
              <div className="text-[#F5C518] font-black text-sm" style={{fontFamily:'Bebas Neue',letterSpacing:'1px'}}>OOPS! WE-EDIT</div>
              <div className="text-gray-500 text-[10px]">Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          {MENU.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `admin-sidebar-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User & Logout */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-8 h-8 rounded-full bg-[#F5C518] flex items-center justify-center text-black text-xs font-bold">
              {user?.username?.[0]?.toUpperCase() || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">{user?.username || 'Admin'}</div>
              <div className="text-gray-500 text-xs">{user?.role || 'ADMIN'}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors text-sm"
          >
            <FiLogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-[#111] border-b border-white/5 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <FiMenu className="text-white" size={22} />
            </button>
            {/* Search */}
            <div className="hidden sm:flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 w-64">
              <FiSearch className="text-gray-500" size={14} />
              <input placeholder="Search here..." className="bg-transparent text-white text-sm outline-none placeholder-gray-600 w-full" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-full bg-white/5 flex items-center justify-center">
              <FiBell className="text-gray-400" size={16} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#F5C518] rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-[#F5C518] flex items-center justify-center text-black text-xs font-bold">
                {user?.username?.[0]?.toUpperCase() || 'A'}
              </div>
              <div className="hidden sm:block">
                <div className="text-white text-sm font-medium">{user?.username || 'Admin'}</div>
                <div className="text-gray-500 text-[10px]">Super Admin</div>
              </div>
              <FiChevronDown className="text-gray-400" size={14} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
