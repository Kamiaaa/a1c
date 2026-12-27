import mongoose, { Schema, Document, Model } from 'mongoose';
import type { OfferPageContent } from '@/lib/offerContent';

/** A single document (key: "offers") holding the editable text and images of /offers. */
export interface IOfferPage extends Document, OfferPageContent {
  key: string;
}

const text = { type: String, default: '', trim: true };

const OfferPageSchema = new Schema<IOfferPage>(
  {
    key: { type: String, required: true, unique: true },
    heroTitle: text,
    heroDescription: text,
    heroImage: text,
    cardsHeading: text,
    eyebrow: text,
    titleStart: text,
    titleAccent: text,
    titleEnd: text,
    lead: text,
    image: text,
    imageAlt: text,
    features: {
      type: [new Schema({ title: String, description: String, icon: String }, { _id: false })],
      default: [],
    },
  },
  { timestamps: true }
);

export const OfferPage: Model<IOfferPage> =
  mongoose.models.OfferPage || mongoose.model<IOfferPage>('OfferPage', OfferPageSchema);
