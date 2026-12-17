import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { email, featuredProfiles, github } from './src/data/socials.js'

export default defineConfig({
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom/client'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html
            .replace('[ "PROFILE_URLS" ]', JSON.stringify(featuredProfiles.map((p) => p.href)))
            .replace('GITHUB_PROFILE', github)
            .replace('CONTACT_EMAIL', email)
        },
      },
    },
  ],
})
