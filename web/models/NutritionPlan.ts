import mongoose, { Schema, Document } from 'mongoose';

const MacroSchema = new Schema({
  current: { type: Number, required: true },
  total: { type: Number, required: true },
});

const OverviewSchema = new Schema({
  yenen: { type: Number, required: true },
  kalan: { type: Number, required: true },
  totalGoal: { type: Number, required: true },
  yakilan: { type: Number, required: true },
  protein: MacroSchema,
  carb: MacroSchema,
  fat: MacroSchema,
});

const CoachNoteSchema = new Schema({
  title: { type: String, required: true },
  time: { type: String, required: true },
  message: { type: String, required: true },
});

const MealSchema = new Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  time: { type: String, default: '' },
  description: { type: String, required: true },
  calories: { type: Number, required: true },
  isCompleted: { type: Boolean, default: false },
  imageKey: { type: String }, // 'eat-1', 'eat-2' və s.
  isSupplement: { type: Boolean, default: false },
});

const SinglePlanSchema = new Schema({
  planType: { type: String, enum: ['A', 'B'], required: true },
  overview: OverviewSchema,
  coachNote: CoachNoteSchema,
  meals: [MealSchema],
  planNotesText: { type: String, required: true },
});

export interface INutritionPlan extends Document {
  userId: mongoose.Types.ObjectId;
  plans: {
    A: any;
    B: any;
  };
}

const NutritionPlanSchema = new Schema<INutritionPlan>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    plans: {
      A: SinglePlanSchema,
      B: SinglePlanSchema,
    },
  },
  { timestamps: true }
);

export default mongoose.models.NutritionPlan ||
  mongoose.model<INutritionPlan>('NutritionPlan', NutritionPlanSchema);