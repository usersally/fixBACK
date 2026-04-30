import { FavoritesService } from './favorites.service';
export declare class FavoritesController {
    private readonly favoritesService;
    constructor(favoritesService: FavoritesService);
    findMyFavorites(userId: string): Promise<import("./favorite.schema").FavoriteDocument[]>;
    add(announceId: string, userId: string): Promise<import("./favorite.schema").FavoriteDocument>;
    remove(announceId: string, userId: string): Promise<void>;
}
