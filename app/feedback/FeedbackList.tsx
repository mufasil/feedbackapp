"use client";
import { useEffect, useState } from "react";

interface Feedback {
  _id: string;
  name: string;
  text: string;
  createdAt: string;
}

export default function FeedbackList({ jobId }: { jobId: string }) {
  const [data, setData] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadFeedback() {
    try {
      setLoading(true);
      const res = await fetch(`/api/feedback?jobId=${encodeURIComponent(jobId)}`);
      if (!res.ok) throw new Error("Failed to load");
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFeedback();
    window.addEventListener("feedback-updated", loadFeedback);
    return () => window.removeEventListener("feedback-updated", loadFeedback);
  }, [jobId]);

  if (loading) return <p>Loading feedback...</p>;
  if (!data.length) return <p>No feedback yet.</p>;

  return (
    <div className="space-y-3">
      {data.map((f) => (
        <div key={f._id} className="border p-3 rounded">
          <p className="font-medium">{f.name}</p>
          <p className="text-sm text-gray-700">{f.text}</p>
          <p className="text-xs text-gray-500">{new Date(f.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
