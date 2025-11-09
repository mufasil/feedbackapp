import { describe, it, expect, vi } from "vitest";
import { POST } from "@/app/api/feedback/route";
import { NextResponse } from "next/server";

vi.mock("@/lib/db", () => ({ connectDB: vi.fn().mockResolvedValue(true) }));
vi.mock("@/lib/models/feedbackModel", () => ({
  Feedback: { create: vi.fn().mockResolvedValue({ _id: '1', jobId: '1', name: 'A', text: 'B', createdAt: new Date().toISOString() }) }
}));

describe("POST /api/feedback", () => {
  it("returns 400 for invalid payload", async () => {
    const req = new Request("http://localhost", { method: "POST", body: JSON.stringify({}) });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBeTruthy();
  });
});
