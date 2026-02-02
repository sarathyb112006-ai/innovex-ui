import axios from "axios";

const USE_MOCK = import.meta.env.VITE_MOCK === "true";

if (USE_MOCK) {
  // Minimal in-browser mock for auth when VITE_MOCK=true
  export const authAPI = {
    login: async (username, password) => {
      await new Promise((r) => setTimeout(r, 300));
      // Return a predictable mocked response
      return {
        token: "mock-token",
        username,
        id: "1",
      };
    },
  };

  const api = {
    // provide a minimal shape so other imports won't break
    get: () => Promise.resolve({ data: null }),
    post: () => Promise.resolve({ data: null }),
  };

  export default api;
} else {
  // Create axios instance with base configuration
  const api = axios.create({
    baseURL: "http://localhost:5000",
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor to add token to requests
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor for error handling
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Token expired or invalid
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("userId");
        window.location.href = "/";
      }
      return Promise.reject(error);
    }
  );

  // Auth API methods
  export const authAPI = {
    login: async (username, password) => {
      const response = await api.post("/auth/login", {
        username,
        password,
      });
      return response.data;
    },
  };

  export default api;
}
