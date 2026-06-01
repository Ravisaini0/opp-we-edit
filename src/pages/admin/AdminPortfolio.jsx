import { useState, useEffect } from 'react'
import { getAdminPortfolio, deleteWork, updateWork, getCategories } from '../../api/services'
import { FiEdit2, FiTrash2, FiSearch, FiX } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function AdminPortfolio() {
  const [items, setItems] = useState([])
  const [managedCategories, setManagedCategories] = useState([])
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', category: '', type: 'image', description: '', views: 0, likes: 0, active: true })
  const categories = ['All', ...managedCategories]
  const editCategories = [...new Set([...managedCategories, form.category].filter(Boolean))]

  useEffect(() => {
    setLoading(true)
    getAdminPortfolio()
      .then(data => setItems(data || []))
      .catch(() => toast.error('Could not load portfolio'))
      .finally(() => setLoading(false))
    getCategories()
      .then(data => setManagedCategories((data || []).map(category => category.name)))
      .catch(() => setManagedCategories([]))
  }, [])

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      title: item.title || '',
      category: item.category || '',
      type: item.type || 'image',
      description: item.description || '',
      views: item.views || 0,
      likes: item.likes || 0,
      active: item.active !== false,
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.title || !form.category) return toast.error('Title and category required')
    try {
      const saved = await updateWork(editing.id, form)
      setItems(items.map(item => item.id === editing.id ? saved : item))
      setEditing(null)
      toast.success('Work updated.')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.')
    }
  }

  const filtered = items.filter(item => {
    const matchCat = filter === 'All' || item.category === filter
    const matchSearch = !search || item.title.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const handleDelete = async (id) => {
    if (!confirm('Delete this work? This cannot be undone.')) return
    try {
      await deleteWork(id)
      setItems(items.filter(i => i.id !== id))
      toast.success('Work deleted.')
    } catch {
      toast.error('Delete failed.')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Manage Portfolio</h1>
          <p className="text-gray-500 text-sm mt-1">{items.length} works in portfolio</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-48 max-w-xs">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
          <input
            className="form-input pl-9 text-sm"
            placeholder="Search works..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === c ? 'bg-[#F5C518] text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-gray-500 text-xs font-semibold px-4 py-3">Thumbnail</th>
                <th className="text-left text-gray-500 text-xs font-semibold px-4 py-3">Title</th>
                <th className="text-left text-gray-500 text-xs font-semibold px-4 py-3 hidden sm:table-cell">Type</th>
                <th className="text-left text-gray-500 text-xs font-semibold px-4 py-3 hidden md:table-cell">Views</th>
                <th className="text-left text-gray-500 text-xs font-semibold px-4 py-3 hidden md:table-cell">Likes</th>
                <th className="text-left text-gray-500 text-xs font-semibold px-4 py-3 hidden lg:table-cell">Date</th>
                <th className="text-left text-gray-500 text-xs font-semibold px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                  <td className="px-4 py-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#1A1A1A]">
                      {item.type === 'video' ? (
                        <video src={item.fileUrl} className="w-full h-full object-cover" muted playsInline preload="metadata" />
                      ) : (
                        <img
                          src={item.thumbnailUrl || item.fileUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={e => e.currentTarget.style.display = 'none'}
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-white text-sm font-medium">{item.title}</div>
                    <div className="text-gray-500 text-xs">{item.category}</div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      item.type === 'video' ? 'bg-purple-500/20 text-purple-400' : 'bg-[#F5C518]/20 text-[#F5C518]'
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-sm hidden md:table-cell">{item.views}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm hidden md:table-cell">{item.likes}</td>
                  <td className="px-4 py-3 text-gray-500 text-sm hidden lg:table-cell">{item.date}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(item)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                        <FiEdit2 size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-colors"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center text-gray-600 py-12">No items found.</div>
          )}
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold">Edit Work</h2>
              <button onClick={() => setEditing(null)} className="text-gray-500 hover:text-white">
                <FiX size={18} />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="mb-3">
                <label className="text-gray-400 text-xs mb-1 block">Title *</label>
                <input className="form-input" value={form.title} onChange={e => setForm({...form, title:e.target.value})} />
              </div>
              <div className="mb-3">
                <label className="text-gray-400 text-xs mb-1 block">Category *</label>
                <input list="portfolio-categories" className="form-input" value={form.category} onChange={e => setForm({...form, category:e.target.value})} />
                <datalist id="portfolio-categories">
                  {editCategories.map(c => <option key={c} value={c} />)}
                </datalist>
                <div className="text-gray-600 text-xs mt-2">Add or delete categories from Admin &gt; Categories.</div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Type</label>
                  <select className="form-input" value={form.type} onChange={e => setForm({...form, type:e.target.value})}>
                    <option value="image">image</option>
                    <option value="video">video</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Views</label>
                  <input type="number" className="form-input" value={form.views} onChange={e => setForm({...form, views:e.target.value})} />
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Likes</label>
                  <input type="number" className="form-input" value={form.likes} onChange={e => setForm({...form, likes:e.target.value})} />
                </div>
              </div>
              <div className="mb-3">
                <label className="text-gray-400 text-xs mb-1 block">Description</label>
                <textarea className="form-input resize-none" rows={3} value={form.description} onChange={e => setForm({...form, description:e.target.value})} />
              </div>
              <label className="flex items-center gap-2 text-gray-300 text-sm mb-5">
                <input type="checkbox" className="accent-[#F5C518]" checked={form.active} onChange={e => setForm({...form, active:e.target.checked})} />
                Active on website
              </label>
              <div className="flex gap-3">
                <button type="button" onClick={() => setEditing(null)} className="flex-1 border border-white/20 text-gray-400 py-2.5 rounded-xl text-sm">Cancel</button>
                <button type="submit" className="flex-1 bg-[#F5C518] text-black py-2.5 rounded-xl text-sm font-bold hover:bg-[#D4A017]">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
