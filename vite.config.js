import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,       // Optional
    strictPort: true, // Prevent random ports
    open: true,       // Auto open browser
    watch: {
      usePolling: true,   // <=== THIS IS THE REAL FIX (refresh without restart)
    },
    hmr: true          // Hot reload enabled
  },
})
