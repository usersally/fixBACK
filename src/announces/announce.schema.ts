import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { AnnounceStatus, Category } from '../common/enums';

export type AnnounceDocument = Announce & Document;

@Schema({ timestamps: true })
export class Announce {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: true })
  wilaya: string;

  @Prop({ required: true })
  commune: string;

  @Prop({ type: [String], enum: Category, required: true })
  categories: Category[];

  @Prop({ type: Number })
  price?: number;

  @Prop({ type: String, enum: AnnounceStatus, default: AnnounceStatus.PENDING })
  status: AnnounceStatus;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;
}

export const AnnounceSchema = SchemaFactory.createForClass(Announce);

// Index for search performance
AnnounceSchema.index({ status: 1, wilaya: 1, categories: 1, price: 1 });
