import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Em dev, /api vai para a API .NET: mesmo domínio para o navegador, então o cookie de login funciona sem CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5250',
    },
  },
})
