"use client";
import { useState } from "react";

export default function FeedbackForm({ jobId }: { jobId: string }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, name, text }),
      });

      const payload = await res.json();

      if (!res.ok) {
        throw new Error(payload?.error || "Unknown error");
      }

      setName("");
      setText("");
      setStatus("Feedback submitted successfully!");
      // Notify list to refresh
      window.dispatchEvent(new Event("feedback-updated"));
    } catch (err: any) {
      setStatus(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        className="border p-2 w-full rounded"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        disabled={loading}
      />
      <textarea
        className="border p-2 w-full rounded"
        placeholder="Your feedback"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        disabled={loading}
      />
      <button
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
      {status && <p className="text-sm text-gray-700">{status}</p>}
    </form>
  );
}
