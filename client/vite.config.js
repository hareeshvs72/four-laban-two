import http from 'node:http';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const API_HOST = '127.0.0.1';
const API_PORT = 5000;

/**
 * Proxies `/api` requests to the local Express backend without spamming
 * AggregateError stack traces when running the Vite client standalone.
 */
function apiProxyPlugin() {
  let warnedOffline = false;

  return {
    name: 'four-laban-api-proxy',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/api')) {
          return next();
        }

        const proxyReq = http.request(
          {
            hostname: API_HOST,
            port: API_PORT,
            path: req.url,
            method: req.method,
            headers: {
              ...req.headers,
              host: `${API_HOST}:${API_PORT}`,
            },
          },
          (proxyRes) => {
            warnedOffline = false;
            res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
            proxyRes.pipe(res, { end: true });
          }
        );

        proxyReq.on('error', (err) => {
          if (proxyReq.destroyed && err.code === 'ECONNRESET') return;

          if (err.code === 'ECONNREFUSED') {
            if (!warnedOffline) {
              warnedOffline = true;
              console.warn(
                `[vite] Backend API not running on http://${API_HOST}:${API_PORT} — using local fallback data. Start it with "npm run dev:server".`
              );
            }
          } else {
            console.error(`[vite] API proxy error for ${req.url}:`, err.message);
          }

          if (!res.headersSent && !res.writableEnded) {
            const status = err.code === 'ECONNREFUSED' ? 503 : 502;
            res.writeHead(status, { 'Content-Type': 'application/json' });
            res.end(
              JSON.stringify({
                error:
                  status === 503
                    ? 'Backend API unavailable — using local fallback'
                    : 'Bad gateway',
              })
            );
          }
        });

        res.on('close', () => {
          if (!res.writableEnded) {
            proxyReq.destroy();
          }
        });

        req.pipe(proxyReq, { end: true });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), apiProxyPlugin()],
  server: {
    port: 5173,
    open: false,
  },
});
