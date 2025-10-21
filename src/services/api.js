import axios from 'axios';
import { config } from '../config/env';

const api = axios.create({
  baseURL: config.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    if (config.DEBUG_API) {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    if (config.DEBUG_API) {
      console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const articleAPI = {
  getAllArticles: (limit = 10, offset = 0) => 
    api.get(`/article/${limit}/${offset}`),

  getArticlesByStatus: (status, limit = 10, offset = 0) => 
    api.get(`/article/status/${status}/${limit}/${offset}`),

  getArticleById: (id) => 
    api.get(`/article/${id}`),

  createArticle: (data) => 
    api.post('/article/', data),

  updateArticle: (id, data) => 
    api.put(`/article/${id}`, data),

  deleteArticle: (id) => 
    api.delete(`/article/${id}`),
};

export default api;
