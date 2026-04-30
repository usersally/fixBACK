import { Category } from '../../common/enums';
export declare class CreateAnnounceDto {
    title: string;
    description: string;
    phone: string;
    wilaya: string;
    commune: string;
    categories: Category[];
    price?: number;
}
declare const UpdateAnnounceDto_base: import("@nestjs/common").Type<Partial<CreateAnnounceDto>>;
export declare class UpdateAnnounceDto extends UpdateAnnounceDto_base {
}
export declare class FilterAnnounceDto {
    category?: Category;
    wilaya?: string;
    commune?: string;
    minPrice?: number;
    maxPrice?: number;
}
export declare class UpdateStatusDto {
    status: 'approved' | 'rejected';
}
export {};
