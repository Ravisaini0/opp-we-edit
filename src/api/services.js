import api from './axios'

const unwrap = (request) =>
  request.then((response) => {
    const body = response.data
    if (body && typeof body === 'object' && 'success' in body) {
      if (!body.success) {
        throw new Error(body.message || 'Request failed')
      }
      return body.data
    }
    return body
  })

// Public APIs
export const getPortfolio = (category = '') =>
  unwrap(api.get(`/api/portfolio${category ? `?category=${category}` : ''}`))

export const getCategories = () => unwrap(api.get('/api/categories'))

export const getServices = () => unwrap(api.get('/api/services'))

export const sendMessage = (data) => unwrap(api.post('/api/messages', data))

export const getTestimonials = () => unwrap(api.get('/api/testimonials'))

// Admin Auth
export const adminLogin = (credentials) => unwrap(api.post('/api/auth/login', credentials))

// Admin Portfolio
export const uploadWork = (formData) =>
  unwrap(api.post('/api/admin/portfolio/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }))

export const updateWork = (id, data) => unwrap(api.put(`/api/admin/portfolio/${id}`, data))

export const deleteWork = (id) => unwrap(api.delete(`/api/admin/portfolio/${id}`))

export const getAdminPortfolio = () => unwrap(api.get('/api/admin/portfolio'))

// Admin Categories
export const getAdminCategories = () => unwrap(api.get('/api/admin/categories'))

export const createCategory = (data) => unwrap(api.post('/api/admin/categories', data))

export const updateCategory = (id, data) => unwrap(api.put(`/api/admin/categories/${id}`, data))

export const deleteCategory = (id) => unwrap(api.delete(`/api/admin/categories/${id}`))

// Admin Messages
export const getMessages = () => unwrap(api.get('/api/admin/messages'))

export const markMessageRead = (id) => unwrap(api.put(`/api/admin/messages/${id}/read`))

export const deleteMessage = (id) => unwrap(api.delete(`/api/admin/messages/${id}`))

// Admin Services
export const getAdminServices = () => unwrap(api.get('/api/admin/services'))

export const createService = (data) => unwrap(api.post('/api/admin/services', data))

export const updateService = (id, data) => unwrap(api.put(`/api/admin/services/${id}`, data))

export const deleteService = (id) => unwrap(api.delete(`/api/admin/services/${id}`))

// Admin Testimonials
export const getAdminTestimonials = () => unwrap(api.get('/api/admin/testimonials'))

export const createTestimonial = (data) => unwrap(api.post('/api/admin/testimonials', data))

export const updateTestimonial = (id, data) => unwrap(api.put(`/api/admin/testimonials/${id}`, data))

export const deleteTestimonial = (id) => unwrap(api.delete(`/api/admin/testimonials/${id}`))

// Admin SEO
export const getSeoSettings = () => unwrap(api.get('/api/admin/seo'))

export const updateSeoSettings = (data) => unwrap(api.put('/api/admin/seo', data))

// Admin Stats
export const getDashboardStats = () => unwrap(api.get('/api/admin/stats'))

// Admin Users
export const getUsers = () => unwrap(api.get('/api/admin/users'))

export const createUser = (data) => unwrap(api.post('/api/admin/users', data))

export const deleteUser = (id) => unwrap(api.delete(`/api/admin/users/${id}`))
