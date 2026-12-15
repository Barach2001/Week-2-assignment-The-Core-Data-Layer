import { IsMongoId, IsString } from 'class-validator';
export class CreateMembershipDto {
 @IsString() @IsMongoId()
 userId:string;
}