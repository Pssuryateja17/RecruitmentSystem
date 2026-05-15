import axios from 'axios';

const API_BASE_URL = "http://localhost:8081/api";

const apiService = {
  getAnalytics: () => axios.get(`${API_BASE_URL}/analytics`),
  getJobs: () => axios.get(`${API_BASE_URL}/jobs`),
  postJob: (jobData) => axios.post(`${API_BASE_URL}/jobs`, jobData),
  getCandidates: () => axios.get(`${API_BASE_URL}/candidates`),
  apply: (candidateData) => axios.post(`${API_BASE_URL}/candidates`, candidateData),
  updateStatus: (id, status) => axios.put(`${API_BASE_URL}/candidates/${id}/status`, status, {
    headers: { 'Content-Type': 'application/json' }
  }),
  filterBySkill: (skill) => axios.get(`${API_BASE_URL}/candidates/filter/skill?skill=${skill}`),
  filterByExperience: (exp) => axios.get(`${API_BASE_URL}/candidates/filter/experience?exp=${exp}`)
};

export default apiService;