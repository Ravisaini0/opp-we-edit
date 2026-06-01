import { BsInstagram, BsWhatsapp, BsYoutube, BsBehance, BsDribbble } from 'react-icons/bs'

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div className="text-[#F5C518] text-2xl font-black" style={{fontFamily:'Bebas Neue',letterSpacing:'2px'}}>OOPS! WE-EDIT</div>
              <div className="text-gray-500 text-xs tracking-widest">CREATIVE DESIGN & EDITING STUDIO</div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Creative Design, Video Editing & Content Creation Studio helping brands grow.
            </p>
            <div className="flex gap-3">
              {[
                { icon: BsInstagram, href:'https://www.instagram.com/oops_we_edit?igsh=aXB2N3F5a2pyOTBt', color:'#E1306C' },
                { icon: BsWhatsapp, href:'https://wa.me/918233220267', color:'#25D366' },
                { icon: BsYoutube, href:'#', color:'#FF0000' },
                { icon: BsBehance, href:'#', color:'#1769FF' },
                { icon: BsDribbble, href:'#', color:'#EA4C89' },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:scale-110 transition-transform">
                  <s.icon style={{color: s.color}} size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-white font-bold mb-5">Quick Links</div>
            {['Home','Portfolio','Services','About Us','Contact'].map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase().replace(' ','-'))}
                className="block text-gray-500 hover:text-[#F5C518] text-sm mb-3 transition-colors">
                {l}
              </button>
            ))}
          </div>

          {/* Services */}
          <div>
            <div className="text-white font-bold mb-5">Our Services</div>
            {['Graphic Design','Video Editing','Content Creation','Reel Editing','Thumbnail Design'].map(s => (
              <div key={s} className="text-gray-500 text-sm mb-3">{s}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div className="text-white font-bold mb-5">Contact Us</div>
            <div className="space-y-3 text-gray-500 text-sm">
              <div>📞 +91 8233220267</div>
              <div>✉️ girishmundra2004@gmail.com</div>
              <div>📍 Jaipur, Rajasthan, India</div>
            </div>
            {/* Newsletter */}
            <div className="mt-6">
              <div className="text-white font-bold text-sm mb-3">Newsletter</div>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-xs placeholder-gray-600 outline-none focus:border-[#F5C518]/50"
                />
                <button className="bg-[#F5C518] text-black px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#D4A017] transition-colors">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="cinematic-line mb-8"></div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-gray-600 text-sm">© 2025 OOPS! WE-EDIT. All Rights Reserved.</div>
          <div className="text-gray-600 text-sm flex items-center gap-1">
              <p className="text-sm">
    Developed by{" "}
    <a
      href="https://portfolio-website-ravisaini0s-projects.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-orange-400 hover:text-orange-300 transition duration-300"
    >
      Ravi saini 
    </a>
  </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
