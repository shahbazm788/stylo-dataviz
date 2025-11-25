// vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import packageJson from './package.json';

const peerDependencies = Object.keys(packageJson.peerDependencies || {});

export default defineConfig({
  plugins: [react()],
  
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'), 
      name: 'StyloDataViz',
      fileName: (format) => `stylo-dataviz.${format === 'es' ? 'js' : 'cjs'}`,
      formats: ['es', 'cjs'],
    },
    
    rollupOptions: {
      external: [
        'react', 
        'react-dom', 
        'styled-components', 
        'recharts',
        ...peerDependencies, 
      ],
      output: {
        globals: {
          'react': 'React',
          'react-dom': 'ReactDOM',
          'styled-components': 'styled',
          'recharts': 'Recharts',
        },
      },
    },
    
    outDir: 'dist',
    sourcemap: true,
  },
});
