const FEATURES = [
  { icon:'💡', title:'Creative Ideas', desc:'We think outside the box to create unique visuals.' },
  { icon:'⚡', title:'Fast Delivery', desc:'Quick turnaround without compromising quality.' },
  { icon:'🏆', title:'High Quality', desc:'Premium output that stands out from the crowd.' },
  { icon:'😊', title:'Client Satisfaction', desc:'Your satisfaction is our top priority, always.' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="section-badge">About Studio</div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-4 mb-6" style={{fontFamily:'Montserrat'}}>
              About <span className="text-[#F5C518]">OOPS!</span><br />WE-EDIT
            </h2>
            <div className="cinematic-line w-24 mb-6"></div>
            <p className="text-gray-400 leading-relaxed mb-4">
              We are a team of passionate creators who believe in creativity, quality and perfection. From simple ideas to stunning visuals – we turn everything into WOW.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Based in Jaipur, Rajasthan, we've helped 50+ brands build their visual identity and grow their social media presence. Our work speaks for itself — with over 30 million views across our portfolio.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {FEATURES.map(f => (
                <div key={f.title} className="flex items-start gap-3 p-4 bg-[#111] rounded-xl border border-white/5">
                  <span className="text-2xl">{f.icon}</span>
                  <div>
                    <div className="text-white font-semibold text-sm">{f.title}</div>
                    <div className="text-gray-500 text-xs mt-1">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Studio Image / Visual */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden bg-[#111] border border-white/5 aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5C518]/10 to-transparent"></div>
              <div className="text-center relative z-10 p-8">
                <div className="text-8xl mb-6">🎬</div>
                <div className="text-[#F5C518] text-4xl font-black mb-2" style={{fontFamily:'Bebas Neue',letterSpacing:'2px'}}>
                  OOPS! WE-EDIT
                </div>
                <div className="text-gray-400">Creative Design & Editing Studio</div>
                <div className="mt-6 text-gray-500 text-sm">Jaipur, Rajasthan, India</div>
              </div>
            </div>
            {/* Floating stats */}
            <div className="absolute -bottom-4 -left-4 bg-[#F5C518] rounded-2xl p-4">
              <div className="text-black text-3xl font-black" style={{fontFamily:'Bebas Neue'}}>150+</div>
              <div className="text-black/70 text-xs font-semibold">Projects Done</div>
            </div>
            <div className="absolute -top-4 -right-4 bg-[#1A1A1A] border border-[#F5C518]/30 rounded-2xl p-4">
              <div className="text-[#F5C518] text-3xl font-black" style={{fontFamily:'Bebas Neue'}}>30M+</div>
              <div className="text-gray-400 text-xs">Total Views</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
