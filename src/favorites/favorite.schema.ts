import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FavoriteDocument = Favorite & Document;

@Schema({ timestamps: true })
export class Favorite {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Announce', required: true })
  announceId: Types.ObjectId;
}

export const FavoriteSchema = SchemaFactory.createForClass(Favorite);
// One favorite entry per user per announce
FavoriteSchema.index({ userId: 1, announceId: 1 }, { unique: true });
