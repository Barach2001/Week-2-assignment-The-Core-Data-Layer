import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ParseObjectIdPipe } from '../../common/pipes/parse-object-id.pipe';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { MembershipsService } from './memberships.service';
@Controller('communities/:id/members')
export class MembershipsController {
 constructor(private readonly service:MembershipsService){}
 @Post() addMember(@Param('id',ParseObjectIdPipe) id:string,@Body() dto:CreateMembershipDto){return this.service.addMember(id,dto.userId);}
 @Get() findForCommunity(@Param('id',ParseObjectIdPipe) id:string){return this.service.findForCommunity(id);}
}