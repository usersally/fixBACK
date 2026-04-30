import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Favorite, FavoriteDocument } from './favorite.schema';
import { AnnouncesService } from '../announces/announces.service';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectModel(Favorite.name) private favoriteModel: Model<FavoriteDocument>,
    private announcesService: AnnouncesService,
  ) {}

  async add(announceId: string, userId: string): Promise<FavoriteDocument> {
    await this.announcesService.findById(announceId);

    const existing = await this.favoriteModel.findOne({
      userId: new Types.ObjectId(userId),
      announceId: new Types.ObjectId(announceId),
    });
    if (existing) throw new ConflictException('Already in favorites');

    return this.favoriteModel.create({
      userId: new Types.ObjectId(userId),
      announceId: new Types.ObjectId(announceId),
    });
  }

  async remove(announceId: string, userId: string): Promise<void> {
    const result = await this.favoriteModel.findOneAndDelete({
      userId: new Types.ObjectId(userId),
      announceId: new Types.ObjectId(announceId),
    });
    if (!result) throw new NotFoundException('Favorite not found');
  }

  async findByUser(userId: string): Promise<FavoriteDocument[]> {
    return this.favoriteModel
      .find({ userId: new Types.ObjectId(userId) })
      .populate({
        path: 'announceId',
        select: 'title wilaya commune categories price status',
      })
      .sort({ createdAt: -1 });
  }
}
