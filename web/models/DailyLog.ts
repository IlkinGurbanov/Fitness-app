import mongoose, { Schema, Document } from 'mongoose';

export interface IDailyLog extends Document {
  userId: mongoose.Types.ObjectId;
  date: string; // 'YYYY-MM-DD'
  waterLiters: number;
  steps: number;
  burnedKcal: number;
  selectedPlan: 'A' | 'B';
  completedMealIds: string[];
  completedRecommendationIds: string[];
}

const DailyLogSchema = new Schema<IDailyLog>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },
  waterLiters: { type: Number, default: 2.5 },
  steps: { type: Number, default: 8240 },
  burnedKcal: { type: Number, default: 320 },
  selectedPlan: { type: String, enum: ['A', 'B'], default: 'A' },
  completedMealIds: { type: [String], default: [] },
  completedRecommendationIds: { type: [String], default: [] },
});

DailyLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export const DailyLog = mongoose.models.DailyLog || mongoose.model<IDailyLog>('DailyLog', DailyLogSchema);