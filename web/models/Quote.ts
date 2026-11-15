import mongoose, { Schema } from 'mongoose';

const QuoteSchema = new Schema({
  quote: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, default: 'Günün sözü' },
});

export const Quote = mongoose.models.Quote || mongoose.model('Quote', QuoteSchema);