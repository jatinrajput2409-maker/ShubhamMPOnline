import axiosInstance from './axiosInstance';

export const serviceApi = {
  getAllServices: (params) => axiosInstance.get('/services', { params }),
  getPopularServices: () => axiosInstance.get('/services/popular'),
  getServiceBySlug: (slug) => axiosInstance.get(`/services/slug/${slug}`),
  searchServices: (query) => axiosInstance.get('/services/search', { params: { query } }),
  
  // Admin Endpoints
  createService: (data) => axiosInstance.post('/services', data),
  updateService: (id, data) => axiosInstance.put(`/services/${id}`, data),
  deleteService: (id) => axiosInstance.delete(`/services/${id}`),
};
