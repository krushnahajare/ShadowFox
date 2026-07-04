import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const { token } = JSON.parse(userInfo);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const productAPI = {
  getProducts: (params) => api.get('/products', { params }),
  addProduct: (productData) => {
    return api.post('/products', productData);
  },
};

export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
};

export const aiAPI = {
  detectDisease: (formData) => {
    return api.post('/ai/detect', formData);
  },
};

export const marketAPI = {
  getTrends: () => api.get('/market/trends'),
  getDemand: () => api.get('/market/demand'),
  getInsights: () => api.get('/market/insights'),
};

export default api;
