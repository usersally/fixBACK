import { Document, Types } from 'mongoose';
export type RatingDocument = Rating & Document;
export declare class Rating {
    announceId: Types.ObjectId;
    userId: Types.ObjectId;
    value: number;
}
export declare const RatingSchema: import("mongoose").Schema<Rating, import("mongoose").Model<Rating, any, any, any, Document<unknown, any, Rating, any, {}> & Rating & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Rating, Document<unknown, {}, import("mongoose").FlatRecord<Rating>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Rating> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
