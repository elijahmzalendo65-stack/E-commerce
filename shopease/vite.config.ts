import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { optimizePersist } from 'vite-optimize-persist'

// https://vite.dev/config/
export default defineConfig({
  // Keeps your existing devtools block (serve-only).
  devtools: {
    apply: 'serve',
  },

  plugins: [
    react(),
    // Persists Vite's dependency-graph so deps aren't re-optimized
    // in a separate batch mid-session (which is what spawns a second React).
    optimizePersist(),
  ],

  resolve: {
    // Guarantees only ONE physical copy of React is ever resolved,
    // even if a transitive dependency (e.g. lucide-react) brings its own.
    dedupe: ['react', 'react-dom'],
  },

  optimizeDeps: {
    // Pre-bundle React + every React-consuming library in a SINGLE pass.
    // Without this, Vite discovers lucide-react later and re-optimizes,
    // giving it a different browserHash => different React => invalid hook call.
    include: [
      'react',
      'react-dom',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'lucide-react',
    ],
    // Optional: force re-optimization on next dev start after config changes.
    // Remove once things are stable.
    force: false,
  },
})