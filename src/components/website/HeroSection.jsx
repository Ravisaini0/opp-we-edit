import { useEffect, useRef } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'

const STATS = [
  { value: '150+', label: 'Projects Done' },
  { value: '50+', label: 'Happy Clients' },
  { value: '100%', label: 'Quality Work' },
  { value: '24/7', label: 'Support' },
]

const SERVICES_ICONS = [
  { icon: '🎨', label: 'Graphic Design' },
  { icon: '🎬', label: 'Video Editing' },
  { icon: '📱', label: 'Content Creation' },
  { icon: '📸', label: 'Social Media' },
]

export default function HeroSection() {
  const titleRef = useRef(null)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    setTimeout(() => {
      el.style.transition = 'all 0.8s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 300)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#F5C518]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#F5C518]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-full h-full opacity-5"
          style={{backgroundImage: 'radial-gradient(circle at 80% 50%, #F5C518 0%, transparent 50%)'}}></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{backgroundImage:'linear-gradient(#F5C518 1px, transparent 1px), linear-gradient(90deg, #F5C518 1px, transparent 1px)', backgroundSize:'60px 60px'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div ref={titleRef}>
            <div className="section-badge mb-6">
              ✦ Creative Design & Editing Studio ✦
            </div>
            <h1 className="hero-title text-white mb-4" style={{fontSize:'clamp(52px, 8vw, 100px)'}}>
              TURNING YOUR
              <br />
              <span className="text-[#F5C518]">"OOPS"</span>
              <br />
              INTO <span className="text-[#F5C518]">"WOW."</span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
              We create eye-catching designs, cinematic edits and powerful content that speaks for you. From simple ideas to stunning visuals.
            </p>

            {/* Service Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {SERVICES_ICONS.map(s => (
                <div key={s.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300">
                  <span>{s.icon}</span> {s.label}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo('portfolio')}
                className="flex items-center gap-2 bg-[#F5C518] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#D4A017] transition-all hover:shadow-lg hover:shadow-[#F5C518]/30"
              >
                View Portfolio <FiArrowRight />
              </button>
              <a
                href="https://wa.me/918233220267?text=Hi! I'd like to discuss a project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-full font-semibold hover:border-[#F5C518] hover:text-[#F5C518] transition-all"
              >
                <BsWhatsapp className="text-green-400" /> Contact Us
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mt-12">
              {STATS.map(stat => (
                <div key={stat.label} className="text-center">
                  <div className="text-[#F5C518] font-bold text-2xl" style={{fontFamily:'Bebas Neue',letterSpacing:'1px'}}>{stat.value}</div>
                  <div className="text-gray-500 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Hero Visual */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              {/* Main display card */}
              <div className="hero-video-card relative bg-[#111] rounded-3xl overflow-hidden border border-white/10 aspect-[4/3]">
                <div className="hero-video-fallback absolute inset-0 flex items-center justify-center flex-col gap-4">
                  {/* OOPS Logo in circle */}
                  <div className="w-40 h-40 rounded-full bg-[#F5C518] flex items-center justify-center shadow-2xl animate-float">
                    <div className="text-center">
                      <div className="text-black text-3xl font-black" style={{fontFamily:'Bebas Neue',letterSpacing:'3px'}}>OOPS!</div>
                      <div className="text-black text-sm font-bold">WE-EDIT</div>
                    </div>
                  </div>
                </div>
                <video
                  src="/videos/oops.mp4"
                  className="hero-eye-video"
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="auto"
                  aria-label="OOPS WE-EDIT animated reel preview"
                  onLoadedData={(event) => event.currentTarget.play().catch(() => {})}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#F5C518]/10 to-transparent z-10 pointer-events-none"></div>
                {/* Floating badges */}
                <div className="absolute top-4 left-4 z-20 bg-black/80 rounded-xl px-3 py-2 text-xs border border-[#F5C518]/30">
                  <span className="text-[#F5C518]">▶</span> <span className="text-white ml-1">Reel Editing</span>
                </div>
                <div className="absolute bottom-4 right-4 z-20 bg-black/80 rounded-xl px-3 py-2 text-xs border border-[#F5C518]/30">
                  <span className="text-green-400">●</span> <span className="text-white ml-1">Available Now</span>
                </div>
              </div>

              {/* Floating stat cards */}
              <div className="absolute -bottom-6 -left-6 z-30 bg-[#1A1A1A] border border-[#F5C518]/30 rounded-2xl p-4 shadow-xl">
                <div className="text-[#F5C518] text-2xl font-black" style={{fontFamily:'Bebas Neue'}}>30M+</div>
                <div className="text-gray-400 text-xs">Total Views</div>
              </div>
              <div className="absolute -top-4 -right-4 z-30 bg-[#F5C518] rounded-2xl p-4 shadow-xl">
                <div className="text-black text-2xl font-black" style={{fontFamily:'Bebas Neue'}}>5⭐</div>
                <div className="text-black/70 text-xs font-semibold">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-gray-500 text-xs tracking-widest">SCROLL</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#F5C518] to-transparent"></div>
      </div>
    </section>
  )
}
