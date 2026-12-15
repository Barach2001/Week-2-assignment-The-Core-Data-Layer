import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './dto/create-community.dto';
import { ParseObjectIdPipe } from '../../common/pipes/parse-object-id.pipe';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}
  @Get() findAll() { return this.communitiesService.findAll(); }
  @Get(':id') findOne(@Param('id', ParseObjectIdPipe) id: string) { return this.communitiesService.findOne(id); }
  @Post() create(@Body() dto: CreateCommunityDto) { return this.communitiesService.create(dto); }
}