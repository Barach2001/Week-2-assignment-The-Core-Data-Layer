import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Community, CommunitySchema } from './schemas/community.schema';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';
import { User, UserSchema } from '../users/schemas/user.schema';
import { Membership, MembershipSchema } from '../memberships/schemas/membership.schema';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Community.name, schema: CommunitySchema },
    { name: User.name, schema: UserSchema },
    { name: Membership.name, schema: MembershipSchema },
  ])],
  controllers: [CommunitiesController],
  providers: [CommunitiesService],
  exports: [CommunitiesService],
})
export class CommunitiesModule {}