import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { AnnouncesModule } from "./announces/announces.module";
import { RatingsModule } from "./ratings/ratings.module";
import { FavoritesModule } from "./favorites/favorites.module";
import { ForumModule } from "./forum/forum.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || "mongodb://localhost:27017/fixit",
    ),
    AuthModule,
    UsersModule,
    AnnouncesModule,
    RatingsModule,
    FavoritesModule,
    ForumModule,
  ],
})
export class AppModule {}
