import type { Handler } from "@netlify/functions";
import serverless from "serverless-http";
import { createApp } from "../../src/app.js";
import { connectDatabase } from "../../src/config/database.js";

const app = createApp();
const expressHandler = serverless(app);

export const handler: Handler = async (event, context) => {
  await connectDatabase();
  return expressHandler(event, context);
};
