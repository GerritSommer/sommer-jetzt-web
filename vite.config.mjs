import { defineConfig } from 'vite';
import { extensions, classicEmberSupport, ember } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import { fileURLToPath } from 'node:url';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import svg2ember from 'svg2ember/vite';

const sslDir = fileURLToPath(new URL('./ssl', import.meta.url));
const hasSSL =
  existsSync(resolve(sslDir, 'server.key')) &&
  existsSync(resolve(sslDir, 'server.crt'));
const nodeModulesToken = '/node_modules/';
const embroiderToken = '/node_modules/.embroider/';
const normalizeWatchPath = (path) => path.replaceAll('\\', '/');
const shouldIgnore = (path) => {
  const normalized = normalizeWatchPath(path);

  if (!normalized.includes(nodeModulesToken)) {
    return false;
  }

  return !normalized.includes(embroiderToken);
};
const serverConfig = {
  watch: {
    ignored: shouldIgnore,
  },
  ...(hasSSL
    ? {
        https: {
          key: readFileSync(resolve(sslDir, 'server.key')),
          cert: readFileSync(resolve(sslDir, 'server.crt')),
        },
      }
    : {}),
};

export default defineConfig({
  build: {
    emptyOutDir: true,
    chunkSizeWarningLimit: 6000,
  },
  resolve: {
    alias: {
      'ember-ui/styles': fileURLToPath(
        new URL('./app/styles', import.meta.url),
      ),
    },
  },
  server: serverConfig,
  plugins: [
    classicEmberSupport(),
    ember(),
    svg2ember(),
    // extra plugins here
    babel({
      babelHelpers: 'runtime',
      extensions,
    }),
  ],
});
