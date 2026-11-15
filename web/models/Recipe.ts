import mongoose, { Schema } from 'mongoose';

const RecipeSchema = new Schema({
  title: { type: String, required: true },
  badge: { type: String, required: true }, // AKŞAM, KAHVALTI, vb.
  imageKey: { type: String, required: true }, // eat-1, eat-2, vb.
});

export const Recipe = mongoose.models.Recipe || mongoose.model('Recipe', RecipeSchema);