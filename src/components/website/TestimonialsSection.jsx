import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { getTestimonials } from '../../api/services'

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    getTestimonials()
      .then(data => setTestimonials(data || []))
      .catch(() => setTestimonials([]))
  }, [])

  useEffect(() => {
    if (current >= testimonials.length) setCurrent(0)
  }, [current, testimonials.length])

  if (testimonials.length === 0) return null

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const t = testimonials[current]

  return (
    <section className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-badge">Testimonials</div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-4" style={{fontFamily:'Montserrat'}}>
            WHAT CLIENTS SAY
          </h2>
          <div className="cinematic-line w-24 mx-auto mt-4"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="bg-[#111] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-6 right-8 text-[#F5C518]/20 text-9xl font-serif leading-none">"</div>
            <div className="relative z-10">
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating || 5)].map((_, i) => <span key={i} className="text-[#F5C518] text-lg">★</span>)}
              </div>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F5C518] flex items-center justify-center text-black font-bold">
                  {t.avatar || t.name?.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-gray-500 text-sm">{t.role}</div>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#F5C518] hover:text-[#F5C518] text-gray-400 transition-colors">
                <FiChevronLeft />
              </button>
              <button onClick={next} className="w-10 h-10 rounded-full bg-[#F5C518] flex items-center justify-center text-black hover:bg-[#D4A017] transition-colors">
                <FiChevronRight />
              </button>
              <div className="flex items-center gap-2 ml-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)} className={`h-1.5 rounded-full transition-all ${i === current ? 'w-6 bg-[#F5C518]' : 'w-1.5 bg-white/20'}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setCurrent(i)}
                className={`text-left rounded-2xl p-4 border transition-all ${i === current ? 'bg-[#F5C518]/10 border-[#F5C518]/40' : 'bg-[#111] border-white/5 hover:border-white/20'}`}
              >
                <div className="flex gap-1 mb-2">
                  {[...Array(item.rating || 5)].map((_, j) => <span key={j} className="text-[#F5C518] text-xs">★</span>)}
                </div>
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">"{item.text}"</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-7 h-7 rounded-full bg-[#F5C518] flex items-center justify-center text-black text-xs font-bold">
                    {item.avatar || item.name?.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">{item.name}</div>
                    <div className="text-gray-500 text-[10px]">{item.role}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
