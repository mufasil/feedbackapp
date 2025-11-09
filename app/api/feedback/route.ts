import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { Feedback } from "@/lib/models/feedbackModel";

const PostSchema = z.object({
  jobId: z.string().min(1),
  name: z.string().min(1).max(100),
  text: z.string().min(1).max(2000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = PostSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors.map(e => e.message).join(", ") }, { status: 400 });
    }

    await connectDB();
    const doc = await Feedback.create({
      jobId: parsed.data.jobId,
      name: parsed.data.name,
      text: parsed.data.text,
    });

    return NextResponse.json(doc, { status: 201 });
  } catch (err) {
    console.error("POST /api/feedback", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const jobId = url.searchParams.get("jobId");
    if (!jobId) return NextResponse.json({ error: "jobId is required" }, { status: 400 });

    await connectDB();
    const rows = await Feedback.find({ jobId }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(rows);
  } catch (err) {
    console.error("GET /api/feedback", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
