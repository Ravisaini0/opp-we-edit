import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getDashboardStats, getAdminPortfolio, getMessages } from '../../api/services'
import { FiBriefcase, FiImage, FiVideo, FiMessageSquare, FiPlus } from 'react-icons/fi'

const EMPTY_STATS = { totalWorks: 0, totalPosts: 0, totalUsers: 0, messages: 0, unreadMessages: 0 }

export default function AdminDashboard() {
  const [stats, setStats] = useState(EMPTY_STATS)
  const [works, setWorks] = useState([])
  const [messages, setMessages] = useState([])

  useEffect(() => {
    getDashboardStats().then(data => setStats(data || EMPTY_STATS)).catch(() => {})
    getAdminPortfolio().then(data => setWorks((data || []).slice(0, 5))).catch(() => {})
    getMessages().then(data => setMessages((data || []).slice(0, 3))).catch(() => {})
  }, [])

  const statCards = [
    { label: 'Total Works', value: stats.totalWorks, icon: FiBriefcase, color: '#F5C518', change: 'Active portfolio items' },
    { label: 'Total Posts', value: stats.totalPosts, icon: FiImage, color: '#4ECDC4', change: 'All uploaded work' },
    { label: 'Admins', value: stats.totalUsers, icon: FiVideo, color: '#A855F7', change: 'Admin users' },
    { label: 'Messages', value: stats.messages, icon: FiMessageSquare, color: '#F97316', change: `${stats.unreadMessages || 0} unread` },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Dashboard Overview</h1>
        <Link to="/admin/upload" className="flex items-center gap-2 bg-[#F5C518] text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#D4A017] transition-colors">
          <FiPlus /> Add New Work
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(card => (
          <div key={card.label} className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="text-gray-400 text-sm">{card.label}</div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:`${card.color}20`}}>
                <card.icon style={{color:card.color}} size={18} />
              </div>
            </div>
            <div className="text-white text-3xl font-black mb-1" style={{fontFamily:'Bebas Neue'}}>{card.value}</div>
            <div className="text-gray-500 text-xs">{card.change}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-bold">Recent Works</h2>
            <Link to="/admin/portfolio" className="text-[#F5C518] text-sm hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {works.map(work => (
              <div key={work.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#F5C518]/10 flex items-center justify-center text-[#F5C518] shrink-0 text-xs font-bold">
                  {work.type?.[0]?.toUpperCase() || 'W'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-medium truncate">{work.title}</div>
                  <div className="text-gray-500 text-xs">{work.type} - {work.createdAt?.slice(0, 10) || 'No date'}</div>
                </div>
              </div>
            ))}
            {works.length === 0 && <div className="text-gray-600 text-sm py-6 text-center">No portfolio work yet.</div>}
          </div>
        </div>

        <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-bold">Recent Messages</h2>
            <Link to="/admin/messages" className="text-[#F5C518] text-sm hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={`flex items-start gap-3 p-3 rounded-xl ${!msg.read ? 'bg-[#F5C518]/5 border border-[#F5C518]/10' : 'hover:bg-white/5'}`}>
                <div className="w-8 h-8 rounded-full bg-[#F5C518] flex items-center justify-center text-black text-xs font-bold shrink-0">
                  {msg.senderName?.[0] || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="text-white text-sm font-medium">{msg.senderName}</div>
                    <div className="text-gray-600 text-xs">{msg.createdAt?.slice(0, 10)}</div>
                  </div>
                  <div className="text-gray-400 text-xs mt-0.5 truncate">{msg.message}</div>
                </div>
              </div>
            ))}
            {messages.length === 0 && <div className="text-gray-600 text-sm py-6 text-center">No messages yet.</div>}
          </div>

          <div className="mt-6 pt-5 border-t border-white/5">
            <div className="text-white font-bold text-sm mb-3">Quick Actions</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Add New Service', icon: '+', path: '/admin/services' },
                { label: 'Add New Work', icon: '+', path: '/admin/upload' },
                { label: 'Manage Portfolio', icon: '#', path: '/admin/portfolio' },
                { label: 'SEO Settings', icon: '*', path: '/admin/seo' },
              ].map(a => (
                <Link key={a.label} to={a.path}
                  className="flex items-center gap-2 p-3 bg-white/5 rounded-xl hover:bg-[#F5C518]/10 hover:border-[#F5C518]/20 border border-transparent transition-all text-sm text-gray-400 hover:text-white">
                  <span>{a.icon}</span> {a.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
