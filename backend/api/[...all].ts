import { createApp } from "../src/app.js";
import { connectDatabase } from "../src/config/database.js";

const app = createApp();

export default async function handler(req: any, res: any) {
  await connectDatabase();
  return app(req, res);
}

