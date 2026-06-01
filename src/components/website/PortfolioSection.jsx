import { useState, useEffect, useRef } from 'react'
import { FiPlay, FiX } from 'react-icons/fi'
import { getCategories, getPortfolio } from '../../api/services'

const DEFAULT_CATEGORIES = ['All', 'Posters', 'Reels', 'Shorts', 'Thumbnails', 'Logos', 'Branding']
const FALLBACK_WORK_VIDEO = '/videos/oops.mp4'

function WorkVideoPreview({ src, title }) {
  const [videoSrc, setVideoSrc] = useState(src || FALLBACK_WORK_VIDEO)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setVideoSrc(src || FALLBACK_WORK_VIDEO)
    setReady(false)
  }, [src])

  return (
    <div className="work-video-shell rounded-xl">
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#1A1A1A]">
          <div className="work-video-loader">
            <span>OOPS!</span>
            <small>WE-EDIT</small>
          </div>
        </div>
      )}
      <video
        key={videoSrc}
        src={videoSrc}
        title={title}
        muted
        loop
        autoPlay
        playsInline
        preload="auto"
        className={`work-video-preview rounded-xl ${ready ? 'opacity-100' : 'opacity-0'}`}
        onCanPlay={() => setReady(true)}
        onLoadedData={(event) => {
          setReady(true)
          event.currentTarget.play().catch(() => {})
        }}
        onError={() => {
          if (videoSrc !== FALLBACK_WORK_VIDEO) setVideoSrc(FALLBACK_WORK_VIDEO)
          else setReady(true)
        }}
      />
    </div>
  )
}

export default function PortfolioSection() {
  const [active, setActive] = useState('All')
  const [items, setItems] = useState([])
  const [managedCategories, setManagedCategories] = useState(DEFAULT_CATEGORIES.filter(c => c !== 'All'))
  const [displayed, setDisplayed] = useState([])
  const [preview, setPreview] = useState(null)
  const sectionRef = useRef(null)
  const categories = ['All', ...managedCategories]

  useEffect(() => {
    getPortfolio()
      .then(data => { setItems(data || []); setDisplayed(data || []) })
      .catch(() => {})
    getCategories()
      .then(data => setManagedCategories((data || []).map(category => category.name)))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (active === 'All') setDisplayed(items)
    else setDisplayed(items.filter(i => i.category === active))
  }, [active, items])

  const openPreview = (item) => {
    setPreview(item)
  }

  const showAllWorks = () => {
    setActive('All')
    setDisplayed(items)
    requestAnimationFrame(() => {
      sectionRef.current?.querySelector('.portfolio-grid')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.05 }
    )
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [displayed.length])

  return (
    <section id="portfolio" className="py-24 bg-[#0A0A0A]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 animate-on-scroll">
          <div>
            <div className="section-badge">Latest Works</div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-4" style={{fontFamily:'Montserrat'}}>
              OUR WORK
            </h2>
          </div>
          <button
            type="button"
            onClick={showAllWorks}
            className="mt-4 lg:mt-0 flex items-center gap-2 bg-[#F5C518] text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#D4A017] transition-colors"
          >
            View All Works &gt;
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 animate-on-scroll">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                active === cat
                  ? 'bg-[#F5C518] text-black'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="portfolio-grid columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 scroll-mt-24">
          {displayed.map((item, i) => (
            <div
              role="button"
              tabIndex={0}
              key={item.id}
              onClick={() => openPreview(item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') openPreview(item)
              }}
              className="portfolio-item work-card block w-full text-left bg-transparent border-0 p-0 break-inside-avoid group cursor-pointer"
              style={{ animationDelay: `${Math.min(i, 8) * 0.04}s` }}
            >
              {item.type === 'video' ? (
                <WorkVideoPreview src={item.fileUrl} title={item.title} />
              ) : (
                <img
                  src={item.thumbnailUrl || item.fileUrl}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-xl"
                  loading={i < 8 ? 'eager' : 'lazy'}
                  onError={e => e.currentTarget.style.display = 'none'}
                />
              )}
              <div className="portfolio-overlay rounded-xl flex flex-col justify-end p-4">
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="play-btn">
                      <FiPlay className="text-black ml-1" size={18} />
                    </div>
                  </div>
                )}
                <div className="text-white font-semibold text-sm">{item.title}</div>
              </div>
            </div>
          ))}
        </div>

        {displayed.length === 0 && (
          <div className="text-center text-gray-500 py-16">No works found in this category.</div>
        )}
      </div>
      {preview && (
        <div className="fixed inset-0 z-[1200] bg-black/90 flex items-center justify-center p-4">
          <button onClick={() => setPreview(null)} className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#F5C518]" title="Close">
            <FiX size={22} />
          </button>
          <button onClick={() => setPreview(null)} className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20">
            Back
          </button>
          <div className="w-full max-w-5xl max-h-[85vh]">
            {preview.type === 'video' ? (
              <video src={preview.fileUrl} controls autoPlay className="w-full max-h-[85vh] rounded-2xl bg-black object-contain" />
            ) : (
              <img src={preview.fileUrl || preview.thumbnailUrl} alt={preview.title} className="w-full max-h-[85vh] rounded-2xl object-contain" />
            )}
            <div className="text-white font-semibold mt-3">{preview.title}</div>
          </div>
        </div>
      )}
    </section>
  )
}
