import { defineConfig } from 'vite';
import react from 'react';
import reactPlugin from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [reactPlugin(), tailwindcss()],
  server: {
    port: 3000,
    open: false,
  },
});
