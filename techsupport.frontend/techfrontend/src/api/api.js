/*import axios from 'axios';

const API_BASE = 'https://ttijxegdy5.execute-api.us-east-1.amazonaws.com/prod';

const api = axios.create({
  baseURL: API_BASE,
});

// ✅ Removed the axios interceptor to avoid sending Authorization on open endpoints

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const registerUser = (data) => api.post('/register', data); // public
export const loginUser = (data) => api.post('/login', data);       // public

export const getEngineers = () => api.get('/engineer-list', {
  headers: getAuthHeaders(),
});     

export const addEngineer = (data) => api.post('/add-engineer', data, {
  headers: getAuthHeaders(), // 🔒 admin only
});
export const updateEngineer = (id, data) => api.put(`/update-engineer/${id}`, data, {
  headers: getAuthHeaders(), // 🔒 admin only
});
export const deleteEngineer = (id) => api.delete(`/delete-engineer/${id}`, {
  headers: getAuthHeaders(), // 🔒 admin only
});

export const sendPdf = (data) => api.post('/send-pdf', data, {
  headers: getAuthHeaders(), // 🔒 admin only
});

export default api;*/
/*

import axios from 'axios';

const API_BASE = 'https://ttijxegdy5.execute-api.us-east-1.amazonaws.com/prod';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add request interceptor to attach token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token && !config.url.includes('/login') && !config.url.includes('/register')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// Add response interceptor to handle errors
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  return Promise.reject(error);
});

export const registerUser = (data) => api.post('/register', data);
export const loginUser = (data) => api.post('/login', data);

export const getEngineers = () => api.get('/engineer-list');
export const addEngineer = (data) => api.post('/add-engineer', data);
export const updateEngineer = (id, data) => api.put(`/update-engineer/${id}`, data);
export const deleteEngineer = (id) => api.delete(`/delete-engineer/${id}`);
export const sendPdf = (data) => api.post('/send-pdf', data);

export default api;
*/

import axios from 'axios';

const API_BASE = 'https://ttijxegdy5.execute-api.us-east-1.amazonaws.com/prod';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  }
});

// 🔒 Attach token to every request except public endpoints
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  const isPublicEndpoint = config.url.includes('/login') || config.url.includes('/register');
  if (token && !isPublicEndpoint) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// 🚨 Auto-logout on 401 Unauthorized
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  return Promise.reject(error);
});

// ✅ PUBLIC
export const registerUser = (data) => api.post('/register', data);
export const loginUser = (data) => api.post('/login', data);

// ✅ ENGINEERS CRUD (requires token)
export const getEngineers = () => api.get('/engineer-list');
export const getEngineersByLocation = (lat, lng, radius) => api.get('/engineer-list-nearby', {
  params: { lat, lng, radius },
});
export const addEngineer = (data) => api.post('/add-engineer', data);
export const updateEngineer = (id, data) => api.put(`/update-engineer/${id}`, data);
export const deleteEngineer = (id) => api.delete(`/delete-engineer/${id}`);

// ✅ SEND PDF (requires token)
export const sendPdf = (data) => api.post('/send-pdf', data);

export default api;
