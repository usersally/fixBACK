export declare class CreatePostDto {
    title: string;
    content: string;
}
declare const UpdatePostDto_base: import("@nestjs/common").Type<Partial<CreatePostDto>>;
export declare class UpdatePostDto extends UpdatePostDto_base {
}
export declare class CreateReplyDto {
    content: string;
}
export declare class UpdateReplyDto {
    content: string;
}
export {};
