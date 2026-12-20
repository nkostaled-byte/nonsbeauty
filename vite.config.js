import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The existing assets folder (fonts, portraits, gallery images) is served from the site root.
  publicDir: 'assets',
});
