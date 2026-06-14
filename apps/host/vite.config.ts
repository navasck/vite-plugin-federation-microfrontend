import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

// In dev mode remotes serve remoteEntry.js at the server root.
// After `vite build`, vite preview serves it from /assets/.
export default defineConfig(({ mode }) => {
  const isDev = mode === 'development';

  return {
    server: {
      port: 4170,
      fs: { allow: ['../..'] }
    },
    preview: {
      port: 4170
    },
    plugins: [
      react(),
      federation({
        name: 'host',
        remotes: {
          products: isDev
            ? 'http://localhost:4171/remoteEntry.js'
            : 'http://localhost:4171/assets/remoteEntry.js',
          cart: isDev
            ? 'http://localhost:4172/remoteEntry.js'
            : 'http://localhost:4172/assets/remoteEntry.js',
          auth: isDev
            ? 'http://localhost:4173/remoteEntry.js'
            : 'http://localhost:4173/assets/remoteEntry.js'
        },
        shared: ['react', 'react-dom']
      })
    ],
    build: {
      target: 'esnext',
      minify: false
    }
  };
});
