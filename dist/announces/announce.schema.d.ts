import { Document, Types } from 'mongoose';
import { AnnounceStatus, Category } from '../common/enums';
export type AnnounceDocument = Announce & Document;
export declare class Announce {
    title: string;
    description: string;
    phone: string;
    wilaya: string;
    commune: string;
    categories: Category[];
    price?: number;
    status: AnnounceStatus;
    userId: Types.ObjectId;
}
export declare const AnnounceSchema: import("mongoose").Schema<Announce, import("mongoose").Model<Announce, any, any, any, Document<unknown, any, Announce, any, {}> & Announce & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Announce, Document<unknown, {}, import("mongoose").FlatRecord<Announce>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Announce> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
