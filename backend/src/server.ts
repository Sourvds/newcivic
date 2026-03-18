import http from "node:http";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { env } from "./config/env.js";
import { initSocket } from "./config/socket.js";
import { seedDemoData } from "./seed/runSeed.js";

const app = createApp();
const server = http.createServer(app);

async function start() {
  await connectDatabase();
  if (env.AUTO_SEED) {
    await seedDemoData();
  }
  initSocket(server);

  server.listen(env.PORT, () => {
    console.log(`LocalPulse backend running on http://localhost:${env.PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start backend", error);
  process.exit(1);
});
