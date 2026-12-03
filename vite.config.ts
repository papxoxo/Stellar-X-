import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // `stats-gl` (a @react-three/drei dependency) ships its own nested
    // three@0.170, so the app was loading two copies of three alongside the
    // root three@0.185. React Three Fiber's reconciler relies on instanceof
    // checks against a single three instance — with two copies the <Canvas>
    // never initialises and every 3D slide renders black. Deduping forces one.
    dedupe: ['three'],
  },
  optimizeDeps: {
    include: ['three'],
  },
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    },
  },
})
