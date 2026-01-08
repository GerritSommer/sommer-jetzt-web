import { defineConfig } from 'vite';
import { extensions, classicEmberSupport, ember } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import { fileURLToPath } from 'node:url';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const sslDir = resolve(process.cwd(), 'ssl');
const hasSSL =
  existsSync(resolve(sslDir, 'server.key')) &&
  existsSync(resolve(sslDir, 'server.crt'));

export default defineConfig({
  build: {
    emptyOutDir: true,
    chunkSizeWarningLimit: 6000,
  },
  resolve: {
    alias: {
      'ember-ui/styles': fileURLToPath(new URL('./app/styles', import.meta.url)),
    },
  },
  server: hasSSL
    ? {
        https: {
          key: readFileSync(resolve(sslDir, 'server.key')),
          cert: readFileSync(resolve(sslDir, 'server.crt')),
        },
      }
    : undefined,
  plugins: [
    classicEmberSupport(),
    ember(),
    // extra plugins here
    babel({
      babelHelpers: 'runtime',
      extensions,
    }),
  ],
});
