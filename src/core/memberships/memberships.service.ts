import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Membership, MembershipDocument } from './schemas/membership.schema';
import { Community, CommunityDocument } from '../communities/schemas/community.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
@Injectable()
export class MembershipsService {
 constructor(@InjectModel(Membership.name) private readonly memberships:Model<MembershipDocument>, @InjectModel(Community.name) private readonly communities:Model<CommunityDocument>, @InjectModel(User.name) private readonly users:Model<UserDocument>){}
 async addMember(communityId:string,userId:string){
  const [community,user]=await Promise.all([this.communities.findById(communityId).exec(),this.users.findById(userId).exec()]);
  if(!community) throw new NotFoundException('Community not found');
  if(!user) throw new NotFoundException('User not found');
  const role=community.creatorId===userId?'admin':'member';
  try{return await this.memberships.create({communityId:new Types.ObjectId(communityId),userId:new Types.ObjectId(userId),role});}
  catch(e){if(e?.code===11000)throw new ConflictException('User is already a member of this community');throw e;}
 }
 findForCommunity(communityId:string){return this.memberships.find({communityId:new Types.ObjectId(communityId)}).populate('userId').exec();}
}