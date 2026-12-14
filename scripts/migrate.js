import fs from 'node:fs/promises';
import { remoteDb } from '../src/db/client.js';

if (!remoteDb) throw new Error('Configure TURSO_DATABASE_URL e TURSO_AUTH_TOKEN antes de migrar.');
const sql = await fs.readFile(new URL('../src/db/migrations/001_initial_schema.sql', import.meta.url), 'utf8');
for (const statement of sql.split(';').map((value) => value.trim()).filter(Boolean)) await remoteDb.execute(statement);
console.log('Migração concluída.');
