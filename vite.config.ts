import { defineConfig } from 'vite';

export default defineConfig({
  base: '/project-portfolio/',
  server: {
    host: '127.0.0.1',
    fs: { strict: true, allow: [import.meta.dirname], deny: ['**/.git', '**/.git/**', '**/.env*', '**/*.local', '**/catalogue.json', '**/owner*'] },
  },
  preview: { host: '127.0.0.1' },
  plugins: [{
    name: 'no-owner-route',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (/\/(?:owner|private)(?:[/.?]|$)/i.test(req.url || '')) { res.statusCode = 404; res.end('Not found'); return; }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (/\/(?:owner|private)(?:[/.?]|$)/i.test(req.url || '')) { res.statusCode = 404; res.end('Not found'); return; }
        next();
      });
    },
  }],
});
