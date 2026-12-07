import axios from 'axios';

const axiosClient = axios.create({
  baseURL: '/api', // Vite proxy isko http://localhost:8080/api par bhej dega
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Har request ke saath Basic Auth header bhejna
axiosClient.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.username && user.password) {
      // Basic auth ke liye username:password ko base64 mein encode karna padta hai
      const base64Credentials = btoa(`${user.username}:${user.password}`);
      config.headers.Authorization = `Basic ${base64Credentials}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;