import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


export default defineConfig({
  plugins: [react()],

  define: {
    '__APP_TITLE__': JSON.stringify('App TWO'),
  },

base: '/mern/mern-app-two/',
  server: {
    port: 3000, 
    host: true, 
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // Express Server
      },
    },
  },
})
