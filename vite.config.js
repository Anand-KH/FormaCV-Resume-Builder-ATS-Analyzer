import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// index.html uses %VITE_SITE_URL% for canonical and social-preview tags. Default it here so a
// build without a .env still gets the real address (same default as src/seo.ts).
process.env.VITE_SITE_URL ??= 'https://formacv.surge.sh'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
