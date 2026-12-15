import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CommunitiesModule } from './core/communities/communities.module';
import { UsersModule } from './core/users/users.module';
import { MembershipsModule } from './core/memberships/memberships.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/community_platform'),
    CommunitiesModule,
    UsersModule,
    MembershipsModule,
  ],
})
export class AppModule {}