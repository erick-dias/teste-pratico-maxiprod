import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Porta fixa: o backend só libera http://localhost:5173 no CORS
    // (Program.cs). Se a porta estivesse livre pra mudar, o front subiria
    // em outra porta e as chamadas à API quebrariam por CORS.
    port: 5173,
    strictPort: true,
  },
})
