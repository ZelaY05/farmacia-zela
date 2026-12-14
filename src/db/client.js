import { createClient } from '@libsql/client';

const hasRemoteDb = Boolean(process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN);
export const remoteDb = hasRemoteDb
  ? createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN })
  : null;

export const databaseMode = remoteDb ? 'turso' : 'demo-fallback';
