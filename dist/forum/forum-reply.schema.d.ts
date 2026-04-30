import { Document, Types } from 'mongoose';
export type ForumReplyDocument = ForumReply & Document;
export declare class ForumReply {
    postId: Types.ObjectId;
    content: string;
    userId: Types.ObjectId;
}
export declare const ForumReplySchema: import("mongoose").Schema<ForumReply, import("mongoose").Model<ForumReply, any, any, any, Document<unknown, any, ForumReply, any, {}> & ForumReply & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ForumReply, Document<unknown, {}, import("mongoose").FlatRecord<ForumReply>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<ForumReply> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
