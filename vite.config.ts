import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    define: {
        // Polyfill cho biến global
        global: 'window',
    },
  server: {
    port: 3000,
    allowedHosts: true,
    proxy: {
        '/api': {
            target: 'http://localhost:8080',
            changeOrigin: true,
        },
    },
  }
})
