import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { AnnouncesService } from '../announces/announces.service';
export declare class AdminUsersController {
    private readonly usersService;
    private readonly announcesService;
    constructor(usersService: UsersService, announcesService: AnnouncesService);
    findSellers(): Promise<import("./user.schema").UserDocument[]>;
    updateUser(id: string, dto: UpdateUserDto): Promise<import("./user.schema").UserDocument>;
}
