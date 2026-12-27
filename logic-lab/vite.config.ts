import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/katex/')) return 'math'
          if (id.includes('/three/build/three.core')) return 'three-core'
          if (id.includes('/three/')) return 'three-webgl'
          if (id.includes('/node_modules/')) return 'vendor'
          if (id.match(/\/content\/hw\d+\.ts/)) return 'solutions'
          if (id.match(/\/figures\/part\d+\.ts/)) return 'figures'
          if (id.includes('/content/teaching/')) return 'teaching'
          if (id.includes('/content/papers/')) return 'papers'
          if (id.match(/\/content\/ch\d+\.ts/)) return 'lessons'
        },
      },
    },
  },
  server: { port: 5189, strictPort: true },
  preview: { port: 4189, strictPort: true },
})
