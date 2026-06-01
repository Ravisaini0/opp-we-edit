import { useEffect, useState } from 'react'
import { FiInstagram, FiPlay, FiX } from 'react-icons/fi'
import { getPortfolio } from '../../api/services'

export default function ReelsSection() {
  const [reels, setReels] = useState([])
  const [playing, setPlaying] = useState(null)

  useEffect(() => {
    Promise.all([getPortfolio('Reels'), getPortfolio('Shorts')])
      .then(([reelItems, shortItems]) => {
        const data = [...(reelItems || []), ...(shortItems || [])]
          .filter(item => item.active !== false)
          .slice(0, 4)
        setReels(data)
      })
      .catch(() => setReels([]))
  }, [])

  if (reels.length === 0) return null

  return (
    <section className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="section-badge">Latest Content</div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-4" style={{fontFamily:'Montserrat'}}>
              LATEST REEL
            </h2>
          </div>
          <a href="https://www.instagram.com/oops_we_edit?igsh=aXB2N3F5a2pyOTBt" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#F5C518] hover:underline text-sm">
            <FiInstagram /> Follow on Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {reels.map(reel => (
            <button key={reel.id} type="button" onClick={() => setPlaying(reel)} className="portfolio-item group cursor-pointer aspect-[9/16] relative rounded-2xl overflow-hidden bg-[#111]">
              {reel.type === 'video' ? (
                <video src={reel.fileUrl} muted playsInline preload="metadata" className="w-full h-full object-cover" />
              ) : (
                <img src={reel.thumbnailUrl || reel.fileUrl} alt={reel.title} className="w-full h-full object-cover" loading="lazy" />
              )}
              <div className="portfolio-overlay rounded-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="play-btn">
                    <FiPlay className="text-black ml-1" size={18} />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white font-semibold text-sm">{reel.title}</div>
                  <div className="text-gray-300 text-xs">{reel.views || 0} views</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {playing && (
        <div className="fixed inset-0 z-[1200] bg-black/90 flex items-center justify-center p-4">
          <button onClick={() => setPlaying(null)} className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#F5C518]" title="Close">
            <FiX size={22} />
          </button>
          <button onClick={() => setPlaying(null)} className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20">
            Back
          </button>
          <div className="w-full max-w-4xl">
            {playing.type === 'video' ? (
              <video src={playing.fileUrl} controls autoPlay className="w-full max-h-[85vh] rounded-2xl bg-black object-contain" />
            ) : (
              <img src={playing.fileUrl || playing.thumbnailUrl} alt={playing.title} className="w-full max-h-[85vh] rounded-2xl object-contain" />
            )}
            <div className="text-white font-semibold mt-3">{playing.title}</div>
          </div>
        </div>
      )}
    </section>
  )
}
