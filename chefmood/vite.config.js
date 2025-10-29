import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Use the new JSX transform in React 19
      jsxImportSource: 'react',
      babel: {
        plugins: [],
      },
    }),
  ],
  esbuild: {
    // Ensure JSX is properly handled
    jsx: 'automatic',
  },
})
