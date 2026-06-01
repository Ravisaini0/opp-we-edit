import { useEffect, useState } from 'react'
import { FiPlus, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { createCategory, deleteCategory, getAdminCategories, updateCategory } from '../../api/services'

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ name: '', displayOrder: 0 })
  const [loading, setLoading] = useState(false)

  const loadCategories = () => {
    setLoading(true)
    getAdminCategories()
      .then(data => setCategories(data || []))
      .catch(() => toast.error('Could not load categories'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadCategories()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.name.trim()) return toast.error('Category name required')

    try {
      const saved = await createCategory({
        name: form.name,
        displayOrder: Number(form.displayOrder) || 0,
        active: true,
      })
      setCategories([...categories, saved].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)))
      setForm({ name: '', displayOrder: 0 })
      toast.success('Category added')
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Category add failed')
    }
  }

  const toggleActive = async (category) => {
    try {
      const saved = await updateCategory(category.id, { active: !category.active })
      setCategories(categories.map(item => item.id === saved.id ? saved : item))
      toast.success(saved.active ? 'Category enabled' : 'Category hidden')
    } catch {
      toast.error('Category update failed')
    }
  }

  const handleDelete = async (category) => {
    if (!confirm(`Delete "${category.name}" category? Existing works will not be deleted.`)) return
    try {
      await deleteCategory(category.id)
      setCategories(categories.filter(item => item.id !== category.id))
      toast.success('Category deleted')
    } catch {
      toast.error('Category delete failed')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Manage Categories</h1>
        <p className="text-gray-500 text-sm mt-1">Add, hide, or delete portfolio categories</p>
      </div>

      <div className="grid lg:grid-cols-[380px_1fr] gap-6">
        <form onSubmit={handleSubmit} className="bg-[#111] border border-white/5 rounded-2xl p-6 h-fit">
          <h2 className="text-white font-bold mb-5">Add Category</h2>
          <div className="mb-4">
            <label className="text-gray-400 text-sm mb-2 block">Name *</label>
            <input
              className="form-input"
              placeholder="e.g. Wedding Edits"
              value={form.name}
              onChange={event => setForm({...form, name: event.target.value})}
            />
          </div>
          <div className="mb-5">
            <label className="text-gray-400 text-sm mb-2 block">Order</label>
            <input
              type="number"
              className="form-input"
              value={form.displayOrder}
              onChange={event => setForm({...form, displayOrder: event.target.value})}
            />
          </div>
          <button type="submit" className="w-full bg-[#F5C518] text-black py-3 rounded-xl font-bold hover:bg-[#D4A017] transition-colors flex items-center justify-center gap-2">
            <FiPlus size={16} /> Add Category
          </button>
        </form>

        <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-white font-bold">Categories</h2>
            <span className="text-gray-500 text-sm">{categories.length} total</span>
          </div>
          {loading ? (
            <div className="text-gray-500 text-center py-12">Loading...</div>
          ) : categories.length === 0 ? (
            <div className="text-gray-500 text-center py-12">No categories yet.</div>
          ) : (
            <div className="divide-y divide-white/5">
              {categories.map(category => (
                <div key={category.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="flex-1">
                    <div className="text-white font-medium">{category.name}</div>
                    <div className="text-gray-500 text-xs">Order: {category.displayOrder || 0}</div>
                  </div>
                  <button
                    onClick={() => toggleActive(category)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                      category.active ? 'bg-green-500/15 text-green-300' : 'bg-white/10 text-gray-400'
                    }`}
                  >
                    {category.active ? 'Active' : 'Hidden'}
                  </button>
                  <button
                    onClick={() => handleDelete(category)}
                    className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 hover:text-red-300"
                    title="Delete category"
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
