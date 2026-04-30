import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Announce, AnnounceSchema } from './announce.schema';
import { AnnouncesService } from './announces.service';
import { AnnouncesController, AdminAnnouncesController } from './announces.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Announce.name, schema: AnnounceSchema }])],
  controllers: [AnnouncesController, AdminAnnouncesController],
  providers: [AnnouncesService],
  exports: [AnnouncesService, MongooseModule],
})
export class AnnouncesModule {}
