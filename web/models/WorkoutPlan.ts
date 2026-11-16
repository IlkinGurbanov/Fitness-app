import mongoose, { Schema, Document } from 'mongoose';

const ExerciseSchema = new Schema({
  id: { type: String, required: true },
  numberStr: { type: String, required: true },
  title: { type: String, required: true },
  details: { type: String, required: true },
  imageKey: { type: String, default: 'work2' },
});

const SectionSchema = new Schema({
  categoryTitle: { type: String, required: true },
  countText: { type: String, required: true },
  exercises: [ExerciseSchema],
});

const WorkoutDaySchema = new Schema({
  dayKey: { type: String, required: true }, // 'PZT', 'SAL', 'ÇAR', 'PER', 'CUM', 'CMT', 'PAZ'
  dayNumber: { type: Number, required: true },
  type: { type: String, enum: ['workout', 'rest'], required: true },
  badgeText: { type: String },
  title: { type: String },
  subtitle: { type: String },
  coverImageKey: { type: String },
  restTitle: { type: String },
  restSubtitle: { type: String },
  buttonText: { type: String, required: true },
  isRestButton: { type: Boolean, default: false },
  sections: [SectionSchema],
});

export interface IWorkoutPlan extends Document {
  userId: mongoose.Types.ObjectId;
  days: any[];
}

const WorkoutPlanSchema = new Schema<IWorkoutPlan>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    days: [WorkoutDaySchema],
  },
  { timestamps: true }
);

export default mongoose.models.WorkoutPlan ||
  mongoose.model<IWorkoutPlan>('WorkoutPlan', WorkoutPlanSchema);