import { AnnouncesService } from './announces.service';
import { CreateAnnounceDto, FilterAnnounceDto, UpdateAnnounceDto, UpdateStatusDto } from './dto/announce.dto';
import { Role } from '../common/enums';
export declare class AnnouncesController {
    private readonly announcesService;
    constructor(announcesService: AnnouncesService);
    findAll(filters: FilterAnnounceDto): Promise<import("./announce.schema").AnnounceDocument[]>;
    findOne(id: string): Promise<import("./announce.schema").AnnounceDocument>;
    create(dto: CreateAnnounceDto, userId: string): Promise<import("./announce.schema").AnnounceDocument>;
    update(id: string, dto: UpdateAnnounceDto, userId: string, role: Role): Promise<import("./announce.schema").AnnounceDocument>;
    remove(id: string, userId: string, role: Role): Promise<void>;
}
export declare class AdminAnnouncesController {
    private readonly announcesService;
    constructor(announcesService: AnnouncesService);
    findAll(): Promise<import("./announce.schema").AnnounceDocument[]>;
    updateStatus(id: string, dto: UpdateStatusDto): Promise<import("./announce.schema").AnnounceDocument>;
}
