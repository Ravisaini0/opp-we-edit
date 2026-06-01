import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import { BsInstagram, BsWhatsapp, BsYoutube } from 'react-icons/bs'
import { sendMessage } from '../../api/services'
import toast from 'react-hot-toast'

export default function ContactSection() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', service:'', message:'' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all required fields')
      return
    }
    setLoading(true)
    try {
      await sendMessage(form)
      toast.success('Message sent! We\'ll get back to you soon.')
      setForm({ name:'', email:'', phone:'', service:'', message:'' })
    } catch {
      toast.error('Failed to send. Try WhatsApp instead.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-badge">Get In Touch</div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-4" style={{fontFamily:'Montserrat'}}>
            HAVE A PROJECT IN MIND?
          </h2>
          <p className="text-gray-400 mt-4">Let's make your idea a reality.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-white text-2xl font-bold mb-8">Let's work together</h3>
            <div className="space-y-5">
              <a href="tel:+918233220267" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#F5C518]/10 border border-[#F5C518]/20 flex items-center justify-center group-hover:bg-[#F5C518]/20 transition-colors">
                  <FiPhone className="text-[#F5C518]" />
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Phone / WhatsApp</div>
                  <div className="text-white font-semibold">+91 8233220267</div>
                </div>
              </a>
              <a href="mailto:girishmundra2004@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#F5C518]/10 border border-[#F5C518]/20 flex items-center justify-center group-hover:bg-[#F5C518]/20 transition-colors">
                  <FiMail className="text-[#F5C518]" />
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Email</div>
                  <div className="text-white font-semibold">girishmundra2004@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F5C518]/10 border border-[#F5C518]/20 flex items-center justify-center">
                  <FiMapPin className="text-[#F5C518]" />
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Location</div>
                  <div className="text-white font-semibold">Jaipur, Rajasthan, India</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <div className="text-gray-400 text-sm mb-4">Follow us</div>
              <div className="flex gap-3">
                {[
                  { icon: BsInstagram, label:'Instagram', href:'https://www.instagram.com/oops_we_edit?igsh=aXB2N3F5a2pyOTBt', color:'#E1306C' },
                  { icon: BsWhatsapp, label:'WhatsApp', href:'https://wa.me/918233220267', color:'#25D366' },
                  { icon: BsYoutube, label:'YouTube', href:'#', color:'#FF0000' },
                ].map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[#111] border border-white/10 flex items-center justify-center hover:scale-110 transition-transform"
                    style={{'--hover-color': s.color}}
                  >
                    <s.icon style={{color: s.color}} size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA Banner */}
            <div className="mt-10 bg-[#F5C518] rounded-2xl p-6">
              <div className="text-black font-black text-xl mb-2" style={{fontFamily:'Montserrat'}}>Quick Response?</div>
              <p className="text-black/70 text-sm mb-4">Get an instant reply on WhatsApp</p>
              <a
                href="https://wa.me/918233220267?text=Hi! I want to discuss a project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold w-fit hover:bg-gray-900 transition-colors"
              >
                <BsWhatsapp className="text-green-400" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-[#111] border border-white/5 rounded-3xl p-8">
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Your Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ankit Sharma"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Email *</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Phone</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={e => setForm({...form, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Service Needed</label>
                <select
                  className="form-input"
                  value={form.service}
                  onChange={e => setForm({...form, service: e.target.value})}
                >
                  <option value="">Select service</option>
                  <option>Graphic Design</option>
                  <option>Video Editing</option>
                  <option>Reel Editing</option>
                  <option>Thumbnail Design</option>
                  <option>Content Creation</option>
                  <option>Social Media</option>
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label className="text-gray-400 text-sm mb-2 block">Message *</label>
              <textarea
                className="form-input resize-none"
                rows={4}
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={e => setForm({...form, message: e.target.value})}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#F5C518] text-black py-3 rounded-xl font-bold hover:bg-[#D4A017] transition-colors disabled:opacity-50"
            >
              {loading ? 'Sending...' : <><FiSend /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
