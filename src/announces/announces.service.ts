import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Announce, AnnounceDocument } from './announce.schema';
import {
  CreateAnnounceDto,
  FilterAnnounceDto,
  UpdateAnnounceDto,
  UpdateStatusDto,
} from './dto/announce.dto';
import { AnnounceStatus, Role } from '../common/enums';

@Injectable()
export class AnnouncesService {
  constructor(
    @InjectModel(Announce.name) private announceModel: Model<AnnounceDocument>,
  ) {}

  // PUBLIC — only approved announces
  async findAll(filters: FilterAnnounceDto): Promise<AnnounceDocument[]> {
    const query: any = { status: AnnounceStatus.APPROVED };

    if (filters.category) query.categories = filters.category;
    if (filters.wilaya) query.wilaya = new RegExp(filters.wilaya, 'i');
    if (filters.commune) query.commune = new RegExp(filters.commune, 'i');
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      query.price = {};
      if (filters.minPrice !== undefined) query.price.$gte = filters.minPrice;
      if (filters.maxPrice !== undefined) query.price.$lte = filters.maxPrice;
    }

    return this.announceModel
      .find(query)
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 });
  }

  async findOne(id: string): Promise<AnnounceDocument> {
    const announce = await this.announceModel
      .findOne({ _id: id, status: AnnounceStatus.APPROVED })
      .populate('userId', 'name email phone');
    if (!announce) throw new NotFoundException('Announce not found');
    return announce;
  }

  async create(dto: CreateAnnounceDto, userId: string): Promise<AnnounceDocument> {
    return this.announceModel.create({
      ...dto,
      userId: new Types.ObjectId(userId),
      status: AnnounceStatus.PENDING,
    });
  }

  async update(
    id: string,
    dto: UpdateAnnounceDto,
    userId: string,
    role: Role,
  ): Promise<AnnounceDocument> {
    const announce = await this.announceModel.findById(id);
    if (!announce) throw new NotFoundException('Announce not found');

    if (role !== Role.ADMIN && announce.userId.toString() !== userId) {
      throw new ForbiddenException('You can only edit your own announces');
    }

    Object.assign(announce, dto);
    return announce.save();
  }

  async remove(id: string, userId: string, role: Role): Promise<void> {
    const announce = await this.announceModel.findById(id);
    if (!announce) throw new NotFoundException('Announce not found');

    if (role !== Role.ADMIN && announce.userId.toString() !== userId) {
      throw new ForbiddenException('You can only delete your own announces');
    }

    await announce.deleteOne();
  }

  // ADMIN — all announces including pending/rejected
  async findAllAdmin(): Promise<AnnounceDocument[]> {
    return this.announceModel
      .find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
  }

  async updateStatus(id: string, dto: UpdateStatusDto): Promise<AnnounceDocument> {
    const announce = await this.announceModel.findByIdAndUpdate(
      id,
      { status: dto.status },
      { new: true },
    );
    if (!announce) throw new NotFoundException('Announce not found');
    return announce;
  }

  // Used by FavoritesService & RatingsService to verify announce exists
  async findById(id: string): Promise<AnnounceDocument> {
    const announce = await this.announceModel.findById(id);
    if (!announce) throw new NotFoundException('Announce not found');
    return announce;
  }

  getModel(): Model<AnnounceDocument> {
    return this.announceModel;
  }
}
