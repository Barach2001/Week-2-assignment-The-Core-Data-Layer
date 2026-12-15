import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ trim: true, default: '' })
  bio: string;

  @Prop({ type: [String], default: [] })
  skills: string[];

  @Prop({ trim: true, default: '' })
  education: string;

  @Prop({ type: [String], default: [] })
  interests: string[];
}
export const UserSchema = SchemaFactory.createForClass(User);