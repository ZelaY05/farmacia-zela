import fs from 'node:fs/promises';
import { remoteDb } from '../src/db/client.js';

if (!remoteDb) throw new Error('Configure TURSO_DATABASE_URL e TURSO_AUTH_TOKEN antes de migrar.');
const migrationDir = new URL('../src/db/migrations/', import.meta.url);
const files = (await fs.readdir(migrationDir)).filter((file) => file.endsWith('.sql')).sort();
for (const file of files) {
  const sql = await fs.readFile(new URL(file, migrationDir), 'utf8');
  for (const statement of sql.split(';').map((value) => value.trim()).filter(Boolean)) await remoteDb.execute(statement);
}
console.log('Migração concluída.');
