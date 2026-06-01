import { useState, useEffect } from 'react'
import { getUsers, createUser, deleteUser } from '../../api/services'
import { FiPlus, FiTrash2, FiX, FiUser, FiShield } from 'react-icons/fi'
import toast from 'react-hot-toast'

const DEMO = [
  { id:1, username:'admin', email:'admin@oopsweedit.com', role:'ADMIN', createdAt:'2025-01-01', active:true },
  { id:2, username:'superadmin', email:'superadmin@oopsweedit.com', role:'ADMIN', createdAt:'2025-01-15', active:true },
]

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ username:'', email:'', password:'', role:'ADMIN' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getUsers()
      .then(data => setUsers(data || []))
      .catch(() => toast.error('Could not load users'))
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!form.username || !form.email || !form.password) return toast.error('All fields required')
    setLoading(true)
    try {
      const saved = await createUser(form)
      setUsers([...users, saved])
      toast.success('User created!')
      setModal(false)
      setForm({ username:'', email:'', password:'', role:'ADMIN' })
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Create failed')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return
    try {
      await deleteUser(id)
      setUsers(users.filter(u => u.id !== id))
      toast.success('User deleted.')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Users</h1>
          <p className="text-gray-500 text-sm mt-1">{users.length} admin users</p>
        </div>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 bg-[#F5C518] text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#D4A017] transition-colors">
          <FiPlus /> Add Admin
        </button>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left text-gray-500 text-xs font-semibold px-5 py-3">User</th>
              <th className="text-left text-gray-500 text-xs font-semibold px-5 py-3 hidden sm:table-cell">Email</th>
              <th className="text-left text-gray-500 text-xs font-semibold px-5 py-3">Role</th>
              <th className="text-left text-gray-500 text-xs font-semibold px-5 py-3 hidden md:table-cell">Joined</th>
              <th className="text-left text-gray-500 text-xs font-semibold px-5 py-3">Status</th>
              <th className="text-left text-gray-500 text-xs font-semibold px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b border-white/5 hover:bg-white/2">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F5C518] flex items-center justify-center text-black font-bold text-sm">
                      {user.username?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-white text-sm font-medium">{user.username}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-gray-400 text-sm hidden sm:table-cell">{user.email}</td>
                <td className="px-5 py-4">
                  <span className="flex items-center gap-1 text-xs font-medium text-[#F5C518]">
                    <FiShield size={12} /> {user.role}
                  </span>
                </td>
                <td className="px-5 py-4 text-gray-500 text-sm hidden md:table-cell">{user.createdAt}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${user.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-500'}`}>
                    {user.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button onClick={() => handleDelete(user.id)} className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 transition-colors">
                    <FiTrash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold flex items-center gap-2"><FiUser /> Add Admin User</h2>
              <button onClick={() => setModal(false)} className="text-gray-500 hover:text-white"><FiX size={18} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="mb-4">
                <label className="text-gray-400 text-sm mb-1.5 block">Username *</label>
                <input className="form-input" placeholder="admin2" value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
              </div>
              <div className="mb-4">
                <label className="text-gray-400 text-sm mb-1.5 block">Email *</label>
                <input type="email" className="form-input" placeholder="admin2@oopsweedit.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div className="mb-4">
                <label className="text-gray-400 text-sm mb-1.5 block">Password *</label>
                <input type="password" className="form-input" placeholder="Min 8 characters" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
              </div>
              <div className="mb-5">
                <label className="text-gray-400 text-sm mb-1.5 block">Role</label>
                <select className="form-input" value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-white/20 text-gray-400 py-2.5 rounded-xl text-sm">Cancel</button>
                <button type="submit" disabled={loading} className="flex-1 bg-[#F5C518] text-black py-2.5 rounded-xl text-sm font-bold hover:bg-[#D4A017] disabled:opacity-50">
                  {loading ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
