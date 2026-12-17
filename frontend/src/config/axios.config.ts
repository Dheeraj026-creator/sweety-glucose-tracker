
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3001',
});

// REQUEST INTERCEPTOR
// Runs before every API request.
API.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('accessToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// RESPONSE INTERCEPTOR
// Handles unauthorized and forbidden responses.
API.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error?.response?.status === 401) {
      sessionStorage.removeItem('accessToken');
      window.location.href = '/login';
    } else if (error?.response?.status === 403) {
      window.location.href = '/403';
    }

    return Promise.reject(error);
  },
);

export default API;
