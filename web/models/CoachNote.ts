import mongoose, { Schema, Document } from 'mongoose';

export interface ICoachNote extends Document {
  userId: mongoose.Types.ObjectId;
  coachId: mongoose.Types.ObjectId;
  kind: 'daily_message' | 'nutrition';
  text: string;
  voiceDurationSec?: number;
  createdAt: Date;
}

const CoachNoteSchema = new Schema<ICoachNote>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  coachId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  kind: { type: String, enum: ['daily_message', 'nutrition'], required: true },
  text: { type: String, required: true },
  voiceDurationSec: { type: Number, default: 32 },
  createdAt: { type: Date, default: Date.now },
});

export const CoachNote = mongoose.models.CoachNote || mongoose.model<ICoachNote>('CoachNote', CoachNoteSchema);