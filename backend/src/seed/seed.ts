import { connectDatabase, disconnectDatabase } from "../config/database.js";
import { Complaint } from "../models/Complaint.js";
import { Department } from "../models/Department.js";
import { User } from "../models/User.js";
import { seedDemoData } from "./runSeed.js";

async function seed() {
  await connectDatabase();
  await Promise.all([Complaint.deleteMany({}), Department.deleteMany({}), User.deleteMany({})]);
  await seedDemoData();

  await disconnectDatabase();
}

seed()
  .then(() => {
    console.log("Seed complete");
  })
  .catch(async (error) => {
    console.error(error);
    await disconnectDatabase();
    process.exit(1);
  });
