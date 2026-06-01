import { useState, useEffect } from 'react'
import { getSeoSettings, updateSeoSettings } from '../../api/services'
import { FiSave, FiGlobe } from 'react-icons/fi'
import toast from 'react-hot-toast'

const DEFAULT_SEO = {
  siteTitle: 'OOPS! WE-EDIT | Creative Design & Editing Studio - Jaipur',
  metaDescription: 'OOPS! WE-EDIT - Premium Creative Design & Editing Studio in Jaipur. Specializing in Video Editing, Graphic Design, Reels, Thumbnails & Content Creation.',
  keywords: 'video editing jaipur, graphic design jaipur, reel editing, thumbnail design, content creation studio, oops we edit',
  ogTitle: 'OOPS! WE-EDIT - Creative Design Studio',
  ogDescription: 'Turning your OOPS into WOW. Premium creative studio in Jaipur.',
  googleAnalyticsId: '',
  facebookPixelId: '',
  robotsTxt: 'User-agent: *\nAllow: /',
  canonicalUrl: 'https://oopsweedit.com',
}

export default function AdminSEO() {
  const [form, setForm] = useState(DEFAULT_SEO)
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    getSeoSettings().then(data => { if (data) setForm(data) }).catch(() => {})
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await updateSeoSettings(form)
      toast.success('SEO settings saved!')
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'SEO save failed')
    } finally {
      setLoading(false)
    }
  }

  const Field = ({ label, name, textarea, placeholder, hint }) => (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-gray-300 text-sm font-medium">{label}</label>
        {hint && <span className="text-gray-600 text-xs">{hint}</span>}
      </div>
      {textarea ? (
        <textarea
          className="form-input resize-none"
          rows={3}
          placeholder={placeholder}
          value={form[name] || ''}
          onChange={e => setForm({...form, [name]: e.target.value})}
        />
      ) : (
        <input
          className="form-input"
          placeholder={placeholder}
          value={form[name] || ''}
          onChange={e => setForm({...form, [name]: e.target.value})}
        />
      )}
    </div>
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>SEO Settings</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your website's search engine optimization</p>
        </div>
        <a href="/" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 border border-white/20 text-gray-400 px-4 py-2 rounded-xl text-sm hover:border-white/40 hover:text-white transition-colors">
          <FiGlobe size={14} /> View Site
        </a>
      </div>

      <form onSubmit={handleSave}>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Basic SEO */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
            <h2 className="text-white font-bold mb-5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F5C518]/20 flex items-center justify-center text-[#F5C518] text-xs">1</span>
              Basic SEO
            </h2>
            <Field label="Site Title" name="siteTitle" placeholder="Your site title" hint="60 chars max" />
            <Field label="Meta Description" name="metaDescription" textarea placeholder="Describe your site..." hint="160 chars max" />
            <Field label="Keywords" name="keywords" textarea placeholder="keyword1, keyword2, ..." hint="Comma separated" />
            <Field label="Canonical URL" name="canonicalUrl" placeholder="https://oopsweedit.com" />
          </div>

          {/* Open Graph / Social */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
            <h2 className="text-white font-bold mb-5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F5C518]/20 flex items-center justify-center text-[#F5C518] text-xs">2</span>
              Open Graph (Social Sharing)
            </h2>
            <Field label="OG Title" name="ogTitle" placeholder="Title for social shares" />
            <Field label="OG Description" name="ogDescription" textarea placeholder="Description for social shares" />

            <h2 className="text-white font-bold mb-5 mt-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F5C518]/20 flex items-center justify-center text-[#F5C518] text-xs">3</span>
              Analytics & Tracking
            </h2>
            <Field label="Google Analytics ID" name="googleAnalyticsId" placeholder="G-XXXXXXXXXX" />
            <Field label="Facebook Pixel ID" name="facebookPixelId" placeholder="000000000000000" />
          </div>

          {/* Robots.txt */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6 lg:col-span-2">
            <h2 className="text-white font-bold mb-5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F5C518]/20 flex items-center justify-center text-[#F5C518] text-xs">4</span>
              Robots.txt
            </h2>
            <textarea
              className="form-input resize-none font-mono text-sm"
              rows={5}
              value={form.robotsTxt || ''}
              onChange={e => setForm({...form, robotsTxt: e.target.value})}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all text-sm ${
              saved
                ? 'bg-green-500 text-white'
                : 'bg-[#F5C518] text-black hover:bg-[#D4A017]'
            } disabled:opacity-50`}
          >
            {loading ? (
              <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div> Saving...</>
            ) : saved ? (
              <>✓ Saved!</>
            ) : (
              <><FiSave size={16} /> Save SEO Settings</>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
