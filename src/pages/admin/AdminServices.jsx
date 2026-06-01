import { useState, useEffect } from 'react'
import { getAdminServices, createService, updateService, deleteService } from '../../api/services'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'

const DEMO = [
  { id:1, icon:'🎨', title:'Graphic Design', description:'Logos, posters, banners & brand identity design.', price:'₹500', active:true },
  { id:2, icon:'🎬', title:'Video Editing', description:'Cinematic edits, reels, shorts & promotional videos.', price:'₹1000', active:true },
  { id:3, icon:'📲', title:'Content Creation', description:'Thumbnails, social content & engaging visuals.', price:'₹800', active:true },
  { id:4, icon:'📱', title:'Social Media', description:'Content strategy, posts & brand growth.', price:'₹2000', active:true },
  { id:5, icon:'✂️', title:'Reel Editing', description:'Shorts, Reels & TikTok edits that grab attention.', price:'₹700', active:true },
  { id:6, icon:'🖼️', title:'Thumbnail Design', description:'High CTR thumbnails that drive clicks.', price:'₹300', active:true },
]

const EMPTY = { icon:'', title:'', description:'', price:'', active:true }

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getAdminServices()
      .then(data => setServices(data || []))
      .catch(() => toast.error('Could not load services'))
  }, [])

  const openCreate = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (s) => { setEditing(s); setForm({ icon:s.icon, title:s.title, description:s.description, price:s.price||'', active:s.active }); setModal(true) }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.title) return toast.error('Title required')
    setLoading(true)
    try {
      if (editing) {
        const saved = await updateService(editing.id, form)
        setServices(services.map(s => s.id === editing.id ? saved : s))
        toast.success('Service updated!')
      } else {
        const saved = await createService(form)
        setServices([...services, saved])
        toast.success('Service created!')
      }
      setModal(false)
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Save failed')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return
    try {
      await deleteService(id)
      setServices(services.filter(s => s.id !== id))
      toast.success('Deleted.')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const toggleActive = async (service) => {
    try {
      const saved = await updateService(service.id, { active: !service.active })
      setServices(services.map(s => s.id === service.id ? saved : s))
      toast.success(saved.active ? 'Service enabled' : 'Service disabled')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Status update failed')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Manage Services</h1>
          <p className="text-gray-500 text-sm mt-1">{services.length} services configured</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#F5C518] text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#D4A017] transition-colors">
          <FiPlus /> Add Service
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(s => (
          <div key={s.id} className={`bg-[#111] border rounded-2xl p-5 transition-all ${s.active ? 'border-white/5' : 'border-white/5 opacity-60'}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="text-3xl">{s.icon}</div>
              <div className="flex gap-1">
                <button onClick={() => toggleActive(s)} className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-colors ${s.active ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-gray-500'}`}>
                  <FiCheck size={13} />
                </button>
                <button onClick={() => openEdit(s)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                  <FiEdit2 size={13} />
                </button>
                <button onClick={() => handleDelete(s.id)} className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 hover:text-red-300 transition-colors">
                  <FiTrash2 size={13} />
                </button>
              </div>
            </div>
            <h3 className="text-white font-semibold mb-1">{s.title}</h3>
            <p className="text-gray-500 text-xs mb-3 leading-relaxed">{s.description}</p>
            {s.price && <div className="text-[#F5C518] text-sm font-bold">Starting {s.price}</div>}
            <div className="mt-2">
              <span className={`text-xs px-2 py-0.5 rounded-full ${s.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-500'}`}>
                {s.active ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold">{editing ? 'Edit Service' : 'Add New Service'}</h2>
              <button onClick={() => setModal(false)} className="text-gray-500 hover:text-white">
                <FiX size={18} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Icon (emoji)</label>
                  <input className="form-input text-lg" placeholder="🎨" value={form.icon} onChange={e => setForm({...form, icon:e.target.value})} />
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Starting Price</label>
                  <input className="form-input" placeholder="₹500" value={form.price} onChange={e => setForm({...form, price:e.target.value})} />
                </div>
              </div>
              <div className="mb-3">
                <label className="text-gray-400 text-xs mb-1 block">Title *</label>
                <input className="form-input" placeholder="Service name" value={form.title} onChange={e => setForm({...form, title:e.target.value})} />
              </div>
              <div className="mb-5">
                <label className="text-gray-400 text-xs mb-1 block">Description</label>
                <textarea className="form-input resize-none" rows={3} placeholder="Service description..." value={form.description} onChange={e => setForm({...form, description:e.target.value})} />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-white/20 text-gray-400 py-2.5 rounded-xl text-sm hover:border-white/40 transition-colors">Cancel</button>
                <button type="submit" disabled={loading} className="flex-1 bg-[#F5C518] text-black py-2.5 rounded-xl text-sm font-bold hover:bg-[#D4A017] transition-colors disabled:opacity-50">
                  {loading ? 'Saving...' : (editing ? 'Update' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
