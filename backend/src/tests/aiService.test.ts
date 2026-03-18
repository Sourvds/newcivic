import { describe, expect, it, vi } from "vitest";
import axios from "axios";
import { analyzeComplaint } from "../services/aiService.js";

vi.mock("axios");

describe("analyzeComplaint", () => {
  it("falls back when AI service fails", async () => {
    vi.mocked(axios.post).mockRejectedValueOnce(new Error("offline"));

    const result = await analyzeComplaint("Water leakage near market");

    expect(result.category).toBe("Other");
    expect(result.department).toBe("Manual Review");
  });
});

