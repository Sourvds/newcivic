import { Complaint } from "../models/Complaint.js";

export async function getAnalyticsSummary() {
  const [statusCounts, severityCounts, departmentCounts, resolutionStats, totalComplaints] = await Promise.all([
    Complaint.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $group: { _id: "$severity", count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $group: { _id: "$department", count: { $sum: 1 } } }]),
    Complaint.aggregate([
      { $match: { status: "Resolved" } },
      {
        $project: {
          resolutionDays: {
            $divide: [{ $subtract: ["$updatedAt", "$createdAt"] }, 1000 * 60 * 60 * 24]
          }
        }
      },
      {
        $group: {
          _id: null,
          averageResolutionDays: { $avg: "$resolutionDays" }
        }
      }
    ]),
    Complaint.countDocuments()
  ]);

  return {
    totalComplaints,
    statusCounts,
    severityCounts,
    departmentCounts,
    averageResolutionDays: Number(resolutionStats[0]?.averageResolutionDays?.toFixed(2) ?? 0)
  };
}

