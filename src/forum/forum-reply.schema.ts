import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ForumReplyDocument = ForumReply & Document;

@Schema({ timestamps: true })
export class ForumReply {
  @Prop({ type: Types.ObjectId, ref: 'ForumPost', required: true })
  postId: Types.ObjectId;

  @Prop({ required: true })
  content: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;
}

export const ForumReplySchema = SchemaFactory.createForClass(ForumReply);
ForumReplySchema.index({ postId: 1, createdAt: 1 });
