import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Se for publicar no GitHub Pages em https://usuario.github.io/<repo>/,
// troque o base abaixo para '/<repo>/' (ex.: '/baithack/').
export default defineConfig({
  plugins: [react()],
  base: '/',
})