import { Document, Types } from 'mongoose';
export type ForumPostDocument = ForumPost & Document;
export declare class ForumPost {
    title: string;
    content: string;
    userId: Types.ObjectId;
}
export declare const ForumPostSchema: import("mongoose").Schema<ForumPost, import("mongoose").Model<ForumPost, any, any, any, Document<unknown, any, ForumPost, any, {}> & ForumPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ForumPost, Document<unknown, {}, import("mongoose").FlatRecord<ForumPost>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<ForumPost> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
