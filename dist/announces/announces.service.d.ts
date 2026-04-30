import { Model } from 'mongoose';
import { AnnounceDocument } from './announce.schema';
import { CreateAnnounceDto, FilterAnnounceDto, UpdateAnnounceDto, UpdateStatusDto } from './dto/announce.dto';
import { Role } from '../common/enums';
export declare class AnnouncesService {
    private announceModel;
    constructor(announceModel: Model<AnnounceDocument>);
    findAll(filters: FilterAnnounceDto): Promise<AnnounceDocument[]>;
    findOne(id: string): Promise<AnnounceDocument>;
    create(dto: CreateAnnounceDto, userId: string): Promise<AnnounceDocument>;
    update(id: string, dto: UpdateAnnounceDto, userId: string, role: Role): Promise<AnnounceDocument>;
    remove(id: string, userId: string, role: Role): Promise<void>;
    findAllAdmin(): Promise<AnnounceDocument[]>;
    updateStatus(id: string, dto: UpdateStatusDto): Promise<AnnounceDocument>;
    findById(id: string): Promise<AnnounceDocument>;
    getModel(): Model<AnnounceDocument>;
}
