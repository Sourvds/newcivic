import bcrypt from "bcryptjs";
import { Complaint } from "../models/Complaint.js";
import { Department } from "../models/Department.js";
import { User } from "../models/User.js";

export async function seedDemoData() {
  const existingUsers = await User.countDocuments();
  if (existingUsers > 0) {
    return;
  }

  const passwordHash = await bcrypt.hash("password123", 10);

  const [admin, citizen] = await User.create([
    {
      name: "LocalPulse Admin",
      email: "admin@localpulse.demo",
      passwordHash,
      role: "admin"
    },
    {
      name: "Demo Citizen",
      email: "citizen@localpulse.demo",
      passwordHash,
      role: "citizen"
    }
  ]);

  await Department.create([
    {
      name: "Road & Infrastructure",
      slug: "road-infrastructure",
      contactEmail: "roads@localpulse.demo",
      supportedCategories: ["Road"],
      defaultResolutionDays: 5
    },
    {
      name: "Water Supply Department",
      slug: "water-supply",
      contactEmail: "water@localpulse.demo",
      supportedCategories: ["Water"],
      defaultResolutionDays: 4
    },
    {
      name: "Sanitation Department",
      slug: "sanitation",
      contactEmail: "sanitation@localpulse.demo",
      supportedCategories: ["Sanitation"],
      defaultResolutionDays: 3
    },
    {
      name: "Electricity Department",
      slug: "electricity",
      contactEmail: "electricity@localpulse.demo",
      supportedCategories: ["Electricity"],
      defaultResolutionDays: 2
    }
  ]);

  await Complaint.create([
    {
      title: "Large pothole near school gate",
      description: "A deep pothole is making it dangerous for school buses and bikes every morning.",
      reporterId: citizen._id,
      category: "Road",
      severity: "High",
      department: "Road & Infrastructure",
      status: "In Progress",
      location: {
        lat: 18.5204,
        lng: 73.8567,
        address: "School Road, Pune"
      },
      predictedResolutionDays: 5,
      analysisMeta: {
        confidence: { category: 0.94, severity: 0.91 },
        modelVersion: "seed-v1",
        source: "seed"
      },
      timeline: [
        {
          status: "Submitted",
          note: "Complaint submitted by citizen",
          actorName: citizen.email
        },
        {
          status: "Under Review",
          note: "Marked urgent because of school traffic",
          actorName: admin.email
        },
        {
          status: "Assigned",
          note: "Assigned to road maintenance crew",
          actorName: admin.email
        },
        {
          status: "In Progress",
          note: "Repair work started",
          actorName: admin.email
        }
      ]
    },
    {
      title: "Water leakage on main road",
      description: "Continuous leakage has flooded the footpath and is affecting nearby shops.",
      reporterId: citizen._id,
      category: "Water",
      severity: "Critical",
      department: "Water Supply Department",
      status: "Under Review",
      location: {
        lat: 19.076,
        lng: 72.8777,
        address: "MG Road, Mumbai"
      },
      predictedResolutionDays: 2,
      analysisMeta: {
        confidence: { category: 0.9, severity: 0.88 },
        modelVersion: "seed-v1",
        source: "seed"
      },
      timeline: [
        {
          status: "Submitted",
          note: "Complaint submitted by citizen",
          actorName: citizen.email
        },
        {
          status: "Under Review",
          note: "Awaiting crew dispatch",
          actorName: admin.email
        }
      ]
    }
  ]);
}

