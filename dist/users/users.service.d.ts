import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    findById(id: string): Promise<UserDocument>;
    findByEmail(email: string): Promise<UserDocument | null>;
    create(data: Partial<User>): Promise<UserDocument>;
    findAllSellers(announceModel: Model<any>): Promise<UserDocument[]>;
    updateUser(id: string, dto: UpdateUserDto): Promise<UserDocument>;
}
