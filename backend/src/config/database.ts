import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { env } from "./env.js";

let memoryServer: MongoMemoryServer | null = null;
let connectionPromise: Promise<typeof mongoose> | null = null;

export async function connectDatabase(uri = env.MONGODB_URI) {
  mongoose.set("strictQuery", true);

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  if (env.USE_IN_MEMORY_DB) {
    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: "localpulse"
      }
    });
    connectionPromise = mongoose.connect(memoryServer.getUri()).catch((error) => {
      connectionPromise = null;
      throw error;
    });
    return connectionPromise;
  }

  connectionPromise = mongoose.connect(uri).catch((error) => {
    connectionPromise = null;
    throw error;
  });
  return connectionPromise;
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  connectionPromise = null;
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
