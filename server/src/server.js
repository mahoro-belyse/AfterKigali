// Entry point for `npm start` / `npm run dev`.
import { config } from './config.js';
import { connectDb, disconnectDb } from './db.js';
import { seedClubsIfEmpty } from './data/seed.js';
import { buildApp } from './app.js';

const app = buildApp();

async function main() {
  await connectDb();
  await seedClubsIfEmpty();
  const server = app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`AfterClass API listening on http://localhost:${config.port} (${config.nodeEnv})`);
  });

  const shutdown = async (sig) => {
    // eslint-disable-next-line no-console
    console.log(`\n${sig} received, shutting down...`);
    server.close(async () => {
      await disconnectDb();
      process.exit(0);
    });
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Fatal startup error:', err.message);
  process.exit(1);
});