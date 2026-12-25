import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig({
  plugins: [react()],
  base: '/pragya-portfolio/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        v2: 'portfolio-v2.html'
      }
    }
  }
})
