import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to inject Authorization header
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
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

// Response interceptor to handle token expiry / errors
api.interceptors.response.use(
  (response) => {
    return response.data; // Return direct data payload
  },
  async (error) => {
    const originalRequest = error.config;
    
    // Check if error is due to expired access token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Attempt token rotation using refresh API
        const refreshResponse = await axios.post(`${API_URL}/auth/refresh`, {}, {
          withCredentials: true // send httpOnly cookie containing refresh token
        });
        
        const { accessToken } = refreshResponse.data.data;
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', accessToken);
        }
        
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest); // Retry original request
      } catch (refreshError) {
        // Refresh token failed/expired, force logout
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          // Optional redirect to login
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }
    
    // Extract readable message
    const message = error.response?.data?.message || 'Network error occurred';
    const customError = new Error(message);
    customError.status = error.response?.status;
    customError.errors = error.response?.data?.errors || [];
    
    return Promise.reject(customError);
  }
);

export default api;
