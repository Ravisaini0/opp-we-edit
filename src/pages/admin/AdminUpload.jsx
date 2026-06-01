import { useState, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { FiUpload, FiX, FiImage, FiVideo } from 'react-icons/fi'
import { getCategories, uploadWork } from '../../api/services'
import toast from 'react-hot-toast'

export default function AdminUpload() {
  const [form, setForm] = useState({ title:'', category:'', type:'image', description:'' })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState([])

  useEffect(() => {
    getCategories()
      .then(data => setCategories((data || []).map(category => category.name)))
      .catch(() => setCategories([]))
  }, [])

  const onDrop = useCallback((acceptedFiles) => {
    const f = acceptedFiles[0]
    if (!f) return
    setFile(f)
    const url = URL.createObjectURL(f)
    setPreview(url)
    const isVideo = f.type.startsWith('video/')
    setForm(prev => ({...prev, type: isVideo ? 'video' : 'image'}))
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/gif': ['.gif'],
      'image/webp': ['.webp'],
      'video/mp4': ['.mp4'],
      'video/webm': ['.webm'],
      'video/ogg': ['.ogg'],
      'video/quicktime': ['.mov'],
    },
    maxFiles: 1,
    maxSize: 100 * 1024 * 1024,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) return toast.error('Please select a file')
    if (!form.title || !form.category) return toast.error('Fill title and category')

    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('title', form.title)
      fd.append('category', form.category)
      fd.append('type', form.type)
      fd.append('description', form.description)
      await uploadWork(fd)
      toast.success('Work uploaded successfully!')
      setForm({ title:'', category:'', type:'image', description:'' })
      setFile(null)
      setPreview(null)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const removeFile = () => {
    setFile(null)
    if (preview) URL.revokeObjectURL(preview)
    setPreview(null)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-white text-2xl font-black" style={{fontFamily:'Montserrat'}}>Upload New Work</h1>
        <p className="text-gray-500 text-sm mt-1">Add your latest creative work to the portfolio</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <div className="mb-5">
            <label className="text-gray-400 text-sm mb-2 block">Title *</label>
            <input
              className="form-input"
              placeholder="e.g. Cinematic Reel Edit"
              value={form.title}
              onChange={e => setForm({...form, title: e.target.value})}
            />
          </div>

          <div className="mb-5">
            <label className="text-gray-400 text-sm mb-2 block">Category *</label>
            <input
              list="upload-categories"
              className="form-input"
              placeholder="Type or choose category"
              value={form.category}
              onChange={e => setForm({...form, category: e.target.value})}
            />
            <datalist id="upload-categories">
              {categories.map(c => <option key={c} value={c} />)}
            </datalist>
            <div className="text-gray-600 text-xs mt-2">Manage this list from Admin &gt; Categories.</div>
          </div>

          <div className="mb-5">
            <label className="text-gray-400 text-sm mb-2 block">Type</label>
            <div className="flex gap-4">
              {['image','video'].map(t => (
                <label key={t} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value={t}
                    checked={form.type === t}
                    onChange={() => setForm({...form, type: t})}
                    className="accent-[#F5C518]"
                  />
                  <span className="text-gray-300 text-sm capitalize flex items-center gap-1">
                    {t === 'image' ? <FiImage size={14} /> : <FiVideo size={14} />} {t}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Dropzone */}
          <div className="mb-5">
            <label className="text-gray-400 text-sm mb-2 block">File (Image/Video) *</label>
            {!file ? (
              <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
                <input {...getInputProps()} />
                <FiUpload className="text-[#F5C518] mx-auto mb-3" size={32} />
                <p className="text-gray-400 text-sm">Drag & drop file here</p>
                <p className="text-gray-600 text-xs mt-1">or click to upload</p>
                <p className="text-gray-600 text-xs mt-2">Max 100MB • Images & Videos</p>
              </div>
            ) : (
              <div className="relative bg-[#1A1A1A] rounded-xl p-4 border border-white/10">
                <button
                  type="button"
                  onClick={removeFile}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white"
                >
                  <FiX size={12} />
                </button>
                <div className="flex items-center gap-3">
                  {form.type === 'image' ? <FiImage className="text-[#F5C518]" size={20} /> : <FiVideo className="text-[#F5C518]" size={20} />}
                  <div>
                    <div className="text-white text-sm truncate">{file.name}</div>
                    <div className="text-gray-500 text-xs">{(file.size/1024/1024).toFixed(2)} MB</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mb-6">
            <label className="text-gray-400 text-sm mb-2 block">Description</label>
            <textarea
              className="form-input resize-none"
              rows={3}
              placeholder="Write something about this work..."
              value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {setForm({ title:'', category:'', type:'image', description:'' }); removeFile()}}
              className="flex-1 border border-white/20 text-gray-400 py-3 rounded-xl hover:border-white/40 transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#F5C518] text-black py-3 rounded-xl font-bold hover:bg-[#D4A017] transition-colors disabled:opacity-50 text-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div> Uploading...</>
              ) : (
                <><FiUpload size={16} /> Upload</>
              )}
            </button>
          </div>
        </form>

        {/* Preview */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <h3 className="text-white font-bold mb-4">Preview</h3>
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#1A1A1A] flex items-center justify-center border border-white/5">
            {preview ? (
              form.type === 'video' ? (
                <video src={preview} controls className="w-full h-full object-contain" />
              ) : (
                <img src={preview} alt="Preview" className="w-full h-full object-contain" />
              )
            ) : (
              <div className="text-center text-gray-600">
                <FiImage size={48} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">No preview yet</p>
              </div>
            )}
          </div>
          {form.title && (
            <div className="mt-4 p-3 bg-[#1A1A1A] rounded-xl">
              <div className="text-white font-medium text-sm">{form.title}</div>
              {form.category && <div className="text-[#F5C518] text-xs mt-1">{form.category}</div>}
              {form.description && <div className="text-gray-500 text-xs mt-1">{form.description}</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
