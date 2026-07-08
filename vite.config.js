import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config — plain React, no extra UI frameworks.
export default defineConfig({
  plugins: [react()],
});
