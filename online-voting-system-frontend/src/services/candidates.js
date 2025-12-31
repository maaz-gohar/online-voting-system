import api from './api';

export const candidateService = {
  getAll: () => api.get('/candidates'),
  getById: (id) => api.get(`/candidates/${id}`),
  create: (data) => api.post('/admin/candidates', data),
  update: (id, data) => api.put(`/admin/candidates/${id}`, data),
  delete: (id) => api.delete(`/admin/candidates/${id}`),
  vote: (candidateId) => api.post('/vote', { candidate_id: candidateId }),
  getResults: () => api.get('/admin/results')
};