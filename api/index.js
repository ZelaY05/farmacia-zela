import app from '../src/app.js';

export default function handler(req, res) {
  // Algumas configurações Vercel entregam à função o path sem o prefixo /api.
  // Normalizamos para manter as mesmas rotas em desenvolvimento e produção.
  if (req.url === '/health' || req.url.startsWith('/health?') || req.url === '/units' || req.url.startsWith('/units?') || req.url.startsWith('/products') || req.url.startsWith('/posts') || req.url.startsWith('/categories') || req.url.startsWith('/agenda') || req.url.startsWith('/services') || req.url.startsWith('/contact')) {
    req.url = `/api${req.url}`;
  }
  return app(req, res);
}
