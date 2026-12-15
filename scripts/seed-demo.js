import { remoteDb } from '../src/db/client.js';
import { confirmedUnits, demoCategories, demoProducts, demoPosts } from '../src/db/data.js';

if (!remoteDb) throw new Error('Configure TURSO_DATABASE_URL e TURSO_AUTH_TOKEN antes de fazer seed.');
const now = new Date().toISOString();
for (const unit of confirmedUnits) await remoteDb.execute({ sql: 'INSERT OR REPLACE INTO units (id, slug, name, phone, address, is_open_24h, maps_url, maps_label, plus_code, is_published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)', args: [unit.id, unit.slug, unit.name, unit.phone, unit.address, unit.isOpen24h ? 1 : 0, unit.mapsUrl, unit.mapsLabel, unit.plusCode || null, now, now] });
for (const category of demoCategories) await remoteDb.execute({ sql: 'INSERT OR REPLACE INTO categories (id, slug, name, is_demo, is_published, created_at, updated_at) VALUES (?, ?, ?, 1, 1, ?, ?)', args: [category.id, category.slug, category.name, now, now] });
for (const product of demoProducts) await remoteDb.execute({ sql: 'INSERT OR REPLACE INTO products (id, slug, name, description, category_id, status, is_demo, created_at, updated_at) VALUES (?, ?, ?, ?, (SELECT id FROM categories WHERE slug = ?), ?, 1, ?, ?)', args: [product.id, product.slug, product.name, product.description, product.categorySlug, product.status, now, now] });
for (const post of demoPosts) await remoteDb.execute({ sql: 'INSERT OR REPLACE INTO posts (id, slug, title, excerpt, content, category_id, status, published_at, is_demo, created_at, updated_at) VALUES (?, ?, ?, ?, ?, (SELECT id FROM categories WHERE slug = ?), ?, ?, 1, ?, ?)', args: [post.id, post.slug, post.title, post.excerpt, post.content, post.categorySlug, post.status, post.publishedAt, now, now] });
console.log('Seed concluído.');
