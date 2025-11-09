import mongoose, { Schema, models, model } from "mongoose";

export interface FeedbackDoc {
  jobId: string;
  name: string;
  text: string;
  createdAt: Date;
}

const feedbackSchema = new Schema<FeedbackDoc>(
  {
    jobId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    text: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Feedback = (models.Feedback as mongoose.Model<FeedbackDoc>) || model<FeedbackDoc>("Feedback", feedbackSchema);
