import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base: './' makes all asset paths relative, so the site works whether it's
// served from the domain root (username.github.io) or a sub-path (/repo/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
