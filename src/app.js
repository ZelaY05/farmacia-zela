import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { databaseMode } from './db/client.js';
import { getPost, getProduct, getUnit, listCategories, listPosts, listProducts, listUnits } from './repositories/public.repository.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: '100kb' }));

const paginate = (items, page = 1, limit = 12) => {
  const safePage = Math.max(1, Number.parseInt(page, 10) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number.parseInt(limit, 10) || 12));
  const start = (safePage - 1) * safeLimit;
  return { data: items.slice(start, start + safeLimit), meta: { page: safePage, limit: safeLimit, total: items.length, pages: Math.ceil(items.length / safeLimit) } };
};
const notFound = (res) => res.status(404).json({ error: { code: 'RESOURCE_NOT_FOUND', message: 'Recurso não encontrado.' } });

app.get('/api', (_req, res) => res.json({ name: 'Farmácia Zela API', version: '0.1.0', mode: databaseMode }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: databaseMode }));

app.get('/api/units', async (_req, res, next) => { try { const data = await listUnits(); res.json({ data, meta: { total: data.length } }); } catch (error) { next(error); } });
app.get('/api/units/:slug', async (req, res, next) => { try {
  const unit = await getUnit(req.params.slug);
  return unit ? res.json({ data: unit }) : notFound(res);
} catch (error) { next(error); } });

app.get('/api/categories', async (_req, res, next) => { try { const data = await listCategories(); res.json({ data, meta: { total: data.length } }); } catch (error) { next(error); } });

app.get('/api/products', async (req, res, next) => { try {
  const items = await listProducts({ search: String(req.query.search || '').trim(), category: String(req.query.category || '').trim().toLowerCase() });
  return res.json(paginate(items, req.query.page, req.query.limit));
} catch (error) { next(error); } });
app.get('/api/products/:slug', async (req, res, next) => { try {
  const item = await getProduct(req.params.slug);
  return item ? res.json({ data: item }) : notFound(res);
} catch (error) { next(error); } });

app.get('/api/posts', async (req, res, next) => { try {
  const items = await listPosts({ category: String(req.query.category || '').trim().toLowerCase() });
  return res.json(paginate(items, req.query.page, req.query.limit));
} catch (error) { next(error); } });
app.get('/api/posts/:slug', async (req, res, next) => { try {
  const item = await getPost(req.params.slug);
  return item ? res.json({ data: item }) : notFound(res);
} catch (error) { next(error); } });

app.use(express.static(path.resolve(__dirname, '../public')));
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.resolve(__dirname, '../public/index.html'));
});
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Ocorreu um erro inesperado.' } });
});

export default app;
