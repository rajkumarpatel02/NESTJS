import { Schema, Prop, SchemaFactory } from "@nestjs/mongoose";
import { Document ,Types} from "mongoose";


@Schema({ timestamps: true})
export class User extends Document {
    @Prop({required: true, unique: true})
    email: string;

    @Prop({required: true})
    password: string; 

    @Prop({ default: true})
    isActive: boolean; 

    @Prop({ types:[String], default: ['user'] })
    roles: string[];

    @Prop()
    name?: string; 
}
    export type UserDocument = User & Document & { _id: Types.ObjectId}
    export const UserSchema = SchemaFactory.createForClass(User)
