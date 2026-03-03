import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.APP_URL': JSON.stringify(env.APP_URL || 'http://localhost:3000'),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: process.env.VITE_HOST || '0.0.0.0',
      port: parseInt(process.env.VITE_PORT || '3000'),
      hmr: process.env.DISABLE_HMR !== 'true' ? {
        host: process.env.VITE_HMR_HOST || 'localhost',
        port: parseInt(process.env.VITE_HMR_PORT || '3000'),
        protocol: process.env.VITE_HMR_PROTOCOL || 'http',
      } : false,
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
  };
});
