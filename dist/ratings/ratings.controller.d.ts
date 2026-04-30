import { RatingsService } from './ratings.service';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';
export declare class RatingsController {
    private readonly ratingsService;
    constructor(ratingsService: RatingsService);
    create(announceId: string, userId: string, dto: CreateRatingDto): Promise<import("./rating.schema").RatingDocument>;
    update(id: string, userId: string, dto: UpdateRatingDto): Promise<import("./rating.schema").RatingDocument>;
    remove(id: string, userId: string): Promise<void>;
    getStats(announceId: string): Promise<{
        average: number;
        count: number;
    }>;
}
