import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project Pages site lives at https://netzro.github.io/netzro-inc/
export default defineConfig({
  plugins: [react()],
  base: '/netzro-inc/',
})
