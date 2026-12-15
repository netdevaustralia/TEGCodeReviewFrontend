import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Dev-only mock of the Support Desk API, served under /api.
// Any email and password signs in. It is never part of the production build.
const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="16" fill="#94a3b8"/></svg>',
  );

const tickets: Record<string, unknown> = {
  'T-1001': {
    id: 'T-1001',
    subject: 'Cannot download my tickets',
    description: 'I paid for the show but the PDF tickets do not open.',
    customerWebsite: 'https://example.org/customer',
    comments: [
      { author: 'Sam (customer)', body: 'Tried on two devices.', avatarUrl: avatar, link: 'https://example.org/order/123' },
      { author: 'Priya (agent)', body: 'Checking the delivery log now.', avatarUrl: avatar },
    ],
  },
  'T-1002': {
    id: 'T-1002',
    subject: 'Refund request',
    description: 'Please refund order 4411.',
    comments: [],
  },
};

function readBody(req: import('http').IncomingMessage): Promise<string> {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => resolve(data));
  });
}

function mockApi(): Plugin {
  return {
    name: 'support-desk-mock-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost');
        if (!url.pathname.startsWith('/api/')) return next();

        const send = (status: number, body?: unknown) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(body === undefined ? '' : JSON.stringify(body));
        };

        if (req.method === 'POST' && url.pathname === '/api/auth/login') {
          await readBody(req);
          return send(200, {
            user: { id: 'u-1', email: 'agent@example.com', role: 'admin' },
            token: 'dev-token-not-real',
          });
        }

        if (req.method === 'GET' && url.pathname === '/api/tickets') {
          const ticket = tickets[url.searchParams.get('id') ?? ''];
          return ticket ? send(200, ticket) : send(404, { error: 'Not found' });
        }

        if (req.method === 'POST' && url.pathname === '/api/session/refresh') {
          return send(204);
        }

        if (req.method === 'POST' && /^\/api\/tickets\/[^/]+\/assign$/.test(url.pathname)) {
          return send(204);
        }

        return send(404, { error: 'No mock for this route' });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mockApi()],
  server: {
    port: 5173,
  },
});
