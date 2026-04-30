import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Rating, RatingDocument } from './rating.schema';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';
import { AnnouncesService } from '../announces/announces.service';

@Injectable()
export class RatingsService {
  constructor(
    @InjectModel(Rating.name) private ratingModel: Model<RatingDocument>,
    private announcesService: AnnouncesService,
  ) {}

  async create(announceId: string, userId: string, dto: CreateRatingDto): Promise<RatingDocument> {
    await this.announcesService.findById(announceId);

    const existing = await this.ratingModel.findOne({
      announceId: new Types.ObjectId(announceId),
      userId: new Types.ObjectId(userId),
    });
    if (existing) throw new ConflictException('You have already rated this announce');

    return this.ratingModel.create({
      announceId: new Types.ObjectId(announceId),
      userId: new Types.ObjectId(userId),
      value: dto.value,
    });
  }

  async update(id: string, userId: string, dto: UpdateRatingDto): Promise<RatingDocument> {
    const rating = await this.ratingModel.findById(id);
    if (!rating) throw new NotFoundException('Rating not found');
    if (rating.userId.toString() !== userId) {
      throw new ForbiddenException('You can only edit your own ratings');
    }
    rating.value = dto.value;
    return rating.save();
  }

  async remove(id: string, userId: string): Promise<void> {
    const rating = await this.ratingModel.findById(id);
    if (!rating) throw new NotFoundException('Rating not found');
    if (rating.userId.toString() !== userId) {
      throw new ForbiddenException('You can only delete your own ratings');
    }
    await rating.deleteOne();
  }

  async getAnnounceStats(announceId: string): Promise<{ average: number; count: number }> {
    const result = await this.ratingModel.aggregate([
      { $match: { announceId: new Types.ObjectId(announceId) } },
      { $group: { _id: null, average: { $avg: '$value' }, count: { $sum: 1 } } },
    ]);
    if (!result.length) return { average: 0, count: 0 };
    return { average: Math.round(result[0].average * 10) / 10, count: result[0].count };
  }
}
