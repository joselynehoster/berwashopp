import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // 1. Tumiza plugin hano

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. Shira tailwindcss hano muri plugins
  ],
});
