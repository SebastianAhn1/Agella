import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// base './' lets the built site work from any sub-path (GitHub Pages, S3, etc.)
// 한국어(/), 영어(/en/), 베트남어(/vi/) 세 페이지를 각각 빌드합니다.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        ko: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
        vi: resolve(import.meta.dirname, 'vi/index.html'),
      },
    },
  },
})
