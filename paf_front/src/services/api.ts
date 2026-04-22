import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api', // Make sure Spring Boot runs on 8080
});

// Interceptor to add JWT token from localStorage to the headers
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
