import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// Relative base: the same build works at redcarpg.github.io/ and at /Website-Portfolio/.
export default defineConfig({
  base: './',
  plugins: [react(), svgr({ svgrOptions: { ref: true } })],
  build: { outDir: 'build' },
})
