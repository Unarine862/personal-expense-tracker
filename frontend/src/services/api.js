import axios from 'axios';

// Central configuration: change the backend URL here if it changes.
const api = axios.create({
  baseURL: 'http://localhost:5000'
});

// Before every request, attach the JWT saved in localStorage.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// If the backend says the JWT is invalid or expired, log the user out.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }

    return Promise.reject(error);
  }
);

export default api;
