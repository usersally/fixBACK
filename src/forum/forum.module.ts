import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ForumPost, ForumPostSchema } from './forum-post.schema';
import { ForumReply, ForumReplySchema } from './forum-reply.schema';
import { ForumService } from './forum.service';
import { ForumPostsController, ForumRepliesController } from './forum.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ForumPost.name, schema: ForumPostSchema },
      { name: ForumReply.name, schema: ForumReplySchema },
    ]),
  ],
  controllers: [ForumPostsController, ForumRepliesController],
  providers: [ForumService],
})
export class ForumModule {}
