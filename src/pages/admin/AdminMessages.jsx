import { useState, useEffect } from 'react'
import { getMessages, markMessageRead, deleteMessage } from '../../api/services'
import { FiMail, FiTrash2, FiCheck, FiPhone } from 'react-icons/fi'
import toast from 'react-hot-toast'

const DEMO = [
  { id:1, senderName:'Rohit Sharma', email:'rohit@gmail.com', phone:'9876543210', service:'Video Editing', message:'I need a thumbnail for my YouTube video. Can you help?', createdAt:'2025-03-23', read:false },
  { id:2, senderName:'Ankit Verma', email:'ankit@gmail.com', phone:'9876543211', service:'Reel Editing', message:'Can you edit my reels for Instagram? I post daily content.', createdAt:'2025-03-22', read:false },
  { id:3, senderName:'Neha Gupta', email:'neha@gmail.com', phone:'', service:'Content Creation', message:'Interested in your content creation services for my brand.', createdAt:'2025-03-21', read:true },
  { id:4, senderName:'Priya Singh', email:'priya@gmail.com', phone:'9876543212', service:'Graphic Design', message:'Need a logo design for my new startup. What is the price?', createdAt:'2025-03-20', read:true },
]

export default function AdminMessages() {
  const [messages, setMessages] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    getMessages()
      .then(data => setMessages(data || []))
      .catch(() => toast.error('Could not load messages'))
  }, [])

  const handleMarkRead = async (id) => {
    try {
      const saved = await markMessageRead(id)
      setMessages(msgs => msgs.map(m => m.id === id ? saved : m))
      if (selected?.id === id) setSelected(saved)
    } catch { toast.error('Failed') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return
    try {
      await deleteMessage(id)
      setMessages(msgs => msgs.filter(m => m.id !== id))
      if (selected?.id === id) setSelected(null)
      toast.success('Deleted.')
    } catch { toast.error('Delete failed.') }
  }

  const unread = messages.filter(m => !m.read).length

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Messages</h1>
        <p className="text-gray-500 text-sm mt-1">{unread} unread messages</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Message List */}
        <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-white/5">
            <div className="flex gap-3">
              <button className="text-[#F5C518] text-sm font-semibold">All ({messages.length})</button>
              <button className="text-gray-500 text-sm">Unread ({unread})</button>
            </div>
          </div>
          <div className="divide-y divide-white/5 max-h-[600px] overflow-y-auto">
            {messages.map(msg => (
              <div
                key={msg.id}
                onClick={() => { setSelected(msg); if (!msg.read) handleMarkRead(msg.id) }}
                className={`p-4 cursor-pointer hover:bg-white/5 transition-colors ${
                  selected?.id === msg.id ? 'bg-[#F5C518]/5' : ''
                } ${!msg.read ? 'border-l-2 border-[#F5C518]' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F5C518]/20 flex items-center justify-center text-[#F5C518] text-sm font-bold shrink-0">
                    {msg.senderName?.[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${!msg.read ? 'text-white' : 'text-gray-300'}`}>{msg.senderName}</span>
                      <span className="text-gray-600 text-xs">{msg.createdAt}</span>
                    </div>
                    <div className="text-gray-500 text-xs mt-0.5 truncate">{msg.message}</div>
                    {msg.service && (
                      <span className="text-[10px] text-[#F5C518]/70 mt-1 inline-block">{msg.service}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
          {selected ? (
            <>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#F5C518]/20 flex items-center justify-center text-[#F5C518] font-bold">
                    {selected.senderName?.[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{selected.senderName}</div>
                    <div className="text-gray-500 text-sm">{selected.email}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!selected.read && (
                    <button onClick={() => handleMarkRead(selected.id)} className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400 hover:bg-green-500/20">
                      <FiCheck size={14} />
                    </button>
                  )}
                  <button onClick={() => handleDelete(selected.id)} className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 hover:bg-red-500/20">
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {selected.phone && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <FiPhone size={14} className="text-[#F5C518]" /> {selected.phone}
                  </div>
                )}
                {selected.service && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <span className="text-[#F5C518]">🛠</span> Service: {selected.service}
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <FiMail size={14} className="text-[#F5C518]" /> {selected.email}
                </div>
              </div>

              <div className="bg-[#1A1A1A] rounded-xl p-4 mb-6">
                <p className="text-gray-300 text-sm leading-relaxed">{selected.message}</p>
              </div>

              <div className="flex gap-3">
                <a
                  href={`mailto:${selected.email}?subject=Re: Your inquiry to OOPS WE-EDIT`}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#F5C518] text-black py-2.5 rounded-xl text-sm font-semibold hover:bg-[#D4A017] transition-colors"
                >
                  <FiMail size={14} /> Reply via Email
                </a>
                {selected.phone && (
                  <a
                    href={`https://wa.me/91${selected.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-500/20 text-green-400 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-500/30 transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-center text-gray-600 py-16">
              <div>
                <FiMail size={48} className="mx-auto mb-3 opacity-20" />
                <p>Select a message to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
