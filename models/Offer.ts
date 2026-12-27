import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOffer extends Document {
  name: string;
  badge?: string;
  speed?: string;
  price?: number | null;
  billingNote?: string;
  description?: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  isFeatured: boolean;
  isActive: boolean;
  order: number;
  createdAt: Date;
}

const OfferSchema = new Schema<IOffer>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    badge: { type: String, trim: true, maxlength: 30 },
    speed: { type: String, trim: true, maxlength: 40 },
    price: { type: Number, min: 0, default: null },
    billingNote: { type: String, trim: true, maxlength: 40 },
    description: { type: String, trim: true, maxlength: 300 },
    highlights: { type: [String], default: [] },
    ctaLabel: { type: String, default: 'Get Offer', trim: true, maxlength: 30 },
    ctaHref: { type: String, default: '/contact', trim: true },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Offer: Model<IOffer> = mongoose.models.Offer || mongoose.model<IOffer>('Offer', OfferSchema);
