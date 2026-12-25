import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const root = import.meta.dirname;

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        abkya: resolve(root, 'work/abkya/index.html'),
        taana: resolve(root, 'work/taana/index.html'),
        nookd: resolve(root, 'work/nookd/index.html'),
        vaani: resolve(root, 'work/vaani/index.html'),
      },
    },
  },
});
