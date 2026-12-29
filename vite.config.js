import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// SITE_BASE is set only for the GitHub Pages build; Vercel and local runs use "/"
export default defineConfig({
  base: process.env.SITE_BASE || '/',
  plugins: [react()],
})
