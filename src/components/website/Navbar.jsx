import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiSun, FiMoon, FiMenu, FiX, FiLock } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { isDark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      // Update active section
      const sections = ['home','portfolio','services','about','pricing','contact']
      for (const s of sections.reverse()) {
        const el = document.getElementById(s)
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(s)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button onClick={() => scrollTo('#home')} className="flex items-center gap-2">
            <img src="/logo/logo.png" alt="OOPS! WE-EDIT" className="h-10 w-auto" 
                 onError={e => { e.target.style.display='none' }} />
            <div>
              <div className="text-[#F5C518] font-bold text-lg leading-none" style={{fontFamily:'Bebas Neue',letterSpacing:'2px'}}>
                OOPS! WE-EDIT
              </div>
              <div className="text-gray-400 text-[9px] tracking-widest">CREATIVE STUDIO</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className={`nav-link text-sm font-medium ${active === l.href.replace('#','') ? 'text-[#F5C518]' : 'text-gray-300'}`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button onClick={toggle} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#F5C518]/20 transition-colors">
              {isDark ? <FiSun className="text-[#F5C518]" size={16} /> : <FiMoon className="text-[#F5C518]" size={16} />}
            </button>
            <button
              onClick={() => navigate('/admin/login')}
              className="hidden sm:flex items-center gap-2 bg-[#F5C518] text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#D4A017] transition-colors"
            >
              <FiLock size={14} />
              Admin Login
            </button>
            <button
              className="lg:hidden w-9 h-9 flex items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX className="text-white" size={22} /> : <FiMenu className="text-white" size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#111] border-t border-white/10 px-4 py-4">
          {NAV_LINKS.map(l => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="block w-full text-left py-3 text-gray-300 hover:text-[#F5C518] border-b border-white/5 text-sm"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { navigate('/admin/login'); setMenuOpen(false) }}
            className="mt-4 w-full bg-[#F5C518] text-black py-2 rounded-full text-sm font-semibold"
          >
            Admin Login
          </button>
        </div>
      )}
    </nav>
  )
}
