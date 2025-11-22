import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite Configuration
 *
 * Configures the Vite build tool for React development.
 * Vite provides fast HMR (Hot Module Replacement) and optimized builds.
 */
export default defineConfig({
  plugins: [react()],

  // Development server configuration
  server: {
    port: 3000,
    // Enable CORS for API requests
    proxy: {
      // Proxy API requests to backend
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      }
    }
  },

  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: true,
  }
})
