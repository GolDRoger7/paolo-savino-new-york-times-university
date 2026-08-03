import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: './' -> percorsi relativi, così il sito funziona sia in locale
// sia una volta pubblicato su GitHub Pages (in una sottocartella /nome-repo/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
