import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function ensureResponse(res) {
  if (typeof res.status !== 'function') {
    res.status = (code) => {
      res.statusCode = code;
      return res;
    };
  }
  if (typeof res.json !== 'function') {
    res.json = (payload) => {
      if (!res.getHeader('Content-Type')) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
      }
      res.end(JSON.stringify(payload));
      return res;
    };
  }
}

function readRaw(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

export default defineConfig({
  build: {
    // Keep classic min-width/max-width queries. Lightning CSS otherwise
    // emits range syntax that older phone browsers drop.
    cssTarget: ['chrome100', 'safari15', 'firefox100', 'edge100'],
  },
  plugins: [
    react(),
    {
      name: 'spa-compliance-routes',
      apply: 'build',
      closeBundle() {
        const dist = path.resolve('dist');
        const html = fs.readFileSync(path.join(dist, 'index.html'));
        fs.writeFileSync(path.join(dist, 'privacy.html'), html);
        fs.writeFileSync(path.join(dist, 'terms.html'), html);
      },
    },
    {
      name: 'local-signup-api',
      configureServer(server) {
        server.middlewares.use('/api/signup', (req, res, next) => {
          const pathname = (req.url || '/').split('?')[0];
          if (pathname !== '/' && pathname !== '') return next();

          ensureResponse(res);

          const run = async () => {
            if (req.method === 'POST' && !Object.prototype.hasOwnProperty.call(req, 'body')) {
              const raw = await readRaw(req);
              if (!raw.trim()) {
                req.body = {};
              } else {
                try {
                  req.body = JSON.parse(raw);
                } catch {
                  req.body = null;
                }
              }
            }
            const mod = await server.ssrLoadModule('/api/signup.js');
            await mod.default(req, res);
          };

          run().catch((err) => {
            console.error(err);
            if (!res.headersSent) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ ok: false, error: 'Something went wrong. Please try again.' }));
            }
          });
        });
      },
    },
  ],
});
