import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'member';
  coachId?: mongoose.Types.ObjectId;
  photoKey?: string;
  targets: {
    waterLiters: number;
    waterTargetLiters: number;
    steps: number;
    stepsTarget: number;
    mealsTarget: number;
    kcal: number;
    proteinG: number;
    carbG: number;
    fatG: number;
  };
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'member'], default: 'member' },
  coachId: { type: Schema.Types.ObjectId, ref: 'User' },
  photoKey: { type: String },
  targets: {
    waterLiters: { type: Number, default: 2.5 },
    waterTargetLiters: { type: Number, default: 4 },
    steps: { type: Number, default: 8240 },
    stepsTarget: { type: Number, default: 8000 },
    mealsTarget: { type: Number, default: 5 },
    kcal: { type: Number, default: 2241 },
    proteinG: { type: Number, default: 168 },
    carbG: { type: Number, default: 227 },
    fatG: { type: Number, default: 68 },
  },
});

export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);