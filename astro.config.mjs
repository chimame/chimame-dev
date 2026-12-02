import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://chimame.dev',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  image: { service: { entrypoint: './src/image-service.ts' } },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      // Use the external WASM build so no binary exceeds the Workers static asset limit.
      conditions: ['module', 'browser', 'development|production', 'onnxruntime-web-use-extern-wasm'],
    },
  },
});
