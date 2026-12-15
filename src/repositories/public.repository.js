import { remoteDb } from '../db/client.js';
import { confirmedUnits, demoCategories, demoProducts, demoPosts } from '../db/data.js';

const includeDemo = process.env.SHOW_DEMO_DATA === 'true' || !remoteDb;
const filterDemo = (items) => includeDemo ? items : items.filter((item) => !item.isDemo);

export async function listUnits() {
  if (!remoteDb) return confirmedUnits;
  const result = await remoteDb.execute('SELECT id, slug, name, phone, address, is_open_24h, maps_url, maps_label, plus_code FROM units WHERE is_published = 1 ORDER BY name');
  return result.rows.map((row) => ({ id: row.id, slug: row.slug, name: row.name, phone: row.phone, address: row.address, isOpen24h: Boolean(row.is_open_24h), mapsUrl: row.maps_url, mapsLabel: row.maps_label, plusCode: row.plus_code, isDemo: false }));
}
export async function getUnit(slug) { return (await listUnits()).find((item) => item.slug === slug); }

export async function listCategories() {
  if (!remoteDb) return filterDemo(demoCategories);
  const result = await remoteDb.execute('SELECT id, slug, name, description, is_demo AS isDemo FROM categories WHERE is_published = 1 ORDER BY name');
  return result.rows.map((row) => ({ ...row, isDemo: Boolean(row.isDemo) })).filter((item) => includeDemo || !item.isDemo);
}

export async function listProducts({ search = '', category = '' } = {}) {
  if (!remoteDb) return filterDemo(demoProducts).filter((item) => (!search || `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase())) && (!category || item.categorySlug === category));
  const params = [];
  const conditions = ["p.status = 'published'"];
  if (!includeDemo) conditions.push('p.is_demo = 0');
  if (search) { conditions.push('(LOWER(p.name) LIKE ? OR LOWER(p.description) LIKE ?)'); params.push(`%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`); }
  if (category) { conditions.push('c.slug = ?'); params.push(category); }
  const result = await remoteDb.execute({ sql: `SELECT p.id, p.slug, p.name, p.description, c.slug AS categorySlug, p.image_url AS imageUrl, p.is_demo AS isDemo FROM products p LEFT JOIN categories c ON c.id = p.category_id WHERE ${conditions.join(' AND ')} ORDER BY p.name`, args: params });
  return result.rows.map((row) => ({ ...row, isDemo: Boolean(row.isDemo) }));
}
export async function getProduct(slug) { const items = await listProducts(); return items.find((item) => item.slug === slug); }

export async function listPosts({ category = '' } = {}) {
  if (!remoteDb) return filterDemo(demoPosts).filter((item) => !category || item.categorySlug === category);
  const params = [];
  const conditions = ["p.status = 'published'"];
  if (!includeDemo) conditions.push('p.is_demo = 0');
  if (category) { conditions.push('c.slug = ?'); params.push(category); }
  const result = await remoteDb.execute({ sql: `SELECT p.id, p.slug, p.title, p.excerpt, p.content, c.slug AS categorySlug, p.published_at AS publishedAt, p.is_demo AS isDemo FROM posts p LEFT JOIN categories c ON c.id = p.category_id WHERE ${conditions.join(' AND ')} ORDER BY p.published_at DESC`, args: params });
  return result.rows.map((row) => ({ ...row, isDemo: Boolean(row.isDemo) }));
}
export async function getPost(slug) { const items = await listPosts(); return items.find((item) => item.slug === slug); }
