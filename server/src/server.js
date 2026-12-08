import { config } from './config.js';
import { connectDb, disconnectDb } from './db.js';
import { seedClubsIfEmpty } from './data/seed.js';
import { buildApp } from './app.js';

const app = buildApp();

async function main() {
  await connectDb();
  await seedClubsIfEmpty();
  
  // Render assigns a port dynamically. Locally, it uses your .env config (3001).
  const port = process.env.PORT || config.port;
  
  const server = app.listen(port, '0.0.0.0', () => {
    // eslint-disable-next-line no-console
    console.log(`AfterClass API listening on port ${port} (${config.nodeEnv})`);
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