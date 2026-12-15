import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Membership,MembershipSchema } from './schemas/membership.schema';
import { Community,CommunitySchema } from '../communities/schemas/community.schema';
import { User,UserSchema } from '../users/schemas/user.schema';
import { MembershipsController } from './memberships.controller';
import { MembershipsService } from './memberships.service';
@Module({imports:[MongooseModule.forFeature([{name:Membership.name,schema:MembershipSchema},{name:Community.name,schema:CommunitySchema},{name:User.name,schema:UserSchema}])],controllers:[MembershipsController],providers:[MembershipsService]})
export class MembershipsModule {}