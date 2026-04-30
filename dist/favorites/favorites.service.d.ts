import { Model } from 'mongoose';
import { FavoriteDocument } from './favorite.schema';
import { AnnouncesService } from '../announces/announces.service';
export declare class FavoritesService {
    private favoriteModel;
    private announcesService;
    constructor(favoriteModel: Model<FavoriteDocument>, announcesService: AnnouncesService);
    add(announceId: string, userId: string): Promise<FavoriteDocument>;
    remove(announceId: string, userId: string): Promise<void>;
    findByUser(userId: string): Promise<FavoriteDocument[]>;
}
