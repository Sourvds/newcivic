import { fileURLToPath } from "node:url";
import path from "node:path";
import dotenv from "dotenv";
import { z } from "zod";

const envFilename = process.env.NODE_ENV === "test" ? ".env.test" : ".env";
const envPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../", envFilename);

dotenv.config({ path: envPath });

const envSchema = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.coerce.number().default(5000),
  MONGODB_URI: z.string().default("mongodb://localhost:27017/localpulse"),
  JWT_SECRET: z.string().default("change-me"),
  CLIENT_URL: z.string().default("http://localhost:5173"),
  AI_SERVICE_URL: z.string().optional(),
  USE_IN_MEMORY_DB: z
    .string()
    .optional()
    .transform((value) => value === "true"),
  AUTO_SEED: z
    .string()
    .optional()
    .transform((value) => value === "true")
});

export const env = envSchema.parse(process.env);
export const allowedOrigins = env.CLIENT_URL.split(",").map((value) => value.trim()).filter(Boolean);
