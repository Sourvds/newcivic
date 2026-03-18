import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { env } from "./env.js";

let memoryServer: MongoMemoryServer | null = null;

export async function connectDatabase(uri = env.MONGODB_URI) {
  mongoose.set("strictQuery", true);

  if (env.USE_IN_MEMORY_DB) {
    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: "localpulse"
      }
    });
    await mongoose.connect(memoryServer.getUri());
    return;
  }

  await mongoose.connect(uri);
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
