/**
 * API Service
 *
 * Handles all HTTP requests to the backend API.
 * Provides methods for authentication and user operations.
 *
 * All requests use axios with credentials (cookies) enabled
 * to maintain session state across requests.
 */
import axios from 'axios';

// Configure axios defaults
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true, // Important: Send cookies with requests
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * API methods organized by domain
 */
export const authApi = {
  /**
   * Start passkey registration
   *
   * @param {Object} data - Registration data
   * @param {string} data.username - Username
   * @param {string} data.displayName - Display name
   * @returns {Promise} - Registration options from server
   */
  registerStart: (data) => api.post('/auth/register/start', data),

  /**
   * Finish passkey registration
   *
   * @param {Object} data - Credential data from authenticator
   * @returns {Promise} - Success response with user info
   */
  registerFinish: (data) => api.post('/auth/register/finish', data),

  /**
   * Start passkey authentication
   *
   * @param {Object} data - Authentication data
   * @param {string} [data.username] - Username (optional)
   * @returns {Promise} - Authentication options from server
   */
  loginStart: (data) => api.post('/auth/login/start', data),

  /**
   * Finish passkey authentication
   *
   * @param {Object} data - Assertion data from authenticator
   * @returns {Promise} - Success response with user info
   */
  loginFinish: (data) => api.post('/auth/login/finish', data),

  /**
   * Logout user
   *
   * @returns {Promise} - Success response
   */
  logout: () => api.post('/auth/logout'),

  /**
   * Check authentication status
   *
   * @returns {Promise} - Current auth status and user info
   */
  checkStatus: () => api.get('/auth/status'),
};

export const userApi = {
  /**
   * Get user profile
   *
   * @returns {Promise} - User profile data
   */
  getProfile: () => api.get('/user/profile'),

  /**
   * Get dashboard data
   *
   * @returns {Promise} - Dashboard data
   */
  getDashboard: () => api.get('/user/dashboard'),
};

export const publicApi = {
  /**
   * Get public info
   *
   * @returns {Promise} - Public application info
   */
  getInfo: () => api.get('/public/info'),

  /**
   * Health check
   *
   * @returns {Promise} - Health status
   */
  health: () => api.get('/public/health'),
};

export default api;
