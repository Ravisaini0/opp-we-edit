import { useEffect, useRef, useState } from 'react'
import { getServices } from '../../api/services'

const DEFAULT_SERVICES = [
  { id:1, icon:'🎨', title:'Graphic Design', description:'Logos, posters, banners & brand identity design.', color:'#F5C518' },
  { id:2, icon:'🎬', title:'Video Editing', description:'Cinematic edits, reels, shorts & promotional videos.', color:'#FF6B6B' },
  { id:3, icon:'📲', title:'Content Creation', description:'Thumbnails, social content & engaging visuals.', color:'#4ECDC4' },
  { id:4, icon:'📱', title:'Social Media', description:'Content strategy, posts & brand growth.', color:'#A855F7' },
  { id:5, icon:'✂️', title:'Reel Editing', description:'Shorts, Reels & TikTok edits that grab attention.', color:'#F97316' },
  { id:6, icon:'🖼️', title:'Thumbnail Design', description:'High CTR thumbnails that drive clicks.', color:'#22C55E' },
]

export default function ServicesSection() {
  const [services, setServices] = useState(DEFAULT_SERVICES)
  const sectionRef = useRef(null)

  useEffect(() => {
    getServices()
      .then(data => { if (data?.length) setServices(data) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="py-24 bg-[#0D0D0D]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <div className="section-badge">What We Do</div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-4 mb-4" style={{fontFamily:'Montserrat'}}>
            WHAT WE DO
          </h2>
          <div className="cinematic-line w-24 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            End-to-end creative solutions for your brand
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.id}
              className="animate-on-scroll card-hover group relative bg-[#111] border border-white/5 rounded-2xl p-6 overflow-hidden"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{background:`radial-gradient(circle at 50% 50%, ${service.color || '#F5C518'}10 0%, transparent 70%)`}}
              ></div>

              <div className="relative z-10">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform group-hover:scale-110"
                  style={{background:`${service.color || '#F5C518'}20`, border:`1px solid ${service.color || '#F5C518'}30`}}
                >
                  {service.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                <div
                  className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{background:`linear-gradient(to right, ${service.color || '#F5C518'}, transparent)`}}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
