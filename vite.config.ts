import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// Relative base: the build works wherever it is served from.
export default defineConfig({
  base: './',
  plugins: [react(), svgr({ svgrOptions: { ref: true } })],
  build: { outDir: 'build' },
})
