import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.response.use(
  res => res.data,
  err => Promise.reject(err.response?.data || { message: 'Network error. Please try again.' })
);

export const appointmentAPI = {
  create: (data) => api.post('/appointments', data),
  getAll: () => api.get('/admin/appointments'),
  updateStatus: (id, status) => api.patch(`/admin/appointments/${id}/status`, { status }),
  delete: (id) => api.delete(`/admin/appointments/${id}`)
};

export const testimonialAPI = {
  getPublic: () => api.get('/testimonials'),
  getAll: () => api.get('/admin/testimonials'),
  create: (data) => api.post('/testimonials', data),
  approve: (id) => api.patch(`/admin/testimonials/${id}/approve`),
  delete: (id) => api.delete(`/admin/testimonials/${id}`)
};

export const blogAPI = {
  getAll: (params) => api.get('/blog', { params }),
  getBySlug: (slug) => api.get(`/blog/${slug}`)
};

export const caseAPI = {
  getAll: () => api.get('/cases')
};

export const contactAPI = {
  send: (data) => api.post('/contact', data),
  getAll: () => api.get('/admin/contacts')
};

export const statsAPI = {
  get: () => api.get('/stats')
};

export default api;
