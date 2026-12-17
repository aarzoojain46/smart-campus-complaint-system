import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  // Read the backend port so the two always match
  const env = loadEnv(mode, '../backend', 'PORT');

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      strictPort: true,
      // Requests to /api are forwarded to the Express server
      proxy: { '/api': `http://localhost:${env.PORT || 5001}` },
    },
  };
});
