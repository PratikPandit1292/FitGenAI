import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/bmi': 'http://localhost:5000',
      '/calories': 'http://localhost:5000',
      '/diet': 'http://localhost:5000',
      '/workout': 'http://localhost:5000',
      '/predict-weight': 'http://localhost:5000',
    },
  },
})