import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setupInterceptors = (navigate) => {
  // Dynamic request interceptor: attach latest token
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      } else {
        delete config.headers['Authorization']; // remove if no token
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor: handle 401 and refresh token
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const refreshToken = localStorage.getItem('refreshToken');
          if (refreshToken) {
            const res = await axios.post(`${api.defaults.baseURL}/auth/token/refresh/`, {
              refresh: refreshToken,
            });
            const { access } = res.data;
            localStorage.setItem('token', access);
            originalRequest.headers['Authorization'] = `Bearer ${access}`;
            return api(originalRequest); // retry original request
          }
        } catch (refreshError) {
          console.error('Unable to refresh token. Logging out...', refreshError);
          localStorage.clear();
          navigate('/login', { replace: true });
        }
      }
      return Promise.reject(error);
    }
  );
};

export default api;
