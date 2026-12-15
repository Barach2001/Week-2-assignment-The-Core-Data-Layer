import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Community, CommunityDocument } from './schemas/community.schema';
import { CreateCommunityDto } from './dto/create-community.dto';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Membership, MembershipDocument } from '../memberships/schemas/membership.schema';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name) private readonly communityModel: Model<CommunityDocument>,
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @InjectModel(Membership.name) private readonly membershipModel: Model<MembershipDocument>,
  ) {}

  async create(dto: CreateCommunityDto) {
    const creator = await this.userModel.findById(dto.userId).exec();
    if (!creator) throw new NotFoundException('Creator user not found');
    const slug = dto.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    try {
      const community = await this.communityModel.create({
        name: dto.name, description: dto.description || '', type: dto.type || 'public',
        creatorId: dto.userId, slug,
      });
      await this.membershipModel.create({
        userId: new Types.ObjectId(dto.userId),
        communityId: community._id,
        role: 'admin',
      });
      return community;
    } catch (error) {
      if (error?.code === 11000) throw new ConflictException('A community or membership with this unique value already exists');
      throw error;
    }
  }

  async findAll() { return this.communityModel.find().sort({ createdAt: -1 }).exec(); }

  async findOne(id: string) {
    const community = await this.communityModel.findById(id).exec();
    if (!community) throw new NotFoundException('Community not found');
    return community;
  }
}