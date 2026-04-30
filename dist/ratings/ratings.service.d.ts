import { Model } from 'mongoose';
import { RatingDocument } from './rating.schema';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';
import { AnnouncesService } from '../announces/announces.service';
export declare class RatingsService {
    private ratingModel;
    private announcesService;
    constructor(ratingModel: Model<RatingDocument>, announcesService: AnnouncesService);
    create(announceId: string, userId: string, dto: CreateRatingDto): Promise<RatingDocument>;
    update(id: string, userId: string, dto: UpdateRatingDto): Promise<RatingDocument>;
    remove(id: string, userId: string): Promise<void>;
    getAnnounceStats(announceId: string): Promise<{
        average: number;
        count: number;
    }>;
}
