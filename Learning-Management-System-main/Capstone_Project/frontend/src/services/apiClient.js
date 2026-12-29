import axios from 'axios';

/**
 * Central Axios instance configured for the Spring Boot API Gateway / Course Service.
 * Default baseURL matches backend/course-service (http://localhost:8082/api).
 * Override via Vite env vars:
 *   VITE_API_BASE_URL=http://localhost:8082/api
 *   VITE_USE_MOCK=false
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8082/api';

// Defaults to true so the frontend runs independently using clearly labeled mock data.
export const USE_MOCK_DATA =
  (import.meta.env.VITE_USE_MOCK ?? 'true').toString().toLowerCase() !== 'false';

export const TOKEN_STORAGE_KEY = 'learnsphere_auth_token';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token automatically when connected to Spring Boot security
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize API errors into clean Error messages
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'Unable to reach server. Please try again.';
    const normalized = new Error(message);
    normalized.status = error.response?.status;
    normalized.raw = error;
    return Promise.reject(normalized);
  }
);

export function delay(ms = 220) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default apiClient;
