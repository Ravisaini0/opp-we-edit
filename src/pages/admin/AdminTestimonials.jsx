import { useEffect, useState } from 'react'
import { FiEdit2, FiPlus, FiTrash2, FiX } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { createTestimonial, deleteTestimonial, getAdminTestimonials, updateTestimonial } from '../../api/services'

const EMPTY = { name: '', role: '', text: '', rating: 5, avatar: '', active: true, displayOrder: 0 }

export default function AdminTestimonials() {
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(false)

  const load = () => {
    getAdminTestimonials()
      .then(data => setItems(data || []))
      .catch(() => toast.error('Could not load testimonials'))
  }

  useEffect(load, [])

  const openCreate = () => {
    setEditing(null)
    setForm(EMPTY)
    setModal(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      name: item.name || '',
      role: item.role || '',
      text: item.text || '',
      rating: item.rating || 5,
      avatar: item.avatar || '',
      active: item.active !== false,
      displayOrder: item.displayOrder || 0,
    })
    setModal(true)
  }

  const save = async (e) => {
    e.preventDefault()
    if (!form.name || !form.text) return toast.error('Name and testimonial text required')
    setLoading(true)
    try {
      const payload = { ...form, rating: Number(form.rating), displayOrder: Number(form.displayOrder) }
      const saved = editing ? await updateTestimonial(editing.id, payload) : await createTestimonial(payload)
      setItems(editing ? items.map(item => item.id === editing.id ? saved : item) : [...items, saved])
      setModal(false)
      toast.success(editing ? 'Testimonial updated' : 'Testimonial added')
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Save failed')
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id) => {
    if (!confirm('Delete this testimonial?')) return
    try {
      await deleteTestimonial(id)
      setItems(items.filter(item => item.id !== id))
      toast.success('Deleted')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Client Testimonials</h1>
          <p className="text-gray-500 text-sm mt-1">Edit WHAT CLIENTS SAY content shown on the website</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#F5C518] text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#D4A017]">
          <FiPlus /> Add
        </button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map(item => (
          <div key={item.id} className={`bg-[#111] border border-white/5 rounded-2xl p-5 ${item.active ? '' : 'opacity-60'}`}>
            <div className="flex justify-between gap-3 mb-3">
              <div>
                <div className="text-white font-semibold">{item.name}</div>
                <div className="text-gray-500 text-xs">{item.role || 'Client'}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(item)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white"><FiEdit2 size={13} /></button>
                <button onClick={() => remove(item.id)} className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400"><FiTrash2 size={13} /></button>
              </div>
            </div>
            <div className="text-[#F5C518] text-sm mb-3">{'★'.repeat(item.rating || 5)}</div>
            <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
              <span>Avatar: {item.avatar || '-'}</span>
              <span>{item.active ? 'Active' : 'Hidden'}</span>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="text-gray-600 text-sm">No testimonials yet.</div>}
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold">{editing ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
              <button onClick={() => setModal(false)} className="text-gray-500 hover:text-white"><FiX size={18} /></button>
            </div>
            <form onSubmit={save}>
              <div className="grid sm:grid-cols-2 gap-3 mb-3">
                <input className="form-input" placeholder="Client name" value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
                <input className="form-input" placeholder="Role / Company" value={form.role} onChange={e => setForm({...form, role:e.target.value})} />
              </div>
              <textarea className="form-input resize-none mb-3" rows={4} placeholder="Client testimonial" value={form.text} onChange={e => setForm({...form, text:e.target.value})} />
              <div className="grid sm:grid-cols-3 gap-3 mb-5">
                <input className="form-input" placeholder="Avatar e.g. GM" value={form.avatar} onChange={e => setForm({...form, avatar:e.target.value.toUpperCase().slice(0, 3)})} />
                <input type="number" min="1" max="5" className="form-input" value={form.rating} onChange={e => setForm({...form, rating:e.target.value})} />
                <input type="number" className="form-input" value={form.displayOrder} onChange={e => setForm({...form, displayOrder:e.target.value})} />
              </div>
              <label className="flex items-center gap-2 text-gray-300 text-sm mb-5">
                <input type="checkbox" className="accent-[#F5C518]" checked={form.active} onChange={e => setForm({...form, active:e.target.checked})} />
                Show on website
              </label>
              <div className="flex gap-3">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-white/20 text-gray-400 py-2.5 rounded-xl text-sm">Cancel</button>
                <button type="submit" disabled={loading} className="flex-1 bg-[#F5C518] text-black py-2.5 rounded-xl text-sm font-bold disabled:opacity-50">
                  {loading ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
