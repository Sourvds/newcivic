import { describe, expect, it, vi } from "vitest";
import axios from "axios";
import { analyzeComplaint } from "../services/aiService.js";

vi.mock("axios");

describe("analyzeComplaint", () => {
  it("falls back to the local analyzer when AI service fails", async () => {
    vi.mocked(axios.post).mockRejectedValueOnce(new Error("offline"));

    const result = await analyzeComplaint("Water leakage near market");

    expect(result.category).toBe("Water");
    expect(result.department).toBe("Water Supply Department");
    expect(result.modelVersion).toBe("local-hybrid-v1");
  });
});
