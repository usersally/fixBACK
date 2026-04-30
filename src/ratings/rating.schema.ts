import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RatingDocument = Rating & Document;

@Schema({ timestamps: true })
export class Rating {
  @Prop({ type: Types.ObjectId, ref: 'Announce', required: true })
  announceId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true, min: 1, max: 5 })
  value: number;
}

export const RatingSchema = SchemaFactory.createForClass(Rating);
// One rating per user per announce
RatingSchema.index({ announceId: 1, userId: 1 }, { unique: true });
