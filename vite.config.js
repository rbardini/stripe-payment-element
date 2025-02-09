import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: ['./index.js', './register.js'],
      formats: ['es'],
    },
    target: 'esnext',
    rolldownOptions: {
      experimental: {
        attachDebugInfo: 'none',
      },
    },
  },
})
