import axiosInstance from './axiosInstance';

export const serviceApi = {
  getAllServices: (params) => axiosInstance.get('/services', { params }),
  getPopularServices: () => axiosInstance.get('/services/popular'),
  getServiceBySlug: (slug) => axiosInstance.get(`/services/slug/${slug}`),
  searchServices: (query) => axiosInstance.get('/services/search', { params: { query } }),
  createService: (data) => axiosInstance.post('/services', data),
  updateService: (id, data) => axiosInstance.put(`/services/${id}`, data),
  deleteService: (id) => axiosInstance.delete(`/services/${id}`),
};

export const categoryApi = {
  getAllCategories: () => axiosInstance.get('/categories'),
  getCategoryBySlug: (slug) => axiosInstance.get(`/categories/slug/${slug}`),
  createCategory: (data) => axiosInstance.post('/categories', data),
  updateCategory: (id, data) => axiosInstance.put(`/categories/${id}`, data),
  deleteCategory: (id) => axiosInstance.delete(`/categories/${id}`),
};

export const leadApi = {
  submitContact: (data) => axiosInstance.post('/contact', data),
  getAllLeads: (params) => axiosInstance.get('/admin/leads', { params }),
  updateLeadStatus: (id, status) => axiosInstance.patch(`/admin/leads/${id}/status`, { status }),
  deleteLead: (id) => axiosInstance.delete(`/admin/leads/${id}`),
};

export const authApi = {
  login: (credentials) => axiosInstance.post('/auth/login', credentials),
  getCurrentUser: () => axiosInstance.get('/auth/me'),
  changePassword: (data) => axiosInstance.post('/auth/change-password', data),
};

export const settingsApi = {
  getSettings: () => axiosInstance.get('/settings'),
  getStats: () => axiosInstance.get('/settings/stats'),
  updateSettings: (data) => axiosInstance.put('/settings', data),
};

export const testimonialApi = {
  getAll: () => axiosInstance.get('/testimonials'),
  create: (data) => axiosInstance.post('/testimonials', data),
  update: (id, data) => axiosInstance.put(`/testimonials/${id}`, data),
  delete: (id) => axiosInstance.delete(`/testimonials/${id}`),
};

export const faqApi = {
  getAll: () => axiosInstance.get('/faqs'),
  create: (data) => axiosInstance.post('/faqs', data),
  update: (id, data) => axiosInstance.put(`/faqs/${id}`, data),
  delete: (id) => axiosInstance.delete(`/faqs/${id}`),
};

export const galleryApi = {
  getAll: () => axiosInstance.get('/gallery'),
  create: (data) => axiosInstance.post('/gallery', data),
  delete: (id) => axiosInstance.delete(`/gallery/${id}`),
};

export const vacancyApi = {
  getAll: () => axiosInstance.get('/vacancies'),
  getAdminAll: () => axiosInstance.get('/vacancies/admin'),
  create: (data) => axiosInstance.post('/vacancies', data),
  update: (id, data) => axiosInstance.put(`/vacancies/${id}`, data),
  delete: (id) => axiosInstance.delete(`/vacancies/${id}`),
};
