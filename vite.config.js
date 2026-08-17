import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()], test: { environment: 'jsdom', setupFiles: './src/test/setup.js', coverage: { reporter: ['text', 'lcov'], include: ['src/App.jsx', 'src/services/products.js'], thresholds: { lines: 70, functions: 70, branches: 60, statements: 70 } } } });
