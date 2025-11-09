"use client";
import { useState } from "react";
import FeedbackForm from "./FeedbackForm";
import FeedbackList from "./FeedbackList";

export default function FeedbackPage() {
  const [jobId, setJobId] = useState("job-123");

  return (
    <main className="max-w-md mx-auto p-4 space-y-6">
      <h1 className="text-xl font-semibold">Job Feedback</h1>

      <label className="block">
        <span className="text-sm text-gray-600">Job ID</span>
        <input
          value={jobId}
          onChange={(e) => setJobId(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </label>

      <FeedbackForm jobId={jobId} />
      <FeedbackList jobId={jobId} />
    </main>
  );
}
