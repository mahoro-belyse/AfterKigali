import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connectDb, disconnectDb } from '../db.js';
import { Club } from '../models/Club.js';

const here = path.dirname(fileURLToPath(import.meta.url));

export async function seedClubsIfEmpty() {
  const count = await Club.estimatedDocumentCount();
  if (count > 0) return;
  const raw = await fs.readFile(path.join(here, 'clubs.json'), 'utf8');
  const clubs = JSON.parse(raw);
  const docs = clubs.map((c) => ({ ...c, _id: c.id }));
  await Club.insertMany(docs, { ordered: true });
  // eslint-disable-next-line no-console
  console.log(`Seeded ${docs.length} clubs.`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await connectDb();
  await seedClubsIfEmpty();
  await disconnectDb();
}